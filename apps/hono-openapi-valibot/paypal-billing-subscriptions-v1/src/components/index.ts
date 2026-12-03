import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const _400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '400' }),
)

export type _400 = v.InferOutput<typeof _400Schema>

export const _401Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_ACCOUNT_STATUS'),
              description: v.literal('Account validations failed for the user.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '401' }),
)

export type _401 = v.InferOutput<typeof _401Schema>

export const _403Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('PERMISSION_DENIED'),
              description: v.literal(
                'You do not have permission to access or perform operations on this resource.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '403' }),
)

export type _403 = v.InferOutput<typeof _403Schema>

export const _404Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_RESOURCE_ID'),
              description: v.literal(
                'Specified resource ID does not exist. Please check the resource ID and try again.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '404' }),
)

export type _404 = v.InferOutput<typeof _404Schema>

export const _422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CURRENCY_MISMATCH'),
              description: v.literal(
                'All currency codes in the request should be of similar value.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MULTIPLE_FREE_TRIAL_BILLING_CYCLES_NOT_SUPPORTED'),
              description: v.literal('Only one free trial billing cycle is allowed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MORE_THAN_TWO_TRIAL_BILLING_CYCLE_NOT_SUPPORTED'),
              description: v.literal('Only two trial billing cycles are allowed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REGULAR_BILLING_CYCLE'),
              description: v.literal('Plan should have at least one regular billing cycle.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MULTIPLE_REGULAR_BILLING_CYCLES_NOT_SUPPORTED'),
              description: v.literal('Only one regular billing cycle is allowed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_BILLING_CYCLE_SEQUENCE'),
              description: v.literal(
                'Billing cycle sequence should start with `1` and be consecutive.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_BILLING_CYCLE_SEQUENCE'),
              description: v.literal('Trial Billing cycle should precede regular billing cycle.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_TRIAL_BILLING_TOTAL_CYCLES'),
              description: v.literal("Total cycles for trial billing must be greater than '0'."),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_AMOUNT'),
              description: v.literal('Free tiers are not supported.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_PRICING_SCHEME_TIERS'),
              description: v.literal('Tier(s) are missing for some quantities.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('OVERLAPPING_PRICING_SCHEME_TIERS'),
              description: v.literal(
                'The specified quantity overlaps with multiple pricing tiers.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_MODEL'),
              description: v.literal(
                'The specified pricing model is not supported for trial billing cycle.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('FIXED_PRICE_NOT_SUPPORTED'),
              description: v.literal('Fixed price is not supported for tiered pricing schemes.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_QUANTITY'),
              description: v.literal('Tier starting quantity must be less than ending quantity.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_QUANTITY_SUPPORTED'),
              description: v.literal('Quantity is always supported for volume and tiered plans.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CURRENCY_NOT_SUPPORTED_FOR_RECEIVER'),
              description: v.literal(
                'This currency cannot be accepted for this recipient’s account.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_METADATA_CUSTOM_NOTE'),
              description: v.literal('Merchant custom note cannot exceed 255 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_METADATA_INVOICE_ID'),
              description: v.literal('Invoice id cannot exceed 127 characters.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '422' }),
)

export type _422 = v.InferOutput<typeof _422Schema>

export const AccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
    v.description('The account identifier for a PayPal account.'),
  ),
  v.metadata({ ref: 'account_id' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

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

export const AmountWithBreakdownSchema = v.pipe(
  v.pipe(
    v.object({
      gross_amount: v.pipe(
        MoneySchema,
        v.description('The amount for this transaction.'),
        v.metadata({ readOnly: true }),
      ),
      total_item_amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description('The item total for the transaction.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      fee_amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description('The fee details for the transaction.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      shipping_amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description('The shipping amount for the transaction.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      tax_amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description('The tax amount for the transaction.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      net_amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'The net amount that the payee receives for this transaction in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code>.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description(
      'The breakdown details for the amount. Includes the gross, tax, fee, and shipping amounts.',
    ),
  ),
  v.metadata({ ref: 'amount_with_breakdown' }),
)

export type AmountWithBreakdown = v.InferOutput<typeof AmountWithBreakdownSchema>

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

export const PayeePaymentMethodPreferenceSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED']), 'UNRESTRICTED'),
    v.description('The merchant-preferred payment methods.'),
  ),
  v.metadata({ ref: 'payee_payment_method_preference' }),
)

export type PayeePaymentMethodPreference = v.InferOutput<typeof PayeePaymentMethodPreferenceSchema>

export const ApplicationContextSchema = v.pipe(
  v.pipe(
    v.object({
      brand_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The label that overrides the business name in the PayPal account on the PayPal site.',
          ),
        ),
      ),
      locale: v.optional(
        v.pipe(
          LanguageSchema,
          v.description(
            'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
          ),
        ),
      ),
      shipping_preference: v.pipe(
        v.optional(
          v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
          'GET_FROM_FILE',
        ),
        v.description('The location from which the shipping address is derived.'),
      ),
      user_action: v.pipe(
        v.optional(v.picklist(['CONTINUE', 'SUBSCRIBE_NOW']), 'SUBSCRIBE_NOW'),
        v.description(
          'Configures the label name to `Continue` or `Subscribe Now` for subscription consent experience.',
        ),
      ),
      payment_method: v.optional(
        v.pipe(
          v.partial(v.object({ payee_preferred: PayeePaymentMethodPreferenceSchema })),
          v.description('The customer and merchant payment preferences.'),
        ),
      ),
      return_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
        v.description(
          'The URL where the customer is redirected after the customer approves the payment.',
        ),
      ),
      cancel_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
        v.description(
          'The URL where the customer is redirected after the customer cancels the payment.',
        ),
      ),
    }),
    v.description(
      'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
    ),
  ),
  v.metadata({ ref: 'application_context' }),
)

export type ApplicationContext = v.InferOutput<typeof ApplicationContextSchema>

export const LiabilityShiftSchema = v.pipe(
  v.pipe(
    v.picklist(['NO', 'POSSIBLE', 'UNKNOWN']),
    v.description("Liability shift indicator. The outcome of the issuer's authentication."),
  ),
  v.metadata({ ref: 'liability_shift' }),
)

export type LiabilityShift = v.InferOutput<typeof LiabilityShiftSchema>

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

export const AuthenticationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        liability_shift: LiabilityShiftSchema,
        three_d_secure: ThreeDSecureAuthenticationResponseSchema,
      }),
    ),
    v.description('Results of Authentication such as 3D Secure.'),
  ),
  v.metadata({ ref: 'authentication_response' }),
)

export type AuthenticationResponse = v.InferOutput<typeof AuthenticationResponseSchema>

export const PricingTierSchema = v.pipe(
  v.pipe(
    v.object({
      starting_quantity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
          v.minCodePoints(1),
          v.maxCodePoints(32),
        ),
        v.description('The starting quantity for the tier.'),
      ),
      ending_quantity: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
            v.minCodePoints(1),
            v.maxCodePoints(32),
          ),
          v.description('The ending quantity for the tier. Optional for the last tier.'),
        ),
      ),
      amount: v.pipe(MoneySchema, v.description('The pricing amount for the tier.')),
    }),
    v.description('The pricing tier details.'),
  ),
  v.metadata({ ref: 'pricing_tier' }),
)

export type PricingTier = v.InferOutput<typeof PricingTierSchema>

