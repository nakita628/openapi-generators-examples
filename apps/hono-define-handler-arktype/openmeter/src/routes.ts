import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const MetadataSchema = type({ '[string]': 'string' }).describe(
  'Set of key-value pairs.\nMetadata can be used to store additional information about a resource.',
)

export type Metadata = typeof MetadataSchema.infer

export const AnnotationsSchema = type({ '[string]': 'unknown' }).describe(
  'Set of key-value pairs managed by the system. Cannot be modified by user.',
)

export type Annotations = typeof AnnotationsSchema.infer

export const AddonInstanceTypeSchema = type("'single' | 'multiple'").describe(
  'The instanceType of the add-on.\nSingle instance add-ons can be added to subscription only once while add-ons with multiple type can be added more then once.',
)

export type AddonInstanceType = typeof AddonInstanceTypeSchema.infer

export const CurrencyCodeSchema = type('string')
  .and(/^[A-Z]{3}$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'Three-letter [ISO4217](https://www.iso.org/iso-4217-currency-codes.html) currency code.\nCustom three-letter currency codes are also supported for convenience.',
  )

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const AddonStatusSchema = type("'draft' | 'active' | 'archived'").describe(
  'The status of the add-on defined by the effectiveFrom and effectiveTo properties.',
)

export type AddonStatus = typeof AddonStatusSchema.infer

export const RateCardMeteredEntitlementSchema = type({
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  type: "'metered'",
  'isSoftLimit?': type('boolean').describe(
    'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  ),
  'issueAfterReset?': type('number >= 0').describe(
    'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
  ),
  'issueAfterResetPriority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'Defines the grant priority for the default grant.',
  ),
  'preserveOverageAtReset?': type('boolean').describe(
    'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  ),
  'usagePeriod?': type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The interval of the metered entitlement.\nDefaults to the billing cadence of the rate card.',
  ),
}).describe('The entitlement template with a metered entitlement.')

export type RateCardMeteredEntitlement = typeof RateCardMeteredEntitlementSchema.infer

export const RateCardStaticEntitlementSchema = type({
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  type: "'static'",
  config: type('string').describe(
    'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
  ),
}).describe('Entitlement template of a static entitlement.')

export type RateCardStaticEntitlement = typeof RateCardStaticEntitlementSchema.infer

export const RateCardBooleanEntitlementSchema = type({
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  type: "'boolean'",
}).describe('Entitlement template of a boolean entitlement.')

export type RateCardBooleanEntitlement = typeof RateCardBooleanEntitlementSchema.infer

export const RateCardEntitlementSchema = type(
  type(type(RateCardMeteredEntitlementSchema).and({ type: "'metered'" })).or(
    type(RateCardStaticEntitlementSchema).and({ type: "'static'" }),
  ),
)
  .or(type(RateCardBooleanEntitlementSchema).and({ type: "'boolean'" }))
  .describe(
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  )

export type RateCardEntitlement = typeof RateCardEntitlementSchema.infer

export const TaxBehaviorSchema = type("'inclusive' | 'exclusive'").describe(
  'Tax behavior.\n\nThis enum is used to specify whether tax is included in the price or excluded from the price.',
)

export type TaxBehavior = typeof TaxBehaviorSchema.infer

export const StripeTaxConfigSchema = type({
  code: type('string')
    .and(/^txcd_\d{8}$/)
    .describe('Product tax code.\n\nSee: https://docs.stripe.com/tax/tax-codes'),
}).describe('The tax config for Stripe.')

export type StripeTaxConfig = typeof StripeTaxConfigSchema.infer

export const CustomInvoicingTaxConfigSchema = type({
  code: type('string').describe(
    'Tax code.\n\nThe tax code should be interpreted by the custom invoicing provider.',
  ),
}).describe('Custom invoicing tax config.')

export type CustomInvoicingTaxConfig = typeof CustomInvoicingTaxConfigSchema.infer

export const TaxConfigSchema = type({
  'behavior?': TaxBehaviorSchema.describe(
    "Tax behavior.\n\nIf not specified the billing profile is used to determine the tax behavior.\nIf not specified in the billing profile, the provider's default behavior is used.",
  ),
  'stripe?': StripeTaxConfigSchema.describe('Stripe tax config.'),
  'customInvoicing?': CustomInvoicingTaxConfigSchema.describe('Custom invoicing tax config.'),
  'taxCodeId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'Tax code reference.\n\nWhen both `taxCodeId` and `stripe.code` are provided, `taxCodeId` takes precedence:\nthe referenced tax code entity is used and `stripe.code` is ignored.',
    ),
}).describe('Set of provider specific tax configs.')

export type TaxConfig = typeof TaxConfigSchema.infer

export const NumericSchema = type('string')
  .and(/^\-?[0-9]+(\.[0-9]+)?$/)
  .describe('Numeric represents an arbitrary precision number.')

export type Numeric = typeof NumericSchema.infer

export const PricePaymentTermSchema = type("'in_advance' | 'in_arrears'").describe(
  'The payment term of a flat price.\nOne of: in_advance or in_arrears.',
)

export type PricePaymentTerm = typeof PricePaymentTermSchema.infer

export const FlatPriceWithPaymentTermSchema = type({
  type: type("'flat'").describe('The type of the price.'),
  amount: NumericSchema.describe('The amount of the flat price.'),
  'paymentTerm?': PricePaymentTermSchema.describe(
    'The payment term of the flat price.\nDefaults to in advance.',
  ),
}).describe('Flat price with payment term.')

export type FlatPriceWithPaymentTerm = typeof FlatPriceWithPaymentTermSchema.infer

export const PercentageSchema = type('number').describe(
  'Numeric representation of a percentage\n\n50% is represented as 50',
)

export type Percentage = typeof PercentageSchema.infer

export const DiscountPercentageSchema = type({
  percentage: PercentageSchema.describe('The percentage of the discount.'),
}).describe('Percentage discount.')

export type DiscountPercentage = typeof DiscountPercentageSchema.infer

export const DiscountUsageSchema = type({
  quantity: NumericSchema.describe('The quantity of the usage discount.\n\nMust be positive.'),
}).describe(
  'Usage discount.\n\nUsage discount means that the first N items are free. From billing perspective\nthis means that any usage on a specific feature is considered 0 until this discount\nis exhausted.',
)

export type DiscountUsage = typeof DiscountUsageSchema.infer

export const DiscountsSchema = type({
  'percentage?': DiscountPercentageSchema.describe('The percentage discount.'),
  'usage?': DiscountUsageSchema.describe('The usage discount.'),
}).describe('Discount by type on a price')

export type Discounts = typeof DiscountsSchema.infer

export const RateCardFlatFeeSchema = type({
  type: type("'flat_fee'").describe('The type of the RateCard.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A semi-unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the customer is entitled to use.'),
  'entitlementTemplate?': RateCardEntitlementSchema.describe(
    'The entitlement of the rate card.\nOnly available when featureKey is set.',
  ),
  'taxConfig?': TaxConfigSchema.describe(
    'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
  ),
  billingCadence: type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  )
    .or('null')
    .describe('The billing cadence of the rate card.\nWhen null it means it is a one time fee.'),
  price: type(FlatPriceWithPaymentTermSchema)
    .or('null')
    .describe('The price of the rate card.\nWhen null, the feature or service is free.'),
  'discounts?': DiscountsSchema.describe(
    'The discount of the rate card. For flat fee rate cards only percentage discounts are supported.\nOnly available when price is set.',
  ),
}).describe('A flat fee rate card defines a one-time purchase or a recurring fee.')

export type RateCardFlatFee = typeof RateCardFlatFeeSchema.infer

export const UnitPriceWithCommitmentsSchema = type({
  type: type("'unit'").describe('The type of the price.'),
  amount: NumericSchema.describe('The amount of the unit price.'),
  'minimumAmount?': NumericSchema.describe(
    'The customer is committed to spend at least the amount.',
  ),
  'maximumAmount?': NumericSchema.describe('The customer is limited to spend at most the amount.'),
}).describe('Unit price with spend commitments.')

export type UnitPriceWithCommitments = typeof UnitPriceWithCommitmentsSchema.infer

export const TieredPriceModeSchema = type("'volume' | 'graduated'").describe(
  'The mode of the tiered price.',
)

export type TieredPriceMode = typeof TieredPriceModeSchema.infer

export const FlatPriceSchema = type({
  type: type("'flat'").describe('The type of the price.'),
  amount: NumericSchema.describe('The amount of the flat price.'),
}).describe('Flat price.')

export type FlatPrice = typeof FlatPriceSchema.infer

export const UnitPriceSchema = type({
  type: type("'unit'").describe('The type of the price.'),
  amount: NumericSchema.describe('The amount of the unit price.'),
}).describe('Unit price.')

export type UnitPrice = typeof UnitPriceSchema.infer

export const PriceTierSchema = type({
  'upToAmount?': NumericSchema.describe(
    'Up to and including to this quantity will be contained in the tier.\nIf null, the tier is open-ended.',
  ),
  flatPrice: type(FlatPriceSchema).or('null').describe('The flat price component of the tier.'),
  unitPrice: type(UnitPriceSchema).or('null').describe('The unit price component of the tier.'),
}).describe('A price tier.\nAt least one price component is required in each tier.')

export type PriceTier = typeof PriceTierSchema.infer

export const TieredPriceWithCommitmentsSchema = type({
  type: type("'tiered'").describe('The type of the price.\n\nOne of: flat, unit, or tiered.'),
  mode: TieredPriceModeSchema.describe(
    'Defines if the tiering mode is volume-based or graduated:\n- In `volume`-based tiering, the maximum quantity within a period determines the per unit price.\n- In `graduated` tiering, pricing can change as the quantity grows.',
  ),
  tiers: type(type(PriceTierSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'The tiers of the tiered price.\nAt least one price component is required in each tier.',
    ),
  'minimumAmount?': NumericSchema.describe(
    'The customer is committed to spend at least the amount.',
  ),
  'maximumAmount?': NumericSchema.describe('The customer is limited to spend at most the amount.'),
}).describe('Tiered price with spend commitments.')

export type TieredPriceWithCommitments = typeof TieredPriceWithCommitmentsSchema.infer

export const DynamicPriceWithCommitmentsSchema = type({
  type: type("'dynamic'").describe('The type of the price.'),
  'multiplier?': NumericSchema.describe(
    'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
  ),
  'minimumAmount?': NumericSchema.describe(
    'The customer is committed to spend at least the amount.',
  ),
  'maximumAmount?': NumericSchema.describe('The customer is limited to spend at most the amount.'),
}).describe('Dynamic price with spend commitments.')

export type DynamicPriceWithCommitments = typeof DynamicPriceWithCommitmentsSchema.infer

export const PackagePriceWithCommitmentsSchema = type({
  type: type("'package'").describe('The type of the price.'),
  amount: NumericSchema.describe('The price of one package.'),
  quantityPerPackage: NumericSchema.describe('The quantity per package.'),
  'minimumAmount?': NumericSchema.describe(
    'The customer is committed to spend at least the amount.',
  ),
  'maximumAmount?': NumericSchema.describe('The customer is limited to spend at most the amount.'),
}).describe('Package price with spend commitments.')

export type PackagePriceWithCommitments = typeof PackagePriceWithCommitmentsSchema.infer

export const RateCardUsageBasedPriceSchema = type(
  type(
    type(
      type(type(FlatPriceWithPaymentTermSchema).and({ type: "'flat'" })).or(
        type(UnitPriceWithCommitmentsSchema).and({ type: "'unit'" }),
      ),
    ).or(type(TieredPriceWithCommitmentsSchema).and({ type: "'tiered'" })),
  ).or(type(DynamicPriceWithCommitmentsSchema).and({ type: "'dynamic'" })),
)
  .or(type(PackagePriceWithCommitmentsSchema).and({ type: "'package'" }))
  .describe('The price of the usage based rate card.')

export type RateCardUsageBasedPrice = typeof RateCardUsageBasedPriceSchema.infer

export const RateCardUsageBasedSchema = type({
  type: type("'usage_based'").describe('The type of the RateCard.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A semi-unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the customer is entitled to use.'),
  'entitlementTemplate?': RateCardEntitlementSchema.describe(
    'The entitlement of the rate card.\nOnly available when featureKey is set.',
  ),
  'taxConfig?': TaxConfigSchema.describe(
    'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
  ),
  billingCadence: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe('The billing cadence of the rate card.'),
  price: type(RateCardUsageBasedPriceSchema)
    .or('null')
    .describe('The price of the rate card.\nWhen null, the feature or service is free.'),
  'discounts?': DiscountsSchema.describe(
    'The discounts of the rate card.\n\nFlat fee rate cards only support percentage discounts.',
  ),
}).describe('A usage-based rate card defines a price based on usage.')

export type RateCardUsageBased = typeof RateCardUsageBasedSchema.infer

export const RateCardSchema = type(type(RateCardFlatFeeSchema).and({ type: "'flat_fee'" }))
  .or(type(RateCardUsageBasedSchema).and({ type: "'usage_based'" }))
  .describe('A rate card defines the pricing and entitlement of a feature or service.')

export type RateCard = typeof RateCardSchema.infer

export const ValidationErrorSchema = type({
  field: type('string').describe('The path to the field.'),
  code: type('string').describe('The machine readable description of the error.'),
  message: type('string').describe('The human readable description of the error.'),
  'attributes?': AnnotationsSchema.describe('Additional attributes.'),
}).describe('Validation errors providing detailed description of the issue.')

export type ValidationError = typeof ValidationErrorSchema.infer

export const AddonSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A semi-unique identifier for the resource.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  version: type('number.integer >= 1').describe(
    'Version of the add-on. Incremented when the add-on is updated.',
  ),
  instanceType: AddonInstanceTypeSchema.describe(
    'The instanceType of the add-ons. Can be "single" or "multiple".',
  ),
  currency: CurrencyCodeSchema.describe('The currency code of the add-on.'),
  'effectiveFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the add-on becomes effective. When not specified, the add-on is a draft.',
  ),
  'effectiveTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the add-on is no longer effective. When not specified, the add-on is effective indefinitely.',
  ),
  status: AddonStatusSchema.describe(
    'The status of the add-on.\nComputed based on the effective start and end dates:\n- draft = no effectiveFrom\n- active = effectiveFrom <= now < effectiveTo\n- archived  = effectiveTo <= now',
  ),
  rateCards: type(RateCardSchema).array().describe('The rate cards of the add-on.'),
  validationErrors: type(type(ValidationErrorSchema).array())
    .or('null')
    .describe('List of validation errors.'),
}).describe(
  'Add-on allows extending subscriptions with compatible plans with additional ratecards.',
)

export type Addon = typeof AddonSchema.infer

export const AddonCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A semi-unique identifier for the resource.'),
  instanceType: AddonInstanceTypeSchema.describe(
    'The instanceType of the add-ons. Can be "single" or "multiple".',
  ),
  currency: CurrencyCodeSchema.describe('The currency code of the add-on.'),
  rateCards: type(RateCardSchema).array().describe('The rate cards of the add-on.'),
}).describe('Resource create operation model.')

export type AddonCreate = typeof AddonCreateSchema.infer

export const AddonOrderBySchema = type(
  "'id' | 'key' | 'version' | 'created_at' | 'updated_at'",
).describe('Order by options for add-ons.')

export type AddonOrderBy = typeof AddonOrderBySchema.infer

export const AddonPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(AddonSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type AddonPaginatedResponse = typeof AddonPaginatedResponseSchema.infer

export const AddonReplaceUpdateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  instanceType: AddonInstanceTypeSchema.describe(
    'The instanceType of the add-ons. Can be "single" or "multiple".',
  ),
  rateCards: type(RateCardSchema).array().describe('The rate cards of the add-on.'),
}).describe('Resource update operation model.')

export type AddonReplaceUpdate = typeof AddonReplaceUpdateSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    '[ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 country code.\nCustom two-letter country codes are also supported for convenience.',
  )

export type CountryCode = typeof CountryCodeSchema.infer

export const AddressSchema = type({
  'country?': CountryCodeSchema.describe(
    'Country code in [ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 format.',
  ),
  'postalCode?': type('string').describe('Postal code.'),
  'state?': type('string').describe('State or province.'),
  'city?': type('string').describe('City.'),
  'line1?': type('string').describe('First line of the address.'),
  'line2?': type('string').describe('Second line of the address.'),
  'phoneNumber?': type('string').describe('Phone number.'),
}).describe('Address')

export type Address = typeof AddressSchema.infer

export const AlignmentSchema = type({
  'billablesMustAlign?': type('boolean').describe(
    "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
  ),
}).describe('Alignment configuration for a plan or subscription.')

export type Alignment = typeof AlignmentSchema.infer

export const AppTypeSchema = type("'stripe' | 'sandbox' | 'custom_invoicing'").describe(
  'Type of the app.',
)

export type AppType = typeof AppTypeSchema.infer

export const AppCapabilityTypeSchema = type(
  "'reportUsage' | 'reportEvents' | 'calculateTax' | 'invoiceCustomers' | 'collectPayments'",
).describe('App capability type.')

export type AppCapabilityType = typeof AppCapabilityTypeSchema.infer

export const AppCapabilitySchema = type({
  type: AppCapabilityTypeSchema.describe('The capability type.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Key'),
  name: type('string').describe('The capability name.'),
  description: type('string').describe('The capability description.'),
}).describe(
  "App capability.\n\nCapabilities only exist in config so they don't extend the Resource model.",
)

export type AppCapability = typeof AppCapabilitySchema.infer

export const InstallMethodSchema = type(
  "'with_oauth2' | 'with_api_key' | 'no_credentials_required'",
).describe('Install method of the application.')

export type InstallMethod = typeof InstallMethodSchema.infer

export const MarketplaceListingSchema = type({
  type: AppTypeSchema.describe("The app's type"),
  name: type('string').describe("The app's name."),
  description: type('string').describe("The app's description."),
  capabilities: type(AppCapabilitySchema).array().describe("The app's capabilities."),
  installMethods: type(InstallMethodSchema)
    .array()
    .describe('Install methods.\n\nList of methods to install the app.'),
}).describe(
  "A marketplace listing.\nRepresent an available app in the app marketplace that can be installed to the organization.\n\nMarketplace apps only exist in config so they don't extend the Resource model.",
)

export type MarketplaceListing = typeof MarketplaceListingSchema.infer

export const AppStatusSchema = type("'ready' | 'unauthorized'").describe('App installed status.')

export type AppStatus = typeof AppStatusSchema.infer

export const StripeAppSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  listing: MarketplaceListingSchema.describe(
    'The marketplace listing that this installed app is based on.',
  ),
  status: AppStatusSchema.describe('Status of the app connection.'),
  type: type("'stripe'").describe("The app's type is Stripe."),
  stripeAccountId: type('string').describe('The Stripe account ID.'),
  livemode: type('boolean').describe('Livemode, true if the app is in production mode.'),
  maskedAPIKey: type('string').describe(
    'The masked API key.\nOnly shows the first 8 and last 3 characters.',
  ),
}).describe('A installed Stripe app object.')

export type StripeApp = typeof StripeAppSchema.infer

export const SandboxAppSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  listing: MarketplaceListingSchema.describe(
    'The marketplace listing that this installed app is based on.',
  ),
  status: AppStatusSchema.describe('Status of the app connection.'),
  type: type("'sandbox'").describe("The app's type is Sandbox."),
}).describe(
  'Sandbox app can be used for testing OpenMeter features.\n\nThe app is not creating anything in external systems, thus it is safe to use for\nverifying OpenMeter features.',
)

export type SandboxApp = typeof SandboxAppSchema.infer

export const CustomInvoicingAppSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  listing: MarketplaceListingSchema.describe(
    'The marketplace listing that this installed app is based on.',
  ),
  status: AppStatusSchema.describe('Status of the app connection.'),
  type: type("'custom_invoicing'").describe("The app's type is CustomInvoicing."),
  enableDraftSyncHook: type('boolean').describe(
    'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
  ),
  enableIssuingSyncHook: type('boolean').describe(
    'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
  ),
}).describe(
  'Custom Invoicing app can be used for interface with any invoicing or payment system.\n\nThis app provides ways to manipulate invoices and payments, however the integration\nmust rely on Notifications API to get notified about invoice changes.',
)

export type CustomInvoicingApp = typeof CustomInvoicingAppSchema.infer

export const AppSchema = type(
  type(type(StripeAppSchema).and({ type: "'stripe'" })).or(
    type(SandboxAppSchema).and({ type: "'sandbox'" }),
  ),
)
  .or(type(CustomInvoicingAppSchema).and({ type: "'custom_invoicing'" }))
  .describe('App.\nOne of: stripe')

export type App = typeof AppSchema.infer

export const AppBaseSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  listing: MarketplaceListingSchema.describe(
    'The marketplace listing that this installed app is based on.',
  ),
  status: AppStatusSchema.describe('Status of the app connection.'),
}).describe(
  'Abstract base model for installed apps.\n\nRepresent an app installed to the organization.\nThis is an actual instance, with its own configuration and credentials.',
)

export type AppBase = typeof AppBaseSchema.infer

export const AppPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(AppSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type AppPaginatedResponse = typeof AppPaginatedResponseSchema.infer

export const StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  listing: MarketplaceListingSchema.describe(
    'The marketplace listing that this installed app is based on.',
  ),
  status: AppStatusSchema.describe('Status of the app connection.'),
  type: type("'stripe'").describe("The app's type is Stripe."),
  stripeAccountId: type('string').describe('The Stripe account ID.'),
  livemode: type('boolean').describe('Livemode, true if the app is in production mode.'),
  maskedAPIKey: type('string').describe(
    'The masked API key.\nOnly shows the first 8 and last 3 characters.',
  ),
  'secretAPIKey?': type('string').describe('The Stripe API key.'),
}).describe('A installed Stripe app object.')

export type StripeAppReadOrCreateOrUpdateOrDeleteOrQuery =
  typeof StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema.infer

export const AppReadOrCreateOrUpdateOrDeleteOrQuerySchema = type(
  type(type(StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema).and({ type: "'stripe'" })).or(
    type(SandboxAppSchema).and({ type: "'sandbox'" }),
  ),
)
  .or(type(CustomInvoicingAppSchema).and({ type: "'custom_invoicing'" }))
  .describe('App.\nOne of: stripe')

export type AppReadOrCreateOrUpdateOrDeleteOrQuery =
  typeof AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.infer

export const AppReferenceSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The ID of the app.'),
}).describe(
  'App reference\n\nCan be used as a short reference to an app if the full app object is not needed.',
)

export type AppReference = typeof AppReferenceSchema.infer

export const StripeAppReplaceUpdateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  type: type("'stripe'").describe("The app's type is Stripe."),
  'secretAPIKey?': type('string').describe('The Stripe API key.'),
}).describe('Resource update operation model.')

export type StripeAppReplaceUpdate = typeof StripeAppReplaceUpdateSchema.infer

export const SandboxAppReplaceUpdateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  type: type("'sandbox'").describe("The app's type is Sandbox."),
}).describe('Resource update operation model.')

export type SandboxAppReplaceUpdate = typeof SandboxAppReplaceUpdateSchema.infer

export const CustomInvoicingAppReplaceUpdateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  type: type("'custom_invoicing'").describe("The app's type is CustomInvoicing."),
  enableDraftSyncHook: type('boolean').describe(
    'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
  ),
  enableIssuingSyncHook: type('boolean').describe(
    'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
  ),
}).describe('Resource update operation model.')

export type CustomInvoicingAppReplaceUpdate = typeof CustomInvoicingAppReplaceUpdateSchema.infer

export const AppReplaceUpdateSchema = type(
  type(type(StripeAppReplaceUpdateSchema).and({ type: "'stripe'" })).or(
    type(SandboxAppReplaceUpdateSchema).and({ type: "'sandbox'" }),
  ),
)
  .or(type(CustomInvoicingAppReplaceUpdateSchema).and({ type: "'custom_invoicing'" }))
  .describe('App ReplaceUpdate Model')

export type AppReplaceUpdate = typeof AppReplaceUpdateSchema.infer

export const UnexpectedProblemResponseSchema = type({
  type: type('string.url').describe('Type contains a URI that identifies the problem type.'),
  title: type('string').describe('A a short, human-readable summary of the problem type.'),
  'status?': type('number.integer >= 400 & number.integer <= 599').describe(
    'The HTTP status code generated by the origin server for this occurrence of the problem.',
  ),
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  instance: type('string.url').describe(
    'A URI reference that identifies the specific occurrence of the problem.',
  ),
  'extensions?': type({ '[string]': 'unknown' }).describe(
    'Additional properties specific to the problem type may be present.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['type', 'title', 'status', 'detail', 'instance', 'extensions'].includes(key) ||
        type('unknown').allows(value),
    ),
  )
  .describe(
    'A Problem Details object (RFC 7807).\nAdditional properties specific to the problem type may be present.',
  )

export type UnexpectedProblemResponse = typeof UnexpectedProblemResponseSchema.infer

export const BadRequestProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
)

export type BadRequestProblemResponse = typeof BadRequestProblemResponseSchema.infer

export const PeriodSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Period start time.'),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Period end time.'),
}).describe('A period with a start and end time.')

export type Period = typeof PeriodSchema.infer

export const BalanceHistoryWindowSchema = type({
  period: PeriodSchema,
  usage: type('number').describe('The total usage of the feature in the period.'),
  balanceAtStart: type('number').describe('The entitlement balance at the start of the period.'),
}).describe('The balance history window.')

export type BalanceHistoryWindow = typeof BalanceHistoryWindowSchema.infer

export const BillingCollectionAlignmentSchema = type("'subscription' | 'anchored'").describe(
  'BillingCollectionAlignment specifies when the pending line items should be collected into\nan invoice.',
)

export type BillingCollectionAlignment = typeof BillingCollectionAlignmentSchema.infer

export const BillingTaxIdentificationCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .describe(
    'TaxIdentificationCode is a normalized tax code shown on the original identity document.',
  )

export type BillingTaxIdentificationCode = typeof BillingTaxIdentificationCodeSchema.infer

export const BillingPartyTaxIdentitySchema = type({
  'code?': BillingTaxIdentificationCodeSchema.describe(
    'Normalized tax code shown on the original identity document.',
  ),
}).describe(
  'Identity stores the details required to identify an entity for tax purposes in a specific country.',
)

export type BillingPartyTaxIdentity = typeof BillingPartyTaxIdentitySchema.infer

export const BillingPartySchema = type({
  'id?': type('string').describe('Unique identifier for the party (if available)'),
  'key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('An optional unique key of the party (if available)'),
  'name?': type('string').describe('Legal name or representation of the organization.'),
  'taxId?': BillingPartyTaxIdentitySchema.describe(
    "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
  ),
  'addresses?': type(type(AddressSchema).array())
    .and(type('unknown[] <= 1'))
    .describe('Regular post addresses for where information should be sent if needed.'),
}).describe('Party represents a person or business entity.')

export type BillingParty = typeof BillingPartySchema.infer

export const BillingWorkflowCollectionAlignmentSubscriptionSchema = type({
  type: type("'subscription'").describe('The type of alignment.'),
}).describe(
  'BillingWorkflowCollectionAlignmentSubscription specifies the alignment for collecting the pending line items\ninto an invoice.',
)

export type BillingWorkflowCollectionAlignmentSubscription =
  typeof BillingWorkflowCollectionAlignmentSubscriptionSchema.infer

export const RecurringPeriodIntervalEnumSchema = type("'DAY' | 'WEEK' | 'MONTH' | 'YEAR'").describe(
  'The unit of time for the interval.\nOne of: `day`, `week`, `month`, or `year`.',
)

export type RecurringPeriodIntervalEnum = typeof RecurringPeriodIntervalEnumSchema.infer

export const RecurringPeriodIntervalSchema = type(
  type('string').and(
    /^P(?:\d+(?:\.\d+)?Y)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?W)?(?:\d+(?:\.\d+)?D)?(?:T(?:\d+(?:\.\d+)?H)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?S)?)?$/,
  ),
)
  .or(RecurringPeriodIntervalEnumSchema)
  .describe('Period duration for the recurrence')

export type RecurringPeriodInterval = typeof RecurringPeriodIntervalSchema.infer

export const RecurringPeriodV2Schema = type({
  interval: RecurringPeriodIntervalSchema.describe(
    'The unit of time for the interval. Heuristically maps ISO duraitons to enum values or returns the ISO duration.',
  ),
  anchor: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A date-time anchor to base the recurring period on.'),
}).describe('Recurring period with an interval and an anchor.')

export type RecurringPeriodV2 = typeof RecurringPeriodV2Schema.infer

export const BillingWorkflowCollectionAlignmentAnchoredSchema = type({
  type: type("'anchored'").describe('The type of alignment.'),
  recurringPeriod: RecurringPeriodV2Schema.describe('The recurring period for the alignment.'),
}).describe(
  'BillingWorkflowCollectionAlignmentAnchored specifies the alignment for collecting the pending line items\ninto an invoice.',
)

export type BillingWorkflowCollectionAlignmentAnchored =
  typeof BillingWorkflowCollectionAlignmentAnchoredSchema.infer

export const BillingWorkflowCollectionAlignmentSchema = type(
  type(BillingWorkflowCollectionAlignmentSubscriptionSchema).and({ type: "'subscription'" }),
)
  .or(type(BillingWorkflowCollectionAlignmentAnchoredSchema).and({ type: "'anchored'" }))
  .describe(
    'The alignment for collecting the pending line items into an invoice.\n\nDefaults to subscription, which means that we are to create a new invoice every time the\na subscription period starts (for in advance items) or ends (for in arrears items).',
  )

export type BillingWorkflowCollectionAlignment =
  typeof BillingWorkflowCollectionAlignmentSchema.infer

export const BillingWorkflowCollectionSettingsSchema = type({
  'alignment?': BillingWorkflowCollectionAlignmentSchema.describe(
    'The alignment for collecting the pending line items into an invoice.',
  ),
  'interval?': type('string').describe(
    'This grace period can be used to delay the collection of the pending line items specified in\nalignment.\n\nThis is useful, in case of multiple subscriptions having slightly different billing periods.',
  ),
}).describe('Workflow collection specifies how to collect the pending line items for an invoice')

export type BillingWorkflowCollectionSettings = typeof BillingWorkflowCollectionSettingsSchema.infer

