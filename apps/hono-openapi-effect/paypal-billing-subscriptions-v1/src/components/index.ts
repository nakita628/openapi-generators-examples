import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const _400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '400' })

export type _400 = Schema.Schema.Type<typeof _400Schema>

export const _401Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_ACCOUNT_STATUS')),
          description: Schema.optionalKey(
            Schema.Literal('Account validations failed for the user.'),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '401' })

export type _401 = Schema.Schema.Type<typeof _401Schema>

export const _403Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PERMISSION_DENIED')),
          description: Schema.optionalKey(
            Schema.Literal(
              'You do not have permission to access or perform operations on this resource.',
            ),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '403' })

export type _403 = Schema.Schema.Type<typeof _403Schema>

export const _404Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_RESOURCE_ID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Specified resource ID does not exist. Please check the resource ID and try again.',
            ),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '404' })

export type _404 = Schema.Schema.Type<typeof _404Schema>

export const _422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CURRENCY_MISMATCH')),
          description: Schema.optionalKey(
            Schema.Literal('All currency codes in the request should be of similar value.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(
            Schema.Literal('MULTIPLE_FREE_TRIAL_BILLING_CYCLES_NOT_SUPPORTED'),
          ),
          description: Schema.optionalKey(
            Schema.Literal('Only one free trial billing cycle is allowed.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(
            Schema.Literal('MORE_THAN_TWO_TRIAL_BILLING_CYCLE_NOT_SUPPORTED'),
          ),
          description: Schema.optionalKey(
            Schema.Literal('Only two trial billing cycles are allowed.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REGULAR_BILLING_CYCLE')),
          description: Schema.optionalKey(
            Schema.Literal('Plan should have at least one regular billing cycle.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(
            Schema.Literal('MULTIPLE_REGULAR_BILLING_CYCLES_NOT_SUPPORTED'),
          ),
          description: Schema.optionalKey(
            Schema.Literal('Only one regular billing cycle is allowed.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
          description: Schema.optionalKey(
            Schema.Literal('Billing cycle sequence should start with `1` and be consecutive.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
          description: Schema.optionalKey(
            Schema.Literal('Trial Billing cycle should precede regular billing cycle.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_TRIAL_BILLING_TOTAL_CYCLES')),
          description: Schema.optionalKey(
            Schema.Literal("Total cycles for trial billing must be greater than '0'."),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_AMOUNT')),
          description: Schema.optionalKey(Schema.Literal('Free tiers are not supported.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('Tier(s) are missing for some quantities.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('The specified quantity overlaps with multiple pricing tiers.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_MODEL')),
          description: Schema.optionalKey(
            Schema.Literal('The specified pricing model is not supported for trial billing cycle.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('FIXED_PRICE_NOT_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Fixed price is not supported for tiered pricing schemes.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_QUANTITY')),
          description: Schema.optionalKey(
            Schema.Literal('Tier starting quantity must be less than ending quantity.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_QUANTITY_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Quantity is always supported for volume and tiered plans.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CURRENCY_NOT_SUPPORTED_FOR_RECEIVER')),
          description: Schema.optionalKey(
            Schema.Literal('This currency cannot be accepted for this recipient’s account.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_METADATA_CUSTOM_NOTE')),
          description: Schema.optionalKey(
            Schema.Literal('Merchant custom note cannot exceed 255 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_METADATA_INVOICE_ID')),
          description: Schema.optionalKey(
            Schema.Literal('Invoice id cannot exceed 127 characters.'),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '422' })

export type _422 = Schema.Schema.Type<typeof _422Schema>

export const AccountIdSchema = Schema.String.check(
  Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
  Schema.makeFilter((input) => [...input].length === 13, { expected: 'a string of 13 characters' }),
)
  .annotate({ description: 'The account identifier for a PayPal account.' })
  .annotate({ identifier: 'account_id' })

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
)
  .annotate({
    description:
      'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  })
  .annotate({ identifier: 'currency_code' })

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
})
  .annotate({
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  })
  .annotate({ identifier: 'money' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const AmountWithBreakdownSchema = Schema.Struct({
  gross_amount: MoneySchema.annotate({
    description: 'The amount for this transaction.',
    readOnly: true,
  }),
  total_item_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The item total for the transaction.', readOnly: true }),
  ),
  fee_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The fee details for the transaction.', readOnly: true }),
  ),
  shipping_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The shipping amount for the transaction.',
      readOnly: true,
    }),
  ),
  tax_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The tax amount for the transaction.', readOnly: true }),
  ),
  net_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The net amount that the payee receives for this transaction in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code>.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'The breakdown details for the amount. Includes the gross, tax, fee, and shipping amounts.',
  })
  .annotate({ identifier: 'amount_with_breakdown' })

export type AmountWithBreakdown = Schema.Schema.Type<typeof AmountWithBreakdownSchema>

export const LanguageSchema = Schema.String.check(
  Schema.isPattern(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/),
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
)
  .annotate({
    description:
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
  })
  .annotate({ identifier: 'language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const PayeePaymentMethodPreferenceSchema = Schema.Literals([
  'UNRESTRICTED',
  'IMMEDIATE_PAYMENT_REQUIRED',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('UNRESTRICTED')))
  .annotate({ description: 'The merchant-preferred payment methods.' })
  .annotate({ identifier: 'payee_payment_method_preference' })

export type PayeePaymentMethodPreference = Schema.Schema.Type<
  typeof PayeePaymentMethodPreferenceSchema
>

export const ApplicationContextSchema = Schema.Struct({
  brand_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The label that overrides the business name in the PayPal account on the PayPal site.',
    }),
  ),
  locale: Schema.optionalKey(
    LanguageSchema.annotate({
      description:
        'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
    }),
  ),
  shipping_preference: Schema.Literals(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
    .annotate({ description: 'The location from which the shipping address is derived.' }),
  user_action: Schema.Literals(['CONTINUE', 'SUBSCRIBE_NOW'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('SUBSCRIBE_NOW')))
    .annotate({
      description:
        'Configures the label name to `Continue` or `Subscribe Now` for subscription consent experience.',
    }),
  payment_method: Schema.optionalKey(
    Schema.Struct({
      payee_preferred: Schema.optionalKey(PayeePaymentMethodPreferenceSchema),
    }).annotate({ description: 'The customer and merchant payment preferences.' }),
  ),
  return_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 10, {
      expected: 'a string of at least 10 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({
    description:
      'The URL where the customer is redirected after the customer approves the payment.',
  }),
  cancel_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 10, {
      expected: 'a string of at least 10 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({
    description: 'The URL where the customer is redirected after the customer cancels the payment.',
  }),
})
  .annotate({
    description:
      'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
  })
  .annotate({ identifier: 'application_context' })

export type ApplicationContext = Schema.Schema.Type<typeof ApplicationContextSchema>

export const LiabilityShiftSchema = Schema.Literals(['NO', 'POSSIBLE', 'UNKNOWN'])
  .annotate({
    description: "Liability shift indicator. The outcome of the issuer's authentication.",
  })
  .annotate({ identifier: 'liability_shift' })

export type LiabilityShift = Schema.Schema.Type<typeof LiabilityShiftSchema>

export const ParesStatusSchema = Schema.Literals(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I'])
  .annotate({
    description:
      "Transactions status result identifier. The outcome of the issuer's authentication.",
  })
  .annotate({ identifier: 'pares_status' })

export type ParesStatus = Schema.Schema.Type<typeof ParesStatusSchema>

export const EnrolledSchema = Schema.Literals(['Y', 'N', 'U', 'B'])
  .annotate({ description: 'Status of Authentication eligibility.' })
  .annotate({ identifier: 'enrolled' })

export type Enrolled = Schema.Schema.Type<typeof EnrolledSchema>

export const ThreeDSecureAuthenticationResponseSchema = Schema.Struct({
  authentication_status: Schema.optionalKey(
    ParesStatusSchema.annotate({ description: "The outcome of the issuer's authentication." }),
  ),
  enrollment_status: Schema.optionalKey(
    EnrolledSchema.annotate({ description: 'Status of authentication eligibility.' }),
  ),
})
  .annotate({ description: 'Results of 3D Secure Authentication.' })
  .annotate({ identifier: 'three_d_secure_authentication_response' })

export type ThreeDSecureAuthenticationResponse = Schema.Schema.Type<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const AuthenticationResponseSchema = Schema.Struct({
  liability_shift: Schema.optionalKey(LiabilityShiftSchema),
  three_d_secure: Schema.optionalKey(ThreeDSecureAuthenticationResponseSchema),
})
  .annotate({ description: 'Results of Authentication such as 3D Secure.' })
  .annotate({ identifier: 'authentication_response' })

export type AuthenticationResponse = Schema.Schema.Type<typeof AuthenticationResponseSchema>

export const PricingTierSchema = Schema.Struct({
  starting_quantity: Schema.String.check(
    Schema.isPattern(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'The starting quantity for the tier.' }),
  ending_quantity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'The ending quantity for the tier. Optional for the last tier.' }),
  ),
  amount: MoneySchema.annotate({ description: 'The pricing amount for the tier.' }),
})
  .annotate({ description: 'The pricing tier details.' })
  .annotate({ identifier: 'pricing_tier' })