export const PricingTierListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PricingTierSchema), v.minLength(1), v.maxLength(32)),
    v.description(
      'An array of pricing tiers which are used for billing volume/tiered plans. pricing_model field has to be specified.',
    ),
  ),
  v.metadata({ ref: 'pricing_tier_list' }),
)

export type PricingTierList = v.InferOutput<typeof PricingTierListSchema>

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

export const PricingSchemeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
          v.description('The version of the pricing scheme.'),
          v.metadata({ readOnly: true }),
        ),
        fixed_price: v.pipe(
          MoneySchema,
          v.description(
            'The fixed amount to charge for the subscription. The changes to fixed amount are applicable to both existing and future subscriptions. For existing subscriptions, payments within 10 days of price change are not affected.',
          ),
        ),
        pricing_model: v.pipe(
          v.picklist(['VOLUME', 'TIERED']),
          v.description('The pricing model for tiered plan. The `tiers` parameter is required.'),
        ),
        tiers: PricingTierListSchema,
        create_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when this pricing scheme was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
        update_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when this pricing scheme was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The pricing scheme details.'),
  ),
  v.metadata({ ref: 'pricing_scheme' }),
)

export type PricingScheme = v.InferOutput<typeof PricingSchemeSchema>

export const FrequencySchema = v.pipe(
  v.pipe(
    v.object({
      interval_unit: v.pipe(
        v.picklist(['DAY', 'WEEK', 'MONTH', 'YEAR']),
        v.description('The interval at which the subscription is charged or billed.'),
      ),
      interval_count: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)), 1),
        v.description(
          'The number of intervals after which a subscriber is billed. For example, if the `interval_unit` is `DAY` with an `interval_count` of  `2`, the subscription is billed once every two days. The following table lists the maximum allowed values for the `interval_count` for each `interval_unit`:<table><thead><tr><th><code>Interval unit</code></th><th>Maximum interval count</th></tr></thead><tbody><tr><td><code>DAY</code></td><td align="right">365</td></tr><tr><td><code>WEEK</code></td><td align="right">52</td></tr><tr><td><code>MONTH</code></td><td align="right">12</td></tr><tr><td><code>YEAR</code></td><td align="right">1</td></tr></tbody></table>',
        ),
      ),
    }),
    v.description('The frequency of the billing cycle.'),
  ),
  v.metadata({ ref: 'frequency' }),
)

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const BillingCycleSchema = v.pipe(
  v.pipe(
    v.object({
      pricing_scheme: v.optional(
        v.pipe(
          PricingSchemeSchema,
          v.description(
            'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
          ),
        ),
      ),
      frequency: v.pipe(
        FrequencySchema,
        v.description('The frequency details for this billing cycle.'),
      ),
      tenure_type: v.pipe(
        v.picklist(['REGULAR', 'TRIAL']),
        v.description(
          'The tenure type of the billing cycle. In case of a plan having trial cycle, only 2 trial cycles are allowed per plan.',
        ),
      ),
      sequence: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
        v.description(
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
        ),
      ),
      total_cycles: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)), 1),
        v.description(
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        ),
      ),
    }),
    v.description('The billing cycle details.'),
  ),
  v.metadata({ ref: 'billing_cycle' }),
)

export type BillingCycle = v.InferOutput<typeof BillingCycleSchema>

export const BillingCycleListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BillingCycleSchema), v.minLength(1), v.maxLength(12)),
    v.description(
      'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
    ),
  ),
  v.metadata({ ref: 'billing_cycle_list' }),
)

export type BillingCycleList = v.InferOutput<typeof BillingCycleListSchema>

export const BillingCycleOverrideSchema = v.pipe(
  v.pipe(
    v.object({
      pricing_scheme: v.optional(
        v.pipe(
          PricingSchemeSchema,
          v.description(
            'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
          ),
        ),
      ),
      sequence: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
        v.description(
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
        ),
      ),
      total_cycles: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
          v.description(
            'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
          ),
        ),
      ),
    }),
    v.description(
      'The billing cycle details to override at subscription level. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
    ),
  ),
  v.metadata({ ref: 'billing_cycle_override' }),
)

export type BillingCycleOverride = v.InferOutput<typeof BillingCycleOverrideSchema>

export const BillingCycleOverrideListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BillingCycleOverrideSchema), v.minLength(1), v.maxLength(12)),
    v.description(
      'An array of billing cycles for trial billing and regular billing. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
    ),
  ),
  v.metadata({ ref: 'billing_cycle_override_list' }),
)

export type BillingCycleOverrideList = v.InferOutput<typeof BillingCycleOverrideListSchema>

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

export const MerchantPartnerCustomerIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(22)),
    v.description('The unique ID for a customer generated by PayPal.'),
  ),
  v.metadata({ ref: 'merchant_partner_customer_id' }),
)

export type MerchantPartnerCustomerId = v.InferOutput<typeof MerchantPartnerCustomerIdSchema>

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

export const CustomerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: MerchantPartnerCustomerIdSchema,
        email_address: v.pipe(
          EmailSchema,
          v.description(
            'Email address of the buyer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants. For all other use cases we do not expect partners/merchant to send email_address of their customer.',
          ),
        ),
        phone: v.pipe(
          PhoneWithTypeSchema,
          v.description(
            'The phone number of the buyer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
          ),
        ),
      }),
    ),
    v.description("The details about a customer in PayPal's system of record."),
  ),
  v.metadata({ ref: 'customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const StoreInVaultInstructionSchema = v.pipe(
  v.pipe(
    v.literal('ON_SUCCESS'),
    v.description('Defines how and when the payment source gets vaulted.'),
  ),
  v.metadata({ ref: 'store_in_vault_instruction' }),
)

export type StoreInVaultInstruction = v.InferOutput<typeof StoreInVaultInstructionSchema>

export const VaultInstructionBaseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ store_in_vault: StoreInVaultInstructionSchema })),
    v.description(
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
    ),
  ),
  v.metadata({ ref: 'vault_instruction_base' }),
)

export type VaultInstructionBase = v.InferOutput<typeof VaultInstructionBaseSchema>

export const CardVerificationSchema = v.pipe(
  v.pipe(
    v.object({
      method: v.pipe(
        v.optional(
          v.picklist(['SCA_ALWAYS', 'SCA_WHEN_REQUIRED', '3D_SECURE', 'AVS_CVV']),
          'SCA_WHEN_REQUIRED',
        ),
        v.description('The method used for card verification.'),
      ),
    }),
    v.description(
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
    ),
  ),
  v.metadata({ ref: 'card_verification' }),
)

export type CardVerification = v.InferOutput<typeof CardVerificationSchema>

export const CardAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customer: CustomerSchema,
        vault: v.pipe(
          VaultInstructionBaseSchema,
          v.description('Instruction to vault the card based on the specified strategy.'),
        ),
        verification: v.pipe(
          CardVerificationSchema,
          v.description(
            'Instruction to optionally verify the card based on the specified strategy.',
          ),
        ),
      }),
    ),
    v.description('Additional attributes associated with the use of this card.'),
  ),
  v.metadata({ ref: 'card_attributes' }),
)

export type CardAttributes = v.InferOutput<typeof CardAttributesSchema>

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
    v.description('An array of request-related HATEOAS links.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'definitions-link_description_list' }),
)

export type DefinitionsLinkDescriptionList = v.InferOutput<
  typeof DefinitionsLinkDescriptionListSchema