export const BillingWorkflowInvoicingSubscriptionEndProrationModeSchema = type(
  "'bill_full_period' | 'bill_actual_period'",
).describe('Billing workflow subscription end proration mode.')

export type BillingWorkflowInvoicingSubscriptionEndProrationMode =
  typeof BillingWorkflowInvoicingSubscriptionEndProrationModeSchema.infer

export const BillingWorkflowInvoicingSettingsSchema = type({
  'autoAdvance?': type('boolean').describe(
    'Whether to automatically issue the invoice after the draftPeriod has passed.',
  ),
  'draftPeriod?': type('string').describe(
    'The period for the invoice to be kept in draft status for manual reviews.',
  ),
  'dueAfter?': type('string').describe(
    "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
  ),
  'progressiveBilling?': type('boolean').describe(
    'Should progressive billing be allowed for this workflow?',
  ),
  'subscriptionEndProrationMode?':
    BillingWorkflowInvoicingSubscriptionEndProrationModeSchema.describe(
      'Controls how subscription-ending shortened service periods are billed.',
    ),
  'defaultTaxConfig?': TaxConfigSchema.describe(
    "Default tax configuration to apply to the invoices.\n\nSetting a tax code (`stripe.code` / `taxCodeId`) on a profile's default tax config is\ndeprecated and can no longer be added or changed: the organization default tax code is\nused instead. Existing tax-code values may still be removed, and `behavior` remains\nfully supported.",
  ),
}).describe(
  'BillingWorkflowInvoicingSettings represents the invoice settings for a billing workflow',
)

export type BillingWorkflowInvoicingSettings = typeof BillingWorkflowInvoicingSettingsSchema.infer

export const CollectionMethodSchema = type("'charge_automatically' | 'send_invoice'").describe(
  'CollectionMethod specifies how the invoice should be collected (automatic vs manual)',
)

export type CollectionMethod = typeof CollectionMethodSchema.infer

export const BillingWorkflowPaymentSettingsSchema = type({
  'collectionMethod?': CollectionMethodSchema.describe('The payment method for the invoice.'),
}).describe('BillingWorkflowPaymentSettings represents the payment settings for a billing workflow')

export type BillingWorkflowPaymentSettings = typeof BillingWorkflowPaymentSettingsSchema.infer

export const BillingWorkflowTaxSettingsSchema = type({
  'enabled?': type('boolean').describe(
    'Enable automatic tax calculation when tax is supported by the app.\nFor example, with Stripe Invoicing when enabled, tax is calculated via Stripe Tax.',
  ),
  'enforced?': type('boolean').describe(
    'Enforce tax calculation when tax is supported by the app.\nWhen enabled, OpenMeter will not allow to create an invoice without tax calculation.\nEnforcement is different per apps, for example, Stripe app requires customer\nto have a tax location when starting a paid subscription.',
  ),
}).describe('BillingWorkflowTaxSettings represents the tax settings for a billing workflow')

export type BillingWorkflowTaxSettings = typeof BillingWorkflowTaxSettingsSchema.infer

export const BillingWorkflowSchema = type({
  'collection?': BillingWorkflowCollectionSettingsSchema.describe(
    'The collection settings for this workflow',
  ),
  'invoicing?': BillingWorkflowInvoicingSettingsSchema.describe(
    'The invoicing settings for this workflow',
  ),
  'payment?': BillingWorkflowPaymentSettingsSchema.describe(
    'The payment settings for this workflow',
  ),
  'tax?': BillingWorkflowTaxSettingsSchema.describe('The tax settings for this workflow'),
}).describe('BillingWorkflow represents the settings for a billing workflow.')

export type BillingWorkflow = typeof BillingWorkflowSchema.infer

export const BillingProfileAppsSchema = type({
  tax: AppSchema.describe('The tax app used for this workflow'),
  invoicing: AppSchema.describe('The invoicing app used for this workflow'),
  payment: AppSchema.describe('The payment app used for this workflow'),
}).describe('BillingProfileApps represents the applications used by a billing profile')

export type BillingProfileApps = typeof BillingProfileAppsSchema.infer

export const BillingProfileAppReferencesSchema = type({
  tax: AppReferenceSchema.describe('The tax app used for this workflow'),
  invoicing: AppReferenceSchema.describe('The invoicing app used for this workflow'),
  payment: AppReferenceSchema.describe('The payment app used for this workflow'),
}).describe(
  'BillingProfileAppReferences represents the references (id, type) to the apps used by a billing profile',
)

export type BillingProfileAppReferences = typeof BillingProfileAppReferencesSchema.infer

export const BillingProfileAppsOrReferenceSchema = type(BillingProfileAppsSchema)
  .or(BillingProfileAppReferencesSchema)
  .describe(
    'ProfileAppsOrReference represents the union of ProfileApps and ProfileAppReferences\nfor a billing profile.',
  )

export type BillingProfileAppsOrReference = typeof BillingProfileAppsOrReferenceSchema.infer

export const BillingCustomerProfileSchema = type({
  supplier: BillingPartySchema.describe(
    'The name and contact information for the supplier this billing profile represents',
  ),
  workflow: BillingWorkflowSchema.describe('The billing workflow settings for this profile'),
  apps: BillingProfileAppsOrReferenceSchema.describe(
    'The applications used by this billing profile.\n\nExpand settings govern if this includes the whole app object or just the ID references.',
  ),
}).describe(
  'Customer specific merged profile.\n\nThis profile is calculated from the customer override and the billing profile it references or the default.\n\nThus this does not have any kind of resource fields, only the calculated values.',
)

export type BillingCustomerProfile = typeof BillingCustomerProfileSchema.infer

export const BillingDiscountMetadataSchema = type({
  'correlationId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
    ),
}).describe('Billing specific fields for product catalog discounts.')

export type BillingDiscountMetadata = typeof BillingDiscountMetadataSchema.infer

export const BillingDiscountPercentageSchema = type({
  percentage: PercentageSchema.describe('The percentage of the discount.'),
  'correlationId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
    ),
}).describe('A percentage discount.')

export type BillingDiscountPercentage = typeof BillingDiscountPercentageSchema.infer

export const DiscountReasonMaximumSpendSchema = type({ type: "'maximum_spend'" }).describe(
  'The reason for the discount is a maximum spend.',
)

export type DiscountReasonMaximumSpend = typeof DiscountReasonMaximumSpendSchema.infer

export const DiscountReasonRatecardPercentageSchema = type({
  type: "'ratecard_percentage'",
  percentage: PercentageSchema.describe('The percentage of the discount.'),
  'correlationId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
    ),
}).describe('The reason for the discount is a ratecard percentage.')

export type DiscountReasonRatecardPercentage = typeof DiscountReasonRatecardPercentageSchema.infer

export const DiscountReasonRatecardUsageSchema = type({
  type: "'ratecard_usage'",
  quantity: NumericSchema.describe('The quantity of the usage discount.\n\nMust be positive.'),
  'correlationId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
    ),
}).describe('The reason for the discount is a ratecard usage.')

export type DiscountReasonRatecardUsage = typeof DiscountReasonRatecardUsageSchema.infer

export const BillingDiscountReasonSchema = type(
  type(type(DiscountReasonMaximumSpendSchema).and({ type: "'maximum_spend'" })).or(
    type(DiscountReasonRatecardPercentageSchema).and({ type: "'ratecard_percentage'" }),
  ),
)
  .or(type(DiscountReasonRatecardUsageSchema).and({ type: "'ratecard_usage'" }))
  .describe('The reason for the discount.')

export type BillingDiscountReason = typeof BillingDiscountReasonSchema.infer

export const BillingDiscountUsageSchema = type({
  quantity: NumericSchema.describe('The quantity of the usage discount.\n\nMust be positive.'),
  'correlationId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
    ),
}).describe('A usage discount.')

export type BillingDiscountUsage = typeof BillingDiscountUsageSchema.infer

export const BillingDiscountsSchema = type({
  'percentage?': BillingDiscountPercentageSchema.describe('The percentage discount.'),
  'usage?': BillingDiscountUsageSchema.describe('The usage discount.'),
}).describe('A discount by type.')

export type BillingDiscounts = typeof BillingDiscountsSchema.infer

export const CustomerUsageAttributionSchema = type({
  subjectKeys: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('SubjectKey is a key that is used to identify a subject.'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe(
      'The subjects that are attributed to the customer.\nCan be empty when no subjects are associated with the customer.',
    ),
}).describe(
  'Mapping to attribute metered usage to the customer.\nOne customer can have zero or more subjects,\nbut one subject can only belong to one customer.',
)

export type CustomerUsageAttribution = typeof CustomerUsageAttributionSchema.infer

export const BillingInvoiceCustomerExtendedDetailsSchema = type({
  'id?': type('string').describe('Unique identifier for the party (if available)'),
  'key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('An optional unique key of the party (if available)'),
  'name?': type('string').describe('Legal name or representation of the organization.'),
  'taxId?': BillingPartyTaxIdentitySchema.describe(
    "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
  ),
  'addresses?': type(type(AddressSchema).array())
    .and(type('unknown[] <= 1'))
    .describe('Regular post addresses for where information should be sent if needed.'),
  usageAttribution: CustomerUsageAttributionSchema.describe(
    'Mapping to attribute metered usage to the customer',
  ),
}).describe(
  'BillingInvoiceCustomerExtendedDetails is a collection of fields that are used to extend the billing party details for invoices.\n\nThese fields contain the OpenMeter specific details for the customer, that are not strictly required for the invoice itself.',
)

export type BillingInvoiceCustomerExtendedDetails =
  typeof BillingInvoiceCustomerExtendedDetailsSchema.infer

export const BillingPartyReplaceUpdateSchema = type({
  'key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('An optional unique key of the party (if available)'),
  'name?': type('string').describe('Legal name or representation of the organization.'),
  'taxId?': BillingPartyTaxIdentitySchema.describe(
    "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
  ),
  'addresses?': type(type(AddressSchema).array())
    .and(type('unknown[] <= 1'))
    .describe('Regular post addresses for where information should be sent if needed.'),
}).describe('Resource update operation model.')

export type BillingPartyReplaceUpdate = typeof BillingPartyReplaceUpdateSchema.infer

export const BillingProfileSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  supplier: BillingPartySchema.describe(
    'The name and contact information for the supplier this billing profile represents',
  ),
  workflow: BillingWorkflowSchema.describe('The billing workflow settings for this profile'),
  apps: BillingProfileAppsOrReferenceSchema.describe(
    'The applications used by this billing profile.\n\nExpand settings govern if this includes the whole app object or just the ID references.',
  ),
  default: type('boolean').describe('Is this the default profile?'),
}).describe('BillingProfile represents a billing profile')

export type BillingProfile = typeof BillingProfileSchema.infer

export const BillingProfileAppsCreateSchema = type({
  tax: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The tax app used for this workflow'),
  invoicing: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The invoicing app used for this workflow'),
  payment: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The payment app used for this workflow'),
}).describe("BillingProfileAppsCreate represents the input for creating a billing profile's apps")

export type BillingProfileAppsCreate = typeof BillingProfileAppsCreateSchema.infer

export const BillingWorkflowCreateSchema = type({
  'collection?': BillingWorkflowCollectionSettingsSchema.describe(
    'The collection settings for this workflow',
  ),
  'invoicing?': BillingWorkflowInvoicingSettingsSchema.describe(
    'The invoicing settings for this workflow',
  ),
  'payment?': BillingWorkflowPaymentSettingsSchema.describe(
    'The payment settings for this workflow',
  ),
  'tax?': BillingWorkflowTaxSettingsSchema.describe('The tax settings for this workflow'),
}).describe('Resource create operation model.')

export type BillingWorkflowCreate = typeof BillingWorkflowCreateSchema.infer

export const BillingProfileCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  supplier: BillingPartySchema.describe(
    'The name and contact information for the supplier this billing profile represents',
  ),
  default: type('boolean').describe('Is this the default profile?'),
  workflow: BillingWorkflowCreateSchema.describe('The billing workflow settings for this profile.'),
  apps: BillingProfileAppsCreateSchema.describe('The apps used by this billing profile.'),
}).describe('BillingProfileCreate represents the input for creating a billing profile')

export type BillingProfileCreate = typeof BillingProfileCreateSchema.infer

export const BillingProfileCustomerOverrideSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'billingProfileId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'The billing profile this override is associated with.\n\nIf empty the default profile is looked up dynamically.',
    ),
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The customer id this override is associated with.'),
}).describe('Customer override values.')

export type BillingProfileCustomerOverride = typeof BillingProfileCustomerOverrideSchema.infer

export const BillingProfileCustomerOverrideCreateSchema = type({
  'billingProfileId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
    ),
}).describe('Payload for creating a new or updating an existing customer override.')

export type BillingProfileCustomerOverrideCreate =
  typeof BillingProfileCustomerOverrideCreateSchema.infer

export const BillingProfileCustomerOverrideExpandSchema = type("'apps' | 'customer'").describe(
  'CustomerOverrideExpand specifies the parts of the profile to expand.',
)

export type BillingProfileCustomerOverrideExpand =
  typeof BillingProfileCustomerOverrideExpandSchema.infer

export const BillingProfileCustomerOverrideOrderBySchema = type(
  "'customerId' | 'customerName' | 'customerKey' | 'customerPrimaryEmail' | 'customerCreatedAt'",
).describe('Order by options for customers.')

export type BillingProfileCustomerOverrideOrderBy =
  typeof BillingProfileCustomerOverrideOrderBySchema.infer

export const SubscriptionStatusSchema = type(
  "'active' | 'inactive' | 'canceled' | 'scheduled'",
).describe('Subscription status.')

export type SubscriptionStatus = typeof SubscriptionStatusSchema.infer

export const PlanReferenceSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The plan ID.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The plan key.'),
  version: type('number.integer').describe('The plan version.'),
}).describe('References an exact plan.')

export type PlanReference = typeof PlanReferenceSchema.infer

export const SubscriptionCostBasisModeSchema = type("'dynamic' | 'pinned'").describe(
  'Controls how custom-currency cost bases are selected for the subscription.',
)

export type SubscriptionCostBasisMode = typeof SubscriptionCostBasisModeSchema.infer

export const SubscriptionCostBasisPinSchema = type({
  customCurrencyId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The managed custom currency ID.'),
  invoiceCurrency: CurrencyCodeSchema.describe(
    'The fiat currency in which the subscription is invoiced.',
  ),
  costBasisId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The pinned cost basis resource ID.'),
}).describe('A cost basis pinned to a custom-currency pair for the subscription.')

export type SubscriptionCostBasisPin = typeof SubscriptionCostBasisPinSchema.infer

export const ProRatingModeSchema = type("'prorate_prices'").describe(
  'Pro-rating mode options for handling billing period changes.',
)

export type ProRatingMode = typeof ProRatingModeSchema.infer

export const ProRatingConfigSchema = type({
  enabled: type('boolean').describe('Whether pro-rating is enabled for this plan.'),
  mode: ProRatingModeSchema.describe('How to handle pro-rating for billing period changes.'),
}).describe('Configuration for pro-rating behavior.')

export type ProRatingConfig = typeof ProRatingConfigSchema.infer

export const BillingSettlementModeSchema = type("'credit_then_invoice' | 'credit_only'").describe(
  'The settlement mode of a plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced. This is the default and most common settlement mode.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.',
)

export type BillingSettlementMode = typeof BillingSettlementModeSchema.infer

export const SubscriptionSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  'alignment?': AlignmentSchema.describe('Alignment configuration for the plan.'),
  status: SubscriptionStatusSchema.describe('The status of the subscription.'),
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The customer ID of the subscription.'),
  'plan?': PlanReferenceSchema.describe('The plan of the subscription.'),
  currency: CurrencyCodeSchema.describe('The fiat currency in which the subscription is invoiced.'),
  costBasisMode: SubscriptionCostBasisModeSchema.describe(
    'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
  ),
  costBasisPins: type(SubscriptionCostBasisPinSchema)
    .array()
    .describe('Cost bases pinned to custom-currency pairs for this subscription.'),
  billingCadence: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
  ),
  'proRatingConfig?': ProRatingConfigSchema.describe(
    'The pro-rating configuration for the subscriptions.',
  ),
  billingAnchor: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The normalizedbilling anchor of the subscription.'),
  'billingStartsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
  ),
  settlementMode: BillingSettlementModeSchema.describe(
    'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  ),
}).describe('Subscription is an exact subscription instance.')

export type Subscription = typeof SubscriptionSchema.infer

export const CustomerSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
    ),
  'usageAttribution?': CustomerUsageAttributionSchema.describe(
    'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
  ),
  'primaryEmail?': type('string').describe('The primary email address of the customer.'),
  'currency?': CurrencyCodeSchema.describe(
    'Currency of the customer.\nUsed for billing, tax and invoicing.',
  ),
  'billingAddress?': AddressSchema.describe(
    'The billing address of the customer.\nUsed for tax and invoicing.',
  ),
  'currentSubscriptionId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The ID of the Subscription if the customer has one.'),
  'subscriptions?': type(SubscriptionSchema)
    .array()
    .describe('The subscriptions of the customer.\nOnly with the `subscriptions` expand option.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
}).describe('A customer object.')

export type Customer = typeof CustomerSchema.infer

export const BillingProfileCustomerOverrideWithDetailsSchema = type({
  'customerOverride?': BillingProfileCustomerOverrideSchema.describe(
    'The customer override values.\n\nIf empty the merged values are calculated based on the default profile.',
  ),
  baseBillingProfileId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'The billing profile the customerProfile is associated with at the time of query.\n\ncustomerOverride contains the explicit mapping set in the customer override object. If that is\nempty, then the baseBillingProfileId is the default profile.',
    ),
  'customerProfile?': BillingCustomerProfileSchema.describe(
    'Merged billing profile with the customer specific overrides.',
  ),
  'customer?': CustomerSchema.describe('The customer this override belongs to.'),
}).describe('Customer specific workflow overrides.')

export type BillingProfileCustomerOverrideWithDetails =
  typeof BillingProfileCustomerOverrideWithDetailsSchema.infer

export const BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(BillingProfileCustomerOverrideWithDetailsSchema)
    .array()
    .describe('The items in the current page.'),
}).describe('Paginated response')

export type BillingProfileCustomerOverrideWithDetailsPaginatedResponse =
  typeof BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema.infer

export const BillingProfileCustomerWorkflowOverrideSchema = type({
  'collection?': BillingWorkflowCollectionSettingsSchema.describe(
    'The collection settings for this workflow',
  ),
  'invoicing?': BillingWorkflowInvoicingSettingsSchema.describe(
    'The invoicing settings for this workflow',
  ),
  'payment?': BillingWorkflowPaymentSettingsSchema.describe(
    'The payment settings for this workflow',
  ),
  'tax?': BillingWorkflowTaxSettingsSchema.describe('The tax settings for this workflow'),
  taxApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.describe(
    'The tax app used for this workflow',
  ),
  invoicingApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.describe(
    'The invoicing app used for this workflow',
  ),
  paymentApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.describe(
    'The payment app used for this workflow',
  ),
}).describe('Customer specific workflow overrides.')

export type BillingProfileCustomerWorkflowOverride =
  typeof BillingProfileCustomerWorkflowOverrideSchema.infer

export const BillingProfileExpandSchema = type("'apps'").describe(
  'BillingProfileExpand details what profile fields to expand',
)

export type BillingProfileExpand = typeof BillingProfileExpandSchema.infer

export const BillingProfileOrderBySchema = type(
  "'createdAt' | 'updatedAt' | 'default' | 'name'",
).describe('BillingProfileOrderBy specifies the ordering options for profiles')

export type BillingProfileOrderBy = typeof BillingProfileOrderBySchema.infer

export const BillingProfilePaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(BillingProfileSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type BillingProfilePaginatedResponse = typeof BillingProfilePaginatedResponseSchema.infer

export const BillingProfileReplaceUpdateWithWorkflowSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  supplier: BillingPartySchema.describe(
    'The name and contact information for the supplier this billing profile represents',
  ),
  default: type('boolean').describe('Is this the default profile?'),
  workflow: BillingWorkflowSchema.describe('The billing workflow settings for this profile.'),
}).describe(
  'BillingProfileReplaceUpdate represents the input for updating a billing profile\n\nThe apps field cannot be updated directly, if an app change is desired a new\nprofile should be created.',
)

export type BillingProfileReplaceUpdateWithWorkflow =
  typeof BillingProfileReplaceUpdateWithWorkflowSchema.infer

export const BillingWorkflowAppReferenceTypeSchema = type("'app_id' | 'app_type'").describe(
  'App reference type specifies the type of reference inside an app reference',
)

export type BillingWorkflowAppReferenceType = typeof BillingWorkflowAppReferenceTypeSchema.infer

export const BillingWorkflowLineResolutionSchema = type("'day' | 'period'").describe(
  'BillingWorkflowLineResolution specifies how the line items should be resolved in the invoice',
)

export type BillingWorkflowLineResolution = typeof BillingWorkflowLineResolutionSchema.infer

export const CheckoutSessionCustomTextAfterSubmitParamsSchema = type({
  'afterSubmit?': type({
    'message?': type('string').narrow(
      (data, ctx) => [...data].length <= 1200 || ctx.mustBe('at most 1200 characters'),
    ),
  }).describe('Custom text that should be displayed after the payment confirmation button.'),
  'shippingAddress?': type({
    'message?': type('string').narrow(
      (data, ctx) => [...data].length <= 1200 || ctx.mustBe('at most 1200 characters'),
    ),
  }).describe('Custom text that should be displayed alongside shipping address collection.'),
  'submit?': type({
    'message?': type('string').narrow(
      (data, ctx) => [...data].length <= 1200 || ctx.mustBe('at most 1200 characters'),
    ),
  }).describe('Custom text that should be displayed alongside the payment confirmation button.'),
  'termsOfServiceAcceptance?': type({
    'message?': type('string').narrow(
      (data, ctx) => [...data].length <= 1200 || ctx.mustBe('at most 1200 characters'),
    ),
  }).describe(
    'Custom text that should be displayed in place of the default terms of service agreement text.',
  ),
}).describe('Stripe CheckoutSession.custom_text')

export type CheckoutSessionCustomTextAfterSubmitParams =
  typeof CheckoutSessionCustomTextAfterSubmitParamsSchema.infer

export const CheckoutSessionUIModeSchema = type("'embedded' | 'hosted'").describe(
  'Stripe CheckoutSession.ui_mode',
)

export type CheckoutSessionUIMode = typeof CheckoutSessionUIModeSchema.infer

export const ClientAppStartResponseSchema = type({
  url: type('string').describe('The URL to start the OAuth2 authorization code grant flow.'),
}).describe('Response from the client app (OpenMeter backend) to start the OAuth2 flow.')

export type ClientAppStartResponse = typeof ClientAppStartResponseSchema.infer

export const ConflictProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The request could not be completed due to a conflict with the current state of the target resource.',
)

export type ConflictProblemResponse = typeof ConflictProblemResponseSchema.infer

export const CreateCheckoutSessionTaxIdCollectionRequiredSchema = type(
  "'if_supported' | 'never'",
).describe('Create Stripe checkout session tax ID collection required.')

export type CreateCheckoutSessionTaxIdCollectionRequired =
  typeof CreateCheckoutSessionTaxIdCollectionRequiredSchema.infer

export const CreateCheckoutSessionTaxIdCollectionSchema = type({
  enabled: type('boolean').describe('Enable tax ID collection during checkout. Defaults to false.'),
  'required?': CreateCheckoutSessionTaxIdCollectionRequiredSchema.describe(
    'Describes whether a tax ID is required during checkout. Defaults to never.',
  ),
}).describe('Create Stripe checkout session tax ID collection.')

export type CreateCheckoutSessionTaxIdCollection =
  typeof CreateCheckoutSessionTaxIdCollectionSchema.infer

export const CreateStripeCheckoutSessionBillingAddressCollectionSchema = type(
  "'auto' | 'required'",
).describe('Specify whether Checkout should collect the customer’s billing address.')

export type CreateStripeCheckoutSessionBillingAddressCollection =
  typeof CreateStripeCheckoutSessionBillingAddressCollectionSchema.infer

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema =
  type("'auto' | 'hidden'").describe(
    'Create Stripe checkout session consent collection agreement position.',
  )

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPosition =
  typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema.infer

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema = type({
  'position?':
    CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema,
}).describe('Create Stripe checkout session payment method reuse agreement.')

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreement =
  typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema.infer

export const CreateStripeCheckoutSessionConsentCollectionPromotionsSchema = type(
  "'auto' | 'none'",
).describe('Create Stripe checkout session consent collection promotions.')

export type CreateStripeCheckoutSessionConsentCollectionPromotions =
  typeof CreateStripeCheckoutSessionConsentCollectionPromotionsSchema.infer

export const CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema = type(
  "'none' | 'required'",
).describe('Create Stripe checkout session consent collection terms of service.')

export type CreateStripeCheckoutSessionConsentCollectionTermsOfService =
  typeof CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema.infer

export const CreateStripeCheckoutSessionConsentCollectionSchema = type({
  'paymentMethodReuseAgreement?':
    CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema.describe(
      'Determines the position and visibility of the payment method reuse agreement in the UI.\nWhen set to auto, Stripe’s defaults will be used. When set to hidden, the payment method reuse agreement text will always be hidden in the UI.',
    ),
  'promotions?': CreateStripeCheckoutSessionConsentCollectionPromotionsSchema.describe(
    'If set to auto, enables the collection of customer consent for promotional communications.\nThe Checkout Session will determine whether to display an option to opt into promotional\ncommunication from the merchant depending on the customer’s locale. Only available to US merchants.',
  ),
  'termsOfService?': CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema.describe(
    'If set to required, it requires customers to check a terms of service checkbox before being able to pay.\nThere must be a valid terms of service URL set in your Stripe Dashboard settings.\nhttps://dashboard.stripe.com/settings/public',
  ),
}).describe('Configure fields for the Checkout Session to gather active consent from customers.')

export type CreateStripeCheckoutSessionConsentCollection =
  typeof CreateStripeCheckoutSessionConsentCollectionSchema.infer

export const CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema = type(
  "'auto' | 'never'",
).describe('Create Stripe checkout session customer update behavior.')

export type CreateStripeCheckoutSessionCustomerUpdateBehavior =
  typeof CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.infer

export const CreateStripeCheckoutSessionCustomerUpdateSchema = type({
  'address?': CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.describe(
    'Describes whether Checkout saves the billing address onto customer.address.\nTo always collect a full billing address, use billing_address_collection.\nDefaults to never.',
  ),
  'name?': CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.describe(
    'Describes whether Checkout saves the name onto customer.name.\nDefaults to never.',
  ),
  'shipping?': CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.describe(
    'Describes whether Checkout saves shipping information onto customer.shipping.\nTo collect shipping information, use shipping_address_collection.\nDefaults to never.',
  ),
}).describe('Controls what fields on Customer can be updated by the Checkout Session.')

export type CreateStripeCheckoutSessionCustomerUpdate =
  typeof CreateStripeCheckoutSessionCustomerUpdateSchema.infer

export const CreateStripeCheckoutSessionRedirectOnCompletionSchema = type(
  "'always' | 'if_required' | 'never'",
).describe('Create Stripe checkout session redirect on completion.')

export type CreateStripeCheckoutSessionRedirectOnCompletion =
  typeof CreateStripeCheckoutSessionRedirectOnCompletionSchema.infer

export const CustomerIdSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
}).describe('Create Stripe checkout session with customer ID.')

export type CustomerId = typeof CustomerIdSchema.infer

export const CustomerKeySchema = type({ key: 'string' }).describe(
  'Create Stripe checkout session with customer key.',
)

export type CustomerKey = typeof CustomerKeySchema.infer

export const CustomerCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
    ),
  'usageAttribution?': CustomerUsageAttributionSchema.describe(
    'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
  ),
  'primaryEmail?': type('string').describe('The primary email address of the customer.'),
  'currency?': CurrencyCodeSchema.describe(
    'Currency of the customer.\nUsed for billing, tax and invoicing.',
  ),
  'billingAddress?': AddressSchema.describe(
    'The billing address of the customer.\nUsed for tax and invoicing.',
  ),
}).describe('Resource create operation model.')

export type CustomerCreate = typeof CustomerCreateSchema.infer

export const CreateStripeCheckoutSessionRequestOptionsSchema = type({
  'billingAddressCollection?': CreateStripeCheckoutSessionBillingAddressCollectionSchema.describe(
    'Specify whether Checkout should collect the customer’s billing address. Defaults to auto.',
  ),
  'cancelURL?': type('string').describe(
    'If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website.\nThis parameter is not allowed if ui_mode is embedded.',
  ),
  'clientReferenceID?': type('string').describe(
    'A unique string to reference the Checkout Session. This can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
  ),
  'customerUpdate?': CreateStripeCheckoutSessionCustomerUpdateSchema.describe(
    'Controls what fields on Customer can be updated by the Checkout Session.',
  ),
  'consentCollection?': CreateStripeCheckoutSessionConsentCollectionSchema.describe(
    'Configure fields for the Checkout Session to gather active consent from customers.',
  ),
  'currency?': CurrencyCodeSchema.describe('Three-letter ISO currency code, in lowercase.'),
  'customText?': CheckoutSessionCustomTextAfterSubmitParamsSchema.describe(
    'Display additional text for your customers using custom text.',
  ),
  'expiresAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The Epoch time in seconds at which the Checkout Session will expire.\nIt can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.',
    ),
  'locale?': 'string',
  'metadata?': type({ '[string]': 'string' }).describe(
    'Set of key-value pairs that you can attach to an object.\nThis can be useful for storing additional information about the object in a structured format.\nIndividual keys can be unset by posting an empty value to them.\nAll keys can be unset by posting an empty value to metadata.',
  ),
  'returnURL?': type('string').describe(
    'The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method’s app or site.\nThis parameter is required if ui_mode is embedded and redirect-based payment methods are enabled on the session.',
  ),
  'successURL?': type('string').describe(
    'The URL to which Stripe should send customers when payment or setup is complete.\nThis parameter is not allowed if ui_mode is embedded.\nIf you’d like to use information from the successful Checkout Session on your page, read the guide on customizing your success page:\nhttps://docs.stripe.com/payments/checkout/custom-success-page',
  ),
  'uiMode?': CheckoutSessionUIModeSchema.describe(
    'The UI mode of the Session. Defaults to hosted.',
  ),
  'paymentMethodTypes?': type('string[]').describe(
    'A list of the types of payment methods (e.g., card) this Checkout Session can accept.',
  ),
  'redirectOnCompletion?': CreateStripeCheckoutSessionRedirectOnCompletionSchema.describe(
    'This parameter applies to ui_mode: embedded. Defaults to always.\nLearn more about the redirect behavior of embedded sessions at\nhttps://docs.stripe.com/payments/checkout/custom-success-page?payment-ui=embedded-form',
  ),
  'taxIdCollection?': CreateCheckoutSessionTaxIdCollectionSchema.describe(
    'Controls tax ID collection during checkout.',
  ),
}).describe(
  'Create Stripe checkout session options\nSee https://docs.stripe.com/api/checkout/sessions/create',
)