export type PricingTier = Schema.Schema.Type<typeof PricingTierSchema>

export const PricingTierListSchema = Schema.Array(PricingTierSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({
    description:
      'An array of pricing tiers which are used for billing volume/tiered plans. pricing_model field has to be specified.',
  })
  .annotate({ identifier: 'pricing_tier_list' })

export type PricingTierList = Schema.Schema.Type<typeof PricingTierListSchema>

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
)
  .annotate({
    description:
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  })
  .annotate({ identifier: 'date_time' })

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const PricingSchemeSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({ description: 'The version of the pricing scheme.', readOnly: true }),
  ),
  fixed_price: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The fixed amount to charge for the subscription. The changes to fixed amount are applicable to both existing and future subscriptions. For existing subscriptions, payments within 10 days of price change are not affected.',
    }),
  ),
  pricing_model: Schema.optionalKey(
    Schema.Literals(['VOLUME', 'TIERED']).annotate({
      description: 'The pricing model for tiered plan. The `tiers` parameter is required.',
    }),
  ),
  tiers: Schema.optionalKey(PricingTierListSchema),
  create_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when this pricing scheme was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
  update_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when this pricing scheme was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The pricing scheme details.' })
  .annotate({ identifier: 'pricing_scheme' })

export type PricingScheme = Schema.Schema.Type<typeof PricingSchemeSchema>

export const FrequencySchema = Schema.Struct({
  interval_unit: Schema.Literals(['DAY', 'WEEK', 'MONTH', 'YEAR']).annotate({
    description: 'The interval at which the subscription is charged or billed.',
  }),
  interval_count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(365),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The number of intervals after which a subscriber is billed. For example, if the `interval_unit` is `DAY` with an `interval_count` of  `2`, the subscription is billed once every two days. The following table lists the maximum allowed values for the `interval_count` for each `interval_unit`:<table><thead><tr><th><code>Interval unit</code></th><th>Maximum interval count</th></tr></thead><tbody><tr><td><code>DAY</code></td><td align="right">365</td></tr><tr><td><code>WEEK</code></td><td align="right">52</td></tr><tr><td><code>MONTH</code></td><td align="right">12</td></tr><tr><td><code>YEAR</code></td><td align="right">1</td></tr></tbody></table>',
    }),
})
  .annotate({ description: 'The frequency of the billing cycle.' })
  .annotate({ identifier: 'frequency' })

export type Frequency = Schema.Schema.Type<typeof FrequencySchema>

export const BillingCycleSchema = Schema.Struct({
  pricing_scheme: Schema.optionalKey(
    PricingSchemeSchema.annotate({
      description:
        'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
    }),
  ),
  frequency: FrequencySchema.annotate({
    description: 'The frequency details for this billing cycle.',
  }),
  tenure_type: Schema.Literals(['REGULAR', 'TRIAL']).annotate({
    description:
      'The tenure type of the billing cycle. In case of a plan having trial cycle, only 2 trial cycles are allowed per plan.',
  }),
  sequence: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(99),
  ).annotate({
    description:
      'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
  }),
  total_cycles: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
    }),
})
  .annotate({ description: 'The billing cycle details.' })
  .annotate({ identifier: 'billing_cycle' })

export type BillingCycle = Schema.Schema.Type<typeof BillingCycleSchema>

export const BillingCycleListSchema = Schema.Array(BillingCycleSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(12))
  .annotate({
    description:
      'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
  })
  .annotate({ identifier: 'billing_cycle_list' })

export type BillingCycleList = Schema.Schema.Type<typeof BillingCycleListSchema>

export const BillingCycleOverrideSchema = Schema.Struct({
  pricing_scheme: Schema.optionalKey(
    PricingSchemeSchema.annotate({
      description:
        'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
    }),
  ),
  sequence: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(99),
  ).annotate({
    description:
      'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
  }),
  total_cycles: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({
      description:
        'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
    }),
  ),
})
  .annotate({
    description:
      'The billing cycle details to override at subscription level. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
  })
  .annotate({ identifier: 'billing_cycle_override' })

export type BillingCycleOverride = Schema.Schema.Type<typeof BillingCycleOverrideSchema>

export const BillingCycleOverrideListSchema = Schema.Array(BillingCycleOverrideSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(12))
  .annotate({
    description:
      'An array of billing cycles for trial billing and regular billing. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
  })
  .annotate({ identifier: 'billing_cycle_override_list' })

export type BillingCycleOverrideList = Schema.Schema.Type<typeof BillingCycleOverrideListSchema>

export const CountryCode2Schema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
)
  .annotate({
    description:
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .annotate({ identifier: 'country_code-2' })

export type CountryCode2 = Schema.Schema.Type<typeof CountryCode2Schema>

export const ProductsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
)
  .annotate({ description: 'This value provides the category of the BIN.' })
  .annotate({ identifier: 'products' })

export type Products = Schema.Schema.Type<typeof ProductsSchema>

export const ProductsListSchema = Schema.Array(ProductsSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(256))
  .annotate({
    description:
      'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
  })
  .annotate({ identifier: 'products_list' })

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
})
  .annotate({ description: 'Bank Identification Number (BIN) details used to fund a payment.' })
  .annotate({ identifier: 'bin_details' })

export type BinDetails = Schema.Schema.Type<typeof BinDetailsSchema>

export const MerchantPartnerCustomerIdSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 22, {
    expected: 'a string of at most 22 characters',
  }),
)
  .annotate({ description: 'The unique ID for a customer generated by PayPal.' })
  .annotate({ identifier: 'merchant_partner_customer_id' })

export type MerchantPartnerCustomerId = Schema.Schema.Type<typeof MerchantPartnerCustomerIdSchema>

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
)
  .annotate({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })
  .annotate({ identifier: 'email' })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const PhoneTypeSchema = Schema.Literals(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'])
  .annotate({ description: 'The phone type.' })
  .annotate({ identifier: 'phone_type' })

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
})
  .annotate({ description: 'The phone information.' })
  .annotate({ identifier: 'phone_with_type' })

export type PhoneWithType = Schema.Schema.Type<typeof PhoneWithTypeSchema>

export const CustomerSchema = Schema.Struct({
  id: Schema.optionalKey(MerchantPartnerCustomerIdSchema),
  email_address: Schema.optionalKey(
    EmailSchema.annotate({
      description:
        'Email address of the buyer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants. For all other use cases we do not expect partners/merchant to send email_address of their customer.',
    }),
  ),
  phone: Schema.optionalKey(
    PhoneWithTypeSchema.annotate({
      description:
        'The phone number of the buyer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
    }),
  ),
})
  .annotate({ description: "The details about a customer in PayPal's system of record." })
  .annotate({ identifier: 'customer' })

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const StoreInVaultInstructionSchema = Schema.Literal('ON_SUCCESS')
  .annotate({ description: 'Defines how and when the payment source gets vaulted.' })
  .annotate({ identifier: 'store_in_vault_instruction' })

export type StoreInVaultInstruction = Schema.Schema.Type<typeof StoreInVaultInstructionSchema>