>

export const VaultResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The PayPal-generated ID for the saved payment source.'),
        ),
        status: v.pipe(
          v.picklist(['VAULTED', 'CREATED', 'APPROVED']),
          v.description('The vault status.'),
          v.metadata({ deprecated: true }),
        ),
        customer: v.pipe(
          v.partial(v.object({ id: MerchantPartnerCustomerIdSchema })),
          v.description("The details about a customer in PayPal's system of record."),
        ),
        links: DefinitionsLinkDescriptionListSchema,
      }),
    ),
    v.description('The details about a saved payment source.'),
  ),
  v.metadata({ ref: 'vault_response' }),
)

export type VaultResponse = v.InferOutput<typeof VaultResponseSchema>

export const CardAttributesResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ vault: VaultResponseSchema })),
    v.description('Additional attributes associated with the use of this card.'),
  ),
  v.metadata({ ref: 'card_attributes_response' }),
)

export type CardAttributesResponse = v.InferOutput<typeof CardAttributesResponseSchema>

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
      'UNKNOWN',
    ]),
    v.description('The card network or brand. Applies to credit, debit, gift, and payment cards.'),
  ),
  v.metadata({ ref: 'card_brand' }),
)

export type CardBrand = v.InferOutput<typeof CardBrandSchema>

export const CardBrandListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(CardBrandSchema), v.minLength(1), v.maxLength(256)),
    v.description('Array of brands or networks associated with the card.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'card_brand_list' }),
)

export type CardBrandList = v.InferOutput<typeof CardBrandListSchema>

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

export const CardFromRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expiry: v.pipe(
          DateYearMonthSchema,
          v.description(
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        last_digits: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9]{2,}/), v.minCodePoints(2), v.maxCodePoints(4)),
          v.description('The last digits of the payment card.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Representation of card details as received in the request.'),
  ),
  v.metadata({ ref: 'card_from_request' }),
)

export type CardFromRequest = v.InferOutput<typeof CardFromRequestSchema>

export const CardTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN']),
    v.description('Type of card. i.e Credit, Debit and so on.'),
  ),
  v.metadata({ ref: 'card_type' }),
)

export type CardType = v.InferOutput<typeof CardTypeSchema>

export const CardResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(300)),
          v.description("The card holder's name as it appears on the card."),
        ),
        last_digits: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9]{2,}/)),
          v.description('The last digits of the payment card.'),
          v.metadata({ readOnly: true }),
        ),
        brand: v.pipe(
          CardBrandSchema,
          v.description('The card brand or network. Typically used in the response.'),
          v.metadata({ readOnly: true }),
        ),
        available_networks: CardBrandListSchema,
        type: v.pipe(CardTypeSchema, v.description('The payment card type.')),
        authentication_result: AuthenticationResponseSchema,
        attributes: CardAttributesResponseSchema,
        from_request: CardFromRequestSchema,
        expiry: v.pipe(
          DateYearMonthSchema,
          v.description(
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        bin_details: v.pipe(
          BinDetailsSchema,
          v.description('Bank Identification Number (BIN) details used to fund a payment.'),
        ),
      }),
    ),
    v.description('The payment card to use to fund a payment. Card can be a credit or debit card.'),
  ),
  v.metadata({ ref: 'card_response' }),
)

export type CardResponse = v.InferOutput<typeof CardResponseSchema>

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

export const CardResponseWithBillingAddressSchema = v.pipe(
  v.intersect([
    CardResponseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(300)),
          v.description("The card holder's name as it appears on the card."),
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
        expiry: v.pipe(
          DateYearMonthSchema,
          v.description(
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        currency_code: v.pipe(
          CurrencyCodeSchema,
          v.description('Currency code of the given instrument'),
        ),
      }),
    ),
    v.pipe(
      v.object({}),
      v.description(
        'The payment card used to fund the payment. Card can be a credit or debit card.',
      ),
    ),
  ]),
  v.metadata({ ref: 'card_response_with_billing_address' }),
)

export type CardResponseWithBillingAddress = v.InferOutput<
  typeof CardResponseWithBillingAddressSchema
>

export const CycleExecutionSchema = v.pipe(
  v.pipe(
    v.object({
      tenure_type: v.pipe(
        v.picklist(['REGULAR', 'TRIAL']),
        v.description('The type of the billing cycle.'),
        v.metadata({ readOnly: true }),
      ),
      sequence: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(99)),
        v.description('The order in which to run this cycle among other billing cycles.'),
      ),
      cycles_completed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9999)),
        v.description('The number of billing cycles that have completed.'),
        v.metadata({ readOnly: true }),
      ),
      cycles_remaining: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9999)),
          v.description(
            'For a finite billing cycle, cycles_remaining is the number of remaining cycles. For an infinite billing cycle, cycles_remaining is set as 0.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      current_pricing_scheme_version: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
          v.description('The active pricing scheme version for the billing cycle.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      total_cycles: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
          v.description(
            'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('The regular and trial execution details for a billing cycle.'),
  ),
  v.metadata({ ref: 'cycle_execution' }),
)

export type CycleExecution = v.InferOutput<typeof CycleExecutionSchema>

export const CycleExecutionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(CycleExecutionSchema), v.minLength(0), v.maxLength(3)),
    v.description('The trial and regular billing executions.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'cycle_execution_list' }),
)

export type CycleExecutionList = v.InferOutput<typeof CycleExecutionListSchema>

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

export const FailedPaymentDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
        MoneySchema,
        v.description('The failed payment amount.'),
        v.metadata({ readOnly: true }),
      ),
      time: v.pipe(
        DateTimeSchema,
        v.description(
          'The date and time when the failed payment was made, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
        v.metadata({ readOnly: true }),
      ),
      reason_code: v.optional(
        v.pipe(
          v.picklist([
            'PAYMENT_DENIED',
            'INTERNAL_SERVER_ERROR',
            'PAYEE_ACCOUNT_RESTRICTED',
            'PAYER_ACCOUNT_RESTRICTED',
            'PAYER_CANNOT_PAY',
            'SENDING_LIMIT_EXCEEDED',
            'TRANSACTION_RECEIVING_LIMIT_EXCEEDED',
            'CURRENCY_MISMATCH',
          ]),
          v.description('The reason code for the payment failure.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      next_payment_retry_time: v.optional(
        v.pipe(
          DateTimeSchema,
          v.description(
            'The time when the retry attempt for the failed payment occurs, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('The details for the failed payment of the subscription.'),
  ),
  v.metadata({ ref: 'failed_payment_details' }),
)

export type FailedPaymentDetails = v.InferOutput<typeof FailedPaymentDetailsSchema>

export const LastPaymentDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          MoneySchema,
          v.description('The last payment amount.'),
          v.metadata({ readOnly: true }),
        ),
        time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the last payment was made, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The details for the last payment.'),
  ),
  v.metadata({ ref: 'last_payment_details' }),
)

export type LastPaymentDetails = v.InferOutput<typeof LastPaymentDetailsSchema>

export const LinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(10)),
    v.description(
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'link_description_list' }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

export const MerchantInventorySchema = v.pipe(v.any(), v.metadata({ ref: 'merchant_inventory' }))

export type MerchantInventory = v.InferOutput<typeof MerchantInventorySchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prefix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("The prefix, or title, to the party's name."),
        ),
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
        middle_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
          ),
        ),
        suffix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("The suffix for the party's name."),
        ),
        full_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description("When the party is a person, the party's full name."),
        ),
      }),
    ),
    v.description('The name of the party.'),
  ),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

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