export type CreateStripeCheckoutSessionRequestOptions =
  typeof CreateStripeCheckoutSessionRequestOptionsSchema.infer

export const CreateStripeCheckoutSessionRequestSchema = type({
  'appId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('If not provided, the default Stripe app is used if any.'),
  customer: type(type(CustomerIdSchema).or(CustomerKeySchema))
    .or(CustomerCreateSchema)
    .describe(
      'Provide a customer ID or key to use an existing OpenMeter customer.\nor provide a customer object to create a new customer.',
    ),
  'stripeCustomerId?': type('string').describe(
    "Stripe customer ID.\nIf not provided OpenMeter creates a new Stripe customer or\nuses the OpenMeter customer's default Stripe customer ID.",
  ),
  options: CreateStripeCheckoutSessionRequestOptionsSchema.describe(
    'Options passed to Stripe when creating the checkout session.',
  ),
}).describe('Create Stripe checkout session request.')

export type CreateStripeCheckoutSessionRequest =
  typeof CreateStripeCheckoutSessionRequestSchema.infer

export const StripeCheckoutSessionModeSchema = type("'setup'").describe(
  'Stripe CheckoutSession.mode',
)

export type StripeCheckoutSessionMode = typeof StripeCheckoutSessionModeSchema.infer

export const CreateStripeCheckoutSessionResultSchema = type({
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The OpenMeter customer ID.'),
  stripeCustomerId: type('string').describe('The Stripe customer ID.'),
  sessionId: type('string').describe('The checkout session ID.'),
  setupIntentId: type('string').describe('The checkout session setup intent ID.'),
  'clientSecret?': type('string').describe(
    'The client secret of the checkout session.\nThis can be used to initialize Stripe.js for your client-side implementation.',
  ),
  'clientReferenceId?': type('string').describe(
    'A unique string to reference the Checkout Session.\nThis can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
  ),
  'customerEmail?': type('string').describe("Customer's email address provided to Stripe."),
  'currency?': CurrencyCodeSchema.describe('Three-letter ISO currency code, in lowercase.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the checkout session was created.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the checkout session will expire.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Set of key-value pairs attached to the checkout session.',
  ),
  'status?': type('string').describe('The status of the checkout session.'),
  'url?': type('string').describe('URL to show the checkout session.'),
  mode: StripeCheckoutSessionModeSchema.describe('Mode\nAlways `setup` for now.'),
  'cancelURL?': type('string').describe('Cancel URL.'),
  'successURL?': type('string').describe('Success URL.'),
  'returnURL?': type('string').describe('Return URL.'),
}).describe('Create Stripe Checkout Session response.')

export type CreateStripeCheckoutSessionResult = typeof CreateStripeCheckoutSessionResultSchema.infer

export const CreateStripeCustomerPortalSessionParamsSchema = type({
  'configurationId?': type('string').describe(
    'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
  ),
  'locale?': type('string').describe(
    'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
  ),
  'returnUrl?': type('string').describe(
    'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
  ),
}).describe('Stripe customer portal request params.')

export type CreateStripeCustomerPortalSessionParams =
  typeof CreateStripeCustomerPortalSessionParamsSchema.infer

export const InvoiceNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'InvoiceNumber is a unique identifier for the invoice, generated by the\ninvoicing app.\n\nThe uniqueness depends on a lot of factors:\n- app setting (unique per app or unique per customer)\n- multiple app scenarios (multiple apps generating invoices with the same prefix)',
  )

export type InvoiceNumber = typeof InvoiceNumberSchema.infer

export const InvoiceDocumentRefTypeSchema = type("'credit_note_original_invoice'").describe(
  'InvoiceDocumentRefType defines the type of document that is being referenced.',
)

export type InvoiceDocumentRefType = typeof InvoiceDocumentRefTypeSchema.infer

export const InvoiceGenericDocumentRefSchema = type({
  type: InvoiceDocumentRefTypeSchema.describe('Type of the document referenced.'),
  'reason?': type('string').describe(
    'Human readable description on why this reference is here or needs to be used.',
  ),
  'description?': type('string').describe('Additional details about the document.'),
}).describe(
  'Omitted fields:\nperiod: Tax period in which the referred document had an effect required by some tax regimes and formats.\nstamps: Seals of approval from other organisations that may need to be listed.\next: \tExtensions for additional codes that may be required.',
)

export type InvoiceGenericDocumentRef = typeof InvoiceGenericDocumentRefSchema.infer

export const CreditNoteOriginalInvoiceRefSchema = InvoiceGenericDocumentRefSchema.describe(
  'CreditNoteOriginalInvoiceRef is used to reference the original invoice that a credit note is based on.',
)

export type CreditNoteOriginalInvoiceRef = typeof CreditNoteOriginalInvoiceRefSchema.infer

export const CurrencySchema = type({
  code: CurrencyCodeSchema.describe('The currency ISO code.'),
  name: type('string').describe('The currency name.'),
  symbol: type('string').describe('The currency symbol.'),
  subunits: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Subunit of the currency.',
  ),
}).describe('Currency describes a currency supported by OpenMeter.')

export type Currency = typeof CurrencySchema.infer

export const CurrencyCodeOrCustomSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
  .describe('Fiat or managed custom currency code.')

export type CurrencyCodeOrCustom = typeof CurrencyCodeOrCustomSchema.infer

export const CustomInvoicingCustomerAppDataSchema = type({
  'app?': CustomInvoicingAppSchema.describe(
    'The installed custom invoicing app this data belongs to.',
  ),
  'id?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The app ID.\nIf not provided, it will use the global default for the app type.'),
  type: type("'custom_invoicing'").describe('The app name.'),
  'metadata?': MetadataSchema.describe('Metadata to be used by the custom invoicing provider.'),
}).describe('Custom Invoicing Customer App Data.')

export type CustomInvoicingCustomerAppData = typeof CustomInvoicingCustomerAppDataSchema.infer

export const CustomInvoicingLineExternalIdMappingSchema = type({
  lineId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The line ID.'),
  externalId: type('string').describe("The external ID (e.g. custom invoicing system's ID)."),
}).describe('Mapping between lines and external IDs.')

export type CustomInvoicingLineExternalIdMapping =
  typeof CustomInvoicingLineExternalIdMappingSchema.infer

export const CustomInvoicingLineDiscountExternalIdMappingSchema = type({
  lineDiscountId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The line discount ID.'),
  externalId: type('string').describe("The external ID (e.g. custom invoicing system's ID)."),
}).describe('Mapping between line discounts and external IDs.')

export type CustomInvoicingLineDiscountExternalIdMapping =
  typeof CustomInvoicingLineDiscountExternalIdMappingSchema.infer

export const CustomInvoicingSyncResultSchema = type({
  'invoiceNumber?': InvoiceNumberSchema.describe(
    "If set the invoice's number will be set to this value.",
  ),
  'externalId?': type('string').describe(
    "If set the invoice's invoicing external ID will be set to this value.",
  ),
  'lineExternalIds?': type(CustomInvoicingLineExternalIdMappingSchema)
    .array()
    .describe(
      "If set the invoice's line external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
    ),
  'lineDiscountExternalIds?': type(CustomInvoicingLineDiscountExternalIdMappingSchema)
    .array()
    .describe(
      "If set the invoice's line discount external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
    ),
}).describe(
  "Information to synchronize the invoice.\n\nCan be used to store external app's IDs on the invoice or lines.",
)

export type CustomInvoicingSyncResult = typeof CustomInvoicingSyncResultSchema.infer

export const CustomInvoicingDraftSynchronizedRequestSchema = type({
  'invoicing?': CustomInvoicingSyncResultSchema.describe('The result of the synchronization.'),
}).describe('Information to finalize the draft details of an invoice.')

export type CustomInvoicingDraftSynchronizedRequest =
  typeof CustomInvoicingDraftSynchronizedRequestSchema.infer

export const CustomInvoicingFinalizedInvoicingRequestSchema = type({
  'invoiceNumber?': InvoiceNumberSchema.describe(
    "If set the invoice's number will be set to this value.",
  ),
  'sentToCustomerAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("If set the invoice's sent to customer at will be set to this value."),
}).describe('Information to finalize the invoicing details of an invoice.')

export type CustomInvoicingFinalizedInvoicingRequest =
  typeof CustomInvoicingFinalizedInvoicingRequestSchema.infer

export const CustomInvoicingFinalizedPaymentRequestSchema = type({
  'externalId?': type('string').describe(
    "If set the invoice's payment external ID will be set to this value.",
  ),
}).describe('Information to finalize the payment details of an invoice.')

export type CustomInvoicingFinalizedPaymentRequest =
  typeof CustomInvoicingFinalizedPaymentRequestSchema.infer

export const CustomInvoicingFinalizedRequestSchema = type({
  'invoicing?': CustomInvoicingFinalizedInvoicingRequestSchema.describe(
    'The result of the synchronization.',
  ),
  'payment?': CustomInvoicingFinalizedPaymentRequestSchema.describe(
    'The result of the payment synchronization.',
  ),
}).describe(
  'Information to finalize the invoice.\n\nIf invoicing.invoiceNumber is not set, then a new invoice number will be generated (INV- prefix).',
)

export type CustomInvoicingFinalizedRequest = typeof CustomInvoicingFinalizedRequestSchema.infer

export const CustomInvoicingPaymentTriggerSchema = type(
  "'paid' | 'payment_failed' | 'payment_uncollectible' | 'payment_overdue' | 'action_required' | 'void'",
).describe('Payment trigger to execute on a finalized invoice.')

export type CustomInvoicingPaymentTrigger = typeof CustomInvoicingPaymentTriggerSchema.infer

export const CustomInvoicingUpdatePaymentStatusRequestSchema = type({
  trigger: CustomInvoicingPaymentTriggerSchema.describe(
    'The trigger to be executed on the invoice.',
  ),
}).describe(
  "Update payment status request.\n\nCan be used to manipulate invoice's payment status (when custominvoicing app is being used).",
)

export type CustomInvoicingUpdatePaymentStatusRequest =
  typeof CustomInvoicingUpdatePaymentStatusRequestSchema.infer

export const PlanPhaseSchema = type({
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A semi-unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  duration: type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  )
    .or('null')
    .describe('The duration of the phase.'),
  rateCards: type(RateCardSchema).array().describe('The rate cards of the plan.'),
}).describe(
  "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.",
)

export type PlanPhase = typeof PlanPhaseSchema.infer

export const CustomPlanInputSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'alignment?': AlignmentSchema.describe('Alignment configuration for the plan.'),
  currency: CurrencyCodeSchema.describe('The currency code of the plan.'),
  billingCadence: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
  ),
  'proRatingConfig?': ProRatingConfigSchema.describe(
    'Default pro-rating configuration for subscriptions using this plan.',
  ),
  'settlementMode?': BillingSettlementModeSchema.describe(
    'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  ),
  phases: type(type(PlanPhaseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    ),
})
  .describe('The template for omitting properties.')
  .describe('Plan input for custom subscription creation (without key and version).')

export type CustomPlanInput = typeof CustomPlanInputSchema.infer

export const SubscriptionTimingEnumSchema = type("'immediate' | 'next_billing_cycle'").describe(
  'Subscription edit timing.\nWhen immediate, the requested changes take effect immediately.\nWhen nextBillingCycle, the requested changes take effect at the next billing cycle.',
)

export type SubscriptionTimingEnum = typeof SubscriptionTimingEnumSchema.infer

export const SubscriptionTimingSchema = type(SubscriptionTimingEnumSchema)
  .or(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.'),
  )
  .describe(
    'Subscription edit timing defined when the changes should take effect.\nIf the provided configuration is not supported by the subscription, an error will be returned.',
  )

export type SubscriptionTiming = typeof SubscriptionTimingSchema.infer

export const CustomSubscriptionChangeSchema = type({
  timing: SubscriptionTimingSchema.describe(
    'Timing configuration for the change, when the change should take effect.\nFor changing a subscription, the accepted values depend on the subscription configuration.',
  ),
  'billingAnchor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
  ),
  'costBasisMode?': SubscriptionCostBasisModeSchema.describe(
    'Controls how custom-currency cost bases are selected for the new subscription.',
  ),
  customPlan: CustomPlanInputSchema.describe(
    'The custom plan description which defines the Subscription.',
  ),
}).describe('Change a custom subscription.')

export type CustomSubscriptionChange = typeof CustomSubscriptionChangeSchema.infer

export const CustomSubscriptionCreateSchema = type({
  'costBasisMode?': SubscriptionCostBasisModeSchema.describe(
    'Controls how custom-currency cost bases are selected for the new subscription.',
  ),
  customPlan: CustomPlanInputSchema.describe(
    'The custom plan description which defines the Subscription.',
  ),
  'timing?': SubscriptionTimingSchema.describe(
    'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
  ),
  'customerId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The ID of the customer. Provide either the key or ID. Has presedence over the key.'),
  'customerKey?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The key of the customer. Provide either the key or ID.'),
  'billingAnchor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
  ),
  'billingStartsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
  ),
}).describe('Create a custom subscription.')

export type CustomSubscriptionCreate = typeof CustomSubscriptionCreateSchema.infer

export const EntitlementValueSchema = type({
  hasAccess: type('boolean').describe(
    'Whether the subject has access to the feature. Shared accross all entitlement types.',
  ),
  'balance?': type('number').describe(
    "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
  ),
  'usage?': type('number').describe(
    'Only available for metered entitlements. Returns the total feature usage in the current period.',
  ),
  'overage?': type('number').describe(
    "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
  ),
  'totalAvailableGrantAmount?': type('number').describe(
    'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
  ),
  'config?': type('string').describe(
    'Only available for static entitlements. The JSON parsable config of the entitlement.',
  ),
}).describe(
  'Entitlements are the core of OpenMeter access management. They define access to features for subjects. Entitlements can be metered, boolean, or static.',
)

export type EntitlementValue = typeof EntitlementValueSchema.infer

export const CustomerAccessSchema = type({
  entitlements: type({ '[string]': EntitlementValueSchema }).describe(
    'Map of entitlements the customer has access to.\nThe key is the feature key, the value is the entitlement value + the entitlement ID.',
  ),
}).describe('CustomerAccess describes what features the customer has access to.')

export type CustomerAccess = typeof CustomerAccessSchema.infer

export const StripeCustomerAppDataSchema = type({
  'id?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The app ID.\nIf not provided, it will use the global default for the app type.'),
  type: type("'stripe'").describe('The app name.'),
  stripeCustomerId: type('string').describe('The Stripe customer ID.'),
  'stripeDefaultPaymentMethodId?': type('string').describe('The Stripe default payment method ID.'),
  'app?': StripeAppSchema.describe('The installed stripe app this data belongs to.'),
}).describe('Stripe Customer App Data.')

export type StripeCustomerAppData = typeof StripeCustomerAppDataSchema.infer

export const SandboxCustomerAppDataSchema = type({
  'app?': SandboxAppSchema.describe('The installed sandbox app this data belongs to.'),
  'id?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The app ID.\nIf not provided, it will use the global default for the app type.'),
  type: type("'sandbox'").describe('The app name.'),
}).describe('Sandbox Customer App Data.')

export type SandboxCustomerAppData = typeof SandboxCustomerAppDataSchema.infer

export const CustomerAppDataSchema = type(
  type(type(StripeCustomerAppDataSchema).and({ type: "'stripe'" })).or(
    type(SandboxCustomerAppDataSchema).and({ type: "'sandbox'" }),
  ),
)
  .or(type(CustomInvoicingCustomerAppDataSchema).and({ type: "'custom_invoicing'" }))
  .describe(
    'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  )

export type CustomerAppData = typeof CustomerAppDataSchema.infer

export const StripeCustomerAppDataCreateOrUpdateItemSchema = type({
  'id?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The app ID.\nIf not provided, it will use the global default for the app type.'),
  type: type("'stripe'").describe('The app name.'),
  stripeCustomerId: type('string').describe('The Stripe customer ID.'),
  'stripeDefaultPaymentMethodId?': type('string').describe('The Stripe default payment method ID.'),
}).describe('Stripe Customer App Data.')

export type StripeCustomerAppDataCreateOrUpdateItem =
  typeof StripeCustomerAppDataCreateOrUpdateItemSchema.infer

export const CustomerAppDataCreateOrUpdateItemSchema = type(
  type(type(StripeCustomerAppDataCreateOrUpdateItemSchema).and({ type: "'stripe'" })).or(
    type(SandboxCustomerAppDataSchema).and({ type: "'sandbox'" }),
  ),
)
  .or(type(CustomInvoicingCustomerAppDataSchema).and({ type: "'custom_invoicing'" }))
  .describe(
    'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  )

export type CustomerAppDataCreateOrUpdateItem = typeof CustomerAppDataCreateOrUpdateItemSchema.infer

export const CustomerAppDataPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(CustomerAppDataSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type CustomerAppDataPaginatedResponse = typeof CustomerAppDataPaginatedResponseSchema.infer

export const CustomerExpandSchema = type("'subscriptions'").describe(
  'CustomerExpand specifies the parts of the customer to expand in the list output.',
)

export type CustomerExpand = typeof CustomerExpandSchema.infer

export const CustomerOrderBySchema = type("'id' | 'name' | 'createdAt'").describe(
  'Order by options for customers.',
)

export type CustomerOrderBy = typeof CustomerOrderBySchema.infer

export const CustomerPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(CustomerSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type CustomerPaginatedResponse = typeof CustomerPaginatedResponseSchema.infer

export const CustomerReplaceUpdateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
    ),
  'usageAttribution?': CustomerUsageAttributionSchema.describe(
    'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
  ),
  'primaryEmail?': type('string').describe('The primary email address of the customer.'),
  'currency?': CurrencyCodeSchema.describe(
    'Currency of the customer.\nUsed for billing, tax and invoicing.',
  ),
  'billingAddress?': AddressSchema.describe(
    'The billing address of the customer.\nUsed for tax and invoicing.',
  ),
}).describe('Resource update operation model.')

export type CustomerReplaceUpdate = typeof CustomerReplaceUpdateSchema.infer

export const CustomerSubscriptionOrderBySchema = type("'activeFrom' | 'activeTo'").describe(
  'Order by options for customer subscriptions.',
)

export type CustomerSubscriptionOrderBy = typeof CustomerSubscriptionOrderBySchema.infer

export const DiscountReasonTypeSchema = type(
  "'maximum_spend' | 'ratecard_percentage' | 'ratecard_usage'",
).describe('The type of the discount reason.')

export type DiscountReasonType = typeof DiscountReasonTypeSchema.infer

export const DynamicPriceSchema = type({
  type: type("'dynamic'").describe('The type of the price.'),
  'multiplier?': NumericSchema.describe(
    'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
  ),
}).describe(
  "Dynamic price.\n\nThe underlying meter's value is considered the base price in the\ncustomer's currency.\n\nThe rate specifies the markup over the price.",
)

export type DynamicPrice = typeof DynamicPriceSchema.infer

export const EditOpSchema = type(
  "'add_item' | 'remove_item' | 'unschedule_edit' | 'add_phase' | 'remove_phase' | 'stretch_phase'",
).describe('Enum listing the different operation types.')

export type EditOp = typeof EditOpSchema.infer

export const EditSubscriptionAddItemSchema = type({
  op: "'add_item'",
  phaseKey: 'string',
  rateCard: RateCardSchema,
}).describe('Add a new item to a phase.')

export type EditSubscriptionAddItem = typeof EditSubscriptionAddItemSchema.infer

export const SubscriptionPhaseCreateSchema = type({
  startAfter: type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  )
    .or('null')
    .describe(
      'Interval after the subscription starts to transition to the phase.\nWhen null, the phase starts immediately after the subscription starts.',
    ),
  'duration?': type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The intended duration of the new phase.\nDuration is required when the phase will not be the last phase.',
  ),
  'discounts?': DiscountsSchema.describe('The discounts on the plan.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A locally unique identifier for the phase.'),
  name: type('string').describe('The name of the phase.'),
  'description?': type('string').describe('The description of the phase.'),
}).describe('Subscription phase create input.')

export type SubscriptionPhaseCreate = typeof SubscriptionPhaseCreateSchema.infer

export const EditSubscriptionAddPhaseSchema = type({
  op: "'add_phase'",
  phase: SubscriptionPhaseCreateSchema,
}).describe('Add a new phase')

export type EditSubscriptionAddPhase = typeof EditSubscriptionAddPhaseSchema.infer

export const EditSubscriptionRemoveItemSchema = type({
  op: "'remove_item'",
  phaseKey: 'string',
  itemKey: 'string',
}).describe('Remove an item from a phase.')

export type EditSubscriptionRemoveItem = typeof EditSubscriptionRemoveItemSchema.infer

export const RemovePhaseShiftingSchema = type("'next' | 'prev'").describe(
  'The direction of the phase shift when a phase is removed.',
)

export type RemovePhaseShifting = typeof RemovePhaseShiftingSchema.infer

export const EditSubscriptionRemovePhaseSchema = type({
  op: "'remove_phase'",
  phaseKey: 'string',
  shift: RemovePhaseShiftingSchema,
}).describe('Remove a phase')

export type EditSubscriptionRemovePhase = typeof EditSubscriptionRemovePhaseSchema.infer

export const EditSubscriptionStretchPhaseSchema = type({
  op: "'stretch_phase'",
  phaseKey: 'string',
  extendBy: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ),
}).describe('Stretch a phase')

export type EditSubscriptionStretchPhase = typeof EditSubscriptionStretchPhaseSchema.infer

export const EditSubscriptionUnscheduleEditSchema = type({ op: "'unschedule_edit'" }).describe(
  'Unschedules any edits from the current phase.',
)

export type EditSubscriptionUnscheduleEdit = typeof EditSubscriptionUnscheduleEditSchema.infer

export const RecurringPeriodSchema = type({
  interval: RecurringPeriodIntervalSchema.describe(
    'The unit of time for the interval. Heuristically maps ISO duraitons to enum values or returns the ISO duration.',
  ),
  anchor: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A date-time anchor to base the recurring period on.'),
  intervalISO: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe('The unit of time for the interval in ISO8601 format.'),
}).describe('Recurring period with an interval and an anchor.')

export type RecurringPeriod = typeof RecurringPeriodSchema.infer

export const EntitlementMeteredSchema = type({
  type: "'metered'",
  'isSoftLimit?': type('boolean').describe(
    'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  ),
  'isUnlimited?': type('boolean').describe(
    'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
  ),
  'issueAfterReset?': type('number >= 0').describe(
    'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
  ),
  'issueAfterResetPriority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'Defines the grant priority for the default grant.',
  ),
  'preserveOverageAtReset?': type('boolean').describe(
    'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe('The annotations of the entitlement.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  subjectKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    ),
  featureKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the subject is entitled to use.'),
  featureId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The feature the subject is entitled to use.'),
  lastReset: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the last reset happened.'),
  currentUsagePeriod: PeriodSchema.describe('The current usage period.'),
  measureUsageFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
  ),
  usagePeriod: RecurringPeriodSchema.describe('THe usage period of the entitlement.'),
}).describe(
  'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
)

export type EntitlementMetered = typeof EntitlementMeteredSchema.infer

export const EntitlementStaticSchema = type({
  type: "'static'",
  config: type('string').describe(
    'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe('The annotations of the entitlement.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  subjectKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    ),
  featureKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the subject is entitled to use.'),
  featureId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The feature the subject is entitled to use.'),
  'currentUsagePeriod?': PeriodSchema.describe('The current usage period.'),
  'usagePeriod?': RecurringPeriodSchema.describe('The defined usage period of the entitlement'),
}).describe('A static entitlement.')

export type EntitlementStatic = typeof EntitlementStaticSchema.infer

export const EntitlementBooleanSchema = type({
  type: "'boolean'",
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe('The annotations of the entitlement.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  subjectKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    ),
  featureKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the subject is entitled to use.'),
  featureId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The feature the subject is entitled to use.'),
  'currentUsagePeriod?': PeriodSchema.describe('The current usage period.'),
  'usagePeriod?': RecurringPeriodSchema.describe('The defined usage period of the entitlement'),
}).describe('Entitlement template of a boolean entitlement.')

export type EntitlementBoolean = typeof EntitlementBooleanSchema.infer

export const EntitlementSchema = type(
  type(type(EntitlementMeteredSchema).and({ type: "'metered'" })).or(
    type(EntitlementStaticSchema).and({ type: "'static'" }),
  ),
)
  .or(type(EntitlementBooleanSchema).and({ type: "'boolean'" }))
  .describe(
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  )

export type Entitlement = typeof EntitlementSchema.infer

export const EntitlementTypeSchema = type("'metered' | 'boolean' | 'static'").describe(
  'Type of the entitlement.',
)

export type EntitlementType = typeof EntitlementTypeSchema.infer

export const EntitlementBaseTemplateSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe('The annotations of the entitlement.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  type: EntitlementTypeSchema.describe('The type of the entitlement.'),
  subjectKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    ),
  featureKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the subject is entitled to use.'),
  featureId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The feature the subject is entitled to use.'),
  'currentUsagePeriod?': PeriodSchema.describe('The current usage period.'),
  'usagePeriod?': RecurringPeriodSchema.describe('The defined usage period of the entitlement'),
}).describe('Shared fields of the entitlement templates.')

export type EntitlementBaseTemplate = typeof EntitlementBaseTemplateSchema.infer

export const RecurringPeriodCreateInputSchema = type({
  interval: RecurringPeriodIntervalSchema.describe('The unit of time for the interval.'),
  'anchor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A date-time anchor to base the recurring period on.'),
}).describe('Recurring period with an interval and an anchor.')

export type RecurringPeriodCreateInput = typeof RecurringPeriodCreateInputSchema.infer

export const EntitlementBooleanCreateInputsSchema = type({
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'featureId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  'usagePeriod?': RecurringPeriodCreateInputSchema.describe(
    'The usage period associated with the entitlement.',
  ),
  type: "'boolean'",
}).describe('Create inputs for boolean entitlement')

export type EntitlementBooleanCreateInputs = typeof EntitlementBooleanCreateInputsSchema.infer

export const EntitlementBooleanV2Schema = type({
  type: "'boolean'",
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe('The annotations of the entitlement.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  featureKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the subject is entitled to use.'),
  featureId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The feature the subject is entitled to use.'),
  'currentUsagePeriod?': PeriodSchema.describe('The current usage period.'),
  'usagePeriod?': RecurringPeriodSchema.describe('The defined usage period of the entitlement'),
  'customerKey?': type('string').describe('The identifier key unique to the customer'),
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The identifier unique to the customer'),
}).describe('Entitlement template of a boolean entitlement.')

export type EntitlementBooleanV2 = typeof EntitlementBooleanV2Schema.infer

export const MeasureUsageFromPresetSchema = type("'CURRENT_PERIOD_START' | 'NOW'").describe(
  'Start of measurement options',
)

export type MeasureUsageFromPreset = typeof MeasureUsageFromPresetSchema.infer

export const MeasureUsageFromTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.')

export type MeasureUsageFromTime = typeof MeasureUsageFromTimeSchema.infer

export const MeasureUsageFromSchema = type(MeasureUsageFromPresetSchema)
  .or(MeasureUsageFromTimeSchema)
  .describe('Measure usage from')

export type MeasureUsageFrom = typeof MeasureUsageFromSchema.infer

export const EntitlementMeteredCreateInputsSchema = type({
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'featureId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  type: "'metered'",
  'isSoftLimit?': type('boolean').describe(
    'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  ),
  'isUnlimited?': type('boolean').describe(
    'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
  ),
  usagePeriod: RecurringPeriodCreateInputSchema.describe(
    'The usage period associated with the entitlement.',
  ),
  'measureUsageFrom?': MeasureUsageFromSchema.describe(
    'Defines the time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
  ),
  'issueAfterReset?': type('number >= 0').describe(
    'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
  ),
  'issueAfterResetPriority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'Defines the grant priority for the default grant.',
  ),
  'preserveOverageAtReset?': type('boolean').describe(
    'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  ),
}).describe('Create inpurs for metered entitlement')

export type EntitlementMeteredCreateInputs = typeof EntitlementMeteredCreateInputsSchema.infer

export const EntitlementStaticCreateInputsSchema = type({
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'featureId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  'usagePeriod?': RecurringPeriodCreateInputSchema.describe(
    'The usage period associated with the entitlement.',
  ),
  type: "'static'",
  config: type('string').describe(
    'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
  ),
}).describe('Create inputs for static entitlement')

export type EntitlementStaticCreateInputs = typeof EntitlementStaticCreateInputsSchema.infer

export const EntitlementCreateInputsSchema = type(
  type(type(EntitlementMeteredCreateInputsSchema).and({ type: "'metered'" })).or(
    type(EntitlementStaticCreateInputsSchema).and({ type: "'static'" }),
  ),
)
  .or(type(EntitlementBooleanCreateInputsSchema).and({ type: "'boolean'" }))
  .describe('Create inputs for entitlement')

export type EntitlementCreateInputs = typeof EntitlementCreateInputsSchema.infer

export const EntitlementCreateSharedFieldsSchema = type({
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'featureId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  'usagePeriod?': RecurringPeriodCreateInputSchema.describe(
    'The usage period associated with the entitlement.',
  ),
}).describe('Shared fields for entitlement creation')

export type EntitlementCreateSharedFields = typeof EntitlementCreateSharedFieldsSchema.infer

export const EntitlementCustomerFieldsSchema = type({
  'customerKey?': type('string').describe('The identifier key unique to the customer'),
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The identifier unique to the customer'),
}).describe('Customer fields for entitlements')

export type EntitlementCustomerFields = typeof EntitlementCustomerFieldsSchema.infer

