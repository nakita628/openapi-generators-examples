import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const _400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '400' })

export type _400 = z.infer<typeof _400Schema>

export const _401Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_ACCOUNT_STATUS').exactOptional(),
            description: z.literal('Account validations failed for the user.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '401' })

export type _401 = z.infer<typeof _401Schema>

export const _403Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('PERMISSION_DENIED').exactOptional(),
            description: z
              .literal(
                'You do not have permission to access or perform operations on this resource.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '403' })

export type _403 = z.infer<typeof _403Schema>

export const _404Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_RESOURCE_ID').exactOptional(),
            description: z
              .literal(
                'Specified resource ID does not exist. Please check the resource ID and try again.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '404' })

export type _404 = z.infer<typeof _404Schema>

export const _422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('CURRENCY_MISMATCH').exactOptional(),
            description: z
              .literal('All currency codes in the request should be of similar value.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('MULTIPLE_FREE_TRIAL_BILLING_CYCLES_NOT_SUPPORTED').exactOptional(),
            description: z.literal('Only one free trial billing cycle is allowed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MORE_THAN_TWO_TRIAL_BILLING_CYCLE_NOT_SUPPORTED').exactOptional(),
            description: z.literal('Only two trial billing cycles are allowed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REGULAR_BILLING_CYCLE').exactOptional(),
            description: z
              .literal('Plan should have at least one regular billing cycle.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('MULTIPLE_REGULAR_BILLING_CYCLES_NOT_SUPPORTED').exactOptional(),
            description: z.literal('Only one regular billing cycle is allowed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_BILLING_CYCLE_SEQUENCE').exactOptional(),
            description: z
              .literal('Billing cycle sequence should start with `1` and be consecutive.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_BILLING_CYCLE_SEQUENCE').exactOptional(),
            description: z
              .literal('Trial Billing cycle should precede regular billing cycle.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_TRIAL_BILLING_TOTAL_CYCLES').exactOptional(),
            description: z
              .literal("Total cycles for trial billing must be greater than '0'.")
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_AMOUNT').exactOptional(),
            description: z.literal('Free tiers are not supported.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z.literal('Tier(s) are missing for some quantities.').exactOptional(),
          }),
          z.object({
            issue: z.literal('OVERLAPPING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z
              .literal('The specified quantity overlaps with multiple pricing tiers.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_MODEL').exactOptional(),
            description: z
              .literal('The specified pricing model is not supported for trial billing cycle.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('FIXED_PRICE_NOT_SUPPORTED').exactOptional(),
            description: z
              .literal('Fixed price is not supported for tiered pricing schemes.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_QUANTITY').exactOptional(),
            description: z
              .literal('Tier starting quantity must be less than ending quantity.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_QUANTITY_SUPPORTED').exactOptional(),
            description: z
              .literal('Quantity is always supported for volume and tiered plans.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CURRENCY_NOT_SUPPORTED_FOR_RECEIVER').exactOptional(),
            description: z
              .literal('This currency cannot be accepted for this recipient’s account.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_METADATA_CUSTOM_NOTE').exactOptional(),
            description: z
              .literal('Merchant custom note cannot exceed 255 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_METADATA_INVOICE_ID').exactOptional(),
            description: z.literal('Invoice id cannot exceed 127 characters.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '422' })

export type _422 = z.infer<typeof _422Schema>

export const AccountIdSchema = z
  .string()
  .regex(/^[2-9A-HJ-NP-Z]{13}$/)
  .length(13)
  .meta({ description: 'The account identifier for a PayPal account.' })
  .meta({ ref: 'account_id' })

export type AccountId = z.infer<typeof AccountIdSchema>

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

export const AmountWithBreakdownSchema = z
  .object({
    gross_amount: MoneySchema.meta({
      description: 'The amount for this transaction.',
      readOnly: true,
    }),
    total_item_amount: MoneySchema.meta({
      description: 'The item total for the transaction.',
      readOnly: true,
    }).exactOptional(),
    fee_amount: MoneySchema.meta({
      description: 'The fee details for the transaction.',
      readOnly: true,
    }).exactOptional(),
    shipping_amount: MoneySchema.meta({
      description: 'The shipping amount for the transaction.',
      readOnly: true,
    }).exactOptional(),
    tax_amount: MoneySchema.meta({
      description: 'The tax amount for the transaction.',
      readOnly: true,
    }).exactOptional(),
    net_amount: MoneySchema.meta({
      description:
        'The net amount that the payee receives for this transaction in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code>.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'The breakdown details for the amount. Includes the gross, tax, fee, and shipping amounts.',
  })
  .meta({ ref: 'amount_with_breakdown' })

export type AmountWithBreakdown = z.infer<typeof AmountWithBreakdownSchema>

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

export const PayeePaymentMethodPreferenceSchema = z
  .enum(['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED'])
  .default('UNRESTRICTED')
  .meta({ description: 'The merchant-preferred payment methods.' })
  .meta({ ref: 'payee_payment_method_preference' })

export type PayeePaymentMethodPreference = z.infer<typeof PayeePaymentMethodPreferenceSchema>

export const ApplicationContextSchema = z
  .object({
    brand_name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site.',
      })
      .exactOptional(),
    locale: LanguageSchema.meta({
      description:
        'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
    }).exactOptional(),
    shipping_preference: z
      .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
      .default('GET_FROM_FILE')
      .meta({ description: 'The location from which the shipping address is derived.' })
      .exactOptional(),
    user_action: z
      .enum(['CONTINUE', 'SUBSCRIBE_NOW'])
      .default('SUBSCRIBE_NOW')
      .meta({
        description:
          'Configures the label name to `Continue` or `Subscribe Now` for subscription consent experience.',
      })
      .exactOptional(),
    payment_method: z
      .object({ payee_preferred: PayeePaymentMethodPreferenceSchema.exactOptional() })
      .meta({ description: 'The customer and merchant payment preferences.' })
      .exactOptional(),
    return_url: z
      .url()
      .min(10)
      .max(4000)
      .meta({
        description:
          'The URL where the customer is redirected after the customer approves the payment.',
      }),
    cancel_url: z
      .url()
      .min(10)
      .max(4000)
      .meta({
        description:
          'The URL where the customer is redirected after the customer cancels the payment.',
      }),
  })
  .meta({
    description:
      'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
  })
  .meta({ ref: 'application_context' })

export type ApplicationContext = z.infer<typeof ApplicationContextSchema>

export const LiabilityShiftSchema = z
  .enum(['NO', 'POSSIBLE', 'UNKNOWN'])
  .meta({ description: "Liability shift indicator. The outcome of the issuer's authentication." })
  .meta({ ref: 'liability_shift' })

export type LiabilityShift = z.infer<typeof LiabilityShiftSchema>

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

export const AuthenticationResponseSchema = z
  .object({
    liability_shift: LiabilityShiftSchema.exactOptional(),
    three_d_secure: ThreeDSecureAuthenticationResponseSchema.exactOptional(),
  })
  .meta({ description: 'Results of Authentication such as 3D Secure.' })
  .meta({ ref: 'authentication_response' })

export type AuthenticationResponse = z.infer<typeof AuthenticationResponseSchema>

export const PricingTierSchema = z
  .object({
    starting_quantity: z
      .string()
      .regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
      .min(1)
      .max(32)
      .meta({ description: 'The starting quantity for the tier.' }),
    ending_quantity: z
      .string()
      .regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
      .min(1)
      .max(32)
      .meta({ description: 'The ending quantity for the tier. Optional for the last tier.' })
      .exactOptional(),
    amount: MoneySchema.meta({ description: 'The pricing amount for the tier.' }),
  })
  .meta({ description: 'The pricing tier details.' })
  .meta({ ref: 'pricing_tier' })

export type PricingTier = z.infer<typeof PricingTierSchema>

export const PricingTierListSchema = z
  .array(PricingTierSchema)
  .min(1)
  .max(32)
  .meta({
    description:
      'An array of pricing tiers which are used for billing volume/tiered plans. pricing_model field has to be specified.',
  })
  .meta({ ref: 'pricing_tier_list' })

export type PricingTierList = z.infer<typeof PricingTierListSchema>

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

export const PricingSchemeSchema = z
  .object({
    version: z
      .int()
      .min(0)
      .max(999)
      .meta({ description: 'The version of the pricing scheme.', readOnly: true })
      .exactOptional(),
    fixed_price: MoneySchema.meta({
      description:
        'The fixed amount to charge for the subscription. The changes to fixed amount are applicable to both existing and future subscriptions. For existing subscriptions, payments within 10 days of price change are not affected.',
    }).exactOptional(),
    pricing_model: z
      .enum(['VOLUME', 'TIERED'])
      .meta({
        description: 'The pricing model for tiered plan. The `tiers` parameter is required.',
      })
      .exactOptional(),
    tiers: PricingTierListSchema.exactOptional(),
    create_time: DateTimeSchema.meta({
      description:
        'The date and time when this pricing scheme was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    update_time: DateTimeSchema.meta({
      description:
        'The date and time when this pricing scheme was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The pricing scheme details.' })
  .meta({ ref: 'pricing_scheme' })

export type PricingScheme = z.infer<typeof PricingSchemeSchema>

export const FrequencySchema = z
  .object({
    interval_unit: z
      .enum(['DAY', 'WEEK', 'MONTH', 'YEAR'])
      .meta({ description: 'The interval at which the subscription is charged or billed.' }),
    interval_count: z
      .int()
      .min(1)
      .max(365)
      .default(1)
      .meta({
        description:
          'The number of intervals after which a subscriber is billed. For example, if the `interval_unit` is `DAY` with an `interval_count` of  `2`, the subscription is billed once every two days. The following table lists the maximum allowed values for the `interval_count` for each `interval_unit`:<table><thead><tr><th><code>Interval unit</code></th><th>Maximum interval count</th></tr></thead><tbody><tr><td><code>DAY</code></td><td align="right">365</td></tr><tr><td><code>WEEK</code></td><td align="right">52</td></tr><tr><td><code>MONTH</code></td><td align="right">12</td></tr><tr><td><code>YEAR</code></td><td align="right">1</td></tr></tbody></table>',
      })
      .exactOptional(),
  })
  .meta({ description: 'The frequency of the billing cycle.' })
  .meta({ ref: 'frequency' })

export type Frequency = z.infer<typeof FrequencySchema>

export const BillingCycleSchema = z
  .object({
    pricing_scheme: PricingSchemeSchema.meta({
      description:
        'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
    }).exactOptional(),
    frequency: FrequencySchema.meta({
      description: 'The frequency details for this billing cycle.',
    }),
    tenure_type: z
      .enum(['REGULAR', 'TRIAL'])
      .meta({
        description:
          'The tenure type of the billing cycle. In case of a plan having trial cycle, only 2 trial cycles are allowed per plan.',
      }),
    sequence: z
      .int()
      .min(1)
      .max(99)
      .meta({
        description:
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
      }),
    total_cycles: z
      .int()
      .min(0)
      .max(999)
      .default(1)
      .meta({
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The billing cycle details.' })
  .meta({ ref: 'billing_cycle' })

export type BillingCycle = z.infer<typeof BillingCycleSchema>

export const BillingCycleListSchema = z
  .array(BillingCycleSchema)
  .min(1)
  .max(12)
  .meta({
    description:
      'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
  })
  .meta({ ref: 'billing_cycle_list' })

export type BillingCycleList = z.infer<typeof BillingCycleListSchema>

export const BillingCycleOverrideSchema = z
  .object({
    pricing_scheme: PricingSchemeSchema.meta({
      description:
        'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
    }).exactOptional(),
    sequence: z
      .int()
      .min(1)
      .max(99)
      .meta({
        description:
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
      }),
    total_cycles: z
      .int()
      .min(0)
      .max(999)
      .meta({
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The billing cycle details to override at subscription level. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
  })
  .meta({ ref: 'billing_cycle_override' })

export type BillingCycleOverride = z.infer<typeof BillingCycleOverrideSchema>

export const BillingCycleOverrideListSchema = z
  .array(BillingCycleOverrideSchema)
  .min(1)
  .max(12)
  .meta({
    description:
      'An array of billing cycles for trial billing and regular billing. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
  })
  .meta({ ref: 'billing_cycle_override_list' })

export type BillingCycleOverrideList = z.infer<typeof BillingCycleOverrideListSchema>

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

export const MerchantPartnerCustomerIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]+$/)
  .min(1)
  .max(22)
  .meta({ description: 'The unique ID for a customer generated by PayPal.' })
  .meta({ ref: 'merchant_partner_customer_id' })

export type MerchantPartnerCustomerId = z.infer<typeof MerchantPartnerCustomerIdSchema>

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

export const CustomerSchema = z
  .object({
    id: MerchantPartnerCustomerIdSchema.exactOptional(),
    email_address: EmailSchema.meta({
      description:
        'Email address of the buyer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants. For all other use cases we do not expect partners/merchant to send email_address of their customer.',
    }).exactOptional(),
    phone: PhoneWithTypeSchema.meta({
      description:
        'The phone number of the buyer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
    }).exactOptional(),
  })
  .meta({ description: "The details about a customer in PayPal's system of record." })
  .meta({ ref: 'customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const StoreInVaultInstructionSchema = z
  .literal('ON_SUCCESS')
  .meta({ description: 'Defines how and when the payment source gets vaulted.' })
  .meta({ ref: 'store_in_vault_instruction' })

export type StoreInVaultInstruction = z.infer<typeof StoreInVaultInstructionSchema>

export const VaultInstructionBaseSchema = z
  .object({ store_in_vault: StoreInVaultInstructionSchema.exactOptional() })
  .meta({
    description:
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
  })
  .meta({ ref: 'vault_instruction_base' })

export type VaultInstructionBase = z.infer<typeof VaultInstructionBaseSchema>

export const CardVerificationSchema = z
  .object({
    method: z
      .enum(['SCA_ALWAYS', 'SCA_WHEN_REQUIRED', '3D_SECURE', 'AVS_CVV'])
      .default('SCA_WHEN_REQUIRED')
      .meta({ description: 'The method used for card verification.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
  })
  .meta({ ref: 'card_verification' })

export type CardVerification = z.infer<typeof CardVerificationSchema>

export const CardAttributesSchema = z
  .object({
    customer: CustomerSchema.exactOptional(),
    vault: VaultInstructionBaseSchema.meta({
      description: 'Instruction to vault the card based on the specified strategy.',
    }).exactOptional(),
    verification: CardVerificationSchema.meta({
      description: 'Instruction to optionally verify the card based on the specified strategy.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional attributes associated with the use of this card.' })
  .meta({ ref: 'card_attributes' })

export type CardAttributes = z.infer<typeof CardAttributesSchema>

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

export const DefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(10)
  .meta({ description: 'An array of request-related HATEOAS links.', readOnly: true })
  .meta({ ref: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = z.infer<typeof DefinitionsLinkDescriptionListSchema>

export const VaultResponseSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The PayPal-generated ID for the saved payment source.' })
      .exactOptional(),
    status: z
      .enum(['VAULTED', 'CREATED', 'APPROVED'])
      .meta({ description: 'The vault status.', deprecated: true })
      .exactOptional(),
    customer: z
      .object({ id: MerchantPartnerCustomerIdSchema.exactOptional() })
      .meta({ description: "The details about a customer in PayPal's system of record." })
      .exactOptional(),
    links: DefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The details about a saved payment source.' })
  .meta({ ref: 'vault_response' })

export type VaultResponse = z.infer<typeof VaultResponseSchema>

export const CardAttributesResponseSchema = z
  .object({ vault: VaultResponseSchema.exactOptional() })
  .meta({ description: 'Additional attributes associated with the use of this card.' })
  .meta({ ref: 'card_attributes_response' })

export type CardAttributesResponse = z.infer<typeof CardAttributesResponseSchema>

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
    'UNKNOWN',
  ])
  .meta({
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
  })
  .meta({ ref: 'card_brand' })

export type CardBrand = z.infer<typeof CardBrandSchema>

export const CardBrandListSchema = z
  .array(CardBrandSchema)
  .min(1)
  .max(256)
  .meta({ description: 'Array of brands or networks associated with the card.', readOnly: true })
  .meta({ ref: 'card_brand_list' })

export type CardBrandList = z.infer<typeof CardBrandListSchema>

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

export const CardFromRequestSchema = z
  .object({
    expiry: DateYearMonthSchema.meta({
      description:
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    last_digits: z
      .string()
      .regex(/[0-9]{2,}/)
      .min(2)
      .max(4)
      .meta({ description: 'The last digits of the payment card.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Representation of card details as received in the request.' })
  .meta({ ref: 'card_from_request' })

export type CardFromRequest = z.infer<typeof CardFromRequestSchema>

export const CardTypeSchema = z
  .enum(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN'])
  .meta({ description: 'Type of card. i.e Credit, Debit and so on.' })
  .meta({ ref: 'card_type' })

export type CardType = z.infer<typeof CardTypeSchema>

export const CardResponseSchema = z
  .object({
    name: z
      .string()
      .min(2)
      .max(300)
      .meta({ description: "The card holder's name as it appears on the card." })
      .exactOptional(),
    last_digits: z
      .string()
      .regex(/[0-9]{2,}/)
      .meta({ description: 'The last digits of the payment card.', readOnly: true })
      .exactOptional(),
    brand: CardBrandSchema.meta({
      description: 'The card brand or network. Typically used in the response.',
      readOnly: true,
    }).exactOptional(),
    available_networks: CardBrandListSchema.exactOptional(),
    type: CardTypeSchema.meta({ description: 'The payment card type.' }).exactOptional(),
    authentication_result: AuthenticationResponseSchema.exactOptional(),
    attributes: CardAttributesResponseSchema.exactOptional(),
    from_request: CardFromRequestSchema.exactOptional(),
    expiry: DateYearMonthSchema.meta({
      description:
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    bin_details: BinDetailsSchema.meta({
      description: 'Bank Identification Number (BIN) details used to fund a payment.',
    }).exactOptional(),
  })
  .meta({
    description: 'The payment card to use to fund a payment. Card can be a credit or debit card.',
  })
  .meta({ ref: 'card_response' })

export type CardResponse = z.infer<typeof CardResponseSchema>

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

export const CardResponseWithBillingAddressSchema = z
  .intersection(
    z.intersection(
      CardResponseSchema,
      z.object({
        name: z
          .string()
          .min(2)
          .max(300)
          .meta({ description: "The card holder's name as it appears on the card." })
          .exactOptional(),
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
        expiry: DateYearMonthSchema.meta({
          description:
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }).exactOptional(),
        currency_code: CurrencyCodeSchema.meta({
          description: 'Currency code of the given instrument',
        }).exactOptional(),
      }),
    ),
    z
      .object({})
      .meta({
        description:
          'The payment card used to fund the payment. Card can be a credit or debit card.',
      }),
  )
  .meta({ ref: 'card_response_with_billing_address' })

export type CardResponseWithBillingAddress = z.infer<typeof CardResponseWithBillingAddressSchema>

export const CycleExecutionSchema = z
  .object({
    tenure_type: z
      .enum(['REGULAR', 'TRIAL'])
      .meta({ description: 'The type of the billing cycle.', readOnly: true }),
    sequence: z
      .int()
      .min(0)
      .max(99)
      .meta({ description: 'The order in which to run this cycle among other billing cycles.' }),
    cycles_completed: z
      .int()
      .min(0)
      .max(9999)
      .meta({ description: 'The number of billing cycles that have completed.', readOnly: true }),
    cycles_remaining: z
      .int()
      .min(0)
      .max(9999)
      .meta({
        description:
          'For a finite billing cycle, cycles_remaining is the number of remaining cycles. For an infinite billing cycle, cycles_remaining is set as 0.',
        readOnly: true,
      })
      .exactOptional(),
    current_pricing_scheme_version: z
      .int()
      .min(1)
      .max(99)
      .meta({
        description: 'The active pricing scheme version for the billing cycle.',
        readOnly: true,
      })
      .exactOptional(),
    total_cycles: z
      .int()
      .min(0)
      .max(999)
      .meta({
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The regular and trial execution details for a billing cycle.' })
  .meta({ ref: 'cycle_execution' })

export type CycleExecution = z.infer<typeof CycleExecutionSchema>

export const CycleExecutionListSchema = z
  .array(CycleExecutionSchema)
  .min(0)
  .max(3)
  .meta({ description: 'The trial and regular billing executions.', readOnly: true })
  .meta({ ref: 'cycle_execution_list' })

export type CycleExecutionList = z.infer<typeof CycleExecutionListSchema>

export const EmailAddressSchema = z
  .string()
  .regex(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  )
  .min(3)
  .max(254)
  .meta({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })
  .meta({ ref: 'email_address' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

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

export const FailedPaymentDetailsSchema = z
  .object({
    amount: MoneySchema.meta({ description: 'The failed payment amount.', readOnly: true }),
    time: DateTimeSchema.meta({
      description:
        'The date and time when the failed payment was made, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
    reason_code: z
      .enum([
        'PAYMENT_DENIED',
        'INTERNAL_SERVER_ERROR',
        'PAYEE_ACCOUNT_RESTRICTED',
        'PAYER_ACCOUNT_RESTRICTED',
        'PAYER_CANNOT_PAY',
        'SENDING_LIMIT_EXCEEDED',
        'TRANSACTION_RECEIVING_LIMIT_EXCEEDED',
        'CURRENCY_MISMATCH',
      ])
      .meta({ description: 'The reason code for the payment failure.', readOnly: true })
      .exactOptional(),
    next_payment_retry_time: DateTimeSchema.meta({
      description:
        'The time when the retry attempt for the failed payment occurs, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The details for the failed payment of the subscription.' })
  .meta({ ref: 'failed_payment_details' })

export type FailedPaymentDetails = z.infer<typeof FailedPaymentDetailsSchema>

export const LastPaymentDetailsSchema = z
  .object({
    amount: MoneySchema.meta({
      description: 'The last payment amount.',
      readOnly: true,
    }).exactOptional(),
    time: DateTimeSchema.meta({
      description:
        'The date and time when the last payment was made, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The details for the last payment.' })
  .meta({ ref: 'last_payment_details' })

export type LastPaymentDetails = z.infer<typeof LastPaymentDetailsSchema>

export const LinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(10)
  .meta({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'link_description_list' })

export type LinkDescriptionList = z.infer<typeof LinkDescriptionListSchema>

export const MerchantInventorySchema = z.any().meta({ ref: 'merchant_inventory' })

export type MerchantInventory = z.infer<typeof MerchantInventorySchema>

export const NameSchema = z
  .object({
    prefix: z
      .string()
      .max(140)
      .meta({ description: "The prefix, or title, to the party's name." })
      .exactOptional(),
    given_name: z
      .string()
      .max(140)
      .meta({ description: "When the party is a person, the party's given, or first, name." })
      .exactOptional(),
    surname: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      })
      .exactOptional(),
    suffix: z
      .string()
      .max(140)
      .meta({ description: "The suffix for the party's name." })
      .exactOptional(),
    full_name: z
      .string()
      .max(300)
      .meta({ description: "When the party is a person, the party's full name." })
      .exactOptional(),
  })
  .meta({ description: 'The name of the party.' })
  .meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const PatchSchema = z
  .object({
    op: z
      .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
      .meta({ description: 'The operation.' }),
    path: z
      .string()
      .meta({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc69021">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The JSON patch object to apply partial updates to resources.' })
  .meta({ ref: 'patch' })

export type Patch = z.infer<typeof PatchSchema>

export const PatchRequestSchema = z
  .array(PatchSchema)
  .meta({ description: 'An array of JSON patch objects to apply partial updates to resources.' })
  .meta({ ref: 'patch_request' })

export type PatchRequest = z.infer<typeof PatchRequestSchema>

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

export const PaymentPreferencesSchema = z
  .object({
    auto_bill_outstanding: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
      })
      .exactOptional(),
    setup_fee: MoneySchema.meta({
      description: 'The initial set-up fee for the service.',
    }).exactOptional(),
    setup_fee_failure_action: z
      .enum(['CONTINUE', 'CANCEL'])
      .default('CANCEL')
      .meta({
        description:
          'The action to take on the subscription if the initial payment for the setup fails.',
      })
      .exactOptional(),
    payment_failure_threshold: z
      .int()
      .min(0)
      .max(999)
      .default(0)
      .meta({
        description:
          'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The payment preferences for a subscription.' })
  .meta({ ref: 'payment_preferences' })

export type PaymentPreferences = z.infer<typeof PaymentPreferencesSchema>

export const PaymentPreferencesOverrideSchema = z
  .object({
    auto_bill_outstanding: z
      .boolean()
      .meta({
        description:
          'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
      })
      .exactOptional(),
    setup_fee: MoneySchema.meta({
      description: 'The initial set-up fee for the service.',
    }).exactOptional(),
    setup_fee_failure_action: z
      .enum(['CONTINUE', 'CANCEL'])
      .meta({
        description:
          'The action to take on the subscription if the initial payment for the setup fails.',
      })
      .exactOptional(),
    payment_failure_threshold: z
      .int()
      .min(0)
      .max(999)
      .meta({
        description:
          'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The payment preferences to override at subscription level.' })
  .meta({ ref: 'payment_preferences_override' })

export type PaymentPreferencesOverride = z.infer<typeof PaymentPreferencesOverrideSchema>

export const PaymentSourceSchema = z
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
        attributes: CardAttributesSchema.meta({
          description: 'Additional attributes associated with the use of this card.',
        }).exactOptional(),
      })
      .meta({
        description: 'The payment card to use to fund a payment. Can be a credit or debit card.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The payment source definition. To be eligible to create subscription using debit or credit card, you will need to sign up here (https://www.paypal.com/bizsignup/entry/product/ppcp). Please note, its available only for non-3DS cards and for merchants in US and AU regions.',
  })
  .meta({ ref: 'payment_source' })

export type PaymentSource = z.infer<typeof PaymentSourceSchema>

export const PaymentSourceResponseSchema = z
  .object({ card: CardResponseWithBillingAddressSchema.exactOptional() })
  .meta({ description: 'The payment source used to fund the payment.' })
  .meta({ ref: 'payment_source_response' })

export type PaymentSourceResponse = z.infer<typeof PaymentSourceResponseSchema>

export const PercentageSchema = z
  .string()
  .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .meta({
    description:
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  })
  .meta({ ref: 'percentage' })

export type Percentage = z.infer<typeof PercentageSchema>

export const TaxesSchema = z
  .object({
    percentage: PercentageSchema.meta({ description: 'The tax percentage on the billing amount.' }),
    inclusive: z
      .boolean()
      .default(true)
      .meta({
        description: 'Indicates whether the tax was already included in the billing amount.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The tax details.' })
  .meta({ ref: 'taxes' })

export type Taxes = z.infer<typeof TaxesSchema>

export const PlanSchema = z
  .object({
    id: z
      .string()
      .regex(/^P-[A-Z0-9]*$/)
      .length(26)
      .meta({ description: 'The unique PayPal-generated ID for the plan.', readOnly: true })
      .exactOptional(),
    product_id: z
      .string()
      .regex(/^PROD-[A-Z0-9]*$/)
      .length(22)
      .meta({ description: 'The ID for the product.' })
      .exactOptional(),
    name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The plan name.' })
      .exactOptional(),
    status: z
      .enum(['CREATED', 'INACTIVE', 'ACTIVE'])
      .meta({ description: 'The plan status.' })
      .exactOptional(),
    description: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The detailed description of the plan.' })
      .exactOptional(),
    billing_cycles: BillingCycleListSchema.exactOptional(),
    payment_preferences: PaymentPreferencesSchema.exactOptional(),
    taxes: TaxesSchema.exactOptional(),
    quantity_supported: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
      })
      .exactOptional(),
    create_time: DateTimeSchema.meta({
      description:
        'The date and time when the plan was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    update_time: DateTimeSchema.meta({
      description:
        'The date and time when the plan was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The plan details.' })
  .meta({ ref: 'plan' })

export type Plan = z.infer<typeof PlanSchema>

export const PlanListSchema = z
  .array(PlanSchema)
  .min(0)
  .max(32767)
  .meta({ description: 'An array of plans.' })
  .meta({ ref: 'plan_list' })

export type PlanList = z.infer<typeof PlanListSchema>

export const PlanCollectionSchema = z
  .object({
    plans: PlanListSchema.exactOptional(),
    total_items: z
      .int()
      .min(0)
      .max(500000000)
      .meta({ description: 'The total number of items.' })
      .exactOptional(),
    total_pages: z
      .int()
      .min(0)
      .max(100000000)
      .meta({ description: 'The total number of pages.' })
      .exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The list of plans with details.' })
  .meta({ ref: 'plan_collection' })

export type PlanCollection = z.infer<typeof PlanCollectionSchema>

export const TaxesOverrideSchema = z
  .object({
    percentage: PercentageSchema.meta({
      description: 'The tax percentage on the billing amount.',
    }).exactOptional(),
    inclusive: z
      .boolean()
      .meta({
        description: 'Indicates whether the tax was already included in the billing amount.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The tax details.' })
  .meta({ ref: 'taxes_override' })

export type TaxesOverride = z.infer<typeof TaxesOverrideSchema>

export const PlanOverrideSchema = z
  .object({
    billing_cycles: BillingCycleOverrideListSchema.exactOptional(),
    payment_preferences: PaymentPreferencesOverrideSchema.exactOptional(),
    taxes: TaxesOverrideSchema.exactOptional(),
  })
  .meta({
    description:
      'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
  })
  .meta({ ref: 'plan_override' })

export type PlanOverride = z.infer<typeof PlanOverrideSchema>

export const PlanRequestPOSTSchema = z
  .object({
    product_id: z
      .string()
      .regex(/^PROD-[A-Z0-9]*$/)
      .length(22)
      .meta({ description: 'The ID of the product created through Catalog Products API.' }),
    name: z.string().regex(/^.*$/).min(1).max(127).meta({ description: 'The plan name.' }),
    status: z
      .enum(['CREATED', 'INACTIVE', 'ACTIVE'])
      .default('ACTIVE')
      .meta({
        description: 'The initial state of the plan. Allowed input values are CREATED and ACTIVE.',
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The detailed description of the plan.' })
      .exactOptional(),
    billing_cycles: BillingCycleListSchema,
    payment_preferences: PaymentPreferencesSchema,
    taxes: TaxesSchema.exactOptional(),
    quantity_supported: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The create plan request details.' })
  .meta({ ref: 'plan_request_POST' })

export type PlanRequestPOST = z.infer<typeof PlanRequestPOSTSchema>

export const PlansActivate422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('PLAN_STATUS_INVALID').exactOptional(),
            description: z
              .literal(
                'Invalid plan status for activate action; plan status should be either created or inactive.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'plans.activate-422' })

export type PlansActivate422 = z.infer<typeof PlansActivate422Schema>

export const PlansCreate400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('The value of a field does not conform to the expected format.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z.literal('A required field is missing.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MIN_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too short.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MIN_VALUE').exactOptional(),
            description: z.literal('The integer value of a field is too small.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MAX_VALUE').exactOptional(),
            description: z.literal('The integer value of a field is too large.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'plans.create-400' })

export type PlansCreate400 = z.infer<typeof PlansCreate400Schema>

export const PlansDeactivate422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('PLAN_STATUS_INVALID').exactOptional(),
            description: z
              .literal('Invalid plan status for deactivate action; plan status should be active.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'plans.deactivate-422' })

export type PlansDeactivate422 = z.infer<typeof PlansDeactivate422Schema>

export const PlansPatch400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('UNSUPPORTED_PATCH_OPERATION').exactOptional(),
            description: z
              .literal('The specified patch operation not supported for this field.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PATCH_PATH').exactOptional(),
            description: z.literal('The specified field cannot be patched.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PATCH_PATH').exactOptional(),
            description: z
              .literal('Multiple operations on the same field are not allowed.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('The value of a field does not conform to the expected format.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z
              .literal("The field is not eligible for '$value' patch operation.")
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'plans.patch-400' })

export type PlansPatch400 = z.infer<typeof PlansPatch400Schema>

export const PlansPatch422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('PLAN_STATUS_INACTIVE').exactOptional(),
            description: z
              .literal('Status update is the only patchable filed on an inactive plan.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'plans.patch-422' })

export type PlansPatch422 = z.infer<typeof PlansPatch422Schema>

export const PlansUpdatePricingSchemes400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z.literal('A required field is missing.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'plans.update-pricing-schemes-400' })

export type PlansUpdatePricingSchemes400 = z.infer<typeof PlansUpdatePricingSchemes400Schema>

export const PlansUpdatePricingSchemes422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('CURRENCY_MISMATCH').exactOptional(),
            description: z
              .literal("The currency code is different from the plan's currency code.")
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_BILLING_CYCLE_SEQUENCE').exactOptional(),
            description: z
              .literal('The provided billing cycle sequence is not available.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_SCHEME').exactOptional(),
            description: z
              .literal('The new pricing scheme should be of the same type as that of the old one.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_AMOUNT').exactOptional(),
            description: z.literal('Free tiers are not supported.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z.literal('Tier(s) are missing for some quantities.').exactOptional(),
          }),
          z.object({
            issue: z.literal('OVERLAPPING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z
              .literal('The specified quantity overlaps with multiple pricing tiers.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_MODEL').exactOptional(),
            description: z
              .literal('The specified pricing model is not supported for trial billing cycle.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('FIXED_PRICE_NOT_SUPPORTED').exactOptional(),
            description: z
              .literal('Fixed price is not supported for tiered pricing schemes.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_QUANTITY').exactOptional(),
            description: z
              .literal('Tier starting quantity must be less than ending quantity.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('PRICING_SCHEME_UPDATE_NOT_ALLOWED').exactOptional(),
            description: z
              .literal('Pricing scheme update is not allowed for the plan.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'plans.update-pricing-schemes-422' })

export type PlansUpdatePricingSchemes422 = z.infer<typeof PlansUpdatePricingSchemes422Schema>

export const ShippingTypeSchema = z
  .enum(['SHIPPING', 'PICKUP', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'])
  .meta({ description: 'A classification for the method of purchase fulfillment.' })
  .meta({ ref: 'shipping_type' })

export type ShippingType = z.infer<typeof ShippingTypeSchema>

export const ShippingOptionSchema = z
  .object({
    id: z
      .string()
      .max(127)
      .meta({ description: 'A unique ID that identifies a payer-selected shipping option.' }),
    label: z
      .string()
      .max(127)
      .meta({
        description:
          "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
      }),
    type: ShippingTypeSchema.meta({
      description: 'A classification for the method of purchase fulfillment.',
    }).exactOptional(),
    amount: MoneySchema.meta({
      description: 'The shipping cost for the selected option.',
    }).exactOptional(),
    selected: z
      .boolean()
      .meta({
        description:
          'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
      }),
  })
  .meta({
    description:
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
  })
  .meta({ ref: 'shipping_option' })

export type ShippingOption = z.infer<typeof ShippingOptionSchema>

export const ShippingOptionListSchema = z
  .array(ShippingOptionSchema)
  .min(0)
  .max(10)
  .meta({
    description:
      'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
  })
  .meta({ ref: 'shipping_option_list' })

export type ShippingOptionList = z.infer<typeof ShippingOptionListSchema>

export const ShippingDetailSchema = z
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
    type: z
      .enum(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'])
      .meta({
        description:
          'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
      })
      .exactOptional(),
    options: ShippingOptionListSchema.exactOptional(),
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
  .meta({ ref: 'shipping_detail' })

export type ShippingDetail = z.infer<typeof ShippingDetailSchema>

export const SubscriberSchema = z
  .intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          PayerBaseSchema,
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
          }),
        ),
        z
          .object({})
          .meta({
            description:
              'The customer who approves and pays for the order. The customer is also known as the payer.',
          }),
      ),
      z.object({
        shipping_address: ShippingDetailSchema.exactOptional(),
        payment_source: PaymentSourceResponseSchema.exactOptional(),
      }),
    ),
    z.object({}).meta({ description: 'The subscriber response information.' }),
  )
  .meta({ ref: 'subscriber' })

export type Subscriber = z.infer<typeof SubscriberSchema>

export const SubscriberRequestSchema = z
  .intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          PayerBaseSchema,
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
          }),
        ),
        z
          .object({})
          .meta({
            description:
              'The customer who approves and pays for the order. The customer is also known as the payer.',
          }),
      ),
      z.object({
        shipping_address: ShippingDetailSchema.exactOptional(),
        payment_source: PaymentSourceSchema.exactOptional(),
      }),
    ),
    z.object({}).meta({ description: 'The subscriber request information .' }),
  )
  .meta({ ref: 'subscriber_request' })

export type SubscriberRequest = z.infer<typeof SubscriberRequestSchema>

export const SubscriptionStatusSchema = z
  .object({
    status: z
      .enum(['APPROVAL_PENDING', 'APPROVED', 'ACTIVE', 'SUSPENDED', 'CANCELLED', 'EXPIRED'])
      .meta({ description: 'The status of the subscription.' })
      .exactOptional(),
    status_change_note: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(128)
      .meta({ description: 'The reason or notes for the status of the subscription.' })
      .exactOptional(),
    status_update_time: DateTimeSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'The subscription status details.' })
  .meta({ ref: 'subscription_status' })

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>

export const SubscriptionBillingInfoSchema = z
  .object({
    outstanding_balance: MoneySchema.meta({
      description: 'The total pending bill amount, to be paid by the subscriber.',
    }),
    cycle_executions: CycleExecutionListSchema.exactOptional(),
    last_payment: LastPaymentDetailsSchema.meta({
      description: 'The details for the last payment of the subscription.',
      readOnly: true,
    }).exactOptional(),
    next_billing_time: DateTimeSchema.meta({
      description:
        'The next date and time for billing this subscription, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    final_payment_time: DateTimeSchema.meta({
      description:
        'The date and time when the final billing cycle occurs, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    failed_payments_count: z
      .int()
      .min(0)
      .max(999)
      .meta({
        description:
          'The number of consecutive payment failures. Resets to `0` after a successful payment. If this reaches the `payment_failure_threshold` value, the subscription updates to the `SUSPENDED` state.',
        readOnly: true,
      }),
    last_failed_payment: FailedPaymentDetailsSchema.meta({
      description: 'The details for the last failed payment of the subscription.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'The billing details for the subscription. If the subscription was or is active, these fields are populated.',
  })
  .meta({ ref: 'subscription_billing_info' })

export type SubscriptionBillingInfo = z.infer<typeof SubscriptionBillingInfoSchema>

export const SubscriptionSchema = z
  .intersection(
    z.intersection(
      z.intersection(SubscriptionStatusSchema, z.any()),
      z.object({
        id: z
          .string()
          .min(3)
          .max(50)
          .meta({ description: 'The PayPal-generated ID for the subscription.', readOnly: true })
          .exactOptional(),
        plan_id: z
          .string()
          .min(3)
          .max(50)
          .meta({ description: 'The ID of the plan.' })
          .exactOptional(),
        start_time: DateTimeSchema.exactOptional(),
        quantity: z
          .string()
          .regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
          .min(1)
          .max(32)
          .meta({ description: 'The quantity of the product in the subscription.' })
          .exactOptional(),
        shipping_amount: MoneySchema.exactOptional(),
        subscriber: SubscriberSchema.exactOptional(),
        billing_info: SubscriptionBillingInfoSchema.meta({ readOnly: true }).exactOptional(),
        create_time: DateTimeSchema.meta({ readOnly: true }).exactOptional(),
        update_time: DateTimeSchema.meta({ readOnly: true }).exactOptional(),
        custom_id: z
          .string()
          .regex(/^[\x20-\x7E]+/)
          .min(1)
          .max(127)
          .meta({ description: 'The custom id for the subscription. Can be invoice id.' })
          .exactOptional(),
        plan_overridden: z
          .boolean()
          .meta({
            description: 'Indicates whether the subscription has overridden any plan attributes.',
            readOnly: true,
          })
          .exactOptional(),
        plan: z
          .object({
            product_id: z
              .string()
              .regex(/^PROD-[A-Z0-9]*$/)
              .length(22)
              .meta({ description: 'The ID for the product.' })
              .exactOptional(),
            name: z
              .string()
              .regex(/^.*$/)
              .min(1)
              .max(127)
              .meta({ description: 'The plan name.' })
              .exactOptional(),
            description: z
              .string()
              .regex(/^.*$/)
              .min(1)
              .max(127)
              .meta({ description: 'The detailed description of the plan.' })
              .exactOptional(),
            billing_cycles: BillingCycleListSchema.exactOptional(),
            payment_preferences: PaymentPreferencesSchema.exactOptional(),
            taxes: TaxesSchema.exactOptional(),
            quantity_supported: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The plan details.' })
          .exactOptional(),
        links: LinkDescriptionListSchema.exactOptional(),
      }),
    ),
    z.object({}).meta({ description: 'The subscription details.' }),
  )
  .meta({ ref: 'subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionActivateRequestSchema = z
  .object({
    reason: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(128)
      .meta({
        description:
          'The reason for activation of a subscription. Required to reactivate the subscription.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The activate subscription request details.' })
  .meta({ ref: 'subscription_activate_request' })

export type SubscriptionActivateRequest = z.infer<typeof SubscriptionActivateRequestSchema>

export const SubscriptionCancelRequestSchema = z
  .object({
    reason: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(128)
      .meta({ description: 'The reason for the cancellation of a subscription.' }),
  })
  .meta({ description: 'The cancel subscription request details.' })
  .meta({ ref: 'subscription_cancel_request' })

export type SubscriptionCancelRequest = z.infer<typeof SubscriptionCancelRequestSchema>

export const SubscriptionCaptureRequestSchema = z
  .object({
    note: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(128)
      .meta({ description: 'The reason or note for the subscription charge.' }),
    capture_type: z.literal('OUTSTANDING_BALANCE').meta({ description: 'The type of capture.' }),
    amount: MoneySchema.meta({
      description:
        'The amount of the outstanding balance. This value cannot be greater than the current outstanding balance amount.',
    }),
  })
  .meta({ description: 'The charge amount from the subscriber.' })
  .meta({ ref: 'subscription_capture_request' })

export type SubscriptionCaptureRequest = z.infer<typeof SubscriptionCaptureRequestSchema>

export const SubscriptionRequestPostSchema = z
  .object({
    plan_id: z
      .string()
      .regex(/^P-[A-Z0-9]*$/)
      .length(26)
      .meta({ description: 'The ID of the plan.' }),
    start_time: DateTimeSchema.default('Current time')
      .meta({
        description:
          'The date and time when the subscription started, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      })
      .exactOptional(),
    quantity: z
      .string()
      .regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
      .min(1)
      .max(32)
      .meta({ description: 'The quantity of the product in the subscription.' })
      .exactOptional(),
    shipping_amount: MoneySchema.meta({ description: 'The shipping charges.' }).exactOptional(),
    subscriber: SubscriberRequestSchema.exactOptional(),
    auto_renewal: z
      .boolean()
      .default(false)
      .meta({
        description:
          'DEPRECATED. Indicates whether the subscription auto-renews after the billing cycles complete.',
        deprecated: true,
      })
      .exactOptional(),
    application_context: ApplicationContextSchema.exactOptional(),
    custom_id: z
      .string()
      .regex(/^[\x20-\x7E]+/)
      .min(1)
      .max(127)
      .meta({ description: 'The custom id for the subscription. Can be invoice id.' })
      .exactOptional(),
    plan: PlanOverrideSchema.meta({
      description:
        'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
    }).exactOptional(),
    merchant_inventory: MerchantInventorySchema.meta({
      description: "Merchant's inventory identifier details for the WPS hosted button.",
    }).exactOptional(),
  })
  .meta({ description: 'The create subscription request details.' })
  .meta({ ref: 'subscription_request_post' })

export type SubscriptionRequestPost = z.infer<typeof SubscriptionRequestPostSchema>

export const SubscriptionReviseRequestSchema = z
  .object({
    plan_id: z
      .string()
      .regex(/^P-[A-Z0-9]*$/)
      .length(26)
      .meta({ description: 'The unique PayPal-generated ID for the plan.' })
      .exactOptional(),
    quantity: z
      .string()
      .regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
      .min(1)
      .max(32)
      .meta({ description: 'The quantity of the product or service in the subscription.' })
      .exactOptional(),
    shipping_amount: MoneySchema.meta({ description: 'The shipping charges.' }).exactOptional(),
    shipping_address: ShippingDetailSchema.meta({
      description: 'The shipping address of the subscriber.',
    }).exactOptional(),
    application_context: z
      .object({
        brand_name: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(127)
          .meta({
            description:
              'The label that overrides the business name in the PayPal account on the PayPal site.',
          })
          .exactOptional(),
        locale: LanguageSchema.meta({
          description:
            'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
        }).exactOptional(),
        shipping_preference: z
          .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
          .default('GET_FROM_FILE')
          .meta({ description: 'The location from which the shipping address is derived.' })
          .exactOptional(),
        payment_method: z
          .object({ payee_preferred: PayeePaymentMethodPreferenceSchema.exactOptional() })
          .meta({ description: 'The customer and merchant payment preferences.' })
          .exactOptional(),
        return_url: z
          .url()
          .min(10)
          .max(4000)
          .meta({
            description:
              'The URL where the customer is redirected after the customer approves the payment.',
          }),
        cancel_url: z
          .url()
          .min(10)
          .max(4000)
          .meta({
            description:
              'The URL where the customer is redirected after the customer cancels the payment.',
          }),
      })
      .meta({
        description:
          'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
      })
      .exactOptional(),
    plan: PlanOverrideSchema.meta({
      description:
        'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
    }).exactOptional(),
  })
  .meta({
    description:
      "The request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  })
  .meta({ ref: 'subscription_revise_request' })

export type SubscriptionReviseRequest = z.infer<typeof SubscriptionReviseRequestSchema>

export const SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .meta({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'subscription_revise_response_definitions-link_description_list' })

export type SubscriptionReviseResponseDefinitionsLinkDescriptionList = z.infer<
  typeof SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema
>

export const SubscriptionReviseResponseSchema = z
  .object({
    plan_id: z
      .string()
      .regex(/^P-[A-Z0-9]*$/)
      .length(26)
      .meta({ description: 'The unique PayPal-generated ID for the plan.' })
      .exactOptional(),
    quantity: z
      .string()
      .regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
      .min(1)
      .max(32)
      .meta({ description: 'The quantity of the product or service in the subscription.' })
      .exactOptional(),
    shipping_amount: MoneySchema.meta({ description: 'The shipping charges.' }).exactOptional(),
    shipping_address: ShippingDetailSchema.meta({
      description: 'The shipping address of the subscriber.',
    }).exactOptional(),
    plan: PlanOverrideSchema.meta({
      description:
        'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
    }).exactOptional(),
    plan_overridden: z
      .boolean()
      .meta({
        description: 'Indicates whether the subscription has overridden any plan attributes.',
        readOnly: true,
      })
      .exactOptional(),
    links: SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({
    description:
      "The response to a request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  })
  .meta({ ref: 'subscription_revise_response' })

export type SubscriptionReviseResponse = z.infer<typeof SubscriptionReviseResponseSchema>

export const SubscriptionSuspendRequestSchema = z
  .object({
    reason: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(128)
      .meta({ description: 'The reason for suspension of the Subscription.' }),
  })
  .meta({ description: 'The suspend subscription request details.' })
  .meta({ ref: 'subscription_suspend_request' })

export type SubscriptionSuspendRequest = z.infer<typeof SubscriptionSuspendRequestSchema>

export const SubscriptionsActivate400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too long.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.activate-400' })

export type SubscriptionsActivate400 = z.infer<typeof SubscriptionsActivate400Schema>

export const SubscriptionsActivate422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_STATUS_INVALID').exactOptional(),
            description: z
              .literal(
                'Invalid subscription status for activate action; subscription status should be suspended.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED').exactOptional(),
            description: z
              .literal(
                'Subscription cannot be activated after payment failure threshold has reached.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED').exactOptional(),
            description: z
              .literal('This subscription should be activated by the system.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED').exactOptional(),
            description: z
              .literal('This subscription should be activated by the merchant.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.activate-422' })

export type SubscriptionsActivate422 = z.infer<typeof SubscriptionsActivate422Schema>

export const SubscriptionsCancel400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too long.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.cancel-400' })

export type SubscriptionsCancel400 = z.infer<typeof SubscriptionsCancel400Schema>

export const SubscriptionsCancel422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_STATUS_INVALID').exactOptional(),
            description: z
              .literal(
                'Invalid subscription status for cancel action; subscription status should be active or suspended.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.cancel-422' })

export type SubscriptionsCancel422 = z.infer<typeof SubscriptionsCancel422Schema>

export const SubscriptionsCapture400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('MISSING_REQUEST_BODY').exactOptional(),
            description: z.literal('Request body is missing.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z.literal('A required field is missing.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.capture-400' })

export type SubscriptionsCapture400 = z.infer<typeof SubscriptionsCapture400Schema>

export const SubscriptionsCapture422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIBER_ACCOUNT_LOCKED').exactOptional(),
            description: z.literal('Subscriber Account Locked.').exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIBER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('Subscriber Account Closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIBER_ACCOUNT_RESTRICTED').exactOptional(),
            description: z.literal('Subscriber Account Restricted.').exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_STATUS_INVALID').exactOptional(),
            description: z
              .literal(
                'Invalid subscription status for capture action; subscription status should be active or suspended or expired.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('ZERO_OUTSTANDING_BALANCE').exactOptional(),
            description: z
              .literal('Current outstanding balance should be greater than zero.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CURRENCY_MISMATCH').exactOptional(),
            description: z
              .literal("The currency code is different from the subscription's currency code.")
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE').exactOptional(),
            description: z
              .literal(
                'The capture amount can not be greater than the current outstanding balance.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.capture-422' })

export type SubscriptionsCapture422 = z.infer<typeof SubscriptionsCapture422Schema>

export const SubscriptionsCreate400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('The value of a field does not conform to the expected format.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MIN_VALUE').exactOptional(),
            description: z.literal('The integer value of a field is too small.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MAX_VALUE').exactOptional(),
            description: z.literal('The integer value of a field is too large.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z
              .literal('Start time must be a valid future date and time.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUEST_BODY').exactOptional(),
            description: z.literal('Request body is missing.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z.literal('A required field is missing.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too long.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.create-400' })

export type SubscriptionsCreate400 = z.infer<typeof SubscriptionsCreate400Schema>

export const SubscriptionsCreate422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('PLAN_STATUS_INVALID').exactOptional(),
            description: z
              .literal(
                'Invalid plan status for subscription creation; plan status should be active.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_CANNOT_HAVE_QUANTITY').exactOptional(),
            description: z
              .literal("Subscription can't have quantity as the plan does not support quantity.")
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CARD_SUBSCRIPTIONS_NOT_ENABLED').exactOptional(),
            description: z
              .literal(
                'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('3DS_CARDS_NOT_SUPPORTED').exactOptional(),
            description: z
              .literal('Cards that require 3DS authentication not supported.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_BILLING_CYCLE_SEQUENCE').exactOptional(),
            description: z
              .literal('The provided billing cycle sequence is not available.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_SCHEME').exactOptional(),
            description: z
              .literal(
                'The override plan pricing scheme should be of the same type as that of the original plan.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_AMOUNT').exactOptional(),
            description: z.literal('Free tiers are not supported.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z.literal('Tier(s) are missing for some quantities.').exactOptional(),
          }),
          z.object({
            issue: z.literal('OVERLAPPING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z
              .literal('The specified quantity overlaps with multiple pricing tiers.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_MODEL').exactOptional(),
            description: z
              .literal('The specified pricing model is not supported for trial billing cycle.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('FIXED_PRICE_NOT_SUPPORTED').exactOptional(),
            description: z
              .literal('Fixed price is not supported for tiered pricing schemes.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_QUANTITY').exactOptional(),
            description: z
              .literal('Tier starting quantity must be less than ending quantity.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CURRENCY_MISMATCH').exactOptional(),
            description: z
              .literal("The currency code is different from the plan's currency code.")
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.create-422' })

export type SubscriptionsCreate422 = z.infer<typeof SubscriptionsCreate422Schema>

export const SubscriptionsPatch400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('UNSUPPORTED_PATCH_OPERATION').exactOptional(),
            description: z
              .literal('The specified patch operation not supported for this field.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PATCH_PATH').exactOptional(),
            description: z.literal('The specified field cannot be patched.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PATCH_PATH').exactOptional(),
            description: z
              .literal('Multiple operations on the same field are not allowed.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('The value of a field does not conform to the expected format.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MIN_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too short.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MIN_VALUE').exactOptional(),
            description: z.literal('The integer value of a field is too small.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MAX_VALUE').exactOptional(),
            description: z.literal('The integer value of a field is too large.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUEST_BODY').exactOptional(),
            description: z.literal('Request body is missing.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z.literal('A required field is missing.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.patch-400' })

export type SubscriptionsPatch400 = z.infer<typeof SubscriptionsPatch400Schema>

export const SubscriptionsPatch422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_STATUS_INVALID').exactOptional(),
            description: z
              .literal(
                'Invalid subscription status for patch action; subscription status should be either active or suspended.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CARD_SUBSCRIPTIONS_NOT_ENABLED').exactOptional(),
            description: z
              .literal(
                'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('3DS_CARDS_NOT_SUPPORTED').exactOptional(),
            description: z
              .literal('Cards that require 3DS authentication not supported.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('BILLING_CYCLE_EXECUTION_COMPLETED').exactOptional(),
            description: z
              .literal(
                'Update cannot be performed on a billing cycle that has completed execution.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE').exactOptional(),
            description: z
              .literal(
                'The new outstanding balance cannot be greater than the current outstanding balance.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_BILLING_TOTAL_CYCLES').exactOptional(),
            description: z
              .literal(
                'The total cycles cannot be less than the number of billing cycles completed.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_AMOUNT').exactOptional(),
            description: z.literal('Free tiers are not supported.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z.literal('Tier(s) are missing for some quantities.').exactOptional(),
          }),
          z.object({
            issue: z.literal('OVERLAPPING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z
              .literal('The specified quantity overlaps with multiple pricing tiers.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_MODEL').exactOptional(),
            description: z
              .literal('The specified pricing model is not supported for trial billing cycle.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('FIXED_PRICE_NOT_SUPPORTED').exactOptional(),
            description: z
              .literal('Fixed price is not supported for tiered pricing schemes.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_QUANTITY').exactOptional(),
            description: z
              .literal('Tier starting quantity must be less than ending quantity.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_START_TIME').exactOptional(),
            description: z
              .literal(
                'The start time cannot be updated for a subscription that has been activated.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CURRENCY_MISMATCH').exactOptional(),
            description: z
              .literal("The currency code is different from the subscription's currency code.")
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.patch-422' })

export type SubscriptionsPatch422 = z.infer<typeof SubscriptionsPatch422Schema>

export const SubscriptionsRevise400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('The value of a field does not conform to the expected format.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MIN_VALUE').exactOptional(),
            description: z.literal('The integer value of a field is too small.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MAX_VALUE').exactOptional(),
            description: z.literal('The integer value of a field is too large.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUEST_BODY').exactOptional(),
            description: z.literal('Request body is missing.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z.literal('A required field is missing.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.revise-400' })

export type SubscriptionsRevise400 = z.infer<typeof SubscriptionsRevise400Schema>

export const SubscriptionsRevise404Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_RESOURCE_ID').exactOptional(),
            description: z.literal('Requested resource ID was not found.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.revise-404' })

export type SubscriptionsRevise404 = z.infer<typeof SubscriptionsRevise404Schema>

export const SubscriptionsRevise422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('PLAN_PRODUCT_NOT_COMPATIBLE').exactOptional(),
            description: z
              .literal('The old and the new plans should be for the same product.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_BILLING_CYCLE_SEQUENCE').exactOptional(),
            description: z
              .literal('The provided billing cycle sequence is not available.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_SCHEME').exactOptional(),
            description: z
              .literal(
                'The override plan pricing scheme should be of the same type as that of the original plan.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_AMOUNT').exactOptional(),
            description: z.literal('Free tiers are not supported.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z.literal('Tier(s) are missing for some quantities.').exactOptional(),
          }),
          z.object({
            issue: z.literal('OVERLAPPING_PRICING_SCHEME_TIERS').exactOptional(),
            description: z
              .literal('The specified quantity overlaps with multiple pricing tiers.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_MODEL').exactOptional(),
            description: z
              .literal('The specified pricing model is not supported for trial billing cycle.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('FIXED_PRICE_NOT_SUPPORTED').exactOptional(),
            description: z
              .literal('Fixed price is not supported for tiered pricing schemes.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PRICING_TIER_QUANTITY').exactOptional(),
            description: z
              .literal('Tier starting quantity must be less than ending quantity.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CURRENCY_MISMATCH').exactOptional(),
            description: z
              .literal("The currency code is different from the plan's currency code.")
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.revise-422' })

export type SubscriptionsRevise422 = z.infer<typeof SubscriptionsRevise422Schema>

export const SubscriptionsSuspend400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('The value of a field is too long.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.suspend-400' })

export type SubscriptionsSuspend400 = z.infer<typeof SubscriptionsSuspend400Schema>

export const SubscriptionsSuspend422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_ACCOUNT_CLOSED').exactOptional(),
            description: z.literal('User account locked or closed.').exactOptional(),
          }),
          z.object({
            issue: z.literal('SUBSCRIPTION_STATUS_INVALID').exactOptional(),
            description: z
              .literal(
                'Invalid subscription status for suspend action; subscription status should be active.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.suspend-422' })

export type SubscriptionsSuspend422 = z.infer<typeof SubscriptionsSuspend422Schema>

export const SubscriptionsTransactions400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('The value of a field does not conform to the expected format.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('The value of a field is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z.literal('A required field is missing.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'subscriptions.transactions-400' })

export type SubscriptionsTransactions400 = z.infer<typeof SubscriptionsTransactions400Schema>

export const TransactionSchema = z
  .object({
    status: z
      .enum(['COMPLETED', 'DECLINED', 'PARTIALLY_REFUNDED', 'PENDING', 'REFUNDED', 'FAILED'])
      .meta({ description: 'The status of the captured payment.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .min(3)
      .max(50)
      .meta({ description: 'The PayPal-generated transaction ID.', readOnly: true }),
    amount_with_breakdown: AmountWithBreakdownSchema,
    payer_name: NameSchema.meta({
      description: 'The name of the customer.',
      readOnly: true,
    }).exactOptional(),
    payer_email: EmailAddressSchema.meta({
      description: 'The email ID of the customer.',
      readOnly: true,
    }).exactOptional(),
    time: DateTimeSchema.meta({
      description:
        'The date and time when the transaction was processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  })
  .meta({ description: 'The transaction details.' })
  .meta({ ref: 'transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const TransactionListSchema = z
  .array(TransactionSchema)
  .min(0)
  .max(32767)
  .meta({ description: 'An array of transactions.' })
  .meta({ ref: 'transaction_list' })

export type TransactionList = z.infer<typeof TransactionListSchema>

export const TransactionsListSchema = z
  .object({
    transactions: TransactionListSchema.exactOptional(),
    total_items: z
      .int()
      .min(0)
      .max(500000000)
      .meta({ description: 'The total number of items.' })
      .exactOptional(),
    total_pages: z
      .int()
      .min(0)
      .max(100000000)
      .meta({ description: 'The total number of pages.' })
      .exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The list transactions for a subscription request details.' })
  .meta({ ref: 'transactions_list' })

export type TransactionsList = z.infer<typeof TransactionsListSchema>

export const UpdatePricingSchemeRequestSchema = z
  .object({
    billing_cycle_sequence: z
      .int()
      .min(1)
      .max(99)
      .meta({ description: 'The billing cycle sequence.' }),
    pricing_scheme: PricingSchemeSchema,
  })
  .meta({ description: 'The update pricing scheme request details.' })
  .meta({ ref: 'update_pricing_scheme_request' })

export type UpdatePricingSchemeRequest = z.infer<typeof UpdatePricingSchemeRequestSchema>

export const UpdatePricingSchemeRequestListSchema = z
  .array(UpdatePricingSchemeRequestSchema)
  .min(1)
  .max(99)
  .meta({ description: 'An array of pricing schemes.' })
  .meta({ ref: 'update_pricing_scheme_request_list' })

export type UpdatePricingSchemeRequestList = z.infer<typeof UpdatePricingSchemeRequestListSchema>

export const UpdatePricingSchemesListRequestSchema = z
  .object({ pricing_schemes: UpdatePricingSchemeRequestListSchema })
  .meta({ description: 'The update pricing scheme request details.' })
  .meta({ ref: 'update_pricing_schemes_list_request' })

export type UpdatePricingSchemesListRequest = z.infer<typeof UpdatePricingSchemesListRequestSchema>

export const PreferParamsSchema = resolver(z.string().default('return=minimal'))
export const PaypalRequestIdParamsSchema = resolver(z.string())
export const ProductIdParamsSchema = resolver(z.string().min(6).max(50))
export const PageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(20),
    )
    .default(10),
)
export const PageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100000),
    )
    .default(1),
)
export const TotalRequiredParamsSchema = resolver(z.stringbool().default(false))
export const IdParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string().min(1).max(100))
export const StartTimeParamsSchema = resolver(
  z
    .string()
    .regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    )
    .min(20)
    .max(64),
)
export const EndTimeParamsSchema = resolver(
  z
    .string()
    .regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    )
    .min(20)
    .max(64),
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