export const PaymentPreferencesSchema = v.pipe(
  v.pipe(
    v.object({
      auto_bill_outstanding: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
        ),
      ),
      setup_fee: v.optional(
        v.pipe(MoneySchema, v.description('The initial set-up fee for the service.')),
      ),
      setup_fee_failure_action: v.pipe(
        v.optional(v.picklist(['CONTINUE', 'CANCEL']), 'CANCEL'),
        v.description(
          'The action to take on the subscription if the initial payment for the setup fails.',
        ),
      ),
      payment_failure_threshold: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)), 0),
        v.description(
          'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
        ),
      ),
    }),
    v.description('The payment preferences for a subscription.'),
  ),
  v.metadata({ ref: 'payment_preferences' }),
)

export type PaymentPreferences = v.InferOutput<typeof PaymentPreferencesSchema>

export const PaymentPreferencesOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auto_bill_outstanding: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
          ),
        ),
        setup_fee: v.pipe(MoneySchema, v.description('The initial set-up fee for the service.')),
        setup_fee_failure_action: v.pipe(
          v.picklist(['CONTINUE', 'CANCEL']),
          v.description(
            'The action to take on the subscription if the initial payment for the setup fails.',
          ),
        ),
        payment_failure_threshold: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
          v.description(
            'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
          ),
        ),
      }),
    ),
    v.description('The payment preferences to override at subscription level.'),
  ),
  v.metadata({ ref: 'payment_preferences_override' }),
)

export type PaymentPreferencesOverride = v.InferOutput<typeof PaymentPreferencesOverrideSchema>

export const PaymentSourceSchema = v.pipe(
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
              attributes: v.pipe(
                CardAttributesSchema,
                v.description('Additional attributes associated with the use of this card.'),
              ),
            }),
          ),
          v.description(
            'The payment card to use to fund a payment. Can be a credit or debit card.',
          ),
        ),
      }),
    ),
    v.description(
      'The payment source definition. To be eligible to create subscription using debit or credit card, you will need to sign up here (https://www.paypal.com/bizsignup/entry/product/ppcp). Please note, its available only for non-3DS cards and for merchants in US and AU regions.',
    ),
  ),
  v.metadata({ ref: 'payment_source' }),
)

export type PaymentSource = v.InferOutput<typeof PaymentSourceSchema>

export const PaymentSourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ card: CardResponseWithBillingAddressSchema })),
    v.description('The payment source used to fund the payment.'),
  ),
  v.metadata({ ref: 'payment_source_response' }),
)

export type PaymentSourceResponse = v.InferOutput<typeof PaymentSourceResponseSchema>

export const PercentageSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)),
    v.description(
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
    ),
  ),
  v.metadata({ ref: 'percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const TaxesSchema = v.pipe(
  v.pipe(
    v.object({
      percentage: v.pipe(
        PercentageSchema,
        v.description('The tax percentage on the billing amount.'),
      ),
      inclusive: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Indicates whether the tax was already included in the billing amount.'),
      ),
    }),
    v.description('The tax details.'),
  ),
  v.metadata({ ref: 'taxes' }),
)

export type Taxes = v.InferOutput<typeof TaxesSchema>

export const PlanSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^P-[A-Z0-9]*$/), v.codePoints(26)),
          v.description('The unique PayPal-generated ID for the plan.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      product_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^PROD-[A-Z0-9]*$/), v.codePoints(22)),
          v.description('The ID for the product.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The plan name.'),
        ),
      ),
      status: v.optional(
        v.pipe(v.picklist(['CREATED', 'INACTIVE', 'ACTIVE']), v.description('The plan status.')),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The detailed description of the plan.'),
        ),
      ),
      billing_cycles: v.optional(BillingCycleListSchema),
      payment_preferences: v.optional(PaymentPreferencesSchema),
      taxes: v.optional(TaxesSchema),
      quantity_supported: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
        ),
      ),
      create_time: v.optional(
        v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the plan was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      update_time: v.optional(
        v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the plan was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      links: v.optional(LinkDescriptionListSchema),
    }),
    v.description('The plan details.'),
  ),
  v.metadata({ ref: 'plan' }),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const PlanListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PlanSchema), v.minLength(0), v.maxLength(32767)),
    v.description('An array of plans.'),
  ),
  v.metadata({ ref: 'plan_list' }),
)

export type PlanList = v.InferOutput<typeof PlanListSchema>

export const PlanCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        plans: PlanListSchema,
        total_items: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500000000)),
          v.description('The total number of items.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000000)),
          v.description('The total number of pages.'),
        ),
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('The list of plans with details.'),
  ),
  v.metadata({ ref: 'plan_collection' }),
)

export type PlanCollection = v.InferOutput<typeof PlanCollectionSchema>

export const TaxesOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        percentage: v.pipe(
          PercentageSchema,
          v.description('The tax percentage on the billing amount.'),
        ),
        inclusive: v.pipe(
          v.boolean(),
          v.description('Indicates whether the tax was already included in the billing amount.'),
        ),
      }),
    ),
    v.description('The tax details.'),
  ),
  v.metadata({ ref: 'taxes_override' }),
)

export type TaxesOverride = v.InferOutput<typeof TaxesOverrideSchema>

export const PlanOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        billing_cycles: BillingCycleOverrideListSchema,
        payment_preferences: PaymentPreferencesOverrideSchema,
        taxes: TaxesOverrideSchema,
      }),
    ),
    v.description(
      'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
    ),
  ),
  v.metadata({ ref: 'plan_override' }),
)

export type PlanOverride = v.InferOutput<typeof PlanOverrideSchema>

export const PlanRequestPOSTSchema = v.pipe(
  v.pipe(
    v.object({
      product_id: v.pipe(
        v.pipe(v.string(), v.regex(/^PROD-[A-Z0-9]*$/), v.codePoints(22)),
        v.description('The ID of the product created through Catalog Products API.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The plan name.'),
      ),
      status: v.pipe(
        v.optional(v.picklist(['CREATED', 'INACTIVE', 'ACTIVE']), 'ACTIVE'),
        v.description(
          'The initial state of the plan. Allowed input values are CREATED and ACTIVE.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The detailed description of the plan.'),
        ),
      ),
      billing_cycles: BillingCycleListSchema,
      payment_preferences: PaymentPreferencesSchema,
      taxes: v.optional(TaxesSchema),
      quantity_supported: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
        ),
      ),
    }),
    v.description('The create plan request details.'),
  ),
  v.metadata({ ref: 'plan_request_POST' }),
)

export type PlanRequestPOST = v.InferOutput<typeof PlanRequestPOSTSchema>

export const PlansActivate422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('PLAN_STATUS_INVALID'),
              description: v.literal(
                'Invalid plan status for activate action; plan status should be either created or inactive.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'plans.activate-422' }),
)

export type PlansActivate422 = v.InferOutput<typeof PlansActivate422Schema>

export const PlansCreate400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'The value of a field does not conform to the expected format.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MIN_LENGTH'),
              description: v.literal('The value of a field is too short.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MIN_VALUE'),
              description: v.literal('The integer value of a field is too small.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MAX_VALUE'),
              description: v.literal('The integer value of a field is too large.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'plans.create-400' }),
)