export const ExpirationDurationSchema = type("'HOUR' | 'DAY' | 'WEEK' | 'MONTH' | 'YEAR'").describe(
  'The expiration duration enum',
)

export type ExpirationDuration = typeof ExpirationDurationSchema.infer

export const ExpirationPeriodSchema = type({
  duration: ExpirationDurationSchema.describe('The unit of time for the expiration period.'),
  count: type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 & number.integer <= 1000',
  ).describe('The number of time units in the expiration period.'),
}).describe('The grant expiration definition')

export type ExpirationPeriod = typeof ExpirationPeriodSchema.infer

export const EntitlementGrantSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  amount: type('number >= 0').describe('The amount to grant. Should be a positive number.'),
  'priority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
  ),
  effectiveAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
  ),
  expiration: ExpirationPeriodSchema.describe('The grant expiration definition'),
  'maxRolloverAmount?': type('number').describe(
    'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
  ),
  'minRolloverAmount?': type('number').describe(
    'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
  ),
  'metadata?': MetadataSchema.describe('The grant metadata.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  entitlementId: type('string').describe(
    'The unique entitlement ULID that the grant is associated with.',
  ),
  'nextRecurrence?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The next time the grant will recurr.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the grant expires.'),
  'voidedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the grant was voided.'),
  'recurrence?': RecurringPeriodSchema.describe('The recurrence period of the grant.'),
  'annotations?': AnnotationsSchema.describe('Grant annotations'),
}).describe('The grant.')

export type EntitlementGrant = typeof EntitlementGrantSchema.infer

export const EntitlementGrantCreateInputSchema = type({
  amount: type('number >= 0').describe('The amount to grant. Should be a positive number.'),
  'priority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
  ),
  effectiveAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
  ),
  expiration: ExpirationPeriodSchema.describe('The grant expiration definition'),
  'maxRolloverAmount?': type('number').describe(
    'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
  ),
  'minRolloverAmount?': type('number').describe(
    'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
  ),
  'metadata?': MetadataSchema.describe('The grant metadata.'),
  'recurrence?': RecurringPeriodCreateInputSchema.describe('The subject of the grant.'),
}).describe('The grant creation input.')

export type EntitlementGrantCreateInput = typeof EntitlementGrantCreateInputSchema.infer

export const EntitlementGrantCreateInputV2Schema = type({
  amount: type('number >= 0').describe('The amount to grant. Should be a positive number.'),
  'priority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
  ),
  effectiveAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
  ),
  'minRolloverAmount?': type('number').describe(
    'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
  ),
  'metadata?': MetadataSchema.describe('The grant metadata.'),
  'recurrence?': RecurringPeriodCreateInputSchema.describe('The subject of the grant.'),
  'maxRolloverAmount?': type('number').describe(
    'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
  ),
  'expiration?': ExpirationPeriodSchema.describe(
    'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
  ),
  'annotations?': AnnotationsSchema.describe('Grant annotations'),
}).describe('The grant creation input.')

export type EntitlementGrantCreateInputV2 = typeof EntitlementGrantCreateInputV2Schema.infer

export const EntitlementGrantV2Schema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  amount: type('number >= 0').describe('The amount to grant. Should be a positive number.'),
  'priority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
  ),
  effectiveAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
  ),
  'minRolloverAmount?': type('number').describe(
    'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
  ),
  'metadata?': MetadataSchema.describe('The grant metadata.'),
  'maxRolloverAmount?': type('number').describe(
    'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
  ),
  'expiration?': ExpirationPeriodSchema.describe(
    'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
  ),
  'annotations?': AnnotationsSchema.describe('Grant annotations'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  entitlementId: type('string').describe(
    'The unique entitlement ULID that the grant is associated with.',
  ),
  'nextRecurrence?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The next time the grant will recurr.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the grant expires.'),
  'voidedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the grant was voided.'),
  'recurrence?': RecurringPeriodSchema.describe('The recurrence period of the grant.'),
}).describe('The grant.')

export type EntitlementGrantV2 = typeof EntitlementGrantV2Schema.infer

export const EntitlementMeteredCalculatedFieldsSchema = type({
  lastReset: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the last reset happened.'),
  currentUsagePeriod: PeriodSchema.describe('The current usage period.'),
  measureUsageFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
  ),
  usagePeriod: RecurringPeriodSchema.describe('THe usage period of the entitlement.'),
}).describe('Calculated fields for metered entitlements.')

export type EntitlementMeteredCalculatedFields =
  typeof EntitlementMeteredCalculatedFieldsSchema.infer

export const IssueAfterResetSchema = type({
  amount: type('number >= 0').describe('The initial grant amount'),
  'priority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'The priority of the issue after reset',
  ),
}).describe('Issue after reset')

export type IssueAfterReset = typeof IssueAfterResetSchema.infer

export const EntitlementMeteredV2Schema = type({
  type: "'metered'",
  'isSoftLimit?': type('boolean').describe(
    'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  ),
  'preserveOverageAtReset?': type('boolean').describe(
    'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  ),
  'issueAfterReset?': type('number >= 0').describe(
    'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
  ),
  'issueAfterResetPriority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'Defines the grant priority for the default grant.',
  ),
  'issue?': IssueAfterResetSchema.describe('Issue after reset'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe('The annotations of the entitlement.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  featureKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the subject is entitled to use.'),
  featureId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The feature the subject is entitled to use.'),
  lastReset: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the last reset happened.'),
  currentUsagePeriod: PeriodSchema.describe('The current usage period.'),
  measureUsageFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
  ),
  usagePeriod: RecurringPeriodSchema.describe('THe usage period of the entitlement.'),
  'customerKey?': type('string').describe('The identifier key unique to the customer'),
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The identifier unique to the customer'),
}).describe(
  'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
)

export type EntitlementMeteredV2 = typeof EntitlementMeteredV2Schema.infer

export const EntitlementMeteredV2CreateInputsSchema = type({
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'featureId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
    ),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  type: "'metered'",
  'isSoftLimit?': type('boolean').describe(
    'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  ),
  usagePeriod: RecurringPeriodCreateInputSchema.describe(
    'The usage period associated with the entitlement.',
  ),
  'measureUsageFrom?': MeasureUsageFromSchema.describe(
    'Defines the time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
  ),
  'preserveOverageAtReset?': type('boolean').describe(
    'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  ),
  'issueAfterReset?': type('number >= 0').describe(
    'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
  ),
  'issueAfterResetPriority?': type('number.integer >= 1 & number.integer <= 255').describe(
    'Defines the grant priority for the default grant.',
  ),
  'issue?': IssueAfterResetSchema.describe('Issue after reset'),
  'grants?': type(EntitlementGrantCreateInputV2Schema).array().describe('Grants'),
}).describe('Create inputs for metered entitlement')

export type EntitlementMeteredV2CreateInputs = typeof EntitlementMeteredV2CreateInputsSchema.infer

export const EntitlementOrderBySchema = type("'createdAt' | 'updatedAt'").describe(
  'Order by options for entitlements.',
)

export type EntitlementOrderBy = typeof EntitlementOrderBySchema.infer

export const EntitlementPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(EntitlementSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type EntitlementPaginatedResponse = typeof EntitlementPaginatedResponseSchema.infer

export const EntitlementStaticV2Schema = type({
  type: "'static'",
  config: type('string').describe(
    'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'metadata?': MetadataSchema.describe('Additional metadata for the feature.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe('The annotations of the entitlement.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
  featureKey: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the subject is entitled to use.'),
  featureId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The feature the subject is entitled to use.'),
  'currentUsagePeriod?': PeriodSchema.describe('The current usage period.'),
  'usagePeriod?': RecurringPeriodSchema.describe('The defined usage period of the entitlement'),
  'customerKey?': type('string').describe('The identifier key unique to the customer'),
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The identifier unique to the customer'),
}).describe('A static entitlement.')

export type EntitlementStaticV2 = typeof EntitlementStaticV2Schema.infer

export const EntitlementV2Schema = type(
  type(type(EntitlementMeteredV2Schema).and({ type: "'metered'" })).or(
    type(EntitlementStaticV2Schema).and({ type: "'static'" }),
  ),
)
  .or(type(EntitlementBooleanV2Schema).and({ type: "'boolean'" }))
  .describe(
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  )

export type EntitlementV2 = typeof EntitlementV2Schema.infer

export const EntitlementV2CreateInputsSchema = type(
  type(type(EntitlementMeteredV2CreateInputsSchema).and({ type: "'metered'" })).or(
    type(EntitlementStaticCreateInputsSchema).and({ type: "'static'" }),
  ),
)
  .or(type(EntitlementBooleanCreateInputsSchema).and({ type: "'boolean'" }))
  .describe('Create inputs for entitlement')

export type EntitlementV2CreateInputs = typeof EntitlementV2CreateInputsSchema.infer

export const EntitlementV2PaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(EntitlementV2Schema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type EntitlementV2PaginatedResponse = typeof EntitlementV2PaginatedResponseSchema.infer

export const EntitlementValueV2Schema = type({
  hasAccess: type('boolean').describe(
    'Whether the subject has access to the feature. Shared accross all entitlement types.',
  ),
  'balance?': type('number').describe(
    "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
  ),
  'usage?': type('number').describe(
    'Only available for metered entitlements. Returns the total feature usage in the current period.',
  ),
  'overage?': type('number').describe(
    "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
  ),
  'totalAvailableGrantAmount?': type('number').describe(
    'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
  ),
  'config?': type('string').describe(
    'Only available for static entitlements. The JSON parsable config of the entitlement.',
  ),
  'grantBalances?': type({ '[string]': 'number' }).describe(
    'Only available for metered entitlements. The closing balance of each active grant at query time.\nThe key is the grant ID and the value is the remaining balance.',
  ),
}).describe(
  'EntitlementValueV2 returns entitlement access state and value fields for customer-scoped V2 APIs.',
)

export type EntitlementValueV2 = typeof EntitlementValueV2Schema.infer

export const ErrorExtensionSchema = type({
  field: type('string').describe('The path to the field.'),
  code: type('string').describe('The machine readable description of the error.'),
  message: type('string').describe('The human readable description of the error.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['field', 'code', 'message'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Generic ErrorExtension as part of HTTPProblem.Extensions.[StatusCode]')

export type ErrorExtension = typeof ErrorExtensionSchema.infer

export const EventSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Identifies the event.'),
  source: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Identifies the context in which an event happened.'),
  specversion: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The version of the CloudEvents specification which the event uses.'),
  type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Contains a value describing the type of event related to the originating occurrence.',
    ),
  'datacontenttype?': type("'application/json' | null").describe(
    'Content type of the CloudEvents data value. Only the value "application/json" is allowed over HTTP.',
  ),
  'dataschema?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('Identifies the schema that data adheres to.'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Describes the subject of the event in the context of the event producer (identified by source).',
    ),
  'time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp of when the occurrence happened. Must adhere to RFC 3339.'),
  'data?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('The event payload.\nOptional, if present it must be a JSON object.'),
}).describe(
  'CloudEvents Specification JSON Schema\n\nOptional properties are nullable according to the CloudEvents specification:\nOPTIONAL not omitted attributes MAY be represented as a null JSON value.',
)

export type Event = typeof EventSchema.infer

export const EventDeliveryAttemptResponseSchema = type({
  'statusCode?': type('number.integer').describe('Status code of the response if available.'),
  body: type('string').describe('The body of the response.'),
  durationMs: type('number.integer').describe('The duration of the response in milliseconds.'),
  'url?': type('string').describe(
    'URL where the event was sent in case of notification channel with webhook type.',
  ),
}).describe('The response of the event delivery attempt.')

export type EventDeliveryAttemptResponse = typeof EventDeliveryAttemptResponseSchema.infer

export const FilterStringSchema = scope({
  FilterStringSchema: [
    {
      '$eq?': ['string | null', '@', 'The field must be equal to the provided value.'],
      '$ne?': ['string | null', '@', 'The field must not be equal to the provided value.'],
      '$in?': ['string[] | null', '@', 'The field must be in the provided list of values.'],
      '$nin?': ['string[] | null', '@', 'The field must not be in the provided list of values.'],
      '$like?': ['string | null', '@', 'The field must match the provided value.'],
      '$nlike?': ['string | null', '@', 'The field must not match the provided value.'],
      '$ilike?': ['string | null', '@', 'The field must match the provided value, ignoring case.'],
      '$nilike?': [
        'string | null',
        '@',
        'The field must not match the provided value, ignoring case.',
      ],
      '$gt?': ['string | null', '@', 'The field must be greater than the provided value.'],
      '$gte?': [
        'string | null',
        '@',
        'The field must be greater than or equal to the provided value.',
      ],
      '$lt?': ['string | null', '@', 'The field must be less than the provided value.'],
      '$lte?': [
        'string | null',
        '@',
        'The field must be less than or equal to the provided value.',
      ],
      '$and?': [
        'FilterStringSchema[] | null',
        '@',
        'Provide a list of filters to be combined with a logical AND.',
      ],
      '$or?': [
        'FilterStringSchema[] | null',
        '@',
        'Provide a list of filters to be combined with a logical OR.',
      ],
    },
    '@',
    'A filter for a string field.',
  ],
}).export().FilterStringSchema

export type FilterString = typeof FilterStringSchema.infer

export const FeatureManualUnitCostSchema = type({
  type: "'manual'",
  amount: NumericSchema.describe('Fixed per-unit cost amount in USD.'),
}).describe('A fixed per-unit cost amount.')

export type FeatureManualUnitCost = typeof FeatureManualUnitCostSchema.infer

export const FeatureLLMUnitCostPricingSchema = type({
  inputPerToken: NumericSchema.describe('Cost per input token in USD.'),
  outputPerToken: NumericSchema.describe('Cost per output token in USD.'),
  'cacheReadPerToken?': NumericSchema.describe('Cost per cache read token in USD.'),
  'reasoningPerToken?': NumericSchema.describe('Cost per reasoning token in USD.'),
  'cacheWritePerToken?': NumericSchema.describe('Cost per cache write token in USD.'),
}).describe('Resolved per-token pricing from the LLM cost database.')

export type FeatureLLMUnitCostPricing = typeof FeatureLLMUnitCostPricingSchema.infer

export const FeatureLLMUnitCostSchema = type({
  type: "'llm'",
  'providerProperty?': type('string').describe(
    'Meter group-by property that holds the LLM provider.\nUse this when the meter has a group-by dimension for provider.\nMutually exclusive with `provider`.',
  ),
  'provider?': type('string').describe(
    'Static LLM provider value (e.g., "openai", "anthropic").\nUse this when the feature tracks a single provider.\nMutually exclusive with `providerProperty`.',
  ),
  'modelProperty?': type('string').describe(
    'Meter group-by property that holds the model ID.\nUse this when the meter has a group-by dimension for model.\nMutually exclusive with `model`.',
  ),
  'model?': type('string').describe(
    'Static model ID value (e.g., "gpt-4", "claude-3-5-sonnet").\nUse this when the feature tracks a single model.\nMutually exclusive with `modelProperty`.',
  ),
  'tokenTypeProperty?': type('string').describe(
    'Meter group-by property that holds the token type.\nUse this when the meter has a group-by dimension for token type.\nMutually exclusive with `tokenType`.',
  ),
  'tokenType?': type('string').describe(
    'Static token type value.\nUse this when the feature tracks a single token type (e.g., only input tokens).\nExpected values: input, output, cache_read, reasoning, cache_write, request, response.\n`request` is an alias for `input`, `response` is an alias for `output`.\nMutually exclusive with `tokenTypeProperty`.',
  ),
  'pricing?': FeatureLLMUnitCostPricingSchema.describe(
    "Resolved per-token pricing from the LLM cost database.\nOnly populated in responses when the feature's meter group-by filters\nspecify exact provider and model values.",
  ),
}).describe(
  'LLM cost lookup configuration.\nMaps meter group-by dimensions to LLM cost database fields.',
)

export type FeatureLLMUnitCost = typeof FeatureLLMUnitCostSchema.infer

export const FeatureUnitCostSchema = type(
  type(FeatureManualUnitCostSchema).and({ type: "'manual'" }),
)
  .or(type(FeatureLLMUnitCostSchema).and({ type: "'llm'" }))
  .describe(
    'Per-unit cost configuration for a feature.\nEither a fixed manual amount or a dynamic LLM cost lookup.',
  )

export type FeatureUnitCost = typeof FeatureUnitCostSchema.infer

export const FeatureSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was archived.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A key is a unique string that is used to identify a resource.'),
  name: 'string',
  'metadata?': MetadataSchema,
  'meterSlug?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A key is a unique string that is used to identify a resource.'),
  'meterGroupByFilters?': type({ '[string]': 'string' }).describe(
    'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
  ),
  'advancedMeterGroupByFilters?': type({ '[string]': FilterStringSchema }).describe(
    'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
  ),
  'unitCost?': FeatureUnitCostSchema.describe(
    'Optional per-unit cost configuration.\nUse "manual" for a fixed per-unit cost, or "llm" to look up cost\nfrom the LLM cost database based on meter group-by properties.',
  ),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Readonly unique ULID identifier.'),
}).describe(
  'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
)

export type Feature = typeof FeatureSchema.infer

export const FeatureCreateInputsSchema = type({
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A key is a unique string that is used to identify a resource.'),
  name: 'string',
  'metadata?': MetadataSchema,
  'meterSlug?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A key is a unique string that is used to identify a resource.'),
  'meterGroupByFilters?': type({ '[string]': 'string' }).describe(
    'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
  ),
  'advancedMeterGroupByFilters?': type({ '[string]': FilterStringSchema }).describe(
    'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
  ),
  'unitCost?': FeatureUnitCostSchema.describe(
    'Optional per-unit cost configuration.\nUse "manual" for a fixed per-unit cost, or "llm" to look up cost\nfrom the LLM cost database based on meter group-by properties.',
  ),
}).describe(
  'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
)

export type FeatureCreateInputs = typeof FeatureCreateInputsSchema.infer

export const FeatureMetaSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Unique identifier of a feature.'),
  key: type('string').describe(
    "The key is an immutable unique identifier of the feature used throughout the API,\nfor example when interacting with a subject's entitlements.",
  ),
}).describe(
  'Limited representation of a feature resource which includes only its unique identifiers (id, key).',
)

export type FeatureMeta = typeof FeatureMetaSchema.infer

export const FeatureOrderBySchema = type(
  "'id' | 'key' | 'name' | 'createdAt' | 'updatedAt'",
).describe('Order by options for features.')

export type FeatureOrderBy = typeof FeatureOrderBySchema.infer

export const FeaturePaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(FeatureSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type FeaturePaginatedResponse = typeof FeaturePaginatedResponseSchema.infer

export const FeatureUnitCostTypeSchema = type("'llm' | 'manual'").describe('The type of unit cost.')

export type FeatureUnitCostType = typeof FeatureUnitCostTypeSchema.infer

export const FilterBooleanSchema = type({
  '$eq?': type('boolean | null').describe('The field must be equal to the provided value.'),
}).describe('A filter for a boolean field.')

export type FilterBoolean = typeof FilterBooleanSchema.infer

export const FilterFloatSchema = scope({
  FilterFloatSchema: [
    {
      '$eq?': ['number | null', '@', 'The field must be equal to the provided value.'],
      '$ne?': ['number | null', '@', 'The field must not be equal to the provided value.'],
      '$gt?': ['number | null', '@', 'The field must be greater than the provided value.'],
      '$gte?': [
        'number | null',
        '@',
        'The field must be greater than or equal to the provided value.',
      ],
      '$lt?': ['number | null', '@', 'The field must be less than the provided value.'],
      '$lte?': [
        'number | null',
        '@',
        'The field must be less than or equal to the provided value.',
      ],
      '$and?': [
        'FilterFloatSchema[] | null',
        '@',
        'Provide a list of filters to be combined with a logical AND.',
      ],
      '$or?': [
        'FilterFloatSchema[] | null',
        '@',
        'Provide a list of filters to be combined with a logical OR.',
      ],
    },
    '@',
    'A filter for a float field.',
  ],
}).export().FilterFloatSchema

export type FilterFloat = typeof FilterFloatSchema.infer

export const FilterIDExactSchema = type({
  '$in?': type(
    type(
      type('string')
        .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
    ).array(),
  )
    .or('null')
    .describe('The field must be in the provided list of values.'),
}).describe('A filter for a ID (ULID) field allowing only equality or inclusion.')

export type FilterIDExact = typeof FilterIDExactSchema.infer

export const FilterIntegerSchema = scope({
  FilterIntegerSchema: [
    {
      '$eq?': ['number.integer | null', '@', 'The field must be equal to the provided value.'],
      '$ne?': ['number.integer | null', '@', 'The field must not be equal to the provided value.'],
      '$gt?': ['number.integer | null', '@', 'The field must be greater than the provided value.'],
      '$gte?': [
        'number.integer | null',
        '@',
        'The field must be greater than or equal to the provided value.',
      ],
      '$lt?': ['number.integer | null', '@', 'The field must be less than the provided value.'],
      '$lte?': [
        'number.integer | null',
        '@',
        'The field must be less than or equal to the provided value.',
      ],
      '$and?': [
        'FilterIntegerSchema[] | null',
        '@',
        'Provide a list of filters to be combined with a logical AND.',
      ],
      '$or?': [
        'FilterIntegerSchema[] | null',
        '@',
        'Provide a list of filters to be combined with a logical OR.',
      ],
    },
    '@',
    'A filter for an integer field.',
  ],
}).export().FilterIntegerSchema

export type FilterInteger = typeof FilterIntegerSchema.infer

export const FilterTimeSchema = scope({
  FilterTimeSchema: [
    {
      '$gt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The field must be greater than the provided value.'),
      '$gte?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The field must be greater than or equal to the provided value.'),
      '$lt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The field must be less than the provided value.'),
      '$lte?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The field must be less than or equal to the provided value.'),
      '$and?': [
        'FilterTimeSchema[] | null',
        '@',
        'Provide a list of filters to be combined with a logical AND.',
      ],
      '$or?': [
        'FilterTimeSchema[] | null',
        '@',
        'Provide a list of filters to be combined with a logical OR.',
      ],
    },
    '@',
    'A filter for a time field.',
  ],
}).export().FilterTimeSchema

export type FilterTime = typeof FilterTimeSchema.infer

export const ForbiddenProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The server understood the request but refuses to authorize it.',
)

export type ForbiddenProblemResponse = typeof ForbiddenProblemResponseSchema.infer

export const GatewayTimeoutProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The server, while acting as a gateway or proxy, did not receive a timely response from an upstream server it needed to access in order to complete the request.',
)

export type GatewayTimeoutProblemResponse = typeof GatewayTimeoutProblemResponseSchema.infer

export const GrantUsageRecordSchema = type({
  grantId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The id of the grant'),
  usage: type('number').describe('The usage in the period'),
}).describe('Usage Record')

export type GrantUsageRecord = typeof GrantUsageRecordSchema.infer

export const GrantBurnDownHistorySegmentSchema = type({
  period: PeriodSchema.describe('The period of the segment.'),
  usage: type('number').describe('The total usage of the grant in the period.'),
  overage: type('number').describe("Overuse that wasn't covered by grants."),
  balanceAtStart: type('number').describe('entitlement balance at the start of the period.'),
  grantBalancesAtStart: type({ '[string]': 'number' }).describe(
    'The balance breakdown of each active grant at the start of the period: GrantID: Balance',
  ),
  balanceAtEnd: type('number').describe('The entitlement balance at the end of the period.'),
  grantBalancesAtEnd: type({ '[string]': 'number' }).describe(
    'The balance breakdown of each active grant at the end of the period: GrantID: Balance',
  ),
  grantUsages: type(GrantUsageRecordSchema)
    .array()
    .describe('Which grants were actually burnt down in the period and by what amount.'),
}).describe(
  'A segment of the grant burn down history.\n\nA given segment represents the usage of a grant between events that changed either the grant burn down priority order or the usag period.',
)

export type GrantBurnDownHistorySegment = typeof GrantBurnDownHistorySegmentSchema.infer

export const GrantOrderBySchema = type("'id' | 'createdAt' | 'updatedAt'").describe(
  'Order by options for grants.',
)

export type GrantOrderBy = typeof GrantOrderBySchema.infer

export const GrantPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(EntitlementGrantSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type GrantPaginatedResponse = typeof GrantPaginatedResponseSchema.infer

export const GrantV2PaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(EntitlementGrantV2Schema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type GrantV2PaginatedResponse = typeof GrantV2PaginatedResponseSchema.infer

export const IDResourceSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
}).describe('IDResource is a resouce with an ID.')

export type IDResource = typeof IDResourceSchema.infer

export const IngestEventsBodySchema = type(EventSchema)
  .or(type(EventSchema).array())
  .describe('The body of the events request.\nEither a single event or a batch of events.')

export type IngestEventsBody = typeof IngestEventsBodySchema.infer

export const IngestedEventSchema = type({
  event: EventSchema.describe('The original event ingested.'),
  'customerId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The customer ID if the event is associated with a customer.'),
  'validationError?': type('string').describe(
    'The validation error if the event failed validation.',
  ),
  ingestedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the event was ingested.'),
  storedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the event was stored.'),
}).describe('An ingested event with optional validation error.')

export type IngestedEvent = typeof IngestedEventSchema.infer

export const IngestedEventCursorPaginatedResponseSchema = type({
  items: type(type(IngestedEventSchema).array())
    .and(type('unknown[] <= 100'))
    .describe('The items in the response.'),
  'nextCursor?': type('string').describe('The cursor of the last item in the list.'),
}).describe('A response for cursor pagination.')

export type IngestedEventCursorPaginatedResponse =
  typeof IngestedEventCursorPaginatedResponseSchema.infer

export const InternalServerErrorProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The server encountered an unexpected condition that prevented it from fulfilling the request.',
)

export type InternalServerErrorProblemResponse =
  typeof InternalServerErrorProblemResponseSchema.infer

export const InvoiceTypeSchema = type("'standard' | 'credit_note'").describe(
  'InvoiceType represents the type of invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.',
)

export type InvoiceType = typeof InvoiceTypeSchema.infer

export const InvoiceDocumentRefSchema = CreditNoteOriginalInvoiceRefSchema.describe(
  'InvoiceDocumentRef is used to describe a reference to an existing document (invoice).',
)

export type InvoiceDocumentRef = typeof InvoiceDocumentRefSchema.infer

export const InvoiceTotalsSchema = type({
  amount: NumericSchema.describe(
    'The total value of the line before taxes, discounts and commitments.',
  ),
  chargesTotal: NumericSchema.describe(
    'The amount of value of the line that are due to additional charges.',
  ),
  discountsTotal: NumericSchema.describe(
    'The amount of value of the line that are due to discounts.',
  ),
  creditsTotal: NumericSchema.describe('The amount of value of the line that are due to credits.'),
  taxesInclusiveTotal: NumericSchema.describe(
    'The total amount of taxes that are included in the line.',
  ),
  taxesExclusiveTotal: NumericSchema.describe(
    'The total amount of taxes that are added on top of amount from the line.',
  ),
  taxesTotal: NumericSchema.describe('The total amount of taxes for this line.'),
  total: NumericSchema.describe(
    'The total amount value of the line after taxes, discounts and commitments.',
  ),
}).describe('Totals contains the summaries of all calculations for the invoice.')

export type InvoiceTotals = typeof InvoiceTotalsSchema.infer

export const InvoiceStatusSchema = type(
  "'gathering' | 'draft' | 'issuing' | 'issued' | 'payment_processing' | 'overdue' | 'paid' | 'uncollectible' | 'voided'",
).describe('InvoiceStatus describes the status of an invoice.')

export type InvoiceStatus = typeof InvoiceStatusSchema.infer

export const InvoiceAvailableActionDetailsSchema = type({
  resultingState: type('string').describe(
    'The state the invoice will reach if the action is activated and\nall intermediate steps are successful.\n\nFor example advancing a draft_created invoice will result in a draft_manual_approval_needed invoice.',
  ),
}).describe(
  'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\nnon-gathering invoices.',
)

export type InvoiceAvailableActionDetails = typeof InvoiceAvailableActionDetailsSchema.infer

export const InvoiceAvailableActionInvoiceDetailsSchema = type({}).describe(
  'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\ngathering invoices.',
)

export type InvoiceAvailableActionInvoiceDetails =
  typeof InvoiceAvailableActionInvoiceDetailsSchema.infer

export const InvoiceAvailableActionsSchema = type({
  'advance?': InvoiceAvailableActionDetailsSchema.describe(
    'Advance the invoice to the next status.',
  ),
  'approve?': InvoiceAvailableActionDetailsSchema.describe(
    'Approve an invoice that requires manual approval.',
  ),
  'delete?': InvoiceAvailableActionDetailsSchema.describe(
    'Delete the invoice (only non-issued invoices can be deleted).',
  ),
  'retry?': InvoiceAvailableActionDetailsSchema.describe(
    'Retry an invoice issuing step that failed.',
  ),
  'snapshotQuantities?': InvoiceAvailableActionDetailsSchema.describe(
    'Snapshot quantities for usage based line items.',
  ),
  'void?': InvoiceAvailableActionDetailsSchema.describe('Void an already issued invoice.'),
  'invoice?': InvoiceAvailableActionInvoiceDetailsSchema.describe('Invoice a gathering invoice'),
}).describe('InvoiceAvailableActions represents the actions that can be performed on the invoice.')

export type InvoiceAvailableActions = typeof InvoiceAvailableActionsSchema.infer

export const InvoiceStatusDetailsSchema = type({
  immutable: type('boolean').describe('Is the invoice editable?'),
  failed: type('boolean').describe('Is the invoice in a failed state?'),
  extendedStatus: type('string').describe('Extended status information for the invoice.'),
  availableActions: InvoiceAvailableActionsSchema.describe(
    'The actions that can be performed on the invoice.',
  ),
}).describe(
  'InvoiceStatusDetails represents the details of the invoice status.\n\nAPI users are encouraged to rely on the immutable/failed/avaliableActions fields to determine\nthe next steps of the invoice instead of the extendedStatus field.',
)

export type InvoiceStatusDetails = typeof InvoiceStatusDetailsSchema.infer