export const VaultInstructionBaseSchema = Schema.Struct({
  store_in_vault: Schema.optionalKey(StoreInVaultInstructionSchema),
})
  .annotate({
    description:
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
  })
  .annotate({ identifier: 'vault_instruction_base' })

export type VaultInstructionBase = Schema.Schema.Type<typeof VaultInstructionBaseSchema>

export const CardVerificationSchema = Schema.Struct({
  method: Schema.Literals(['SCA_ALWAYS', 'SCA_WHEN_REQUIRED', '3D_SECURE', 'AVS_CVV'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('SCA_WHEN_REQUIRED')))
    .annotate({ description: 'The method used for card verification.' }),
})
  .annotate({
    description:
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
  })
  .annotate({ identifier: 'card_verification' })

export type CardVerification = Schema.Schema.Type<typeof CardVerificationSchema>

export const CardAttributesSchema = Schema.Struct({
  customer: Schema.optionalKey(CustomerSchema),
  vault: Schema.optionalKey(
    VaultInstructionBaseSchema.annotate({
      description: 'Instruction to vault the card based on the specified strategy.',
    }),
  ),
  verification: Schema.optionalKey(
    CardVerificationSchema.annotate({
      description: 'Instruction to optionally verify the card based on the specified strategy.',
    }),
  ),
})
  .annotate({ description: 'Additional attributes associated with the use of this card.' })
  .annotate({ identifier: 'card_attributes' })

export type CardAttributes = Schema.Schema.Type<typeof CardAttributesSchema>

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
})
  .annotate({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })
  .annotate({ identifier: 'link_description' })

export type LinkDescription = Schema.Schema.Type<typeof LinkDescriptionSchema>

export const DefinitionsLinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
  .annotate({ description: 'An array of request-related HATEOAS links.', readOnly: true })
  .annotate({ identifier: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof DefinitionsLinkDescriptionListSchema
>

export const VaultResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The PayPal-generated ID for the saved payment source.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['VAULTED', 'CREATED', 'APPROVED']).annotate({
      description: 'The vault status.',
      jsonSchemaDeprecated: true,
    }),
  ),
  customer: Schema.optionalKey(
    Schema.Struct({ id: Schema.optionalKey(MerchantPartnerCustomerIdSchema) }).annotate({
      description: "The details about a customer in PayPal's system of record.",
    }),
  ),
  links: Schema.optionalKey(DefinitionsLinkDescriptionListSchema),
})
  .annotate({ description: 'The details about a saved payment source.' })
  .annotate({ identifier: 'vault_response' })

export type VaultResponse = Schema.Schema.Type<typeof VaultResponseSchema>

export const CardAttributesResponseSchema = Schema.Struct({
  vault: Schema.optionalKey(VaultResponseSchema),
})
  .annotate({ description: 'Additional attributes associated with the use of this card.' })
  .annotate({ identifier: 'card_attributes_response' })

export type CardAttributesResponse = Schema.Schema.Type<typeof CardAttributesResponseSchema>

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
  'UNKNOWN',
])
  .annotate({
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
  })
  .annotate({ identifier: 'card_brand' })

export type CardBrand = Schema.Schema.Type<typeof CardBrandSchema>

export const CardBrandListSchema = Schema.Array(CardBrandSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(256))
  .annotate({
    description: 'Array of brands or networks associated with the card.',
    readOnly: true,
  })
  .annotate({ identifier: 'card_brand_list' })

export type CardBrandList = Schema.Schema.Type<typeof CardBrandListSchema>

export const DateYearMonthSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-(0[1-9]|1[0-2])$/),
  Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
)
  .annotate({
    description:
      'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  })
  .annotate({ identifier: 'date_year_month' })

export type DateYearMonth = Schema.Schema.Type<typeof DateYearMonthSchema>

export const CardFromRequestSchema = Schema.Struct({
  expiry: Schema.optionalKey(
    DateYearMonthSchema.annotate({
      description:
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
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
})
  .annotate({ description: 'Representation of card details as received in the request.' })
  .annotate({ identifier: 'card_from_request' })

export type CardFromRequest = Schema.Schema.Type<typeof CardFromRequestSchema>

export const CardTypeSchema = Schema.Literals(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN'])
  .annotate({ description: 'Type of card. i.e Credit, Debit and so on.' })
  .annotate({ identifier: 'card_type' })

export type CardType = Schema.Schema.Type<typeof CardTypeSchema>

export const CardResponseSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "The card holder's name as it appears on the card." }),
  ),
  last_digits: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[0-9]{2,}/)).annotate({
      description: 'The last digits of the payment card.',
      readOnly: true,
    }),
  ),
  brand: Schema.optionalKey(
    CardBrandSchema.annotate({
      description: 'The card brand or network. Typically used in the response.',
      readOnly: true,
    }),
  ),
  available_networks: Schema.optionalKey(CardBrandListSchema),
  type: Schema.optionalKey(CardTypeSchema.annotate({ description: 'The payment card type.' })),
  authentication_result: Schema.optionalKey(AuthenticationResponseSchema),
  attributes: Schema.optionalKey(CardAttributesResponseSchema),
  from_request: Schema.optionalKey(CardFromRequestSchema),
  expiry: Schema.optionalKey(
    DateYearMonthSchema.annotate({
      description:
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  bin_details: Schema.optionalKey(
    BinDetailsSchema.annotate({
      description: 'Bank Identification Number (BIN) details used to fund a payment.',
    }),
  ),
})
  .annotate({
    description: 'The payment card to use to fund a payment. Card can be a credit or debit card.',
  })
  .annotate({ identifier: 'card_response' })

export type CardResponse = Schema.Schema.Type<typeof CardResponseSchema>

export const CountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
)
  .annotate({
    description:
      'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .annotate({ identifier: 'country_code' })

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const CardResponseWithBillingAddressSchema = (() => {
  const M0 = CardResponseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: "The card holder's name as it appears on the card." }),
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
    expiry: Schema.optionalKey(
      DateYearMonthSchema.annotate({
        description:
          'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ),
    currency_code: Schema.optionalKey(
      CurrencyCodeSchema.annotate({ description: 'Currency code of the given instrument' }),
    ),
  })
  const M2 = Schema.Struct({}).annotate({
    description: 'The payment card used to fund the payment. Card can be a credit or debit card.',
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
})().annotate({ identifier: 'card_response_with_billing_address' })

export type CardResponseWithBillingAddress = Schema.Schema.Type<
  typeof CardResponseWithBillingAddressSchema
>

export const CycleExecutionSchema = Schema.Struct({
  tenure_type: Schema.Literals(['REGULAR', 'TRIAL']).annotate({
    description: 'The type of the billing cycle.',
    readOnly: true,
  }),
  sequence: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99),
  ).annotate({ description: 'The order in which to run this cycle among other billing cycles.' }),
  cycles_completed: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9999),
  ).annotate({ description: 'The number of billing cycles that have completed.', readOnly: true }),
  cycles_remaining: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9999),
    ).annotate({
      description:
        'For a finite billing cycle, cycles_remaining is the number of remaining cycles. For an infinite billing cycle, cycles_remaining is set as 0.',
      readOnly: true,
    }),
  ),
  current_pricing_scheme_version: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(99),
    ).annotate({
      description: 'The active pricing scheme version for the billing cycle.',
      readOnly: true,
    }),
  ),
  total_cycles: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({
      description:
        'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The regular and trial execution details for a billing cycle.' })
  .annotate({ identifier: 'cycle_execution' })

export type CycleExecution = Schema.Schema.Type<typeof CycleExecutionSchema>

export const CycleExecutionListSchema = Schema.Array(CycleExecutionSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(3))
  .annotate({ description: 'The trial and regular billing executions.', readOnly: true })
  .annotate({ identifier: 'cycle_execution_list' })

export type CycleExecutionList = Schema.Schema.Type<typeof CycleExecutionListSchema>

export const EmailAddressSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 254, {
    expected: 'a string of at most 254 characters',
  }),
)
  .annotate({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })
  .annotate({ identifier: 'email_address' })

export type EmailAddress = Schema.Schema.Type<typeof EmailAddressSchema>

