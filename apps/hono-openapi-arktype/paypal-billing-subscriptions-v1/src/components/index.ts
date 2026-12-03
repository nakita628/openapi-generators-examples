import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const _400Schema = type({
  'details?': type(
    type({
      'issue?': "'INVALID_PARAMETER_VALUE'",
      'description?': "'The value of a field is invalid.'",
    }),
  ).array(),
}).configure({ ref: '400' })

export type _400 = typeof _400Schema.infer

export const _401Schema = type({
  'details?': type(
    type({
      'issue?': "'INVALID_ACCOUNT_STATUS'",
      'description?': "'Account validations failed for the user.'",
    }),
  ).array(),
}).configure({ ref: '401' })

export type _401 = typeof _401Schema.infer

export const _403Schema = type({
  'details?': type(
    type({
      'issue?': "'PERMISSION_DENIED'",
      'description?':
        "'You do not have permission to access or perform operations on this resource.'",
    }),
  ).array(),
}).configure({ ref: '403' })

export type _403 = typeof _403Schema.infer

export const _404Schema = type({
  'details?': type(
    type({
      'issue?': "'INVALID_RESOURCE_ID'",
      'description?':
        "'Specified resource ID does not exist. Please check the resource ID and try again.'",
    }),
  ).array(),
}).configure({ ref: '404' })

export type _404 = typeof _404Schema.infer

export const _422Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type({
                                          'issue?': "'USER_ACCOUNT_CLOSED'",
                                          'description?': "'User account locked or closed.'",
                                        }),
                                      ).or(
                                        type({
                                          'issue?': "'CURRENCY_MISMATCH'",
                                          'description?':
                                            "'All currency codes in the request should be of similar value.'",
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'issue?':
                                          "'MULTIPLE_FREE_TRIAL_BILLING_CYCLES_NOT_SUPPORTED'",
                                        'description?':
                                          "'Only one free trial billing cycle is allowed.'",
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'issue?': "'MORE_THAN_TWO_TRIAL_BILLING_CYCLE_NOT_SUPPORTED'",
                                      'description?':
                                        "'Only two trial billing cycles are allowed.'",
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'issue?': "'MISSING_REGULAR_BILLING_CYCLE'",
                                    'description?':
                                      "'Plan should have at least one regular billing cycle.'",
                                  }),
                                ),
                              ).or(
                                type({
                                  'issue?': "'MULTIPLE_REGULAR_BILLING_CYCLES_NOT_SUPPORTED'",
                                  'description?': "'Only one regular billing cycle is allowed.'",
                                }),
                              ),
                            ).or(
                              type({
                                'issue?': "'INVALID_BILLING_CYCLE_SEQUENCE'",
                                'description?':
                                  "'Billing cycle sequence should start with `1` and be consecutive.'",
                              }),
                            ),
                          ).or(
                            type({
                              'issue?': "'INVALID_BILLING_CYCLE_SEQUENCE'",
                              'description?':
                                "'Trial Billing cycle should precede regular billing cycle.'",
                            }),
                          ),
                        ).or(
                          type({
                            'issue?': "'INVALID_TRIAL_BILLING_TOTAL_CYCLES'",
                            'description?': type.enumerated(
                              "Total cycles for trial billing must be greater than '0'.",
                            ),
                          }),
                        ),
                      ).or(
                        type({
                          'issue?': "'INVALID_PRICING_TIER_AMOUNT'",
                          'description?': "'Free tiers are not supported.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'MISSING_PRICING_SCHEME_TIERS'",
                        'description?': "'Tier(s) are missing for some quantities.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'OVERLAPPING_PRICING_SCHEME_TIERS'",
                      'description?':
                        "'The specified quantity overlaps with multiple pricing tiers.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'INVALID_PRICING_MODEL'",
                    'description?':
                      "'The specified pricing model is not supported for trial billing cycle.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'FIXED_PRICE_NOT_SUPPORTED'",
                  'description?': "'Fixed price is not supported for tiered pricing schemes.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_PRICING_TIER_QUANTITY'",
                'description?': "'Tier starting quantity must be less than ending quantity.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_QUANTITY_SUPPORTED'",
              'description?': "'Quantity is always supported for volume and tiered plans.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'CURRENCY_NOT_SUPPORTED_FOR_RECEIVER'",
            'description?': "'This currency cannot be accepted for this recipient’s account.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_METADATA_CUSTOM_NOTE'",
          'description?': "'Merchant custom note cannot exceed 255 characters.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_METADATA_INVOICE_ID'",
        'description?': "'Invoice id cannot exceed 127 characters.'",
      }),
    ),
  ).array(),
}).configure({ ref: '422' })

export type _422 = typeof _422Schema.infer

export const AccountIdSchema = type('string')
  .and(/^[2-9A-HJ-NP-Z]{13}$/)
  .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
  .describe('The account identifier for a PayPal account.')
  .configure({ ref: 'account_id' })

export type AccountId = typeof AccountIdSchema.infer

export const CurrencyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  )
  .configure({ ref: 'currency_code' })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MoneySchema = type({
  currency_code: CurrencyCodeSchema,
  value: type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    ),
})
  .describe(
    'The currency and amount for a financial transaction, such as a balance or payment due.',
  )
  .configure({ ref: 'money' })

export type Money = typeof MoneySchema.infer

export const AmountWithBreakdownSchema = type({
  gross_amount: MoneySchema.describe('The amount for this transaction.'),
  'total_item_amount?': MoneySchema.describe('The item total for the transaction.'),
  'fee_amount?': MoneySchema.describe('The fee details for the transaction.'),
  'shipping_amount?': MoneySchema.describe('The shipping amount for the transaction.'),
  'tax_amount?': MoneySchema.describe('The tax amount for the transaction.'),
  'net_amount?': MoneySchema.describe(
    'The net amount that the payee receives for this transaction in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code>.',
  ),
})
  .describe(
    'The breakdown details for the amount. Includes the gross, tax, fee, and shipping amounts.',
  )
  .configure({ ref: 'amount_with_breakdown' })

export type AmountWithBreakdown = typeof AmountWithBreakdownSchema.infer

export const LanguageSchema = type('string')
  .and(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
  )
  .configure({ ref: 'language' })

export type Language = typeof LanguageSchema.infer

export const PayeePaymentMethodPreferenceSchema = type(
  "'UNRESTRICTED' | 'IMMEDIATE_PAYMENT_REQUIRED'",
)
  .describe('The merchant-preferred payment methods.')
  .configure({ ref: 'payee_payment_method_preference' })

export type PayeePaymentMethodPreference = typeof PayeePaymentMethodPreferenceSchema.infer

export const ApplicationContextSchema = type({
  'brand_name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The label that overrides the business name in the PayPal account on the PayPal site.',
    ),
  'locale?': LanguageSchema.describe(
    'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
  ),
  'shipping_preference?': type("'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'").describe(
    'The location from which the shipping address is derived.',
  ),
  'user_action?': type("'CONTINUE' | 'SUBSCRIBE_NOW'").describe(
    'Configures the label name to `Continue` or `Subscribe Now` for subscription consent experience.',
  ),
  'payment_method?': type({ 'payee_preferred?': PayeePaymentMethodPreferenceSchema }).describe(
    'The customer and merchant payment preferences.',
  ),
  return_url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The URL where the customer is redirected after the customer approves the payment.'),
  cancel_url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The URL where the customer is redirected after the customer cancels the payment.'),
})
  .describe(
    'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
  )
  .configure({ ref: 'application_context' })

export type ApplicationContext = typeof ApplicationContextSchema.infer

export const LiabilityShiftSchema = type("'NO' | 'POSSIBLE' | 'UNKNOWN'")
  .describe("Liability shift indicator. The outcome of the issuer's authentication.")
  .configure({ ref: 'liability_shift' })

export type LiabilityShift = typeof LiabilityShiftSchema.infer

export const ParesStatusSchema = type("'Y' | 'N' | 'U' | 'A' | 'C' | 'R' | 'D' | 'I'")
  .describe("Transactions status result identifier. The outcome of the issuer's authentication.")
  .configure({ ref: 'pares_status' })

export type ParesStatus = typeof ParesStatusSchema.infer

export const EnrolledSchema = type("'Y' | 'N' | 'U' | 'B'")
  .describe('Status of Authentication eligibility.')
  .configure({ ref: 'enrolled' })

export type Enrolled = typeof EnrolledSchema.infer

export const ThreeDSecureAuthenticationResponseSchema = type({
  'authentication_status?': ParesStatusSchema.describe(
    "The outcome of the issuer's authentication.",
  ),
  'enrollment_status?': EnrolledSchema.describe('Status of authentication eligibility.'),
})
  .describe('Results of 3D Secure Authentication.')
  .configure({ ref: 'three_d_secure_authentication_response' })

export type ThreeDSecureAuthenticationResponse =
  typeof ThreeDSecureAuthenticationResponseSchema.infer

export const AuthenticationResponseSchema = type({
  'liability_shift?': LiabilityShiftSchema,
  'three_d_secure?': ThreeDSecureAuthenticationResponseSchema,
})
  .describe('Results of Authentication such as 3D Secure.')
  .configure({ ref: 'authentication_response' })