export const InvoiceWorkflowSettingsSchema = type({
  'apps?': BillingProfileAppsOrReferenceSchema.describe(
    "The apps that will be used to orchestrate the invoice's workflow.",
  ),
  sourceBillingProfileId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'sourceBillingProfileID is the billing profile on which the workflow was based on.\n\nThe profile is snapshotted on invoice creation, after which it can be altered independently\nof the profile itself.',
    ),
  workflow: BillingWorkflowSchema.describe('The workflow details used by this invoice.'),
}).describe(
  "InvoiceWorkflowSettings represents the workflow settings used by the invoice.\n\nThis is a clone of the billing profile's workflow settings at the time of invoice creation\nwith customer overrides considered.",
)

export type InvoiceWorkflowSettings = typeof InvoiceWorkflowSettingsSchema.infer

export const InvoiceLineManagedBySchema = type("'subscription' | 'system' | 'manual'").describe(
  'InvoiceLineManagedBy specifies who manages the line.',
)

export type InvoiceLineManagedBy = typeof InvoiceLineManagedBySchema.infer

export const InvoiceLineStatusSchema = type("'valid' | 'detailed' | 'split'").describe(
  'Line status specifies the status of the line.',
)

export type InvoiceLineStatus = typeof InvoiceLineStatusSchema.infer

export const InvoiceLineAppExternalIdsSchema = type({
  'invoicing?': type('string').describe(
    'The external ID of the invoice in the invoicing app if available.',
  ),
  'tax?': type('string').describe('The external ID of the invoice in the tax app if available.'),
}).describe(
  'InvoiceLineAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
)

export type InvoiceLineAppExternalIds = typeof InvoiceLineAppExternalIdsSchema.infer

export const InvoiceLineAmountDiscountSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ID of the charge or discount.'),
  reason: BillingDiscountReasonSchema.describe('Reason code.'),
  'description?': type('string').describe('Text description as to why the discount was applied.'),
  'externalIds?': InvoiceLineAppExternalIdsSchema.describe(
    'External IDs of the invoice in other apps such as Stripe.',
  ),
  amount: NumericSchema.describe('Fixed discount amount to apply (calculated if percent present).'),
}).describe(
  'InvoiceLineAmountDiscount represents an amount deducted from the line, and will be applied before taxes.',
)

export type InvoiceLineAmountDiscount = typeof InvoiceLineAmountDiscountSchema.infer

export const InvoiceLineUsageDiscountSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ID of the charge or discount.'),
  reason: BillingDiscountReasonSchema.describe('Reason code.'),
  'description?': type('string').describe('Text description as to why the discount was applied.'),
  'externalIds?': InvoiceLineAppExternalIdsSchema.describe(
    'External IDs of the invoice in other apps such as Stripe.',
  ),
  quantity: NumericSchema.describe('The usage to apply.'),
  'preLinePeriodQuantity?': NumericSchema.describe(
    'The usage discount already applied to the previous split lines.\n\nOnly set if progressive billing is enabled and the line is a split line.',
  ),
}).describe(
  'InvoiceLineUsageDiscount represents an usage-based discount applied to the line.\n\nThe deduction is done before the pricing algorithm is applied.',
)

export type InvoiceLineUsageDiscount = typeof InvoiceLineUsageDiscountSchema.infer

export const InvoiceLineDiscountsSchema = type({
  'amount?': type(InvoiceLineAmountDiscountSchema)
    .array()
    .describe(
      'Amount based discounts applied to the line.\n\nAmount based discounts are deduced from the total price of the line.',
    ),
  'usage?': type(InvoiceLineUsageDiscountSchema)
    .array()
    .describe(
      'Usage based discounts applied to the line.\n\nUsage based discounts are deduced from the usage of the line before price calculations are applied.',
    ),
}).describe('InvoiceLineDiscounts represents the discounts applied to the invoice line by type.')

export type InvoiceLineDiscounts = typeof InvoiceLineDiscountsSchema.infer

export const InvoiceLineCreditAllocationSchema = type({
  amount: NumericSchema.describe('Amount allocated from credits.'),
  'description?': type('string').describe('Text description as to why the credit was allocated.'),
}).describe(
  'InvoiceLineCreditAllocation represents a credit amount allocated to the line before taxes are applied.',
)

export type InvoiceLineCreditAllocation = typeof InvoiceLineCreditAllocationSchema.infer

export const InvoiceReferenceSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The ID of the invoice.'),
  'number?': InvoiceNumberSchema.describe('The number of the invoice.'),
}).describe('Reference to an invoice.')

export type InvoiceReference = typeof InvoiceReferenceSchema.infer

export const InvoiceLineTaxBehaviorSchema = type("'inclusive' | 'exclusive'").describe(
  'InvoiceLineTaxBehavior details how the tax item is applied to the base amount.\n\nInclusive means the tax is included in the base amount.\nExclusive means the tax is added to the base amount.',
)

export type InvoiceLineTaxBehavior = typeof InvoiceLineTaxBehaviorSchema.infer

export const InvoiceLineTaxItemSchema = type({
  'config?': TaxConfigSchema.describe('Tax provider configuration.'),
  'percent?': PercentageSchema.describe(
    'Percent defines the percentage set manually or determined from\nthe rate key (calculated if rate present). A nil percent implies that\nthis tax combo is **exempt** from tax.")',
  ),
  'surcharge?': NumericSchema.describe(
    'Some countries require an additional surcharge (calculated if rate present).',
  ),
  'behavior?': InvoiceLineTaxBehaviorSchema.describe(
    'Is the tax item inclusive or exclusive of the base amount.',
  ),
}).describe('TaxConfig stores the configuration for a tax line relative to an invoice line.')

export type InvoiceLineTaxItem = typeof InvoiceLineTaxItemSchema.infer

export const InvoiceLineSubscriptionReferenceSchema = type({
  subscription: IDResourceSchema.describe('The subscription.'),
  phase: IDResourceSchema.describe('The phase of the subscription.'),
  item: IDResourceSchema.describe('The item this line is related to.'),
  billingPeriod: PeriodSchema.describe(
    "The billing period of the subscription. In case the subscription item's billing period is different\nfrom the subscription's billing period, this field will contain the billing period of the subscription itself.\n\nFor example, in case of:\n- A monthly billed subscription anchored to 2025-01-01\n- A subscription item billed daily\n\nAn example line would have the period of 2025-01-02 to 2025-01-03 as the item is billed daily, but the subscription's billing period\nwill be 2025-01-01 to 2025-01-31.",
  ),
}).describe(
  'InvoiceLineSubscriptionReference contains the references to the subscription that this line is related to.',
)

export type InvoiceLineSubscriptionReference = typeof InvoiceLineSubscriptionReferenceSchema.infer

export const InvoiceDetailedLineRateCardSchema = type({
  'taxConfig?': TaxConfigSchema.describe(
    'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
  ),
  price: type(FlatPriceWithPaymentTermSchema)
    .or('null')
    .describe('The price of the rate card.\nWhen null, the feature or service is free.'),
  'quantity?': NumericSchema.describe('Quantity of the item being sold.\n\nDefault: 1'),
  'discounts?': BillingDiscountsSchema.describe('The discounts that are applied to the line.'),
}).describe('InvoiceDetailedLineRateCard represents the rate card (intent) for a flat fee line.')

export type InvoiceDetailedLineRateCard = typeof InvoiceDetailedLineRateCardSchema.infer

export const InvoiceDetailedLineCostCategorySchema = type("'regular' | 'commitment'").describe(
  'InvoiceDetailedLineCostCategory determines if the flat fee is a regular fee due to use due to a\ncommitment.',
)

export type InvoiceDetailedLineCostCategory = typeof InvoiceDetailedLineCostCategorySchema.infer

export const InvoiceDetailedLineSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ID of the line.'),
  managedBy: InvoiceLineManagedBySchema.describe(
    'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
  ),
  status: InvoiceLineStatusSchema.describe(
    'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
  ),
  'discounts?': InvoiceLineDiscountsSchema.describe(
    "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
  ),
  'creditAllocations?': type(InvoiceLineCreditAllocationSchema)
    .array()
    .describe(
      'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
    ),
  'invoice?': InvoiceReferenceSchema.describe('The invoice this item belongs to.'),
  currency: CurrencyCodeSchema.describe('The currency of this line.'),
  'taxes?': type(InvoiceLineTaxItemSchema).array().describe('Taxes applied to the invoice totals.'),
  'taxConfig?': TaxConfigSchema.describe('Tax config specify the tax configuration for this line.'),
  totals: InvoiceTotalsSchema.describe('Totals for this line.'),
  period: PeriodSchema.describe(
    'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  ),
  'externalIds?': InvoiceLineAppExternalIdsSchema.describe(
    'External IDs of the invoice in other apps such as Stripe.',
  ),
  'subscription?': InvoiceLineSubscriptionReferenceSchema.describe(
    'Subscription are the references to the subscritpions that this line is related to.',
  ),
  invoiceAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this line item should be invoiced.'),
  type: type("'flat_fee'").describe('Type of the line.'),
  'perUnitAmount?': NumericSchema.describe('Price of the item being sold.'),
  'paymentTerm?': PricePaymentTermSchema.describe('Payment term of the line.'),
  'quantity?': NumericSchema.describe('Quantity of the item being sold.'),
  'rateCard?': InvoiceDetailedLineRateCardSchema.describe(
    'The rate card that is used for this line.',
  ),
  'category?': InvoiceDetailedLineCostCategorySchema.describe('Category of the flat fee.'),
}).describe(
  'InvoiceDetailedLine represents a line item that is sold to the customer as a manually added fee.',
)

export type InvoiceDetailedLine = typeof InvoiceDetailedLineSchema.infer

export const InvoiceUsageBasedRateCardSchema = type({
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature the customer is entitled to use.'),
  'taxConfig?': TaxConfigSchema.describe(
    'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
  ),
  price: type(RateCardUsageBasedPriceSchema)
    .or('null')
    .describe('The price of the rate card.\nWhen null, the feature or service is free.'),
  'discounts?': BillingDiscountsSchema.describe('The discounts that are applied to the line.'),
}).describe('InvoiceUsageBasedRateCard represents the rate card (intent) for an usage-based line.')

export type InvoiceUsageBasedRateCard = typeof InvoiceUsageBasedRateCardSchema.infer

export const InvoiceLineSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ID of the line.'),
  managedBy: InvoiceLineManagedBySchema.describe(
    'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
  ),
  status: InvoiceLineStatusSchema.describe(
    'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
  ),
  'discounts?': InvoiceLineDiscountsSchema.describe(
    "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
  ),
  'creditAllocations?': type(InvoiceLineCreditAllocationSchema)
    .array()
    .describe(
      'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
    ),
  'invoice?': InvoiceReferenceSchema.describe('The invoice this item belongs to.'),
  currency: CurrencyCodeSchema.describe('The currency of this line.'),
  'taxes?': type(InvoiceLineTaxItemSchema).array().describe('Taxes applied to the invoice totals.'),
  'taxConfig?': TaxConfigSchema.describe('Tax config specify the tax configuration for this line.'),
  totals: InvoiceTotalsSchema.describe('Totals for this line.'),
  period: PeriodSchema.describe(
    'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  ),
  invoiceAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this line item should be invoiced.'),
  'externalIds?': InvoiceLineAppExternalIdsSchema.describe(
    'External IDs of the invoice in other apps such as Stripe.',
  ),
  'subscription?': InvoiceLineSubscriptionReferenceSchema.describe(
    'Subscription are the references to the subscritpions that this line is related to.',
  ),
  type: type("'usage_based'").describe('Type of the line.'),
  'price?': RateCardUsageBasedPriceSchema.describe('Price of the usage-based item being sold.'),
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature that the usage is based on.'),
  'children?': type(InvoiceDetailedLineSchema)
    .array()
    .describe('The lines detailing the item or service sold.'),
  'rateCard?': InvoiceUsageBasedRateCardSchema.describe(
    'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
  ),
  'quantity?': NumericSchema.describe(
    'The quantity of the item being sold.\n\nAny usage discounts applied previously are deducted from this quantity.',
  ),
  'meteredQuantity?': NumericSchema.describe(
    'The quantity of the item that has been metered for the period before any discounts were applied.',
  ),
  'preLinePeriodQuantity?': NumericSchema.describe(
    "The quantity of the item used before this line's period.\n\nIt is non-zero in case of progressive billing, when this shows how much of the usage was already billed.\n\nAny usage discounts applied previously are deducted from this quantity.",
  ),
  'meteredPreLinePeriodQuantity?': NumericSchema.describe(
    "The metered quantity of the item used in before this line's period without any discounts applied.\n\nIt is non-zero in case of progressive billing, when this shows how much of the usage was already billed.",
  ),
}).describe(
  'InvoiceUsageBasedLine represents a line item that is sold to the customer based on usage.',
)

export type InvoiceLine = typeof InvoiceLineSchema.infer

export const PaymentTermInstantSchema = type({
  type: type("'instant'").describe('Type of terms to be applied.'),
  'detail?': type('string').describe('Text detail of the chosen payment terms.'),
  'notes?': type('string').describe('Description of the conditions for payment.'),
}).describe('PaymentTermInstant defines the terms for payment on receipt of invoice.')

export type PaymentTermInstant = typeof PaymentTermInstantSchema.infer

export const PaymentDueDateSchema = type({
  dueAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the payment is due.'),
  'notes?': type('string').describe('Other details to take into account for the due date.'),
  amount: NumericSchema.describe('How much needs to be paid by the date.'),
  'percent?': PercentageSchema.describe('Percentage of the total that should be paid by the date.'),
  'currency?': CurrencyCodeSchema.describe(
    "If different from the parent document's base currency.",
  ),
}).describe('PaymentDueDate contains an amount that should be paid by the given date.')

export type PaymentDueDate = typeof PaymentDueDateSchema.infer

export const PaymentTermDueDateSchema = type({
  type: type("'due_date'").describe('Type of terms to be applied.'),
  'detail?': type('string').describe('Text detail of the chosen payment terms.'),
  'notes?': type('string').describe('Description of the conditions for payment.'),
  dueAt: type(type(PaymentDueDateSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('When the payment is due.'),
}).describe('PaymentTermDueDate defines the terms for payment on a specific date.')

export type PaymentTermDueDate = typeof PaymentTermDueDateSchema.infer

export const PaymentTermsSchema = type(PaymentTermInstantSchema)
  .or(PaymentTermDueDateSchema)
  .describe('PaymentTerms defines the terms for payment.')

export type PaymentTerms = typeof PaymentTermsSchema.infer

export const InvoicePaymentTermsSchema = type({
  'terms?': PaymentTermsSchema.describe('The terms of payment for the invoice.'),
}).describe('Payment contains details as to how the invoice should be paid.')

export type InvoicePaymentTerms = typeof InvoicePaymentTermsSchema.infer

export const ValidationIssueSeveritySchema = type("'critical' | 'warning'").describe(
  'ValidationIssueSeverity describes the severity of a validation issue.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
)

export type ValidationIssueSeverity = typeof ValidationIssueSeveritySchema.infer

export const ValidationIssueSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ID of the charge or discount.'),
  severity: ValidationIssueSeveritySchema.describe('The severity of the issue.'),
  'field?': type('string').describe(
    'The field that the issue is related to, if available in JSON path format.',
  ),
  'code?': type('string').describe('Machine indentifiable code for the issue, if available.'),
  component: type('string').describe('Component reporting the issue.'),
  message: type('string').describe('A human-readable description of the issue.'),
  'metadata?': MetadataSchema.describe('Additional context for the issue.'),
}).describe(
  'ValidationIssue captures any validation issues related to the invoice.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
)

export type ValidationIssue = typeof ValidationIssueSchema.infer

export const InvoiceAppExternalIdsSchema = type({
  'invoicing?': type('string').describe(
    'The external ID of the invoice in the invoicing app if available.',
  ),
  'tax?': type('string').describe('The external ID of the invoice in the tax app if available.'),
  'payment?': type('string').describe(
    'The external ID of the invoice in the payment app if available.',
  ),
}).describe(
  'InvoiceAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
)

export type InvoiceAppExternalIds = typeof InvoiceAppExternalIdsSchema.infer

export const InvoiceSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  type: InvoiceTypeSchema.describe(
    'Type of the invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.\n\nSupported types:\n- standard: A regular commercial invoice document between a supplier and customer.\n- credit_note: Reflects a refund either partial or complete of the preceding document. A credit note effectively *extends* the previous document.',
  ),
  supplier: BillingPartySchema.describe('The taxable entity supplying the goods or services.'),
  customer: BillingInvoiceCustomerExtendedDetailsSchema.describe(
    'Legal entity receiving the goods or services.',
  ),
  number: InvoiceNumberSchema.describe(
    "Number specifies the human readable key used to reference this Invoice.\n\nThe invoice number can change in the draft phases, as we are allocating temporary draft\ninvoice numbers, but it's final as soon as the invoice gets finalized (issued state).\n\nPlease note that the number is (depending on the upstream settings) either unique for the\nwhole organization or unique for the customer, or in multi (stripe) account setups unique for the\naccount.",
  ),
  currency: CurrencyCodeSchema.describe(
    'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
  ),
  'preceding?': type(InvoiceDocumentRefSchema)
    .array()
    .describe(
      'Key information regarding previous invoices and potentially details as to why they were corrected.',
    ),
  totals: InvoiceTotalsSchema.describe(
    'Summary of all the invoice totals, including taxes (calculated).',
  ),
  status: InvoiceStatusSchema.describe(
    'The status of the invoice.\n\nThis field only conatins a simplified status, for more detailed information use the statusDetails field.',
  ),
  statusDetails: InvoiceStatusDetailsSchema.describe('The details of the current invoice status.'),
  'issuedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the invoice was issued.\n\nDepending on the status of the invoice this can mean multiple things:\n- draft, gathering: The time the invoice will be issued based on the workflow settings.\n- issued: The time the invoice was issued.',
  ),
  'draftUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time until the invoice is in draft status.\n\nOn draft invoice creation it is calculated from the workflow settings.\n\nIf manual approval is required, the draftUntil time is set.',
  ),
  'quantitySnapshotedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the quantity snapshots on the invoice lines were taken.'),
  'collectionAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the invoice will be/has been collected.'),
  'dueAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Due time of the fulfillment of the invoice (if available).'),
  'period?': PeriodSchema.describe(
    "The period the invoice covers. If the invoice has no line items, it's not set.",
  ),
  'voidedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the invoice was voided.\n\nIf the invoice was voided, this field will be set to the time the invoice was voided.',
  ),
  'sentToCustomerAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the invoice was sent to customer.'),
  workflow: InvoiceWorkflowSettingsSchema.describe(
    'The workflow associated with the invoice.\n\nIt is always a snapshot of the workflow settings at the time of invoice creation. The\nfield is optional as it should be explicitly requested with expand options.',
  ),
  'lines?': type(InvoiceLineSchema)
    .array()
    .describe('List of invoice lines representing each of the items sold to the customer.'),
  'payment?': InvoicePaymentTermsSchema.describe(
    'Information on when, how, and to whom the invoice should be paid.',
  ),
  'validationIssues?': type(ValidationIssueSchema)
    .array()
    .describe('Validation issues reported by the invoice workflow.'),
  'externalIds?': InvoiceAppExternalIdsSchema.describe(
    'External IDs of the invoice in other apps such as Stripe.',
  ),
}).describe('Invoice represents an invoice in the system.')

export type Invoice = typeof InvoiceSchema.infer

export const InvoiceDiscountBaseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ID of the charge or discount.'),
  reason: BillingDiscountReasonSchema.describe('Reason code.'),
  'description?': type('string').describe('Text description as to why the discount was applied.'),
  'externalIds?': InvoiceLineAppExternalIdsSchema.describe(
    'External IDs of the invoice in other apps such as Stripe.',
  ),
}).describe(
  'InvoiceDiscountBase represents a charge or discount that can be applied to a line or the entire invoice.',
)

export type InvoiceDiscountBase = typeof InvoiceDiscountBaseSchema.infer

export const InvoiceExpandSchema = type("'lines' | 'preceding' | 'workflow.apps'").describe(
  'InvoiceExpand specifies the parts of the invoice to expand in the list output.',
)

export type InvoiceExpand = typeof InvoiceExpandSchema.infer

export const InvoiceLineTypesSchema = type("'flat_fee' | 'usage_based'").describe(
  'LineTypes represents the different types of lines that can be used in an invoice.',
)

export type InvoiceLineTypes = typeof InvoiceLineTypesSchema.infer

export const InvoiceLineBaseSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ID of the line.'),
  type: InvoiceLineTypesSchema.describe(
    "Type of the line.\n\nA line's type cannot be changed after creation.",
  ),
  managedBy: InvoiceLineManagedBySchema.describe(
    'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
  ),
  status: InvoiceLineStatusSchema.describe(
    'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
  ),
  'discounts?': InvoiceLineDiscountsSchema.describe(
    "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
  ),
  'creditAllocations?': type(InvoiceLineCreditAllocationSchema)
    .array()
    .describe(
      'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
    ),
  'invoice?': InvoiceReferenceSchema.describe('The invoice this item belongs to.'),
  currency: CurrencyCodeSchema.describe('The currency of this line.'),
  'taxes?': type(InvoiceLineTaxItemSchema).array().describe('Taxes applied to the invoice totals.'),
  'taxConfig?': TaxConfigSchema.describe('Tax config specify the tax configuration for this line.'),
  totals: InvoiceTotalsSchema.describe('Totals for this line.'),
  period: PeriodSchema.describe(
    'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  ),
  invoiceAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this line item should be invoiced.'),
  'externalIds?': InvoiceLineAppExternalIdsSchema.describe(
    'External IDs of the invoice in other apps such as Stripe.',
  ),
  'subscription?': InvoiceLineSubscriptionReferenceSchema.describe(
    'Subscription are the references to the subscritpions that this line is related to.',
  ),
}).describe(
  'InvoiceLine represents a single item or service sold to the customer.\n\nThis is a base class for all line types, and should not be used directly.',
)

export type InvoiceLineBase = typeof InvoiceLineBaseSchema.infer

export const InvoiceLineReplaceUpdateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'taxConfig?': TaxConfigSchema.describe('Tax config specify the tax configuration for this line.'),
  period: PeriodSchema.describe(
    'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  ),
  invoiceAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this line item should be invoiced.'),
  'price?': RateCardUsageBasedPriceSchema.describe('Price of the usage-based item being sold.'),
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature that the usage is based on.'),
  'rateCard?': InvoiceUsageBasedRateCardSchema.describe(
    'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
  ),
  'id?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The ID of the line.'),
}).describe(
  'InvoiceLineReplaceUpdate represents the update model for an UBP invoice line.\n\nThis type makes ID optional to allow for creating new lines as part of the update.',
)

export type InvoiceLineReplaceUpdate = typeof InvoiceLineReplaceUpdateSchema.infer

export const InvoiceOrderBySchema = type(
  "'customer.name' | 'issuedAt' | 'status' | 'createdAt' | 'updatedAt' | 'periodStart'",
).describe('InvoiceOrderBy specifies the ordering options for invoice listing.')

export type InvoiceOrderBy = typeof InvoiceOrderBySchema.infer

export const InvoicePaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(InvoiceSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type InvoicePaginatedResponse = typeof InvoicePaginatedResponseSchema.infer

export const InvoicePendingLineCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'taxConfig?': TaxConfigSchema.describe('Tax config specify the tax configuration for this line.'),
  period: PeriodSchema.describe(
    'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  ),
  invoiceAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this line item should be invoiced.'),
  'price?': RateCardUsageBasedPriceSchema.describe('Price of the usage-based item being sold.'),
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature that the usage is based on.'),
  'rateCard?': InvoiceUsageBasedRateCardSchema.describe(
    'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
  ),
}).describe(
  'InvoicePendingLineCreate represents the create model for an invoice line that is sold to the customer based on usage.',
)

export type InvoicePendingLineCreate = typeof InvoicePendingLineCreateSchema.infer

export const InvoicePendingLineCreateInputSchema = type({
  currency: CurrencyCodeSchema.describe('The currency of the lines to be created.'),
  lines: type(type(InvoicePendingLineCreateSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The lines to be created.'),
}).describe('InvoicePendingLineCreate represents the create model for a pending invoice line.')

export type InvoicePendingLineCreateInput = typeof InvoicePendingLineCreateInputSchema.infer

export const InvoicePendingLineCreateResponseSchema = type({
  lines: type(InvoiceLineSchema).array().describe('The lines that were created.'),
  invoice: InvoiceSchema.describe('The invoice containing the created lines.'),
  isInvoiceNew: type('boolean').describe('Whether the invoice was newly created.'),
}).describe(
  'InvoicePendingLineCreateResponse represents the response from the create pending line endpoint.',
)

export type InvoicePendingLineCreateResponse = typeof InvoicePendingLineCreateResponseSchema.infer

export const InvoicePendingLinesActionFiltersInputSchema = type({
  'lineIds?': type(
    type('string')
      .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  )
    .array()
    .describe(
      'The pending line items to include in the invoice, if not provided:\n- all line items that have invoice_at < asOf will be included\n- [progressive billing only] all usage based line items will be included up to asOf, new\nusage-based line items will be staged for the rest of the billing cycle\n\nAll lineIDs present in the list, must exists and must be invoicable as of asOf, or the action will fail.',
    ),
}).describe(
  'InvoicePendingLinesActionFiltersInput specifies which lines to include in the invoice.',
)

export type InvoicePendingLinesActionFiltersInput =
  typeof InvoicePendingLinesActionFiltersInputSchema.infer

export const InvoicePendingLinesActionInputSchema = type({
  'filters?': InvoicePendingLinesActionFiltersInputSchema.describe(
    'Filters to apply when creating the invoice.',
  ),
  'asOf?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time as of which the invoice is created.\n\nIf not provided, the current time is used.',
  ),
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The customer ID for which to create the invoice.'),
  'progressiveBillingOverride?': type('boolean').describe(
    "Override the progressive billing setting of the customer.\n\nCan be used to disable/enable progressive billing in case the business logic\nrequires it, if not provided the billing profile's progressive billing setting will be used.",
  ),
}).describe(
  'BillingInvoiceActionInput is the input for creating an invoice.\n\nInvoice creation is always based on already pending line items created by the billingCreateLineByCustomer\noperation. Empty invoices are not allowed.',
)

export type InvoicePendingLinesActionInput = typeof InvoicePendingLinesActionInputSchema.infer

export const InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema = type({
  'autoAdvance?': type('boolean').describe(
    'Whether to automatically issue the invoice after the draftPeriod has passed.',
  ),
  'draftPeriod?': type('string').describe(
    'The period for the invoice to be kept in draft status for manual reviews.',
  ),
  'dueAfter?': type('string').describe(
    "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
  ),
  'subscriptionEndProrationMode?':
    BillingWorkflowInvoicingSubscriptionEndProrationModeSchema.describe(
      'Controls how subscription-ending shortened service periods are billed.',
    ),
  'defaultTaxConfig?': TaxConfigSchema.describe(
    "Default tax configuration to apply to the invoices.\n\nSetting a tax code (`stripe.code` / `taxCodeId`) on a profile's default tax config is\ndeprecated and can no longer be added or changed: the organization default tax code is\nused instead. Existing tax-code values may still be removed, and `behavior` remains\nfully supported.",
  ),
}).describe(
  'InvoiceWorkflowInvoicingSettingsReplaceUpdate represents the update model for the invoicing settings of an invoice workflow.',
)

export type InvoiceWorkflowInvoicingSettingsReplaceUpdate =
  typeof InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema.infer

export const InvoiceWorkflowSettingsReplaceUpdateSchema = type({
  invoicing: InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema.describe(
    'The invoicing settings for this workflow',
  ),
  payment: BillingWorkflowPaymentSettingsSchema.describe('The payment settings for this workflow'),
}).describe(
  "Mutable workflow settings for an invoice.\n\nOther fields on the invoice's workflow are not mutable, they serve as a history of the invoice's workflow\nat creation time.",
)

export type InvoiceWorkflowSettingsReplaceUpdate =
  typeof InvoiceWorkflowSettingsReplaceUpdateSchema.infer

export const InvoiceWorkflowReplaceUpdateSchema = type({
  workflow: InvoiceWorkflowSettingsReplaceUpdateSchema.describe(
    'The workflow used for this invoice.',
  ),
}).describe(
  'InvoiceWorkflowReplaceUpdate represents the update model for an invoice workflow.\n\nFields that are immutable a re removed from the model. This is based on InvoiceWorkflowSettings.',
)

export type InvoiceWorkflowReplaceUpdate = typeof InvoiceWorkflowReplaceUpdateSchema.infer

export const InvoiceReplaceUpdateSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  supplier: BillingPartyReplaceUpdateSchema.describe(
    'The supplier of the lines included in the invoice.',
  ),
  customer: BillingPartyReplaceUpdateSchema.describe('The customer the invoice is sent to.'),
  lines: type(InvoiceLineReplaceUpdateSchema)
    .array()
    .describe('The lines included in the invoice.'),
  workflow: InvoiceWorkflowReplaceUpdateSchema.describe('The workflow settings for the invoice.'),
}).describe('InvoiceReplaceUpdate represents the update model for an invoice.')

export type InvoiceReplaceUpdate = typeof InvoiceReplaceUpdateSchema.infer

export const InvoiceSimulationLineSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'taxConfig?': TaxConfigSchema.describe('Tax config specify the tax configuration for this line.'),
  period: PeriodSchema.describe(
    'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  ),
  invoiceAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this line item should be invoiced.'),
  'price?': RateCardUsageBasedPriceSchema.describe('Price of the usage-based item being sold.'),
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The feature that the usage is based on.'),
  'rateCard?': InvoiceUsageBasedRateCardSchema.describe(
    'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
  ),
  quantity: NumericSchema.describe('The quantity of the item being sold.'),
  'preLinePeriodQuantity?': NumericSchema.describe(
    "The quantity of the item used before this line's period, if the line is billed progressively.",
  ),
  'id?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe(
      'ID of the line. If not specified it will be auto-generated.\n\nWhen discounts are specified, this must be provided, so that the discount can reference it.',
    ),
}).describe(
  'InvoiceSimulationLine represents a usage-based line item that can be input to the simulation endpoint.',
)

export type InvoiceSimulationLine = typeof InvoiceSimulationLineSchema.infer

export const InvoiceSimulationInputSchema = type({
  'number?': InvoiceNumberSchema.describe('The number of the invoice.'),
  currency: CurrencyCodeSchema.describe(
    'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
  ),
  lines: type(InvoiceSimulationLineSchema)
    .array()
    .describe('Lines to be included in the generated invoice.'),
}).describe('InvoiceSimulationInput is the input for simulating an invoice.')