export const ErrorLocationSchema = Schema.Literals(['body', 'path', 'query'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('body')))
  .annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })
  .annotate({ identifier: 'error_location' })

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
})
  .annotate({ description: 'The error details. Required for client-side `4XX` errors.' })
  .annotate({ identifier: 'error_details' })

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
})
  .annotate({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })
  .annotate({ identifier: 'error_link_description' })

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
})
  .annotate({
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  })
  .annotate({ identifier: 'error_400' })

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
})
  .annotate({
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  })
  .annotate({ identifier: 'error_401' })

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
})
  .annotate({
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  })
  .annotate({ identifier: 'error_403' })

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
})
  .annotate({
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  })
  .annotate({ identifier: 'error_404' })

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
})
  .annotate({ description: 'The server has detected a conflict while processing this request.' })
  .annotate({ identifier: 'error_409' })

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
})
  .annotate({ description: "The server does not support the request payload's media type." })
  .annotate({ identifier: 'error_415' })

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
})
  .annotate({
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  })
  .annotate({ identifier: 'error_422' })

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
})
  .annotate({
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
  .annotate({ identifier: 'error_500' })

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
})
  .annotate({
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
  .annotate({ identifier: 'error_503' })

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
])
  .annotate({ description: 'The default error response.' })
  .annotate({ identifier: 'error_default' })

export type ErrorDefault = Schema.Schema.Type<typeof ErrorDefaultSchema>

export const FailedPaymentDetailsSchema = Schema.Struct({
  amount: MoneySchema.annotate({ description: 'The failed payment amount.', readOnly: true }),
  time: DateTimeSchema.annotate({
    description:
      'The date and time when the failed payment was made, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    readOnly: true,
  }),
  reason_code: Schema.optionalKey(
    Schema.Literals([
      'PAYMENT_DENIED',
      'INTERNAL_SERVER_ERROR',
      'PAYEE_ACCOUNT_RESTRICTED',
      'PAYER_ACCOUNT_RESTRICTED',
      'PAYER_CANNOT_PAY',
      'SENDING_LIMIT_EXCEEDED',
      'TRANSACTION_RECEIVING_LIMIT_EXCEEDED',
      'CURRENCY_MISMATCH',
    ]).annotate({ description: 'The reason code for the payment failure.', readOnly: true }),
  ),
  next_payment_retry_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The time when the retry attempt for the failed payment occurs, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The details for the failed payment of the subscription.' })
  .annotate({ identifier: 'failed_payment_details' })

export type FailedPaymentDetails = Schema.Schema.Type<typeof FailedPaymentDetailsSchema>

export const LastPaymentDetailsSchema = Schema.Struct({
  amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The last payment amount.', readOnly: true }),
  ),
  time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the last payment was made, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The details for the last payment.' })
  .annotate({ identifier: 'last_payment_details' })

export type LastPaymentDetails = Schema.Schema.Type<typeof LastPaymentDetailsSchema>

export const LinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
  .annotate({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })
  .annotate({ identifier: 'link_description_list' })

export type LinkDescriptionList = Schema.Schema.Type<typeof LinkDescriptionListSchema>

export const MerchantInventorySchema = Schema.Unknown.annotate({ identifier: 'merchant_inventory' })

export type MerchantInventory = Schema.Schema.Type<typeof MerchantInventorySchema>

export const NameSchema = Schema.Struct({
  prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The prefix, or title, to the party's name." }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's given, or first, name." }),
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
  middle_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The suffix for the party's name." }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's full name." }),
  ),
})
  .annotate({ description: 'The name of the party.' })
  .annotate({ identifier: 'name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const PatchSchema = Schema.Struct({
  op: Schema.Literals(['add', 'remove', 'replace', 'move', 'copy', 'test']).annotate({
    description: 'The operation.',
  }),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc69021">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
    }),
  ),
})
  .annotate({ description: 'The JSON patch object to apply partial updates to resources.' })
  .annotate({ identifier: 'patch' })

export type Patch = Schema.Schema.Type<typeof PatchSchema>

export const PatchRequestSchema = Schema.Array(PatchSchema)
  .annotate({
    description: 'An array of JSON patch objects to apply partial updates to resources.',
  })
  .annotate({ identifier: 'patch_request' })

export type PatchRequest = Schema.Schema.Type<typeof PatchRequestSchema>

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
})
  .annotate({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  })
  .annotate({ identifier: 'payer_base' })

export type PayerBase = Schema.Schema.Type<typeof PayerBaseSchema>

export const PaymentPreferencesSchema = Schema.Struct({
  auto_bill_outstanding: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
  }),
  setup_fee: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The initial set-up fee for the service.' }),
  ),
  setup_fee_failure_action: Schema.Literals(['CONTINUE', 'CANCEL'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('CANCEL')))
    .annotate({
      description:
        'The action to take on the subscription if the initial payment for the setup fails.',
    }),
  payment_failure_threshold: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
    }),
})
  .annotate({ description: 'The payment preferences for a subscription.' })
  .annotate({ identifier: 'payment_preferences' })

export type PaymentPreferences = Schema.Schema.Type<typeof PaymentPreferencesSchema>

export const PaymentPreferencesOverrideSchema = Schema.Struct({
  auto_bill_outstanding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
    }),
  ),
  setup_fee: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The initial set-up fee for the service.' }),
  ),
  setup_fee_failure_action: Schema.optionalKey(
    Schema.Literals(['CONTINUE', 'CANCEL']).annotate({
      description:
        'The action to take on the subscription if the initial payment for the setup fails.',
    }),
  ),
  payment_failure_threshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({
      description:
        'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
    }),
  ),
})
  .annotate({ description: 'The payment preferences to override at subscription level.' })
  .annotate({ identifier: 'payment_preferences_override' })

export type PaymentPreferencesOverride = Schema.Schema.Type<typeof PaymentPreferencesOverrideSchema>

export const PaymentSourceSchema = Schema.Struct({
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
      attributes: Schema.optionalKey(
        CardAttributesSchema.annotate({
          description: 'Additional attributes associated with the use of this card.',
        }),
      ),
    }).annotate({
      description: 'The payment card to use to fund a payment. Can be a credit or debit card.',
    }),
  ),
})
  .annotate({
    description:
      'The payment source definition. To be eligible to create subscription using debit or credit card, you will need to sign up here (https://www.paypal.com/bizsignup/entry/product/ppcp). Please note, its available only for non-3DS cards and for merchants in US and AU regions.',
  })
  .annotate({ identifier: 'payment_source' })

export type PaymentSource = Schema.Schema.Type<typeof PaymentSourceSchema>

export const PaymentSourceResponseSchema = Schema.Struct({
  card: Schema.optionalKey(CardResponseWithBillingAddressSchema),
})
  .annotate({ description: 'The payment source used to fund the payment.' })
  .annotate({ identifier: 'payment_source_response' })

export type PaymentSourceResponse = Schema.Schema.Type<typeof PaymentSourceResponseSchema>

export const PercentageSchema = Schema.String.check(
  Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
)
  .annotate({
    description:
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  })
  .annotate({ identifier: 'percentage' })

export type Percentage = Schema.Schema.Type<typeof PercentageSchema>

export const TaxesSchema = Schema.Struct({
  percentage: PercentageSchema.annotate({
    description: 'The tax percentage on the billing amount.',
  }),
  inclusive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Indicates whether the tax was already included in the billing amount.',
  }),
})
  .annotate({ description: 'The tax details.' })
  .annotate({ identifier: 'taxes' })

export type Taxes = Schema.Schema.Type<typeof TaxesSchema>