export type AuthenticationResponse = typeof AuthenticationResponseSchema.infer

export const PricingTierSchema = type({
  starting_quantity: type('string')
    .and(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The starting quantity for the tier.'),
  'ending_quantity?': type('string')
    .and(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The ending quantity for the tier. Optional for the last tier.'),
  amount: MoneySchema.describe('The pricing amount for the tier.'),
})
  .describe('The pricing tier details.')
  .configure({ ref: 'pricing_tier' })

export type PricingTier = typeof PricingTierSchema.infer

export const PricingTierListSchema = type(type(PricingTierSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe(
    'An array of pricing tiers which are used for billing volume/tiered plans. pricing_model field has to be specified.',
  )
  .configure({ ref: 'pricing_tier_list' })

export type PricingTierList = typeof PricingTierListSchema.infer

export const DateTimeSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  )
  .configure({ ref: 'date_time' })

export type DateTime = typeof DateTimeSchema.infer

export const PricingSchemeSchema = type({
  'version?': type('number.integer >= 0 & number.integer <= 999').describe(
    'The version of the pricing scheme.',
  ),
  'fixed_price?': MoneySchema.describe(
    'The fixed amount to charge for the subscription. The changes to fixed amount are applicable to both existing and future subscriptions. For existing subscriptions, payments within 10 days of price change are not affected.',
  ),
  'pricing_model?': type("'VOLUME' | 'TIERED'").describe(
    'The pricing model for tiered plan. The `tiers` parameter is required.',
  ),
  'tiers?': PricingTierListSchema,
  'create_time?': DateTimeSchema.describe(
    'The date and time when this pricing scheme was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'update_time?': DateTimeSchema.describe(
    'The date and time when this pricing scheme was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
})
  .describe('The pricing scheme details.')
  .configure({ ref: 'pricing_scheme' })

export type PricingScheme = typeof PricingSchemeSchema.infer

export const FrequencySchema = type({
  interval_unit: type("'DAY' | 'WEEK' | 'MONTH' | 'YEAR'").describe(
    'The interval at which the subscription is charged or billed.',
  ),
  'interval_count?': type('number.integer >= 1 & number.integer <= 365').describe(
    'The number of intervals after which a subscriber is billed. For example, if the `interval_unit` is `DAY` with an `interval_count` of  `2`, the subscription is billed once every two days. The following table lists the maximum allowed values for the `interval_count` for each `interval_unit`:<table><thead><tr><th><code>Interval unit</code></th><th>Maximum interval count</th></tr></thead><tbody><tr><td><code>DAY</code></td><td align="right">365</td></tr><tr><td><code>WEEK</code></td><td align="right">52</td></tr><tr><td><code>MONTH</code></td><td align="right">12</td></tr><tr><td><code>YEAR</code></td><td align="right">1</td></tr></tbody></table>',
  ),
})
  .describe('The frequency of the billing cycle.')
  .configure({ ref: 'frequency' })

export type Frequency = typeof FrequencySchema.infer

export const BillingCycleSchema = type({
  'pricing_scheme?': PricingSchemeSchema.describe(
    'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
  ),
  frequency: FrequencySchema.describe('The frequency details for this billing cycle.'),
  tenure_type: type("'REGULAR' | 'TRIAL'").describe(
    'The tenure type of the billing cycle. In case of a plan having trial cycle, only 2 trial cycles are allowed per plan.',
  ),
  sequence: type('number.integer >= 1 & number.integer <= 99').describe(
    'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
  ),
  'total_cycles?': type('number.integer >= 0 & number.integer <= 999').describe(
    'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
  ),
})
  .describe('The billing cycle details.')
  .configure({ ref: 'billing_cycle' })

export type BillingCycle = typeof BillingCycleSchema.infer

export const BillingCycleListSchema = type(type(BillingCycleSchema).array())
  .and(type('1 <= unknown[] <= 12'))
  .describe(
    'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
  )
  .configure({ ref: 'billing_cycle_list' })

export type BillingCycleList = typeof BillingCycleListSchema.infer

export const BillingCycleOverrideSchema = type({
  'pricing_scheme?': PricingSchemeSchema.describe(
    'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
  ),
  sequence: type('number.integer >= 1 & number.integer <= 99').describe(
    'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
  ),
  'total_cycles?': type('number.integer >= 0 & number.integer <= 999').describe(
    'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
  ),
})
  .describe(
    'The billing cycle details to override at subscription level. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
  )
  .configure({ ref: 'billing_cycle_override' })

export type BillingCycleOverride = typeof BillingCycleOverrideSchema.infer

export const BillingCycleOverrideListSchema = type(type(BillingCycleOverrideSchema).array())
  .and(type('1 <= unknown[] <= 12'))
  .describe(
    'An array of billing cycles for trial billing and regular billing. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
  )
  .configure({ ref: 'billing_cycle_override_list' })

export type BillingCycleOverrideList = typeof BillingCycleOverrideListSchema.infer

export const CountryCode2Schema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )
  .configure({ ref: 'country_code-2' })

export type CountryCode2 = typeof CountryCode2Schema.infer

export const ProductsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('This value provides the category of the BIN.')
  .configure({ ref: 'products' })

export type Products = typeof ProductsSchema.infer

export const ProductsListSchema = type(type(ProductsSchema).array())
  .and(type('1 <= unknown[] <= 256'))
  .describe(
    'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
  )
  .configure({ ref: 'products_list' })

export type ProductsList = typeof ProductsListSchema.infer

export const BinDetailsSchema = type({
  'bin?': type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe(
      'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
    ),
  'issuing_bank?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The issuer of the card instrument.'),
  'bin_country_code?': CountryCode2Schema.describe(
    'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
  ),
  'products?': ProductsListSchema,
})
  .describe('Bank Identification Number (BIN) details used to fund a payment.')
  .configure({ ref: 'bin_details' })

export type BinDetails = typeof BinDetailsSchema.infer

export const MerchantPartnerCustomerIdSchema = type('string')
  .and(/^[0-9a-zA-Z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
  .describe('The unique ID for a customer generated by PayPal.')
  .configure({ ref: 'merchant_partner_customer_id' })

export type MerchantPartnerCustomerId = typeof MerchantPartnerCustomerIdSchema.infer

export const EmailSchema = type('string')
  .and(
    /(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )
  .configure({ ref: 'email' })

export type Email = typeof EmailSchema.infer

export const PhoneTypeSchema = type("'FAX' | 'HOME' | 'MOBILE' | 'OTHER' | 'PAGER'")
  .describe('The phone type.')
  .configure({ ref: 'phone_type' })

export type PhoneType = typeof PhoneTypeSchema.infer

export const PhoneWithTypeSchema = type({
  'phone_type?': PhoneTypeSchema,
  phone_number: type({
    national_number: type('string')
      .and(/^[0-9]{1,14}?$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
      .describe(
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      ),
  }).describe(
    'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  ),
})
  .describe('The phone information.')
  .configure({ ref: 'phone_with_type' })

export type PhoneWithType = typeof PhoneWithTypeSchema.infer

export const CustomerSchema = type({
  'id?': MerchantPartnerCustomerIdSchema,
  'email_address?': EmailSchema.describe(
    'Email address of the buyer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants. For all other use cases we do not expect partners/merchant to send email_address of their customer.',
  ),
  'phone?': PhoneWithTypeSchema.describe(
    'The phone number of the buyer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
  ),
})
  .describe("The details about a customer in PayPal's system of record.")
  .configure({ ref: 'customer' })

export type Customer = typeof CustomerSchema.infer

export const StoreInVaultInstructionSchema = type("'ON_SUCCESS'")
  .describe('Defines how and when the payment source gets vaulted.')
  .configure({ ref: 'store_in_vault_instruction' })

export type StoreInVaultInstruction = typeof StoreInVaultInstructionSchema.infer

export const VaultInstructionBaseSchema = type({ 'store_in_vault?': StoreInVaultInstructionSchema })
  .describe(
    'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
  )
  .configure({ ref: 'vault_instruction_base' })

export type VaultInstructionBase = typeof VaultInstructionBaseSchema.infer

export const CardVerificationSchema = type({
  'method?': type("'SCA_ALWAYS' | 'SCA_WHEN_REQUIRED' | '3D_SECURE' | 'AVS_CVV'").describe(
    'The method used for card verification.',
  ),
})
  .describe(
    'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
  )
  .configure({ ref: 'card_verification' })

export type CardVerification = typeof CardVerificationSchema.infer

export const CardAttributesSchema = type({
  'customer?': CustomerSchema,
  'vault?': VaultInstructionBaseSchema.describe(
    'Instruction to vault the card based on the specified strategy.',
  ),
  'verification?': CardVerificationSchema.describe(
    'Instruction to optionally verify the card based on the specified strategy.',
  ),
})
  .describe('Additional attributes associated with the use of this card.')
  .configure({ ref: 'card_attributes' })

export type CardAttributes = typeof CardAttributesSchema.infer

export const LinkDescriptionSchema = type({
  href: type('string').describe(
    'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  ),
  rel: type('string').describe(
    'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
})
  .describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')
  .configure({ ref: 'link_description' })

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const DefinitionsLinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('An array of request-related HATEOAS links.')
  .configure({ ref: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = typeof DefinitionsLinkDescriptionListSchema.infer

export const VaultResponseSchema = type({
  'id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The PayPal-generated ID for the saved payment source.'),
  'status?': type("'VAULTED' | 'CREATED' | 'APPROVED'").describe('The vault status.'),
  'customer?': type({ 'id?': MerchantPartnerCustomerIdSchema }).describe(
    "The details about a customer in PayPal's system of record.",
  ),
  'links?': DefinitionsLinkDescriptionListSchema,
})
  .describe('The details about a saved payment source.')
  .configure({ ref: 'vault_response' })

export type VaultResponse = typeof VaultResponseSchema.infer

export const CardAttributesResponseSchema = type({ 'vault?': VaultResponseSchema })
  .describe('Additional attributes associated with the use of this card.')
  .configure({ ref: 'card_attributes_response' })

export type CardAttributesResponse = typeof CardAttributesResponseSchema.infer

export const CardBrandSchema = type
  .enumerated(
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
  )
  .describe('The card network or brand. Applies to credit, debit, gift, and payment cards.')
  .configure({ ref: 'card_brand' })

export type CardBrand = typeof CardBrandSchema.infer

export const CardBrandListSchema = type(type(CardBrandSchema).array())
  .and(type('1 <= unknown[] <= 256'))
  .describe('Array of brands or networks associated with the card.')
  .configure({ ref: 'card_brand_list' })

export type CardBrandList = typeof CardBrandListSchema.infer

export const DateYearMonthSchema = type('string')
  .and(/^[0-9]{4}-(0[1-9]|1[0-2])$/)
  .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
  .describe(
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  )
  .configure({ ref: 'date_year_month' })

export type DateYearMonth = typeof DateYearMonthSchema.infer

export const CardFromRequestSchema = type({
  'expiry?': DateYearMonthSchema.describe(
    'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'last_digits?': type('string')
    .and(/[0-9]{2,}/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('The last digits of the payment card.'),
})
  .describe('Representation of card details as received in the request.')
  .configure({ ref: 'card_from_request' })

export type CardFromRequest = typeof CardFromRequestSchema.infer

export const CardTypeSchema = type("'CREDIT' | 'DEBIT' | 'PREPAID' | 'STORE' | 'UNKNOWN'")
  .describe('Type of card. i.e Credit, Debit and so on.')
  .configure({ ref: 'card_type' })

export type CardType = typeof CardTypeSchema.infer

export const CardResponseSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("The card holder's name as it appears on the card."),
  'last_digits?': type('string')
    .and(/[0-9]{2,}/)
    .describe('The last digits of the payment card.'),
  'brand?': CardBrandSchema.describe('The card brand or network. Typically used in the response.'),
  'available_networks?': CardBrandListSchema,
  'type?': CardTypeSchema.describe('The payment card type.'),
  'authentication_result?': AuthenticationResponseSchema,
  'attributes?': CardAttributesResponseSchema,
  'from_request?': CardFromRequestSchema,
  'expiry?': DateYearMonthSchema.describe(
    'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'bin_details?': BinDetailsSchema.describe(
    'Bank Identification Number (BIN) details used to fund a payment.',
  ),
})
  .describe('The payment card to use to fund a payment. Card can be a credit or debit card.')
  .configure({ ref: 'card_response' })

export type CardResponse = typeof CardResponseSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )
  .configure({ ref: 'country_code' })

export type CountryCode = typeof CountryCodeSchema.infer

export const CardResponseWithBillingAddressSchema = type(
  type(CardResponseSchema).and(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("The card holder's name as it appears on the card."),
      'billing_address?': type({
        'address_line_1?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
          ),
        'address_line_2?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The second line of the address, for example, a suite or apartment number.'),
        'admin_area_2?': type('string')
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
        'admin_area_1?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
          ),
        'postal_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe(
            'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          ),
        country_code: CountryCodeSchema,
      }).describe(
        'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
      ),
      'expiry?': DateYearMonthSchema.describe(
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      ),
      'currency_code?': CurrencyCodeSchema.describe('Currency code of the given instrument'),
    }),
  ),
)
  .and(
    type({}).describe(
      'The payment card used to fund the payment. Card can be a credit or debit card.',
    ),
  )
  .configure({ ref: 'card_response_with_billing_address' })

export type CardResponseWithBillingAddress = typeof CardResponseWithBillingAddressSchema.infer

export const CycleExecutionSchema = type({
  tenure_type: type("'REGULAR' | 'TRIAL'").describe('The type of the billing cycle.'),
  sequence: type('number.integer >= 0 & number.integer <= 99').describe(
    'The order in which to run this cycle among other billing cycles.',
  ),
  cycles_completed: type('number.integer >= 0 & number.integer <= 9999').describe(
    'The number of billing cycles that have completed.',
  ),
  'cycles_remaining?': type('number.integer >= 0 & number.integer <= 9999').describe(
    'For a finite billing cycle, cycles_remaining is the number of remaining cycles. For an infinite billing cycle, cycles_remaining is set as 0.',
  ),
  'current_pricing_scheme_version?': type('number.integer >= 1 & number.integer <= 99').describe(
    'The active pricing scheme version for the billing cycle.',
  ),
  'total_cycles?': type('number.integer >= 0 & number.integer <= 999').describe(
    'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
  ),
})
  .describe('The regular and trial execution details for a billing cycle.')
  .configure({ ref: 'cycle_execution' })

export type CycleExecution = typeof CycleExecutionSchema.infer

export const CycleExecutionListSchema = type(type(CycleExecutionSchema).array())
  .and(type('0 <= unknown[] <= 3'))
  .describe('The trial and regular billing executions.')
  .configure({ ref: 'cycle_execution_list' })

export type CycleExecutionList = typeof CycleExecutionListSchema.infer

export const EmailAddressSchema = type('string')
  .and(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )
  .configure({ ref: 'email_address' })

export type EmailAddress = typeof EmailAddressSchema.infer

export const ErrorLocationSchema = type("'body' | 'path' | 'query'")
  .describe('The location of the field that caused the error. Value is `body`, `path`, or `query`.')
  .configure({ ref: 'error_location' })

export type ErrorLocation = typeof ErrorLocationSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': ErrorLocationSchema,
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
})
  .describe('The error details. Required for client-side `4XX` errors.')
  .configure({ ref: 'error_details' })

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorLinkDescriptionSchema = type({
  href: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
    'The HTTP method required to make the related call.',
  ),
})
  .describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')
  .configure({ ref: 'error_link_description' })

export type ErrorLinkDescription = typeof ErrorLinkDescriptionSchema.infer

export const Error400Schema = type({
  'name?': "'INVALID_REQUEST'",
  'message?': "'Request is not well-formed, syntactically incorrect, or violates schema.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe('Request is not well-formed, syntactically incorrect, or violates schema.')
  .configure({ ref: 'error_400' })

export type Error400 = typeof Error400Schema.infer

export const Error401Schema = type({
  'name?': "'AUTHENTICATION_FAILURE'",
  'message?':
    "'Authentication failed due to missing authorization header, or invalid authentication credentials.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  )
  .configure({ ref: 'error_401' })

export type Error401 = typeof Error401Schema.infer

export const Error403Schema = type({
  'name?': "'NOT_AUTHORIZED'",
  'message?': "'Authorization failed due to insufficient permissions.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'The client is not authorized to access this resource, although it may have valid credentials. ',
  )
  .configure({ ref: 'error_403' })

export type Error403 = typeof Error403Schema.infer

export const Error404Schema = type({
  'name?': "'RESOURCE_NOT_FOUND'",
  'message?': "'The specified resource does not exist.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  )
  .configure({ ref: 'error_404' })

export type Error404 = typeof Error404Schema.infer

export const Error409Schema = type({
  'name?': "'RESOURCE_CONFLICT'",
  'message?': "'The server has detected a conflict while processing this request.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe('The server has detected a conflict while processing this request.')
  .configure({ ref: 'error_409' })

export type Error409 = typeof Error409Schema.infer

export const Error415Schema = type({
  'name?': "'UNSUPPORTED_MEDIA_TYPE'",
  'message?': type.enumerated("The server does not support the request payload's media type."),
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe("The server does not support the request payload's media type.")
  .configure({ ref: 'error_415' })

export type Error415 = typeof Error415Schema.infer

export const Error422Schema = type({
  'name?': "'UNPROCESSABLE_ENTITY'",
  'message?':
    "'The requested action could not be performed, semantically incorrect, or failed business validation.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  )
  .configure({ ref: 'error_422' })

export type Error422 = typeof Error422Schema.infer

export const Error500Schema = type({
  'name?': "'INTERNAL_SERVER_ERROR'",
  'message?': "'An internal server error occurred.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  )
  .configure({ ref: 'error_500' })

export type Error500 = typeof Error500Schema.infer

export const Error503Schema = type({
  'name?': "'SERVICE_UNAVAILABLE'",
  'message?': "'Service Unavailable.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  )
  .configure({ ref: 'error_503' })

export type Error503 = typeof Error503Schema.infer

export const ErrorDefaultSchema = type(
  type(
    type(
      type(
        type(
          type(type(type(Error400Schema).or(Error401Schema)).or(Error403Schema)).or(Error404Schema),
        ).or(Error409Schema),
      ).or(Error415Schema),
    ).or(Error422Schema),
  ).or(Error500Schema),
)
  .or(Error503Schema)
  .describe('The default error response.')
  .configure({ ref: 'error_default' })

export type ErrorDefault = typeof ErrorDefaultSchema.infer

export const FailedPaymentDetailsSchema = type({
  amount: MoneySchema.describe('The failed payment amount.'),
  time: DateTimeSchema.describe(
    'The date and time when the failed payment was made, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'reason_code?': type(
    "'PAYMENT_DENIED' | 'INTERNAL_SERVER_ERROR' | 'PAYEE_ACCOUNT_RESTRICTED' | 'PAYER_ACCOUNT_RESTRICTED' | 'PAYER_CANNOT_PAY' | 'SENDING_LIMIT_EXCEEDED' | 'TRANSACTION_RECEIVING_LIMIT_EXCEEDED' | 'CURRENCY_MISMATCH'",
  ).describe('The reason code for the payment failure.'),
  'next_payment_retry_time?': DateTimeSchema.describe(
    'The time when the retry attempt for the failed payment occurs, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
})
  .describe('The details for the failed payment of the subscription.')
  .configure({ ref: 'failed_payment_details' })

export type FailedPaymentDetails = typeof FailedPaymentDetailsSchema.infer

export const LastPaymentDetailsSchema = type({
  'amount?': MoneySchema.describe('The last payment amount.'),
  'time?': DateTimeSchema.describe(
    'The date and time when the last payment was made, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
})
  .describe('The details for the last payment.')
  .configure({ ref: 'last_payment_details' })

export type LastPaymentDetails = typeof LastPaymentDetailsSchema.infer

export const LinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  )
  .configure({ ref: 'link_description_list' })

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

export const MerchantInventorySchema = type('unknown').configure({ ref: 'merchant_inventory' })

export type MerchantInventory = typeof MerchantInventorySchema.infer

export const NameSchema = type({
  'prefix?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The prefix, or title, to the party's name."),
  'given_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("When the party is a person, the party's given, or first, name."),
  'surname?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    ),
  'middle_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    ),
  'suffix?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The suffix for the party's name."),
  'full_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("When the party is a person, the party's full name."),
})
  .describe('The name of the party.')
  .configure({ ref: 'name' })

export type Name = typeof NameSchema.infer

export const PatchSchema = type({
  op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe('The operation.'),
  'path?': type('string').describe(
    'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
  ),
  'value?': type('unknown').describe(
    'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc69021">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
  ),
  'from?': type('string').describe(
    'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
  ),
})
  .describe('The JSON patch object to apply partial updates to resources.')
  .configure({ ref: 'patch' })

export type Patch = typeof PatchSchema.infer

export const PatchRequestSchema = type(PatchSchema)
  .array()
  .describe('An array of JSON patch objects to apply partial updates to resources.')
  .configure({ ref: 'patch_request' })

export type PatchRequest = typeof PatchRequestSchema.infer

export const PayerBaseSchema = type({
  'email_address?': EmailSchema.describe('The email address of the payer.'),
  'payer_id?': AccountIdSchema.describe('The PayPal-assigned ID for the payer.'),
})
  .describe(
    'The customer who approves and pays for the order. The customer is also known as the payer.',
  )
  .configure({ ref: 'payer_base' })

export type PayerBase = typeof PayerBaseSchema.infer

export const PaymentPreferencesSchema = type({
  'auto_bill_outstanding?': type('boolean').describe(
    'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
  ),
  'setup_fee?': MoneySchema.describe('The initial set-up fee for the service.'),
  'setup_fee_failure_action?': type("'CONTINUE' | 'CANCEL'").describe(
    'The action to take on the subscription if the initial payment for the setup fails.',
  ),
  'payment_failure_threshold?': type('number.integer >= 0 & number.integer <= 999').describe(
    'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
  ),
})
  .describe('The payment preferences for a subscription.')
  .configure({ ref: 'payment_preferences' })

export type PaymentPreferences = typeof PaymentPreferencesSchema.infer

export const PaymentPreferencesOverrideSchema = type({
  'auto_bill_outstanding?': type('boolean').describe(
    'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
  ),
  'setup_fee?': MoneySchema.describe('The initial set-up fee for the service.'),
  'setup_fee_failure_action?': type("'CONTINUE' | 'CANCEL'").describe(
    'The action to take on the subscription if the initial payment for the setup fails.',
  ),
  'payment_failure_threshold?': type('number.integer >= 0 & number.integer <= 999').describe(
    'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
  ),
})
  .describe('The payment preferences to override at subscription level.')
  .configure({ ref: 'payment_preferences_override' })

export type PaymentPreferencesOverride = typeof PaymentPreferencesOverrideSchema.infer

export const PaymentSourceSchema = type({
  'card?': type({
    'name?': type('string')
      .and(/^.{1,300}$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe("The card holder's name as it appears on the card."),
    'number?': type('string')
      .and(/^[0-9]{13,19}$/)
      .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
      .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
      .describe('The primary account number (PAN) for the payment card.'),
    'expiry?': DateYearMonthSchema.describe(
      'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
    'security_code?': type('string')
      .and(/^[0-9]{3,4}$/)
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
      .describe(
        'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
      ),
    'type?': CardTypeSchema.describe('The payment card type.'),
    'brand?': CardBrandSchema.describe(
      'The card brand or network. Typically used in the response.',
    ),
    'billing_address?': type({
      'address_line_1?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
        ),
      'address_line_2?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe('The second line of the address, for example, a suite or apartment number.'),
      'admin_area_2?': type('string')
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
        .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
      'admin_area_1?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
        ),
      'postal_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe(
          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
        ),
      country_code: CountryCodeSchema,
    }).describe(
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    ),
    'attributes?': CardAttributesSchema.describe(
      'Additional attributes associated with the use of this card.',
    ),
  }).describe('The payment card to use to fund a payment. Can be a credit or debit card.'),
})
  .describe(
    'The payment source definition. To be eligible to create subscription using debit or credit card, you will need to sign up here (https://www.paypal.com/bizsignup/entry/product/ppcp). Please note, its available only for non-3DS cards and for merchants in US and AU regions.',
  )
  .configure({ ref: 'payment_source' })

export type PaymentSource = typeof PaymentSourceSchema.infer

export const PaymentSourceResponseSchema = type({ 'card?': CardResponseWithBillingAddressSchema })
  .describe('The payment source used to fund the payment.')
  .configure({ ref: 'payment_source_response' })

export type PaymentSourceResponse = typeof PaymentSourceResponseSchema.infer

export const PercentageSchema = type('string')
  .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .describe(
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  )
  .configure({ ref: 'percentage' })

export type Percentage = typeof PercentageSchema.infer

export const TaxesSchema = type({
  percentage: PercentageSchema.describe('The tax percentage on the billing amount.'),
  'inclusive?': type('boolean').describe(
    'Indicates whether the tax was already included in the billing amount.',
  ),
})
  .describe('The tax details.')
  .configure({ ref: 'taxes' })

export type Taxes = typeof TaxesSchema.infer

export const PlanSchema = type({
  'id?': type('string')
    .and(/^P-[A-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('The unique PayPal-generated ID for the plan.'),
  'product_id?': type('string')
    .and(/^PROD-[A-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
    .describe('The ID for the product.'),
  'name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The plan name.'),
  'status?': type("'CREATED' | 'INACTIVE' | 'ACTIVE'").describe('The plan status.'),
  'description?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The detailed description of the plan.'),
  'billing_cycles?': BillingCycleListSchema,
  'payment_preferences?': PaymentPreferencesSchema,
  'taxes?': TaxesSchema,
  'quantity_supported?': type('boolean').describe(
    'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
  ),
  'create_time?': DateTimeSchema.describe(
    'The date and time when the plan was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'update_time?': DateTimeSchema.describe(
    'The date and time when the plan was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'links?': LinkDescriptionListSchema,
})
  .describe('The plan details.')
  .configure({ ref: 'plan' })

export type Plan = typeof PlanSchema.infer

export const PlanListSchema = type(type(PlanSchema).array())
  .and(type('0 <= unknown[] <= 32767'))
  .describe('An array of plans.')
  .configure({ ref: 'plan_list' })

export type PlanList = typeof PlanListSchema.infer

export const PlanCollectionSchema = type({
  'plans?': PlanListSchema,
  'total_items?': type('number.integer >= 0 & number.integer <= 500000000').describe(
    'The total number of items.',
  ),
  'total_pages?': type('number.integer >= 0 & number.integer <= 100000000').describe(
    'The total number of pages.',
  ),
  'links?': LinkDescriptionListSchema,
})
  .describe('The list of plans with details.')
  .configure({ ref: 'plan_collection' })

export type PlanCollection = typeof PlanCollectionSchema.infer

export const TaxesOverrideSchema = type({
  'percentage?': PercentageSchema.describe('The tax percentage on the billing amount.'),
  'inclusive?': type('boolean').describe(
    'Indicates whether the tax was already included in the billing amount.',
  ),
})
  .describe('The tax details.')
  .configure({ ref: 'taxes_override' })

export type TaxesOverride = typeof TaxesOverrideSchema.infer

export const PlanOverrideSchema = type({
  'billing_cycles?': BillingCycleOverrideListSchema,
  'payment_preferences?': PaymentPreferencesOverrideSchema,
  'taxes?': TaxesOverrideSchema,
})
  .describe(
    'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
  )
  .configure({ ref: 'plan_override' })

export type PlanOverride = typeof PlanOverrideSchema.infer

export const PlanRequestPOSTSchema = type({
  product_id: type('string')
    .and(/^PROD-[A-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
    .describe('The ID of the product created through Catalog Products API.'),
  name: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The plan name.'),
  'status?': type("'CREATED' | 'INACTIVE' | 'ACTIVE'").describe(
    'The initial state of the plan. Allowed input values are CREATED and ACTIVE.',
  ),
  'description?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The detailed description of the plan.'),
  billing_cycles: BillingCycleListSchema,
  payment_preferences: PaymentPreferencesSchema,
  'taxes?': TaxesSchema,
  'quantity_supported?': type('boolean').describe(
    'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
  ),
})
  .describe('The create plan request details.')
  .configure({ ref: 'plan_request_POST' })

export type PlanRequestPOST = typeof PlanRequestPOSTSchema.infer

export const PlansActivate422Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'USER_ACCOUNT_CLOSED'",
        'description?': "'User account locked or closed.'",
      }),
    ).or(
      type({
        'issue?': "'PLAN_STATUS_INVALID'",
        'description?':
          "'Invalid plan status for activate action; plan status should be either created or inactive.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'plans.activate-422' })

export type PlansActivate422 = typeof PlansActivate422Schema.infer

export const PlansCreate400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type({
                  'issue?': "'INVALID_PARAMETER_SYNTAX'",
                  'description?': "'The value of a field does not conform to the expected format.'",
                }),
              ).or(
                type({
                  'issue?': "'INVALID_PARAMETER_VALUE'",
                  'description?': "'The value of a field is invalid.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'MISSING_REQUIRED_PARAMETER'",
                'description?': "'A required field is missing.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_STRING_MIN_LENGTH'",
              'description?': "'The value of a field is too short.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_STRING_MAX_LENGTH'",
            'description?': "'The value of a field is too long.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_INTEGER_MIN_VALUE'",
          'description?': "'The integer value of a field is too small.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_INTEGER_MAX_VALUE'",
        'description?': "'The integer value of a field is too large.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'plans.create-400' })

export type PlansCreate400 = typeof PlansCreate400Schema.infer

export const PlansDeactivate422Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'USER_ACCOUNT_CLOSED'",
        'description?': "'User account locked or closed.'",
      }),
    ).or(
      type({
        'issue?': "'PLAN_STATUS_INVALID'",
        'description?':
          "'Invalid plan status for deactivate action; plan status should be active.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'plans.deactivate-422' })

export type PlansDeactivate422 = typeof PlansDeactivate422Schema.infer

export const PlansPatch400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                'issue?': "'UNSUPPORTED_PATCH_OPERATION'",
                'description?': "'The specified patch operation not supported for this field.'",
              }),
            ).or(
              type({
                'issue?': "'INVALID_PATCH_PATH'",
                'description?': "'The specified field cannot be patched.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_PATCH_PATH'",
              'description?': "'Multiple operations on the same field are not allowed.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_PARAMETER_SYNTAX'",
            'description?': "'The value of a field does not conform to the expected format.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_PARAMETER_VALUE'",
          'description?': "'The value of a field is invalid.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_PARAMETER_VALUE'",
        'description?': type.enumerated("The field is not eligible for '$value' patch operation."),
      }),
    ),
  ).array(),
}).configure({ ref: 'plans.patch-400' })

export type PlansPatch400 = typeof PlansPatch400Schema.infer

export const PlansPatch422Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'USER_ACCOUNT_CLOSED'",
        'description?': "'User account locked or closed.'",
      }),
    ).or(
      type({
        'issue?': "'PLAN_STATUS_INACTIVE'",
        'description?': "'Status update is the only patchable filed on an inactive plan.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'plans.patch-422' })

export type PlansPatch422 = typeof PlansPatch422Schema.infer

export const PlansUpdatePricingSchemes400Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'INVALID_PARAMETER_VALUE'",
        'description?': "'The value of a field is invalid.'",
      }),
    ).or(
      type({
        'issue?': "'MISSING_REQUIRED_PARAMETER'",
        'description?': "'A required field is missing.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'plans.update-pricing-schemes-400' })

export type PlansUpdatePricingSchemes400 = typeof PlansUpdatePricingSchemes400Schema.infer

export const PlansUpdatePricingSchemes422Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        'issue?': "'CURRENCY_MISMATCH'",
                        'description?': type.enumerated(
                          "The currency code is different from the plan's currency code.",
                        ),
                      }),
                    ).or(
                      type({
                        'issue?': "'INVALID_BILLING_CYCLE_SEQUENCE'",
                        'description?': "'The provided billing cycle sequence is not available.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_PRICING_SCHEME'",
                      'description?':
                        "'The new pricing scheme should be of the same type as that of the old one.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'INVALID_PRICING_TIER_AMOUNT'",
                    'description?': "'Free tiers are not supported.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'MISSING_PRICING_SCHEME_TIERS'",
                  'description?': "'Tier(s) are missing for some quantities.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'OVERLAPPING_PRICING_SCHEME_TIERS'",
                'description?': "'The specified quantity overlaps with multiple pricing tiers.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_PRICING_MODEL'",
              'description?':
                "'The specified pricing model is not supported for trial billing cycle.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'FIXED_PRICE_NOT_SUPPORTED'",
            'description?': "'Fixed price is not supported for tiered pricing schemes.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_PRICING_TIER_QUANTITY'",
          'description?': "'Tier starting quantity must be less than ending quantity.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'PRICING_SCHEME_UPDATE_NOT_ALLOWED'",
        'description?': "'Pricing scheme update is not allowed for the plan.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'plans.update-pricing-schemes-422' })

export type PlansUpdatePricingSchemes422 = typeof PlansUpdatePricingSchemes422Schema.infer

export const ShippingTypeSchema = type(
  "'SHIPPING' | 'PICKUP' | 'PICKUP_IN_STORE' | 'PICKUP_FROM_PERSON'",
)
  .describe('A classification for the method of purchase fulfillment.')
  .configure({ ref: 'shipping_type' })

export type ShippingType = typeof ShippingTypeSchema.infer

export const ShippingOptionSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('A unique ID that identifies a payer-selected shipping option.'),
  label: type('string')
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
    ),
  'type?': ShippingTypeSchema.describe('A classification for the method of purchase fulfillment.'),
  'amount?': MoneySchema.describe('The shipping cost for the selected option.'),
  selected: type('boolean').describe(
    'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
  ),
})
  .describe(
    'The options that the payee or merchant offers to the payer to ship or pick up their items.',
  )
  .configure({ ref: 'shipping_option' })

export type ShippingOption = typeof ShippingOptionSchema.infer

export const ShippingOptionListSchema = type(type(ShippingOptionSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .describe(
    'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
  )
  .configure({ ref: 'shipping_option_list' })

export type ShippingOptionList = typeof ShippingOptionListSchema.infer

export const ShippingDetailSchema = type({
  'name?': type({
    'full_name?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe("When the party is a person, the party's full name."),
  }).describe('The name of the party.'),
  'type?': type(
    "'SHIPPING' | 'PICKUP_IN_PERSON' | 'PICKUP_IN_STORE' | 'PICKUP_FROM_PERSON'",
  ).describe(
    'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
  ),
  'options?': ShippingOptionListSchema,
  'address?': type({
    'address_line_1?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe(
        'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
      ),
    'address_line_2?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe('The second line of the address, for example, a suite or apartment number.'),
    'admin_area_2?': type('string')
      .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
      .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
    'admin_area_1?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe(
        'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
      ),
    'postal_code?': type('string')
      .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
      .describe(
        'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      ),
    country_code: CountryCodeSchema,
  }).describe(
    'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  ),
})
  .describe('The shipping details.')
  .configure({ ref: 'shipping_detail' })

export type ShippingDetail = typeof ShippingDetailSchema.infer

export const SubscriberSchema = type(
  type(
    type(
      type(PayerBaseSchema).and(
        type({
          'name?': type({
            'given_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe("When the party is a person, the party's given, or first, name."),
            'surname?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe(
                "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
              ),
          }).describe('The name of the party.'),
          'phone?': PhoneWithTypeSchema.describe(
            'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
          ),
        }),
      ),
    ).and(
      type({}).describe(
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      ),
    ),
  ).and(
    type({
      'shipping_address?': ShippingDetailSchema,
      'payment_source?': PaymentSourceResponseSchema,
    }),
  ),
)
  .and(type({}).describe('The subscriber response information.'))
  .configure({ ref: 'subscriber' })

export type Subscriber = typeof SubscriberSchema.infer

export const SubscriberRequestSchema = type(
  type(
    type(
      type(PayerBaseSchema).and(
        type({
          'name?': type({
            'given_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe("When the party is a person, the party's given, or first, name."),
            'surname?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe(
                "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
              ),
          }).describe('The name of the party.'),
          'phone?': PhoneWithTypeSchema.describe(
            'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
          ),
        }),
      ),
    ).and(
      type({}).describe(
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      ),
    ),
  ).and(
    type({ 'shipping_address?': ShippingDetailSchema, 'payment_source?': PaymentSourceSchema }),
  ),
)
  .and(type({}).describe('The subscriber request information .'))
  .configure({ ref: 'subscriber_request' })

export type SubscriberRequest = typeof SubscriberRequestSchema.infer

export const SubscriptionStatusSchema = type({
  'status?': type(
    "'APPROVAL_PENDING' | 'APPROVED' | 'ACTIVE' | 'SUSPENDED' | 'CANCELLED' | 'EXPIRED'",
  ).describe('The status of the subscription.'),
  'status_change_note?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The reason or notes for the status of the subscription.'),
  'status_update_time?': DateTimeSchema,
})
  .describe('The subscription status details.')
  .configure({ ref: 'subscription_status' })

export type SubscriptionStatus = typeof SubscriptionStatusSchema.infer

export const SubscriptionBillingInfoSchema = type({
  outstanding_balance: MoneySchema.describe(
    'The total pending bill amount, to be paid by the subscriber.',
  ),
  'cycle_executions?': CycleExecutionListSchema,
  'last_payment?': LastPaymentDetailsSchema.describe(
    'The details for the last payment of the subscription.',
  ),
  'next_billing_time?': DateTimeSchema.describe(
    'The next date and time for billing this subscription, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'final_payment_time?': DateTimeSchema.describe(
    'The date and time when the final billing cycle occurs, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  failed_payments_count: type('number.integer >= 0 & number.integer <= 999').describe(
    'The number of consecutive payment failures. Resets to `0` after a successful payment. If this reaches the `payment_failure_threshold` value, the subscription updates to the `SUSPENDED` state.',
  ),
  'last_failed_payment?': FailedPaymentDetailsSchema.describe(
    'The details for the last failed payment of the subscription.',
  ),
})
  .describe(
    'The billing details for the subscription. If the subscription was or is active, these fields are populated.',
  )
  .configure({ ref: 'subscription_billing_info' })

export type SubscriptionBillingInfo = typeof SubscriptionBillingInfoSchema.infer

export const SubscriptionSchema = type(
  type(type(SubscriptionStatusSchema).and('unknown')).and(
    type({
      'id?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The PayPal-generated ID for the subscription.'),
      'plan_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The ID of the plan.'),
      'start_time?': DateTimeSchema,
      'quantity?': type('string')
        .and(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The quantity of the product in the subscription.'),
      'shipping_amount?': MoneySchema,
      'subscriber?': SubscriberSchema,
      'billing_info?': SubscriptionBillingInfoSchema,
      'create_time?': DateTimeSchema,
      'update_time?': DateTimeSchema,
      'custom_id?': type('string')
        .and(/^[\x20-\x7E]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The custom id for the subscription. Can be invoice id.'),
      'plan_overridden?': type('boolean').describe(
        'Indicates whether the subscription has overridden any plan attributes.',
      ),
      'plan?': type({
        'product_id?': type('string')
          .and(/^PROD-[A-Z0-9]*$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('The ID for the product.'),
        'name?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The plan name.'),
        'description?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The detailed description of the plan.'),
        'billing_cycles?': BillingCycleListSchema,
        'payment_preferences?': PaymentPreferencesSchema,
        'taxes?': TaxesSchema,
        'quantity_supported?': type('boolean').describe(
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
        ),
      }).describe('The plan details.'),
      'links?': LinkDescriptionListSchema,
    }),
  ),
)
  .and(type({}).describe('The subscription details.'))
  .configure({ ref: 'subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionActivateRequestSchema = type({
  'reason?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The reason for activation of a subscription. Required to reactivate the subscription.',
    ),
})
  .describe('The activate subscription request details.')
  .configure({ ref: 'subscription_activate_request' })

export type SubscriptionActivateRequest = typeof SubscriptionActivateRequestSchema.infer

export const SubscriptionCancelRequestSchema = type({
  reason: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The reason for the cancellation of a subscription.'),
})
  .describe('The cancel subscription request details.')
  .configure({ ref: 'subscription_cancel_request' })

export type SubscriptionCancelRequest = typeof SubscriptionCancelRequestSchema.infer

export const SubscriptionCaptureRequestSchema = type({
  note: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The reason or note for the subscription charge.'),
  capture_type: type("'OUTSTANDING_BALANCE'").describe('The type of capture.'),
  amount: MoneySchema.describe(
    'The amount of the outstanding balance. This value cannot be greater than the current outstanding balance amount.',
  ),
})
  .describe('The charge amount from the subscriber.')
  .configure({ ref: 'subscription_capture_request' })

export type SubscriptionCaptureRequest = typeof SubscriptionCaptureRequestSchema.infer

export const SubscriptionRequestPostSchema = type({
  plan_id: type('string')
    .and(/^P-[A-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('The ID of the plan.'),
  'start_time?': DateTimeSchema.describe(
    'The date and time when the subscription started, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'quantity?': type('string')
    .and(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The quantity of the product in the subscription.'),
  'shipping_amount?': MoneySchema.describe('The shipping charges.'),
  'subscriber?': SubscriberRequestSchema,
  'auto_renewal?': type('boolean').describe(
    'DEPRECATED. Indicates whether the subscription auto-renews after the billing cycles complete.',
  ),
  'application_context?': ApplicationContextSchema,
  'custom_id?': type('string')
    .and(/^[\x20-\x7E]+/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The custom id for the subscription. Can be invoice id.'),
  'plan?': PlanOverrideSchema.describe(
    'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
  ),
  'merchant_inventory?': MerchantInventorySchema.describe(
    "Merchant's inventory identifier details for the WPS hosted button.",
  ),
})
  .describe('The create subscription request details.')
  .configure({ ref: 'subscription_request_post' })

export type SubscriptionRequestPost = typeof SubscriptionRequestPostSchema.infer

export const SubscriptionReviseRequestSchema = type({
  'plan_id?': type('string')
    .and(/^P-[A-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('The unique PayPal-generated ID for the plan.'),
  'quantity?': type('string')
    .and(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The quantity of the product or service in the subscription.'),
  'shipping_amount?': MoneySchema.describe('The shipping charges.'),
  'shipping_address?': ShippingDetailSchema.describe('The shipping address of the subscriber.'),
  'application_context?': type({
    'brand_name?': type('string')
      .and(/^.*$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
      .describe(
        'The label that overrides the business name in the PayPal account on the PayPal site.',
      ),
    'locale?': LanguageSchema.describe(
      'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
    ),
    'shipping_preference?': type(
      "'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'",
    ).describe('The location from which the shipping address is derived.'),
    'payment_method?': type({ 'payee_preferred?': PayeePaymentMethodPreferenceSchema }).describe(
      'The customer and merchant payment preferences.',
    ),
    return_url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
      .describe(
        'The URL where the customer is redirected after the customer approves the payment.',
      ),
    cancel_url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
      .describe('The URL where the customer is redirected after the customer cancels the payment.'),
  }).describe(
    'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
  ),
  'plan?': PlanOverrideSchema.describe(
    'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
  ),
})
  .describe(
    "The request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  )
  .configure({ ref: 'subscription_revise_request' })

export type SubscriptionReviseRequest = typeof SubscriptionReviseRequestSchema.infer

export const SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema = type(
  LinkDescriptionSchema,
)
  .array()
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  )
  .configure({ ref: 'subscription_revise_response_definitions-link_description_list' })

export type SubscriptionReviseResponseDefinitionsLinkDescriptionList =
  typeof SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema.infer

export const SubscriptionReviseResponseSchema = type({
  'plan_id?': type('string')
    .and(/^P-[A-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe('The unique PayPal-generated ID for the plan.'),
  'quantity?': type('string')
    .and(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The quantity of the product or service in the subscription.'),
  'shipping_amount?': MoneySchema.describe('The shipping charges.'),
  'shipping_address?': ShippingDetailSchema.describe('The shipping address of the subscriber.'),
  'plan?': PlanOverrideSchema.describe(
    'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
  ),
  'plan_overridden?': type('boolean').describe(
    'Indicates whether the subscription has overridden any plan attributes.',
  ),
  'links?': SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema,
})
  .describe(
    "The response to a request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  )
  .configure({ ref: 'subscription_revise_response' })

export type SubscriptionReviseResponse = typeof SubscriptionReviseResponseSchema.infer

export const SubscriptionSuspendRequestSchema = type({
  reason: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The reason for suspension of the Subscription.'),
})
  .describe('The suspend subscription request details.')
  .configure({ ref: 'subscription_suspend_request' })

export type SubscriptionSuspendRequest = typeof SubscriptionSuspendRequestSchema.infer

export const SubscriptionsActivate400Schema = type({
  'details?': type(
    type({
      'issue?': "'INVALID_STRING_MAX_LENGTH'",
      'description?': "'The value of a field is too long.'",
    }),
  ).array(),
}).configure({ ref: 'subscriptions.activate-400' })

export type SubscriptionsActivate400 = typeof SubscriptionsActivate400Schema.infer

export const SubscriptionsActivate422Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type({
              'issue?': "'USER_ACCOUNT_CLOSED'",
              'description?': "'User account locked or closed.'",
            }),
          ).or(
            type({
              'issue?': "'SUBSCRIPTION_STATUS_INVALID'",
              'description?':
                "'Invalid subscription status for activate action; subscription status should be suspended.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'SUBSCRIPTION_CANNOT_BE_ACTIVATED'",
            'description?':
              "'Subscription cannot be activated after payment failure threshold has reached.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'SUBSCRIPTION_CANNOT_BE_ACTIVATED'",
          'description?': "'This subscription should be activated by the system.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'SUBSCRIPTION_CANNOT_BE_ACTIVATED'",
        'description?': "'This subscription should be activated by the merchant.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.activate-422' })

export type SubscriptionsActivate422 = typeof SubscriptionsActivate422Schema.infer

export const SubscriptionsCancel400Schema = type({
  'details?': type(
    type({
      'issue?': "'INVALID_STRING_MAX_LENGTH'",
      'description?': "'The value of a field is too long.'",
    }),
  ).array(),
}).configure({ ref: 'subscriptions.cancel-400' })

export type SubscriptionsCancel400 = typeof SubscriptionsCancel400Schema.infer

export const SubscriptionsCancel422Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'USER_ACCOUNT_CLOSED'",
        'description?': "'User account locked or closed.'",
      }),
    ).or(
      type({
        'issue?': "'SUBSCRIPTION_STATUS_INVALID'",
        'description?':
          "'Invalid subscription status for cancel action; subscription status should be active or suspended.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.cancel-422' })

export type SubscriptionsCancel422 = typeof SubscriptionsCancel422Schema.infer

export const SubscriptionsCapture400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type({
            'issue?': "'MISSING_REQUEST_BODY'",
            'description?': "'Request body is missing.'",
          }),
        ).or(
          type({
            'issue?': "'INVALID_PARAMETER_VALUE'",
            'description?': "'The value of a field is invalid.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_STRING_MAX_LENGTH'",
          'description?': "'The value of a field is too long.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'MISSING_REQUIRED_PARAMETER'",
        'description?': "'A required field is missing.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.capture-400' })

export type SubscriptionsCapture400 = typeof SubscriptionsCapture400Schema.infer

export const SubscriptionsCapture422Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    'issue?': "'USER_ACCOUNT_CLOSED'",
                    'description?': "'User account locked or closed.'",
                  }),
                ).or(
                  type({
                    'issue?': "'SUBSCRIBER_ACCOUNT_LOCKED'",
                    'description?': "'Subscriber Account Locked.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'SUBSCRIBER_ACCOUNT_CLOSED'",
                  'description?': "'Subscriber Account Closed.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'SUBSCRIBER_ACCOUNT_RESTRICTED'",
                'description?': "'Subscriber Account Restricted.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'SUBSCRIPTION_STATUS_INVALID'",
              'description?':
                "'Invalid subscription status for capture action; subscription status should be active or suspended or expired.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'ZERO_OUTSTANDING_BALANCE'",
            'description?': "'Current outstanding balance should be greater than zero.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'CURRENCY_MISMATCH'",
          'description?': type.enumerated(
            "The currency code is different from the subscription's currency code.",
          ),
        }),
      ),
    ).or(
      type({
        'issue?': "'AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE'",
        'description?':
          "'The capture amount can not be greater than the current outstanding balance.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.capture-422' })

export type SubscriptionsCapture422 = typeof SubscriptionsCapture422Schema.infer

export const SubscriptionsCreate400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type({
                      'issue?': "'INVALID_PARAMETER_SYNTAX'",
                      'description?':
                        "'The value of a field does not conform to the expected format.'",
                    }),
                  ).or(
                    type({
                      'issue?': "'INVALID_STRING_MAX_LENGTH'",
                      'description?': "'The value of a field is too long.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'INVALID_PARAMETER_VALUE'",
                    'description?': "'The value of a field is invalid.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'INVALID_INTEGER_MIN_VALUE'",
                  'description?': "'The integer value of a field is too small.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_INTEGER_MAX_VALUE'",
                'description?': "'The integer value of a field is too large.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_PARAMETER_VALUE'",
              'description?': "'Start time must be a valid future date and time.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'MISSING_REQUEST_BODY'",
            'description?': "'Request body is missing.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'MISSING_REQUIRED_PARAMETER'",
          'description?': "'A required field is missing.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_STRING_MAX_LENGTH'",
        'description?': "'The value of a field is too long.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.create-400' })

export type SubscriptionsCreate400 = typeof SubscriptionsCreate400Schema.infer

export const SubscriptionsCreate422Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type({
                                'issue?': "'USER_ACCOUNT_CLOSED'",
                                'description?': "'User account locked or closed.'",
                              }),
                            ).or(
                              type({
                                'issue?': "'PLAN_STATUS_INVALID'",
                                'description?':
                                  "'Invalid plan status for subscription creation; plan status should be active.'",
                              }),
                            ),
                          ).or(
                            type({
                              'issue?': "'SUBSCRIPTION_CANNOT_HAVE_QUANTITY'",
                              'description?': type.enumerated(
                                "Subscription can't have quantity as the plan does not support quantity.",
                              ),
                            }),
                          ),
                        ).or(
                          type({
                            'issue?': "'CARD_SUBSCRIPTIONS_NOT_ENABLED'",
                            'description?':
                              "'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.'",
                          }),
                        ),
                      ).or(
                        type({
                          'issue?': "'3DS_CARDS_NOT_SUPPORTED'",
                          'description?': "'Cards that require 3DS authentication not supported.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'INVALID_BILLING_CYCLE_SEQUENCE'",
                        'description?': "'The provided billing cycle sequence is not available.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_PRICING_SCHEME'",
                      'description?':
                        "'The override plan pricing scheme should be of the same type as that of the original plan.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'INVALID_PRICING_TIER_AMOUNT'",
                    'description?': "'Free tiers are not supported.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'MISSING_PRICING_SCHEME_TIERS'",
                  'description?': "'Tier(s) are missing for some quantities.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'OVERLAPPING_PRICING_SCHEME_TIERS'",
                'description?': "'The specified quantity overlaps with multiple pricing tiers.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_PRICING_MODEL'",
              'description?':
                "'The specified pricing model is not supported for trial billing cycle.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'FIXED_PRICE_NOT_SUPPORTED'",
            'description?': "'Fixed price is not supported for tiered pricing schemes.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_PRICING_TIER_QUANTITY'",
          'description?': "'Tier starting quantity must be less than ending quantity.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'CURRENCY_MISMATCH'",
        'description?': type.enumerated(
          "The currency code is different from the plan's currency code.",
        ),
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.create-422' })

export type SubscriptionsCreate422 = typeof SubscriptionsCreate422Schema.infer

export const SubscriptionsPatch400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'issue?': "'UNSUPPORTED_PATCH_OPERATION'",
                          'description?':
                            "'The specified patch operation not supported for this field.'",
                        }),
                      ).or(
                        type({
                          'issue?': "'INVALID_PATCH_PATH'",
                          'description?': "'The specified field cannot be patched.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'INVALID_PATCH_PATH'",
                        'description?': "'Multiple operations on the same field are not allowed.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_PARAMETER_SYNTAX'",
                      'description?':
                        "'The value of a field does not conform to the expected format.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'INVALID_PARAMETER_VALUE'",
                    'description?': "'The value of a field is invalid.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'INVALID_STRING_MAX_LENGTH'",
                  'description?': "'The value of a field is too long.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_STRING_MIN_LENGTH'",
                'description?': "'The value of a field is too short.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_INTEGER_MIN_VALUE'",
              'description?': "'The integer value of a field is too small.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_INTEGER_MAX_VALUE'",
            'description?': "'The integer value of a field is too large.'",
          }),
        ),
      ).or(
        type({ 'issue?': "'MISSING_REQUEST_BODY'", 'description?': "'Request body is missing.'" }),
      ),
    ).or(
      type({
        'issue?': "'MISSING_REQUIRED_PARAMETER'",
        'description?': "'A required field is missing.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.patch-400' })

export type SubscriptionsPatch400 = typeof SubscriptionsPatch400Schema.infer

export const SubscriptionsPatch422Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type({
                                  'issue?': "'USER_ACCOUNT_CLOSED'",
                                  'description?': "'User account locked or closed.'",
                                }),
                              ).or(
                                type({
                                  'issue?': "'SUBSCRIPTION_STATUS_INVALID'",
                                  'description?':
                                    "'Invalid subscription status for patch action; subscription status should be either active or suspended.'",
                                }),
                              ),
                            ).or(
                              type({
                                'issue?': "'CARD_SUBSCRIPTIONS_NOT_ENABLED'",
                                'description?':
                                  "'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.'",
                              }),
                            ),
                          ).or(
                            type({
                              'issue?': "'3DS_CARDS_NOT_SUPPORTED'",
                              'description?':
                                "'Cards that require 3DS authentication not supported.'",
                            }),
                          ),
                        ).or(
                          type({
                            'issue?': "'BILLING_CYCLE_EXECUTION_COMPLETED'",
                            'description?':
                              "'Update cannot be performed on a billing cycle that has completed execution.'",
                          }),
                        ),
                      ).or(
                        type({
                          'issue?': "'AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE'",
                          'description?':
                            "'The new outstanding balance cannot be greater than the current outstanding balance.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'INVALID_BILLING_TOTAL_CYCLES'",
                        'description?':
                          "'The total cycles cannot be less than the number of billing cycles completed.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_PRICING_TIER_AMOUNT'",
                      'description?': "'Free tiers are not supported.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'MISSING_PRICING_SCHEME_TIERS'",
                    'description?': "'Tier(s) are missing for some quantities.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'OVERLAPPING_PRICING_SCHEME_TIERS'",
                  'description?': "'The specified quantity overlaps with multiple pricing tiers.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_PRICING_MODEL'",
                'description?':
                  "'The specified pricing model is not supported for trial billing cycle.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'FIXED_PRICE_NOT_SUPPORTED'",
              'description?': "'Fixed price is not supported for tiered pricing schemes.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_PRICING_TIER_QUANTITY'",
            'description?': "'Tier starting quantity must be less than ending quantity.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_START_TIME'",
          'description?':
            "'The start time cannot be updated for a subscription that has been activated.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'CURRENCY_MISMATCH'",
        'description?': type.enumerated(
          "The currency code is different from the subscription's currency code.",
        ),
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.patch-422' })

export type SubscriptionsPatch422 = typeof SubscriptionsPatch422Schema.infer

export const SubscriptionsRevise400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                'issue?': "'INVALID_PARAMETER_SYNTAX'",
                'description?': "'The value of a field does not conform to the expected format.'",
              }),
            ).or(
              type({
                'issue?': "'INVALID_PARAMETER_VALUE'",
                'description?': "'The value of a field is invalid.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_INTEGER_MIN_VALUE'",
              'description?': "'The integer value of a field is too small.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_INTEGER_MAX_VALUE'",
            'description?': "'The integer value of a field is too large.'",
          }),
        ),
      ).or(
        type({ 'issue?': "'MISSING_REQUEST_BODY'", 'description?': "'Request body is missing.'" }),
      ),
    ).or(
      type({
        'issue?': "'MISSING_REQUIRED_PARAMETER'",
        'description?': "'A required field is missing.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.revise-400' })

export type SubscriptionsRevise400 = typeof SubscriptionsRevise400Schema.infer

export const SubscriptionsRevise404Schema = type({
  'details?': type(
    type({
      'issue?': "'INVALID_RESOURCE_ID'",
      'description?': "'Requested resource ID was not found.'",
    }),
  ).array(),
}).configure({ ref: 'subscriptions.revise-404' })

export type SubscriptionsRevise404 = typeof SubscriptionsRevise404Schema.infer

export const SubscriptionsRevise422Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'issue?': "'USER_ACCOUNT_CLOSED'",
                          'description?': "'User account locked or closed.'",
                        }),
                      ).or(
                        type({
                          'issue?': "'PLAN_PRODUCT_NOT_COMPATIBLE'",
                          'description?':
                            "'The old and the new plans should be for the same product.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'INVALID_BILLING_CYCLE_SEQUENCE'",
                        'description?': "'The provided billing cycle sequence is not available.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_PRICING_SCHEME'",
                      'description?':
                        "'The override plan pricing scheme should be of the same type as that of the original plan.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'INVALID_PRICING_TIER_AMOUNT'",
                    'description?': "'Free tiers are not supported.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'MISSING_PRICING_SCHEME_TIERS'",
                  'description?': "'Tier(s) are missing for some quantities.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'OVERLAPPING_PRICING_SCHEME_TIERS'",
                'description?': "'The specified quantity overlaps with multiple pricing tiers.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_PRICING_MODEL'",
              'description?':
                "'The specified pricing model is not supported for trial billing cycle.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'FIXED_PRICE_NOT_SUPPORTED'",
            'description?': "'Fixed price is not supported for tiered pricing schemes.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_PRICING_TIER_QUANTITY'",
          'description?': "'Tier starting quantity must be less than ending quantity.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'CURRENCY_MISMATCH'",
        'description?': type.enumerated(
          "The currency code is different from the plan's currency code.",
        ),
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.revise-422' })

export type SubscriptionsRevise422 = typeof SubscriptionsRevise422Schema.infer

export const SubscriptionsSuspend400Schema = type({
  'details?': type(
    type({
      'issue?': "'INVALID_STRING_MAX_LENGTH'",
      'description?': "'The value of a field is too long.'",
    }),
  ).array(),
}).configure({ ref: 'subscriptions.suspend-400' })

export type SubscriptionsSuspend400 = typeof SubscriptionsSuspend400Schema.infer

export const SubscriptionsSuspend422Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'USER_ACCOUNT_CLOSED'",
        'description?': "'User account locked or closed.'",
      }),
    ).or(
      type({
        'issue?': "'SUBSCRIPTION_STATUS_INVALID'",
        'description?':
          "'Invalid subscription status for suspend action; subscription status should be active.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.suspend-422' })

export type SubscriptionsSuspend422 = typeof SubscriptionsSuspend422Schema.infer

export const SubscriptionsTransactions400Schema = type({
  'details?': type(
    type(
      type(
        type({
          'issue?': "'INVALID_PARAMETER_SYNTAX'",
          'description?': "'The value of a field does not conform to the expected format.'",
        }),
      ).or(
        type({
          'issue?': "'INVALID_PARAMETER_VALUE'",
          'description?': "'The value of a field is invalid.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'MISSING_REQUIRED_PARAMETER'",
        'description?': "'A required field is missing.'",
      }),
    ),
  ).array(),
}).configure({ ref: 'subscriptions.transactions-400' })

export type SubscriptionsTransactions400 = typeof SubscriptionsTransactions400Schema.infer

export const TransactionSchema = type({
  'status?': type(
    "'COMPLETED' | 'DECLINED' | 'PARTIALLY_REFUNDED' | 'PENDING' | 'REFUNDED' | 'FAILED'",
  ).describe('The status of the captured payment.'),
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The PayPal-generated transaction ID.'),
  amount_with_breakdown: AmountWithBreakdownSchema,
  'payer_name?': NameSchema.describe('The name of the customer.'),
  'payer_email?': EmailAddressSchema.describe('The email ID of the customer.'),
  time: DateTimeSchema.describe(
    'The date and time when the transaction was processed, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
})
  .describe('The transaction details.')
  .configure({ ref: 'transaction' })

export type Transaction = typeof TransactionSchema.infer

export const TransactionListSchema = type(type(TransactionSchema).array())
  .and(type('0 <= unknown[] <= 32767'))
  .describe('An array of transactions.')
  .configure({ ref: 'transaction_list' })

export type TransactionList = typeof TransactionListSchema.infer

export const TransactionsListSchema = type({
  'transactions?': TransactionListSchema,
  'total_items?': type('number.integer >= 0 & number.integer <= 500000000').describe(
    'The total number of items.',
  ),
  'total_pages?': type('number.integer >= 0 & number.integer <= 100000000').describe(
    'The total number of pages.',
  ),
  'links?': LinkDescriptionListSchema,
})
  .describe('The list transactions for a subscription request details.')
  .configure({ ref: 'transactions_list' })

export type TransactionsList = typeof TransactionsListSchema.infer

export const UpdatePricingSchemeRequestSchema = type({
  billing_cycle_sequence: type('number.integer >= 1 & number.integer <= 99').describe(
    'The billing cycle sequence.',
  ),
  pricing_scheme: PricingSchemeSchema,
})
  .describe('The update pricing scheme request details.')
  .configure({ ref: 'update_pricing_scheme_request' })

export type UpdatePricingSchemeRequest = typeof UpdatePricingSchemeRequestSchema.infer

export const UpdatePricingSchemeRequestListSchema = type(
  type(UpdatePricingSchemeRequestSchema).array(),
)
  .and(type('1 <= unknown[] <= 99'))
  .describe('An array of pricing schemes.')
  .configure({ ref: 'update_pricing_scheme_request_list' })

export type UpdatePricingSchemeRequestList = typeof UpdatePricingSchemeRequestListSchema.infer

export const UpdatePricingSchemesListRequestSchema = type({
  pricing_schemes: UpdatePricingSchemeRequestListSchema,
})
  .describe('The update pricing scheme request details.')
  .configure({ ref: 'update_pricing_schemes_list_request' })

export type UpdatePricingSchemesListRequest = typeof UpdatePricingSchemesListRequestSchema.infer

export const PreferParamsSchema = resolver(type('string'))
export const PaypalRequestIdParamsSchema = resolver(type('string'))
export const ProductIdParamsSchema = resolver(
  type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
)
export const PageSizeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 20'),
)
export const PageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100000'),
)
export const TotalRequiredParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IdParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(
  type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
)
export const StartTimeParamsSchema = resolver(
  type('string')
    .and(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    )
    .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
)
export const EndTimeParamsSchema = resolver(
  type('string')
    .and(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    )
    .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