export type PlansCreate400 = v.InferOutput<typeof PlansCreate400Schema>

export const PlansDeactivate422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('PLAN_STATUS_INVALID'),
              description: v.literal(
                'Invalid plan status for deactivate action; plan status should be active.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'plans.deactivate-422' }),
)

export type PlansDeactivate422 = v.InferOutput<typeof PlansDeactivate422Schema>

export const PlansPatch400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('UNSUPPORTED_PATCH_OPERATION'),
              description: v.literal('The specified patch operation not supported for this field.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PATCH_PATH'),
              description: v.literal('The specified field cannot be patched.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PATCH_PATH'),
              description: v.literal('Multiple operations on the same field are not allowed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'The value of a field does not conform to the expected format.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal("The field is not eligible for '$value' patch operation."),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'plans.patch-400' }),
)

export type PlansPatch400 = v.InferOutput<typeof PlansPatch400Schema>

export const PlansPatch422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('PLAN_STATUS_INACTIVE'),
              description: v.literal(
                'Status update is the only patchable filed on an inactive plan.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'plans.patch-422' }),
)

export type PlansPatch422 = v.InferOutput<typeof PlansPatch422Schema>

export const PlansUpdatePricingSchemes400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'plans.update-pricing-schemes-400' }),
)

export type PlansUpdatePricingSchemes400 = v.InferOutput<typeof PlansUpdatePricingSchemes400Schema>

export const PlansUpdatePricingSchemes422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('CURRENCY_MISMATCH'),
              description: v.literal(
                "The currency code is different from the plan's currency code.",
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_BILLING_CYCLE_SEQUENCE'),
              description: v.literal('The provided billing cycle sequence is not available.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_SCHEME'),
              description: v.literal(
                'The new pricing scheme should be of the same type as that of the old one.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_AMOUNT'),
              description: v.literal('Free tiers are not supported.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_PRICING_SCHEME_TIERS'),
              description: v.literal('Tier(s) are missing for some quantities.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('OVERLAPPING_PRICING_SCHEME_TIERS'),
              description: v.literal(
                'The specified quantity overlaps with multiple pricing tiers.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_MODEL'),
              description: v.literal(
                'The specified pricing model is not supported for trial billing cycle.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('FIXED_PRICE_NOT_SUPPORTED'),
              description: v.literal('Fixed price is not supported for tiered pricing schemes.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_QUANTITY'),
              description: v.literal('Tier starting quantity must be less than ending quantity.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('PRICING_SCHEME_UPDATE_NOT_ALLOWED'),
              description: v.literal('Pricing scheme update is not allowed for the plan.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'plans.update-pricing-schemes-422' }),
)

export type PlansUpdatePricingSchemes422 = v.InferOutput<typeof PlansUpdatePricingSchemes422Schema>

export const ShippingTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['SHIPPING', 'PICKUP', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON']),
    v.description('A classification for the method of purchase fulfillment.'),
  ),
  v.metadata({ ref: 'shipping_type' }),
)

export type ShippingType = v.InferOutput<typeof ShippingTypeSchema>

export const ShippingOptionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(127)),
        v.description('A unique ID that identifies a payer-selected shipping option.'),
      ),
      label: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(127)),
        v.description(
          "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
        ),
      ),
      type: v.optional(
        v.pipe(
          ShippingTypeSchema,
          v.description('A classification for the method of purchase fulfillment.'),
        ),
      ),
      amount: v.optional(
        v.pipe(MoneySchema, v.description('The shipping cost for the selected option.')),
      ),
      selected: v.pipe(
        v.boolean(),
        v.description(
          'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
        ),
      ),
    }),
    v.description(
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
    ),
  ),
  v.metadata({ ref: 'shipping_option' }),
)

export type ShippingOption = v.InferOutput<typeof ShippingOptionSchema>

export const ShippingOptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ShippingOptionSchema), v.minLength(0), v.maxLength(10)),
    v.description(
      'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
    ),
  ),
  v.metadata({ ref: 'shipping_option_list' }),
)

export type ShippingOptionList = v.InferOutput<typeof ShippingOptionListSchema>

export const ShippingDetailSchema = v.pipe(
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
        type: v.pipe(
          v.picklist(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON']),
          v.description(
            'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
          ),
        ),
        options: ShippingOptionListSchema,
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
  v.metadata({ ref: 'shipping_detail' }),
)

export type ShippingDetail = v.InferOutput<typeof ShippingDetailSchema>

export const SubscriberSchema = v.pipe(
  v.intersect([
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
      }),
    ),
    v.pipe(
      v.object({}),
      v.description(
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      ),
    ),
    v.partial(
      v.object({
        shipping_address: ShippingDetailSchema,
        payment_source: PaymentSourceResponseSchema,
      }),
    ),
    v.pipe(v.object({}), v.description('The subscriber response information.')),
  ]),
  v.metadata({ ref: 'subscriber' }),
)

export type Subscriber = v.InferOutput<typeof SubscriberSchema>

export const SubscriberRequestSchema = v.pipe(
  v.intersect([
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
      }),
    ),
    v.pipe(
      v.object({}),
      v.description(
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      ),
    ),
    v.partial(
      v.object({ shipping_address: ShippingDetailSchema, payment_source: PaymentSourceSchema }),
    ),
    v.pipe(v.object({}), v.description('The subscriber request information .')),
  ]),
  v.metadata({ ref: 'subscriber_request' }),
)

export type SubscriberRequest = v.InferOutput<typeof SubscriberRequestSchema>

export const SubscriptionStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist([
            'APPROVAL_PENDING',
            'APPROVED',
            'ACTIVE',
            'SUSPENDED',
            'CANCELLED',
            'EXPIRED',
          ]),
          v.description('The status of the subscription.'),
        ),
        status_change_note: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The reason or notes for the status of the subscription.'),
        ),
        status_update_time: v.pipe(DateTimeSchema, v.metadata({ readOnly: true })),
      }),
    ),
    v.description('The subscription status details.'),
  ),
  v.metadata({ ref: 'subscription_status' }),
)

export type SubscriptionStatus = v.InferOutput<typeof SubscriptionStatusSchema>