export const PlanSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^P-[A-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: 'The unique PayPal-generated ID for the plan.', readOnly: true }),
  ),
  product_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^PROD-[A-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length === 22, {
        expected: 'a string of 22 characters',
      }),
    ).annotate({ description: 'The ID for the product.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The plan name.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['CREATED', 'INACTIVE', 'ACTIVE']).annotate({
      description: 'The plan status.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The detailed description of the plan.' }),
  ),
  billing_cycles: Schema.optionalKey(BillingCycleListSchema),
  payment_preferences: Schema.optionalKey(PaymentPreferencesSchema),
  taxes: Schema.optionalKey(TaxesSchema),
  quantity_supported: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
  }),
  create_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the plan was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
  update_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the plan was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
})
  .annotate({ description: 'The plan details.' })
  .annotate({ identifier: 'plan' })

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PlanListSchema = Schema.Array(PlanSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
  .annotate({ description: 'An array of plans.' })
  .annotate({ identifier: 'plan_list' })

export type PlanList = Schema.Schema.Type<typeof PlanListSchema>

export const PlanCollectionSchema = Schema.Struct({
  plans: Schema.optionalKey(PlanListSchema),
  total_items: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(500000000),
    ).annotate({ description: 'The total number of items.' }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000000),
    ).annotate({ description: 'The total number of pages.' }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
})
  .annotate({ description: 'The list of plans with details.' })
  .annotate({ identifier: 'plan_collection' })

export type PlanCollection = Schema.Schema.Type<typeof PlanCollectionSchema>

export const TaxesOverrideSchema = Schema.Struct({
  percentage: Schema.optionalKey(
    PercentageSchema.annotate({ description: 'The tax percentage on the billing amount.' }),
  ),
  inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the tax was already included in the billing amount.',
    }),
  ),
})
  .annotate({ description: 'The tax details.' })
  .annotate({ identifier: 'taxes_override' })

export type TaxesOverride = Schema.Schema.Type<typeof TaxesOverrideSchema>

export const PlanOverrideSchema = Schema.Struct({
  billing_cycles: Schema.optionalKey(BillingCycleOverrideListSchema),
  payment_preferences: Schema.optionalKey(PaymentPreferencesOverrideSchema),
  taxes: Schema.optionalKey(TaxesOverrideSchema),
})
  .annotate({
    description:
      'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
  })
  .annotate({ identifier: 'plan_override' })

export type PlanOverride = Schema.Schema.Type<typeof PlanOverrideSchema>

export const PlanRequestPOSTSchema = Schema.Struct({
  product_id: Schema.String.check(
    Schema.isPattern(/^PROD-[A-Z0-9]*$/),
    Schema.makeFilter((input) => [...input].length === 22, {
      expected: 'a string of 22 characters',
    }),
  ).annotate({ description: 'The ID of the product created through Catalog Products API.' }),
  name: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 127, {
      expected: 'a string of at most 127 characters',
    }),
  ).annotate({ description: 'The plan name.' }),
  status: Schema.Literals(['CREATED', 'INACTIVE', 'ACTIVE'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ACTIVE')))
    .annotate({
      description: 'The initial state of the plan. Allowed input values are CREATED and ACTIVE.',
    }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The detailed description of the plan.' }),
  ),
  billing_cycles: BillingCycleListSchema,
  payment_preferences: PaymentPreferencesSchema,
  taxes: Schema.optionalKey(TaxesSchema),
  quantity_supported: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
  }),
})
  .annotate({ description: 'The create plan request details.' })
  .annotate({ identifier: 'plan_request_POST' })

export type PlanRequestPOST = Schema.Schema.Type<typeof PlanRequestPOSTSchema>

export const PlansActivate422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PLAN_STATUS_INVALID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Invalid plan status for activate action; plan status should be either created or inactive.',
            ),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'plans.activate-422' })

export type PlansActivate422 = Schema.Schema.Type<typeof PlansActivate422Schema>

export const PlansCreate400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('The value of a field does not conform to the expected format.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(Schema.Literal('A required field is missing.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MIN_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too short.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MIN_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('The integer value of a field is too small.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MAX_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('The integer value of a field is too large.'),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'plans.create-400' })

export type PlansCreate400 = Schema.Schema.Type<typeof PlansCreate400Schema>

export const PlansDeactivate422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PLAN_STATUS_INVALID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Invalid plan status for deactivate action; plan status should be active.',
            ),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'plans.deactivate-422' })

export type PlansDeactivate422 = Schema.Schema.Type<typeof PlansDeactivate422Schema>

export const PlansPatch400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('UNSUPPORTED_PATCH_OPERATION')),
          description: Schema.optionalKey(
            Schema.Literal('The specified patch operation not supported for this field.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PATCH_PATH')),
          description: Schema.optionalKey(Schema.Literal('The specified field cannot be patched.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PATCH_PATH')),
          description: Schema.optionalKey(
            Schema.Literal('Multiple operations on the same field are not allowed.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('The value of a field does not conform to the expected format.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal("The field is not eligible for '$value' patch operation."),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'plans.patch-400' })

export type PlansPatch400 = Schema.Schema.Type<typeof PlansPatch400Schema>

export const PlansPatch422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PLAN_STATUS_INACTIVE')),
          description: Schema.optionalKey(
            Schema.Literal('Status update is the only patchable filed on an inactive plan.'),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'plans.patch-422' })

export type PlansPatch422 = Schema.Schema.Type<typeof PlansPatch422Schema>

export const PlansUpdatePricingSchemes400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(Schema.Literal('A required field is missing.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'plans.update-pricing-schemes-400' })

export type PlansUpdatePricingSchemes400 = Schema.Schema.Type<
  typeof PlansUpdatePricingSchemes400Schema
>

export const PlansUpdatePricingSchemes422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CURRENCY_MISMATCH')),
          description: Schema.optionalKey(
            Schema.Literal("The currency code is different from the plan's currency code."),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
          description: Schema.optionalKey(
            Schema.Literal('The provided billing cycle sequence is not available.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_SCHEME')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The new pricing scheme should be of the same type as that of the old one.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_AMOUNT')),
          description: Schema.optionalKey(Schema.Literal('Free tiers are not supported.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('Tier(s) are missing for some quantities.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('The specified quantity overlaps with multiple pricing tiers.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_MODEL')),
          description: Schema.optionalKey(
            Schema.Literal('The specified pricing model is not supported for trial billing cycle.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('FIXED_PRICE_NOT_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Fixed price is not supported for tiered pricing schemes.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_QUANTITY')),
          description: Schema.optionalKey(
            Schema.Literal('Tier starting quantity must be less than ending quantity.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PRICING_SCHEME_UPDATE_NOT_ALLOWED')),
          description: Schema.optionalKey(
            Schema.Literal('Pricing scheme update is not allowed for the plan.'),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'plans.update-pricing-schemes-422' })

export type PlansUpdatePricingSchemes422 = Schema.Schema.Type<
  typeof PlansUpdatePricingSchemes422Schema
>

export const ShippingTypeSchema = Schema.Literals([
  'SHIPPING',
  'PICKUP',
  'PICKUP_IN_STORE',
  'PICKUP_FROM_PERSON',
])
  .annotate({ description: 'A classification for the method of purchase fulfillment.' })
  .annotate({ identifier: 'shipping_type' })

export type ShippingType = Schema.Schema.Type<typeof ShippingTypeSchema>

export const ShippingOptionSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 127, {
      expected: 'a string of at most 127 characters',
    }),
  ).annotate({ description: 'A unique ID that identifies a payer-selected shipping option.' }),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 127, {
      expected: 'a string of at most 127 characters',
    }),
  ).annotate({
    description:
      "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
  }),
  type: Schema.optionalKey(
    ShippingTypeSchema.annotate({
      description: 'A classification for the method of purchase fulfillment.',
    }),
  ),
  amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The shipping cost for the selected option.' }),
  ),
  selected: Schema.Boolean.annotate({
    description:
      'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
  }),
})
  .annotate({
    description:
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
  })
  .annotate({ identifier: 'shipping_option' })

export type ShippingOption = Schema.Schema.Type<typeof ShippingOptionSchema>

export const ShippingOptionListSchema = Schema.Array(ShippingOptionSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
  .annotate({
    description:
      'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
  })
  .annotate({ identifier: 'shipping_option_list' })

export type ShippingOptionList = Schema.Schema.Type<typeof ShippingOptionListSchema>

export const ShippingDetailSchema = Schema.Struct({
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
  options: Schema.optionalKey(ShippingOptionListSchema),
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
    }).annotate({
      description:
        'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    }),
  ),
})
  .annotate({ description: 'The shipping details.' })
  .annotate({ identifier: 'shipping_detail' })

export type ShippingDetail = Schema.Schema.Type<typeof ShippingDetailSchema>