export type InvoiceSimulationInput = typeof InvoiceSimulationInputSchema.infer

export const ListAppsRequestSchema = type({
  'page?': type('number.integer >= 1').describe('Page index.\n\nDefault is 1.'),
  'pageSize?': type('number.integer >= 1 & number.integer <= 1000').describe(
    'The maximum number of items per page.\n\nDefault is 100.',
  ),
}).describe('Query params for listing installed apps')

export type ListAppsRequest = typeof ListAppsRequestSchema.infer

export const ListEntitlementsResultSchema = type(type(EntitlementSchema).array())
  .or(EntitlementPaginatedResponseSchema)
  .describe('List entitlements result')

export type ListEntitlementsResult = typeof ListEntitlementsResultSchema.infer

export const ListFeaturesResultSchema = type(type(FeatureSchema).array())
  .or(FeaturePaginatedResponseSchema)
  .describe('List features result')

export type ListFeaturesResult = typeof ListFeaturesResultSchema.infer

export const MarketplaceInstallRequestPayloadSchema = type({
  'name?': type('string').describe(
    "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
  ),
  'createBillingProfile?': type('boolean').describe(
    'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
  ),
}).describe('Marketplace install request payload.')

export type MarketplaceInstallRequestPayload = typeof MarketplaceInstallRequestPayloadSchema.infer

export const MarketplaceInstallResponseSchema = type({
  app: AppSchema,
  defaultForCapabilityTypes: type(AppCapabilityTypeSchema)
    .array()
    .describe('Default for capabilities'),
}).describe('Marketplace install response.')

export type MarketplaceInstallResponse = typeof MarketplaceInstallResponseSchema.infer

export const MarketplaceListingPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(MarketplaceListingSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type MarketplaceListingPaginatedResponse =
  typeof MarketplaceListingPaginatedResponseSchema.infer

export const MeterAggregationSchema = type(
  "'SUM' | 'COUNT' | 'UNIQUE_COUNT' | 'AVG' | 'MIN' | 'MAX' | 'LATEST'",
).describe('The aggregation type to use for the meter.')

export type MeterAggregation = typeof MeterAggregationSchema.infer

export const MeterSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
    ),
  slug: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
    ),
  aggregation: MeterAggregationSchema.describe('The aggregation type to use for the meter.'),
  eventType: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The event type to aggregate.'),
  'eventFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
  ),
  'valueProperty?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
    ),
  'groupBy?': type({ '[string]': 'string' }).describe(
    'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
  ),
  'annotations?': type(AnnotationsSchema)
    .or('null')
    .describe('Set of key-value pairs managed by the system. Cannot be modified by user.'),
}).describe('A meter is a configuration that defines how to match and aggregate events.')

export type Meter = typeof MeterSchema.infer

export const MeterCreateSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
    ),
  slug: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
    ),
  aggregation: MeterAggregationSchema.describe('The aggregation type to use for the meter.'),
  eventType: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The event type to aggregate.'),
  'eventFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
  ),
  'valueProperty?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
    ),
  'groupBy?': type({ '[string]': 'string' }).describe(
    'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
  ),
}).describe('A meter create model.')

export type MeterCreate = typeof MeterCreateSchema.infer

export const MeterOrderBySchema = type(
  "'key' | 'name' | 'aggregation' | 'createdAt' | 'updatedAt'",
).describe('Order by options for meters.')

export type MeterOrderBy = typeof MeterOrderBySchema.infer

export const WindowSizeSchema = type("'MINUTE' | 'HOUR' | 'DAY' | 'MONTH'").describe(
  'Aggregation window size.',
)

export type WindowSize = typeof WindowSizeSchema.infer

export const MeterQueryRequestSchema = type({
  'clientId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe('Client ID\nUseful to track progress of a query.'),
  'from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date-time in RFC 3339 format.\n\nInclusive.'),
  'to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date-time in RFC 3339 format.\n\nInclusive.'),
  'windowSize?': WindowSizeSchema.describe(
    'If not specified, a single usage aggregate will be returned for the entirety of the specified period for each subject and group.',
  ),
  'windowTimeZone?': type('string').describe(
    'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
  ),
  'subject?': type('string[]')
    .and(type('unknown[] <= 100'))
    .describe('Filtering by multiple subjects.'),
  'filterCustomerId?': type('string[]')
    .and(type('unknown[] <= 100'))
    .describe('Filtering by multiple customers.'),
  'filterGroupBy?': type({ '[string]': 'string[]' }).describe(
    'Simple filter for group bys with exact match.',
  ),
  'advancedMeterGroupByFilters?': type({ '[string]': FilterStringSchema }).describe(
    'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
  ),
  'groupBy?': type('string[]')
    .and(type('unknown[] <= 100'))
    .describe(
      'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
    ),
}).describe('A meter query request.')

export type MeterQueryRequest = typeof MeterQueryRequestSchema.infer

export const MeterQueryRowSchema = type({
  value: type('number').describe('The aggregated value.'),
  windowStart: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start of the window the value is aggregated over.'),
  windowEnd: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of the window the value is aggregated over.'),
  subject: type('string | null').describe(
    'The subject the value is aggregated over.\nIf not specified, the value is aggregated over all subjects.',
  ),
  'customerId?': type('string').describe('The customer ID the value is aggregated over.'),
  groupBy: type({ '[string]': 'string | null' }).describe(
    'The group by values the value is aggregated over.',
  ),
}).describe('A row in the result of a meter query.')

export type MeterQueryRow = typeof MeterQueryRowSchema.infer

export const MeterQueryResultSchema = type({
  'from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start of the period the usage is queried from.\nIf not specified, the usage is queried from the beginning of time.',
  ),
  'to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The end of the period the usage is queried to.\nIf not specified, the usage is queried up to the current time.',
  ),
  'windowSize?': WindowSizeSchema.describe(
    'The window size that the usage is aggregated.\nIf not specified, the usage is aggregated over the entire period.',
  ),
  data: type(MeterQueryRowSchema)
    .array()
    .describe('The usage data.\nIf no data is available, an empty array is returned.'),
}).describe('The result of a meter query.')

export type MeterQueryResult = typeof MeterQueryResultSchema.infer

export const MeterUpdateSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
    ),
  'groupBy?': type({ '[string]': 'string' }).describe(
    'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
  ),
}).describe(
  'A meter update model.\n\nOnly the properties that can be updated are included.\nFor example, the slug and aggregation cannot be updated.',
)

export type MeterUpdate = typeof MeterUpdateSchema.infer

export const NotFoundProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
)

export type NotFoundProblemResponse = typeof NotFoundProblemResponseSchema.infer

export const NotImplementedProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The server does not support the functionality required to fulfill the request.',
)

export type NotImplementedProblemResponse = typeof NotImplementedProblemResponseSchema.infer

export const NotificationEventTypeSchema = type(
  "'entitlements.balance.threshold' | 'entitlements.reset' | 'invoice.created' | 'invoice.updated'",
).describe('Type of the notification event.')

export type NotificationEventType = typeof NotificationEventTypeSchema.infer

export const NotificationChannelWebhookSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Identifies the notification channel.'),
  type: type("'WEBHOOK'").describe('Notification channel type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('User friendly name of the channel.'),
  'disabled?': type('boolean').describe('Whether the channel is disabled or not.'),
  'eventTypeFilter?': type(NotificationEventTypeSchema)
    .array()
    .describe(
      'Event types subscribed to by this channel, using legacy names.\nAn empty list means no events are forwarded.',
    ),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  url: type('string').describe('Webhook URL where the notification is sent.'),
  'customHeaders?': type({ '[string]': 'string' }).describe(
    'Custom HTTP headers sent as part of the webhook request.',
  ),
  'signingSecret?': type('string')
    .and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
    .describe(
      'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
    ),
}).describe('Notification channel with webhook type.')

export type NotificationChannelWebhook = typeof NotificationChannelWebhookSchema.infer

export const NotificationChannelSchema =
  NotificationChannelWebhookSchema.describe('Notification channel.')

export type NotificationChannel = typeof NotificationChannelSchema.infer

export const NotificationChannelWebhookCreateRequestSchema = type({
  type: type("'WEBHOOK'").describe('Notification channel type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('User friendly name of the channel.'),
  'disabled?': type('boolean').describe('Whether the channel is disabled or not.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  url: type('string').describe('Webhook URL where the notification is sent.'),
  'customHeaders?': type({ '[string]': 'string' }).describe(
    'Custom HTTP headers sent as part of the webhook request.',
  ),
  'signingSecret?': type('string')
    .and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
    .describe(
      'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
    ),
}).describe(
  'Request with input parameters for creating new notification channel with webhook type.',
)

export type NotificationChannelWebhookCreateRequest =
  typeof NotificationChannelWebhookCreateRequestSchema.infer

export const NotificationChannelCreateRequestSchema =
  NotificationChannelWebhookCreateRequestSchema.describe(
    'Union type for requests creating new notification channel with certain type.',
  )

export type NotificationChannelCreateRequest = typeof NotificationChannelCreateRequestSchema.infer

export const NotificationChannelTypeSchema = type("'WEBHOOK'").describe(
  'Type of the notification channel.',
)

export type NotificationChannelType = typeof NotificationChannelTypeSchema.infer

export const NotificationChannelMetaSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Identifies the notification channel.'),
  type: NotificationChannelTypeSchema.describe('Notification channel type.'),
}).describe('Metadata only fields of a notification channel.')

export type NotificationChannelMeta = typeof NotificationChannelMetaSchema.infer

export const NotificationChannelOrderBySchema = type(
  "'id' | 'type' | 'createdAt' | 'updatedAt'",
).describe('Order by options for notification channels.')

export type NotificationChannelOrderBy = typeof NotificationChannelOrderBySchema.infer

export const NotificationChannelPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(NotificationChannelSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type NotificationChannelPaginatedResponse =
  typeof NotificationChannelPaginatedResponseSchema.infer

export const NotificationRuleBalanceThresholdValueTypeSchema = type(
  "'PERCENT' | 'NUMBER' | 'balance_value' | 'usage_percentage' | 'usage_value'",
).describe(
  'Type of the rule in the balance threshold specification:\n* `balance_value`: threshold defined by the remaining balance value based on usage and the total of grants in the current usage period\n* `usage_percentage`: threshold defined by the usage percentage compared to the total of grants in the current usage period\n* `usage_value`: threshold defined by the usage value in the current usage period\n* `NUMBER` (**deprecated**): see `usage_value`\n* `PERCENT` (**deprecated**): see `usage_percentage`',
)

export type NotificationRuleBalanceThresholdValueType =
  typeof NotificationRuleBalanceThresholdValueTypeSchema.infer

export const NotificationRuleBalanceThresholdValueSchema = type({
  value: type('number').describe('Value of the threshold.'),
  type: NotificationRuleBalanceThresholdValueTypeSchema.describe('Type of the threshold.'),
}).describe('Threshold value with multiple supported types.')

export type NotificationRuleBalanceThresholdValue =
  typeof NotificationRuleBalanceThresholdValueSchema.infer

export const NotificationRuleBalanceThresholdSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Identifies the notification rule.'),
  type: type("'entitlements.balance.threshold'").describe('Notification rule type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The user friendly name of the notification rule.'),
  'disabled?': type('boolean').describe('Whether the rule is disabled or not.'),
  channels: type(NotificationChannelMetaSchema)
    .array()
    .describe('List of notification channels the rule applies to.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  thresholds: type(type(NotificationRuleBalanceThresholdValueSchema).array())
    .and(type('1 <= unknown[] <= 10'))
    .describe('List of thresholds the rule suppose to be triggered.'),
  'features?': type(type(FeatureMetaSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Optional field containing list of features the rule applies to.'),
}).describe('Notification rule with entitlements.balance.threshold type.')

export type NotificationRuleBalanceThreshold = typeof NotificationRuleBalanceThresholdSchema.infer

export const NotificationRuleEntitlementResetSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Identifies the notification rule.'),
  type: type("'entitlements.reset'").describe('Notification rule type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The user friendly name of the notification rule.'),
  'disabled?': type('boolean').describe('Whether the rule is disabled or not.'),
  channels: type(NotificationChannelMetaSchema)
    .array()
    .describe('List of notification channels the rule applies to.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'features?': type(type(FeatureMetaSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Optional field containing list of features the rule applies to.'),
}).describe('Notification rule with entitlements.reset type.')

export type NotificationRuleEntitlementReset = typeof NotificationRuleEntitlementResetSchema.infer

export const NotificationRuleInvoiceCreatedSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Identifies the notification rule.'),
  type: type("'invoice.created'").describe('Notification rule type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The user friendly name of the notification rule.'),
  'disabled?': type('boolean').describe('Whether the rule is disabled or not.'),
  channels: type(NotificationChannelMetaSchema)
    .array()
    .describe('List of notification channels the rule applies to.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
}).describe('Notification rule with invoice.created type.')

export type NotificationRuleInvoiceCreated = typeof NotificationRuleInvoiceCreatedSchema.infer

export const NotificationRuleInvoiceUpdatedSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Identifies the notification rule.'),
  type: type("'invoice.updated'").describe('Notification rule type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The user friendly name of the notification rule.'),
  'disabled?': type('boolean').describe('Whether the rule is disabled or not.'),
  channels: type(NotificationChannelMetaSchema)
    .array()
    .describe('List of notification channels the rule applies to.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
}).describe('Notification rule with invoice.updated type.')

export type NotificationRuleInvoiceUpdated = typeof NotificationRuleInvoiceUpdatedSchema.infer

export const NotificationRuleSchema = type(
  type(
    type(
      type(NotificationRuleBalanceThresholdSchema).and({
        type: "'entitlements.balance.threshold'",
      }),
    ).or(type(NotificationRuleEntitlementResetSchema).and({ type: "'entitlements.reset'" })),
  ).or(type(NotificationRuleInvoiceCreatedSchema).and({ type: "'invoice.created'" })),
)
  .or(type(NotificationRuleInvoiceUpdatedSchema).and({ type: "'invoice.updated'" }))
  .describe('Notification Rule.')

export type NotificationRule = typeof NotificationRuleSchema.infer

export const NotificationEventDeliveryStatusStateSchema = type(
  "'SUCCESS' | 'FAILED' | 'SENDING' | 'PENDING' | 'RESENDING'",
).describe('The delivery state of the notification event to the channel.')

export type NotificationEventDeliveryStatusState =
  typeof NotificationEventDeliveryStatusStateSchema.infer

export const NotificationEventDeliveryAttemptSchema = type({
  state: NotificationEventDeliveryStatusStateSchema.describe('State of teh delivery attempt.'),
  response: EventDeliveryAttemptResponseSchema.describe(
    'Response returned by the notification event recipient.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the delivery attempt.'),
}).describe('The delivery attempt of the notification event.')

export type NotificationEventDeliveryAttempt = typeof NotificationEventDeliveryAttemptSchema.infer

export const NotificationEventDeliveryStatusSchema = type({
  state: NotificationEventDeliveryStatusStateSchema.describe(
    'Delivery state of the notification event to the channel.',
  ),
  reason: type('string').describe('The reason of the last deliverry state update.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the status was last updated in RFC 3339 format.'),
  channel: NotificationChannelMetaSchema.describe(
    'Notification channel the delivery status associated with.',
  ),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  'nextAttempt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp of the next delivery attempt. If null it means there will be no more delivery attempts.',
  ),
  attempts: type(NotificationEventDeliveryAttemptSchema)
    .array()
    .describe('List of delivery attempts.'),
}).describe('The delivery status of the notification event.')

export type NotificationEventDeliveryStatus = typeof NotificationEventDeliveryStatusSchema.infer

export const SubjectSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the subject.'),
  key: type('string').describe(
    'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
  ),
  'displayName?': type('string | null').describe('A human-readable display name for the subject.'),
  'metadata?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('Metadata for the subject.'),
  'currentPeriodStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start of the current period for the subject.'),
  'currentPeriodEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of the current period for the subject.'),
  'stripeCustomerId?': type('string | null').describe('The Stripe customer ID for the subject.'),
}).describe(
  'A subject is a unique identifier for a usage attribution by its key.\nSubjects only exist in the concept of metering.\nSubjects are optional to create and work as an enrichment for the subject key like displayName, metadata, etc.\nSubjects are useful when you are reporting usage events with your own database ID but want to enrich the subject with a human-readable name or metadata.\nFor most use cases, a subject is equivalent to a customer.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
)

export type Subject = typeof SubjectSchema.infer

export const NotificationEventEntitlementValuePayloadBaseSchema = type({
  entitlement: EntitlementMeteredSchema,
  feature: FeatureSchema,
  subject: SubjectSchema,
  value: EntitlementValueSchema,
  'customer?': CustomerSchema,
}).describe('Base data for any payload with entitlement entitlement value.')

export type NotificationEventEntitlementValuePayloadBase =
  typeof NotificationEventEntitlementValuePayloadBaseSchema.infer

export const NotificationEventResetPayloadSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the notification event the payload belongs to.'),
  type: type("'entitlements.reset'").describe('Type of the notification event.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the notification event was created in RFC 3339 format.'),
  data: NotificationEventEntitlementValuePayloadBaseSchema.describe('The data of the payload.'),
}).describe('Payload for notification event with `entitlements.reset` type.')

export type NotificationEventResetPayload = typeof NotificationEventResetPayloadSchema.infer

export const NotificationEventBalanceThresholdPayloadDataSchema = type({
  entitlement: EntitlementMeteredSchema,
  feature: FeatureSchema,
  subject: SubjectSchema,
  value: EntitlementValueSchema,
  'customer?': CustomerSchema,
  threshold: NotificationRuleBalanceThresholdValueSchema,
}).describe(
  'Data of the payload for notification event with `entitlements.balance.threshold` type.',
)

export type NotificationEventBalanceThresholdPayloadData =
  typeof NotificationEventBalanceThresholdPayloadDataSchema.infer

export const NotificationEventBalanceThresholdPayloadSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the notification event the payload belongs to.'),
  type: type("'entitlements.balance.threshold'").describe('Type of the notification event.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the notification event was created in RFC 3339 format.'),
  data: NotificationEventBalanceThresholdPayloadDataSchema.describe('The data of the payload.'),
}).describe('Payload for notification event with `entitlements.balance.threshold` type.')

export type NotificationEventBalanceThresholdPayload =
  typeof NotificationEventBalanceThresholdPayloadSchema.infer

export const NotificationEventInvoiceCreatedPayloadSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the notification event the payload belongs to.'),
  type: type("'invoice.created'").describe('Type of the notification event.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the notification event was created in RFC 3339 format.'),
  data: InvoiceSchema.describe('The data of the payload.'),
}).describe('Payload for notification event with `invoice.created` type.')

export type NotificationEventInvoiceCreatedPayload =
  typeof NotificationEventInvoiceCreatedPayloadSchema.infer

export const NotificationEventInvoiceUpdatedPayloadSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the notification event the payload belongs to.'),
  type: type("'invoice.updated'").describe('Type of the notification event.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the notification event was created in RFC 3339 format.'),
  data: InvoiceSchema.describe('The data of the payload.'),
}).describe('Payload for notification event with `invoice.updated` type.')

export type NotificationEventInvoiceUpdatedPayload =
  typeof NotificationEventInvoiceUpdatedPayloadSchema.infer

export const NotificationEventPayloadSchema = type(
  type(
    type(type(NotificationEventResetPayloadSchema).and({ type: "'entitlements.reset'" })).or(
      type(NotificationEventBalanceThresholdPayloadSchema).and({
        type: "'entitlements.balance.threshold'",
      }),
    ),
  ).or(type(NotificationEventInvoiceCreatedPayloadSchema).and({ type: "'invoice.created'" })),
)
  .or(type(NotificationEventInvoiceUpdatedPayloadSchema).and({ type: "'invoice.updated'" }))
  .describe('The delivery status of the notification event.')

export type NotificationEventPayload = typeof NotificationEventPayloadSchema.infer

export const NotificationEventSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier of the notification event.'),
  type: NotificationEventTypeSchema.describe('Type of the notification event.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the notification event was created in RFC 3339 format.'),
  rule: NotificationRuleSchema.describe('The nnotification rule which generated this event.'),
  deliveryStatus: type(NotificationEventDeliveryStatusSchema)
    .array()
    .describe('The delivery status of the notification event.'),
  payload: NotificationEventPayloadSchema.describe(
    'Timestamp when the notification event was created in RFC 3339 format.',
  ),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
}).describe('Type of the notification event.')

export type NotificationEvent = typeof NotificationEventSchema.infer

export const NotificationEventOrderBySchema = type("'id' | 'createdAt'").describe(
  'Order by options for notification channels.',
)

export type NotificationEventOrderBy = typeof NotificationEventOrderBySchema.infer

export const NotificationEventPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(NotificationEventSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type NotificationEventPaginatedResponse =
  typeof NotificationEventPaginatedResponseSchema.infer

export const NotificationEventResendRequestSchema = type({
  'channels?': type(
    type('string')
      .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  )
    .array()
    .describe('Notification channels to which the event should be re-sent.'),
}).describe('A notification event that will be re-sent.')

export type NotificationEventResendRequest = typeof NotificationEventResendRequestSchema.infer

export const NotificationRuleBalanceThresholdCreateRequestSchema = type({
  type: type("'entitlements.balance.threshold'").describe('Notification rule type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The user friendly name of the notification rule.'),
  'disabled?': type('boolean').describe('Whether the rule is disabled or not.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  thresholds: type(type(NotificationRuleBalanceThresholdValueSchema).array())
    .and(type('1 <= unknown[] <= 10'))
    .describe('List of thresholds the rule suppose to be triggered.'),
  channels: type(
    type(
      type('string')
        .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('List of notification channels the rule is applied to.'),
  'features?': type(
    type(
      type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
        ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
    ),
}).describe(
  'Request with input parameters for creating new notification rule with entitlements.balance.threshold type.',
)

export type NotificationRuleBalanceThresholdCreateRequest =
  typeof NotificationRuleBalanceThresholdCreateRequestSchema.infer

export const NotificationRuleEntitlementResetCreateRequestSchema = type({
  type: type("'entitlements.reset'").describe('Notification rule type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The user friendly name of the notification rule.'),
  'disabled?': type('boolean').describe('Whether the rule is disabled or not.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  channels: type(
    type(
      type('string')
        .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('List of notification channels the rule is applied to.'),
  'features?': type(
    type(
      type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
        ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
    ),
}).describe(
  'Request with input parameters for creating new notification rule with entitlements.reset type.',
)

export type NotificationRuleEntitlementResetCreateRequest =
  typeof NotificationRuleEntitlementResetCreateRequestSchema.infer

export const NotificationRuleInvoiceCreatedCreateRequestSchema = type({
  type: type("'invoice.created'").describe('Notification rule type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The user friendly name of the notification rule.'),
  'disabled?': type('boolean').describe('Whether the rule is disabled or not.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  channels: type(
    type(
      type('string')
        .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('List of notification channels the rule is applied to.'),
}).describe(
  'Request with input parameters for creating new notification rule with invoice.created type.',
)

export type NotificationRuleInvoiceCreatedCreateRequest =
  typeof NotificationRuleInvoiceCreatedCreateRequestSchema.infer

export const NotificationRuleInvoiceUpdatedCreateRequestSchema = type({
  type: type("'invoice.updated'").describe('Notification rule type.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The user friendly name of the notification rule.'),
  'disabled?': type('boolean').describe('Whether the rule is disabled or not.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  channels: type(
    type(
      type('string')
        .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('List of notification channels the rule is applied to.'),
}).describe(
  'Request with input parameters for creating new notification rule with invoice.updated  type.',
)

export type NotificationRuleInvoiceUpdatedCreateRequest =
  typeof NotificationRuleInvoiceUpdatedCreateRequestSchema.infer

export const NotificationRuleCreateRequestSchema = type(
  type(
    type(
      type(NotificationRuleBalanceThresholdCreateRequestSchema).and({
        type: "'entitlements.balance.threshold'",
      }),
    ).or(
      type(NotificationRuleEntitlementResetCreateRequestSchema).and({
        type: "'entitlements.reset'",
      }),
    ),
  ).or(type(NotificationRuleInvoiceCreatedCreateRequestSchema).and({ type: "'invoice.created'" })),
)
  .or(type(NotificationRuleInvoiceUpdatedCreateRequestSchema).and({ type: "'invoice.updated'" }))
  .describe('Union type for requests creating new notification rule with certain type.')

export type NotificationRuleCreateRequest = typeof NotificationRuleCreateRequestSchema.infer

export const NotificationRuleMetaSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('Identifies the notification rule.'),
  type: NotificationEventTypeSchema.describe('Notification rule type.'),
}).describe('Metadata only fields of a notification channel.')

export type NotificationRuleMeta = typeof NotificationRuleMetaSchema.infer

export const NotificationRuleOrderBySchema = type(
  "'id' | 'type' | 'createdAt' | 'updatedAt'",
).describe('Order by options for notification channels.')

export type NotificationRuleOrderBy = typeof NotificationRuleOrderBySchema.infer

export const NotificationRulePaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(NotificationRuleSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type NotificationRulePaginatedResponse = typeof NotificationRulePaginatedResponseSchema.infer

export const OAuth2AuthorizationCodeGrantErrorTypeSchema = type(
  "'invalid_request' | 'unauthorized_client' | 'access_denied' | 'unsupported_response_type' | 'invalid_scope' | 'server_error' | 'temporarily_unavailable'",
).describe('OAuth2 authorization code grant error types.')

export type OAuth2AuthorizationCodeGrantErrorType =
  typeof OAuth2AuthorizationCodeGrantErrorTypeSchema.infer

export const PackagePriceSchema = type({
  type: type("'package'").describe('The type of the price.'),
  amount: NumericSchema.describe('The price of one package.'),
  quantityPerPackage: NumericSchema.describe('The quantity per package.'),
}).describe(
  'Package price.\n\nThe item is sold in packages. Each package contains quantityPerPackage items, the price of the\npackage is set in amount.\n\nThe total price of the usage will be enough packages that can accomodate all the usage.\n\nExamples (given a package size of 20, and an amount of $10):\n- if the quantity is 98, the price will be 5*$10=$50.\n- if the quantity is zero, the price will be 0*$10=$0, as even the first package is not purchased.\n- if the quantity is 20, the price will be 1*$10=$10, as the usage fits into the first package.\n- if the quantity is 20.1, the price will be 2*$10=$20, as the additional 0.1 usage (compared to the\nprevious example) requires a new package.',
)

export type PackagePrice = typeof PackagePriceSchema.infer

export const PaymentTermTypeSchema = type("'due_date' | 'instant'").describe(
  'PaymentTermType defines the type of terms to be applied.',
)

export type PaymentTermType = typeof PaymentTermTypeSchema.infer

export const PlanStatusSchema = type("'draft' | 'active' | 'archived' | 'scheduled'").describe(
  'The status of a plan.',
)

export type PlanStatus = typeof PlanStatusSchema.infer

export const PlanSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A semi-unique identifier for the resource.'),
  'alignment?': AlignmentSchema.describe('Alignment configuration for the plan.'),
  version: type('number.integer >= 1').describe(
    'Version of the plan. Incremented when the plan is updated.',
  ),
  currency: CurrencyCodeSchema.describe('The currency code of the plan.'),
  billingCadence: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
  ),
  'proRatingConfig?': ProRatingConfigSchema.describe(
    'Default pro-rating configuration for subscriptions using this plan.',
  ),
  'effectiveFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the plan becomes effective. When not specified, the plan is a draft.',
  ),
  'effectiveTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the plan is no longer effective. When not specified, the plan is effective indefinitely.',
  ),
  status: PlanStatusSchema.describe(
    'The status of the plan.\nComputed based on the effective start and end dates:\n- draft = no effectiveFrom\n- active = effectiveFrom <= now < effectiveTo\n- archived / inactive = effectiveTo <= now\n- scheduled = now < effectiveFrom < effectiveTo',
  ),
  'settlementMode?': BillingSettlementModeSchema.describe(
    'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  ),
  phases: type(type(PlanPhaseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    ),
  validationErrors: type(type(ValidationErrorSchema).array())
    .or('null')
    .describe('List of validation errors.'),
}).describe('Plans provide a template for subscriptions.')

export type Plan = typeof PlanSchema.infer

export const PlanAddonSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  'metadata?': MetadataSchema.describe('Additional metadata for the resource.'),
  addon: AddonSchema.describe('Add-on object.'),
  fromPlanPhase: type('string').describe(
    'The key of the plan phase from the add-on becomes available for purchase.',
  ),
  'maxQuantity?': type('number.integer').describe(
    'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
  ),
  validationErrors: type(type(ValidationErrorSchema).array())
    .or('null')
    .describe('List of validation errors.'),
}).describe('The PlanAddon describes the association between a plan and add-on.')

export type PlanAddon = typeof PlanAddonSchema.infer

export const PlanAddonCreateSchema = type({
  'metadata?': MetadataSchema.describe('Additional metadata for the resource.'),
  fromPlanPhase: type('string').describe(
    'The key of the plan phase from the add-on becomes available for purchase.',
  ),
  'maxQuantity?': type('number.integer').describe(
    'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
  ),
  addonId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The add-on unique identifier in ULID format.'),
}).describe('A plan add-on assignment create request.')

export type PlanAddonCreate = typeof PlanAddonCreateSchema.infer

export const PlanAddonOrderBySchema = type(
  "'id' | 'key' | 'version' | 'created_at' | 'updated_at'",
).describe('Order by options for plan add-on assignments.')

export type PlanAddonOrderBy = typeof PlanAddonOrderBySchema.infer

export const PlanAddonPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(PlanAddonSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type PlanAddonPaginatedResponse = typeof PlanAddonPaginatedResponseSchema.infer

export const PlanAddonReplaceUpdateSchema = type({
  'metadata?': MetadataSchema.describe('Additional metadata for the resource.'),
  fromPlanPhase: type('string').describe(
    'The key of the plan phase from the add-on becomes available for purchase.',
  ),
  'maxQuantity?': type('number.integer').describe(
    'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
  ),
}).describe('Resource update operation model.')

export type PlanAddonReplaceUpdate = typeof PlanAddonReplaceUpdateSchema.infer

export const PlanCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A semi-unique identifier for the resource.'),
  'alignment?': AlignmentSchema.describe('Alignment configuration for the plan.'),
  currency: CurrencyCodeSchema.describe('The currency code of the plan.'),
  billingCadence: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
  ),
  'proRatingConfig?': ProRatingConfigSchema.describe(
    'Default pro-rating configuration for subscriptions using this plan.',
  ),
  'settlementMode?': BillingSettlementModeSchema.describe(
    'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  ),
  phases: type(type(PlanPhaseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    ),
}).describe('Resource create operation model.')

export type PlanCreate = typeof PlanCreateSchema.infer

export const PlanOrderBySchema = type(
  "'id' | 'key' | 'version' | 'created_at' | 'updated_at'",
).describe('Order by options for plans.')

export type PlanOrderBy = typeof PlanOrderBySchema.infer

export const PlanPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(PlanSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type PlanPaginatedResponse = typeof PlanPaginatedResponseSchema.infer

export const PlanReferenceInputSchema = type({
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The plan key.'),
  'version?': type('number.integer').describe('The plan version.'),
}).describe('References an exact plan defaulting to the current active version.')

export type PlanReferenceInput = typeof PlanReferenceInputSchema.infer

export const PlanReplaceUpdateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'alignment?': AlignmentSchema.describe('Alignment configuration for the plan.'),
  billingCadence: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
  ),
  'proRatingConfig?': ProRatingConfigSchema.describe(
    'Default pro-rating configuration for subscriptions using this plan.',
  ),
  'settlementMode?': BillingSettlementModeSchema.describe(
    'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  ),
  phases: type(type(PlanPhaseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    ),
}).describe('Resource update operation model.')

export type PlanReplaceUpdate = typeof PlanReplaceUpdateSchema.infer

export const PlanSubscriptionChangeSchema = type({
  timing: SubscriptionTimingSchema.describe(
    'Timing configuration for the change, when the change should take effect.\nFor changing a subscription, the accepted values depend on the subscription configuration.',
  ),
  'alignment?': AlignmentSchema.describe('What alignment settings the subscription should have.'),
  'metadata?': MetadataSchema.describe('Arbitrary metadata associated with the subscription.'),
  plan: PlanReferenceInputSchema.describe('The plan reference to change to.'),
  'startingPhase?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
    ),
  'name?': type('string').describe(
    'The name of the Subscription. If not provided the plan name is used.',
  ),
  'description?': type('string').describe('Description for the Subscription.'),
  'billingAnchor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
  ),
  'settlementMode?': BillingSettlementModeSchema.describe(
    'The settlement mode of the subscription.',
  ),
  'costBasisMode?': SubscriptionCostBasisModeSchema.describe(
    'Controls how custom-currency cost bases are selected for the new subscription.',
  ),
}).describe('Change subscription based on plan.')

export type PlanSubscriptionChange = typeof PlanSubscriptionChangeSchema.infer

export const PlanSubscriptionCreateSchema = type({
  'alignment?': AlignmentSchema.describe('What alignment settings the subscription should have.'),
  'metadata?': MetadataSchema.describe('Arbitrary metadata associated with the subscription.'),
  plan: PlanReferenceInputSchema.describe('The plan reference to change to.'),
  'startingPhase?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
    ),
  'name?': type('string').describe(
    'The name of the Subscription. If not provided the plan name is used.',
  ),
  'description?': type('string').describe('Description for the Subscription.'),
  'settlementMode?': BillingSettlementModeSchema.describe(
    'The settlement mode of the subscription.',
  ),
  'costBasisMode?': SubscriptionCostBasisModeSchema.describe(
    'Controls how custom-currency cost bases are selected for the new subscription.',
  ),
  'timing?': SubscriptionTimingSchema.describe(
    'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
  ),
  'customerId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The ID of the customer. Provide either the key or ID. Has presedence over the key.'),
  'customerKey?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The key of the customer. Provide either the key or ID.'),
  'billingAnchor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
  ),
  'billingStartsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
  ),
}).describe('Create subscription based on plan.')