export const SubscriptionBillingInfoSchema = v.pipe(
  v.pipe(
    v.object({
      outstanding_balance: v.pipe(
        MoneySchema,
        v.description('The total pending bill amount, to be paid by the subscriber.'),
      ),
      cycle_executions: v.optional(CycleExecutionListSchema),
      last_payment: v.optional(
        v.pipe(
          LastPaymentDetailsSchema,
          v.description('The details for the last payment of the subscription.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      next_billing_time: v.optional(
        v.pipe(
          DateTimeSchema,
          v.description(
            'The next date and time for billing this subscription, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      final_payment_time: v.optional(
        v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the final billing cycle occurs, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      failed_payments_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
        v.description(
          'The number of consecutive payment failures. Resets to `0` after a successful payment. If this reaches the `payment_failure_threshold` value, the subscription updates to the `SUSPENDED` state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      last_failed_payment: v.optional(
        v.pipe(
          FailedPaymentDetailsSchema,
          v.description('The details for the last failed payment of the subscription.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description(
      'The billing details for the subscription. If the subscription was or is active, these fields are populated.',
    ),
  ),
  v.metadata({ ref: 'subscription_billing_info' }),
)

export type SubscriptionBillingInfo = v.InferOutput<typeof SubscriptionBillingInfoSchema>

export const SubscriptionSchema = v.pipe(
  v.intersect([
    SubscriptionStatusSchema,
    v.any(),
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
          v.description('The PayPal-generated ID for the subscription.'),
          v.metadata({ readOnly: true }),
        ),
        plan_id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
          v.description('The ID of the plan.'),
        ),
        start_time: DateTimeSchema,
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
            v.minCodePoints(1),
            v.maxCodePoints(32),
          ),
          v.description('The quantity of the product in the subscription.'),
        ),
        shipping_amount: MoneySchema,
        subscriber: SubscriberSchema,
        billing_info: v.pipe(SubscriptionBillingInfoSchema, v.metadata({ readOnly: true })),
        create_time: v.pipe(DateTimeSchema, v.metadata({ readOnly: true })),
        update_time: v.pipe(DateTimeSchema, v.metadata({ readOnly: true })),
        custom_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The custom id for the subscription. Can be invoice id.'),
        ),
        plan_overridden: v.pipe(
          v.boolean(),
          v.description('Indicates whether the subscription has overridden any plan attributes.'),
          v.metadata({ readOnly: true }),
        ),
        plan: v.pipe(
          v.object({
            product_id: v.optional(
              v.pipe(
                v.pipe(v.string(), v.regex(/^PROD-[A-Z0-9]*$/), v.codePoints(22)),
                v.description('The ID for the product.'),
              ),
            ),
            name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
                v.description('The plan name.'),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
                v.description('The detailed description of the plan.'),
              ),
            ),
            billing_cycles: v.optional(BillingCycleListSchema),
            payment_preferences: v.optional(PaymentPreferencesSchema),
            taxes: v.optional(TaxesSchema),
            quantity_supported: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
              ),
            ),
          }),
          v.description('The plan details.'),
        ),
        links: LinkDescriptionListSchema,
      }),
    ),
    v.pipe(v.object({}), v.description('The subscription details.')),
  ]),
  v.metadata({ ref: 'subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionActivateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'The reason for activation of a subscription. Required to reactivate the subscription.',
          ),
        ),
      }),
    ),
    v.description('The activate subscription request details.'),
  ),
  v.metadata({ ref: 'subscription_activate_request' }),
)

export type SubscriptionActivateRequest = v.InferOutput<typeof SubscriptionActivateRequestSchema>

export const SubscriptionCancelRequestSchema = v.pipe(
  v.pipe(
    v.object({
      reason: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The reason for the cancellation of a subscription.'),
      ),
    }),
    v.description('The cancel subscription request details.'),
  ),
  v.metadata({ ref: 'subscription_cancel_request' }),
)

export type SubscriptionCancelRequest = v.InferOutput<typeof SubscriptionCancelRequestSchema>

export const SubscriptionCaptureRequestSchema = v.pipe(
  v.pipe(
    v.object({
      note: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The reason or note for the subscription charge.'),
      ),
      capture_type: v.pipe(v.literal('OUTSTANDING_BALANCE'), v.description('The type of capture.')),
      amount: v.pipe(
        MoneySchema,
        v.description(
          'The amount of the outstanding balance. This value cannot be greater than the current outstanding balance amount.',
        ),
      ),
    }),
    v.description('The charge amount from the subscriber.'),
  ),
  v.metadata({ ref: 'subscription_capture_request' }),
)

export type SubscriptionCaptureRequest = v.InferOutput<typeof SubscriptionCaptureRequestSchema>

export const SubscriptionRequestPostSchema = v.pipe(
  v.pipe(
    v.object({
      plan_id: v.pipe(
        v.pipe(v.string(), v.regex(/^P-[A-Z0-9]*$/), v.codePoints(26)),
        v.description('The ID of the plan.'),
      ),
      start_time: v.pipe(
        v.optional(DateTimeSchema, 'Current time'),
        v.description(
          'The date and time when the subscription started, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
      ),
      quantity: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
            v.minCodePoints(1),
            v.maxCodePoints(32),
          ),
          v.description('The quantity of the product in the subscription.'),
        ),
      ),
      shipping_amount: v.optional(v.pipe(MoneySchema, v.description('The shipping charges.'))),
      subscriber: v.optional(SubscriberRequestSchema),
      auto_renewal: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'DEPRECATED. Indicates whether the subscription auto-renews after the billing cycles complete.',
        ),
        v.metadata({ deprecated: true }),
      ),
      application_context: v.optional(ApplicationContextSchema),
      custom_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The custom id for the subscription. Can be invoice id.'),
        ),
      ),
      plan: v.optional(
        v.pipe(
          PlanOverrideSchema,
          v.description(
            'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
          ),
        ),
      ),
      merchant_inventory: v.optional(
        v.pipe(
          MerchantInventorySchema,
          v.description("Merchant's inventory identifier details for the WPS hosted button."),
        ),
      ),
    }),
    v.description('The create subscription request details.'),
  ),
  v.metadata({ ref: 'subscription_request_post' }),
)

export type SubscriptionRequestPost = v.InferOutput<typeof SubscriptionRequestPostSchema>

export const SubscriptionReviseRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        plan_id: v.pipe(
          v.pipe(v.string(), v.regex(/^P-[A-Z0-9]*$/), v.codePoints(26)),
          v.description('The unique PayPal-generated ID for the plan.'),
        ),
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
            v.minCodePoints(1),
            v.maxCodePoints(32),
          ),
          v.description('The quantity of the product or service in the subscription.'),
        ),
        shipping_amount: v.pipe(MoneySchema, v.description('The shipping charges.')),
        shipping_address: v.pipe(
          ShippingDetailSchema,
          v.description('The shipping address of the subscriber.'),
        ),
        application_context: v.pipe(
          v.object({
            brand_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
                v.description(
                  'The label that overrides the business name in the PayPal account on the PayPal site.',
                ),
              ),
            ),
            locale: v.optional(
              v.pipe(
                LanguageSchema,
                v.description(
                  'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
                ),
              ),
            ),
            shipping_preference: v.pipe(
              v.optional(
                v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
                'GET_FROM_FILE',
              ),
              v.description('The location from which the shipping address is derived.'),
            ),
            payment_method: v.optional(
              v.pipe(
                v.partial(v.object({ payee_preferred: PayeePaymentMethodPreferenceSchema })),
                v.description('The customer and merchant payment preferences.'),
              ),
            ),
            return_url: v.pipe(
              v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
              v.description(
                'The URL where the customer is redirected after the customer approves the payment.',
              ),
            ),
            cancel_url: v.pipe(
              v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
              v.description(
                'The URL where the customer is redirected after the customer cancels the payment.',
              ),
            ),
          }),
          v.description(
            'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
          ),
        ),
        plan: v.pipe(
          PlanOverrideSchema,
          v.description(
            'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
          ),
        ),
      }),
    ),
    v.description(
      "The request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
    ),
  ),
  v.metadata({ ref: 'subscription_revise_request' }),
)

export type SubscriptionReviseRequest = v.InferOutput<typeof SubscriptionReviseRequestSchema>

export const SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.array(LinkDescriptionSchema),
    v.description(
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'subscription_revise_response_definitions-link_description_list' }),
)

export type SubscriptionReviseResponseDefinitionsLinkDescriptionList = v.InferOutput<
  typeof SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema
>