export const SubscriberSchema = (() => {
  const M0 = PayerBaseSchema
  const M1 = Schema.Struct({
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
  })
  const M2 = Schema.Struct({}).annotate({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  })
  const M3 = Schema.Struct({
    shipping_address: Schema.optionalKey(ShippingDetailSchema),
    payment_source: Schema.optionalKey(PaymentSourceResponseSchema),
  })
  const M4 = Schema.Struct({}).annotate({ description: 'The subscriber response information.' })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type & typeof M4.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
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
})().annotate({ identifier: 'subscriber' })

export type Subscriber = Schema.Schema.Type<typeof SubscriberSchema>

export const SubscriberRequestSchema = (() => {
  const M0 = PayerBaseSchema
  const M1 = Schema.Struct({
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
  })
  const M2 = Schema.Struct({}).annotate({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  })
  const M3 = Schema.Struct({
    shipping_address: Schema.optionalKey(ShippingDetailSchema),
    payment_source: Schema.optionalKey(PaymentSourceSchema),
  })
  const M4 = Schema.Struct({}).annotate({ description: 'The subscriber request information .' })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type & typeof M4.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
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
})().annotate({ identifier: 'subscriber_request' })

export type SubscriberRequest = Schema.Schema.Type<typeof SubscriberRequestSchema>

export const SubscriptionStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'APPROVAL_PENDING',
      'APPROVED',
      'ACTIVE',
      'SUSPENDED',
      'CANCELLED',
      'EXPIRED',
    ]).annotate({ description: 'The status of the subscription.' }),
  ),
  status_change_note: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The reason or notes for the status of the subscription.' }),
  ),
  status_update_time: Schema.optionalKey(DateTimeSchema.annotate({ readOnly: true })),
})
  .annotate({ description: 'The subscription status details.' })
  .annotate({ identifier: 'subscription_status' })

export type SubscriptionStatus = Schema.Schema.Type<typeof SubscriptionStatusSchema>

export const SubscriptionBillingInfoSchema = Schema.Struct({
  outstanding_balance: MoneySchema.annotate({
    description: 'The total pending bill amount, to be paid by the subscriber.',
  }),
  cycle_executions: Schema.optionalKey(CycleExecutionListSchema),
  last_payment: Schema.optionalKey(
    LastPaymentDetailsSchema.annotate({
      description: 'The details for the last payment of the subscription.',
      readOnly: true,
    }),
  ),
  next_billing_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The next date and time for billing this subscription, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
  final_payment_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the final billing cycle occurs, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
  failed_payments_count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999),
  ).annotate({
    description:
      'The number of consecutive payment failures. Resets to `0` after a successful payment. If this reaches the `payment_failure_threshold` value, the subscription updates to the `SUSPENDED` state.',
    readOnly: true,
  }),
  last_failed_payment: Schema.optionalKey(
    FailedPaymentDetailsSchema.annotate({
      description: 'The details for the last failed payment of the subscription.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'The billing details for the subscription. If the subscription was or is active, these fields are populated.',
  })
  .annotate({ identifier: 'subscription_billing_info' })

export type SubscriptionBillingInfo = Schema.Schema.Type<typeof SubscriptionBillingInfoSchema>

export const SubscriptionSchema = (() => {
  const M0 = SubscriptionStatusSchema
  const M1 = Schema.Unknown
  const M2 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'The PayPal-generated ID for the subscription.', readOnly: true }),
    ),
    plan_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'The ID of the plan.' }),
    ),
    start_time: Schema.optionalKey(DateTimeSchema),
    quantity: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({ description: 'The quantity of the product in the subscription.' }),
    ),
    shipping_amount: Schema.optionalKey(MoneySchema),
    subscriber: Schema.optionalKey(SubscriberSchema),
    billing_info: Schema.optionalKey(SubscriptionBillingInfoSchema.annotate({ readOnly: true })),
    create_time: Schema.optionalKey(DateTimeSchema.annotate({ readOnly: true })),
    update_time: Schema.optionalKey(DateTimeSchema.annotate({ readOnly: true })),
    custom_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\x20-\x7E]+/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 127, {
          expected: 'a string of at most 127 characters',
        }),
      ).annotate({ description: 'The custom id for the subscription. Can be invoice id.' }),
    ),
    plan_overridden: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the subscription has overridden any plan attributes.',
        readOnly: true,
      }),
    ),
    plan: Schema.Struct({
      product_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^PROD-[A-Z0-9]*$/),
          Schema.makeFilter((input) => [...input].length === 22, {
            expected: 'a string of 22 characters',
          }),
        ).annotate({ description: 'The ID for the product.' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 127, {
            expected: 'a string of at most 127 characters',
          }),
        ).annotate({ description: 'The plan name.' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 127, {
            expected: 'a string of at most 127 characters',
          }),
        ).annotate({ description: 'The detailed description of the plan.' }),
      ),
      billing_cycles: Schema.optionalKey(BillingCycleListSchema),
      payment_preferences: Schema.optionalKey(PaymentPreferencesSchema),
      taxes: Schema.optionalKey(TaxesSchema),
      quantity_supported: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
      }),
    }).annotate({ description: 'The plan details.' }),
    links: Schema.optionalKey(LinkDescriptionListSchema),
  })
  const M3 = Schema.Struct({}).annotate({ description: 'The subscription details.' })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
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
})().annotate({ identifier: 'subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionActivateRequestSchema = Schema.Struct({
  reason: Schema.optionalKey(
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
        'The reason for activation of a subscription. Required to reactivate the subscription.',
    }),
  ),
})
  .annotate({ description: 'The activate subscription request details.' })
  .annotate({ identifier: 'subscription_activate_request' })

export type SubscriptionActivateRequest = Schema.Schema.Type<
  typeof SubscriptionActivateRequestSchema
>

export const SubscriptionCancelRequestSchema = Schema.Struct({
  reason: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'The reason for the cancellation of a subscription.' }),
})
  .annotate({ description: 'The cancel subscription request details.' })
  .annotate({ identifier: 'subscription_cancel_request' })

export type SubscriptionCancelRequest = Schema.Schema.Type<typeof SubscriptionCancelRequestSchema>

export const SubscriptionCaptureRequestSchema = Schema.Struct({
  note: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'The reason or note for the subscription charge.' }),
  capture_type: Schema.Literal('OUTSTANDING_BALANCE').annotate({
    description: 'The type of capture.',
  }),
  amount: MoneySchema.annotate({
    description:
      'The amount of the outstanding balance. This value cannot be greater than the current outstanding balance amount.',
  }),
})
  .annotate({ description: 'The charge amount from the subscriber.' })
  .annotate({ identifier: 'subscription_capture_request' })

export type SubscriptionCaptureRequest = Schema.Schema.Type<typeof SubscriptionCaptureRequestSchema>

export const SubscriptionRequestPostSchema = Schema.Struct({
  plan_id: Schema.String.check(
    Schema.isPattern(/^P-[A-Z0-9]*$/),
    Schema.makeFilter((input) => [...input].length === 26, {
      expected: 'a string of 26 characters',
    }),
  ).annotate({ description: 'The ID of the plan.' }),
  start_time: DateTimeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('Current time')),
  ).annotate({
    description:
      'The date and time when the subscription started, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  }),
  quantity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'The quantity of the product in the subscription.' }),
  ),
  shipping_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The shipping charges.' }),
  ),
  subscriber: Schema.optionalKey(SubscriberRequestSchema),
  auto_renewal: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'DEPRECATED. Indicates whether the subscription auto-renews after the billing cycles complete.',
    jsonSchemaDeprecated: true,
  }),
  application_context: Schema.optionalKey(ApplicationContextSchema),
  custom_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\x20-\x7E]+/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The custom id for the subscription. Can be invoice id.' }),
  ),
  plan: Schema.optionalKey(
    PlanOverrideSchema.annotate({
      description:
        'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
    }),
  ),
  merchant_inventory: Schema.optionalKey(
    MerchantInventorySchema.annotate({
      description: "Merchant's inventory identifier details for the WPS hosted button.",
    }),
  ),
})
  .annotate({ description: 'The create subscription request details.' })
  .annotate({ identifier: 'subscription_request_post' })