export type PlanSubscriptionCreate = typeof PlanSubscriptionCreateSchema.infer

export const PortalTokenSchema = type({
  'id?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  subject: 'string',
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.'),
  'expired?': 'boolean',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.'),
  'token?': type('string').describe('The token is only returned at creation.'),
  'allowedMeterSlugs?': type('string[]').describe(
    'Optional, if defined only the specified meters will be allowed.',
  ),
}).describe(
  "A consumer portal token.\n\nValidator doesn't obey required for readOnly properties\nSee: https://github.com/stoplightio/spectral/issues/1274",
)

export type PortalToken = typeof PortalTokenSchema.infer

export const PreconditionFailedProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'One or more conditions given in the request header fields evaluated to false when tested on the server.',
)

export type PreconditionFailedProblemResponse = typeof PreconditionFailedProblemResponseSchema.infer

export const TieredPriceSchema = type({
  type: type("'tiered'").describe('The type of the price.\n\nOne of: flat, unit, or tiered.'),
  mode: TieredPriceModeSchema.describe(
    'Defines if the tiering mode is volume-based or graduated:\n- In `volume`-based tiering, the maximum quantity within a period determines the per unit price.\n- In `graduated` tiering, pricing can change as the quantity grows.',
  ),
  tiers: type(type(PriceTierSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'The tiers of the tiered price.\nAt least one price component is required in each tier.',
    ),
}).describe('Tiered price.')

export type TieredPrice = typeof TieredPriceSchema.infer

export const PriceSchema = type(
  type(
    type(
      type(type(FlatPriceSchema).and({ type: "'flat'" })).or(
        type(UnitPriceSchema).and({ type: "'unit'" }),
      ),
    ).or(type(TieredPriceSchema).and({ type: "'tiered'" })),
  ).or(type(DynamicPriceSchema).and({ type: "'dynamic'" })),
)
  .or(type(PackagePriceSchema).and({ type: "'package'" }))
  .describe('Price.\nOne of: flat, unit, or tiered.')

export type Price = typeof PriceSchema.infer

export const PriceTypeSchema = type("'flat' | 'unit' | 'tiered' | 'dynamic' | 'package'").describe(
  'The type of the price.',
)

export type PriceType = typeof PriceTypeSchema.infer

export const ProgressSchema = type({
  success: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Success is the number of items that succeeded'),
  failed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Failed is the number of items that failed'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('The total number of items to process'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the progress was last updated'),
}).describe('Progress describes a progress of a task.')

export type Progress = typeof ProgressSchema.infer

export const RateCardTypeSchema = type("'flat_fee' | 'usage_based'").describe(
  'The type of the rate card.',
)

export type RateCardType = typeof RateCardTypeSchema.infer

export const ResetEntitlementUsageInputSchema = type({
  'effectiveAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
  ),
  'retainAnchor?': type('boolean').describe(
    'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
  ),
  'preserveOverage?': type('boolean').describe(
    "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
  ),
}).describe('Reset parameters')

export type ResetEntitlementUsageInput = typeof ResetEntitlementUsageInputSchema.infer

export const ServiceUnavailableProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
)

export type ServiceUnavailableProblemResponse = typeof ServiceUnavailableProblemResponseSchema.infer

export const SortOrderSchema = type("'ASC' | 'DESC'").describe('The order direction.')

export type SortOrder = typeof SortOrderSchema.infer

export const SpendCommitmentsSchema = type({
  'minimumAmount?': NumericSchema.describe(
    'The customer is committed to spend at least the amount.',
  ),
  'maximumAmount?': NumericSchema.describe('The customer is limited to spend at most the amount.'),
}).describe(
  'Spending commitments.\nThe customer is committed to spend at least the minimum amount and at most the maximum amount.',
)

export type SpendCommitments = typeof SpendCommitmentsSchema.infer

export const StripeAPIKeyInputSchema = type({ secretAPIKey: 'string' }).describe(
  'The Stripe API key input.\nUsed to authenticate with the Stripe API.',
)

export type StripeAPIKeyInput = typeof StripeAPIKeyInputSchema.infer

export const StripeCustomerAppDataBaseSchema = type({
  stripeCustomerId: type('string').describe('The Stripe customer ID.'),
  'stripeDefaultPaymentMethodId?': type('string').describe('The Stripe default payment method ID.'),
}).describe('Stripe Customer App Data Base.')

export type StripeCustomerAppDataBase = typeof StripeCustomerAppDataBaseSchema.infer

export const StripeCustomerPortalSessionSchema = type({
  id: type('string').describe(
    'The ID of the customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-id',
  ),
  stripeCustomerId: type('string').describe('The ID of the stripe customer.'),
  configurationId: type('string').describe(
    'Configuration used to customize the customer portal.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-configuration',
  ),
  livemode: type('boolean').describe(
    'Livemode.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-livemode',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Created at.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-created',
  ),
  returnUrl: type('string').describe(
    'Return URL.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-return_url',
  ),
  locale: type('string').describe(
    'Status.\n  /**\nThe IETF language tag of the locale customer portal is displayed in.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-locale',
  ),
  url: type('string').describe(
    '/**\nThe ID of the customer.The URL to redirect the customer to after they have completed\ntheir requested actions.',
  ),
}).describe(
  'Stripe customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object',
)

export type StripeCustomerPortalSession = typeof StripeCustomerPortalSessionSchema.infer

export const StripeWebhookEventSchema = type({
  id: type('string').describe('The event ID.'),
  type: type('string').describe('The event type.'),
  livemode: type('boolean').describe('Live mode.'),
  created: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The event created timestamp.',
  ),
  data: type({ object: 'unknown' }).describe('The event data.'),
}).describe('Stripe webhook event.')

export type StripeWebhookEvent = typeof StripeWebhookEventSchema.infer

export const StripeWebhookResponseSchema = type({
  namespaceId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  appId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  'customerId?': type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  'message?': 'string',
}).describe('Stripe webhook response.')

export type StripeWebhookResponse = typeof StripeWebhookResponseSchema.infer

export const SubjectUpsertSchema = type({
  key: type('string').describe(
    'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
  ),
  'displayName?': type('string | null').describe('A human-readable display name for the subject.'),
  'metadata?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe('Metadata for the subject.'),
  'currentPeriodStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start of the current period for the subject.'),
  'currentPeriodEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of the current period for the subject.'),
  'stripeCustomerId?': type('string | null').describe('The Stripe customer ID for the subject.'),
}).describe(
  'A subject is a unique identifier for a user or entity.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
)

export type SubjectUpsert = typeof SubjectUpsertSchema.infer

export const SubscriptionAddonTimelineSegmentSchema = type({
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  quantity: type('number.integer >= 0').describe(
    'The quantity of the add-on for the given period.',
  ),
}).describe('A subscription add-on event.')

export type SubscriptionAddonTimelineSegment = typeof SubscriptionAddonTimelineSegmentSchema.infer

export const SubscriptionAddonRateCardSchema = type({
  rateCard: RateCardSchema.describe('The rate card.'),
  affectedSubscriptionItemIds: type(
    type('string')
      .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  )
    .array()
    .describe('The IDs of the subscription items that this rate card belongs to.'),
}).describe('A rate card for a subscription add-on.')

export type SubscriptionAddonRateCard = typeof SubscriptionAddonRateCardSchema.infer

export const SubscriptionAddonSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  addon: type({
    id: type('string')
      .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .describe('The ID of the add-on.'),
    key: type('string')
      .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe('A semi-unique identifier for the resource.'),
    version: type('number.integer >= 1').describe(
      'The version of the Add-on which templates this instance.',
    ),
    instanceType: AddonInstanceTypeSchema.describe('The instance type of the add-on.'),
  }).describe('Partially populated add-on properties.'),
  quantityAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('For which point in time the quantity was resolved to.'),
  quantity: type('number.integer >= 0').describe(
    'The quantity of the add-on. Always 1 for single instance add-ons.',
  ),
  timeline: type(SubscriptionAddonTimelineSegmentSchema)
    .array()
    .describe('The timeline of the add-on. The returned periods are sorted and continuous.'),
  subscriptionId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The ID of the subscription.'),
  rateCards: type(SubscriptionAddonRateCardSchema)
    .array()
    .describe('The rate cards of the add-on.'),
}).describe(
  'A subscription add-on, represents concrete instances of an add-on for a given subscription.',
)

export type SubscriptionAddon = typeof SubscriptionAddonSchema.infer

export const SubscriptionAddonCreateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  quantity: type('number.integer >= 0').describe(
    'The quantity of the add-on. Always 1 for single instance add-ons.',
  ),
  timing: SubscriptionTimingSchema.describe(
    'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
  ),
  addon: type({
    id: type('string')
      .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .describe('The ID of the add-on.'),
  }).describe('The add-on to create.'),
}).describe('A subscription add-on create body.')

export type SubscriptionAddonCreate = typeof SubscriptionAddonCreateSchema.infer

export const SubscriptionAddonUpdateSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  'quantity?': type('number.integer >= 0').describe(
    'The quantity of the add-on. Always 1 for single instance add-ons.',
  ),
  'timing?': SubscriptionTimingSchema.describe(
    'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
  ),
}).describe('Resource create or update operation model.')

export type SubscriptionAddonUpdate = typeof SubscriptionAddonUpdateSchema.infer

export const SubscriptionAlignmentSchema = type({
  'billablesMustAlign?': type('boolean').describe(
    "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
  ),
  'currentAlignedBillingPeriod?': PeriodSchema.describe(
    'The current billing period. Only has value if the subscription is aligned and active.',
  ),
}).describe('Alignment details enriched with the current billing period.')

export type SubscriptionAlignment = typeof SubscriptionAlignmentSchema.infer

export const SubscriptionErrorExtensionsSchema = type({
  validationErrors: type(ErrorExtensionSchema).array(),
}).describe('Error extensions for the Subscription Errors.')

export type SubscriptionErrorExtensions = typeof SubscriptionErrorExtensionsSchema.infer

export const SubscriptionBadRequestErrorResponseSchema = type({
  type: type('string.url').describe('Type contains a URI that identifies the problem type.'),
  title: type('string').describe('A a short, human-readable summary of the problem type.'),
  'status?': type('number.integer >= 400 & number.integer <= 599').describe(
    'The HTTP status code generated by the origin server for this occurrence of the problem.',
  ),
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  instance: type('string.url').describe(
    'A URI reference that identifies the specific occurrence of the problem.',
  ),
  'extensions?': SubscriptionErrorExtensionsSchema.describe(
    'Additional properties specific to the problem type may be present.',
  ),
}).describe(
  'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
)

export type SubscriptionBadRequestErrorResponse =
  typeof SubscriptionBadRequestErrorResponseSchema.infer

export const SubscriptionChangeSchema = type(PlanSubscriptionChangeSchema)
  .or(CustomSubscriptionChangeSchema)
  .describe('Change a subscription.')

export type SubscriptionChange = typeof SubscriptionChangeSchema.infer

export const SubscriptionItemIncludedSchema = type({
  feature: FeatureSchema.describe('The feature the customer is entitled to use.'),
  'entitlement?': EntitlementSchema.describe('The entitlement of the Subscription Item.'),
}).describe('Included contents like Entitlement, or the Feature.')

export type SubscriptionItemIncluded = typeof SubscriptionItemIncludedSchema.infer

export const SubscriptionItemSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The identifier of the RateCard.\nSubscriptionItem/RateCard can be identified, it has a reference:\n\n1. If a Feature is associated with the SubscriptionItem, it is identified by the Feature\n1.1 It can be an ID reference, for an exact version of the Feature (Features can change across versions)\n1.2 It can be a Key reference, which always refers to the latest (active or inactive) version of a Feature\n\n2. If a Feature is not associated with the SubscriptionItem, it is referenced by the Price\n\nWe say "referenced by the Price" regardless of how a price itself is referenced, it colloquially makes sense to say "paying the same price for the same thing". In practice this should be derived from what\'s printed on the invoice line-item.',
    ),
  'currency?': CurrencyCodeOrCustomSchema.describe(
    "The materialized currency of the item's rate card. Present for priced items.",
  ),
  'featureKey?': type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("The feature's key (if present)."),
  billingCadence: type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  )
    .or('null')
    .describe(
      'The billing cadence of the rate card.\nWhen null, the rate card is a one-time purchase.',
    ),
  price: type(RateCardUsageBasedPriceSchema)
    .or('null')
    .describe('The price of the rate card.\nWhen null, the feature or service is free.'),
  'discounts?': DiscountsSchema.describe('The discounts applied to the rate card.'),
  'included?': SubscriptionItemIncludedSchema.describe(
    'Describes what access is gained via the SubscriptionItem',
  ),
  'taxConfig?': TaxConfigSchema.describe(
    'The tax config of the Subscription Item.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
  ),
}).describe('The actual contents of the Subscription, what the user gets, what they pay, etc...')

export type SubscriptionItem = typeof SubscriptionItemSchema.infer

export const SubscriptionPhaseExpandedSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A locally unique identifier for the resource.'),
  'discounts?': DiscountsSchema.describe('The discounts on the plan.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time from which the phase is active.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The until which the Phase is active.'),
  items: type(SubscriptionItemSchema)
    .array()
    .describe(
      'The items of the phase. The structure is flattened to better conform to the Plan API.\nThe timelines are flattened according to the following rules:\n- for the current phase, the `items` contains only the active item for each key\n- for past phases, the `items` contains only the last item for each key\n- for future phases, the `items` contains only the first version of the item for each key',
    ),
  itemTimelines: type({ '[string]': type(SubscriptionItemSchema).array() }).describe(
    'Includes all versions of the items on each key, including all edits, scheduled changes, etc...',
  ),
}).describe('Expanded subscription phase')

export type SubscriptionPhaseExpanded = typeof SubscriptionPhaseExpandedSchema.infer

export const SubscriptionExpandedSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence start of the resource.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The cadence end of the resource.'),
  'annotations?': AnnotationsSchema.describe(
    'Set of key-value pairs managed by the system. Cannot be modified by user.',
  ),
  status: SubscriptionStatusSchema.describe('The status of the subscription.'),
  customerId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The customer ID of the subscription.'),
  'plan?': PlanReferenceSchema.describe('The plan of the subscription.'),
  currency: CurrencyCodeSchema.describe('The fiat currency in which the subscription is invoiced.'),
  costBasisMode: SubscriptionCostBasisModeSchema.describe(
    'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
  ),
  costBasisPins: type(SubscriptionCostBasisPinSchema)
    .array()
    .describe('Cost bases pinned to custom-currency pairs for this subscription.'),
  billingCadence: type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
  ),
  'proRatingConfig?': ProRatingConfigSchema.describe(
    'The pro-rating configuration for the subscriptions.',
  ),
  billingAnchor: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The normalizedbilling anchor of the subscription.'),
  'billingStartsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
  ),
  settlementMode: BillingSettlementModeSchema.describe(
    'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  ),
  'alignment?': SubscriptionAlignmentSchema.describe(
    'Alignment details enriched with the current billing period.',
  ),
  phases: type(SubscriptionPhaseExpandedSchema).array().describe('The phases of the subscription.'),
}).describe('Expanded subscription')

export type SubscriptionExpanded = typeof SubscriptionExpandedSchema.infer

export const SubscriptionChangeResponseBodySchema = type({
  current: SubscriptionSchema.describe('The current subscription before the change.'),
  next: SubscriptionExpandedSchema.describe('The new state of the subscription after the change.'),
}).describe('Response body for subscription change.')

export type SubscriptionChangeResponseBody = typeof SubscriptionChangeResponseBodySchema.infer

export const SubscriptionConflictErrorResponseSchema = type({
  type: type('string.url').describe('Type contains a URI that identifies the problem type.'),
  title: type('string').describe('A a short, human-readable summary of the problem type.'),
  'status?': type('number.integer >= 400 & number.integer <= 599').describe(
    'The HTTP status code generated by the origin server for this occurrence of the problem.',
  ),
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  instance: type('string.url').describe(
    'A URI reference that identifies the specific occurrence of the problem.',
  ),
  'extensions?': SubscriptionErrorExtensionsSchema.describe(
    'Additional properties specific to the problem type may be present.',
  ),
}).describe(
  'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
)

export type SubscriptionConflictErrorResponse = typeof SubscriptionConflictErrorResponseSchema.infer

export const SubscriptionCreateSchema = type(PlanSubscriptionCreateSchema)
  .or(CustomSubscriptionCreateSchema)
  .describe('Create a subscription.')

export type SubscriptionCreate = typeof SubscriptionCreateSchema.infer

export const SubscriptionEditOperationSchema = type(
  type(
    type(
      type(
        type(type(EditSubscriptionAddItemSchema).and({ op: "'add_item'" })).or(
          type(EditSubscriptionRemoveItemSchema).and({ op: "'remove_item'" }),
        ),
      ).or(type(EditSubscriptionAddPhaseSchema).and({ op: "'add_phase'" })),
    ).or(type(EditSubscriptionRemovePhaseSchema).and({ op: "'remove_phase'" })),
  ).or(type(EditSubscriptionStretchPhaseSchema).and({ op: "'stretch_phase'" })),
)
  .or(type(EditSubscriptionUnscheduleEditSchema).and({ op: "'unschedule_edit'" }))
  .describe('The operation to be performed on the subscription.')

export type SubscriptionEditOperation = typeof SubscriptionEditOperationSchema.infer

export const SubscriptionEditSchema = type({
  customizations: type(type(SubscriptionEditOperationSchema).array())
    .and(type('unknown[] <= 100'))
    .describe(
      'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
    ),
  'timing?': SubscriptionTimingSchema.describe(
    'Whether the billing period should be restarted.Timing configuration to allow for the changes to take effect at different times.',
  ),
}).describe('Subscription edit input.')

export type SubscriptionEdit = typeof SubscriptionEditSchema.infer

export const SubscriptionPaginatedResponseSchema = type({
  totalCount: type('number.integer').describe('The total number of items.'),
  page: type('number.integer').describe('The page index.'),
  pageSize: type('number.integer').describe('The maximum number of items per page.'),
  items: type(SubscriptionSchema).array().describe('The items in the current page.'),
}).describe('Paginated response')

export type SubscriptionPaginatedResponse = typeof SubscriptionPaginatedResponseSchema.infer

export const SubscriptionPhaseSchema = type({
  id: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('A unique identifier for the resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Human-readable name for the resource. Between 1 and 256 characters.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional description of the resource. Maximum 1024 characters.'),
  'metadata?': type(MetadataSchema).or('null').describe('Additional metadata for the resource.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was last updated.'),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the resource was permanently deleted.'),
  key: type('string')
    .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A locally unique identifier for the resource.'),
  'discounts?': DiscountsSchema.describe('The discounts on the plan.'),
  activeFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time from which the phase is active.'),
  'activeTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The until which the Phase is active.'),
}).describe('Subscription phase, analogous to plan phases.')

export type SubscriptionPhase = typeof SubscriptionPhaseSchema.infer

export const ULIDOrExternalKeySchema = type(
  type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
)
  .or(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
      .describe('ExternalKey is a looser version of key.'),
  )
  .describe(
    'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
  )

export type ULIDOrExternalKey = typeof ULIDOrExternalKeySchema.infer

export const UnauthorizedProblemResponseSchema = UnexpectedProblemResponseSchema.describe(
  'The request has not been applied because it lacks valid authentication credentials for the target resource.',
)

export type UnauthorizedProblemResponse = typeof UnauthorizedProblemResponseSchema.infer

export const ValidationErrorProblemResponseSchema = type({
  type: type('string.url').describe('Type contains a URI that identifies the problem type.'),
  title: type('string').describe('A a short, human-readable summary of the problem type.'),
  'status?': type('number.integer >= 400 & number.integer <= 599').describe(
    'The HTTP status code generated by the origin server for this occurrence of the problem.',
  ),
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  instance: type('string.url').describe(
    'A URI reference that identifies the specific occurrence of the problem.',
  ),
  'extensions?': type({ 'validationErrors?': type(ValidationErrorSchema).array() }).describe(
    'Validation issues.',
  ),
}).describe('A BadRequestError with a validationErrors extension.')

export type ValidationErrorProblemResponse = typeof ValidationErrorProblemResponseSchema.infer

export const VoidInvoiceLineDiscardActionSchema = type({
  type: type("'discard'").describe('The action to take on the line item.'),
}).describe(
  'VoidInvoiceLineDiscardAction describes how to handle the voidied line item in the invoice.',
)

export type VoidInvoiceLineDiscardAction = typeof VoidInvoiceLineDiscardActionSchema.infer

export const VoidInvoiceLinePendingActionCreateSchema = type({
  type: type("'pending'").describe('The action to take on the line item.'),
  'nextInvoiceAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
  ),
}).describe(
  'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
)

export type VoidInvoiceLinePendingActionCreate =
  typeof VoidInvoiceLinePendingActionCreateSchema.infer

export const VoidInvoiceLineActionCreateSchema = type(
  type(VoidInvoiceLineDiscardActionSchema).and({ type: "'discard'" }),
)
  .or(type(VoidInvoiceLinePendingActionCreateSchema).and({ type: "'pending'" }))
  .describe(
    'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  )

export type VoidInvoiceLineActionCreate = typeof VoidInvoiceLineActionCreateSchema.infer

export const VoidInvoiceActionCreateSchema = type({
  percentage: PercentageSchema.describe(
    'How much of the total line items to be voided? (e.g. 100% means all charges are voided)',
  ),
  action: VoidInvoiceLineActionCreateSchema.describe('The action to take on the line items.'),
}).describe('InvoiceVoidAction describes how to handle the voided line items.')

export type VoidInvoiceActionCreate = typeof VoidInvoiceActionCreateSchema.infer

export const VoidInvoiceLinePendingActionCreateItemSchema = type({
  type: type("'pending'").describe('The action to take on the line item.'),
  'nextInvoiceAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
  ),
}).describe(
  'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
)

export type VoidInvoiceLinePendingActionCreateItem =
  typeof VoidInvoiceLinePendingActionCreateItemSchema.infer

export const VoidInvoiceLineActionCreateItemSchema = type(
  type(VoidInvoiceLineDiscardActionSchema).and({ type: "'discard'" }),
)
  .or(type(VoidInvoiceLinePendingActionCreateItemSchema).and({ type: "'pending'" }))
  .describe(
    'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  )

export type VoidInvoiceLineActionCreateItem = typeof VoidInvoiceLineActionCreateItemSchema.infer

export const VoidInvoiceActionCreateItemSchema = type({
  percentage: PercentageSchema.describe(
    'How much of the total line items to be voided? (e.g. 100% means all charges are voided)',
  ),
  action: VoidInvoiceLineActionCreateItemSchema.describe('The action to take on the line items.'),
}).describe('InvoiceVoidAction describes how to handle the voided line items.')

export type VoidInvoiceActionCreateItem = typeof VoidInvoiceActionCreateItemSchema.infer

export const VoidInvoiceActionLineOverrideSchema = type({
  lineId: type('string')
    .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .describe('The line item ID to override.'),
  action: VoidInvoiceActionCreateItemSchema.describe('The action to take on the line item.'),
}).describe(
  'VoidInvoiceLineOverride describes how to handle a specific line item in the invoice when voiding.',
)

export type VoidInvoiceActionLineOverride = typeof VoidInvoiceActionLineOverrideSchema.infer

export const VoidInvoiceActionInputSchema = type({
  action: VoidInvoiceActionCreateSchema.describe('The action to take on the voided line items.'),
  reason: type('string').describe('The reason for voiding the invoice.'),
  'overrides?': type(type(VoidInvoiceActionLineOverrideSchema).array())
    .or('null')
    .describe(
      'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
    ),
}).describe('Request to void an invoice')

export type VoidInvoiceActionInput = typeof VoidInvoiceActionInputSchema.infer

export const VoidInvoiceLineActionTypeSchema = type("'discard' | 'pending'").describe(
  'VoidInvoiceLineActionType describes how to handle the voidied line item in the invoice.',
)

export type VoidInvoiceLineActionType = typeof VoidInvoiceLineActionTypeSchema.infer

export const WindowedBalanceHistorySchema = type({
  windowedHistory: type(BalanceHistoryWindowSchema)
    .array()
    .describe(
      'The windowed balance history.\n- It only returns rows for windows where there was usage.\n- The windows are inclusive at their start and exclusive at their end.\n- The last window may be smaller than the window size and is inclusive at both ends.',
    ),
  burndownHistory: type(GrantBurnDownHistorySegmentSchema)
    .array()
    .describe('Grant burndown history.'),
}).describe('The windowed balance history.')

export type WindowedBalanceHistory = typeof WindowedBalanceHistorySchema.infer

export const AddonOrderByOrderingOrderParamsSchema = SortOrderSchema
export const AddonOrderByOrderingOrderByParamsSchema = AddonOrderBySchema
export const BillingProfileCustomerOverrideOrderByOrderingOrderParamsSchema = SortOrderSchema
export const BillingProfileCustomerOverrideOrderByOrderingOrderByParamsSchema =
  BillingProfileCustomerOverrideOrderBySchema
export const BillingProfileListCustomerOverridesParamsBillingProfileParamsSchema = type(
  'unknown',
).pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    type('string')
      .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  ).array(),
)
export const BillingProfileListCustomerOverridesParamsCustomerIdParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    type('string')
      .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  ).array(),
)
export const BillingProfileListCustomerOverridesParamsCustomerKeyParamsSchema = type('string')
export const BillingProfileListCustomerOverridesParamsCustomerNameParamsSchema = type('string')
export const BillingProfileListCustomerOverridesParamsCustomerPrimaryEmailParamsSchema =
  type('string')
export const BillingProfileListCustomerOverridesParamsCustomersWithoutPinnedProfileParamsSchema =
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  )
export const BillingProfileListCustomerOverridesParamsExpandParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(BillingProfileCustomerOverrideExpandSchema).array(),
)
export const BillingProfileListCustomerOverridesParamsIncludeAllCustomersParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const BillingProfileOrderByOrderingOrderParamsSchema = SortOrderSchema
export const BillingProfileOrderByOrderingOrderByParamsSchema = BillingProfileOrderBySchema
export const CursorPaginationCursorParamsSchema = type('string')
export const CursorPaginationLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 100')
export const CustomerOrderByOrderingOrderParamsSchema = SortOrderSchema
export const CustomerOrderByOrderingOrderByParamsSchema = CustomerOrderBySchema
export const CustomerSubscriptionOrderByOrderingOrderParamsSchema = SortOrderSchema
export const CustomerSubscriptionOrderByOrderingOrderByParamsSchema =
  CustomerSubscriptionOrderBySchema