export const SubscriptionReviseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        plan_id: v.pipe(
          v.pipe(v.string(), v.regex(/^P-[A-Z0-9]*$/), v.codePoints(26)),
          v.description('The unique PayPal-generated ID for the plan.'),
        ),
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/),
            v.minCodePoints(1),
            v.maxCodePoints(32),
          ),
          v.description('The quantity of the product or service in the subscription.'),
        ),
        shipping_amount: v.pipe(MoneySchema, v.description('The shipping charges.')),
        shipping_address: v.pipe(
          ShippingDetailSchema,
          v.description('The shipping address of the subscriber.'),
        ),
        plan: v.pipe(
          PlanOverrideSchema,
          v.description(
            'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
          ),
        ),
        plan_overridden: v.pipe(
          v.boolean(),
          v.description('Indicates whether the subscription has overridden any plan attributes.'),
          v.metadata({ readOnly: true }),
        ),
        links: SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema,
      }),
    ),
    v.description(
      "The response to a request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
    ),
  ),
  v.metadata({ ref: 'subscription_revise_response' }),
)

export type SubscriptionReviseResponse = v.InferOutput<typeof SubscriptionReviseResponseSchema>

export const SubscriptionSuspendRequestSchema = v.pipe(
  v.pipe(
    v.object({
      reason: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The reason for suspension of the Subscription.'),
      ),
    }),
    v.description('The suspend subscription request details.'),
  ),
  v.metadata({ ref: 'subscription_suspend_request' }),
)

export type SubscriptionSuspendRequest = v.InferOutput<typeof SubscriptionSuspendRequestSchema>

export const SubscriptionsActivate400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.activate-400' }),
)

export type SubscriptionsActivate400 = v.InferOutput<typeof SubscriptionsActivate400Schema>

export const SubscriptionsActivate422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_STATUS_INVALID'),
              description: v.literal(
                'Invalid subscription status for activate action; subscription status should be suspended.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED'),
              description: v.literal(
                'Subscription cannot be activated after payment failure threshold has reached.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED'),
              description: v.literal('This subscription should be activated by the system.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED'),
              description: v.literal('This subscription should be activated by the merchant.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.activate-422' }),
)

export type SubscriptionsActivate422 = v.InferOutput<typeof SubscriptionsActivate422Schema>

export const SubscriptionsCancel400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.cancel-400' }),
)

export type SubscriptionsCancel400 = v.InferOutput<typeof SubscriptionsCancel400Schema>

export const SubscriptionsCancel422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_STATUS_INVALID'),
              description: v.literal(
                'Invalid subscription status for cancel action; subscription status should be active or suspended.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.cancel-422' }),
)

export type SubscriptionsCancel422 = v.InferOutput<typeof SubscriptionsCancel422Schema>

export const SubscriptionsCapture400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUEST_BODY'),
              description: v.literal('Request body is missing.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.capture-400' }),
)

export type SubscriptionsCapture400 = v.InferOutput<typeof SubscriptionsCapture400Schema>

export const SubscriptionsCapture422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIBER_ACCOUNT_LOCKED'),
              description: v.literal('Subscriber Account Locked.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIBER_ACCOUNT_CLOSED'),
              description: v.literal('Subscriber Account Closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIBER_ACCOUNT_RESTRICTED'),
              description: v.literal('Subscriber Account Restricted.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_STATUS_INVALID'),
              description: v.literal(
                'Invalid subscription status for capture action; subscription status should be active or suspended or expired.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('ZERO_OUTSTANDING_BALANCE'),
              description: v.literal('Current outstanding balance should be greater than zero.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CURRENCY_MISMATCH'),
              description: v.literal(
                "The currency code is different from the subscription's currency code.",
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE'),
              description: v.literal(
                'The capture amount can not be greater than the current outstanding balance.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.capture-422' }),
)

export type SubscriptionsCapture422 = v.InferOutput<typeof SubscriptionsCapture422Schema>

export const SubscriptionsCreate400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'The value of a field does not conform to the expected format.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MIN_VALUE'),
              description: v.literal('The integer value of a field is too small.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MAX_VALUE'),
              description: v.literal('The integer value of a field is too large.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('Start time must be a valid future date and time.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUEST_BODY'),
              description: v.literal('Request body is missing.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.create-400' }),
)

export type SubscriptionsCreate400 = v.InferOutput<typeof SubscriptionsCreate400Schema>