export type SubscriptionRequestPost = Schema.Schema.Type<typeof SubscriptionRequestPostSchema>

export const SubscriptionReviseRequestSchema = Schema.Struct({
  plan_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^P-[A-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: 'The unique PayPal-generated ID for the plan.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'The quantity of the product or service in the subscription.' }),
  ),
  shipping_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The shipping charges.' }),
  ),
  shipping_address: Schema.optionalKey(
    ShippingDetailSchema.annotate({ description: 'The shipping address of the subscriber.' }),
  ),
  application_context: Schema.Struct({
    brand_name: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 127, {
          expected: 'a string of at most 127 characters',
        }),
      ).annotate({
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site.',
      }),
    ),
    locale: Schema.optionalKey(
      LanguageSchema.annotate({
        description:
          'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
      }),
    ),
    shipping_preference: Schema.Literals(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
      .annotate({ description: 'The location from which the shipping address is derived.' }),
    payment_method: Schema.optionalKey(
      Schema.Struct({
        payee_preferred: Schema.optionalKey(PayeePaymentMethodPreferenceSchema),
      }).annotate({ description: 'The customer and merchant payment preferences.' }),
    ),
    return_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 10, {
        expected: 'a string of at least 10 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The URL where the customer is redirected after the customer approves the payment.',
    }),
    cancel_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 10, {
        expected: 'a string of at least 10 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The URL where the customer is redirected after the customer cancels the payment.',
    }),
  }).annotate({
    description:
      'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
  }),
  plan: Schema.optionalKey(
    PlanOverrideSchema.annotate({
      description:
        'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
    }),
  ),
})
  .annotate({
    description:
      "The request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  })
  .annotate({ identifier: 'subscription_revise_request' })

export type SubscriptionReviseRequest = Schema.Schema.Type<typeof SubscriptionReviseRequestSchema>

export const SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema = Schema.Array(
  LinkDescriptionSchema,
)
  .annotate({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })
  .annotate({ identifier: 'subscription_revise_response_definitions-link_description_list' })

export type SubscriptionReviseResponseDefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema
>

export const SubscriptionReviseResponseSchema = Schema.Struct({
  plan_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^P-[A-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({ description: 'The unique PayPal-generated ID for the plan.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'The quantity of the product or service in the subscription.' }),
  ),
  shipping_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The shipping charges.' }),
  ),
  shipping_address: Schema.optionalKey(
    ShippingDetailSchema.annotate({ description: 'The shipping address of the subscriber.' }),
  ),
  plan: Schema.optionalKey(
    PlanOverrideSchema.annotate({
      description:
        'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
    }),
  ),
  plan_overridden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the subscription has overridden any plan attributes.',
      readOnly: true,
    }),
  ),
  links: Schema.optionalKey(SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema),
})
  .annotate({
    description:
      "The response to a request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  })
  .annotate({ identifier: 'subscription_revise_response' })

export type SubscriptionReviseResponse = Schema.Schema.Type<typeof SubscriptionReviseResponseSchema>

export const SubscriptionSuspendRequestSchema = Schema.Struct({
  reason: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'The reason for suspension of the Subscription.' }),
})
  .annotate({ description: 'The suspend subscription request details.' })
  .annotate({ identifier: 'subscription_suspend_request' })

export type SubscriptionSuspendRequest = Schema.Schema.Type<typeof SubscriptionSuspendRequestSchema>

export const SubscriptionsActivate400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too long.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.activate-400' })

export type SubscriptionsActivate400 = Schema.Schema.Type<typeof SubscriptionsActivate400Schema>