export const EntitlementOrderByOrderingOrderParamsSchema = SortOrderSchema
export const EntitlementOrderByOrderingOrderByParamsSchema = EntitlementOrderBySchema
export const FeatureOrderByOrderingOrderParamsSchema = SortOrderSchema
export const FeatureOrderByOrderingOrderByParamsSchema = FeatureOrderBySchema
export const GrantOrderByOrderingOrderParamsSchema = SortOrderSchema
export const GrantOrderByOrderingOrderByParamsSchema = GrantOrderBySchema
export const InvoiceListParamsCreatedAfterParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const InvoiceListParamsCreatedBeforeParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const InvoiceListParamsCustomersParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    type('string')
      .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
  ).array(),
)
export const InvoiceListParamsExpandParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(InvoiceExpandSchema).array(),
)
export const InvoiceListParamsExtendedStatusesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const InvoiceListParamsIncludeDeletedParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const InvoiceListParamsIssuedAfterParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const InvoiceListParamsIssuedBeforeParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const InvoiceListParamsPeriodStartAfterParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const InvoiceListParamsPeriodStartBeforeParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const InvoiceListParamsStatusesParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(InvoiceStatusSchema).array(),
)
export const InvoiceOrderByOrderingOrderParamsSchema = SortOrderSchema
export const InvoiceOrderByOrderingOrderByParamsSchema = InvoiceOrderBySchema
export const LimitOffsetLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const LimitOffsetOffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const MarketplaceApiKeyInstallRequestTypeParamsSchema = AppTypeSchema
export const MarketplaceInstallRequestTypeParamsSchema = AppTypeSchema
export const MarketplaceOAuth2InstallAuthorizeRequestTypeParamsSchema = AppTypeSchema
export const MeterOrderByOrderingOrderParamsSchema = SortOrderSchema
export const MeterOrderByOrderingOrderByParamsSchema = MeterOrderBySchema
export const MeterQueryClientIdParamsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
export const MeterQueryFilterCustomerIdParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type('string[]').and(type('unknown[] <= 100')),
)
export const MeterQueryFilterGroupByParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
    const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : data
  },
  type({ '[string]': 'string' }),
)
export const MeterQueryFromParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const MeterQueryGroupByParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const MeterQuerySubjectParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const MeterQueryToParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const MeterQueryWindowSizeParamsSchema = WindowSizeSchema
export const MeterQueryWindowTimeZoneParamsSchema = type('string')
export const NotificationChannelOrderByOrderingOrderParamsSchema = SortOrderSchema
export const NotificationChannelOrderByOrderingOrderByParamsSchema =
  NotificationChannelOrderBySchema
export const NotificationEventOrderByOrderingOrderParamsSchema = SortOrderSchema
export const NotificationEventOrderByOrderingOrderByParamsSchema = NotificationEventOrderBySchema
export const NotificationRuleOrderByOrderingOrderParamsSchema = SortOrderSchema
export const NotificationRuleOrderByOrderingOrderByParamsSchema = NotificationRuleOrderBySchema
export const OAuth2AuthorizationCodeGrantErrorParamsErrorParamsSchema =
  OAuth2AuthorizationCodeGrantErrorTypeSchema
export const OAuth2AuthorizationCodeGrantErrorParamsErrorDescriptionParamsSchema = type('string')
export const OAuth2AuthorizationCodeGrantErrorParamsErrorUriParamsSchema = type('string')
export const OAuth2AuthorizationCodeGrantSuccessParamsCodeParamsSchema = type('string')
export const OAuth2AuthorizationCodeGrantSuccessParamsStateParamsSchema = type('string')
export const PaginationPageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')
export const PaginationPageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const PlanAddonOrderByOrderingOrderParamsSchema = SortOrderSchema
export const PlanAddonOrderByOrderingOrderByParamsSchema = PlanAddonOrderBySchema
export const PlanOrderByOrderingOrderParamsSchema = SortOrderSchema
export const PlanOrderByOrderingOrderByParamsSchema = PlanOrderBySchema
export const ListCustomerAppDataParamsTypeParamsSchema = AppTypeSchema
export const QueryCustomerGetParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(CustomerExpandSchema).array(),
)
export const QueryCustomerListExpandParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(CustomerExpandSchema).array(),
)
export const QueryCustomerListIncludeDeletedParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QueryCustomerListKeyParamsSchema = type('string')
export const QueryCustomerListNameParamsSchema = type('string')
export const QueryCustomerListPlanKeyParamsSchema = type('string')
export const QueryCustomerListPrimaryEmailParamsSchema = type('string')
export const QueryCustomerListSubjectParamsSchema = type('string')
export const QueryMeterListIncludeDeletedParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))

export const PortalTokenAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description: 'Consumer portal token.',
}

export const getApiV1AddonsHandler = defineHandler({
  query: {
    '~standard': type({
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'key?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('A key is a unique string that is used to identify a resource.'),
        ).array(),
      ),
      'keyVersion?': type({
        '[string]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AddonStatusSchema).array(),
      ),
      'currency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CurrencyCodeSchema).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': AddonOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': AddonPaginatedResponseSchema['~standard'] },
})

export const postApiV1AddonsHandler = defineHandler({
  json: { '~standard': AddonCreateSchema['~standard'] },
  response: { '~standard': AddonSchema['~standard'] },
})

export const getApiV1AddonsAddonIdHandler = defineHandler({
  param: {
    '~standard': type({
      addonId: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeLatest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AddonSchema['~standard'] },
})

export const putApiV1AddonsAddonIdHandler = defineHandler({
  param: {
    '~standard': type({
      addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': AddonReplaceUpdateSchema['~standard'] },
  response: { '~standard': AddonSchema['~standard'] },
})

export const deleteApiV1AddonsAddonIdHandler = defineHandler({
  param: {
    '~standard': type({
      addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const postApiV1AddonsAddonIdArchiveHandler = defineHandler({
  param: {
    '~standard': type({
      addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': AddonSchema['~standard'] },
})

export const postApiV1AddonsAddonIdPublishHandler = defineHandler({
  param: {
    '~standard': type({
      addonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': AddonSchema['~standard'] },
})

export const getApiV1AppsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': AppPaginatedResponseSchema['~standard'] },
})

export const postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': CustomInvoicingDraftSynchronizedRequestSchema['~standard'] },
})

export const postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': CustomInvoicingFinalizedRequestSchema['~standard'] },
})

export const postApiV1AppsCustomInvoicingInvoiceIdPaymentStatusHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': CustomInvoicingUpdatePaymentStatusRequestSchema['~standard'] },
})

export const getApiV1AppsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': AppSchema['~standard'] },
})

export const putApiV1AppsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': AppReplaceUpdateSchema['~standard'] },
  response: { '~standard': AppSchema['~standard'] },
})

export const deleteApiV1AppsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
})

export const putApiV1AppsIdStripeApiKeyHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': StripeAPIKeyInputSchema['~standard'] },
})

export const postApiV1AppsIdStripeWebhookHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': StripeWebhookEventSchema['~standard'] },
  response: { '~standard': StripeWebhookResponseSchema['~standard'] },
})

export const getApiV1BillingCustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'billingProfile?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'customersWithoutPinnedProfile?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeAllCustomers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'customerId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'customerName?': 'string',
      'customerKey?': 'string',
      'customerPrimaryEmail?': 'string',
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BillingProfileCustomerOverrideExpandSchema).array(),
      ),
      'order?': SortOrderSchema,
      'orderBy?': BillingProfileCustomerOverrideOrderBySchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: {
    '~standard': BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema['~standard'],
  },
})

export const getApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BillingProfileCustomerOverrideExpandSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BillingProfileCustomerOverrideWithDetailsSchema['~standard'] },
})

export const putApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': BillingProfileCustomerOverrideCreateSchema['~standard'] },
  response: { '~standard': BillingProfileCustomerOverrideWithDetailsSchema['~standard'] },
})

export const deleteApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const postApiV1BillingCustomersCustomerIdInvoicesPendingLinesHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': InvoicePendingLineCreateInputSchema['~standard'] },
  response: { '~standard': InvoicePendingLineCreateResponseSchema['~standard'] },
})

export const postApiV1BillingCustomersCustomerIdInvoicesSimulateHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': InvoiceSimulationInputSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getApiV1BillingInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InvoiceStatusSchema).array(),
      ),
      'extendedStatuses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'issuedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'issuedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'periodStartAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'periodStartBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InvoiceExpandSchema).array(),
      ),
      'customers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': InvoiceOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': InvoicePaginatedResponseSchema['~standard'] },
})

export const postApiV1BillingInvoicesInvoiceHandler = defineHandler({
  json: { '~standard': InvoicePendingLinesActionInputSchema['~standard'] },
  response: { '~standard': type(InvoiceSchema).array()['~standard'] },
})

export const getApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InvoiceExpandSchema).array(),
      ),
      'includeDeletedLines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const putApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': InvoiceReplaceUpdateSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const deleteApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const postApiV1BillingInvoicesInvoiceIdAdvanceHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postApiV1BillingInvoicesInvoiceIdApproveHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postApiV1BillingInvoicesInvoiceIdRetryHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postApiV1BillingInvoicesInvoiceIdTaxesRecalculateHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postApiV1BillingInvoicesInvoiceIdVoidHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': VoidInvoiceActionInputSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getApiV1BillingProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BillingProfileExpandSchema).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': BillingProfileOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': BillingProfilePaginatedResponseSchema['~standard'] },
})

export const postApiV1BillingProfilesHandler = defineHandler({
  json: { '~standard': BillingProfileCreateSchema['~standard'] },
  response: { '~standard': BillingProfileSchema['~standard'] },
})

export const getApiV1BillingProfilesIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BillingProfileExpandSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BillingProfileSchema['~standard'] },
})

export const putApiV1BillingProfilesIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': BillingProfileReplaceUpdateWithWorkflowSchema['~standard'] },
  response: { '~standard': BillingProfileSchema['~standard'] },
})

export const deleteApiV1BillingProfilesIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
})

export const getApiV1CustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': CustomerOrderBySchema,
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': 'string',
      'name?': 'string',
      'primaryEmail?': 'string',
      'subject?': 'string',
      'planKey?': 'string',
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CustomerExpandSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': CustomerPaginatedResponseSchema['~standard'] },
})

export const postApiV1CustomersHandler = defineHandler({
  json: { '~standard': CustomerCreateSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const getApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CustomerExpandSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const putApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  json: { '~standard': CustomerReplaceUpdateSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const deleteApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
})

export const getApiV1CustomersCustomerIdOrKeyAccessHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  response: { '~standard': CustomerAccessSchema['~standard'] },
})

export const getApiV1CustomersCustomerIdOrKeyAppsHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'type?': AppTypeSchema,
    })['~standard'],
  },
  response: { '~standard': CustomerAppDataPaginatedResponseSchema['~standard'] },
})

export const putApiV1CustomersCustomerIdOrKeyAppsHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  json: { '~standard': type(CustomerAppDataCreateOrUpdateItemSchema).array()['~standard'] },
  response: { '~standard': type(CustomerAppDataSchema).array()['~standard'] },
})

export const deleteApiV1CustomersCustomerIdOrKeyAppsAppIdHandler = defineHandler({
  param: {
    '~standard': type({
      customerIdOrKey: ULIDOrExternalKeySchema,
      appId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueHandler = defineHandler({
  param: {
    '~standard': type({
      customerIdOrKey: ULIDOrExternalKeySchema,
      featureKey: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': EntitlementValueSchema['~standard'] },
})

export const getApiV1CustomersCustomerIdOrKeyStripeHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  response: { '~standard': StripeCustomerAppDataSchema['~standard'] },
})

export const putApiV1CustomersCustomerIdOrKeyStripeHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  json: { '~standard': StripeCustomerAppDataBaseSchema['~standard'] },
  response: { '~standard': StripeCustomerAppDataSchema['~standard'] },
})

export const postApiV1CustomersCustomerIdOrKeyStripePortalHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  json: { '~standard': CreateStripeCustomerPortalSessionParamsSchema['~standard'] },
  response: { '~standard': StripeCustomerPortalSessionSchema['~standard'] },
})

export const getApiV1CustomersCustomerIdOrKeySubscriptionsHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubscriptionStatusSchema).array(),
      ),
      'order?': SortOrderSchema,
      'orderBy?': CustomerSubscriptionOrderBySchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': SubscriptionPaginatedResponseSchema['~standard'] },
})

export const getApiV1DebugMetricsHandler = defineHandler({})

export const getApiV1EntitlementsHandler = defineHandler({
  query: {
    '~standard': type({
      'feature?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'entitlementType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EntitlementTypeSchema).array(),
      ),
      'excludeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': EntitlementOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': ListEntitlementsResultSchema['~standard'] },
})

export const getApiV1EntitlementsEntitlementIdHandler = defineHandler({
  param: {
    '~standard': type({
      entitlementId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': EntitlementSchema['~standard'] },
})

export const getApiV1EventsHandler = defineHandler({
  query: {
    '~standard': type({
      'clientId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'ingestedAtFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ingestedAtTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': 'string',
      'subject?': 'string',
      'customerId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': type(IngestedEventSchema).array()['~standard'] },
})

export const postApiV1EventsHandler = defineHandler({
  json: { '~standard': IngestEventsBodySchema['~standard'] },
})

export const getApiV1FeaturesHandler = defineHandler({
  query: {
    '~standard': type({
      'meterSlug?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': FeatureOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': ListFeaturesResultSchema['~standard'] },
})

export const postApiV1FeaturesHandler = defineHandler({
  json: { '~standard': FeatureCreateInputsSchema['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const getApiV1FeaturesFeatureIdHandler = defineHandler({
  param: { '~standard': type({ featureId: 'string' })['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const deleteApiV1FeaturesFeatureIdHandler = defineHandler({
  param: { '~standard': type({ featureId: 'string' })['~standard'] },
})

export const getApiV1GrantsHandler = defineHandler({
  query: {
    '~standard': type({
      'feature?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': GrantOrderBySchema,
    })['~standard'],
  },
  response: {
    '~standard': type(type(EntitlementGrantSchema).array()).or(GrantPaginatedResponseSchema)[
      '~standard'
    ],
  },
})

export const deleteApiV1GrantsGrantIdHandler = defineHandler({
  param: { '~standard': type({ grantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getApiV1InfoCurrenciesHandler = defineHandler({
  response: { '~standard': type(CurrencySchema).array()['~standard'] },
})

export const getApiV1InfoProgressIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ProgressSchema['~standard'] },
})

export const getApiV1MarketplaceListingsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': MarketplaceListingPaginatedResponseSchema['~standard'] },
})

export const getApiV1MarketplaceListingsTypeHandler = defineHandler({
  param: { '~standard': type({ type: AppTypeSchema })['~standard'] },
  response: { '~standard': MarketplaceListingSchema['~standard'] },
})

export const postApiV1MarketplaceListingsTypeInstallHandler = defineHandler({
  param: { '~standard': type({ type: AppTypeSchema })['~standard'] },
  json: { '~standard': MarketplaceInstallRequestPayloadSchema['~standard'] },
  response: { '~standard': MarketplaceInstallResponseSchema['~standard'] },
})

export const postApiV1MarketplaceListingsTypeInstallApikeyHandler = defineHandler({
  param: { '~standard': type({ type: AppTypeSchema })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe(
        "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
      ),
      'createBillingProfile?': type('boolean').describe(
        'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
      ),
      apiKey: type('string').describe(
        'The API key for the provider.\nFor example, the Stripe API key.',
      ),
    })['~standard'],
  },
  response: { '~standard': MarketplaceInstallResponseSchema['~standard'] },
})

export const getApiV1MarketplaceListingsTypeInstallOauth2Handler = defineHandler({
  param: { '~standard': type({ type: AppTypeSchema })['~standard'] },
  response: { '~standard': ClientAppStartResponseSchema['~standard'] },
})

export const getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeHandler = defineHandler({
  param: { '~standard': type({ type: AppTypeSchema })['~standard'] },
  query: {
    '~standard': type({
      'state?': 'string',
      'code?': 'string',
      'error?': OAuth2AuthorizationCodeGrantErrorTypeSchema,
      'error_description?': 'string',
      'error_uri?': 'string',
    })['~standard'],
  },
})

export const getApiV1MetersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': MeterOrderBySchema,
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(MeterSchema).array()['~standard'] },
})

export const postApiV1MetersHandler = defineHandler({
  json: { '~standard': MeterCreateSchema['~standard'] },
  response: { '~standard': MeterSchema['~standard'] },
})

export const getApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: {
    '~standard': type({
      meterIdOrSlug: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  response: { '~standard': MeterSchema['~standard'] },
})

export const putApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: {
    '~standard': type({
      meterIdOrSlug: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  json: { '~standard': MeterUpdateSchema['~standard'] },
  response: { '~standard': MeterSchema['~standard'] },
})

export const deleteApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: {
    '~standard': type({
      meterIdOrSlug: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesHandler = defineHandler({
  param: {
    '~standard': type({
      meterIdOrSlug: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      groupByKey: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1MetersMeterIdOrSlugQueryHandler = defineHandler({
  param: {
    '~standard': type({
      meterIdOrSlug: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'windowSize?': WindowSizeSchema,
      'windowTimeZone?': 'string',
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filterCustomerId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 100')),
      ),
      'filterGroupBy?': type({ '[string]': 'string' }),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': MeterQueryResultSchema['~standard'] },
})

export const postApiV1MetersMeterIdOrSlugQueryHandler = defineHandler({
  param: {
    '~standard': type({
      meterIdOrSlug: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  json: { '~standard': MeterQueryRequestSchema['~standard'] },
  response: { '~standard': MeterQueryResultSchema['~standard'] },
})

export const getApiV1MetersMeterIdOrSlugSubjectsHandler = defineHandler({
  param: {
    '~standard': type({
      meterIdOrSlug: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1NotificationChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': NotificationChannelOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': NotificationChannelPaginatedResponseSchema['~standard'] },
})

export const postApiV1NotificationChannelsHandler = defineHandler({
  json: { '~standard': NotificationChannelCreateRequestSchema['~standard'] },
  response: { '~standard': NotificationChannelSchema['~standard'] },
})

export const getApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': NotificationChannelSchema['~standard'] },
})

export const putApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': NotificationChannelCreateRequestSchema['~standard'] },
  response: { '~standard': NotificationChannelSchema['~standard'] },
})

export const deleteApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getApiV1NotificationEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'feature?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'rule?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'channel?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': NotificationEventOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': NotificationEventPaginatedResponseSchema['~standard'] },
})

export const getApiV1NotificationEventsEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
  response: { '~standard': NotificationEventSchema['~standard'] },
})

export const postApiV1NotificationEventsEventIdResendHandler = defineHandler({
  param: {
    '~standard': type({
      eventId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': NotificationEventResendRequestSchema['~standard'] },
})

export const getApiV1NotificationRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'feature?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe(
              'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
            ),
        ).array(),
      ),
      'channel?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': NotificationRuleOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': NotificationRulePaginatedResponseSchema['~standard'] },
})

export const postApiV1NotificationRulesHandler = defineHandler({
  json: { '~standard': NotificationRuleCreateRequestSchema['~standard'] },
  response: { '~standard': NotificationRuleSchema['~standard'] },
})

export const getApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': NotificationRuleSchema['~standard'] },
})

export const putApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': NotificationRuleCreateRequestSchema['~standard'] },
  response: { '~standard': NotificationRuleSchema['~standard'] },
})

export const deleteApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
})

export const postApiV1NotificationRulesRuleIdTestHandler = defineHandler({
  param: {
    '~standard': type({ ruleId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': NotificationEventSchema['~standard'] },
})

export const getApiV1PlansHandler = defineHandler({
  query: {
    '~standard': type({
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'key?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('A key is a unique string that is used to identify a resource.'),
        ).array(),
      ),
      'keyVersion?': type({
        '[string]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PlanStatusSchema).array(),
      ),
      'currency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CurrencyCodeSchema).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': PlanOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': PlanPaginatedResponseSchema['~standard'] },
})

export const postApiV1PlansHandler = defineHandler({
  json: { '~standard': PlanCreateSchema['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const postApiV1PlansPlanIdOrKeyNextHandler = defineHandler({
  param: {
    '~standard': type({
      planIdOrKey: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  response: { '~standard': PlanSchema['~standard'] },
})

export const getApiV1PlansPlanIdHandler = defineHandler({
  param: {
    '~standard': type({
      planId: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeLatest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PlanSchema['~standard'] },
})

export const putApiV1PlansPlanIdHandler = defineHandler({
  param: {
    '~standard': type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': PlanReplaceUpdateSchema['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const deleteApiV1PlansPlanIdHandler = defineHandler({
  param: {
    '~standard': type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
})

export const getApiV1PlansPlanIdAddonsHandler = defineHandler({
  param: {
    '~standard': type({
      planId: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .describe('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        ).array(),
      ),
      'key?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('A key is a unique string that is used to identify a resource.'),
        ).array(),
      ),
      'keyVersion?': type({
        '[string]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': PlanAddonOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': PlanAddonPaginatedResponseSchema['~standard'] },
})

export const postApiV1PlansPlanIdAddonsHandler = defineHandler({
  param: {
    '~standard': type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': PlanAddonCreateSchema['~standard'] },
  response: { '~standard': PlanAddonSchema['~standard'] },
})

export const getApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: {
    '~standard': type({
      planId: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      planAddonId: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  response: { '~standard': PlanAddonSchema['~standard'] },
})

export const putApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: {
    '~standard': type({
      planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      planAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': PlanAddonReplaceUpdateSchema['~standard'] },
  response: { '~standard': PlanAddonSchema['~standard'] },
})

export const deleteApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: {
    '~standard': type({
      planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      planAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const postApiV1PlansPlanIdArchiveHandler = defineHandler({
  param: {
    '~standard': type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': PlanSchema['~standard'] },
})

export const postApiV1PlansPlanIdPublishHandler = defineHandler({
  param: {
    '~standard': type({ planId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': PlanSchema['~standard'] },
})

export const getApiV1PortalMetersMeterSlugQueryHandler = defineHandler({
  param: {
    '~standard': type({
      meterSlug: type('string')
        .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'windowSize?': WindowSizeSchema,
      'windowTimeZone?': 'string',
      'filterCustomerId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 100')),
      ),
      'filterGroupBy?': type({ '[string]': 'string' }),
      'groupBy?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': MeterQueryResultSchema['~standard'] },
})

export const getApiV1PortalTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': type(PortalTokenSchema).array()['~standard'] },
})

export const postApiV1PortalTokensHandler = defineHandler({
  json: { '~standard': PortalTokenSchema['~standard'] },
  response: { '~standard': PortalTokenSchema['~standard'] },
})

export const postApiV1PortalTokensInvalidateHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': type('string').describe('Invalidate a portal token by ID.'),
      'subject?': type('string').describe('Invalidate all portal tokens for a subject.'),
    })['~standard'],
  },
})

export const postApiV1StripeCheckoutSessionsHandler = defineHandler({
  json: { '~standard': CreateStripeCheckoutSessionRequestSchema['~standard'] },
  response: { '~standard': CreateStripeCheckoutSessionResultSchema['~standard'] },
})

export const getApiV1SubjectsHandler = defineHandler({
  response: { '~standard': type(SubjectSchema).array()['~standard'] },
})

export const postApiV1SubjectsHandler = defineHandler({
  json: { '~standard': type(SubjectUpsertSchema).array()['~standard'] },
  response: { '~standard': type(SubjectSchema).array()['~standard'] },
})

export const getApiV1SubjectsSubjectIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ subjectIdOrKey: 'string' })['~standard'] },
  response: { '~standard': SubjectSchema['~standard'] },
})

export const deleteApiV1SubjectsSubjectIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ subjectIdOrKey: 'string' })['~standard'] },
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsHandler = defineHandler({
  param: { '~standard': type({ subjectIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(EntitlementSchema).array()['~standard'] },
})

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsHandler = defineHandler({
  param: { '~standard': type({ subjectIdOrKey: 'string' })['~standard'] },
  json: { '~standard': EntitlementCreateInputsSchema['~standard'] },
  response: { '~standard': EntitlementSchema['~standard'] },
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: {
      '~standard': type({ subjectIdOrKey: 'string', entitlementIdOrFeatureKey: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orderBy?': GrantOrderBySchema,
      })['~standard'],
    },
    response: { '~standard': type(EntitlementGrantSchema).array()['~standard'] },
  })

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: {
      '~standard': type({ subjectIdOrKey: 'string', entitlementIdOrFeatureKey: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': EntitlementGrantCreateInputSchema['~standard'] },
    response: { '~standard': EntitlementGrantSchema['~standard'] },
  })

export const putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler =
  defineHandler({
    param: {
      '~standard': type({ subjectIdOrKey: 'string', entitlementIdOrFeatureKey: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': EntitlementCreateInputsSchema['~standard'] },
    response: { '~standard': EntitlementSchema['~standard'] },
  })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler =
  defineHandler({
    param: {
      '~standard': type({ subjectIdOrKey: 'string', entitlementIdOrFeatureKey: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
    response: { '~standard': EntitlementValueSchema['~standard'] },
  })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler = defineHandler({
  param: { '~standard': type({ subjectIdOrKey: 'string', entitlementId: 'string' })['~standard'] },
  response: { '~standard': EntitlementSchema['~standard'] },
})

export const deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler = defineHandler({
  param: { '~standard': type({ subjectIdOrKey: 'string', entitlementId: 'string' })['~standard'] },
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryHandler = defineHandler({
  param: { '~standard': type({ subjectIdOrKey: 'string', entitlementId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      windowSize: WindowSizeSchema,
      'windowTimeZone?': 'string',
    })['~standard'],
  },
  response: { '~standard': WindowedBalanceHistorySchema['~standard'] },
})

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetHandler = defineHandler({
  param: { '~standard': type({ subjectIdOrKey: 'string', entitlementId: 'string' })['~standard'] },
  json: { '~standard': ResetEntitlementUsageInputSchema['~standard'] },
})

export const postApiV1SubscriptionsHandler = defineHandler({
  json: { '~standard': SubscriptionCreateSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const getApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': SubscriptionExpandedSchema['~standard'] },
})

export const deleteApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const patchApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': SubscriptionEditSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const getApiV1SubscriptionsSubscriptionIdAddonsHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': type(SubscriptionAddonSchema).array()['~standard'] },
})

export const postApiV1SubscriptionsSubscriptionIdAddonsHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': SubscriptionAddonCreateSchema['~standard'] },
  response: { '~standard': SubscriptionAddonSchema['~standard'] },
})

export const getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      subscriptionAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': SubscriptionAddonSchema['~standard'] },
})

export const patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      subscriptionAddonId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': SubscriptionAddonUpdateSchema['~standard'] },
  response: { '~standard': SubscriptionAddonSchema['~standard'] },
})

export const postApiV1SubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'timing?': SubscriptionTimingSchema.describe(
        'If not provided the subscription is canceled immediately.',
      ),
    })['~standard'],
  },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const postApiV1SubscriptionsSubscriptionIdChangeHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: { '~standard': SubscriptionChangeSchema['~standard'] },
  response: { '~standard': SubscriptionChangeResponseBodySchema['~standard'] },
})

export const postApiV1SubscriptionsSubscriptionIdMigrateHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'timing?': SubscriptionTimingSchema.describe(
        'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
      ),
      'targetVersion?': type('number.integer >= 1').describe(
        'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
      ),
      'startingPhase?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
        ),
      'billingAnchor?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
      ),
    })['~standard'],
  },
  response: { '~standard': SubscriptionChangeResponseBodySchema['~standard'] },
})

export const postApiV1SubscriptionsSubscriptionIdRestoreHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const postApiV1SubscriptionsSubscriptionIdUnscheduleCancelationHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const getApiV2CustomersCustomerIdOrKeyEntitlementsHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  query: {
    '~standard': type({
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': EntitlementOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': EntitlementV2PaginatedResponseSchema['~standard'] },
})

export const postApiV2CustomersCustomerIdOrKeyEntitlementsHandler = defineHandler({
  param: { '~standard': type({ customerIdOrKey: ULIDOrExternalKeySchema })['~standard'] },
  json: { '~standard': EntitlementV2CreateInputsSchema['~standard'] },
  response: { '~standard': EntitlementV2Schema['~standard'] },
})

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
    response: { '~standard': EntitlementV2Schema['~standard'] },
  })

export const deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': SortOrderSchema,
        'orderBy?': GrantOrderBySchema,
      })['~standard'],
    },
    response: { '~standard': GrantV2PaginatedResponseSchema['~standard'] },
  })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
    json: { '~standard': EntitlementGrantCreateInputV2Schema['~standard'] },
    response: { '~standard': EntitlementGrantV2Schema['~standard'] },
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        windowSize: WindowSizeSchema,
        'windowTimeZone?': 'string',
      })['~standard'],
    },
    response: { '~standard': WindowedBalanceHistorySchema['~standard'] },
  })

export const putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
      })['~standard'],
    },
    json: { '~standard': EntitlementV2CreateInputsSchema['~standard'] },
    response: { '~standard': EntitlementV2Schema['~standard'] },
  })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
    json: { '~standard': ResetEntitlementUsageInputSchema['~standard'] },
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: type('string')
          .and(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
    response: { '~standard': EntitlementValueV2Schema['~standard'] },
  })

export const getApiV2EntitlementsHandler = defineHandler({
  query: {
    '~standard': type({
      'feature?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'customerKeys?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'customerIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'entitlementType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EntitlementTypeSchema).array(),
      ),
      'excludeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': EntitlementOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': EntitlementV2PaginatedResponseSchema['~standard'] },
})

export const getApiV2EntitlementsEntitlementIdHandler = defineHandler({
  param: {
    '~standard': type({
      entitlementId: type('string').and(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  response: { '~standard': EntitlementV2Schema['~standard'] },
})

export const getApiV2EventsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'clientId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  response: { '~standard': IngestedEventCursorPaginatedResponseSchema['~standard'] },
})

export const getApiV2GrantsHandler = defineHandler({
  query: {
    '~standard': type({
      'feature?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'customer?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ULIDOrExternalKeySchema).array(),
      ),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': SortOrderSchema,
      'orderBy?': GrantOrderBySchema,
    })['~standard'],
  },
  response: { '~standard': GrantV2PaginatedResponseSchema['~standard'] },
})