export const SubscriptionsCreate422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('PLAN_STATUS_INVALID'),
              description: v.literal(
                'Invalid plan status for subscription creation; plan status should be active.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_CANNOT_HAVE_QUANTITY'),
              description: v.literal(
                "Subscription can't have quantity as the plan does not support quantity.",
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CARD_SUBSCRIPTIONS_NOT_ENABLED'),
              description: v.literal(
                'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('3DS_CARDS_NOT_SUPPORTED'),
              description: v.literal('Cards that require 3DS authentication not supported.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_BILLING_CYCLE_SEQUENCE'),
              description: v.literal('The provided billing cycle sequence is not available.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_SCHEME'),
              description: v.literal(
                'The override plan pricing scheme should be of the same type as that of the original plan.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_AMOUNT'),
              description: v.literal('Free tiers are not supported.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_PRICING_SCHEME_TIERS'),
              description: v.literal('Tier(s) are missing for some quantities.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('OVERLAPPING_PRICING_SCHEME_TIERS'),
              description: v.literal(
                'The specified quantity overlaps with multiple pricing tiers.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_MODEL'),
              description: v.literal(
                'The specified pricing model is not supported for trial billing cycle.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('FIXED_PRICE_NOT_SUPPORTED'),
              description: v.literal('Fixed price is not supported for tiered pricing schemes.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_QUANTITY'),
              description: v.literal('Tier starting quantity must be less than ending quantity.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CURRENCY_MISMATCH'),
              description: v.literal(
                "The currency code is different from the plan's currency code.",
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.create-422' }),
)

export type SubscriptionsCreate422 = v.InferOutput<typeof SubscriptionsCreate422Schema>

export const SubscriptionsPatch400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('UNSUPPORTED_PATCH_OPERATION'),
              description: v.literal('The specified patch operation not supported for this field.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PATCH_PATH'),
              description: v.literal('The specified field cannot be patched.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PATCH_PATH'),
              description: v.literal('Multiple operations on the same field are not allowed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'The value of a field does not conform to the expected format.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MIN_LENGTH'),
              description: v.literal('The value of a field is too short.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MIN_VALUE'),
              description: v.literal('The integer value of a field is too small.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MAX_VALUE'),
              description: v.literal('The integer value of a field is too large.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUEST_BODY'),
              description: v.literal('Request body is missing.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.patch-400' }),
)

export type SubscriptionsPatch400 = v.InferOutput<typeof SubscriptionsPatch400Schema>

export const SubscriptionsPatch422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_STATUS_INVALID'),
              description: v.literal(
                'Invalid subscription status for patch action; subscription status should be either active or suspended.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CARD_SUBSCRIPTIONS_NOT_ENABLED'),
              description: v.literal(
                'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('3DS_CARDS_NOT_SUPPORTED'),
              description: v.literal('Cards that require 3DS authentication not supported.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('BILLING_CYCLE_EXECUTION_COMPLETED'),
              description: v.literal(
                'Update cannot be performed on a billing cycle that has completed execution.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE'),
              description: v.literal(
                'The new outstanding balance cannot be greater than the current outstanding balance.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_BILLING_TOTAL_CYCLES'),
              description: v.literal(
                'The total cycles cannot be less than the number of billing cycles completed.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_AMOUNT'),
              description: v.literal('Free tiers are not supported.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_PRICING_SCHEME_TIERS'),
              description: v.literal('Tier(s) are missing for some quantities.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('OVERLAPPING_PRICING_SCHEME_TIERS'),
              description: v.literal(
                'The specified quantity overlaps with multiple pricing tiers.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_MODEL'),
              description: v.literal(
                'The specified pricing model is not supported for trial billing cycle.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('FIXED_PRICE_NOT_SUPPORTED'),
              description: v.literal('Fixed price is not supported for tiered pricing schemes.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_QUANTITY'),
              description: v.literal('Tier starting quantity must be less than ending quantity.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_START_TIME'),
              description: v.literal(
                'The start time cannot be updated for a subscription that has been activated.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CURRENCY_MISMATCH'),
              description: v.literal(
                "The currency code is different from the subscription's currency code.",
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.patch-422' }),
)

export type SubscriptionsPatch422 = v.InferOutput<typeof SubscriptionsPatch422Schema>

export const SubscriptionsRevise400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'The value of a field does not conform to the expected format.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MIN_VALUE'),
              description: v.literal('The integer value of a field is too small.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MAX_VALUE'),
              description: v.literal('The integer value of a field is too large.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUEST_BODY'),
              description: v.literal('Request body is missing.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.revise-400' }),
)

export type SubscriptionsRevise400 = v.InferOutput<typeof SubscriptionsRevise400Schema>

export const SubscriptionsRevise404Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_RESOURCE_ID'),
              description: v.literal('Requested resource ID was not found.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.revise-404' }),
)

export type SubscriptionsRevise404 = v.InferOutput<typeof SubscriptionsRevise404Schema>

export const SubscriptionsRevise422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('PLAN_PRODUCT_NOT_COMPATIBLE'),
              description: v.literal('The old and the new plans should be for the same product.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_BILLING_CYCLE_SEQUENCE'),
              description: v.literal('The provided billing cycle sequence is not available.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_SCHEME'),
              description: v.literal(
                'The override plan pricing scheme should be of the same type as that of the original plan.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_AMOUNT'),
              description: v.literal('Free tiers are not supported.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_PRICING_SCHEME_TIERS'),
              description: v.literal('Tier(s) are missing for some quantities.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('OVERLAPPING_PRICING_SCHEME_TIERS'),
              description: v.literal(
                'The specified quantity overlaps with multiple pricing tiers.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_MODEL'),
              description: v.literal(
                'The specified pricing model is not supported for trial billing cycle.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('FIXED_PRICE_NOT_SUPPORTED'),
              description: v.literal('Fixed price is not supported for tiered pricing schemes.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PRICING_TIER_QUANTITY'),
              description: v.literal('Tier starting quantity must be less than ending quantity.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CURRENCY_MISMATCH'),
              description: v.literal(
                "The currency code is different from the plan's currency code.",
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.revise-422' }),
)

export type SubscriptionsRevise422 = v.InferOutput<typeof SubscriptionsRevise422Schema>

export const SubscriptionsSuspend400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.suspend-400' }),
)

export type SubscriptionsSuspend400 = v.InferOutput<typeof SubscriptionsSuspend400Schema>

export const SubscriptionsSuspend422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('SUBSCRIPTION_STATUS_INVALID'),
              description: v.literal(
                'Invalid subscription status for suspend action; subscription status should be active.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.suspend-422' }),
)

export type SubscriptionsSuspend422 = v.InferOutput<typeof SubscriptionsSuspend422Schema>

export const SubscriptionsTransactions400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'The value of a field does not conform to the expected format.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'subscriptions.transactions-400' }),
)

export type SubscriptionsTransactions400 = v.InferOutput<typeof SubscriptionsTransactions400Schema>

export const TransactionSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.optional(
        v.pipe(
          v.picklist([
            'COMPLETED',
            'DECLINED',
            'PARTIALLY_REFUNDED',
            'PENDING',
            'REFUNDED',
            'FAILED',
          ]),
          v.description('The status of the captured payment.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
        v.description('The PayPal-generated transaction ID.'),
        v.metadata({ readOnly: true }),
      ),
      amount_with_breakdown: AmountWithBreakdownSchema,
      payer_name: v.optional(
        v.pipe(
          NameSchema,
          v.description('The name of the customer.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      payer_email: v.optional(
        v.pipe(
          EmailAddressSchema,
          v.description('The email ID of the customer.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      time: v.pipe(
        DateTimeSchema,
        v.description(
          'The date and time when the transaction was processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('The transaction details.'),
  ),
  v.metadata({ ref: 'transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransactionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TransactionSchema), v.minLength(0), v.maxLength(32767)),
    v.description('An array of transactions.'),
  ),
  v.metadata({ ref: 'transaction_list' }),
)

export type TransactionList = v.InferOutput<typeof TransactionListSchema>

export const TransactionsListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transactions: TransactionListSchema,
        total_items: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500000000)),
          v.description('The total number of items.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000000)),
          v.description('The total number of pages.'),
        ),
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('The list transactions for a subscription request details.'),
  ),
  v.metadata({ ref: 'transactions_list' }),
)

export type TransactionsList = v.InferOutput<typeof TransactionsListSchema>

export const UpdatePricingSchemeRequestSchema = v.pipe(
  v.pipe(
    v.object({
      billing_cycle_sequence: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
        v.description('The billing cycle sequence.'),
      ),
      pricing_scheme: PricingSchemeSchema,
    }),
    v.description('The update pricing scheme request details.'),
  ),
  v.metadata({ ref: 'update_pricing_scheme_request' }),
)

export type UpdatePricingSchemeRequest = v.InferOutput<typeof UpdatePricingSchemeRequestSchema>

export const UpdatePricingSchemeRequestListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(UpdatePricingSchemeRequestSchema), v.minLength(1), v.maxLength(99)),
    v.description('An array of pricing schemes.'),
  ),
  v.metadata({ ref: 'update_pricing_scheme_request_list' }),
)

export type UpdatePricingSchemeRequestList = v.InferOutput<
  typeof UpdatePricingSchemeRequestListSchema
>

export const UpdatePricingSchemesListRequestSchema = v.pipe(
  v.pipe(
    v.object({ pricing_schemes: UpdatePricingSchemeRequestListSchema }),
    v.description('The update pricing scheme request details.'),
  ),
  v.metadata({ ref: 'update_pricing_schemes_list_request' }),
)

export type UpdatePricingSchemesListRequest = v.InferOutput<
  typeof UpdatePricingSchemesListRequestSchema
>

export const PreferParamsSchema = resolver(v.optional(v.string(), 'return=minimal'))
export const PaypalRequestIdParamsSchema = resolver(v.string())
export const ProductIdParamsSchema = resolver(
  v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(50)),
)
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(20),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100000),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'false',
    ),
    v.metadata({ default: false }),
  ),
)
export const IdParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
)
export const StartTimeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(64),
  ),
)
export const EndTimeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(64),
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
  content: { 'application/json': { schema: resolver(PatchRequestSchema) } },
}

export const DefaultResponse = {
  description: 'The default response.',
  content: { 'application/json': { schema: resolver(ErrorDefaultSchema) } },
}