export const SubscriptionsActivate422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_STATUS_INVALID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Invalid subscription status for activate action; subscription status should be suspended.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Subscription cannot be activated after payment failure threshold has reached.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
          description: Schema.optionalKey(
            Schema.Literal('This subscription should be activated by the system.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
          description: Schema.optionalKey(
            Schema.Literal('This subscription should be activated by the merchant.'),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.activate-422' })

export type SubscriptionsActivate422 = Schema.Schema.Type<typeof SubscriptionsActivate422Schema>

export const SubscriptionsCancel400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too long.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.cancel-400' })

export type SubscriptionsCancel400 = Schema.Schema.Type<typeof SubscriptionsCancel400Schema>

export const SubscriptionsCancel422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_STATUS_INVALID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Invalid subscription status for cancel action; subscription status should be active or suspended.',
            ),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.cancel-422' })

export type SubscriptionsCancel422 = Schema.Schema.Type<typeof SubscriptionsCancel422Schema>

export const SubscriptionsCapture400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUEST_BODY')),
          description: Schema.optionalKey(Schema.Literal('Request body is missing.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(Schema.Literal('A required field is missing.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.capture-400' })

export type SubscriptionsCapture400 = Schema.Schema.Type<typeof SubscriptionsCapture400Schema>

export const SubscriptionsCapture422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIBER_ACCOUNT_LOCKED')),
          description: Schema.optionalKey(Schema.Literal('Subscriber Account Locked.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIBER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('Subscriber Account Closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIBER_ACCOUNT_RESTRICTED')),
          description: Schema.optionalKey(Schema.Literal('Subscriber Account Restricted.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_STATUS_INVALID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Invalid subscription status for capture action; subscription status should be active or suspended or expired.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('ZERO_OUTSTANDING_BALANCE')),
          description: Schema.optionalKey(
            Schema.Literal('Current outstanding balance should be greater than zero.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CURRENCY_MISMATCH')),
          description: Schema.optionalKey(
            Schema.Literal("The currency code is different from the subscription's currency code."),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The capture amount can not be greater than the current outstanding balance.',
            ),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.capture-422' })

export type SubscriptionsCapture422 = Schema.Schema.Type<typeof SubscriptionsCapture422Schema>

export const SubscriptionsCreate400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('The value of a field does not conform to the expected format.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MIN_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('The integer value of a field is too small.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MAX_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('The integer value of a field is too large.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('Start time must be a valid future date and time.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUEST_BODY')),
          description: Schema.optionalKey(Schema.Literal('Request body is missing.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(Schema.Literal('A required field is missing.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too long.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.create-400' })

export type SubscriptionsCreate400 = Schema.Schema.Type<typeof SubscriptionsCreate400Schema>

export const SubscriptionsCreate422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PLAN_STATUS_INVALID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Invalid plan status for subscription creation; plan status should be active.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_CANNOT_HAVE_QUANTITY')),
          description: Schema.optionalKey(
            Schema.Literal(
              "Subscription can't have quantity as the plan does not support quantity.",
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CARD_SUBSCRIPTIONS_NOT_ENABLED')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('3DS_CARDS_NOT_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Cards that require 3DS authentication not supported.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
          description: Schema.optionalKey(
            Schema.Literal('The provided billing cycle sequence is not available.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_SCHEME')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The override plan pricing scheme should be of the same type as that of the original plan.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_AMOUNT')),
          description: Schema.optionalKey(Schema.Literal('Free tiers are not supported.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('Tier(s) are missing for some quantities.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('The specified quantity overlaps with multiple pricing tiers.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_MODEL')),
          description: Schema.optionalKey(
            Schema.Literal('The specified pricing model is not supported for trial billing cycle.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('FIXED_PRICE_NOT_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Fixed price is not supported for tiered pricing schemes.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_QUANTITY')),
          description: Schema.optionalKey(
            Schema.Literal('Tier starting quantity must be less than ending quantity.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CURRENCY_MISMATCH')),
          description: Schema.optionalKey(
            Schema.Literal("The currency code is different from the plan's currency code."),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.create-422' })

export type SubscriptionsCreate422 = Schema.Schema.Type<typeof SubscriptionsCreate422Schema>

export const SubscriptionsPatch400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('UNSUPPORTED_PATCH_OPERATION')),
          description: Schema.optionalKey(
            Schema.Literal('The specified patch operation not supported for this field.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PATCH_PATH')),
          description: Schema.optionalKey(Schema.Literal('The specified field cannot be patched.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PATCH_PATH')),
          description: Schema.optionalKey(
            Schema.Literal('Multiple operations on the same field are not allowed.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('The value of a field does not conform to the expected format.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MIN_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too short.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MIN_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('The integer value of a field is too small.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MAX_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('The integer value of a field is too large.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUEST_BODY')),
          description: Schema.optionalKey(Schema.Literal('Request body is missing.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(Schema.Literal('A required field is missing.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.patch-400' })

export type SubscriptionsPatch400 = Schema.Schema.Type<typeof SubscriptionsPatch400Schema>

export const SubscriptionsPatch422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_STATUS_INVALID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Invalid subscription status for patch action; subscription status should be either active or suspended.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CARD_SUBSCRIPTIONS_NOT_ENABLED')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('3DS_CARDS_NOT_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Cards that require 3DS authentication not supported.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('BILLING_CYCLE_EXECUTION_COMPLETED')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Update cannot be performed on a billing cycle that has completed execution.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The new outstanding balance cannot be greater than the current outstanding balance.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_BILLING_TOTAL_CYCLES')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The total cycles cannot be less than the number of billing cycles completed.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_AMOUNT')),
          description: Schema.optionalKey(Schema.Literal('Free tiers are not supported.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('Tier(s) are missing for some quantities.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('The specified quantity overlaps with multiple pricing tiers.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_MODEL')),
          description: Schema.optionalKey(
            Schema.Literal('The specified pricing model is not supported for trial billing cycle.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('FIXED_PRICE_NOT_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Fixed price is not supported for tiered pricing schemes.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_QUANTITY')),
          description: Schema.optionalKey(
            Schema.Literal('Tier starting quantity must be less than ending quantity.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_START_TIME')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The start time cannot be updated for a subscription that has been activated.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CURRENCY_MISMATCH')),
          description: Schema.optionalKey(
            Schema.Literal("The currency code is different from the subscription's currency code."),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.patch-422' })

export type SubscriptionsPatch422 = Schema.Schema.Type<typeof SubscriptionsPatch422Schema>

export const SubscriptionsRevise400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('The value of a field does not conform to the expected format.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MIN_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('The integer value of a field is too small.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MAX_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal('The integer value of a field is too large.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUEST_BODY')),
          description: Schema.optionalKey(Schema.Literal('Request body is missing.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(Schema.Literal('A required field is missing.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.revise-400' })

export type SubscriptionsRevise400 = Schema.Schema.Type<typeof SubscriptionsRevise400Schema>

export const SubscriptionsRevise404Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_RESOURCE_ID')),
          description: Schema.optionalKey(Schema.Literal('Requested resource ID was not found.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.revise-404' })

export type SubscriptionsRevise404 = Schema.Schema.Type<typeof SubscriptionsRevise404Schema>

export const SubscriptionsRevise422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PLAN_PRODUCT_NOT_COMPATIBLE')),
          description: Schema.optionalKey(
            Schema.Literal('The old and the new plans should be for the same product.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
          description: Schema.optionalKey(
            Schema.Literal('The provided billing cycle sequence is not available.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_SCHEME')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The override plan pricing scheme should be of the same type as that of the original plan.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_AMOUNT')),
          description: Schema.optionalKey(Schema.Literal('Free tiers are not supported.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('Tier(s) are missing for some quantities.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
          description: Schema.optionalKey(
            Schema.Literal('The specified quantity overlaps with multiple pricing tiers.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_MODEL')),
          description: Schema.optionalKey(
            Schema.Literal('The specified pricing model is not supported for trial billing cycle.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('FIXED_PRICE_NOT_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Fixed price is not supported for tiered pricing schemes.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PRICING_TIER_QUANTITY')),
          description: Schema.optionalKey(
            Schema.Literal('Tier starting quantity must be less than ending quantity.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CURRENCY_MISMATCH')),
          description: Schema.optionalKey(
            Schema.Literal("The currency code is different from the plan's currency code."),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.revise-422' })

export type SubscriptionsRevise422 = Schema.Schema.Type<typeof SubscriptionsRevise422Schema>

export const SubscriptionsSuspend400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is too long.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.suspend-400' })

export type SubscriptionsSuspend400 = Schema.Schema.Type<typeof SubscriptionsSuspend400Schema>

export const SubscriptionsSuspend422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_ACCOUNT_CLOSED')),
          description: Schema.optionalKey(Schema.Literal('User account locked or closed.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('SUBSCRIPTION_STATUS_INVALID')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Invalid subscription status for suspend action; subscription status should be active.',
            ),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.suspend-422' })

export type SubscriptionsSuspend422 = Schema.Schema.Type<typeof SubscriptionsSuspend422Schema>

export const SubscriptionsTransactions400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('The value of a field does not conform to the expected format.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('The value of a field is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(Schema.Literal('A required field is missing.')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: 'subscriptions.transactions-400' })

export type SubscriptionsTransactions400 = Schema.Schema.Type<
  typeof SubscriptionsTransactions400Schema
>

export const TransactionSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'COMPLETED',
      'DECLINED',
      'PARTIALLY_REFUNDED',
      'PENDING',
      'REFUNDED',
      'FAILED',
    ]).annotate({ description: 'The status of the captured payment.', readOnly: true }),
  ),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'The PayPal-generated transaction ID.', readOnly: true }),
  amount_with_breakdown: AmountWithBreakdownSchema,
  payer_name: Schema.optionalKey(
    NameSchema.annotate({ description: 'The name of the customer.', readOnly: true }),
  ),
  payer_email: Schema.optionalKey(
    EmailAddressSchema.annotate({ description: 'The email ID of the customer.', readOnly: true }),
  ),
  time: DateTimeSchema.annotate({
    description:
      'The date and time when the transaction was processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    readOnly: true,
  }),
})
  .annotate({ description: 'The transaction details.' })
  .annotate({ identifier: 'transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TransactionListSchema = Schema.Array(TransactionSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
  .annotate({ description: 'An array of transactions.' })
  .annotate({ identifier: 'transaction_list' })

export type TransactionList = Schema.Schema.Type<typeof TransactionListSchema>

export const TransactionsListSchema = Schema.Struct({
  transactions: Schema.optionalKey(TransactionListSchema),
  total_items: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(500000000),
    ).annotate({ description: 'The total number of items.' }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000000),
    ).annotate({ description: 'The total number of pages.' }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
})
  .annotate({ description: 'The list transactions for a subscription request details.' })
  .annotate({ identifier: 'transactions_list' })

export type TransactionsList = Schema.Schema.Type<typeof TransactionsListSchema>

export const UpdatePricingSchemeRequestSchema = Schema.Struct({
  billing_cycle_sequence: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(99),
  ).annotate({ description: 'The billing cycle sequence.' }),
  pricing_scheme: PricingSchemeSchema,
})
  .annotate({ description: 'The update pricing scheme request details.' })
  .annotate({ identifier: 'update_pricing_scheme_request' })

export type UpdatePricingSchemeRequest = Schema.Schema.Type<typeof UpdatePricingSchemeRequestSchema>

export const UpdatePricingSchemeRequestListSchema = Schema.Array(UpdatePricingSchemeRequestSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(99))
  .annotate({ description: 'An array of pricing schemes.' })
  .annotate({ identifier: 'update_pricing_scheme_request_list' })

export type UpdatePricingSchemeRequestList = Schema.Schema.Type<
  typeof UpdatePricingSchemeRequestListSchema
>

export const UpdatePricingSchemesListRequestSchema = Schema.Struct({
  pricing_schemes: UpdatePricingSchemeRequestListSchema,
})
  .annotate({ description: 'The update pricing scheme request details.' })
  .annotate({ identifier: 'update_pricing_schemes_list_request' })

export type UpdatePricingSchemesListRequest = Schema.Schema.Type<
  typeof UpdatePricingSchemesListRequestSchema
>

export const PreferParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
  ),
)
export const PaypalRequestIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProductIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
)
export const PageSizeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
  ),
)
export const PageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
  ),
)
export const IdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
)
export const StartTimeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 20, {
        expected: 'a string of at least 20 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
)
export const EndTimeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 20, {
        expected: 'a string of at least 20 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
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
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PatchRequestSchema)) },
  },
}

export const DefaultResponse = {
  description: 'The default response.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorDefaultSchema)) },
  },
}
