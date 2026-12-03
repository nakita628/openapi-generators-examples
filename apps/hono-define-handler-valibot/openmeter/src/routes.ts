import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MetadataSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'Set of key-value pairs.\nMetadata can be used to store additional information about a resource.',
  ),
  v.metadata({ examples: [{ externalId: '019142cc-a016-796a-8113-1a942fecd26d' }] }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const AnnotationsSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
  v.metadata({ examples: [{ externalId: '019142cc-a016-796a-8113-1a942fecd26d' }] }),
)

export type Annotations = v.InferOutput<typeof AnnotationsSchema>

export const AddonInstanceTypeSchema = v.pipe(
  v.picklist(['single', 'multiple']),
  v.description(
    'The instanceType of the add-on.\nSingle instance add-ons can be added to subscription only once while add-ons with multiple type can be added more then once.',
  ),
)

export type AddonInstanceType = v.InferOutput<typeof AddonInstanceTypeSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
  v.description(
    'Three-letter [ISO4217](https://www.iso.org/iso-4217-currency-codes.html) currency code.\nCustom three-letter currency codes are also supported for convenience.',
  ),
  v.metadata({ examples: ['USD'] }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const AddonStatusSchema = v.pipe(
  v.picklist(['draft', 'active', 'archived']),
  v.description(
    'The status of the add-on defined by the effectiveFrom and effectiveTo properties.',
  ),
)

export type AddonStatus = v.InferOutput<typeof AddonStatusSchema>

export const RateCardMeteredEntitlementSchema = v.pipe(
  v.object({
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    type: v.literal('metered'),
    isSoftLimit: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      ),
    ),
    issueAfterReset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        ),
      ),
    ),
    issueAfterResetPriority: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 1),
      v.description('Defines the grant priority for the default grant.'),
    ),
    preserveOverageAtReset: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      ),
    ),
    usagePeriod: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
        v.description(
          'The interval of the metered entitlement.\nDefaults to the billing cadence of the rate card.',
        ),
      ),
    ),
  }),
  v.description('The entitlement template with a metered entitlement.'),
)

export type RateCardMeteredEntitlement = v.InferOutput<typeof RateCardMeteredEntitlementSchema>

export const RateCardStaticEntitlementSchema = v.pipe(
  v.object({
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    type: v.literal('static'),
    config: v.pipe(
      v.string(),
      v.description(
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
      ),
      v.metadata({ examples: ['{ "integrations": ["github"] }'] }),
    ),
  }),
  v.description('Entitlement template of a static entitlement.'),
)

export type RateCardStaticEntitlement = v.InferOutput<typeof RateCardStaticEntitlementSchema>

export const RateCardBooleanEntitlementSchema = v.pipe(
  v.object({
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    type: v.literal('boolean'),
  }),
  v.description('Entitlement template of a boolean entitlement.'),
)

export type RateCardBooleanEntitlement = v.InferOutput<typeof RateCardBooleanEntitlementSchema>

export const RateCardEntitlementSchema = v.pipe(
  v.union([
    v.intersect([RateCardMeteredEntitlementSchema, v.object({ type: v.literal('metered') })]),
    v.intersect([RateCardStaticEntitlementSchema, v.object({ type: v.literal('static') })]),
    v.intersect([RateCardBooleanEntitlementSchema, v.object({ type: v.literal('boolean') })]),
  ]),
  v.description(
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  ),
)

export type RateCardEntitlement = v.InferOutput<typeof RateCardEntitlementSchema>

export const TaxBehaviorSchema = v.pipe(
  v.picklist(['inclusive', 'exclusive']),
  v.description(
    'Tax behavior.\n\nThis enum is used to specify whether tax is included in the price or excluded from the price.',
  ),
)

export type TaxBehavior = v.InferOutput<typeof TaxBehaviorSchema>

export const StripeTaxConfigSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.regex(/^txcd_\d{8}$/)),
      v.description('Product tax code.\n\nSee: https://docs.stripe.com/tax/tax-codes'),
      v.metadata({ examples: ['txcd_10000000'] }),
    ),
  }),
  v.description('The tax config for Stripe.'),
)

export type StripeTaxConfig = v.InferOutput<typeof StripeTaxConfigSchema>

export const CustomInvoicingTaxConfigSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Tax code.\n\nThe tax code should be interpreted by the custom invoicing provider.',
      ),
    ),
  }),
  v.description('Custom invoicing tax config.'),
)

export type CustomInvoicingTaxConfig = v.InferOutput<typeof CustomInvoicingTaxConfigSchema>

export const TaxConfigSchema = v.pipe(
  v.partial(
    v.object({
      behavior: v.pipe(
        TaxBehaviorSchema,
        v.description(
          "Tax behavior.\n\nIf not specified the billing profile is used to determine the tax behavior.\nIf not specified in the billing profile, the provider's default behavior is used.",
        ),
      ),
      stripe: v.pipe(
        StripeTaxConfigSchema,
        v.description('Stripe tax config.'),
        v.metadata({ deprecated: true }),
      ),
      customInvoicing: v.pipe(
        CustomInvoicingTaxConfigSchema,
        v.description('Custom invoicing tax config.'),
        v.metadata({ deprecated: true }),
      ),
      taxCodeId: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'Tax code reference.\n\nWhen both `taxCodeId` and `stripe.code` are provided, `taxCodeId` takes precedence:\nthe referenced tax code entity is used and `stripe.code` is ignored.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    }),
  ),
  v.description('Set of provider specific tax configs.'),
)

export type TaxConfig = v.InferOutput<typeof TaxConfigSchema>

export const NumericSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\-?[0-9]+(\.[0-9]+)?$/)),
  v.description('Numeric represents an arbitrary precision number.'),
)

export type Numeric = v.InferOutput<typeof NumericSchema>

export const PricePaymentTermSchema = v.pipe(
  v.picklist(['in_advance', 'in_arrears']),
  v.description('The payment term of a flat price.\nOne of: in_advance or in_arrears.'),
)

export type PricePaymentTerm = v.InferOutput<typeof PricePaymentTermSchema>

export const FlatPriceWithPaymentTermSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('flat'), v.description('The type of the price.')),
    amount: v.pipe(NumericSchema, v.description('The amount of the flat price.')),
    paymentTerm: v.pipe(
      v.optional(PricePaymentTermSchema, 'in_advance'),
      v.description('The payment term of the flat price.\nDefaults to in advance.'),
    ),
  }),
  v.description('Flat price with payment term.'),
)

export type FlatPriceWithPaymentTerm = v.InferOutput<typeof FlatPriceWithPaymentTermSchema>

export const PercentageSchema = v.pipe(
  v.number(),
  v.description('Numeric representation of a percentage\n\n50% is represented as 50'),
  v.metadata({ examples: [50] }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const DiscountPercentageSchema = v.pipe(
  v.object({
    percentage: v.pipe(PercentageSchema, v.description('The percentage of the discount.')),
  }),
  v.description('Percentage discount.'),
)

export type DiscountPercentage = v.InferOutput<typeof DiscountPercentageSchema>

export const DiscountUsageSchema = v.pipe(
  v.object({
    quantity: v.pipe(
      NumericSchema,
      v.description('The quantity of the usage discount.\n\nMust be positive.'),
    ),
  }),
  v.description(
    'Usage discount.\n\nUsage discount means that the first N items are free. From billing perspective\nthis means that any usage on a specific feature is considered 0 until this discount\nis exhausted.',
  ),
)

export type DiscountUsage = v.InferOutput<typeof DiscountUsageSchema>

export const DiscountsSchema = v.pipe(
  v.partial(
    v.object({
      percentage: v.pipe(DiscountPercentageSchema, v.description('The percentage discount.')),
      usage: v.pipe(DiscountUsageSchema, v.description('The usage discount.')),
    }),
  ),
  v.description('Discount by type on a price'),
)

export type Discounts = v.InferOutput<typeof DiscountsSchema>

export const RateCardFlatFeeSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('flat_fee'), v.description('The type of the RateCard.')),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A semi-unique identifier for the resource.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The feature the customer is entitled to use.'),
      ),
    ),
    entitlementTemplate: v.optional(
      v.pipe(
        RateCardEntitlementSchema,
        v.description('The entitlement of the rate card.\nOnly available when featureKey is set.'),
      ),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description(
          'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
        ),
      ),
    ),
    billingCadence: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
      ),
      v.description(
        'The billing cadence of the rate card.\nWhen null it means it is a one time fee.',
      ),
    ),
    price: v.pipe(
      v.nullable(FlatPriceWithPaymentTermSchema),
      v.description('The price of the rate card.\nWhen null, the feature or service is free.'),
      v.metadata({ examples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }] }),
    ),
    discounts: v.optional(
      v.pipe(
        DiscountsSchema,
        v.description(
          'The discount of the rate card. For flat fee rate cards only percentage discounts are supported.\nOnly available when price is set.',
        ),
      ),
    ),
  }),
  v.description('A flat fee rate card defines a one-time purchase or a recurring fee.'),
)

export type RateCardFlatFee = v.InferOutput<typeof RateCardFlatFeeSchema>

export const UnitPriceWithCommitmentsSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('unit'), v.description('The type of the price.')),
    amount: v.pipe(NumericSchema, v.description('The amount of the unit price.')),
    minimumAmount: v.optional(
      v.pipe(
        NumericSchema,
        v.description('The customer is committed to spend at least the amount.'),
      ),
    ),
    maximumAmount: v.optional(
      v.pipe(NumericSchema, v.description('The customer is limited to spend at most the amount.')),
    ),
  }),
  v.description('Unit price with spend commitments.'),
)

export type UnitPriceWithCommitments = v.InferOutput<typeof UnitPriceWithCommitmentsSchema>

export const TieredPriceModeSchema = v.pipe(
  v.picklist(['volume', 'graduated']),
  v.description('The mode of the tiered price.'),
)

export type TieredPriceMode = v.InferOutput<typeof TieredPriceModeSchema>

export const FlatPriceSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('flat'), v.description('The type of the price.')),
    amount: v.pipe(NumericSchema, v.description('The amount of the flat price.')),
  }),
  v.description('Flat price.'),
)

export type FlatPrice = v.InferOutput<typeof FlatPriceSchema>

export const UnitPriceSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('unit'), v.description('The type of the price.')),
    amount: v.pipe(NumericSchema, v.description('The amount of the unit price.')),
  }),
  v.description('Unit price.'),
)

export type UnitPrice = v.InferOutput<typeof UnitPriceSchema>

export const PriceTierSchema = v.pipe(
  v.object({
    upToAmount: v.optional(
      v.pipe(
        NumericSchema,
        v.description(
          'Up to and including to this quantity will be contained in the tier.\nIf null, the tier is open-ended.',
        ),
      ),
    ),
    flatPrice: v.pipe(
      v.nullable(FlatPriceSchema),
      v.description('The flat price component of the tier.'),
    ),
    unitPrice: v.pipe(
      v.nullable(UnitPriceSchema),
      v.description('The unit price component of the tier.'),
    ),
  }),
  v.description('A price tier.\nAt least one price component is required in each tier.'),
)

export type PriceTier = v.InferOutput<typeof PriceTierSchema>

export const TieredPriceWithCommitmentsSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('tiered'),
      v.description('The type of the price.\n\nOne of: flat, unit, or tiered.'),
    ),
    mode: v.pipe(
      TieredPriceModeSchema,
      v.description(
        'Defines if the tiering mode is volume-based or graduated:\n- In `volume`-based tiering, the maximum quantity within a period determines the per unit price.\n- In `graduated` tiering, pricing can change as the quantity grows.',
      ),
    ),
    tiers: v.pipe(
      v.pipe(v.array(PriceTierSchema), v.minLength(1)),
      v.description(
        'The tiers of the tiered price.\nAt least one price component is required in each tier.',
      ),
    ),
    minimumAmount: v.optional(
      v.pipe(
        NumericSchema,
        v.description('The customer is committed to spend at least the amount.'),
      ),
    ),
    maximumAmount: v.optional(
      v.pipe(NumericSchema, v.description('The customer is limited to spend at most the amount.')),
    ),
  }),
  v.description('Tiered price with spend commitments.'),
)

export type TieredPriceWithCommitments = v.InferOutput<typeof TieredPriceWithCommitmentsSchema>

export const DynamicPriceWithCommitmentsSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('dynamic'), v.description('The type of the price.')),
    multiplier: v.pipe(
      v.optional(NumericSchema, '1'),
      v.description(
        'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
      ),
    ),
    minimumAmount: v.optional(
      v.pipe(
        NumericSchema,
        v.description('The customer is committed to spend at least the amount.'),
      ),
    ),
    maximumAmount: v.optional(
      v.pipe(NumericSchema, v.description('The customer is limited to spend at most the amount.')),
    ),
  }),
  v.description('Dynamic price with spend commitments.'),
)

export type DynamicPriceWithCommitments = v.InferOutput<typeof DynamicPriceWithCommitmentsSchema>

export const PackagePriceWithCommitmentsSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('package'), v.description('The type of the price.')),
    amount: v.pipe(NumericSchema, v.description('The price of one package.')),
    quantityPerPackage: v.pipe(NumericSchema, v.description('The quantity per package.')),
    minimumAmount: v.optional(
      v.pipe(
        NumericSchema,
        v.description('The customer is committed to spend at least the amount.'),
      ),
    ),
    maximumAmount: v.optional(
      v.pipe(NumericSchema, v.description('The customer is limited to spend at most the amount.')),
    ),
  }),
  v.description('Package price with spend commitments.'),
)

export type PackagePriceWithCommitments = v.InferOutput<typeof PackagePriceWithCommitmentsSchema>

export const RateCardUsageBasedPriceSchema = v.pipe(
  v.union([
    v.intersect([FlatPriceWithPaymentTermSchema, v.object({ type: v.literal('flat') })]),
    v.intersect([UnitPriceWithCommitmentsSchema, v.object({ type: v.literal('unit') })]),
    v.intersect([TieredPriceWithCommitmentsSchema, v.object({ type: v.literal('tiered') })]),
    v.intersect([DynamicPriceWithCommitmentsSchema, v.object({ type: v.literal('dynamic') })]),
    v.intersect([PackagePriceWithCommitmentsSchema, v.object({ type: v.literal('package') })]),
  ]),
  v.description('The price of the usage based rate card.'),
)

export type RateCardUsageBasedPrice = v.InferOutput<typeof RateCardUsageBasedPriceSchema>

export const RateCardUsageBasedSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('usage_based'), v.description('The type of the RateCard.')),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A semi-unique identifier for the resource.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The feature the customer is entitled to use.'),
      ),
    ),
    entitlementTemplate: v.optional(
      v.pipe(
        RateCardEntitlementSchema,
        v.description('The entitlement of the rate card.\nOnly available when featureKey is set.'),
      ),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description(
          'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
        ),
      ),
    ),
    billingCadence: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description('The billing cadence of the rate card.'),
    ),
    price: v.pipe(
      v.nullable(RateCardUsageBasedPriceSchema),
      v.description('The price of the rate card.\nWhen null, the feature or service is free.'),
    ),
    discounts: v.optional(
      v.pipe(
        DiscountsSchema,
        v.description(
          'The discounts of the rate card.\n\nFlat fee rate cards only support percentage discounts.',
        ),
      ),
    ),
  }),
  v.description('A usage-based rate card defines a price based on usage.'),
)

export type RateCardUsageBased = v.InferOutput<typeof RateCardUsageBasedSchema>

export const RateCardSchema = v.pipe(
  v.union([
    v.intersect([RateCardFlatFeeSchema, v.object({ type: v.literal('flat_fee') })]),
    v.intersect([RateCardUsageBasedSchema, v.object({ type: v.literal('usage_based') })]),
  ]),
  v.description('A rate card defines the pricing and entitlement of a feature or service.'),
)

export type RateCard = v.InferOutput<typeof RateCardSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    field: v.pipe(
      v.string(),
      v.description('The path to the field.'),
      v.metadata({ examples: ['addons/pro/ratecards/token/featureKey'], readOnly: true }),
    ),
    code: v.pipe(
      v.string(),
      v.description('The machine readable description of the error.'),
      v.metadata({ examples: ['invalid_feature_key'], readOnly: true }),
    ),
    message: v.pipe(
      v.string(),
      v.description('The human readable description of the error.'),
      v.metadata({ examples: ['not found feature by key'], readOnly: true }),
    ),
    attributes: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Additional attributes.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Validation errors providing detailed description of the issue.'),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const AddonSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A semi-unique identifier for the resource.'),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    version: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      v.description('Version of the add-on. Incremented when the add-on is updated.'),
      v.metadata({ readOnly: true }),
    ),
    instanceType: v.pipe(
      AddonInstanceTypeSchema,
      v.description('The instanceType of the add-ons. Can be "single" or "multiple".'),
    ),
    currency: v.pipe(
      v.optional(CurrencyCodeSchema, 'USD'),
      v.description('The currency code of the add-on.'),
    ),
    effectiveFrom: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the add-on becomes effective. When not specified, the add-on is a draft.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    effectiveTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the add-on is no longer effective. When not specified, the add-on is effective indefinitely.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    status: v.pipe(
      AddonStatusSchema,
      v.description(
        'The status of the add-on.\nComputed based on the effective start and end dates:\n- draft = no effectiveFrom\n- active = effectiveFrom <= now < effectiveTo\n- archived  = effectiveTo <= now',
      ),
      v.metadata({ readOnly: true }),
    ),
    rateCards: v.pipe(v.array(RateCardSchema), v.description('The rate cards of the add-on.')),
    validationErrors: v.pipe(
      v.nullable(v.array(ValidationErrorSchema)),
      v.description('List of validation errors.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'Add-on allows extending subscriptions with compatible plans with additional ratecards.',
  ),
)

export type Addon = v.InferOutput<typeof AddonSchema>

export const AddonCreateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A semi-unique identifier for the resource.'),
    ),
    instanceType: v.pipe(
      AddonInstanceTypeSchema,
      v.description('The instanceType of the add-ons. Can be "single" or "multiple".'),
    ),
    currency: v.pipe(
      v.optional(CurrencyCodeSchema, 'USD'),
      v.description('The currency code of the add-on.'),
    ),
    rateCards: v.pipe(v.array(RateCardSchema), v.description('The rate cards of the add-on.')),
  }),
  v.description('Resource create operation model.'),
)

export type AddonCreate = v.InferOutput<typeof AddonCreateSchema>

export const AddonOrderBySchema = v.pipe(
  v.picklist(['id', 'key', 'version', 'created_at', 'updated_at']),
  v.description('Order by options for add-ons.'),
)

export type AddonOrderBy = v.InferOutput<typeof AddonOrderBySchema>

export const AddonPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(AddonSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type AddonPaginatedResponse = v.InferOutput<typeof AddonPaginatedResponseSchema>

export const AddonReplaceUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    instanceType: v.pipe(
      AddonInstanceTypeSchema,
      v.description('The instanceType of the add-ons. Can be "single" or "multiple".'),
    ),
    rateCards: v.pipe(v.array(RateCardSchema), v.description('The rate cards of the add-on.')),
  }),
  v.description('Resource update operation model.'),
)

export type AddonReplaceUpdate = v.InferOutput<typeof AddonReplaceUpdateSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
  v.description(
    '[ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 country code.\nCustom two-letter country codes are also supported for convenience.',
  ),
  v.metadata({ examples: ['US'] }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        CountryCodeSchema,
        v.description(
          'Country code in [ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 format.',
        ),
      ),
      postalCode: v.pipe(v.string(), v.description('Postal code.')),
      state: v.pipe(v.string(), v.description('State or province.')),
      city: v.pipe(v.string(), v.description('City.')),
      line1: v.pipe(v.string(), v.description('First line of the address.')),
      line2: v.pipe(v.string(), v.description('Second line of the address.')),
      phoneNumber: v.pipe(v.string(), v.description('Phone number.')),
    }),
  ),
  v.description('Address'),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AlignmentSchema = v.pipe(
  v.partial(
    v.object({
      billablesMustAlign: v.pipe(
        v.boolean(),
        v.description(
          "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Alignment configuration for a plan or subscription.'),
  v.metadata({ deprecated: true }),
)

export type Alignment = v.InferOutput<typeof AlignmentSchema>

export const AppTypeSchema = v.pipe(
  v.picklist(['stripe', 'sandbox', 'custom_invoicing']),
  v.description('Type of the app.'),
)

export type AppType = v.InferOutput<typeof AppTypeSchema>

export const AppCapabilityTypeSchema = v.pipe(
  v.picklist([
    'reportUsage',
    'reportEvents',
    'calculateTax',
    'invoiceCustomers',
    'collectPayments',
  ]),
  v.description('App capability type.'),
)

export type AppCapabilityType = v.InferOutput<typeof AppCapabilityTypeSchema>

export const AppCapabilitySchema = v.pipe(
  v.object({
    type: v.pipe(AppCapabilityTypeSchema, v.description('The capability type.')),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('Key'),
    ),
    name: v.pipe(v.string(), v.description('The capability name.')),
    description: v.pipe(v.string(), v.description('The capability description.')),
  }),
  v.description(
    "App capability.\n\nCapabilities only exist in config so they don't extend the Resource model.",
  ),
  v.metadata({
    examples: [
      {
        type: 'collectPayments',
        key: 'stripe_collect_payment',
        name: 'Collect Payments',
        description:
          "Stripe payments collects outstanding revenue with Stripe customer's default payment method.",
      },
    ],
  }),
)

export type AppCapability = v.InferOutput<typeof AppCapabilitySchema>

export const InstallMethodSchema = v.pipe(
  v.picklist(['with_oauth2', 'with_api_key', 'no_credentials_required']),
  v.description('Install method of the application.'),
)

export type InstallMethod = v.InferOutput<typeof InstallMethodSchema>

export const MarketplaceListingSchema = v.pipe(
  v.object({
    type: v.pipe(AppTypeSchema, v.description("The app's type")),
    name: v.pipe(v.string(), v.description("The app's name.")),
    description: v.pipe(v.string(), v.description("The app's description.")),
    capabilities: v.pipe(v.array(AppCapabilitySchema), v.description("The app's capabilities.")),
    installMethods: v.pipe(
      v.array(InstallMethodSchema),
      v.description('Install methods.\n\nList of methods to install the app.'),
    ),
  }),
  v.description(
    "A marketplace listing.\nRepresent an available app in the app marketplace that can be installed to the organization.\n\nMarketplace apps only exist in config so they don't extend the Resource model.",
  ),
  v.metadata({
    examples: [
      {
        type: 'stripe',
        name: 'Stripe',
        description: 'Stripe integration allows you to collect payments with Stripe.',
        capabilities: [
          {
            type: 'calculateTax',
            key: 'stripe_calculate_tax',
            name: 'Calculate Tax',
            description: 'Stripe Tax calculates tax portion of the invoices.',
          },
          {
            type: 'invoiceCustomers',
            key: 'stripe_invoice_customers',
            name: 'Invoice Customers',
            description: 'Stripe invoices customers with due amount.',
          },
          {
            type: 'collectPayments',
            key: 'stripe_collect_payments',
            name: 'Collect Payments',
            description:
              "Stripe payments collects outstanding revenue with Stripe customer's default payment method.",
          },
        ],
        installMethods: ['with_oauth2', 'with_api_key'],
      },
    ],
  }),
)

export type MarketplaceListing = v.InferOutput<typeof MarketplaceListingSchema>

export const AppStatusSchema = v.pipe(
  v.picklist(['ready', 'unauthorized']),
  v.description('App installed status.'),
)

export type AppStatus = v.InferOutput<typeof AppStatusSchema>

export const StripeAppSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    listing: v.pipe(
      MarketplaceListingSchema,
      v.description('The marketplace listing that this installed app is based on.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      AppStatusSchema,
      v.description('Status of the app connection.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(v.literal('stripe'), v.description("The app's type is Stripe.")),
    stripeAccountId: v.pipe(
      v.string(),
      v.description('The Stripe account ID.'),
      v.metadata({ readOnly: true }),
    ),
    livemode: v.pipe(
      v.boolean(),
      v.description('Livemode, true if the app is in production mode.'),
      v.metadata({ readOnly: true }),
    ),
    maskedAPIKey: v.pipe(
      v.string(),
      v.description('The masked API key.\nOnly shows the first 8 and last 3 characters.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('A installed Stripe app object.'),
  v.metadata({
    examples: [
      {
        id: '01G65Z755AFWAKHE12NY0CQ9FH',
        type: 'stripe',
        name: 'Stripe',
        status: 'ready',
        listing: {
          type: 'stripe',
          name: 'Stripe',
          description: 'Stripe integration allows you to collect payments with Stripe.',
          capabilities: [
            {
              type: 'calculateTax',
              key: 'stripe_calculate_tax',
              name: 'Calculate Tax',
              description: 'Stripe Tax calculates tax portion of the invoices.',
            },
            {
              type: 'invoiceCustomers',
              key: 'stripe_invoice_customers',
              name: 'Invoice Customers',
              description: 'Stripe invoices customers with due amount.',
            },
            {
              type: 'collectPayments',
              key: 'stripe_collect_payments',
              name: 'Collect Payments',
              description:
                "Stripe payments collects outstanding revenue with Stripe customer's default payment method.",
            },
          ],
          installMethods: ['with_oauth2', 'with_api_key'],
        },
        createdAt: '2024-01-01T01:01:01.001Z',
        updatedAt: '2024-01-01T01:01:01.001Z',
        stripeAccountId: 'acct_123456789',
        livemode: true,
        maskedAPIKey: 'sk_live_************abc',
      },
    ],
  }),
)

export type StripeApp = v.InferOutput<typeof StripeAppSchema>

export const SandboxAppSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    listing: v.pipe(
      MarketplaceListingSchema,
      v.description('The marketplace listing that this installed app is based on.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      AppStatusSchema,
      v.description('Status of the app connection.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(v.literal('sandbox'), v.description("The app's type is Sandbox.")),
  }),
  v.description(
    'Sandbox app can be used for testing OpenMeter features.\n\nThe app is not creating anything in external systems, thus it is safe to use for\nverifying OpenMeter features.',
  ),
)

export type SandboxApp = v.InferOutput<typeof SandboxAppSchema>

export const CustomInvoicingAppSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    listing: v.pipe(
      MarketplaceListingSchema,
      v.description('The marketplace listing that this installed app is based on.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      AppStatusSchema,
      v.description('Status of the app connection.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.literal('custom_invoicing'),
      v.description("The app's type is CustomInvoicing."),
    ),
    enableDraftSyncHook: v.pipe(
      v.boolean(),
      v.description(
        'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
      ),
    ),
    enableIssuingSyncHook: v.pipe(
      v.boolean(),
      v.description(
        'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
      ),
    ),
  }),
  v.description(
    'Custom Invoicing app can be used for interface with any invoicing or payment system.\n\nThis app provides ways to manipulate invoices and payments, however the integration\nmust rely on Notifications API to get notified about invoice changes.',
  ),
)

export type CustomInvoicingApp = v.InferOutput<typeof CustomInvoicingAppSchema>

export const AppSchema = v.pipe(
  v.union([
    v.intersect([StripeAppSchema, v.object({ type: v.literal('stripe') })]),
    v.intersect([SandboxAppSchema, v.object({ type: v.literal('sandbox') })]),
    v.intersect([CustomInvoicingAppSchema, v.object({ type: v.literal('custom_invoicing') })]),
  ]),
  v.description('App.\nOne of: stripe'),
)

export type App = v.InferOutput<typeof AppSchema>

export const AppBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    listing: v.pipe(
      MarketplaceListingSchema,
      v.description('The marketplace listing that this installed app is based on.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      AppStatusSchema,
      v.description('Status of the app connection.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'Abstract base model for installed apps.\n\nRepresent an app installed to the organization.\nThis is an actual instance, with its own configuration and credentials.',
  ),
)

export type AppBase = v.InferOutput<typeof AppBaseSchema>

export const AppPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(AppSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type AppPaginatedResponse = v.InferOutput<typeof AppPaginatedResponseSchema>

export const StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    listing: v.pipe(
      MarketplaceListingSchema,
      v.description('The marketplace listing that this installed app is based on.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      AppStatusSchema,
      v.description('Status of the app connection.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(v.literal('stripe'), v.description("The app's type is Stripe.")),
    stripeAccountId: v.pipe(
      v.string(),
      v.description('The Stripe account ID.'),
      v.metadata({ readOnly: true }),
    ),
    livemode: v.pipe(
      v.boolean(),
      v.description('Livemode, true if the app is in production mode.'),
      v.metadata({ readOnly: true }),
    ),
    maskedAPIKey: v.pipe(
      v.string(),
      v.description('The masked API key.\nOnly shows the first 8 and last 3 characters.'),
      v.metadata({ readOnly: true }),
    ),
    secretAPIKey: v.optional(v.pipe(v.string(), v.description('The Stripe API key.'))),
  }),
  v.description('A installed Stripe app object.'),
  v.metadata({
    examples: [
      {
        id: '01G65Z755AFWAKHE12NY0CQ9FH',
        type: 'stripe',
        name: 'Stripe',
        status: 'ready',
        listing: {
          type: 'stripe',
          name: 'Stripe',
          description: 'Stripe integration allows you to collect payments with Stripe.',
          capabilities: [
            {
              type: 'calculateTax',
              key: 'stripe_calculate_tax',
              name: 'Calculate Tax',
              description: 'Stripe Tax calculates tax portion of the invoices.',
            },
            {
              type: 'invoiceCustomers',
              key: 'stripe_invoice_customers',
              name: 'Invoice Customers',
              description: 'Stripe invoices customers with due amount.',
            },
            {
              type: 'collectPayments',
              key: 'stripe_collect_payments',
              name: 'Collect Payments',
              description:
                "Stripe payments collects outstanding revenue with Stripe customer's default payment method.",
            },
          ],
          installMethods: ['with_oauth2', 'with_api_key'],
        },
        createdAt: '2024-01-01T01:01:01.001Z',
        updatedAt: '2024-01-01T01:01:01.001Z',
        stripeAccountId: 'acct_123456789',
        livemode: true,
        maskedAPIKey: 'sk_live_************abc',
      },
    ],
  }),
)

export type StripeAppReadOrCreateOrUpdateOrDeleteOrQuery = v.InferOutput<
  typeof StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema
>

export const AppReadOrCreateOrUpdateOrDeleteOrQuerySchema = v.pipe(
  v.union([
    v.intersect([
      StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
      v.object({ type: v.literal('stripe') }),
    ]),
    v.intersect([SandboxAppSchema, v.object({ type: v.literal('sandbox') })]),
    v.intersect([CustomInvoicingAppSchema, v.object({ type: v.literal('custom_invoicing') })]),
  ]),
  v.description('App.\nOne of: stripe'),
)

export type AppReadOrCreateOrUpdateOrDeleteOrQuery = v.InferOutput<
  typeof AppReadOrCreateOrUpdateOrDeleteOrQuerySchema
>

export const AppReferenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The ID of the app.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  v.description(
    'App reference\n\nCan be used as a short reference to an app if the full app object is not needed.',
  ),
)

export type AppReference = v.InferOutput<typeof AppReferenceSchema>

export const StripeAppReplaceUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    type: v.pipe(v.literal('stripe'), v.description("The app's type is Stripe.")),
    secretAPIKey: v.optional(v.pipe(v.string(), v.description('The Stripe API key.'))),
  }),
  v.description('Resource update operation model.'),
)

export type StripeAppReplaceUpdate = v.InferOutput<typeof StripeAppReplaceUpdateSchema>

export const SandboxAppReplaceUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    type: v.pipe(v.literal('sandbox'), v.description("The app's type is Sandbox.")),
  }),
  v.description('Resource update operation model.'),
)

export type SandboxAppReplaceUpdate = v.InferOutput<typeof SandboxAppReplaceUpdateSchema>

export const CustomInvoicingAppReplaceUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    type: v.pipe(
      v.literal('custom_invoicing'),
      v.description("The app's type is CustomInvoicing."),
    ),
    enableDraftSyncHook: v.pipe(
      v.boolean(),
      v.description(
        'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
      ),
    ),
    enableIssuingSyncHook: v.pipe(
      v.boolean(),
      v.description(
        'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
      ),
    ),
  }),
  v.description('Resource update operation model.'),
)

export type CustomInvoicingAppReplaceUpdate = v.InferOutput<
  typeof CustomInvoicingAppReplaceUpdateSchema
>

export const AppReplaceUpdateSchema = v.pipe(
  v.union([
    v.intersect([StripeAppReplaceUpdateSchema, v.object({ type: v.literal('stripe') })]),
    v.intersect([SandboxAppReplaceUpdateSchema, v.object({ type: v.literal('sandbox') })]),
    v.intersect([
      CustomInvoicingAppReplaceUpdateSchema,
      v.object({ type: v.literal('custom_invoicing') }),
    ]),
  ]),
  v.description('App ReplaceUpdate Model'),
)

export type AppReplaceUpdate = v.InferOutput<typeof AppReplaceUpdateSchema>

export const UnexpectedProblemResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.pipe(
        v.optional(v.pipe(v.string(), v.url()), 'about:blank'),
        v.description('Type contains a URI that identifies the problem type.'),
        v.metadata({ examples: ['about:blank'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A a short, human-readable summary of the problem type.'),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      status: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(400), v.maxValue(599)),
          v.description(
            'The HTTP status code generated by the origin server for this occurrence of the problem.',
          ),
          v.metadata({ examples: [400] }),
        ),
      ),
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
        v.metadata({ examples: ['The request body must be a JSON object.'] }),
      ),
      instance: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('A URI reference that identifies the specific occurrence of the problem.'),
        v.metadata({ examples: ['urn:request:local/JMOlctsKV8-000001'] }),
      ),
      extensions: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Additional properties specific to the problem type may be present.'),
          v.metadata({
            examples: [
              {
                validationErrors: [{ code: 'validation_error', message: 'Validation error' }],
                otherAttribute: 'otherValue',
              },
            ],
          }),
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['type', 'title', 'status', 'detail', 'instance', 'extensions'].includes(key) ||
          v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description(
    'A Problem Details object (RFC 7807).\nAdditional properties specific to the problem type may be present.',
  ),
)

export type UnexpectedProblemResponse = v.InferOutput<typeof UnexpectedProblemResponseSchema>

export const BadRequestProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description(
    'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
  ),
)

export type BadRequestProblemResponse = v.InferOutput<typeof BadRequestProblemResponseSchema>

export const PeriodSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Period start time.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Period end time.'),
      v.metadata({ examples: ['2023-02-01T01:01:01.001Z'] }),
    ),
  }),
  v.description('A period with a start and end time.'),
)

export type Period = v.InferOutput<typeof PeriodSchema>

export const BalanceHistoryWindowSchema = v.pipe(
  v.object({
    period: PeriodSchema,
    usage: v.pipe(
      v.number(),
      v.description('The total usage of the feature in the period.'),
      v.metadata({ examples: [100], readOnly: true }),
    ),
    balanceAtStart: v.pipe(
      v.number(),
      v.description('The entitlement balance at the start of the period.'),
      v.metadata({ examples: [100], readOnly: true }),
    ),
  }),
  v.description('The balance history window.'),
)

export type BalanceHistoryWindow = v.InferOutput<typeof BalanceHistoryWindowSchema>

export const BillingCollectionAlignmentSchema = v.pipe(
  v.picklist(['subscription', 'anchored']),
  v.description(
    'BillingCollectionAlignment specifies when the pending line items should be collected into\nan invoice.',
  ),
)

export type BillingCollectionAlignment = v.InferOutput<typeof BillingCollectionAlignmentSchema>

export const BillingTaxIdentificationCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.description(
    'TaxIdentificationCode is a normalized tax code shown on the original identity document.',
  ),
)

export type BillingTaxIdentificationCode = v.InferOutput<typeof BillingTaxIdentificationCodeSchema>

export const BillingPartyTaxIdentitySchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        BillingTaxIdentificationCodeSchema,
        v.description('Normalized tax code shown on the original identity document.'),
      ),
    }),
  ),
  v.description(
    'Identity stores the details required to identify an entity for tax purposes in a specific country.',
  ),
)

export type BillingPartyTaxIdentity = v.InferOutput<typeof BillingPartyTaxIdentitySchema>

export const BillingPartySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the party (if available)'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('An optional unique key of the party (if available)'),
      ),
      name: v.pipe(v.string(), v.description('Legal name or representation of the organization.')),
      taxId: v.pipe(
        BillingPartyTaxIdentitySchema,
        v.description(
          "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
        ),
      ),
      addresses: v.pipe(
        v.pipe(v.array(AddressSchema), v.maxLength(1)),
        v.description('Regular post addresses for where information should be sent if needed.'),
      ),
    }),
  ),
  v.description('Party represents a person or business entity.'),
)

export type BillingParty = v.InferOutput<typeof BillingPartySchema>

export const BillingWorkflowCollectionAlignmentSubscriptionSchema = v.pipe(
  v.object({ type: v.pipe(v.literal('subscription'), v.description('The type of alignment.')) }),
  v.description(
    'BillingWorkflowCollectionAlignmentSubscription specifies the alignment for collecting the pending line items\ninto an invoice.',
  ),
)

export type BillingWorkflowCollectionAlignmentSubscription = v.InferOutput<
  typeof BillingWorkflowCollectionAlignmentSubscriptionSchema
>

export const RecurringPeriodIntervalEnumSchema = v.pipe(
  v.picklist(['DAY', 'WEEK', 'MONTH', 'YEAR']),
  v.description('The unit of time for the interval.\nOne of: `day`, `week`, `month`, or `year`.'),
)

export type RecurringPeriodIntervalEnum = v.InferOutput<typeof RecurringPeriodIntervalEnumSchema>

export const RecurringPeriodIntervalSchema = v.pipe(
  v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^P(?:\d+(?:\.\d+)?Y)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?W)?(?:\d+(?:\.\d+)?D)?(?:T(?:\d+(?:\.\d+)?H)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?S)?)?$/,
      ),
    ),
    RecurringPeriodIntervalEnumSchema,
  ]),
  v.description('Period duration for the recurrence'),
)

export type RecurringPeriodInterval = v.InferOutput<typeof RecurringPeriodIntervalSchema>

export const RecurringPeriodV2Schema = v.pipe(
  v.object({
    interval: v.pipe(
      RecurringPeriodIntervalSchema,
      v.description(
        'The unit of time for the interval. Heuristically maps ISO duraitons to enum values or returns the ISO duration.',
      ),
    ),
    anchor: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A date-time anchor to base the recurring period on.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
  }),
  v.description('Recurring period with an interval and an anchor.'),
)

export type RecurringPeriodV2 = v.InferOutput<typeof RecurringPeriodV2Schema>

export const BillingWorkflowCollectionAlignmentAnchoredSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('anchored'), v.description('The type of alignment.')),
    recurringPeriod: v.pipe(
      RecurringPeriodV2Schema,
      v.description('The recurring period for the alignment.'),
    ),
  }),
  v.description(
    'BillingWorkflowCollectionAlignmentAnchored specifies the alignment for collecting the pending line items\ninto an invoice.',
  ),
)

export type BillingWorkflowCollectionAlignmentAnchored = v.InferOutput<
  typeof BillingWorkflowCollectionAlignmentAnchoredSchema
>

export const BillingWorkflowCollectionAlignmentSchema = v.pipe(
  v.union([
    v.intersect([
      BillingWorkflowCollectionAlignmentSubscriptionSchema,
      v.object({ type: v.literal('subscription') }),
    ]),
    v.intersect([
      BillingWorkflowCollectionAlignmentAnchoredSchema,
      v.object({ type: v.literal('anchored') }),
    ]),
  ]),
  v.description(
    'The alignment for collecting the pending line items into an invoice.\n\nDefaults to subscription, which means that we are to create a new invoice every time the\na subscription period starts (for in advance items) or ends (for in arrears items).',
  ),
)

export type BillingWorkflowCollectionAlignment = v.InferOutput<
  typeof BillingWorkflowCollectionAlignmentSchema
>

export const BillingWorkflowCollectionSettingsSchema = v.pipe(
  v.object({
    alignment: v.pipe(
      v.optional(BillingWorkflowCollectionAlignmentSchema, { type: 'subscription' }),
      v.description('The alignment for collecting the pending line items into an invoice.'),
    ),
    interval: v.pipe(
      v.optional(v.string(), 'PT1H'),
      v.description(
        'This grace period can be used to delay the collection of the pending line items specified in\nalignment.\n\nThis is useful, in case of multiple subscriptions having slightly different billing periods.',
      ),
      v.metadata({ examples: ['P1D'] }),
    ),
  }),
  v.description(
    'Workflow collection specifies how to collect the pending line items for an invoice',
  ),
)

export type BillingWorkflowCollectionSettings = v.InferOutput<
  typeof BillingWorkflowCollectionSettingsSchema
>

export const BillingWorkflowInvoicingSubscriptionEndProrationModeSchema = v.pipe(
  v.picklist(['bill_full_period', 'bill_actual_period']),
  v.description('Billing workflow subscription end proration mode.'),
)

export type BillingWorkflowInvoicingSubscriptionEndProrationMode = v.InferOutput<
  typeof BillingWorkflowInvoicingSubscriptionEndProrationModeSchema
>

export const BillingWorkflowInvoicingSettingsSchema = v.pipe(
  v.object({
    autoAdvance: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to automatically issue the invoice after the draftPeriod has passed.'),
    ),
    draftPeriod: v.pipe(
      v.optional(v.string(), 'P0D'),
      v.description('The period for the invoice to be kept in draft status for manual reviews.'),
      v.metadata({ examples: ['P1D'] }),
    ),
    dueAfter: v.pipe(
      v.optional(v.string(), 'P30D'),
      v.description(
        "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
      ),
      v.metadata({ examples: ['P30D'] }),
    ),
    progressiveBilling: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Should progressive billing be allowed for this workflow?'),
    ),
    subscriptionEndProrationMode: v.pipe(
      v.optional(BillingWorkflowInvoicingSubscriptionEndProrationModeSchema, 'bill_actual_period'),
      v.description('Controls how subscription-ending shortened service periods are billed.'),
    ),
    defaultTaxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description(
          "Default tax configuration to apply to the invoices.\n\nSetting a tax code (`stripe.code` / `taxCodeId`) on a profile's default tax config is\ndeprecated and can no longer be added or changed: the organization default tax code is\nused instead. Existing tax-code values may still be removed, and `behavior` remains\nfully supported.",
        ),
      ),
    ),
  }),
  v.description(
    'BillingWorkflowInvoicingSettings represents the invoice settings for a billing workflow',
  ),
)

export type BillingWorkflowInvoicingSettings = v.InferOutput<
  typeof BillingWorkflowInvoicingSettingsSchema
>

export const CollectionMethodSchema = v.pipe(
  v.picklist(['charge_automatically', 'send_invoice']),
  v.description(
    'CollectionMethod specifies how the invoice should be collected (automatic vs manual)',
  ),
)

export type CollectionMethod = v.InferOutput<typeof CollectionMethodSchema>

export const BillingWorkflowPaymentSettingsSchema = v.pipe(
  v.object({
    collectionMethod: v.pipe(
      v.optional(CollectionMethodSchema, 'charge_automatically'),
      v.description('The payment method for the invoice.'),
    ),
  }),
  v.description(
    'BillingWorkflowPaymentSettings represents the payment settings for a billing workflow',
  ),
)

export type BillingWorkflowPaymentSettings = v.InferOutput<
  typeof BillingWorkflowPaymentSettingsSchema
>

export const BillingWorkflowTaxSettingsSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Enable automatic tax calculation when tax is supported by the app.\nFor example, with Stripe Invoicing when enabled, tax is calculated via Stripe Tax.',
      ),
    ),
    enforced: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Enforce tax calculation when tax is supported by the app.\nWhen enabled, OpenMeter will not allow to create an invoice without tax calculation.\nEnforcement is different per apps, for example, Stripe app requires customer\nto have a tax location when starting a paid subscription.',
      ),
    ),
  }),
  v.description('BillingWorkflowTaxSettings represents the tax settings for a billing workflow'),
)

export type BillingWorkflowTaxSettings = v.InferOutput<typeof BillingWorkflowTaxSettingsSchema>

export const BillingWorkflowSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.pipe(
        BillingWorkflowCollectionSettingsSchema,
        v.description('The collection settings for this workflow'),
      ),
      invoicing: v.pipe(
        BillingWorkflowInvoicingSettingsSchema,
        v.description('The invoicing settings for this workflow'),
      ),
      payment: v.pipe(
        BillingWorkflowPaymentSettingsSchema,
        v.description('The payment settings for this workflow'),
      ),
      tax: v.pipe(
        BillingWorkflowTaxSettingsSchema,
        v.description('The tax settings for this workflow'),
      ),
    }),
  ),
  v.description('BillingWorkflow represents the settings for a billing workflow.'),
)

export type BillingWorkflow = v.InferOutput<typeof BillingWorkflowSchema>

export const BillingProfileAppsSchema = v.pipe(
  v.object({
    tax: v.pipe(
      AppSchema,
      v.description('The tax app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
    invoicing: v.pipe(
      AppSchema,
      v.description('The invoicing app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
    payment: v.pipe(
      AppSchema,
      v.description('The payment app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('BillingProfileApps represents the applications used by a billing profile'),
)

export type BillingProfileApps = v.InferOutput<typeof BillingProfileAppsSchema>

export const BillingProfileAppReferencesSchema = v.pipe(
  v.object({
    tax: v.pipe(
      AppReferenceSchema,
      v.description('The tax app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
    invoicing: v.pipe(
      AppReferenceSchema,
      v.description('The invoicing app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
    payment: v.pipe(
      AppReferenceSchema,
      v.description('The payment app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'BillingProfileAppReferences represents the references (id, type) to the apps used by a billing profile',
  ),
)

export type BillingProfileAppReferences = v.InferOutput<typeof BillingProfileAppReferencesSchema>

export const BillingProfileAppsOrReferenceSchema = v.pipe(
  v.union([BillingProfileAppsSchema, BillingProfileAppReferencesSchema]),
  v.description(
    'ProfileAppsOrReference represents the union of ProfileApps and ProfileAppReferences\nfor a billing profile.',
  ),
)

export type BillingProfileAppsOrReference = v.InferOutput<
  typeof BillingProfileAppsOrReferenceSchema
>

export const BillingCustomerProfileSchema = v.pipe(
  v.object({
    supplier: v.pipe(
      BillingPartySchema,
      v.description(
        'The name and contact information for the supplier this billing profile represents',
      ),
      v.metadata({ readOnly: true }),
    ),
    workflow: v.pipe(
      BillingWorkflowSchema,
      v.description('The billing workflow settings for this profile'),
      v.metadata({ readOnly: true }),
    ),
    apps: v.pipe(
      BillingProfileAppsOrReferenceSchema,
      v.description(
        'The applications used by this billing profile.\n\nExpand settings govern if this includes the whole app object or just the ID references.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'Customer specific merged profile.\n\nThis profile is calculated from the customer override and the billing profile it references or the default.\n\nThus this does not have any kind of resource fields, only the calculated values.',
  ),
)

export type BillingCustomerProfile = v.InferOutput<typeof BillingCustomerProfileSchema>

export const BillingDiscountMetadataSchema = v.pipe(
  v.partial(
    v.object({
      correlationId: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    }),
  ),
  v.description('Billing specific fields for product catalog discounts.'),
)

export type BillingDiscountMetadata = v.InferOutput<typeof BillingDiscountMetadataSchema>

export const BillingDiscountPercentageSchema = v.pipe(
  v.object({
    percentage: v.pipe(PercentageSchema, v.description('The percentage of the discount.')),
    correlationId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
  }),
  v.description('A percentage discount.'),
)

export type BillingDiscountPercentage = v.InferOutput<typeof BillingDiscountPercentageSchema>

export const DiscountReasonMaximumSpendSchema = v.pipe(
  v.object({ type: v.literal('maximum_spend') }),
  v.description('The reason for the discount is a maximum spend.'),
)

export type DiscountReasonMaximumSpend = v.InferOutput<typeof DiscountReasonMaximumSpendSchema>

export const DiscountReasonRatecardPercentageSchema = v.pipe(
  v.object({
    type: v.literal('ratecard_percentage'),
    percentage: v.pipe(PercentageSchema, v.description('The percentage of the discount.')),
    correlationId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
  }),
  v.description('The reason for the discount is a ratecard percentage.'),
)

export type DiscountReasonRatecardPercentage = v.InferOutput<
  typeof DiscountReasonRatecardPercentageSchema
>

export const DiscountReasonRatecardUsageSchema = v.pipe(
  v.object({
    type: v.literal('ratecard_usage'),
    quantity: v.pipe(
      NumericSchema,
      v.description('The quantity of the usage discount.\n\nMust be positive.'),
    ),
    correlationId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
  }),
  v.description('The reason for the discount is a ratecard usage.'),
)

export type DiscountReasonRatecardUsage = v.InferOutput<typeof DiscountReasonRatecardUsageSchema>

export const BillingDiscountReasonSchema = v.pipe(
  v.union([
    v.intersect([DiscountReasonMaximumSpendSchema, v.object({ type: v.literal('maximum_spend') })]),
    v.intersect([
      DiscountReasonRatecardPercentageSchema,
      v.object({ type: v.literal('ratecard_percentage') }),
    ]),
    v.intersect([
      DiscountReasonRatecardUsageSchema,
      v.object({ type: v.literal('ratecard_usage') }),
    ]),
  ]),
  v.description('The reason for the discount.'),
)

export type BillingDiscountReason = v.InferOutput<typeof BillingDiscountReasonSchema>

export const BillingDiscountUsageSchema = v.pipe(
  v.object({
    quantity: v.pipe(
      NumericSchema,
      v.description('The quantity of the usage discount.\n\nMust be positive.'),
    ),
    correlationId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
  }),
  v.description('A usage discount.'),
)

export type BillingDiscountUsage = v.InferOutput<typeof BillingDiscountUsageSchema>

export const BillingDiscountsSchema = v.pipe(
  v.partial(
    v.object({
      percentage: v.pipe(
        BillingDiscountPercentageSchema,
        v.description('The percentage discount.'),
      ),
      usage: v.pipe(BillingDiscountUsageSchema, v.description('The usage discount.')),
    }),
  ),
  v.description('A discount by type.'),
)

export type BillingDiscounts = v.InferOutput<typeof BillingDiscountsSchema>

export const CustomerUsageAttributionSchema = v.pipe(
  v.object({
    subjectKeys: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('SubjectKey is a key that is used to identify a subject.'),
          ),
        ),
        v.minLength(0),
      ),
      v.description(
        'The subjects that are attributed to the customer.\nCan be empty when no subjects are associated with the customer.',
      ),
    ),
  }),
  v.description(
    'Mapping to attribute metered usage to the customer.\nOne customer can have zero or more subjects,\nbut one subject can only belong to one customer.',
  ),
)

export type CustomerUsageAttribution = v.InferOutput<typeof CustomerUsageAttributionSchema>

export const BillingInvoiceCustomerExtendedDetailsSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the party (if available)'),
        v.metadata({ readOnly: true }),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('An optional unique key of the party (if available)'),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('Legal name or representation of the organization.')),
    ),
    taxId: v.optional(
      v.pipe(
        BillingPartyTaxIdentitySchema,
        v.description(
          "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
        ),
      ),
    ),
    addresses: v.optional(
      v.pipe(
        v.pipe(v.array(AddressSchema), v.maxLength(1)),
        v.description('Regular post addresses for where information should be sent if needed.'),
      ),
    ),
    usageAttribution: v.pipe(
      CustomerUsageAttributionSchema,
      v.description('Mapping to attribute metered usage to the customer'),
    ),
  }),
  v.description(
    'BillingInvoiceCustomerExtendedDetails is a collection of fields that are used to extend the billing party details for invoices.\n\nThese fields contain the OpenMeter specific details for the customer, that are not strictly required for the invoice itself.',
  ),
)

export type BillingInvoiceCustomerExtendedDetails = v.InferOutput<
  typeof BillingInvoiceCustomerExtendedDetailsSchema
>

export const BillingPartyReplaceUpdateSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('An optional unique key of the party (if available)'),
      ),
      name: v.pipe(v.string(), v.description('Legal name or representation of the organization.')),
      taxId: v.pipe(
        BillingPartyTaxIdentitySchema,
        v.description(
          "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
        ),
      ),
      addresses: v.pipe(
        v.pipe(v.array(AddressSchema), v.maxLength(1)),
        v.description('Regular post addresses for where information should be sent if needed.'),
      ),
    }),
  ),
  v.description('Resource update operation model.'),
)

export type BillingPartyReplaceUpdate = v.InferOutput<typeof BillingPartyReplaceUpdateSchema>

export const BillingProfileSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    supplier: v.pipe(
      BillingPartySchema,
      v.description(
        'The name and contact information for the supplier this billing profile represents',
      ),
    ),
    workflow: v.pipe(
      BillingWorkflowSchema,
      v.description('The billing workflow settings for this profile'),
      v.metadata({ readOnly: true }),
    ),
    apps: v.pipe(
      BillingProfileAppsOrReferenceSchema,
      v.description(
        'The applications used by this billing profile.\n\nExpand settings govern if this includes the whole app object or just the ID references.',
      ),
      v.metadata({ readOnly: true }),
    ),
    default: v.pipe(v.boolean(), v.description('Is this the default profile?')),
  }),
  v.description('BillingProfile represents a billing profile'),
)

export type BillingProfile = v.InferOutput<typeof BillingProfileSchema>

export const BillingProfileAppsCreateSchema = v.pipe(
  v.object({
    tax: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The tax app used for this workflow'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    invoicing: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The invoicing app used for this workflow'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    payment: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The payment app used for this workflow'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  v.description(
    "BillingProfileAppsCreate represents the input for creating a billing profile's apps",
  ),
)

export type BillingProfileAppsCreate = v.InferOutput<typeof BillingProfileAppsCreateSchema>

export const BillingWorkflowCreateSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.pipe(
        BillingWorkflowCollectionSettingsSchema,
        v.description('The collection settings for this workflow'),
      ),
      invoicing: v.pipe(
        BillingWorkflowInvoicingSettingsSchema,
        v.description('The invoicing settings for this workflow'),
      ),
      payment: v.pipe(
        BillingWorkflowPaymentSettingsSchema,
        v.description('The payment settings for this workflow'),
      ),
      tax: v.pipe(
        BillingWorkflowTaxSettingsSchema,
        v.description('The tax settings for this workflow'),
      ),
    }),
  ),
  v.description('Resource create operation model.'),
)

export type BillingWorkflowCreate = v.InferOutput<typeof BillingWorkflowCreateSchema>

export const BillingProfileCreateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    supplier: v.pipe(
      BillingPartySchema,
      v.description(
        'The name and contact information for the supplier this billing profile represents',
      ),
    ),
    default: v.pipe(v.boolean(), v.description('Is this the default profile?')),
    workflow: v.pipe(
      BillingWorkflowCreateSchema,
      v.description('The billing workflow settings for this profile.'),
    ),
    apps: v.pipe(
      BillingProfileAppsCreateSchema,
      v.description('The apps used by this billing profile.'),
    ),
  }),
  v.description('BillingProfileCreate represents the input for creating a billing profile'),
)

export type BillingProfileCreate = v.InferOutput<typeof BillingProfileCreateSchema>

export const BillingProfileCustomerOverrideSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    billingProfileId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The billing profile this override is associated with.\n\nIf empty the default profile is looked up dynamically.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The customer id this override is associated with.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  v.description('Customer override values.'),
)

export type BillingProfileCustomerOverride = v.InferOutput<
  typeof BillingProfileCustomerOverrideSchema
>

export const BillingProfileCustomerOverrideCreateSchema = v.pipe(
  v.partial(
    v.object({
      billingProfileId: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    }),
  ),
  v.description('Payload for creating a new or updating an existing customer override.'),
)

export type BillingProfileCustomerOverrideCreate = v.InferOutput<
  typeof BillingProfileCustomerOverrideCreateSchema
>

export const BillingProfileCustomerOverrideExpandSchema = v.pipe(
  v.picklist(['apps', 'customer']),
  v.description('CustomerOverrideExpand specifies the parts of the profile to expand.'),
)

export type BillingProfileCustomerOverrideExpand = v.InferOutput<
  typeof BillingProfileCustomerOverrideExpandSchema
>

export const BillingProfileCustomerOverrideOrderBySchema = v.pipe(
  v.picklist([
    'customerId',
    'customerName',
    'customerKey',
    'customerPrimaryEmail',
    'customerCreatedAt',
  ]),
  v.description('Order by options for customers.'),
)

export type BillingProfileCustomerOverrideOrderBy = v.InferOutput<
  typeof BillingProfileCustomerOverrideOrderBySchema
>

export const SubscriptionStatusSchema = v.pipe(
  v.picklist(['active', 'inactive', 'canceled', 'scheduled']),
  v.description('Subscription status.'),
)

export type SubscriptionStatus = v.InferOutput<typeof SubscriptionStatusSchema>

export const PlanReferenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The plan ID.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The plan key.'),
    ),
    version: v.pipe(v.pipe(v.number(), v.integer()), v.description('The plan version.')),
  }),
  v.description('References an exact plan.'),
)

export type PlanReference = v.InferOutput<typeof PlanReferenceSchema>

export const SubscriptionCostBasisModeSchema = v.pipe(
  v.picklist(['dynamic', 'pinned']),
  v.description('Controls how custom-currency cost bases are selected for the subscription.'),
)

export type SubscriptionCostBasisMode = v.InferOutput<typeof SubscriptionCostBasisModeSchema>

export const SubscriptionCostBasisPinSchema = v.pipe(
  v.object({
    customCurrencyId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The managed custom currency ID.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    invoiceCurrency: v.pipe(
      CurrencyCodeSchema,
      v.description('The fiat currency in which the subscription is invoiced.'),
      v.metadata({ readOnly: true }),
    ),
    costBasisId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The pinned cost basis resource ID.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
  }),
  v.description('A cost basis pinned to a custom-currency pair for the subscription.'),
)

export type SubscriptionCostBasisPin = v.InferOutput<typeof SubscriptionCostBasisPinSchema>

export const ProRatingModeSchema = v.pipe(
  v.literal('prorate_prices'),
  v.description('Pro-rating mode options for handling billing period changes.'),
)

export type ProRatingMode = v.InferOutput<typeof ProRatingModeSchema>

export const ProRatingConfigSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether pro-rating is enabled for this plan.'),
    ),
    mode: v.pipe(
      v.optional(ProRatingModeSchema, 'prorate_prices'),
      v.description('How to handle pro-rating for billing period changes.'),
    ),
  }),
  v.description('Configuration for pro-rating behavior.'),
)

export type ProRatingConfig = v.InferOutput<typeof ProRatingConfigSchema>

export const BillingSettlementModeSchema = v.pipe(
  v.picklist(['credit_then_invoice', 'credit_only']),
  v.description(
    'The settlement mode of a plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced. This is the default and most common settlement mode.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.',
  ),
)

export type BillingSettlementMode = v.InferOutput<typeof BillingSettlementModeSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    alignment: v.optional(
      v.pipe(AlignmentSchema, v.description('Alignment configuration for the plan.')),
    ),
    status: v.pipe(
      SubscriptionStatusSchema,
      v.description('The status of the subscription.'),
      v.metadata({ readOnly: true }),
    ),
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The customer ID of the subscription.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    plan: v.optional(v.pipe(PlanReferenceSchema, v.description('The plan of the subscription.'))),
    currency: v.pipe(
      v.optional(CurrencyCodeSchema, 'USD'),
      v.description('The fiat currency in which the subscription is invoiced.'),
    ),
    costBasisMode: v.pipe(
      v.optional(SubscriptionCostBasisModeSchema, 'dynamic'),
      v.description(
        'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
      ),
      v.metadata({ readOnly: true }),
    ),
    costBasisPins: v.pipe(
      v.array(SubscriptionCostBasisPinSchema),
      v.description('Cost bases pinned to custom-currency pairs for this subscription.'),
      v.metadata({ readOnly: true }),
    ),
    billingCadence: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description(
        'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      ),
      v.metadata({ examples: ['P1M'], readOnly: true }),
    ),
    proRatingConfig: v.pipe(
      v.optional(ProRatingConfigSchema, { enabled: true, mode: 'prorate_prices' }),
      v.description('The pro-rating configuration for the subscriptions.'),
      v.metadata({ readOnly: true }),
    ),
    billingAnchor: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The normalizedbilling anchor of the subscription.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    billingStartsAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    settlementMode: v.pipe(
      v.optional(BillingSettlementModeSchema, 'credit_then_invoice'),
      v.description(
        'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Subscription is an exact subscription instance.'),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const CustomerSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
        ),
      ),
    ),
    usageAttribution: v.optional(
      v.pipe(
        CustomerUsageAttributionSchema,
        v.description(
          'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
        ),
      ),
    ),
    primaryEmail: v.optional(
      v.pipe(v.string(), v.description('The primary email address of the customer.')),
    ),
    currency: v.optional(
      v.pipe(
        CurrencyCodeSchema,
        v.description('Currency of the customer.\nUsed for billing, tax and invoicing.'),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description('The billing address of the customer.\nUsed for tax and invoicing.'),
      ),
    ),
    currentSubscriptionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description('The ID of the Subscription if the customer has one.'),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
      ),
    ),
    subscriptions: v.optional(
      v.pipe(
        v.array(SubscriptionSchema),
        v.description(
          'The subscriptions of the customer.\nOnly with the `subscriptions` expand option.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('A customer object.'),
  v.metadata({
    examples: [
      {
        id: '01G65Z755AFWAKHE12NY0CQ9FH',
        name: 'ACME Inc.',
        usageAttribution: { subjectKeys: ['my_subject_key'] },
        createdAt: '2024-01-01T01:01:01.001Z',
        updatedAt: '2024-01-01T01:01:01.001Z',
      },
    ],
  }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const BillingProfileCustomerOverrideWithDetailsSchema = v.pipe(
  v.object({
    customerOverride: v.optional(
      v.pipe(
        BillingProfileCustomerOverrideSchema,
        v.description(
          'The customer override values.\n\nIf empty the merged values are calculated based on the default profile.',
        ),
      ),
    ),
    baseBillingProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description(
        'The billing profile the customerProfile is associated with at the time of query.\n\ncustomerOverride contains the explicit mapping set in the customer override object. If that is\nempty, then the baseBillingProfileId is the default profile.',
      ),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    customerProfile: v.optional(
      v.pipe(
        BillingCustomerProfileSchema,
        v.description('Merged billing profile with the customer specific overrides.'),
      ),
    ),
    customer: v.optional(
      v.pipe(CustomerSchema, v.description('The customer this override belongs to.')),
    ),
  }),
  v.description('Customer specific workflow overrides.'),
)

export type BillingProfileCustomerOverrideWithDetails = v.InferOutput<
  typeof BillingProfileCustomerOverrideWithDetailsSchema
>

export const BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(
      v.array(BillingProfileCustomerOverrideWithDetailsSchema),
      v.description('The items in the current page.'),
    ),
  }),
  v.description('Paginated response'),
)

export type BillingProfileCustomerOverrideWithDetailsPaginatedResponse = v.InferOutput<
  typeof BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema
>

export const BillingProfileCustomerWorkflowOverrideSchema = v.pipe(
  v.object({
    collection: v.optional(
      v.pipe(
        BillingWorkflowCollectionSettingsSchema,
        v.description('The collection settings for this workflow'),
      ),
    ),
    invoicing: v.optional(
      v.pipe(
        BillingWorkflowInvoicingSettingsSchema,
        v.description('The invoicing settings for this workflow'),
      ),
    ),
    payment: v.optional(
      v.pipe(
        BillingWorkflowPaymentSettingsSchema,
        v.description('The payment settings for this workflow'),
      ),
    ),
    tax: v.optional(
      v.pipe(BillingWorkflowTaxSettingsSchema, v.description('The tax settings for this workflow')),
    ),
    taxApp: v.pipe(
      AppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
      v.description('The tax app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
    invoicingApp: v.pipe(
      AppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
      v.description('The invoicing app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
    paymentApp: v.pipe(
      AppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
      v.description('The payment app used for this workflow'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Customer specific workflow overrides.'),
)

export type BillingProfileCustomerWorkflowOverride = v.InferOutput<
  typeof BillingProfileCustomerWorkflowOverrideSchema
>

export const BillingProfileExpandSchema = v.pipe(
  v.literal('apps'),
  v.description('BillingProfileExpand details what profile fields to expand'),
)

export type BillingProfileExpand = v.InferOutput<typeof BillingProfileExpandSchema>

export const BillingProfileOrderBySchema = v.pipe(
  v.picklist(['createdAt', 'updatedAt', 'default', 'name']),
  v.description('BillingProfileOrderBy specifies the ordering options for profiles'),
)

export type BillingProfileOrderBy = v.InferOutput<typeof BillingProfileOrderBySchema>

export const BillingProfilePaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(BillingProfileSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type BillingProfilePaginatedResponse = v.InferOutput<
  typeof BillingProfilePaginatedResponseSchema
>

export const BillingProfileReplaceUpdateWithWorkflowSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    supplier: v.pipe(
      BillingPartySchema,
      v.description(
        'The name and contact information for the supplier this billing profile represents',
      ),
    ),
    default: v.pipe(v.boolean(), v.description('Is this the default profile?')),
    workflow: v.pipe(
      BillingWorkflowSchema,
      v.description('The billing workflow settings for this profile.'),
    ),
  }),
  v.description(
    'BillingProfileReplaceUpdate represents the input for updating a billing profile\n\nThe apps field cannot be updated directly, if an app change is desired a new\nprofile should be created.',
  ),
)

export type BillingProfileReplaceUpdateWithWorkflow = v.InferOutput<
  typeof BillingProfileReplaceUpdateWithWorkflowSchema
>

export const BillingWorkflowAppReferenceTypeSchema = v.pipe(
  v.picklist(['app_id', 'app_type']),
  v.description('App reference type specifies the type of reference inside an app reference'),
)

export type BillingWorkflowAppReferenceType = v.InferOutput<
  typeof BillingWorkflowAppReferenceTypeSchema
>

export const BillingWorkflowLineResolutionSchema = v.pipe(
  v.picklist(['day', 'period']),
  v.description(
    'BillingWorkflowLineResolution specifies how the line items should be resolved in the invoice',
  ),
)

export type BillingWorkflowLineResolution = v.InferOutput<
  typeof BillingWorkflowLineResolutionSchema
>

export const CheckoutSessionCustomTextAfterSubmitParamsSchema = v.pipe(
  v.partial(
    v.object({
      afterSubmit: v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.maxCodePoints(1200)) })),
        v.description(
          'Custom text that should be displayed after the payment confirmation button.',
        ),
      ),
      shippingAddress: v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.maxCodePoints(1200)) })),
        v.description(
          'Custom text that should be displayed alongside shipping address collection.',
        ),
      ),
      submit: v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.maxCodePoints(1200)) })),
        v.description(
          'Custom text that should be displayed alongside the payment confirmation button.',
        ),
      ),
      termsOfServiceAcceptance: v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.maxCodePoints(1200)) })),
        v.description(
          'Custom text that should be displayed in place of the default terms of service agreement text.',
        ),
      ),
    }),
  ),
  v.description('Stripe CheckoutSession.custom_text'),
)

export type CheckoutSessionCustomTextAfterSubmitParams = v.InferOutput<
  typeof CheckoutSessionCustomTextAfterSubmitParamsSchema
>

export const CheckoutSessionUIModeSchema = v.pipe(
  v.picklist(['embedded', 'hosted']),
  v.description('Stripe CheckoutSession.ui_mode'),
)

export type CheckoutSessionUIMode = v.InferOutput<typeof CheckoutSessionUIModeSchema>

export const ClientAppStartResponseSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('The URL to start the OAuth2 authorization code grant flow.'),
    ),
  }),
  v.description('Response from the client app (OpenMeter backend) to start the OAuth2 flow.'),
)

export type ClientAppStartResponse = v.InferOutput<typeof ClientAppStartResponseSchema>

export const ConflictProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description(
    'The request could not be completed due to a conflict with the current state of the target resource.',
  ),
)

export type ConflictProblemResponse = v.InferOutput<typeof ConflictProblemResponseSchema>

export const CreateCheckoutSessionTaxIdCollectionRequiredSchema = v.pipe(
  v.picklist(['if_supported', 'never']),
  v.description('Create Stripe checkout session tax ID collection required.'),
)

export type CreateCheckoutSessionTaxIdCollectionRequired = v.InferOutput<
  typeof CreateCheckoutSessionTaxIdCollectionRequiredSchema
>

export const CreateCheckoutSessionTaxIdCollectionSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Enable tax ID collection during checkout. Defaults to false.'),
    ),
    required: v.optional(
      v.pipe(
        CreateCheckoutSessionTaxIdCollectionRequiredSchema,
        v.description('Describes whether a tax ID is required during checkout. Defaults to never.'),
      ),
    ),
  }),
  v.description('Create Stripe checkout session tax ID collection.'),
)

export type CreateCheckoutSessionTaxIdCollection = v.InferOutput<
  typeof CreateCheckoutSessionTaxIdCollectionSchema
>

export const CreateStripeCheckoutSessionBillingAddressCollectionSchema = v.pipe(
  v.picklist(['auto', 'required']),
  v.description('Specify whether Checkout should collect the customer’s billing address.'),
)

export type CreateStripeCheckoutSessionBillingAddressCollection = v.InferOutput<
  typeof CreateStripeCheckoutSessionBillingAddressCollectionSchema
>

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema =
  v.pipe(
    v.picklist(['auto', 'hidden']),
    v.description('Create Stripe checkout session consent collection agreement position.'),
  )

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPosition =
  v.InferOutput<
    typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema
  >

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema = v.pipe(
  v.partial(
    v.object({
      position:
        CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema,
    }),
  ),
  v.description('Create Stripe checkout session payment method reuse agreement.'),
)

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreement = v.InferOutput<
  typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema
>

export const CreateStripeCheckoutSessionConsentCollectionPromotionsSchema = v.pipe(
  v.picklist(['auto', 'none']),
  v.description('Create Stripe checkout session consent collection promotions.'),
)

export type CreateStripeCheckoutSessionConsentCollectionPromotions = v.InferOutput<
  typeof CreateStripeCheckoutSessionConsentCollectionPromotionsSchema
>

export const CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema = v.pipe(
  v.picklist(['none', 'required']),
  v.description('Create Stripe checkout session consent collection terms of service.'),
)

export type CreateStripeCheckoutSessionConsentCollectionTermsOfService = v.InferOutput<
  typeof CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema
>

export const CreateStripeCheckoutSessionConsentCollectionSchema = v.pipe(
  v.partial(
    v.object({
      paymentMethodReuseAgreement: v.pipe(
        CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema,
        v.description(
          'Determines the position and visibility of the payment method reuse agreement in the UI.\nWhen set to auto, Stripe’s defaults will be used. When set to hidden, the payment method reuse agreement text will always be hidden in the UI.',
        ),
      ),
      promotions: v.pipe(
        CreateStripeCheckoutSessionConsentCollectionPromotionsSchema,
        v.description(
          'If set to auto, enables the collection of customer consent for promotional communications.\nThe Checkout Session will determine whether to display an option to opt into promotional\ncommunication from the merchant depending on the customer’s locale. Only available to US merchants.',
        ),
      ),
      termsOfService: v.pipe(
        CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema,
        v.description(
          'If set to required, it requires customers to check a terms of service checkbox before being able to pay.\nThere must be a valid terms of service URL set in your Stripe Dashboard settings.\nhttps://dashboard.stripe.com/settings/public',
        ),
      ),
    }),
  ),
  v.description(
    'Configure fields for the Checkout Session to gather active consent from customers.',
  ),
)

export type CreateStripeCheckoutSessionConsentCollection = v.InferOutput<
  typeof CreateStripeCheckoutSessionConsentCollectionSchema
>

export const CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema = v.pipe(
  v.picklist(['auto', 'never']),
  v.description('Create Stripe checkout session customer update behavior.'),
)

export type CreateStripeCheckoutSessionCustomerUpdateBehavior = v.InferOutput<
  typeof CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema
>

export const CreateStripeCheckoutSessionCustomerUpdateSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema,
        v.description(
          'Describes whether Checkout saves the billing address onto customer.address.\nTo always collect a full billing address, use billing_address_collection.\nDefaults to never.',
        ),
      ),
      name: v.pipe(
        CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema,
        v.description(
          'Describes whether Checkout saves the name onto customer.name.\nDefaults to never.',
        ),
      ),
      shipping: v.pipe(
        CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema,
        v.description(
          'Describes whether Checkout saves shipping information onto customer.shipping.\nTo collect shipping information, use shipping_address_collection.\nDefaults to never.',
        ),
      ),
    }),
  ),
  v.description('Controls what fields on Customer can be updated by the Checkout Session.'),
)

export type CreateStripeCheckoutSessionCustomerUpdate = v.InferOutput<
  typeof CreateStripeCheckoutSessionCustomerUpdateSchema
>

export const CreateStripeCheckoutSessionRedirectOnCompletionSchema = v.pipe(
  v.picklist(['always', 'if_required', 'never']),
  v.description('Create Stripe checkout session redirect on completion.'),
)

export type CreateStripeCheckoutSessionRedirectOnCompletion = v.InferOutput<
  typeof CreateStripeCheckoutSessionRedirectOnCompletionSchema
>

export const CustomerIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  v.description('Create Stripe checkout session with customer ID.'),
)

export type CustomerId = v.InferOutput<typeof CustomerIdSchema>

export const CustomerKeySchema = v.pipe(
  v.object({ key: v.string() }),
  v.description('Create Stripe checkout session with customer key.'),
)

export type CustomerKey = v.InferOutput<typeof CustomerKeySchema>

export const CustomerCreateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    key: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
        ),
      ),
    ),
    usageAttribution: v.optional(
      v.pipe(
        CustomerUsageAttributionSchema,
        v.description(
          'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
        ),
      ),
    ),
    primaryEmail: v.optional(
      v.pipe(v.string(), v.description('The primary email address of the customer.')),
    ),
    currency: v.optional(
      v.pipe(
        CurrencyCodeSchema,
        v.description('Currency of the customer.\nUsed for billing, tax and invoicing.'),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description('The billing address of the customer.\nUsed for tax and invoicing.'),
      ),
    ),
  }),
  v.description('Resource create operation model.'),
)

export type CustomerCreate = v.InferOutput<typeof CustomerCreateSchema>

export const CreateStripeCheckoutSessionRequestOptionsSchema = v.pipe(
  v.partial(
    v.object({
      billingAddressCollection: v.pipe(
        CreateStripeCheckoutSessionBillingAddressCollectionSchema,
        v.description(
          'Specify whether Checkout should collect the customer’s billing address. Defaults to auto.',
        ),
      ),
      cancelURL: v.pipe(
        v.string(),
        v.description(
          'If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website.\nThis parameter is not allowed if ui_mode is embedded.',
        ),
      ),
      clientReferenceID: v.pipe(
        v.string(),
        v.description(
          'A unique string to reference the Checkout Session. This can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
        ),
      ),
      customerUpdate: v.pipe(
        CreateStripeCheckoutSessionCustomerUpdateSchema,
        v.description('Controls what fields on Customer can be updated by the Checkout Session.'),
      ),
      consentCollection: v.pipe(
        CreateStripeCheckoutSessionConsentCollectionSchema,
        v.description(
          'Configure fields for the Checkout Session to gather active consent from customers.',
        ),
      ),
      currency: v.pipe(
        CurrencyCodeSchema,
        v.description('Three-letter ISO currency code, in lowercase.'),
      ),
      customText: v.pipe(
        CheckoutSessionCustomTextAfterSubmitParamsSchema,
        v.description('Display additional text for your customers using custom text.'),
      ),
      expiresAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The Epoch time in seconds at which the Checkout Session will expire.\nIt can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.',
        ),
      ),
      locale: v.string(),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Set of key-value pairs that you can attach to an object.\nThis can be useful for storing additional information about the object in a structured format.\nIndividual keys can be unset by posting an empty value to them.\nAll keys can be unset by posting an empty value to metadata.',
        ),
      ),
      returnURL: v.pipe(
        v.string(),
        v.description(
          'The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method’s app or site.\nThis parameter is required if ui_mode is embedded and redirect-based payment methods are enabled on the session.',
        ),
      ),
      successURL: v.pipe(
        v.string(),
        v.description(
          'The URL to which Stripe should send customers when payment or setup is complete.\nThis parameter is not allowed if ui_mode is embedded.\nIf you’d like to use information from the successful Checkout Session on your page, read the guide on customizing your success page:\nhttps://docs.stripe.com/payments/checkout/custom-success-page',
        ),
      ),
      uiMode: v.pipe(
        CheckoutSessionUIModeSchema,
        v.description('The UI mode of the Session. Defaults to hosted.'),
      ),
      paymentMethodTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of the types of payment methods (e.g., card) this Checkout Session can accept.',
        ),
      ),
      redirectOnCompletion: v.pipe(
        CreateStripeCheckoutSessionRedirectOnCompletionSchema,
        v.description(
          'This parameter applies to ui_mode: embedded. Defaults to always.\nLearn more about the redirect behavior of embedded sessions at\nhttps://docs.stripe.com/payments/checkout/custom-success-page?payment-ui=embedded-form',
        ),
      ),
      taxIdCollection: v.pipe(
        CreateCheckoutSessionTaxIdCollectionSchema,
        v.description('Controls tax ID collection during checkout.'),
      ),
    }),
  ),
  v.description(
    'Create Stripe checkout session options\nSee https://docs.stripe.com/api/checkout/sessions/create',
  ),
)

export type CreateStripeCheckoutSessionRequestOptions = v.InferOutput<
  typeof CreateStripeCheckoutSessionRequestOptionsSchema
>

export const CreateStripeCheckoutSessionRequestSchema = v.pipe(
  v.object({
    appId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description('If not provided, the default Stripe app is used if any.'),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    customer: v.pipe(
      v.union([CustomerIdSchema, CustomerKeySchema, CustomerCreateSchema]),
      v.description(
        'Provide a customer ID or key to use an existing OpenMeter customer.\nor provide a customer object to create a new customer.',
      ),
    ),
    stripeCustomerId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Stripe customer ID.\nIf not provided OpenMeter creates a new Stripe customer or\nuses the OpenMeter customer's default Stripe customer ID.",
        ),
      ),
    ),
    options: v.pipe(
      CreateStripeCheckoutSessionRequestOptionsSchema,
      v.description('Options passed to Stripe when creating the checkout session.'),
    ),
  }),
  v.description('Create Stripe checkout session request.'),
  v.metadata({
    examples: [
      {
        customer: {
          name: 'ACME, Inc.',
          currency: 'USD',
          usageAttribution: { subjectKeys: ['my-identifier'] },
        },
        options: {
          currency: 'USD',
          successURL: 'http://example.com',
          billingAddressCollection: 'required',
          taxIdCollection: { enabled: true, required: 'if_supported' },
          customerUpdate: { name: 'auto', address: 'auto' },
        },
      },
    ],
  }),
)

export type CreateStripeCheckoutSessionRequest = v.InferOutput<
  typeof CreateStripeCheckoutSessionRequestSchema
>

export const StripeCheckoutSessionModeSchema = v.pipe(
  v.literal('setup'),
  v.description('Stripe CheckoutSession.mode'),
)

export type StripeCheckoutSessionMode = v.InferOutput<typeof StripeCheckoutSessionModeSchema>

export const CreateStripeCheckoutSessionResultSchema = v.pipe(
  v.object({
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The OpenMeter customer ID.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    stripeCustomerId: v.pipe(v.string(), v.description('The Stripe customer ID.')),
    sessionId: v.pipe(v.string(), v.description('The checkout session ID.')),
    setupIntentId: v.pipe(v.string(), v.description('The checkout session setup intent ID.')),
    clientSecret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The client secret of the checkout session.\nThis can be used to initialize Stripe.js for your client-side implementation.',
        ),
      ),
    ),
    clientReferenceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique string to reference the Checkout Session.\nThis can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
        ),
      ),
    ),
    customerEmail: v.optional(
      v.pipe(v.string(), v.description("Customer's email address provided to Stripe.")),
    ),
    currency: v.optional(
      v.pipe(CurrencyCodeSchema, v.description('Three-letter ISO currency code, in lowercase.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp at which the checkout session was created.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp at which the checkout session will expire.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of key-value pairs attached to the checkout session.'),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('The status of the checkout session.'))),
    url: v.optional(v.pipe(v.string(), v.description('URL to show the checkout session.'))),
    mode: v.pipe(StripeCheckoutSessionModeSchema, v.description('Mode\nAlways `setup` for now.')),
    cancelURL: v.optional(v.pipe(v.string(), v.description('Cancel URL.'))),
    successURL: v.optional(v.pipe(v.string(), v.description('Success URL.'))),
    returnURL: v.optional(v.pipe(v.string(), v.description('Return URL.'))),
  }),
  v.description('Create Stripe Checkout Session response.'),
)

export type CreateStripeCheckoutSessionResult = v.InferOutput<
  typeof CreateStripeCheckoutSessionResultSchema
>

export const CreateStripeCustomerPortalSessionParamsSchema = v.pipe(
  v.partial(
    v.object({
      configurationId: v.pipe(
        v.string(),
        v.description(
          'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
        ),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
        ),
      ),
      returnUrl: v.pipe(
        v.string(),
        v.description(
          'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
        ),
      ),
    }),
  ),
  v.description('Stripe customer portal request params.'),
)

export type CreateStripeCustomerPortalSessionParams = v.InferOutput<
  typeof CreateStripeCustomerPortalSessionParamsSchema
>

export const InvoiceNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description(
    'InvoiceNumber is a unique identifier for the invoice, generated by the\ninvoicing app.\n\nThe uniqueness depends on a lot of factors:\n- app setting (unique per app or unique per customer)\n- multiple app scenarios (multiple apps generating invoices with the same prefix)',
  ),
  v.metadata({ examples: ['INV-2024-01-01-01'] }),
)

export type InvoiceNumber = v.InferOutput<typeof InvoiceNumberSchema>

export const InvoiceDocumentRefTypeSchema = v.pipe(
  v.literal('credit_note_original_invoice'),
  v.description('InvoiceDocumentRefType defines the type of document that is being referenced.'),
)

export type InvoiceDocumentRefType = v.InferOutput<typeof InvoiceDocumentRefTypeSchema>

export const InvoiceGenericDocumentRefSchema = v.pipe(
  v.object({
    type: v.pipe(
      InvoiceDocumentRefTypeSchema,
      v.description('Type of the document referenced.'),
      v.metadata({ readOnly: true }),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human readable description on why this reference is here or needs to be used.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Additional details about the document.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'Omitted fields:\nperiod: Tax period in which the referred document had an effect required by some tax regimes and formats.\nstamps: Seals of approval from other organisations that may need to be listed.\next: \tExtensions for additional codes that may be required.',
  ),
)

export type InvoiceGenericDocumentRef = v.InferOutput<typeof InvoiceGenericDocumentRefSchema>

export const CreditNoteOriginalInvoiceRefSchema = v.pipe(
  InvoiceGenericDocumentRefSchema,
  v.description(
    'CreditNoteOriginalInvoiceRef is used to reference the original invoice that a credit note is based on.',
  ),
)

export type CreditNoteOriginalInvoiceRef = v.InferOutput<typeof CreditNoteOriginalInvoiceRefSchema>

export const CurrencySchema = v.pipe(
  v.object({
    code: v.pipe(CurrencyCodeSchema, v.description('The currency ISO code.')),
    name: v.pipe(v.string(), v.description('The currency name.')),
    symbol: v.pipe(v.string(), v.description('The currency symbol.')),
    subunits: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Subunit of the currency.'),
    ),
  }),
  v.description('Currency describes a currency supported by OpenMeter.'),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CurrencyCodeOrCustomSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(24)),
  v.description('Fiat or managed custom currency code.'),
)

export type CurrencyCodeOrCustom = v.InferOutput<typeof CurrencyCodeOrCustomSchema>

export const CustomInvoicingCustomerAppDataSchema = v.pipe(
  v.object({
    app: v.optional(
      v.pipe(
        CustomInvoicingAppSchema,
        v.description('The installed custom invoicing app this data belongs to.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    type: v.pipe(v.literal('custom_invoicing'), v.description('The app name.')),
    metadata: v.optional(
      v.pipe(
        MetadataSchema,
        v.description('Metadata to be used by the custom invoicing provider.'),
      ),
    ),
  }),
  v.description('Custom Invoicing Customer App Data.'),
)

export type CustomInvoicingCustomerAppData = v.InferOutput<
  typeof CustomInvoicingCustomerAppDataSchema
>

export const CustomInvoicingLineExternalIdMappingSchema = v.pipe(
  v.object({
    lineId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The line ID.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    externalId: v.pipe(
      v.string(),
      v.description("The external ID (e.g. custom invoicing system's ID)."),
    ),
  }),
  v.description('Mapping between lines and external IDs.'),
)

export type CustomInvoicingLineExternalIdMapping = v.InferOutput<
  typeof CustomInvoicingLineExternalIdMappingSchema
>

export const CustomInvoicingLineDiscountExternalIdMappingSchema = v.pipe(
  v.object({
    lineDiscountId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The line discount ID.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    externalId: v.pipe(
      v.string(),
      v.description("The external ID (e.g. custom invoicing system's ID)."),
    ),
  }),
  v.description('Mapping between line discounts and external IDs.'),
)

export type CustomInvoicingLineDiscountExternalIdMapping = v.InferOutput<
  typeof CustomInvoicingLineDiscountExternalIdMappingSchema
>

export const CustomInvoicingSyncResultSchema = v.pipe(
  v.partial(
    v.object({
      invoiceNumber: v.pipe(
        InvoiceNumberSchema,
        v.description("If set the invoice's number will be set to this value."),
      ),
      externalId: v.pipe(
        v.string(),
        v.description("If set the invoice's invoicing external ID will be set to this value."),
      ),
      lineExternalIds: v.pipe(
        v.array(CustomInvoicingLineExternalIdMappingSchema),
        v.description(
          "If set the invoice's line external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
        ),
      ),
      lineDiscountExternalIds: v.pipe(
        v.array(CustomInvoicingLineDiscountExternalIdMappingSchema),
        v.description(
          "If set the invoice's line discount external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
        ),
      ),
    }),
  ),
  v.description(
    "Information to synchronize the invoice.\n\nCan be used to store external app's IDs on the invoice or lines.",
  ),
)

export type CustomInvoicingSyncResult = v.InferOutput<typeof CustomInvoicingSyncResultSchema>

export const CustomInvoicingDraftSynchronizedRequestSchema = v.pipe(
  v.partial(
    v.object({
      invoicing: v.pipe(
        CustomInvoicingSyncResultSchema,
        v.description('The result of the synchronization.'),
      ),
    }),
  ),
  v.description('Information to finalize the draft details of an invoice.'),
)

export type CustomInvoicingDraftSynchronizedRequest = v.InferOutput<
  typeof CustomInvoicingDraftSynchronizedRequestSchema
>

export const CustomInvoicingFinalizedInvoicingRequestSchema = v.pipe(
  v.partial(
    v.object({
      invoiceNumber: v.pipe(
        InvoiceNumberSchema,
        v.description("If set the invoice's number will be set to this value."),
      ),
      sentToCustomerAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("If set the invoice's sent to customer at will be set to this value."),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  v.description('Information to finalize the invoicing details of an invoice.'),
)

export type CustomInvoicingFinalizedInvoicingRequest = v.InferOutput<
  typeof CustomInvoicingFinalizedInvoicingRequestSchema
>

export const CustomInvoicingFinalizedPaymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      externalId: v.pipe(
        v.string(),
        v.description("If set the invoice's payment external ID will be set to this value."),
      ),
    }),
  ),
  v.description('Information to finalize the payment details of an invoice.'),
)

export type CustomInvoicingFinalizedPaymentRequest = v.InferOutput<
  typeof CustomInvoicingFinalizedPaymentRequestSchema
>

export const CustomInvoicingFinalizedRequestSchema = v.pipe(
  v.partial(
    v.object({
      invoicing: v.pipe(
        CustomInvoicingFinalizedInvoicingRequestSchema,
        v.description('The result of the synchronization.'),
      ),
      payment: v.pipe(
        CustomInvoicingFinalizedPaymentRequestSchema,
        v.description('The result of the payment synchronization.'),
      ),
    }),
  ),
  v.description(
    'Information to finalize the invoice.\n\nIf invoicing.invoiceNumber is not set, then a new invoice number will be generated (INV- prefix).',
  ),
)

export type CustomInvoicingFinalizedRequest = v.InferOutput<
  typeof CustomInvoicingFinalizedRequestSchema
>

export const CustomInvoicingPaymentTriggerSchema = v.pipe(
  v.picklist([
    'paid',
    'payment_failed',
    'payment_uncollectible',
    'payment_overdue',
    'action_required',
    'void',
  ]),
  v.description('Payment trigger to execute on a finalized invoice.'),
)

export type CustomInvoicingPaymentTrigger = v.InferOutput<
  typeof CustomInvoicingPaymentTriggerSchema
>

export const CustomInvoicingUpdatePaymentStatusRequestSchema = v.pipe(
  v.object({
    trigger: v.pipe(
      CustomInvoicingPaymentTriggerSchema,
      v.description('The trigger to be executed on the invoice.'),
    ),
  }),
  v.description(
    "Update payment status request.\n\nCan be used to manipulate invoice's payment status (when custominvoicing app is being used).",
  ),
)

export type CustomInvoicingUpdatePaymentStatusRequest = v.InferOutput<
  typeof CustomInvoicingUpdatePaymentStatusRequestSchema
>

export const PlanPhaseSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A semi-unique identifier for the resource.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    duration: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
      ),
      v.description('The duration of the phase.'),
      v.metadata({ examples: ['P1Y'] }),
    ),
    rateCards: v.pipe(v.array(RateCardSchema), v.description('The rate cards of the plan.')),
  }),
  v.description(
    "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.",
  ),
)

export type PlanPhase = v.InferOutput<typeof PlanPhaseSchema>

export const CustomPlanInputSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Optional description of the resource. Maximum 1024 characters.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
      ),
      alignment: v.optional(
        v.pipe(AlignmentSchema, v.description('Alignment configuration for the plan.')),
      ),
      currency: v.pipe(
        v.optional(CurrencyCodeSchema, 'USD'),
        v.description('The currency code of the plan.'),
      ),
      billingCadence: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
        v.description(
          'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        ),
        v.metadata({ examples: ['P1M'] }),
      ),
      proRatingConfig: v.pipe(
        v.optional(ProRatingConfigSchema, { enabled: true, mode: 'prorate_prices' }),
        v.description('Default pro-rating configuration for subscriptions using this plan.'),
      ),
      settlementMode: v.pipe(
        v.optional(BillingSettlementModeSchema, 'credit_then_invoice'),
        v.description(
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
        ),
      ),
      phases: v.pipe(
        v.pipe(v.array(PlanPhaseSchema), v.minLength(1)),
        v.description(
          "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
        ),
      ),
    }),
    v.description('The template for omitting properties.'),
  ),
  v.description('Plan input for custom subscription creation (without key and version).'),
)

export type CustomPlanInput = v.InferOutput<typeof CustomPlanInputSchema>

export const SubscriptionTimingEnumSchema = v.pipe(
  v.picklist(['immediate', 'next_billing_cycle']),
  v.description(
    'Subscription edit timing.\nWhen immediate, the requested changes take effect immediately.\nWhen nextBillingCycle, the requested changes take effect at the next billing cycle.',
  ),
)

export type SubscriptionTimingEnum = v.InferOutput<typeof SubscriptionTimingEnumSchema>

export const SubscriptionTimingSchema = v.pipe(
  v.union([
    SubscriptionTimingEnumSchema,
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
  ]),
  v.description(
    'Subscription edit timing defined when the changes should take effect.\nIf the provided configuration is not supported by the subscription, an error will be returned.',
  ),
)

export type SubscriptionTiming = v.InferOutput<typeof SubscriptionTimingSchema>

export const CustomSubscriptionChangeSchema = v.pipe(
  v.object({
    timing: v.pipe(
      SubscriptionTimingSchema,
      v.description(
        'Timing configuration for the change, when the change should take effect.\nFor changing a subscription, the accepted values depend on the subscription configuration.',
      ),
    ),
    billingAnchor: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    costBasisMode: v.pipe(
      v.optional(SubscriptionCostBasisModeSchema, 'dynamic'),
      v.description(
        'Controls how custom-currency cost bases are selected for the new subscription.',
      ),
    ),
    customPlan: v.pipe(
      CustomPlanInputSchema,
      v.description('The custom plan description which defines the Subscription.'),
    ),
  }),
  v.description('Change a custom subscription.'),
)

export type CustomSubscriptionChange = v.InferOutput<typeof CustomSubscriptionChangeSchema>

export const CustomSubscriptionCreateSchema = v.pipe(
  v.object({
    costBasisMode: v.pipe(
      v.optional(SubscriptionCostBasisModeSchema, 'dynamic'),
      v.description(
        'Controls how custom-currency cost bases are selected for the new subscription.',
      ),
    ),
    customPlan: v.pipe(
      CustomPlanInputSchema,
      v.description('The custom plan description which defines the Subscription.'),
    ),
    timing: v.pipe(
      v.optional(SubscriptionTimingSchema, 'immediate'),
      v.description(
        'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
      ),
    ),
    customerId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    customerKey: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The key of the customer. Provide either the key or ID.'),
      ),
    ),
    billingAnchor: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    billingStartsAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
  }),
  v.description('Create a custom subscription.'),
)

export type CustomSubscriptionCreate = v.InferOutput<typeof CustomSubscriptionCreateSchema>

export const EntitlementValueSchema = v.pipe(
  v.object({
    hasAccess: v.pipe(
      v.boolean(),
      v.description(
        'Whether the subject has access to the feature. Shared accross all entitlement types.',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    balance: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
        ),
        v.metadata({ examples: [100], readOnly: true }),
      ),
    ),
    usage: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Only available for metered entitlements. Returns the total feature usage in the current period.',
        ),
        v.metadata({ examples: [50], readOnly: true }),
      ),
    ),
    overage: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
        ),
        v.metadata({ examples: [0], readOnly: true }),
      ),
    ),
    totalAvailableGrantAmount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
        ),
        v.metadata({ examples: [100], readOnly: true }),
      ),
    ),
    config: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Only available for static entitlements. The JSON parsable config of the entitlement.',
        ),
        v.metadata({ examples: ['{ key: "value" }'], readOnly: true }),
      ),
    ),
  }),
  v.description(
    'Entitlements are the core of OpenMeter access management. They define access to features for subjects. Entitlements can be metered, boolean, or static.',
  ),
)

export type EntitlementValue = v.InferOutput<typeof EntitlementValueSchema>

export const CustomerAccessSchema = v.pipe(
  v.object({
    entitlements: v.pipe(
      v.record(v.string(), EntitlementValueSchema),
      v.description(
        'Map of entitlements the customer has access to.\nThe key is the feature key, the value is the entitlement value + the entitlement ID.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('CustomerAccess describes what features the customer has access to.'),
)

export type CustomerAccess = v.InferOutput<typeof CustomerAccessSchema>

export const StripeCustomerAppDataSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    type: v.pipe(v.literal('stripe'), v.description('The app name.')),
    stripeCustomerId: v.pipe(v.string(), v.description('The Stripe customer ID.')),
    stripeDefaultPaymentMethodId: v.optional(
      v.pipe(v.string(), v.description('The Stripe default payment method ID.')),
    ),
    app: v.optional(
      v.pipe(
        StripeAppSchema,
        v.description('The installed stripe app this data belongs to.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Stripe Customer App Data.'),
  v.metadata({ examples: [{ type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' }] }),
)

export type StripeCustomerAppData = v.InferOutput<typeof StripeCustomerAppDataSchema>

export const SandboxCustomerAppDataSchema = v.pipe(
  v.object({
    app: v.optional(
      v.pipe(
        SandboxAppSchema,
        v.description('The installed sandbox app this data belongs to.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    type: v.pipe(v.literal('sandbox'), v.description('The app name.')),
  }),
  v.description('Sandbox Customer App Data.'),
)

export type SandboxCustomerAppData = v.InferOutput<typeof SandboxCustomerAppDataSchema>

export const CustomerAppDataSchema = v.pipe(
  v.union([
    v.intersect([StripeCustomerAppDataSchema, v.object({ type: v.literal('stripe') })]),
    v.intersect([SandboxCustomerAppDataSchema, v.object({ type: v.literal('sandbox') })]),
    v.intersect([
      CustomInvoicingCustomerAppDataSchema,
      v.object({ type: v.literal('custom_invoicing') }),
    ]),
  ]),
  v.description(
    'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  ),
)

export type CustomerAppData = v.InferOutput<typeof CustomerAppDataSchema>

export const StripeCustomerAppDataCreateOrUpdateItemSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    type: v.pipe(v.literal('stripe'), v.description('The app name.')),
    stripeCustomerId: v.pipe(v.string(), v.description('The Stripe customer ID.')),
    stripeDefaultPaymentMethodId: v.optional(
      v.pipe(v.string(), v.description('The Stripe default payment method ID.')),
    ),
  }),
  v.description('Stripe Customer App Data.'),
  v.metadata({ examples: [{ type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' }] }),
)

export type StripeCustomerAppDataCreateOrUpdateItem = v.InferOutput<
  typeof StripeCustomerAppDataCreateOrUpdateItemSchema
>

export const CustomerAppDataCreateOrUpdateItemSchema = v.pipe(
  v.union([
    v.intersect([
      StripeCustomerAppDataCreateOrUpdateItemSchema,
      v.object({ type: v.literal('stripe') }),
    ]),
    v.intersect([SandboxCustomerAppDataSchema, v.object({ type: v.literal('sandbox') })]),
    v.intersect([
      CustomInvoicingCustomerAppDataSchema,
      v.object({ type: v.literal('custom_invoicing') }),
    ]),
  ]),
  v.description(
    'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  ),
)

export type CustomerAppDataCreateOrUpdateItem = v.InferOutput<
  typeof CustomerAppDataCreateOrUpdateItemSchema
>

export const CustomerAppDataPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(CustomerAppDataSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type CustomerAppDataPaginatedResponse = v.InferOutput<
  typeof CustomerAppDataPaginatedResponseSchema
>

export const CustomerExpandSchema = v.pipe(
  v.literal('subscriptions'),
  v.description('CustomerExpand specifies the parts of the customer to expand in the list output.'),
)

export type CustomerExpand = v.InferOutput<typeof CustomerExpandSchema>

export const CustomerOrderBySchema = v.pipe(
  v.picklist(['id', 'name', 'createdAt']),
  v.description('Order by options for customers.'),
)

export type CustomerOrderBy = v.InferOutput<typeof CustomerOrderBySchema>

export const CustomerPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(CustomerSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type CustomerPaginatedResponse = v.InferOutput<typeof CustomerPaginatedResponseSchema>

export const CustomerReplaceUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    key: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
        ),
      ),
    ),
    usageAttribution: v.optional(
      v.pipe(
        CustomerUsageAttributionSchema,
        v.description(
          'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
        ),
      ),
    ),
    primaryEmail: v.optional(
      v.pipe(v.string(), v.description('The primary email address of the customer.')),
    ),
    currency: v.optional(
      v.pipe(
        CurrencyCodeSchema,
        v.description('Currency of the customer.\nUsed for billing, tax and invoicing.'),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(
        AddressSchema,
        v.description('The billing address of the customer.\nUsed for tax and invoicing.'),
      ),
    ),
  }),
  v.description('Resource update operation model.'),
)

export type CustomerReplaceUpdate = v.InferOutput<typeof CustomerReplaceUpdateSchema>

export const CustomerSubscriptionOrderBySchema = v.pipe(
  v.picklist(['activeFrom', 'activeTo']),
  v.description('Order by options for customer subscriptions.'),
)

export type CustomerSubscriptionOrderBy = v.InferOutput<typeof CustomerSubscriptionOrderBySchema>

export const DiscountReasonTypeSchema = v.pipe(
  v.picklist(['maximum_spend', 'ratecard_percentage', 'ratecard_usage']),
  v.description('The type of the discount reason.'),
)

export type DiscountReasonType = v.InferOutput<typeof DiscountReasonTypeSchema>

export const DynamicPriceSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('dynamic'), v.description('The type of the price.')),
    multiplier: v.pipe(
      v.optional(NumericSchema, '1'),
      v.description(
        'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
      ),
    ),
  }),
  v.description(
    "Dynamic price.\n\nThe underlying meter's value is considered the base price in the\ncustomer's currency.\n\nThe rate specifies the markup over the price.",
  ),
)

export type DynamicPrice = v.InferOutput<typeof DynamicPriceSchema>

export const EditOpSchema = v.pipe(
  v.picklist([
    'add_item',
    'remove_item',
    'unschedule_edit',
    'add_phase',
    'remove_phase',
    'stretch_phase',
  ]),
  v.description('Enum listing the different operation types.'),
)

export type EditOp = v.InferOutput<typeof EditOpSchema>

export const EditSubscriptionAddItemSchema = v.pipe(
  v.object({ op: v.literal('add_item'), phaseKey: v.string(), rateCard: RateCardSchema }),
  v.description('Add a new item to a phase.'),
)

export type EditSubscriptionAddItem = v.InferOutput<typeof EditSubscriptionAddItemSchema>

export const SubscriptionPhaseCreateSchema = v.pipe(
  v.object({
    startAfter: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
      ),
      v.description(
        'Interval after the subscription starts to transition to the phase.\nWhen null, the phase starts immediately after the subscription starts.',
      ),
      v.metadata({ examples: ['P1Y'] }),
    ),
    duration: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
        v.description(
          'The intended duration of the new phase.\nDuration is required when the phase will not be the last phase.',
        ),
        v.metadata({ examples: ['P1M'] }),
      ),
    ),
    discounts: v.optional(v.pipe(DiscountsSchema, v.description('The discounts on the plan.'))),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A locally unique identifier for the phase.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the phase.')),
    description: v.optional(v.pipe(v.string(), v.description('The description of the phase.'))),
  }),
  v.description('Subscription phase create input.'),
)

export type SubscriptionPhaseCreate = v.InferOutput<typeof SubscriptionPhaseCreateSchema>

export const EditSubscriptionAddPhaseSchema = v.pipe(
  v.object({ op: v.literal('add_phase'), phase: SubscriptionPhaseCreateSchema }),
  v.description('Add a new phase'),
)

export type EditSubscriptionAddPhase = v.InferOutput<typeof EditSubscriptionAddPhaseSchema>

export const EditSubscriptionRemoveItemSchema = v.pipe(
  v.object({ op: v.literal('remove_item'), phaseKey: v.string(), itemKey: v.string() }),
  v.description('Remove an item from a phase.'),
)

export type EditSubscriptionRemoveItem = v.InferOutput<typeof EditSubscriptionRemoveItemSchema>

export const RemovePhaseShiftingSchema = v.pipe(
  v.picklist(['next', 'prev']),
  v.description('The direction of the phase shift when a phase is removed.'),
)

export type RemovePhaseShifting = v.InferOutput<typeof RemovePhaseShiftingSchema>

export const EditSubscriptionRemovePhaseSchema = v.pipe(
  v.object({
    op: v.literal('remove_phase'),
    phaseKey: v.string(),
    shift: RemovePhaseShiftingSchema,
  }),
  v.description('Remove a phase'),
)

export type EditSubscriptionRemovePhase = v.InferOutput<typeof EditSubscriptionRemovePhaseSchema>

export const EditSubscriptionStretchPhaseSchema = v.pipe(
  v.object({
    op: v.literal('stretch_phase'),
    phaseKey: v.string(),
    extendBy: v.pipe(
      v.string(),
      v.regex(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ),
  }),
  v.description('Stretch a phase'),
)

export type EditSubscriptionStretchPhase = v.InferOutput<typeof EditSubscriptionStretchPhaseSchema>

export const EditSubscriptionUnscheduleEditSchema = v.pipe(
  v.object({ op: v.literal('unschedule_edit') }),
  v.description('Unschedules any edits from the current phase.'),
)

export type EditSubscriptionUnscheduleEdit = v.InferOutput<
  typeof EditSubscriptionUnscheduleEditSchema
>

export const RecurringPeriodSchema = v.pipe(
  v.object({
    interval: v.pipe(
      RecurringPeriodIntervalSchema,
      v.description(
        'The unit of time for the interval. Heuristically maps ISO duraitons to enum values or returns the ISO duration.',
      ),
    ),
    anchor: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A date-time anchor to base the recurring period on.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    intervalISO: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description('The unit of time for the interval in ISO8601 format.'),
    ),
  }),
  v.description('Recurring period with an interval and an anchor.'),
  v.metadata({
    examples: [{ interval: 'DAY', intervalISO: 'P1D', anchor: '2023-01-01T01:01:01.001Z' }],
    deprecated: true,
  }),
)

export type RecurringPeriod = v.InferOutput<typeof RecurringPeriodSchema>

export const EntitlementMeteredSchema = v.pipe(
  v.object({
    type: v.literal('metered'),
    isSoftLimit: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      ),
    ),
    isUnlimited: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
      ),
      v.metadata({ deprecated: true }),
    ),
    issueAfterReset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        ),
      ),
    ),
    issueAfterResetPriority: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 1),
      v.description('Defines the grant priority for the default grant.'),
    ),
    preserveOverageAtReset: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('The annotations of the entitlement.'),
        v.metadata({ examples: [{ 'subscription.id': 'sub_123' }], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    subjectKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description(
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
      ),
      v.metadata({ examples: ['customer-1'] }),
    ),
    featureKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['example-feature-key'] }),
    ),
    featureId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
    lastReset: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the last reset happened.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    currentUsagePeriod: v.pipe(
      PeriodSchema,
      v.description('The current usage period.'),
      v.metadata({ readOnly: true }),
    ),
    measureUsageFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    usagePeriod: v.pipe(
      RecurringPeriodSchema,
      v.description('THe usage period of the entitlement.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
  ),
  v.metadata({ deprecated: true }),
)

export type EntitlementMetered = v.InferOutput<typeof EntitlementMeteredSchema>

export const EntitlementStaticSchema = v.pipe(
  v.object({
    type: v.literal('static'),
    config: v.pipe(
      v.string(),
      v.description(
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
      ),
      v.metadata({ examples: ['{ "integrations": ["github"] }'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('The annotations of the entitlement.'),
        v.metadata({ examples: [{ 'subscription.id': 'sub_123' }], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    subjectKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description(
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
      ),
      v.metadata({ examples: ['customer-1'] }),
    ),
    featureKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['example-feature-key'] }),
    ),
    featureId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
    currentUsagePeriod: v.optional(
      v.pipe(PeriodSchema, v.description('The current usage period.')),
    ),
    usagePeriod: v.optional(
      v.pipe(RecurringPeriodSchema, v.description('The defined usage period of the entitlement')),
    ),
  }),
  v.description('A static entitlement.'),
  v.metadata({ deprecated: true }),
)

export type EntitlementStatic = v.InferOutput<typeof EntitlementStaticSchema>

export const EntitlementBooleanSchema = v.pipe(
  v.object({
    type: v.literal('boolean'),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('The annotations of the entitlement.'),
        v.metadata({ examples: [{ 'subscription.id': 'sub_123' }], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    subjectKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description(
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
      ),
      v.metadata({ examples: ['customer-1'] }),
    ),
    featureKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['example-feature-key'] }),
    ),
    featureId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
    currentUsagePeriod: v.optional(
      v.pipe(PeriodSchema, v.description('The current usage period.')),
    ),
    usagePeriod: v.optional(
      v.pipe(RecurringPeriodSchema, v.description('The defined usage period of the entitlement')),
    ),
  }),
  v.description('Entitlement template of a boolean entitlement.'),
  v.metadata({ deprecated: true }),
)

export type EntitlementBoolean = v.InferOutput<typeof EntitlementBooleanSchema>

export const EntitlementSchema = v.pipe(
  v.union([
    v.intersect([EntitlementMeteredSchema, v.object({ type: v.literal('metered') })]),
    v.intersect([EntitlementStaticSchema, v.object({ type: v.literal('static') })]),
    v.intersect([EntitlementBooleanSchema, v.object({ type: v.literal('boolean') })]),
  ]),
  v.description(
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  ),
  v.metadata({ deprecated: true }),
)

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

export const EntitlementTypeSchema = v.pipe(
  v.picklist(['metered', 'boolean', 'static']),
  v.description('Type of the entitlement.'),
  v.metadata({ deprecated: true }),
)

export type EntitlementType = v.InferOutput<typeof EntitlementTypeSchema>

export const EntitlementBaseTemplateSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('The annotations of the entitlement.'),
        v.metadata({ examples: [{ 'subscription.id': 'sub_123' }], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    type: v.pipe(EntitlementTypeSchema, v.description('The type of the entitlement.')),
    subjectKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description(
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
      ),
      v.metadata({ examples: ['customer-1'] }),
    ),
    featureKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['example-feature-key'] }),
    ),
    featureId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
    currentUsagePeriod: v.optional(
      v.pipe(PeriodSchema, v.description('The current usage period.')),
    ),
    usagePeriod: v.optional(
      v.pipe(RecurringPeriodSchema, v.description('The defined usage period of the entitlement')),
    ),
  }),
  v.description('Shared fields of the entitlement templates.'),
)

export type EntitlementBaseTemplate = v.InferOutput<typeof EntitlementBaseTemplateSchema>

export const RecurringPeriodCreateInputSchema = v.pipe(
  v.object({
    interval: v.pipe(
      RecurringPeriodIntervalSchema,
      v.description('The unit of time for the interval.'),
    ),
    anchor: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A date-time anchor to base the recurring period on.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
  }),
  v.description('Recurring period with an interval and an anchor.'),
  v.metadata({ examples: [{ interval: 'DAY', anchor: '2023-01-01T01:01:01.001Z' }] }),
)

export type RecurringPeriodCreateInput = v.InferOutput<typeof RecurringPeriodCreateInputSchema>

export const EntitlementBooleanCreateInputsSchema = v.pipe(
  v.object({
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['example-feature-key'] }),
      ),
    ),
    featureId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    usagePeriod: v.optional(
      v.pipe(
        RecurringPeriodCreateInputSchema,
        v.description('The usage period associated with the entitlement.'),
      ),
    ),
    type: v.literal('boolean'),
  }),
  v.description('Create inputs for boolean entitlement'),
  v.metadata({ deprecated: true }),
)

export type EntitlementBooleanCreateInputs = v.InferOutput<
  typeof EntitlementBooleanCreateInputsSchema
>

export const EntitlementBooleanV2Schema = v.pipe(
  v.object({
    type: v.literal('boolean'),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('The annotations of the entitlement.'),
        v.metadata({ examples: [{ 'subscription.id': 'sub_123' }], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    featureKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['example-feature-key'] }),
    ),
    featureId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
    currentUsagePeriod: v.optional(
      v.pipe(PeriodSchema, v.description('The current usage period.')),
    ),
    usagePeriod: v.optional(
      v.pipe(RecurringPeriodSchema, v.description('The defined usage period of the entitlement')),
    ),
    customerKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier key unique to the customer'),
        v.metadata({ examples: ['customer-1'] }),
      ),
    ),
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The identifier unique to the customer'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
  }),
  v.description('Entitlement template of a boolean entitlement.'),
)

export type EntitlementBooleanV2 = v.InferOutput<typeof EntitlementBooleanV2Schema>

export const MeasureUsageFromPresetSchema = v.pipe(
  v.picklist(['CURRENT_PERIOD_START', 'NOW']),
  v.description('Start of measurement options'),
)

export type MeasureUsageFromPreset = v.InferOutput<typeof MeasureUsageFromPresetSchema>

export const MeasureUsageFromTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)

export type MeasureUsageFromTime = v.InferOutput<typeof MeasureUsageFromTimeSchema>

export const MeasureUsageFromSchema = v.pipe(
  v.union([MeasureUsageFromPresetSchema, MeasureUsageFromTimeSchema]),
  v.description('Measure usage from'),
)

export type MeasureUsageFrom = v.InferOutput<typeof MeasureUsageFromSchema>

export const EntitlementMeteredCreateInputsSchema = v.pipe(
  v.object({
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['example-feature-key'] }),
      ),
    ),
    featureId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    type: v.literal('metered'),
    isSoftLimit: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      ),
    ),
    isUnlimited: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
      ),
      v.metadata({ deprecated: true }),
    ),
    usagePeriod: v.pipe(
      RecurringPeriodCreateInputSchema,
      v.description('The usage period associated with the entitlement.'),
    ),
    measureUsageFrom: v.optional(
      v.pipe(
        MeasureUsageFromSchema,
        v.description(
          'Defines the time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
        ),
      ),
    ),
    issueAfterReset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        ),
      ),
    ),
    issueAfterResetPriority: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 1),
      v.description('Defines the grant priority for the default grant.'),
    ),
    preserveOverageAtReset: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      ),
    ),
  }),
  v.description('Create inpurs for metered entitlement'),
  v.metadata({ deprecated: true }),
)

export type EntitlementMeteredCreateInputs = v.InferOutput<
  typeof EntitlementMeteredCreateInputsSchema
>

export const EntitlementStaticCreateInputsSchema = v.pipe(
  v.object({
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['example-feature-key'] }),
      ),
    ),
    featureId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    usagePeriod: v.optional(
      v.pipe(
        RecurringPeriodCreateInputSchema,
        v.description('The usage period associated with the entitlement.'),
      ),
    ),
    type: v.literal('static'),
    config: v.pipe(
      v.string(),
      v.description(
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
      ),
      v.metadata({ examples: ['{ "integrations": ["github"] }'] }),
    ),
  }),
  v.description('Create inputs for static entitlement'),
  v.metadata({ deprecated: true }),
)

export type EntitlementStaticCreateInputs = v.InferOutput<
  typeof EntitlementStaticCreateInputsSchema
>

export const EntitlementCreateInputsSchema = v.pipe(
  v.union([
    v.intersect([EntitlementMeteredCreateInputsSchema, v.object({ type: v.literal('metered') })]),
    v.intersect([EntitlementStaticCreateInputsSchema, v.object({ type: v.literal('static') })]),
    v.intersect([EntitlementBooleanCreateInputsSchema, v.object({ type: v.literal('boolean') })]),
  ]),
  v.description('Create inputs for entitlement'),
)

export type EntitlementCreateInputs = v.InferOutput<typeof EntitlementCreateInputsSchema>

export const EntitlementCreateSharedFieldsSchema = v.pipe(
  v.partial(
    v.object({
      featureKey: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['example-feature-key'] }),
      ),
      featureId: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
      ),
      metadata: v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
      usagePeriod: v.pipe(
        RecurringPeriodCreateInputSchema,
        v.description('The usage period associated with the entitlement.'),
      ),
    }),
  ),
  v.description('Shared fields for entitlement creation'),
)

export type EntitlementCreateSharedFields = v.InferOutput<
  typeof EntitlementCreateSharedFieldsSchema
>

export const EntitlementCustomerFieldsSchema = v.pipe(
  v.object({
    customerKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier key unique to the customer'),
        v.metadata({ examples: ['customer-1'] }),
      ),
    ),
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The identifier unique to the customer'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
  }),
  v.description('Customer fields for entitlements'),
)

export type EntitlementCustomerFields = v.InferOutput<typeof EntitlementCustomerFieldsSchema>

export const ExpirationDurationSchema = v.pipe(
  v.picklist(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']),
  v.description('The expiration duration enum'),
)

export type ExpirationDuration = v.InferOutput<typeof ExpirationDurationSchema>

export const ExpirationPeriodSchema = v.pipe(
  v.object({
    duration: v.pipe(
      ExpirationDurationSchema,
      v.description('The unit of time for the expiration period.'),
    ),
    count: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(4294967295),
        v.minValue(1),
        v.maxValue(1000),
      ),
      v.description('The number of time units in the expiration period.'),
      v.metadata({ examples: [12] }),
    ),
  }),
  v.description('The grant expiration definition'),
)

export type ExpirationPeriod = v.InferOutput<typeof ExpirationPeriodSchema>

export const EntitlementGrantSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('The amount to grant. Should be a positive number.'),
      v.metadata({ examples: [100] }),
    ),
    priority: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description(
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    effectiveAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    expiration: v.pipe(ExpirationPeriodSchema, v.description('The grant expiration definition')),
    maxRolloverAmount: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      ),
      v.metadata({ examples: [100] }),
    ),
    minRolloverAmount: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      ),
      v.metadata({ examples: [100] }),
    ),
    metadata: v.optional(
      v.pipe(
        MetadataSchema,
        v.description('The grant metadata.'),
        v.metadata({ examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }] }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    entitlementId: v.pipe(
      v.string(),
      v.description('The unique entitlement ULID that the grant is associated with.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    nextRecurrence: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The next time the grant will recurr.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the grant expires.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    voidedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the grant was voided.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    recurrence: v.optional(
      v.pipe(RecurringPeriodSchema, v.description('The recurrence period of the grant.')),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Grant annotations'),
        v.metadata({ examples: [{ issueAfterReset: true }] }),
      ),
    ),
  }),
  v.description('The grant.'),
  v.metadata({ deprecated: true }),
)

export type EntitlementGrant = v.InferOutput<typeof EntitlementGrantSchema>

export const EntitlementGrantCreateInputSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('The amount to grant. Should be a positive number.'),
      v.metadata({ examples: [100] }),
    ),
    priority: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description(
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    effectiveAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    expiration: v.pipe(ExpirationPeriodSchema, v.description('The grant expiration definition')),
    maxRolloverAmount: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      ),
      v.metadata({ examples: [100] }),
    ),
    minRolloverAmount: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      ),
      v.metadata({ examples: [100] }),
    ),
    metadata: v.optional(
      v.pipe(
        MetadataSchema,
        v.description('The grant metadata.'),
        v.metadata({ examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }] }),
      ),
    ),
    recurrence: v.optional(
      v.pipe(RecurringPeriodCreateInputSchema, v.description('The subject of the grant.')),
    ),
  }),
  v.description('The grant creation input.'),
  v.metadata({ deprecated: true }),
)

export type EntitlementGrantCreateInput = v.InferOutput<typeof EntitlementGrantCreateInputSchema>

export const EntitlementGrantCreateInputV2Schema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('The amount to grant. Should be a positive number.'),
      v.metadata({ examples: [100] }),
    ),
    priority: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description(
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    effectiveAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    minRolloverAmount: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      ),
      v.metadata({ examples: [100] }),
    ),
    metadata: v.optional(
      v.pipe(
        MetadataSchema,
        v.description('The grant metadata.'),
        v.metadata({ examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }] }),
      ),
    ),
    recurrence: v.optional(
      v.pipe(RecurringPeriodCreateInputSchema, v.description('The subject of the grant.')),
    ),
    maxRolloverAmount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    expiration: v.optional(
      v.pipe(
        ExpirationPeriodSchema,
        v.description(
          'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
        ),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Grant annotations'),
        v.metadata({ examples: [{ internal_reference: 'internal_reference' }] }),
      ),
    ),
  }),
  v.description('The grant creation input.'),
)

export type EntitlementGrantCreateInputV2 = v.InferOutput<
  typeof EntitlementGrantCreateInputV2Schema
>

export const EntitlementGrantV2Schema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('The amount to grant. Should be a positive number.'),
      v.metadata({ examples: [100] }),
    ),
    priority: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description(
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    effectiveAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    minRolloverAmount: v.pipe(
      v.optional(v.number(), 0),
      v.description(
        'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      ),
      v.metadata({ examples: [100] }),
    ),
    metadata: v.optional(
      v.pipe(
        MetadataSchema,
        v.description('The grant metadata.'),
        v.metadata({ examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }] }),
      ),
    ),
    maxRolloverAmount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    expiration: v.optional(
      v.pipe(
        ExpirationPeriodSchema,
        v.description(
          'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
        ),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Grant annotations'),
        v.metadata({ examples: [{ internal_reference: 'internal_reference' }] }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    entitlementId: v.pipe(
      v.string(),
      v.description('The unique entitlement ULID that the grant is associated with.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    nextRecurrence: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The next time the grant will recurr.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the grant expires.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    voidedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the grant was voided.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    recurrence: v.optional(
      v.pipe(RecurringPeriodSchema, v.description('The recurrence period of the grant.')),
    ),
  }),
  v.description('The grant.'),
)

export type EntitlementGrantV2 = v.InferOutput<typeof EntitlementGrantV2Schema>

export const EntitlementMeteredCalculatedFieldsSchema = v.pipe(
  v.object({
    lastReset: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the last reset happened.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    currentUsagePeriod: v.pipe(
      PeriodSchema,
      v.description('The current usage period.'),
      v.metadata({ readOnly: true }),
    ),
    measureUsageFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    usagePeriod: v.pipe(
      RecurringPeriodSchema,
      v.description('THe usage period of the entitlement.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Calculated fields for metered entitlements.'),
)

export type EntitlementMeteredCalculatedFields = v.InferOutput<
  typeof EntitlementMeteredCalculatedFieldsSchema
>

export const IssueAfterResetSchema = v.pipe(
  v.object({
    amount: v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('The initial grant amount')),
    priority: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 1),
      v.description('The priority of the issue after reset'),
    ),
  }),
  v.description('Issue after reset'),
)

export type IssueAfterReset = v.InferOutput<typeof IssueAfterResetSchema>

export const EntitlementMeteredV2Schema = v.pipe(
  v.object({
    type: v.literal('metered'),
    isSoftLimit: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      ),
    ),
    preserveOverageAtReset: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      ),
    ),
    issueAfterReset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    issueAfterResetPriority: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 1),
      v.description('Defines the grant priority for the default grant.'),
      v.metadata({ deprecated: true }),
    ),
    issue: v.optional(v.pipe(IssueAfterResetSchema, v.description('Issue after reset'))),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('The annotations of the entitlement.'),
        v.metadata({ examples: [{ 'subscription.id': 'sub_123' }], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    featureKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['example-feature-key'] }),
    ),
    featureId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
    lastReset: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the last reset happened.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    currentUsagePeriod: v.pipe(
      PeriodSchema,
      v.description('The current usage period.'),
      v.metadata({ readOnly: true }),
    ),
    measureUsageFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    usagePeriod: v.pipe(
      RecurringPeriodSchema,
      v.description('THe usage period of the entitlement.'),
      v.metadata({ readOnly: true }),
    ),
    customerKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier key unique to the customer'),
        v.metadata({ examples: ['customer-1'] }),
      ),
    ),
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The identifier unique to the customer'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
  }),
  v.description(
    'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
  ),
)

export type EntitlementMeteredV2 = v.InferOutput<typeof EntitlementMeteredV2Schema>

export const EntitlementMeteredV2CreateInputsSchema = v.pipe(
  v.object({
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['example-feature-key'] }),
      ),
    ),
    featureId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        ),
        v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    type: v.literal('metered'),
    isSoftLimit: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      ),
    ),
    usagePeriod: v.pipe(
      RecurringPeriodCreateInputSchema,
      v.description('The usage period associated with the entitlement.'),
    ),
    measureUsageFrom: v.optional(
      v.pipe(
        MeasureUsageFromSchema,
        v.description(
          'Defines the time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
        ),
      ),
    ),
    preserveOverageAtReset: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      ),
    ),
    issueAfterReset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    issueAfterResetPriority: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 1),
      v.description('Defines the grant priority for the default grant.'),
      v.metadata({ deprecated: true }),
    ),
    issue: v.optional(v.pipe(IssueAfterResetSchema, v.description('Issue after reset'))),
    grants: v.optional(
      v.pipe(v.array(EntitlementGrantCreateInputV2Schema), v.description('Grants')),
    ),
  }),
  v.description('Create inputs for metered entitlement'),
)

export type EntitlementMeteredV2CreateInputs = v.InferOutput<
  typeof EntitlementMeteredV2CreateInputsSchema
>

export const EntitlementOrderBySchema = v.pipe(
  v.picklist(['createdAt', 'updatedAt']),
  v.description('Order by options for entitlements.'),
)

export type EntitlementOrderBy = v.InferOutput<typeof EntitlementOrderBySchema>

export const EntitlementPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(EntitlementSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type EntitlementPaginatedResponse = v.InferOutput<typeof EntitlementPaginatedResponseSchema>

export const EntitlementStaticV2Schema = v.pipe(
  v.object({
    type: v.literal('static'),
    config: v.pipe(
      v.string(),
      v.description(
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
      ),
      v.metadata({ examples: ['{ "integrations": ["github"] }'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the feature.')),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('The annotations of the entitlement.'),
        v.metadata({ examples: [{ 'subscription.id': 'sub_123' }], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    featureKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['example-feature-key'] }),
    ),
    featureId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The feature the subject is entitled to use.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
    currentUsagePeriod: v.optional(
      v.pipe(PeriodSchema, v.description('The current usage period.')),
    ),
    usagePeriod: v.optional(
      v.pipe(RecurringPeriodSchema, v.description('The defined usage period of the entitlement')),
    ),
    customerKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier key unique to the customer'),
        v.metadata({ examples: ['customer-1'] }),
      ),
    ),
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The identifier unique to the customer'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
  }),
  v.description('A static entitlement.'),
)

export type EntitlementStaticV2 = v.InferOutput<typeof EntitlementStaticV2Schema>

export const EntitlementV2Schema = v.pipe(
  v.union([
    v.intersect([EntitlementMeteredV2Schema, v.object({ type: v.literal('metered') })]),
    v.intersect([EntitlementStaticV2Schema, v.object({ type: v.literal('static') })]),
    v.intersect([EntitlementBooleanV2Schema, v.object({ type: v.literal('boolean') })]),
  ]),
  v.description(
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  ),
)

export type EntitlementV2 = v.InferOutput<typeof EntitlementV2Schema>

export const EntitlementV2CreateInputsSchema = v.pipe(
  v.union([
    v.intersect([EntitlementMeteredV2CreateInputsSchema, v.object({ type: v.literal('metered') })]),
    v.intersect([EntitlementStaticCreateInputsSchema, v.object({ type: v.literal('static') })]),
    v.intersect([EntitlementBooleanCreateInputsSchema, v.object({ type: v.literal('boolean') })]),
  ]),
  v.description('Create inputs for entitlement'),
)

export type EntitlementV2CreateInputs = v.InferOutput<typeof EntitlementV2CreateInputsSchema>

export const EntitlementV2PaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(EntitlementV2Schema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type EntitlementV2PaginatedResponse = v.InferOutput<
  typeof EntitlementV2PaginatedResponseSchema
>

export const EntitlementValueV2Schema = v.pipe(
  v.object({
    hasAccess: v.pipe(
      v.boolean(),
      v.description(
        'Whether the subject has access to the feature. Shared accross all entitlement types.',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    balance: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
        ),
        v.metadata({ examples: [100], readOnly: true }),
      ),
    ),
    usage: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Only available for metered entitlements. Returns the total feature usage in the current period.',
        ),
        v.metadata({ examples: [50], readOnly: true }),
      ),
    ),
    overage: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
        ),
        v.metadata({ examples: [0], readOnly: true }),
      ),
    ),
    totalAvailableGrantAmount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
        ),
        v.metadata({ examples: [100], readOnly: true }),
      ),
    ),
    config: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Only available for static entitlements. The JSON parsable config of the entitlement.',
        ),
        v.metadata({ examples: ['{ key: "value" }'], readOnly: true }),
      ),
    ),
    grantBalances: v.optional(
      v.pipe(
        v.record(v.string(), v.number()),
        v.description(
          'Only available for metered entitlements. The closing balance of each active grant at query time.\nThe key is the grant ID and the value is the remaining balance.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'EntitlementValueV2 returns entitlement access state and value fields for customer-scoped V2 APIs.',
  ),
)

export type EntitlementValueV2 = v.InferOutput<typeof EntitlementValueV2Schema>

export const ErrorExtensionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      field: v.pipe(
        v.string(),
        v.description('The path to the field.'),
        v.metadata({ examples: ['addons/pro/ratecards/token/featureKey'], readOnly: true }),
      ),
      code: v.pipe(
        v.string(),
        v.description('The machine readable description of the error.'),
        v.metadata({ examples: ['invalid_feature_key'], readOnly: true }),
      ),
      message: v.pipe(
        v.string(),
        v.description('The human readable description of the error.'),
        v.metadata({ examples: ['not found feature by key'], readOnly: true }),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['field', 'code', 'message'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description('Generic ErrorExtension as part of HTTPProblem.Extensions.[StatusCode]'),
)

export type ErrorExtension = v.InferOutput<typeof ErrorExtensionSchema>

export const EventSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Identifies the event.'),
      v.metadata({ examples: ['5c10fade-1c9e-4d6c-8275-c52c36731d3c'] }),
    ),
    source: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Identifies the context in which an event happened.'),
      v.metadata({ examples: ['service-name'] }),
    ),
    specversion: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1)), '1.0'),
      v.description('The version of the CloudEvents specification which the event uses.'),
      v.metadata({ examples: ['1.0'] }),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Contains a value describing the type of event related to the originating occurrence.',
      ),
      v.metadata({ examples: ['com.example.someevent'] }),
    ),
    datacontenttype: v.optional(
      v.pipe(
        v.nullable(v.literal('application/json')),
        v.description(
          'Content type of the CloudEvents data value. Only the value "application/json" is allowed over HTTP.',
        ),
        v.metadata({ examples: ['application/json'] }),
      ),
    ),
    dataschema: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
        v.description('Identifies the schema that data adheres to.'),
      ),
    ),
    subject: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Describes the subject of the event in the context of the event producer (identified by source).',
      ),
      v.metadata({ examples: ['customer-id'] }),
    ),
    time: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp of when the occurrence happened. Must adhere to RFC 3339.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.any())),
        v.description('The event payload.\nOptional, if present it must be a JSON object.'),
      ),
    ),
  }),
  v.description(
    'CloudEvents Specification JSON Schema\n\nOptional properties are nullable according to the CloudEvents specification:\nOPTIONAL not omitted attributes MAY be represented as a null JSON value.',
  ),
  v.metadata({
    examples: [
      {
        id: '5c10fade-1c9e-4d6c-8275-c52c36731d3c',
        source: 'service-name',
        specversion: '1.0',
        type: 'prompt',
        subject: 'customer-id',
        time: '2023-01-01T01:01:01.001Z',
      },
    ],
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventDeliveryAttemptResponseSchema = v.pipe(
  v.object({
    statusCode: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Status code of the response if available.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    body: v.pipe(
      v.string(),
      v.description('The body of the response.'),
      v.metadata({ readOnly: true }),
    ),
    durationMs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The duration of the response in milliseconds.'),
      v.metadata({ readOnly: true }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL where the event was sent in case of notification channel with webhook type.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('The response of the event delivery attempt.'),
)

export type EventDeliveryAttemptResponse = v.InferOutput<typeof EventDeliveryAttemptResponseSchema>

type FilterStringType = {
  $eq?: (string | null) | undefined
  $ne?: (string | null) | undefined
  $in?: (string[] | null) | undefined
  $nin?: (string[] | null) | undefined
  $like?: (string | null) | undefined
  $nlike?: (string | null) | undefined
  $ilike?: (string | null) | undefined
  $nilike?: (string | null) | undefined
  $gt?: (string | null) | undefined
  $gte?: (string | null) | undefined
  $lt?: (string | null) | undefined
  $lte?: (string | null) | undefined
  $and?: (FilterStringType[] | null) | undefined
  $or?: (FilterStringType[] | null) | undefined
}

export const FilterStringSchema: v.GenericSchema<FilterStringType> = v.pipe(
  v.partial(
    v.object({
      $eq: v.pipe(
        v.nullable(v.string()),
        v.description('The field must be equal to the provided value.'),
      ),
      $ne: v.pipe(
        v.nullable(v.string()),
        v.description('The field must not be equal to the provided value.'),
      ),
      $in: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The field must be in the provided list of values.'),
      ),
      $nin: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The field must not be in the provided list of values.'),
      ),
      $like: v.pipe(
        v.nullable(v.string()),
        v.description('The field must match the provided value.'),
      ),
      $nlike: v.pipe(
        v.nullable(v.string()),
        v.description('The field must not match the provided value.'),
      ),
      $ilike: v.pipe(
        v.nullable(v.string()),
        v.description('The field must match the provided value, ignoring case.'),
      ),
      $nilike: v.pipe(
        v.nullable(v.string()),
        v.description('The field must not match the provided value, ignoring case.'),
      ),
      $gt: v.pipe(
        v.nullable(v.string()),
        v.description('The field must be greater than the provided value.'),
      ),
      $gte: v.pipe(
        v.nullable(v.string()),
        v.description('The field must be greater than or equal to the provided value.'),
      ),
      $lt: v.pipe(
        v.nullable(v.string()),
        v.description('The field must be less than the provided value.'),
      ),
      $lte: v.pipe(
        v.nullable(v.string()),
        v.description('The field must be less than or equal to the provided value.'),
      ),
      $and: v.pipe(
        v.nullable(v.array(v.lazy(() => FilterStringSchema))),
        v.description('Provide a list of filters to be combined with a logical AND.'),
      ),
      $or: v.pipe(
        v.nullable(v.array(v.lazy(() => FilterStringSchema))),
        v.description('Provide a list of filters to be combined with a logical OR.'),
      ),
    }),
  ),
  v.description('A filter for a string field.'),
)

export type FilterString = v.InferOutput<typeof FilterStringSchema>

export const FeatureManualUnitCostSchema = v.pipe(
  v.object({
    type: v.literal('manual'),
    amount: v.pipe(NumericSchema, v.description('Fixed per-unit cost amount in USD.')),
  }),
  v.description('A fixed per-unit cost amount.'),
)

export type FeatureManualUnitCost = v.InferOutput<typeof FeatureManualUnitCostSchema>

export const FeatureLLMUnitCostPricingSchema = v.pipe(
  v.object({
    inputPerToken: v.pipe(NumericSchema, v.description('Cost per input token in USD.')),
    outputPerToken: v.pipe(NumericSchema, v.description('Cost per output token in USD.')),
    cacheReadPerToken: v.optional(
      v.pipe(NumericSchema, v.description('Cost per cache read token in USD.')),
    ),
    reasoningPerToken: v.optional(
      v.pipe(NumericSchema, v.description('Cost per reasoning token in USD.')),
    ),
    cacheWritePerToken: v.optional(
      v.pipe(NumericSchema, v.description('Cost per cache write token in USD.')),
    ),
  }),
  v.description('Resolved per-token pricing from the LLM cost database.'),
)

export type FeatureLLMUnitCostPricing = v.InferOutput<typeof FeatureLLMUnitCostPricingSchema>

export const FeatureLLMUnitCostSchema = v.pipe(
  v.object({
    type: v.literal('llm'),
    providerProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Meter group-by property that holds the LLM provider.\nUse this when the meter has a group-by dimension for provider.\nMutually exclusive with `provider`.',
        ),
      ),
    ),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Static LLM provider value (e.g., "openai", "anthropic").\nUse this when the feature tracks a single provider.\nMutually exclusive with `providerProperty`.',
        ),
      ),
    ),
    modelProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Meter group-by property that holds the model ID.\nUse this when the meter has a group-by dimension for model.\nMutually exclusive with `model`.',
        ),
      ),
    ),
    model: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Static model ID value (e.g., "gpt-4", "claude-3-5-sonnet").\nUse this when the feature tracks a single model.\nMutually exclusive with `modelProperty`.',
        ),
      ),
    ),
    tokenTypeProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Meter group-by property that holds the token type.\nUse this when the meter has a group-by dimension for token type.\nMutually exclusive with `tokenType`.',
        ),
      ),
    ),
    tokenType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Static token type value.\nUse this when the feature tracks a single token type (e.g., only input tokens).\nExpected values: input, output, cache_read, reasoning, cache_write, request, response.\n`request` is an alias for `input`, `response` is an alias for `output`.\nMutually exclusive with `tokenTypeProperty`.',
        ),
      ),
    ),
    pricing: v.optional(
      v.pipe(
        FeatureLLMUnitCostPricingSchema,
        v.description(
          "Resolved per-token pricing from the LLM cost database.\nOnly populated in responses when the feature's meter group-by filters\nspecify exact provider and model values.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'LLM cost lookup configuration.\nMaps meter group-by dimensions to LLM cost database fields.',
  ),
)

export type FeatureLLMUnitCost = v.InferOutput<typeof FeatureLLMUnitCostSchema>

export const FeatureUnitCostSchema = v.pipe(
  v.union([
    v.intersect([FeatureManualUnitCostSchema, v.object({ type: v.literal('manual') })]),
    v.intersect([FeatureLLMUnitCostSchema, v.object({ type: v.literal('llm') })]),
  ]),
  v.description(
    'Per-unit cost configuration for a feature.\nEither a fixed manual amount or a dynamic LLM cost lookup.',
  ),
)

export type FeatureUnitCost = v.InferOutput<typeof FeatureUnitCostSchema>

export const FeatureSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was archived.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A key is a unique string that is used to identify a resource.'),
    ),
    name: v.string(),
    metadata: v.optional(v.pipe(MetadataSchema, v.metadata({ examples: [{ key: 'value' }] }))),
    meterSlug: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('A key is a unique string that is used to identify a resource.'),
        v.metadata({ examples: ['tokens_total'] }),
      ),
    ),
    meterGroupByFilters: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
        ),
        v.metadata({ examples: [{ model: 'gpt-4', type: 'input' }], deprecated: true }),
      ),
    ),
    advancedMeterGroupByFilters: v.optional(
      v.pipe(
        v.record(v.string(), FilterStringSchema),
        v.description(
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        ),
        v.metadata({ examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }] }),
      ),
    ),
    unitCost: v.optional(
      v.pipe(
        FeatureUnitCostSchema,
        v.description(
          'Optional per-unit cost configuration.\nUse "manual" for a fixed per-unit cost, or "llm" to look up cost\nfrom the LLM cost database based on meter group-by properties.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Readonly unique ULID identifier.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
  }),
  v.description(
    'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
  ),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const FeatureCreateInputsSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A key is a unique string that is used to identify a resource.'),
    ),
    name: v.string(),
    metadata: v.optional(v.pipe(MetadataSchema, v.metadata({ examples: [{ key: 'value' }] }))),
    meterSlug: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('A key is a unique string that is used to identify a resource.'),
        v.metadata({ examples: ['tokens_total'] }),
      ),
    ),
    meterGroupByFilters: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
        ),
        v.metadata({ examples: [{ model: 'gpt-4', type: 'input' }], deprecated: true }),
      ),
    ),
    advancedMeterGroupByFilters: v.optional(
      v.pipe(
        v.record(v.string(), FilterStringSchema),
        v.description(
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        ),
        v.metadata({ examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }] }),
      ),
    ),
    unitCost: v.optional(
      v.pipe(
        FeatureUnitCostSchema,
        v.description(
          'Optional per-unit cost configuration.\nUse "manual" for a fixed per-unit cost, or "llm" to look up cost\nfrom the LLM cost database based on meter group-by properties.',
        ),
      ),
    ),
  }),
  v.description(
    'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
  ),
)

export type FeatureCreateInputs = v.InferOutput<typeof FeatureCreateInputsSchema>

export const FeatureMetaSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Unique identifier of a feature.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        "The key is an immutable unique identifier of the feature used throughout the API,\nfor example when interacting with a subject's entitlements.",
      ),
      v.metadata({ examples: ['gpt4_tokens'] }),
    ),
  }),
  v.description(
    'Limited representation of a feature resource which includes only its unique identifiers (id, key).',
  ),
)

export type FeatureMeta = v.InferOutput<typeof FeatureMetaSchema>

export const FeatureOrderBySchema = v.pipe(
  v.picklist(['id', 'key', 'name', 'createdAt', 'updatedAt']),
  v.description('Order by options for features.'),
)

export type FeatureOrderBy = v.InferOutput<typeof FeatureOrderBySchema>

export const FeaturePaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(FeatureSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type FeaturePaginatedResponse = v.InferOutput<typeof FeaturePaginatedResponseSchema>

export const FeatureUnitCostTypeSchema = v.pipe(
  v.picklist(['llm', 'manual']),
  v.description('The type of unit cost.'),
)

export type FeatureUnitCostType = v.InferOutput<typeof FeatureUnitCostTypeSchema>

export const FilterBooleanSchema = v.pipe(
  v.partial(
    v.object({
      $eq: v.pipe(
        v.nullable(v.boolean()),
        v.description('The field must be equal to the provided value.'),
      ),
    }),
  ),
  v.description('A filter for a boolean field.'),
)

export type FilterBoolean = v.InferOutput<typeof FilterBooleanSchema>

type FilterFloatType = {
  $eq?: (number | null) | undefined
  $ne?: (number | null) | undefined
  $gt?: (number | null) | undefined
  $gte?: (number | null) | undefined
  $lt?: (number | null) | undefined
  $lte?: (number | null) | undefined
  $and?: (FilterFloatType[] | null) | undefined
  $or?: (FilterFloatType[] | null) | undefined
}

export const FilterFloatSchema: v.GenericSchema<FilterFloatType> = v.pipe(
  v.partial(
    v.object({
      $eq: v.pipe(
        v.nullable(v.number()),
        v.description('The field must be equal to the provided value.'),
      ),
      $ne: v.pipe(
        v.nullable(v.number()),
        v.description('The field must not be equal to the provided value.'),
      ),
      $gt: v.pipe(
        v.nullable(v.number()),
        v.description('The field must be greater than the provided value.'),
      ),
      $gte: v.pipe(
        v.nullable(v.number()),
        v.description('The field must be greater than or equal to the provided value.'),
      ),
      $lt: v.pipe(
        v.nullable(v.number()),
        v.description('The field must be less than the provided value.'),
      ),
      $lte: v.pipe(
        v.nullable(v.number()),
        v.description('The field must be less than or equal to the provided value.'),
      ),
      $and: v.pipe(
        v.nullable(v.array(v.lazy(() => FilterFloatSchema))),
        v.description('Provide a list of filters to be combined with a logical AND.'),
      ),
      $or: v.pipe(
        v.nullable(v.array(v.lazy(() => FilterFloatSchema))),
        v.description('Provide a list of filters to be combined with a logical OR.'),
      ),
    }),
  ),
  v.description('A filter for a float field.'),
)

export type FilterFloat = v.InferOutput<typeof FilterFloatSchema>

export const FilterIDExactSchema = v.pipe(
  v.partial(
    v.object({
      $in: v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        v.description('The field must be in the provided list of values.'),
      ),
    }),
  ),
  v.description('A filter for a ID (ULID) field allowing only equality or inclusion.'),
)

export type FilterIDExact = v.InferOutput<typeof FilterIDExactSchema>

type FilterIntegerType = {
  $eq?: (number | null) | undefined
  $ne?: (number | null) | undefined
  $gt?: (number | null) | undefined
  $gte?: (number | null) | undefined
  $lt?: (number | null) | undefined
  $lte?: (number | null) | undefined
  $and?: (FilterIntegerType[] | null) | undefined
  $or?: (FilterIntegerType[] | null) | undefined
}

export const FilterIntegerSchema: v.GenericSchema<FilterIntegerType> = v.pipe(
  v.partial(
    v.object({
      $eq: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The field must be equal to the provided value.'),
      ),
      $ne: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The field must not be equal to the provided value.'),
      ),
      $gt: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The field must be greater than the provided value.'),
      ),
      $gte: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The field must be greater than or equal to the provided value.'),
      ),
      $lt: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The field must be less than the provided value.'),
      ),
      $lte: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The field must be less than or equal to the provided value.'),
      ),
      $and: v.pipe(
        v.nullable(v.array(v.lazy(() => FilterIntegerSchema))),
        v.description('Provide a list of filters to be combined with a logical AND.'),
      ),
      $or: v.pipe(
        v.nullable(v.array(v.lazy(() => FilterIntegerSchema))),
        v.description('Provide a list of filters to be combined with a logical OR.'),
      ),
    }),
  ),
  v.description('A filter for an integer field.'),
)

export type FilterInteger = v.InferOutput<typeof FilterIntegerSchema>

type FilterTimeType = {
  $gt?: (string | null) | undefined
  $gte?: (string | null) | undefined
  $lt?: (string | null) | undefined
  $lte?: (string | null) | undefined
  $and?: (FilterTimeType[] | null) | undefined
  $or?: (FilterTimeType[] | null) | undefined
}

export const FilterTimeSchema: v.GenericSchema<FilterTimeType> = v.pipe(
  v.partial(
    v.object({
      $gt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The field must be greater than the provided value.'),
      ),
      $gte: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The field must be greater than or equal to the provided value.'),
      ),
      $lt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The field must be less than the provided value.'),
      ),
      $lte: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The field must be less than or equal to the provided value.'),
      ),
      $and: v.pipe(
        v.nullable(v.array(v.lazy(() => FilterTimeSchema))),
        v.description('Provide a list of filters to be combined with a logical AND.'),
      ),
      $or: v.pipe(
        v.nullable(v.array(v.lazy(() => FilterTimeSchema))),
        v.description('Provide a list of filters to be combined with a logical OR.'),
      ),
    }),
  ),
  v.description('A filter for a time field.'),
)

export type FilterTime = v.InferOutput<typeof FilterTimeSchema>

export const ForbiddenProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description('The server understood the request but refuses to authorize it.'),
)

export type ForbiddenProblemResponse = v.InferOutput<typeof ForbiddenProblemResponseSchema>

export const GatewayTimeoutProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description(
    'The server, while acting as a gateway or proxy, did not receive a timely response from an upstream server it needed to access in order to complete the request.',
  ),
)

export type GatewayTimeoutProblemResponse = v.InferOutput<
  typeof GatewayTimeoutProblemResponseSchema
>

export const GrantUsageRecordSchema = v.pipe(
  v.object({
    grantId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The id of the grant'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    usage: v.pipe(
      v.number(),
      v.description('The usage in the period'),
      v.metadata({ examples: [100] }),
    ),
  }),
  v.description('Usage Record'),
)

export type GrantUsageRecord = v.InferOutput<typeof GrantUsageRecordSchema>

export const GrantBurnDownHistorySegmentSchema = v.pipe(
  v.object({
    period: v.pipe(PeriodSchema, v.description('The period of the segment.')),
    usage: v.pipe(
      v.number(),
      v.description('The total usage of the grant in the period.'),
      v.metadata({ examples: [100], readOnly: true }),
    ),
    overage: v.pipe(
      v.number(),
      v.description("Overuse that wasn't covered by grants."),
      v.metadata({ examples: [100], readOnly: true }),
    ),
    balanceAtStart: v.pipe(
      v.number(),
      v.description('entitlement balance at the start of the period.'),
      v.metadata({ examples: [100], readOnly: true }),
    ),
    grantBalancesAtStart: v.pipe(
      v.record(v.string(), v.number()),
      v.description(
        'The balance breakdown of each active grant at the start of the period: GrantID: Balance',
      ),
      v.metadata({ examples: [{ '01G65Z755AFWAKHE12NY0CQ9FH': 100 }], readOnly: true }),
    ),
    balanceAtEnd: v.pipe(
      v.number(),
      v.description('The entitlement balance at the end of the period.'),
      v.metadata({ examples: [100], readOnly: true }),
    ),
    grantBalancesAtEnd: v.pipe(
      v.record(v.string(), v.number()),
      v.description(
        'The balance breakdown of each active grant at the end of the period: GrantID: Balance',
      ),
      v.metadata({ examples: [{ '01G65Z755AFWAKHE12NY0CQ9FH': 100 }], readOnly: true }),
    ),
    grantUsages: v.pipe(
      v.array(GrantUsageRecordSchema),
      v.description('Which grants were actually burnt down in the period and by what amount.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'A segment of the grant burn down history.\n\nA given segment represents the usage of a grant between events that changed either the grant burn down priority order or the usag period.',
  ),
)

export type GrantBurnDownHistorySegment = v.InferOutput<typeof GrantBurnDownHistorySegmentSchema>

export const GrantOrderBySchema = v.pipe(
  v.picklist(['id', 'createdAt', 'updatedAt']),
  v.description('Order by options for grants.'),
)

export type GrantOrderBy = v.InferOutput<typeof GrantOrderBySchema>

export const GrantPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(EntitlementGrantSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type GrantPaginatedResponse = v.InferOutput<typeof GrantPaginatedResponseSchema>

export const GrantV2PaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(
      v.array(EntitlementGrantV2Schema),
      v.description('The items in the current page.'),
    ),
  }),
  v.description('Paginated response'),
)

export type GrantV2PaginatedResponse = v.InferOutput<typeof GrantV2PaginatedResponseSchema>

export const IDResourceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
  }),
  v.description('IDResource is a resouce with an ID.'),
)

export type IDResource = v.InferOutput<typeof IDResourceSchema>

export const IngestEventsBodySchema = v.pipe(
  v.union([EventSchema, v.array(EventSchema)]),
  v.description('The body of the events request.\nEither a single event or a batch of events.'),
)

export type IngestEventsBody = v.InferOutput<typeof IngestEventsBodySchema>

export const IngestedEventSchema = v.pipe(
  v.object({
    event: v.pipe(EventSchema, v.description('The original event ingested.')),
    customerId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description('The customer ID if the event is associated with a customer.'),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    validationError: v.optional(
      v.pipe(v.string(), v.description('The validation error if the event failed validation.')),
    ),
    ingestedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the event was ingested.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    storedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the event was stored.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
  }),
  v.description('An ingested event with optional validation error.'),
  v.metadata({
    examples: [
      {
        event: {
          id: '5c10fade-1c9e-4d6c-8275-c52c36731d3c',
          source: 'service-name',
          specversion: '1.0',
          type: 'prompt',
          subject: 'customer-id',
          time: '2023-01-01T01:01:01.001Z',
        },
        ingestedAt: '2023-01-01T01:01:01.001Z',
        storedAt: '2023-01-01T01:01:02.001Z',
      },
    ],
  }),
)

export type IngestedEvent = v.InferOutput<typeof IngestedEventSchema>

export const IngestedEventCursorPaginatedResponseSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.pipe(v.array(IngestedEventSchema), v.maxLength(100)),
      v.description('The items in the response.'),
    ),
    nextCursor: v.optional(
      v.pipe(v.string(), v.description('The cursor of the last item in the list.')),
    ),
  }),
  v.description('A response for cursor pagination.'),
)

export type IngestedEventCursorPaginatedResponse = v.InferOutput<
  typeof IngestedEventCursorPaginatedResponseSchema
>

export const InternalServerErrorProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description(
    'The server encountered an unexpected condition that prevented it from fulfilling the request.',
  ),
)

export type InternalServerErrorProblemResponse = v.InferOutput<
  typeof InternalServerErrorProblemResponseSchema
>

export const InvoiceTypeSchema = v.pipe(
  v.picklist(['standard', 'credit_note']),
  v.description(
    'InvoiceType represents the type of invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.',
  ),
)

export type InvoiceType = v.InferOutput<typeof InvoiceTypeSchema>

export const InvoiceDocumentRefSchema = v.pipe(
  CreditNoteOriginalInvoiceRefSchema,
  v.description(
    'InvoiceDocumentRef is used to describe a reference to an existing document (invoice).',
  ),
)

export type InvoiceDocumentRef = v.InferOutput<typeof InvoiceDocumentRefSchema>

export const InvoiceTotalsSchema = v.pipe(
  v.object({
    amount: v.pipe(
      NumericSchema,
      v.description('The total value of the line before taxes, discounts and commitments.'),
      v.metadata({ readOnly: true }),
    ),
    chargesTotal: v.pipe(
      NumericSchema,
      v.description('The amount of value of the line that are due to additional charges.'),
      v.metadata({ readOnly: true }),
    ),
    discountsTotal: v.pipe(
      NumericSchema,
      v.description('The amount of value of the line that are due to discounts.'),
      v.metadata({ readOnly: true }),
    ),
    creditsTotal: v.pipe(
      NumericSchema,
      v.description('The amount of value of the line that are due to credits.'),
      v.metadata({ readOnly: true }),
    ),
    taxesInclusiveTotal: v.pipe(
      NumericSchema,
      v.description('The total amount of taxes that are included in the line.'),
      v.metadata({ readOnly: true }),
    ),
    taxesExclusiveTotal: v.pipe(
      NumericSchema,
      v.description('The total amount of taxes that are added on top of amount from the line.'),
      v.metadata({ readOnly: true }),
    ),
    taxesTotal: v.pipe(
      NumericSchema,
      v.description('The total amount of taxes for this line.'),
      v.metadata({ readOnly: true }),
    ),
    total: v.pipe(
      NumericSchema,
      v.description('The total amount value of the line after taxes, discounts and commitments.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Totals contains the summaries of all calculations for the invoice.'),
)

export type InvoiceTotals = v.InferOutput<typeof InvoiceTotalsSchema>

export const InvoiceStatusSchema = v.pipe(
  v.picklist([
    'gathering',
    'draft',
    'issuing',
    'issued',
    'payment_processing',
    'overdue',
    'paid',
    'uncollectible',
    'voided',
  ]),
  v.description('InvoiceStatus describes the status of an invoice.'),
)

export type InvoiceStatus = v.InferOutput<typeof InvoiceStatusSchema>

export const InvoiceAvailableActionDetailsSchema = v.pipe(
  v.object({
    resultingState: v.pipe(
      v.string(),
      v.description(
        'The state the invoice will reach if the action is activated and\nall intermediate steps are successful.\n\nFor example advancing a draft_created invoice will result in a draft_manual_approval_needed invoice.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\nnon-gathering invoices.',
  ),
)

export type InvoiceAvailableActionDetails = v.InferOutput<
  typeof InvoiceAvailableActionDetailsSchema
>

export const InvoiceAvailableActionInvoiceDetailsSchema = v.pipe(
  v.object({}),
  v.description(
    'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\ngathering invoices.',
  ),
)

export type InvoiceAvailableActionInvoiceDetails = v.InferOutput<
  typeof InvoiceAvailableActionInvoiceDetailsSchema
>

export const InvoiceAvailableActionsSchema = v.pipe(
  v.partial(
    v.object({
      advance: v.pipe(
        InvoiceAvailableActionDetailsSchema,
        v.description('Advance the invoice to the next status.'),
        v.metadata({ readOnly: true }),
      ),
      approve: v.pipe(
        InvoiceAvailableActionDetailsSchema,
        v.description('Approve an invoice that requires manual approval.'),
        v.metadata({ readOnly: true }),
      ),
      delete: v.pipe(
        InvoiceAvailableActionDetailsSchema,
        v.description('Delete the invoice (only non-issued invoices can be deleted).'),
        v.metadata({ readOnly: true }),
      ),
      retry: v.pipe(
        InvoiceAvailableActionDetailsSchema,
        v.description('Retry an invoice issuing step that failed.'),
        v.metadata({ readOnly: true }),
      ),
      snapshotQuantities: v.pipe(
        InvoiceAvailableActionDetailsSchema,
        v.description('Snapshot quantities for usage based line items.'),
        v.metadata({ readOnly: true }),
      ),
      void: v.pipe(
        InvoiceAvailableActionDetailsSchema,
        v.description('Void an already issued invoice.'),
        v.metadata({ readOnly: true }),
      ),
      invoice: v.pipe(
        InvoiceAvailableActionInvoiceDetailsSchema,
        v.description('Invoice a gathering invoice'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'InvoiceAvailableActions represents the actions that can be performed on the invoice.',
  ),
)

export type InvoiceAvailableActions = v.InferOutput<typeof InvoiceAvailableActionsSchema>

export const InvoiceStatusDetailsSchema = v.pipe(
  v.object({
    immutable: v.pipe(
      v.boolean(),
      v.description('Is the invoice editable?'),
      v.metadata({ readOnly: true }),
    ),
    failed: v.pipe(
      v.boolean(),
      v.description('Is the invoice in a failed state?'),
      v.metadata({ readOnly: true }),
    ),
    extendedStatus: v.pipe(
      v.string(),
      v.description('Extended status information for the invoice.'),
      v.metadata({ readOnly: true }),
    ),
    availableActions: v.pipe(
      InvoiceAvailableActionsSchema,
      v.description('The actions that can be performed on the invoice.'),
    ),
  }),
  v.description(
    'InvoiceStatusDetails represents the details of the invoice status.\n\nAPI users are encouraged to rely on the immutable/failed/avaliableActions fields to determine\nthe next steps of the invoice instead of the extendedStatus field.',
  ),
)

export type InvoiceStatusDetails = v.InferOutput<typeof InvoiceStatusDetailsSchema>

export const InvoiceWorkflowSettingsSchema = v.pipe(
  v.object({
    apps: v.optional(
      v.pipe(
        BillingProfileAppsOrReferenceSchema,
        v.description("The apps that will be used to orchestrate the invoice's workflow."),
        v.metadata({ readOnly: true }),
      ),
    ),
    sourceBillingProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description(
        'sourceBillingProfileID is the billing profile on which the workflow was based on.\n\nThe profile is snapshotted on invoice creation, after which it can be altered independently\nof the profile itself.',
      ),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    workflow: v.pipe(
      BillingWorkflowSchema,
      v.description('The workflow details used by this invoice.'),
    ),
  }),
  v.description(
    "InvoiceWorkflowSettings represents the workflow settings used by the invoice.\n\nThis is a clone of the billing profile's workflow settings at the time of invoice creation\nwith customer overrides considered.",
  ),
)

export type InvoiceWorkflowSettings = v.InferOutput<typeof InvoiceWorkflowSettingsSchema>

export const InvoiceLineManagedBySchema = v.pipe(
  v.picklist(['subscription', 'system', 'manual']),
  v.description('InvoiceLineManagedBy specifies who manages the line.'),
)

export type InvoiceLineManagedBy = v.InferOutput<typeof InvoiceLineManagedBySchema>

export const InvoiceLineStatusSchema = v.pipe(
  v.picklist(['valid', 'detailed', 'split']),
  v.description('Line status specifies the status of the line.'),
)

export type InvoiceLineStatus = v.InferOutput<typeof InvoiceLineStatusSchema>

export const InvoiceLineAppExternalIdsSchema = v.pipe(
  v.partial(
    v.object({
      invoicing: v.pipe(
        v.string(),
        v.description('The external ID of the invoice in the invoicing app if available.'),
        v.metadata({ readOnly: true }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('The external ID of the invoice in the tax app if available.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'InvoiceLineAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
  ),
)

export type InvoiceLineAppExternalIds = v.InferOutput<typeof InvoiceLineAppExternalIdsSchema>

export const InvoiceLineAmountDiscountSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ID of the charge or discount.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    reason: v.pipe(
      BillingDiscountReasonSchema,
      v.description('Reason code.'),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Text description as to why the discount was applied.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    externalIds: v.optional(
      v.pipe(
        InvoiceLineAppExternalIdsSchema,
        v.description('External IDs of the invoice in other apps such as Stripe.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    amount: v.pipe(
      NumericSchema,
      v.description('Fixed discount amount to apply (calculated if percent present).'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'InvoiceLineAmountDiscount represents an amount deducted from the line, and will be applied before taxes.',
  ),
)

export type InvoiceLineAmountDiscount = v.InferOutput<typeof InvoiceLineAmountDiscountSchema>

export const InvoiceLineUsageDiscountSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ID of the charge or discount.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    reason: v.pipe(
      BillingDiscountReasonSchema,
      v.description('Reason code.'),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Text description as to why the discount was applied.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    externalIds: v.optional(
      v.pipe(
        InvoiceLineAppExternalIdsSchema,
        v.description('External IDs of the invoice in other apps such as Stripe.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    quantity: v.pipe(
      NumericSchema,
      v.description('The usage to apply.'),
      v.metadata({ readOnly: true }),
    ),
    preLinePeriodQuantity: v.optional(
      v.pipe(
        NumericSchema,
        v.description(
          'The usage discount already applied to the previous split lines.\n\nOnly set if progressive billing is enabled and the line is a split line.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'InvoiceLineUsageDiscount represents an usage-based discount applied to the line.\n\nThe deduction is done before the pricing algorithm is applied.',
  ),
)

export type InvoiceLineUsageDiscount = v.InferOutput<typeof InvoiceLineUsageDiscountSchema>

export const InvoiceLineDiscountsSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.array(InvoiceLineAmountDiscountSchema),
        v.description(
          'Amount based discounts applied to the line.\n\nAmount based discounts are deduced from the total price of the line.',
        ),
      ),
      usage: v.pipe(
        v.array(InvoiceLineUsageDiscountSchema),
        v.description(
          'Usage based discounts applied to the line.\n\nUsage based discounts are deduced from the usage of the line before price calculations are applied.',
        ),
      ),
    }),
  ),
  v.description(
    'InvoiceLineDiscounts represents the discounts applied to the invoice line by type.',
  ),
)

export type InvoiceLineDiscounts = v.InferOutput<typeof InvoiceLineDiscountsSchema>

export const InvoiceLineCreditAllocationSchema = v.pipe(
  v.object({
    amount: v.pipe(
      NumericSchema,
      v.description('Amount allocated from credits.'),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Text description as to why the credit was allocated.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'InvoiceLineCreditAllocation represents a credit amount allocated to the line before taxes are applied.',
  ),
)

export type InvoiceLineCreditAllocation = v.InferOutput<typeof InvoiceLineCreditAllocationSchema>

export const InvoiceReferenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The ID of the invoice.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    number: v.optional(
      v.pipe(
        InvoiceNumberSchema,
        v.description('The number of the invoice.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Reference to an invoice.'),
)

export type InvoiceReference = v.InferOutput<typeof InvoiceReferenceSchema>

export const InvoiceLineTaxBehaviorSchema = v.pipe(
  v.picklist(['inclusive', 'exclusive']),
  v.description(
    'InvoiceLineTaxBehavior details how the tax item is applied to the base amount.\n\nInclusive means the tax is included in the base amount.\nExclusive means the tax is added to the base amount.',
  ),
)

export type InvoiceLineTaxBehavior = v.InferOutput<typeof InvoiceLineTaxBehaviorSchema>

export const InvoiceLineTaxItemSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        TaxConfigSchema,
        v.description('Tax provider configuration.'),
        v.metadata({ readOnly: true }),
      ),
      percent: v.pipe(
        PercentageSchema,
        v.description(
          'Percent defines the percentage set manually or determined from\nthe rate key (calculated if rate present). A nil percent implies that\nthis tax combo is **exempt** from tax.")',
        ),
        v.metadata({ readOnly: true }),
      ),
      surcharge: v.pipe(
        NumericSchema,
        v.description(
          'Some countries require an additional surcharge (calculated if rate present).',
        ),
        v.metadata({ readOnly: true }),
      ),
      behavior: v.pipe(
        InvoiceLineTaxBehaviorSchema,
        v.description('Is the tax item inclusive or exclusive of the base amount.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('TaxConfig stores the configuration for a tax line relative to an invoice line.'),
)

export type InvoiceLineTaxItem = v.InferOutput<typeof InvoiceLineTaxItemSchema>

export const InvoiceLineSubscriptionReferenceSchema = v.pipe(
  v.object({
    subscription: v.pipe(
      IDResourceSchema,
      v.description('The subscription.'),
      v.metadata({ readOnly: true }),
    ),
    phase: v.pipe(
      IDResourceSchema,
      v.description('The phase of the subscription.'),
      v.metadata({ readOnly: true }),
    ),
    item: v.pipe(
      IDResourceSchema,
      v.description('The item this line is related to.'),
      v.metadata({ readOnly: true }),
    ),
    billingPeriod: v.pipe(
      PeriodSchema,
      v.description(
        "The billing period of the subscription. In case the subscription item's billing period is different\nfrom the subscription's billing period, this field will contain the billing period of the subscription itself.\n\nFor example, in case of:\n- A monthly billed subscription anchored to 2025-01-01\n- A subscription item billed daily\n\nAn example line would have the period of 2025-01-02 to 2025-01-03 as the item is billed daily, but the subscription's billing period\nwill be 2025-01-01 to 2025-01-31.",
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'InvoiceLineSubscriptionReference contains the references to the subscription that this line is related to.',
  ),
)

export type InvoiceLineSubscriptionReference = v.InferOutput<
  typeof InvoiceLineSubscriptionReferenceSchema
>

export const InvoiceDetailedLineRateCardSchema = v.pipe(
  v.object({
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description(
          'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
        ),
      ),
    ),
    price: v.pipe(
      v.nullable(FlatPriceWithPaymentTermSchema),
      v.description('The price of the rate card.\nWhen null, the feature or service is free.'),
      v.metadata({ examples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }] }),
    ),
    quantity: v.optional(
      v.pipe(NumericSchema, v.description('Quantity of the item being sold.\n\nDefault: 1')),
    ),
    discounts: v.optional(
      v.pipe(BillingDiscountsSchema, v.description('The discounts that are applied to the line.')),
    ),
  }),
  v.description(
    'InvoiceDetailedLineRateCard represents the rate card (intent) for a flat fee line.',
  ),
)

export type InvoiceDetailedLineRateCard = v.InferOutput<typeof InvoiceDetailedLineRateCardSchema>

export const InvoiceDetailedLineCostCategorySchema = v.pipe(
  v.picklist(['regular', 'commitment']),
  v.description(
    'InvoiceDetailedLineCostCategory determines if the flat fee is a regular fee due to use due to a\ncommitment.',
  ),
)

export type InvoiceDetailedLineCostCategory = v.InferOutput<
  typeof InvoiceDetailedLineCostCategorySchema
>

export const InvoiceDetailedLineSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ID of the line.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    managedBy: v.pipe(
      InvoiceLineManagedBySchema,
      v.description(
        'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      InvoiceLineStatusSchema,
      v.description(
        'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    discounts: v.optional(
      v.pipe(
        InvoiceLineDiscountsSchema,
        v.description(
          "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    creditAllocations: v.optional(
      v.pipe(
        v.array(InvoiceLineCreditAllocationSchema),
        v.description(
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    invoice: v.optional(
      v.pipe(InvoiceReferenceSchema, v.description('The invoice this item belongs to.')),
    ),
    currency: v.pipe(CurrencyCodeSchema, v.description('The currency of this line.')),
    taxes: v.optional(
      v.pipe(
        v.array(InvoiceLineTaxItemSchema),
        v.description('Taxes applied to the invoice totals.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description('Tax config specify the tax configuration for this line.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    totals: v.pipe(
      InvoiceTotalsSchema,
      v.description('Totals for this line.'),
      v.metadata({ readOnly: true }),
    ),
    period: v.pipe(
      PeriodSchema,
      v.description(
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
      ),
    ),
    externalIds: v.optional(
      v.pipe(
        InvoiceLineAppExternalIdsSchema,
        v.description('External IDs of the invoice in other apps such as Stripe.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    subscription: v.optional(
      v.pipe(
        InvoiceLineSubscriptionReferenceSchema,
        v.description(
          'Subscription are the references to the subscritpions that this line is related to.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    invoiceAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time this line item should be invoiced.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], deprecated: true }),
    ),
    type: v.pipe(
      v.literal('flat_fee'),
      v.description('Type of the line.'),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
    perUnitAmount: v.optional(
      v.pipe(
        NumericSchema,
        v.description('Price of the item being sold.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    paymentTerm: v.pipe(
      v.optional(PricePaymentTermSchema, 'in_advance'),
      v.description('Payment term of the line.'),
      v.metadata({ deprecated: true }),
    ),
    quantity: v.optional(
      v.pipe(
        NumericSchema,
        v.description('Quantity of the item being sold.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    rateCard: v.optional(
      v.pipe(
        InvoiceDetailedLineRateCardSchema,
        v.description('The rate card that is used for this line.'),
      ),
    ),
    category: v.pipe(
      v.optional(InvoiceDetailedLineCostCategorySchema, 'regular'),
      v.description('Category of the flat fee.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'InvoiceDetailedLine represents a line item that is sold to the customer as a manually added fee.',
  ),
)

export type InvoiceDetailedLine = v.InferOutput<typeof InvoiceDetailedLineSchema>

export const InvoiceUsageBasedRateCardSchema = v.pipe(
  v.object({
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The feature the customer is entitled to use.'),
      ),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description(
          'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
        ),
      ),
    ),
    price: v.pipe(
      v.nullable(RateCardUsageBasedPriceSchema),
      v.description('The price of the rate card.\nWhen null, the feature or service is free.'),
    ),
    discounts: v.optional(
      v.pipe(
        BillingDiscountsSchema,
        v.description('The discounts that are applied to the line.'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description(
    'InvoiceUsageBasedRateCard represents the rate card (intent) for an usage-based line.',
  ),
)

export type InvoiceUsageBasedRateCard = v.InferOutput<typeof InvoiceUsageBasedRateCardSchema>

export const InvoiceLineSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ID of the line.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    managedBy: v.pipe(
      InvoiceLineManagedBySchema,
      v.description(
        'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      InvoiceLineStatusSchema,
      v.description(
        'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    discounts: v.optional(
      v.pipe(
        InvoiceLineDiscountsSchema,
        v.description(
          "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    creditAllocations: v.optional(
      v.pipe(
        v.array(InvoiceLineCreditAllocationSchema),
        v.description(
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    invoice: v.optional(
      v.pipe(InvoiceReferenceSchema, v.description('The invoice this item belongs to.')),
    ),
    currency: v.pipe(CurrencyCodeSchema, v.description('The currency of this line.')),
    taxes: v.optional(
      v.pipe(
        v.array(InvoiceLineTaxItemSchema),
        v.description('Taxes applied to the invoice totals.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description('Tax config specify the tax configuration for this line.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    totals: v.pipe(
      InvoiceTotalsSchema,
      v.description('Totals for this line.'),
      v.metadata({ readOnly: true }),
    ),
    period: v.pipe(
      PeriodSchema,
      v.description(
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
      ),
    ),
    invoiceAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time this line item should be invoiced.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    externalIds: v.optional(
      v.pipe(
        InvoiceLineAppExternalIdsSchema,
        v.description('External IDs of the invoice in other apps such as Stripe.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    subscription: v.optional(
      v.pipe(
        InvoiceLineSubscriptionReferenceSchema,
        v.description(
          'Subscription are the references to the subscritpions that this line is related to.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.pipe(
      v.literal('usage_based'),
      v.description('Type of the line.'),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
    price: v.optional(
      v.pipe(
        RateCardUsageBasedPriceSchema,
        v.description('Price of the usage-based item being sold.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The feature that the usage is based on.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    children: v.optional(
      v.pipe(
        v.array(InvoiceDetailedLineSchema),
        v.description('The lines detailing the item or service sold.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    rateCard: v.optional(
      v.pipe(
        InvoiceUsageBasedRateCardSchema,
        v.description(
          'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
        ),
      ),
    ),
    quantity: v.optional(
      v.pipe(
        NumericSchema,
        v.description(
          'The quantity of the item being sold.\n\nAny usage discounts applied previously are deducted from this quantity.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    meteredQuantity: v.optional(
      v.pipe(
        NumericSchema,
        v.description(
          'The quantity of the item that has been metered for the period before any discounts were applied.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    preLinePeriodQuantity: v.optional(
      v.pipe(
        NumericSchema,
        v.description(
          "The quantity of the item used before this line's period.\n\nIt is non-zero in case of progressive billing, when this shows how much of the usage was already billed.\n\nAny usage discounts applied previously are deducted from this quantity.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    meteredPreLinePeriodQuantity: v.optional(
      v.pipe(
        NumericSchema,
        v.description(
          "The metered quantity of the item used in before this line's period without any discounts applied.\n\nIt is non-zero in case of progressive billing, when this shows how much of the usage was already billed.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'InvoiceUsageBasedLine represents a line item that is sold to the customer based on usage.',
  ),
)

export type InvoiceLine = v.InferOutput<typeof InvoiceLineSchema>

export const PaymentTermInstantSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('instant'), v.description('Type of terms to be applied.')),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description('Text detail of the chosen payment terms.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    notes: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the conditions for payment.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('PaymentTermInstant defines the terms for payment on receipt of invoice.'),
)

export type PaymentTermInstant = v.InferOutput<typeof PaymentTermInstantSchema>

export const PaymentDueDateSchema = v.pipe(
  v.object({
    dueAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the payment is due.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    notes: v.optional(
      v.pipe(
        v.string(),
        v.description('Other details to take into account for the due date.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    amount: v.pipe(
      NumericSchema,
      v.description('How much needs to be paid by the date.'),
      v.metadata({ readOnly: true }),
    ),
    percent: v.optional(
      v.pipe(
        PercentageSchema,
        v.description('Percentage of the total that should be paid by the date.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        CurrencyCodeSchema,
        v.description("If different from the parent document's base currency."),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('PaymentDueDate contains an amount that should be paid by the given date.'),
)

export type PaymentDueDate = v.InferOutput<typeof PaymentDueDateSchema>

export const PaymentTermDueDateSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('due_date'), v.description('Type of terms to be applied.')),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description('Text detail of the chosen payment terms.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    notes: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the conditions for payment.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    dueAt: v.pipe(
      v.pipe(v.array(PaymentDueDateSchema), v.minLength(1)),
      v.description('When the payment is due.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('PaymentTermDueDate defines the terms for payment on a specific date.'),
)

export type PaymentTermDueDate = v.InferOutput<typeof PaymentTermDueDateSchema>

export const PaymentTermsSchema = v.pipe(
  v.union([PaymentTermInstantSchema, PaymentTermDueDateSchema]),
  v.description('PaymentTerms defines the terms for payment.'),
)

export type PaymentTerms = v.InferOutput<typeof PaymentTermsSchema>

export const InvoicePaymentTermsSchema = v.pipe(
  v.partial(
    v.object({
      terms: v.pipe(PaymentTermsSchema, v.description('The terms of payment for the invoice.')),
    }),
  ),
  v.description('Payment contains details as to how the invoice should be paid.'),
)

export type InvoicePaymentTerms = v.InferOutput<typeof InvoicePaymentTermsSchema>

export const ValidationIssueSeveritySchema = v.pipe(
  v.picklist(['critical', 'warning']),
  v.description(
    'ValidationIssueSeverity describes the severity of a validation issue.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
  ),
)

export type ValidationIssueSeverity = v.InferOutput<typeof ValidationIssueSeveritySchema>

export const ValidationIssueSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ID of the charge or discount.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    severity: v.pipe(
      ValidationIssueSeveritySchema,
      v.description('The severity of the issue.'),
      v.metadata({ readOnly: true }),
    ),
    field: v.optional(
      v.pipe(
        v.string(),
        v.description('The field that the issue is related to, if available in JSON path format.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('Machine indentifiable code for the issue, if available.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    component: v.pipe(
      v.string(),
      v.description('Component reporting the issue.'),
      v.metadata({ readOnly: true }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable description of the issue.'),
      v.metadata({ readOnly: true }),
    ),
    metadata: v.optional(
      v.pipe(
        MetadataSchema,
        v.description('Additional context for the issue.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'ValidationIssue captures any validation issues related to the invoice.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
  ),
)

export type ValidationIssue = v.InferOutput<typeof ValidationIssueSchema>

export const InvoiceAppExternalIdsSchema = v.pipe(
  v.partial(
    v.object({
      invoicing: v.pipe(
        v.string(),
        v.description('The external ID of the invoice in the invoicing app if available.'),
        v.metadata({ readOnly: true }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('The external ID of the invoice in the tax app if available.'),
        v.metadata({ readOnly: true }),
      ),
      payment: v.pipe(
        v.string(),
        v.description('The external ID of the invoice in the payment app if available.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'InvoiceAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
  ),
)

export type InvoiceAppExternalIds = v.InferOutput<typeof InvoiceAppExternalIdsSchema>

export const InvoiceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    type: v.pipe(
      InvoiceTypeSchema,
      v.description(
        'Type of the invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.\n\nSupported types:\n- standard: A regular commercial invoice document between a supplier and customer.\n- credit_note: Reflects a refund either partial or complete of the preceding document. A credit note effectively *extends* the previous document.',
      ),
      v.metadata({ readOnly: true }),
    ),
    supplier: v.pipe(
      BillingPartySchema,
      v.description('The taxable entity supplying the goods or services.'),
    ),
    customer: v.pipe(
      BillingInvoiceCustomerExtendedDetailsSchema,
      v.description('Legal entity receiving the goods or services.'),
    ),
    number: v.pipe(
      InvoiceNumberSchema,
      v.description(
        "Number specifies the human readable key used to reference this Invoice.\n\nThe invoice number can change in the draft phases, as we are allocating temporary draft\ninvoice numbers, but it's final as soon as the invoice gets finalized (issued state).\n\nPlease note that the number is (depending on the upstream settings) either unique for the\nwhole organization or unique for the customer, or in multi (stripe) account setups unique for the\naccount.",
      ),
      v.metadata({ readOnly: true }),
    ),
    currency: v.pipe(
      CurrencyCodeSchema,
      v.description(
        'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
      ),
    ),
    preceding: v.optional(
      v.pipe(
        v.array(InvoiceDocumentRefSchema),
        v.description(
          'Key information regarding previous invoices and potentially details as to why they were corrected.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    totals: v.pipe(
      InvoiceTotalsSchema,
      v.description('Summary of all the invoice totals, including taxes (calculated).'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      InvoiceStatusSchema,
      v.description(
        'The status of the invoice.\n\nThis field only conatins a simplified status, for more detailed information use the statusDetails field.',
      ),
      v.metadata({ readOnly: true }),
    ),
    statusDetails: v.pipe(
      InvoiceStatusDetailsSchema,
      v.description('The details of the current invoice status.'),
      v.metadata({ readOnly: true }),
    ),
    issuedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time the invoice was issued.\n\nDepending on the status of the invoice this can mean multiple things:\n- draft, gathering: The time the invoice will be issued based on the workflow settings.\n- issued: The time the invoice was issued.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    draftUntil: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time until the invoice is in draft status.\n\nOn draft invoice creation it is calculated from the workflow settings.\n\nIf manual approval is required, the draftUntil time is set.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    quantitySnapshotedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the quantity snapshots on the invoice lines were taken.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    collectionAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the invoice will be/has been collected.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    dueAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Due time of the fulfillment of the invoice (if available).'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    period: v.optional(
      v.pipe(
        PeriodSchema,
        v.description(
          "The period the invoice covers. If the invoice has no line items, it's not set.",
        ),
      ),
    ),
    voidedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time the invoice was voided.\n\nIf the invoice was voided, this field will be set to the time the invoice was voided.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    sentToCustomerAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the invoice was sent to customer.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    workflow: v.pipe(
      InvoiceWorkflowSettingsSchema,
      v.description(
        'The workflow associated with the invoice.\n\nIt is always a snapshot of the workflow settings at the time of invoice creation. The\nfield is optional as it should be explicitly requested with expand options.',
      ),
    ),
    lines: v.optional(
      v.pipe(
        v.array(InvoiceLineSchema),
        v.description('List of invoice lines representing each of the items sold to the customer.'),
      ),
    ),
    payment: v.optional(
      v.pipe(
        InvoicePaymentTermsSchema,
        v.description('Information on when, how, and to whom the invoice should be paid.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    validationIssues: v.optional(
      v.pipe(
        v.array(ValidationIssueSchema),
        v.description('Validation issues reported by the invoice workflow.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    externalIds: v.optional(
      v.pipe(
        InvoiceAppExternalIdsSchema,
        v.description('External IDs of the invoice in other apps such as Stripe.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Invoice represents an invoice in the system.'),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const InvoiceDiscountBaseSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ID of the charge or discount.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    reason: v.pipe(
      BillingDiscountReasonSchema,
      v.description('Reason code.'),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Text description as to why the discount was applied.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    externalIds: v.optional(
      v.pipe(
        InvoiceLineAppExternalIdsSchema,
        v.description('External IDs of the invoice in other apps such as Stripe.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'InvoiceDiscountBase represents a charge or discount that can be applied to a line or the entire invoice.',
  ),
)

export type InvoiceDiscountBase = v.InferOutput<typeof InvoiceDiscountBaseSchema>

export const InvoiceExpandSchema = v.pipe(
  v.picklist(['lines', 'preceding', 'workflow.apps']),
  v.description('InvoiceExpand specifies the parts of the invoice to expand in the list output.'),
)

export type InvoiceExpand = v.InferOutput<typeof InvoiceExpandSchema>

export const InvoiceLineTypesSchema = v.pipe(
  v.picklist(['flat_fee', 'usage_based']),
  v.description(
    'LineTypes represents the different types of lines that can be used in an invoice.',
  ),
  v.metadata({ deprecated: true }),
)

export type InvoiceLineTypes = v.InferOutput<typeof InvoiceLineTypesSchema>

export const InvoiceLineBaseSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ID of the line.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    type: v.pipe(
      InvoiceLineTypesSchema,
      v.description("Type of the line.\n\nA line's type cannot be changed after creation."),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
    managedBy: v.pipe(
      InvoiceLineManagedBySchema,
      v.description(
        'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      InvoiceLineStatusSchema,
      v.description(
        'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    discounts: v.optional(
      v.pipe(
        InvoiceLineDiscountsSchema,
        v.description(
          "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    creditAllocations: v.optional(
      v.pipe(
        v.array(InvoiceLineCreditAllocationSchema),
        v.description(
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    invoice: v.optional(
      v.pipe(InvoiceReferenceSchema, v.description('The invoice this item belongs to.')),
    ),
    currency: v.pipe(CurrencyCodeSchema, v.description('The currency of this line.')),
    taxes: v.optional(
      v.pipe(
        v.array(InvoiceLineTaxItemSchema),
        v.description('Taxes applied to the invoice totals.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description('Tax config specify the tax configuration for this line.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    totals: v.pipe(
      InvoiceTotalsSchema,
      v.description('Totals for this line.'),
      v.metadata({ readOnly: true }),
    ),
    period: v.pipe(
      PeriodSchema,
      v.description(
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
      ),
    ),
    invoiceAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time this line item should be invoiced.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    externalIds: v.optional(
      v.pipe(
        InvoiceLineAppExternalIdsSchema,
        v.description('External IDs of the invoice in other apps such as Stripe.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    subscription: v.optional(
      v.pipe(
        InvoiceLineSubscriptionReferenceSchema,
        v.description(
          'Subscription are the references to the subscritpions that this line is related to.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description(
    'InvoiceLine represents a single item or service sold to the customer.\n\nThis is a base class for all line types, and should not be used directly.',
  ),
)

export type InvoiceLineBase = v.InferOutput<typeof InvoiceLineBaseSchema>

export const InvoiceLineReplaceUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description('Tax config specify the tax configuration for this line.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    period: v.pipe(
      PeriodSchema,
      v.description(
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
      ),
    ),
    invoiceAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time this line item should be invoiced.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    price: v.optional(
      v.pipe(
        RateCardUsageBasedPriceSchema,
        v.description('Price of the usage-based item being sold.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The feature that the usage is based on.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    rateCard: v.optional(
      v.pipe(
        InvoiceUsageBasedRateCardSchema,
        v.description(
          'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description('The ID of the line.'),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
  }),
  v.description(
    'InvoiceLineReplaceUpdate represents the update model for an UBP invoice line.\n\nThis type makes ID optional to allow for creating new lines as part of the update.',
  ),
)

export type InvoiceLineReplaceUpdate = v.InferOutput<typeof InvoiceLineReplaceUpdateSchema>

export const InvoiceOrderBySchema = v.pipe(
  v.picklist(['customer.name', 'issuedAt', 'status', 'createdAt', 'updatedAt', 'periodStart']),
  v.description('InvoiceOrderBy specifies the ordering options for invoice listing.'),
)

export type InvoiceOrderBy = v.InferOutput<typeof InvoiceOrderBySchema>

export const InvoicePaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(InvoiceSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type InvoicePaginatedResponse = v.InferOutput<typeof InvoicePaginatedResponseSchema>

export const InvoicePendingLineCreateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description('Tax config specify the tax configuration for this line.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    period: v.pipe(
      PeriodSchema,
      v.description(
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
      ),
    ),
    invoiceAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time this line item should be invoiced.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    price: v.optional(
      v.pipe(
        RateCardUsageBasedPriceSchema,
        v.description('Price of the usage-based item being sold.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The feature that the usage is based on.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    rateCard: v.optional(
      v.pipe(
        InvoiceUsageBasedRateCardSchema,
        v.description(
          'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
        ),
      ),
    ),
  }),
  v.description(
    'InvoicePendingLineCreate represents the create model for an invoice line that is sold to the customer based on usage.',
  ),
)

export type InvoicePendingLineCreate = v.InferOutput<typeof InvoicePendingLineCreateSchema>

export const InvoicePendingLineCreateInputSchema = v.pipe(
  v.object({
    currency: v.pipe(CurrencyCodeSchema, v.description('The currency of the lines to be created.')),
    lines: v.pipe(
      v.pipe(v.array(InvoicePendingLineCreateSchema), v.minLength(1)),
      v.description('The lines to be created.'),
    ),
  }),
  v.description('InvoicePendingLineCreate represents the create model for a pending invoice line.'),
)

export type InvoicePendingLineCreateInput = v.InferOutput<
  typeof InvoicePendingLineCreateInputSchema
>

export const InvoicePendingLineCreateResponseSchema = v.pipe(
  v.object({
    lines: v.pipe(
      v.array(InvoiceLineSchema),
      v.description('The lines that were created.'),
      v.metadata({ readOnly: true }),
    ),
    invoice: v.pipe(
      InvoiceSchema,
      v.description('The invoice containing the created lines.'),
      v.metadata({ readOnly: true }),
    ),
    isInvoiceNew: v.pipe(
      v.boolean(),
      v.description('Whether the invoice was newly created.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'InvoicePendingLineCreateResponse represents the response from the create pending line endpoint.',
  ),
)

export type InvoicePendingLineCreateResponse = v.InferOutput<
  typeof InvoicePendingLineCreateResponseSchema
>

export const InvoicePendingLinesActionFiltersInputSchema = v.pipe(
  v.partial(
    v.object({
      lineIds: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
        v.description(
          'The pending line items to include in the invoice, if not provided:\n- all line items that have invoice_at < asOf will be included\n- [progressive billing only] all usage based line items will be included up to asOf, new\nusage-based line items will be staged for the rest of the billing cycle\n\nAll lineIDs present in the list, must exists and must be invoicable as of asOf, or the action will fail.',
        ),
      ),
    }),
  ),
  v.description(
    'InvoicePendingLinesActionFiltersInput specifies which lines to include in the invoice.',
  ),
)

export type InvoicePendingLinesActionFiltersInput = v.InferOutput<
  typeof InvoicePendingLinesActionFiltersInputSchema
>

export const InvoicePendingLinesActionInputSchema = v.pipe(
  v.object({
    filters: v.optional(
      v.pipe(
        InvoicePendingLinesActionFiltersInputSchema,
        v.description('Filters to apply when creating the invoice.'),
      ),
    ),
    asOf: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time as of which the invoice is created.\n\nIf not provided, the current time is used.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The customer ID for which to create the invoice.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    progressiveBillingOverride: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Override the progressive billing setting of the customer.\n\nCan be used to disable/enable progressive billing in case the business logic\nrequires it, if not provided the billing profile's progressive billing setting will be used.",
        ),
      ),
    ),
  }),
  v.description(
    'BillingInvoiceActionInput is the input for creating an invoice.\n\nInvoice creation is always based on already pending line items created by the billingCreateLineByCustomer\noperation. Empty invoices are not allowed.',
  ),
)

export type InvoicePendingLinesActionInput = v.InferOutput<
  typeof InvoicePendingLinesActionInputSchema
>

export const InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema = v.pipe(
  v.object({
    autoAdvance: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to automatically issue the invoice after the draftPeriod has passed.'),
    ),
    draftPeriod: v.pipe(
      v.optional(v.string(), 'P0D'),
      v.description('The period for the invoice to be kept in draft status for manual reviews.'),
      v.metadata({ examples: ['P1D'] }),
    ),
    dueAfter: v.pipe(
      v.optional(v.string(), 'P30D'),
      v.description(
        "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
      ),
      v.metadata({ examples: ['P30D'] }),
    ),
    subscriptionEndProrationMode: v.pipe(
      v.optional(BillingWorkflowInvoicingSubscriptionEndProrationModeSchema, 'bill_actual_period'),
      v.description('Controls how subscription-ending shortened service periods are billed.'),
    ),
    defaultTaxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description(
          "Default tax configuration to apply to the invoices.\n\nSetting a tax code (`stripe.code` / `taxCodeId`) on a profile's default tax config is\ndeprecated and can no longer be added or changed: the organization default tax code is\nused instead. Existing tax-code values may still be removed, and `behavior` remains\nfully supported.",
        ),
      ),
    ),
  }),
  v.description(
    'InvoiceWorkflowInvoicingSettingsReplaceUpdate represents the update model for the invoicing settings of an invoice workflow.',
  ),
)

export type InvoiceWorkflowInvoicingSettingsReplaceUpdate = v.InferOutput<
  typeof InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema
>

export const InvoiceWorkflowSettingsReplaceUpdateSchema = v.pipe(
  v.object({
    invoicing: v.pipe(
      InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema,
      v.description('The invoicing settings for this workflow'),
    ),
    payment: v.pipe(
      BillingWorkflowPaymentSettingsSchema,
      v.description('The payment settings for this workflow'),
    ),
  }),
  v.description(
    "Mutable workflow settings for an invoice.\n\nOther fields on the invoice's workflow are not mutable, they serve as a history of the invoice's workflow\nat creation time.",
  ),
)

export type InvoiceWorkflowSettingsReplaceUpdate = v.InferOutput<
  typeof InvoiceWorkflowSettingsReplaceUpdateSchema
>

export const InvoiceWorkflowReplaceUpdateSchema = v.pipe(
  v.object({
    workflow: v.pipe(
      InvoiceWorkflowSettingsReplaceUpdateSchema,
      v.description('The workflow used for this invoice.'),
    ),
  }),
  v.description(
    'InvoiceWorkflowReplaceUpdate represents the update model for an invoice workflow.\n\nFields that are immutable a re removed from the model. This is based on InvoiceWorkflowSettings.',
  ),
)

export type InvoiceWorkflowReplaceUpdate = v.InferOutput<typeof InvoiceWorkflowReplaceUpdateSchema>

export const InvoiceReplaceUpdateSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    supplier: v.pipe(
      BillingPartyReplaceUpdateSchema,
      v.description('The supplier of the lines included in the invoice.'),
    ),
    customer: v.pipe(
      BillingPartyReplaceUpdateSchema,
      v.description('The customer the invoice is sent to.'),
    ),
    lines: v.pipe(
      v.array(InvoiceLineReplaceUpdateSchema),
      v.description('The lines included in the invoice.'),
    ),
    workflow: v.pipe(
      InvoiceWorkflowReplaceUpdateSchema,
      v.description('The workflow settings for the invoice.'),
    ),
  }),
  v.description('InvoiceReplaceUpdate represents the update model for an invoice.'),
)

export type InvoiceReplaceUpdate = v.InferOutput<typeof InvoiceReplaceUpdateSchema>

export const InvoiceSimulationLineSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description('Tax config specify the tax configuration for this line.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    period: v.pipe(
      PeriodSchema,
      v.description(
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
      ),
    ),
    invoiceAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time this line item should be invoiced.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    price: v.optional(
      v.pipe(
        RateCardUsageBasedPriceSchema,
        v.description('Price of the usage-based item being sold.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The feature that the usage is based on.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    rateCard: v.optional(
      v.pipe(
        InvoiceUsageBasedRateCardSchema,
        v.description(
          'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
        ),
      ),
    ),
    quantity: v.pipe(NumericSchema, v.description('The quantity of the item being sold.')),
    preLinePeriodQuantity: v.optional(
      v.pipe(
        NumericSchema,
        v.description(
          "The quantity of the item used before this line's period, if the line is billed progressively.",
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'ID of the line. If not specified it will be auto-generated.\n\nWhen discounts are specified, this must be provided, so that the discount can reference it.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
  }),
  v.description(
    'InvoiceSimulationLine represents a usage-based line item that can be input to the simulation endpoint.',
  ),
)

export type InvoiceSimulationLine = v.InferOutput<typeof InvoiceSimulationLineSchema>

export const InvoiceSimulationInputSchema = v.pipe(
  v.object({
    number: v.optional(v.pipe(InvoiceNumberSchema, v.description('The number of the invoice.'))),
    currency: v.pipe(
      CurrencyCodeSchema,
      v.description(
        'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
      ),
    ),
    lines: v.pipe(
      v.array(InvoiceSimulationLineSchema),
      v.description('Lines to be included in the generated invoice.'),
    ),
  }),
  v.description('InvoiceSimulationInput is the input for simulating an invoice.'),
)

export type InvoiceSimulationInput = v.InferOutput<typeof InvoiceSimulationInputSchema>

export const ListAppsRequestSchema = v.pipe(
  v.object({
    page: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      v.description('Page index.\n\nDefault is 1.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
      v.description('The maximum number of items per page.\n\nDefault is 100.'),
      v.metadata({ examples: [100] }),
    ),
  }),
  v.description('Query params for listing installed apps'),
)

export type ListAppsRequest = v.InferOutput<typeof ListAppsRequestSchema>

export const ListEntitlementsResultSchema = v.pipe(
  v.union([v.array(EntitlementSchema), EntitlementPaginatedResponseSchema]),
  v.description('List entitlements result'),
)

export type ListEntitlementsResult = v.InferOutput<typeof ListEntitlementsResultSchema>

export const ListFeaturesResultSchema = v.pipe(
  v.union([v.array(FeatureSchema), FeaturePaginatedResponseSchema]),
  v.description('List features result'),
)

export type ListFeaturesResult = v.InferOutput<typeof ListFeaturesResultSchema>

export const MarketplaceInstallRequestPayloadSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
        ),
      ),
    ),
    createBillingProfile: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
      ),
    ),
  }),
  v.description('Marketplace install request payload.'),
)

export type MarketplaceInstallRequestPayload = v.InferOutput<
  typeof MarketplaceInstallRequestPayloadSchema
>

export const MarketplaceInstallResponseSchema = v.pipe(
  v.object({
    app: AppSchema,
    defaultForCapabilityTypes: v.pipe(
      v.array(AppCapabilityTypeSchema),
      v.description('Default for capabilities'),
    ),
  }),
  v.description('Marketplace install response.'),
)

export type MarketplaceInstallResponse = v.InferOutput<typeof MarketplaceInstallResponseSchema>

export const MarketplaceListingPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(
      v.array(MarketplaceListingSchema),
      v.description('The items in the current page.'),
    ),
  }),
  v.description('Paginated response'),
)

export type MarketplaceListingPaginatedResponse = v.InferOutput<
  typeof MarketplaceListingPaginatedResponseSchema
>

export const MeterAggregationSchema = v.pipe(
  v.picklist(['SUM', 'COUNT', 'UNIQUE_COUNT', 'AVG', 'MIN', 'MAX', 'LATEST']),
  v.description('The aggregation type to use for the meter.'),
)

export type MeterAggregation = v.InferOutput<typeof MeterAggregationSchema>

export const MeterSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
        ),
      ),
    ),
    slug: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description(
        'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
      ),
      v.metadata({ examples: ['tokens_total'] }),
    ),
    aggregation: v.pipe(
      MeterAggregationSchema,
      v.description('The aggregation type to use for the meter.'),
      v.metadata({ examples: ['SUM'] }),
    ),
    eventType: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The event type to aggregate.'),
      v.metadata({ examples: ['prompt'] }),
    ),
    eventFrom: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    valueProperty: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
        ),
        v.metadata({ examples: ['$.tokens'] }),
      ),
    ),
    groupBy: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        ),
        v.metadata({ examples: [{ type: '$.type' }] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        v.nullable(AnnotationsSchema),
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('A meter is a configuration that defines how to match and aggregate events.'),
  v.metadata({
    examples: [
      {
        id: '01G65Z755AFWAKHE12NY0CQ9FH',
        slug: 'tokens_total',
        name: 'Tokens Total',
        description: 'AI Token Usage',
        aggregation: 'SUM',
        eventType: 'prompt',
        valueProperty: '$.tokens',
        groupBy: { model: '$.model', type: '$.type' },
        createdAt: '2024-01-01T01:01:01.001Z',
        updatedAt: '2024-01-01T01:01:01.001Z',
      },
    ],
  }),
)

export type Meter = v.InferOutput<typeof MeterSchema>

export const MeterCreateSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
        ),
      ),
    ),
    slug: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description(
        'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
      ),
      v.metadata({ examples: ['tokens_total'] }),
    ),
    aggregation: v.pipe(
      MeterAggregationSchema,
      v.description('The aggregation type to use for the meter.'),
      v.metadata({ examples: ['SUM'] }),
    ),
    eventType: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The event type to aggregate.'),
      v.metadata({ examples: ['prompt'] }),
    ),
    eventFrom: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    valueProperty: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
        ),
        v.metadata({ examples: ['$.tokens'] }),
      ),
    ),
    groupBy: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        ),
        v.metadata({ examples: [{ type: '$.type' }] }),
      ),
    ),
  }),
  v.description('A meter create model.'),
  v.metadata({
    examples: [
      {
        slug: 'tokens_total',
        name: 'Tokens Total',
        description: 'AI Token Usage',
        aggregation: 'SUM',
        eventType: 'prompt',
        valueProperty: '$.tokens',
        groupBy: { model: '$.model', type: '$.type' },
      },
    ],
  }),
)

export type MeterCreate = v.InferOutput<typeof MeterCreateSchema>

export const MeterOrderBySchema = v.pipe(
  v.picklist(['key', 'name', 'aggregation', 'createdAt', 'updatedAt']),
  v.description('Order by options for meters.'),
)

export type MeterOrderBy = v.InferOutput<typeof MeterOrderBySchema>

export const WindowSizeSchema = v.pipe(
  v.picklist(['MINUTE', 'HOUR', 'DAY', 'MONTH']),
  v.description('Aggregation window size.'),
)

export type WindowSize = v.InferOutput<typeof WindowSizeSchema>

export const MeterQueryRequestSchema = v.pipe(
  v.object({
    clientId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description('Client ID\nUseful to track progress of a query.'),
        v.metadata({ examples: ['f74e58ed-94ce-4041-ae06-cf45420451a3'] }),
      ),
    ),
    from: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date-time in RFC 3339 format.\n\nInclusive.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End date-time in RFC 3339 format.\n\nInclusive.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    windowSize: v.optional(
      v.pipe(
        WindowSizeSchema,
        v.description(
          'If not specified, a single usage aggregate will be returned for the entirety of the specified period for each subject and group.',
        ),
        v.metadata({ examples: ['DAY'] }),
      ),
    ),
    windowTimeZone: v.pipe(
      v.optional(v.string(), 'UTC'),
      v.description(
        'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
      ),
      v.metadata({ examples: ['UTC'] }),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(100)),
        v.description('Filtering by multiple subjects.'),
        v.metadata({ examples: [['subject-1', 'subject-2']] }),
      ),
    ),
    filterCustomerId: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(100)),
        v.description('Filtering by multiple customers.'),
        v.metadata({ examples: [['id-1', 'id-2']] }),
      ),
    ),
    filterGroupBy: v.optional(
      v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('Simple filter for group bys with exact match.'),
        v.metadata({ examples: [{ model: ['gpt-4-turbo', 'gpt-4o'], type: ['prompt'] }] }),
      ),
    ),
    advancedMeterGroupByFilters: v.optional(
      v.pipe(
        v.record(v.string(), FilterStringSchema),
        v.description(
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        ),
        v.metadata({ examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }] }),
      ),
    ),
    groupBy: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(100)),
        v.description(
          'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
        ),
        v.metadata({ examples: [['model', 'type']] }),
      ),
    ),
  }),
  v.description('A meter query request.'),
)

export type MeterQueryRequest = v.InferOutput<typeof MeterQueryRequestSchema>

export const MeterQueryRowSchema = v.pipe(
  v.object({
    value: v.pipe(v.number(), v.description('The aggregated value.')),
    windowStart: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start of the window the value is aggregated over.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    windowEnd: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end of the window the value is aggregated over.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    subject: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The subject the value is aggregated over.\nIf not specified, the value is aggregated over all subjects.',
      ),
    ),
    customerId: v.optional(
      v.pipe(v.string(), v.description('The customer ID the value is aggregated over.')),
    ),
    groupBy: v.pipe(
      v.record(v.string(), v.nullable(v.string())),
      v.description('The group by values the value is aggregated over.'),
    ),
  }),
  v.description('A row in the result of a meter query.'),
  v.metadata({
    examples: [
      {
        value: 12,
        windowStart: '2023-01-01T00:00:00Z',
        windowEnd: '2023-01-02T00:00:00Z',
        subject: 'customer-1',
        groupBy: { model: 'gpt-4-turbo', type: 'prompt' },
      },
    ],
  }),
)

export type MeterQueryRow = v.InferOutput<typeof MeterQueryRowSchema>

export const MeterQueryResultSchema = v.pipe(
  v.object({
    from: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The start of the period the usage is queried from.\nIf not specified, the usage is queried from the beginning of time.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The end of the period the usage is queried to.\nIf not specified, the usage is queried up to the current time.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    windowSize: v.optional(
      v.pipe(
        WindowSizeSchema,
        v.description(
          'The window size that the usage is aggregated.\nIf not specified, the usage is aggregated over the entire period.',
        ),
      ),
    ),
    data: v.pipe(
      v.array(MeterQueryRowSchema),
      v.description('The usage data.\nIf no data is available, an empty array is returned.'),
    ),
  }),
  v.description('The result of a meter query.'),
  v.metadata({
    examples: [
      {
        from: '2023-01-01T00:00:00Z',
        to: '2023-01-02T00:00:00Z',
        windowSize: 'DAY',
        data: [
          {
            value: 12,
            windowStart: '2023-01-01T00:00:00Z',
            windowEnd: '2023-01-02T00:00:00Z',
            subject: 'customer-1',
            groupBy: { model: 'gpt-4-turbo', type: 'prompt' },
          },
        ],
      },
    ],
  }),
)

export type MeterQueryResult = v.InferOutput<typeof MeterQueryResultSchema>

export const MeterUpdateSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
      metadata: v.pipe(
        v.nullable(MetadataSchema),
        v.description('Additional metadata for the resource.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
        ),
      ),
      groupBy: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        ),
        v.metadata({ examples: [{ type: '$.type' }] }),
      ),
    }),
  ),
  v.description(
    'A meter update model.\n\nOnly the properties that can be updated are included.\nFor example, the slug and aggregation cannot be updated.',
  ),
  v.metadata({
    examples: [
      {
        name: 'Tokens Total',
        description: 'AI Token Usage',
        groupBy: { model: '$.model', type: '$.type' },
      },
    ],
  }),
)

export type MeterUpdate = v.InferOutput<typeof MeterUpdateSchema>

export const NotFoundProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description(
    'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
  ),
)

export type NotFoundProblemResponse = v.InferOutput<typeof NotFoundProblemResponseSchema>

export const NotImplementedProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description('The server does not support the functionality required to fulfill the request.'),
)

export type NotImplementedProblemResponse = v.InferOutput<
  typeof NotImplementedProblemResponseSchema
>

export const NotificationEventTypeSchema = v.pipe(
  v.picklist([
    'entitlements.balance.threshold',
    'entitlements.reset',
    'invoice.created',
    'invoice.updated',
  ]),
  v.description('Type of the notification event.'),
)

export type NotificationEventType = v.InferOutput<typeof NotificationEventTypeSchema>

export const NotificationChannelWebhookSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Identifies the notification channel.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    type: v.pipe(v.literal('WEBHOOK'), v.description('Notification channel type.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('User friendly name of the channel.'),
      v.metadata({ examples: ['customer-webhook'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the channel is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    eventTypeFilter: v.optional(
      v.pipe(
        v.array(NotificationEventTypeSchema),
        v.description(
          'Event types subscribed to by this channel, using legacy names.\nAn empty list means no events are forwarded.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    url: v.pipe(
      v.string(),
      v.description('Webhook URL where the notification is sent.'),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
    customHeaders: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Custom HTTP headers sent as part of the webhook request.'),
      ),
    ),
    signingSecret: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
        v.description(
          'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
        ),
        v.metadata({ examples: ['whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8'] }),
      ),
    ),
  }),
  v.description('Notification channel with webhook type.'),
)

export type NotificationChannelWebhook = v.InferOutput<typeof NotificationChannelWebhookSchema>

export const NotificationChannelSchema = v.pipe(
  NotificationChannelWebhookSchema,
  v.description('Notification channel.'),
)

export type NotificationChannel = v.InferOutput<typeof NotificationChannelSchema>

export const NotificationChannelWebhookCreateRequestSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('WEBHOOK'), v.description('Notification channel type.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('User friendly name of the channel.'),
      v.metadata({ examples: ['customer-webhook'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the channel is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    url: v.pipe(
      v.string(),
      v.description('Webhook URL where the notification is sent.'),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
    customHeaders: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Custom HTTP headers sent as part of the webhook request.'),
      ),
    ),
    signingSecret: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
        v.description(
          'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
        ),
        v.metadata({ examples: ['whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8'] }),
      ),
    ),
  }),
  v.description(
    'Request with input parameters for creating new notification channel with webhook type.',
  ),
)

export type NotificationChannelWebhookCreateRequest = v.InferOutput<
  typeof NotificationChannelWebhookCreateRequestSchema
>

export const NotificationChannelCreateRequestSchema = v.pipe(
  NotificationChannelWebhookCreateRequestSchema,
  v.description('Union type for requests creating new notification channel with certain type.'),
)

export type NotificationChannelCreateRequest = v.InferOutput<
  typeof NotificationChannelCreateRequestSchema
>

export const NotificationChannelTypeSchema = v.pipe(
  v.literal('WEBHOOK'),
  v.description('Type of the notification channel.'),
)

export type NotificationChannelType = v.InferOutput<typeof NotificationChannelTypeSchema>

export const NotificationChannelMetaSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Identifies the notification channel.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    type: v.pipe(NotificationChannelTypeSchema, v.description('Notification channel type.')),
  }),
  v.description('Metadata only fields of a notification channel.'),
)

export type NotificationChannelMeta = v.InferOutput<typeof NotificationChannelMetaSchema>

export const NotificationChannelOrderBySchema = v.pipe(
  v.picklist(['id', 'type', 'createdAt', 'updatedAt']),
  v.description('Order by options for notification channels.'),
)

export type NotificationChannelOrderBy = v.InferOutput<typeof NotificationChannelOrderBySchema>

export const NotificationChannelPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(
      v.array(NotificationChannelSchema),
      v.description('The items in the current page.'),
    ),
  }),
  v.description('Paginated response'),
)

export type NotificationChannelPaginatedResponse = v.InferOutput<
  typeof NotificationChannelPaginatedResponseSchema
>

export const NotificationRuleBalanceThresholdValueTypeSchema = v.pipe(
  v.picklist(['PERCENT', 'NUMBER', 'balance_value', 'usage_percentage', 'usage_value']),
  v.description(
    'Type of the rule in the balance threshold specification:\n* `balance_value`: threshold defined by the remaining balance value based on usage and the total of grants in the current usage period\n* `usage_percentage`: threshold defined by the usage percentage compared to the total of grants in the current usage period\n* `usage_value`: threshold defined by the usage value in the current usage period\n* `NUMBER` (**deprecated**): see `usage_value`\n* `PERCENT` (**deprecated**): see `usage_percentage`',
  ),
)

export type NotificationRuleBalanceThresholdValueType = v.InferOutput<
  typeof NotificationRuleBalanceThresholdValueTypeSchema
>

export const NotificationRuleBalanceThresholdValueSchema = v.pipe(
  v.object({
    value: v.pipe(
      v.number(),
      v.description('Value of the threshold.'),
      v.metadata({ examples: [100] }),
    ),
    type: v.pipe(
      NotificationRuleBalanceThresholdValueTypeSchema,
      v.description('Type of the threshold.'),
      v.metadata({ examples: ['usage_value'] }),
    ),
  }),
  v.description('Threshold value with multiple supported types.'),
)

export type NotificationRuleBalanceThresholdValue = v.InferOutput<
  typeof NotificationRuleBalanceThresholdValueSchema
>

export const NotificationRuleBalanceThresholdSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Identifies the notification rule.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    type: v.pipe(
      v.literal('entitlements.balance.threshold'),
      v.description('Notification rule type.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The user friendly name of the notification rule.'),
      v.metadata({ examples: ['Balance threshold reached'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the rule is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    channels: v.pipe(
      v.array(NotificationChannelMetaSchema),
      v.description('List of notification channels the rule applies to.'),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    thresholds: v.pipe(
      v.pipe(v.array(NotificationRuleBalanceThresholdValueSchema), v.minLength(1), v.maxLength(10)),
      v.description('List of thresholds the rule suppose to be triggered.'),
    ),
    features: v.optional(
      v.pipe(
        v.pipe(v.array(FeatureMetaSchema), v.minLength(1)),
        v.description('Optional field containing list of features the rule applies to.'),
      ),
    ),
  }),
  v.description('Notification rule with entitlements.balance.threshold type.'),
)

export type NotificationRuleBalanceThreshold = v.InferOutput<
  typeof NotificationRuleBalanceThresholdSchema
>

export const NotificationRuleEntitlementResetSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Identifies the notification rule.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    type: v.pipe(v.literal('entitlements.reset'), v.description('Notification rule type.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The user friendly name of the notification rule.'),
      v.metadata({ examples: ['Balance threshold reached'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the rule is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    channels: v.pipe(
      v.array(NotificationChannelMetaSchema),
      v.description('List of notification channels the rule applies to.'),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    features: v.optional(
      v.pipe(
        v.pipe(v.array(FeatureMetaSchema), v.minLength(1)),
        v.description('Optional field containing list of features the rule applies to.'),
      ),
    ),
  }),
  v.description('Notification rule with entitlements.reset type.'),
)

export type NotificationRuleEntitlementReset = v.InferOutput<
  typeof NotificationRuleEntitlementResetSchema
>

export const NotificationRuleInvoiceCreatedSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Identifies the notification rule.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    type: v.pipe(v.literal('invoice.created'), v.description('Notification rule type.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The user friendly name of the notification rule.'),
      v.metadata({ examples: ['Balance threshold reached'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the rule is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    channels: v.pipe(
      v.array(NotificationChannelMetaSchema),
      v.description('List of notification channels the rule applies to.'),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
  }),
  v.description('Notification rule with invoice.created type.'),
)

export type NotificationRuleInvoiceCreated = v.InferOutput<
  typeof NotificationRuleInvoiceCreatedSchema
>

export const NotificationRuleInvoiceUpdatedSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Identifies the notification rule.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    type: v.pipe(v.literal('invoice.updated'), v.description('Notification rule type.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The user friendly name of the notification rule.'),
      v.metadata({ examples: ['Balance threshold reached'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the rule is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    channels: v.pipe(
      v.array(NotificationChannelMetaSchema),
      v.description('List of notification channels the rule applies to.'),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
  }),
  v.description('Notification rule with invoice.updated type.'),
)

export type NotificationRuleInvoiceUpdated = v.InferOutput<
  typeof NotificationRuleInvoiceUpdatedSchema
>

export const NotificationRuleSchema = v.pipe(
  v.union([
    v.intersect([
      NotificationRuleBalanceThresholdSchema,
      v.object({ type: v.literal('entitlements.balance.threshold') }),
    ]),
    v.intersect([
      NotificationRuleEntitlementResetSchema,
      v.object({ type: v.literal('entitlements.reset') }),
    ]),
    v.intersect([
      NotificationRuleInvoiceCreatedSchema,
      v.object({ type: v.literal('invoice.created') }),
    ]),
    v.intersect([
      NotificationRuleInvoiceUpdatedSchema,
      v.object({ type: v.literal('invoice.updated') }),
    ]),
  ]),
  v.description('Notification Rule.'),
)

export type NotificationRule = v.InferOutput<typeof NotificationRuleSchema>

export const NotificationEventDeliveryStatusStateSchema = v.pipe(
  v.picklist(['SUCCESS', 'FAILED', 'SENDING', 'PENDING', 'RESENDING']),
  v.description('The delivery state of the notification event to the channel.'),
)

export type NotificationEventDeliveryStatusState = v.InferOutput<
  typeof NotificationEventDeliveryStatusStateSchema
>

export const NotificationEventDeliveryAttemptSchema = v.pipe(
  v.object({
    state: v.pipe(
      NotificationEventDeliveryStatusStateSchema,
      v.description('State of teh delivery attempt.'),
      v.metadata({ examples: ['SUCCESS'], readOnly: true }),
    ),
    response: v.pipe(
      EventDeliveryAttemptResponseSchema,
      v.description('Response returned by the notification event recipient.'),
      v.metadata({ readOnly: true }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the delivery attempt.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
  }),
  v.description('The delivery attempt of the notification event.'),
)

export type NotificationEventDeliveryAttempt = v.InferOutput<
  typeof NotificationEventDeliveryAttemptSchema
>

export const NotificationEventDeliveryStatusSchema = v.pipe(
  v.object({
    state: v.pipe(
      NotificationEventDeliveryStatusStateSchema,
      v.description('Delivery state of the notification event to the channel.'),
      v.metadata({ examples: ['SUCCESS'], readOnly: true }),
    ),
    reason: v.pipe(
      v.string(),
      v.description('The reason of the last deliverry state update.'),
      v.metadata({ examples: ['Failed to dispatch event due to provider error.'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the status was last updated in RFC 3339 format.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    channel: v.pipe(
      NotificationChannelMetaSchema,
      v.description('Notification channel the delivery status associated with.'),
      v.metadata({ readOnly: true }),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    nextAttempt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp of the next delivery attempt. If null it means there will be no more delivery attempts.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    attempts: v.pipe(
      v.array(NotificationEventDeliveryAttemptSchema),
      v.description('List of delivery attempts.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The delivery status of the notification event.'),
)

export type NotificationEventDeliveryStatus = v.InferOutput<
  typeof NotificationEventDeliveryStatusSchema
>

export const SubjectSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the subject.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
      ),
      v.metadata({ examples: ['customer-db-id-123'] }),
    ),
    displayName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A human-readable display name for the subject.'),
        v.metadata({ examples: ['Customer Name'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.any())),
        v.description('Metadata for the subject.'),
        v.metadata({ examples: [{ hubspotId: '123456' }] }),
      ),
    ),
    currentPeriodStart: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start of the current period for the subject.'),
        v.metadata({ examples: ['2023-01-01T00:00:00Z'], deprecated: true }),
      ),
    ),
    currentPeriodEnd: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end of the current period for the subject.'),
        v.metadata({ examples: ['2023-02-01T00:00:00Z'], deprecated: true }),
      ),
    ),
    stripeCustomerId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The Stripe customer ID for the subject.'),
        v.metadata({ examples: ['cus_JMOlctsKV8'], deprecated: true }),
      ),
    ),
  }),
  v.description(
    'A subject is a unique identifier for a usage attribution by its key.\nSubjects only exist in the concept of metering.\nSubjects are optional to create and work as an enrichment for the subject key like displayName, metadata, etc.\nSubjects are useful when you are reporting usage events with your own database ID but want to enrich the subject with a human-readable name or metadata.\nFor most use cases, a subject is equivalent to a customer.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
  ),
  v.metadata({
    examples: [
      {
        createdAt: '2025-01-01T01:01:01.001Z',
        updatedAt: '2025-02-01T01:01:01.001Z',
        deletedAt: '2025-03-01T01:01:01.001Z',
        id: '01G65Z755AFWAKHE12NY0CQ9FH',
        key: 'customer-id',
        displayName: 'Customer Name',
        metadata: { hubspotId: '123456' },
        stripeCustomerId: 'cus_JMOlctsKV8',
      },
    ],
    deprecated: true,
  }),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const NotificationEventEntitlementValuePayloadBaseSchema = v.pipe(
  v.object({
    entitlement: v.pipe(EntitlementMeteredSchema, v.metadata({ readOnly: true })),
    feature: v.pipe(FeatureSchema, v.metadata({ readOnly: true })),
    subject: v.pipe(SubjectSchema, v.metadata({ readOnly: true })),
    value: v.pipe(EntitlementValueSchema, v.metadata({ readOnly: true })),
    customer: v.optional(v.pipe(CustomerSchema, v.metadata({ readOnly: true }))),
  }),
  v.description('Base data for any payload with entitlement entitlement value.'),
)

export type NotificationEventEntitlementValuePayloadBase = v.InferOutput<
  typeof NotificationEventEntitlementValuePayloadBaseSchema
>

export const NotificationEventResetPayloadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the notification event the payload belongs to.'),
      v.metadata({ examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'], readOnly: true }),
    ),
    type: v.pipe(
      v.literal('entitlements.reset'),
      v.description('Type of the notification event.'),
      v.metadata({ readOnly: true }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the notification event was created in RFC 3339 format.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    data: v.pipe(
      NotificationEventEntitlementValuePayloadBaseSchema,
      v.description('The data of the payload.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Payload for notification event with `entitlements.reset` type.'),
)

export type NotificationEventResetPayload = v.InferOutput<
  typeof NotificationEventResetPayloadSchema
>

export const NotificationEventBalanceThresholdPayloadDataSchema = v.pipe(
  v.object({
    entitlement: v.pipe(EntitlementMeteredSchema, v.metadata({ readOnly: true })),
    feature: v.pipe(FeatureSchema, v.metadata({ readOnly: true })),
    subject: v.pipe(SubjectSchema, v.metadata({ readOnly: true })),
    value: v.pipe(EntitlementValueSchema, v.metadata({ readOnly: true })),
    customer: v.optional(v.pipe(CustomerSchema, v.metadata({ readOnly: true }))),
    threshold: v.pipe(NotificationRuleBalanceThresholdValueSchema, v.metadata({ readOnly: true })),
  }),
  v.description(
    'Data of the payload for notification event with `entitlements.balance.threshold` type.',
  ),
)

export type NotificationEventBalanceThresholdPayloadData = v.InferOutput<
  typeof NotificationEventBalanceThresholdPayloadDataSchema
>

export const NotificationEventBalanceThresholdPayloadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the notification event the payload belongs to.'),
      v.metadata({ examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'], readOnly: true }),
    ),
    type: v.pipe(
      v.literal('entitlements.balance.threshold'),
      v.description('Type of the notification event.'),
      v.metadata({ readOnly: true }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the notification event was created in RFC 3339 format.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    data: v.pipe(
      NotificationEventBalanceThresholdPayloadDataSchema,
      v.description('The data of the payload.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Payload for notification event with `entitlements.balance.threshold` type.'),
)

export type NotificationEventBalanceThresholdPayload = v.InferOutput<
  typeof NotificationEventBalanceThresholdPayloadSchema
>

export const NotificationEventInvoiceCreatedPayloadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the notification event the payload belongs to.'),
      v.metadata({ examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'], readOnly: true }),
    ),
    type: v.pipe(
      v.literal('invoice.created'),
      v.description('Type of the notification event.'),
      v.metadata({ readOnly: true }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the notification event was created in RFC 3339 format.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    data: v.pipe(
      InvoiceSchema,
      v.description('The data of the payload.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Payload for notification event with `invoice.created` type.'),
)

export type NotificationEventInvoiceCreatedPayload = v.InferOutput<
  typeof NotificationEventInvoiceCreatedPayloadSchema
>

export const NotificationEventInvoiceUpdatedPayloadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the notification event the payload belongs to.'),
      v.metadata({ examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'], readOnly: true }),
    ),
    type: v.pipe(
      v.literal('invoice.updated'),
      v.description('Type of the notification event.'),
      v.metadata({ readOnly: true }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the notification event was created in RFC 3339 format.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    data: v.pipe(
      InvoiceSchema,
      v.description('The data of the payload.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Payload for notification event with `invoice.updated` type.'),
)

export type NotificationEventInvoiceUpdatedPayload = v.InferOutput<
  typeof NotificationEventInvoiceUpdatedPayloadSchema
>

export const NotificationEventPayloadSchema = v.pipe(
  v.union([
    v.intersect([
      NotificationEventResetPayloadSchema,
      v.object({ type: v.literal('entitlements.reset') }),
    ]),
    v.intersect([
      NotificationEventBalanceThresholdPayloadSchema,
      v.object({ type: v.literal('entitlements.balance.threshold') }),
    ]),
    v.intersect([
      NotificationEventInvoiceCreatedPayloadSchema,
      v.object({ type: v.literal('invoice.created') }),
    ]),
    v.intersect([
      NotificationEventInvoiceUpdatedPayloadSchema,
      v.object({ type: v.literal('invoice.updated') }),
    ]),
  ]),
  v.description('The delivery status of the notification event.'),
)

export type NotificationEventPayload = v.InferOutput<typeof NotificationEventPayloadSchema>

export const NotificationEventSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier of the notification event.'),
      v.metadata({ examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'], readOnly: true }),
    ),
    type: v.pipe(
      NotificationEventTypeSchema,
      v.description('Type of the notification event.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the notification event was created in RFC 3339 format.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    rule: v.pipe(
      NotificationRuleSchema,
      v.description('The nnotification rule which generated this event.'),
      v.metadata({ readOnly: true }),
    ),
    deliveryStatus: v.pipe(
      v.array(NotificationEventDeliveryStatusSchema),
      v.description('The delivery status of the notification event.'),
      v.metadata({ readOnly: true }),
    ),
    payload: v.pipe(
      NotificationEventPayloadSchema,
      v.description('Timestamp when the notification event was created in RFC 3339 format.'),
      v.metadata({ readOnly: true }),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Type of the notification event.'),
)

export type NotificationEvent = v.InferOutput<typeof NotificationEventSchema>

export const NotificationEventOrderBySchema = v.pipe(
  v.picklist(['id', 'createdAt']),
  v.description('Order by options for notification channels.'),
)

export type NotificationEventOrderBy = v.InferOutput<typeof NotificationEventOrderBySchema>

export const NotificationEventPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(
      v.array(NotificationEventSchema),
      v.description('The items in the current page.'),
    ),
  }),
  v.description('Paginated response'),
)

export type NotificationEventPaginatedResponse = v.InferOutput<
  typeof NotificationEventPaginatedResponseSchema
>

export const NotificationEventResendRequestSchema = v.pipe(
  v.partial(
    v.object({
      channels: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
        v.description('Notification channels to which the event should be re-sent.'),
      ),
    }),
  ),
  v.description('A notification event that will be re-sent.'),
)

export type NotificationEventResendRequest = v.InferOutput<
  typeof NotificationEventResendRequestSchema
>

export const NotificationRuleBalanceThresholdCreateRequestSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('entitlements.balance.threshold'),
      v.description('Notification rule type.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The user friendly name of the notification rule.'),
      v.metadata({ examples: ['Balance threshold reached'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the rule is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    thresholds: v.pipe(
      v.pipe(v.array(NotificationRuleBalanceThresholdValueSchema), v.minLength(1), v.maxLength(10)),
      v.description('List of thresholds the rule suppose to be triggered.'),
    ),
    channels: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
        v.minLength(1),
      ),
      v.description('List of notification channels the rule is applied to.'),
    ),
    features: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
              v.description(
                'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              ),
            ),
          ),
          v.minLength(1),
        ),
        v.description(
          'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
        ),
      ),
    ),
  }),
  v.description(
    'Request with input parameters for creating new notification rule with entitlements.balance.threshold type.',
  ),
)

export type NotificationRuleBalanceThresholdCreateRequest = v.InferOutput<
  typeof NotificationRuleBalanceThresholdCreateRequestSchema
>

export const NotificationRuleEntitlementResetCreateRequestSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('entitlements.reset'), v.description('Notification rule type.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The user friendly name of the notification rule.'),
      v.metadata({ examples: ['Balance threshold reached'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the rule is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    channels: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
        v.minLength(1),
      ),
      v.description('List of notification channels the rule is applied to.'),
    ),
    features: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
              v.description(
                'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              ),
            ),
          ),
          v.minLength(1),
        ),
        v.description(
          'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
        ),
      ),
    ),
  }),
  v.description(
    'Request with input parameters for creating new notification rule with entitlements.reset type.',
  ),
)

export type NotificationRuleEntitlementResetCreateRequest = v.InferOutput<
  typeof NotificationRuleEntitlementResetCreateRequestSchema
>

export const NotificationRuleInvoiceCreatedCreateRequestSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('invoice.created'), v.description('Notification rule type.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The user friendly name of the notification rule.'),
      v.metadata({ examples: ['Balance threshold reached'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the rule is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    channels: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
        v.minLength(1),
      ),
      v.description('List of notification channels the rule is applied to.'),
    ),
  }),
  v.description(
    'Request with input parameters for creating new notification rule with invoice.created type.',
  ),
)

export type NotificationRuleInvoiceCreatedCreateRequest = v.InferOutput<
  typeof NotificationRuleInvoiceCreatedCreateRequestSchema
>

export const NotificationRuleInvoiceUpdatedCreateRequestSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('invoice.updated'), v.description('Notification rule type.')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The user friendly name of the notification rule.'),
      v.metadata({ examples: ['Balance threshold reached'] }),
    ),
    disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the rule is disabled or not.'),
      v.metadata({ examples: [true] }),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    channels: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
        v.minLength(1),
      ),
      v.description('List of notification channels the rule is applied to.'),
    ),
  }),
  v.description(
    'Request with input parameters for creating new notification rule with invoice.updated  type.',
  ),
)

export type NotificationRuleInvoiceUpdatedCreateRequest = v.InferOutput<
  typeof NotificationRuleInvoiceUpdatedCreateRequestSchema
>

export const NotificationRuleCreateRequestSchema = v.pipe(
  v.union([
    v.intersect([
      NotificationRuleBalanceThresholdCreateRequestSchema,
      v.object({ type: v.literal('entitlements.balance.threshold') }),
    ]),
    v.intersect([
      NotificationRuleEntitlementResetCreateRequestSchema,
      v.object({ type: v.literal('entitlements.reset') }),
    ]),
    v.intersect([
      NotificationRuleInvoiceCreatedCreateRequestSchema,
      v.object({ type: v.literal('invoice.created') }),
    ]),
    v.intersect([
      NotificationRuleInvoiceUpdatedCreateRequestSchema,
      v.object({ type: v.literal('invoice.updated') }),
    ]),
  ]),
  v.description('Union type for requests creating new notification rule with certain type.'),
)

export type NotificationRuleCreateRequest = v.InferOutput<
  typeof NotificationRuleCreateRequestSchema
>

export const NotificationRuleMetaSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('Identifies the notification rule.'),
      v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'], readOnly: true }),
    ),
    type: v.pipe(
      NotificationEventTypeSchema,
      v.description('Notification rule type.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Metadata only fields of a notification channel.'),
)

export type NotificationRuleMeta = v.InferOutput<typeof NotificationRuleMetaSchema>

export const NotificationRuleOrderBySchema = v.pipe(
  v.picklist(['id', 'type', 'createdAt', 'updatedAt']),
  v.description('Order by options for notification channels.'),
)

export type NotificationRuleOrderBy = v.InferOutput<typeof NotificationRuleOrderBySchema>

export const NotificationRulePaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(NotificationRuleSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type NotificationRulePaginatedResponse = v.InferOutput<
  typeof NotificationRulePaginatedResponseSchema
>

export const OAuth2AuthorizationCodeGrantErrorTypeSchema = v.pipe(
  v.picklist([
    'invalid_request',
    'unauthorized_client',
    'access_denied',
    'unsupported_response_type',
    'invalid_scope',
    'server_error',
    'temporarily_unavailable',
  ]),
  v.description('OAuth2 authorization code grant error types.'),
)

export type OAuth2AuthorizationCodeGrantErrorType = v.InferOutput<
  typeof OAuth2AuthorizationCodeGrantErrorTypeSchema
>

export const PackagePriceSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('package'), v.description('The type of the price.')),
    amount: v.pipe(NumericSchema, v.description('The price of one package.')),
    quantityPerPackage: v.pipe(NumericSchema, v.description('The quantity per package.')),
  }),
  v.description(
    'Package price.\n\nThe item is sold in packages. Each package contains quantityPerPackage items, the price of the\npackage is set in amount.\n\nThe total price of the usage will be enough packages that can accomodate all the usage.\n\nExamples (given a package size of 20, and an amount of $10):\n- if the quantity is 98, the price will be 5*$10=$50.\n- if the quantity is zero, the price will be 0*$10=$0, as even the first package is not purchased.\n- if the quantity is 20, the price will be 1*$10=$10, as the usage fits into the first package.\n- if the quantity is 20.1, the price will be 2*$10=$20, as the additional 0.1 usage (compared to the\nprevious example) requires a new package.',
  ),
)

export type PackagePrice = v.InferOutput<typeof PackagePriceSchema>

export const PaymentTermTypeSchema = v.pipe(
  v.picklist(['due_date', 'instant']),
  v.description('PaymentTermType defines the type of terms to be applied.'),
)

export type PaymentTermType = v.InferOutput<typeof PaymentTermTypeSchema>

export const PlanStatusSchema = v.pipe(
  v.picklist(['draft', 'active', 'archived', 'scheduled']),
  v.description('The status of a plan.'),
)

export type PlanStatus = v.InferOutput<typeof PlanStatusSchema>

export const PlanSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A semi-unique identifier for the resource.'),
    ),
    alignment: v.optional(
      v.pipe(AlignmentSchema, v.description('Alignment configuration for the plan.')),
    ),
    version: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      v.description('Version of the plan. Incremented when the plan is updated.'),
      v.metadata({ readOnly: true }),
    ),
    currency: v.pipe(
      v.optional(CurrencyCodeSchema, 'USD'),
      v.description('The currency code of the plan.'),
    ),
    billingCadence: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description(
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      ),
      v.metadata({ examples: ['P1M'] }),
    ),
    proRatingConfig: v.pipe(
      v.optional(ProRatingConfigSchema, { enabled: true, mode: 'prorate_prices' }),
      v.description('Default pro-rating configuration for subscriptions using this plan.'),
    ),
    effectiveFrom: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the plan becomes effective. When not specified, the plan is a draft.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    effectiveTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the plan is no longer effective. When not specified, the plan is effective indefinitely.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    status: v.pipe(
      PlanStatusSchema,
      v.description(
        'The status of the plan.\nComputed based on the effective start and end dates:\n- draft = no effectiveFrom\n- active = effectiveFrom <= now < effectiveTo\n- archived / inactive = effectiveTo <= now\n- scheduled = now < effectiveFrom < effectiveTo',
      ),
      v.metadata({ readOnly: true }),
    ),
    settlementMode: v.pipe(
      v.optional(BillingSettlementModeSchema, 'credit_then_invoice'),
      v.description(
        'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      ),
    ),
    phases: v.pipe(
      v.pipe(v.array(PlanPhaseSchema), v.minLength(1)),
      v.description(
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
      ),
    ),
    validationErrors: v.pipe(
      v.nullable(v.array(ValidationErrorSchema)),
      v.description('List of validation errors.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Plans provide a template for subscriptions.'),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const PlanAddonSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the resource.')),
    ),
    addon: v.pipe(AddonSchema, v.description('Add-on object.'), v.metadata({ readOnly: true })),
    fromPlanPhase: v.pipe(
      v.string(),
      v.description('The key of the plan phase from the add-on becomes available for purchase.'),
    ),
    maxQuantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
        ),
      ),
    ),
    validationErrors: v.pipe(
      v.nullable(v.array(ValidationErrorSchema)),
      v.description('List of validation errors.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('The PlanAddon describes the association between a plan and add-on.'),
)

export type PlanAddon = v.InferOutput<typeof PlanAddonSchema>

export const PlanAddonCreateSchema = v.pipe(
  v.object({
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the resource.')),
    ),
    fromPlanPhase: v.pipe(
      v.string(),
      v.description('The key of the plan phase from the add-on becomes available for purchase.'),
    ),
    maxQuantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
        ),
      ),
    ),
    addonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The add-on unique identifier in ULID format.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  v.description('A plan add-on assignment create request.'),
)

export type PlanAddonCreate = v.InferOutput<typeof PlanAddonCreateSchema>

export const PlanAddonOrderBySchema = v.pipe(
  v.picklist(['id', 'key', 'version', 'created_at', 'updated_at']),
  v.description('Order by options for plan add-on assignments.'),
)

export type PlanAddonOrderBy = v.InferOutput<typeof PlanAddonOrderBySchema>

export const PlanAddonPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(PlanAddonSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type PlanAddonPaginatedResponse = v.InferOutput<typeof PlanAddonPaginatedResponseSchema>

export const PlanAddonReplaceUpdateSchema = v.pipe(
  v.object({
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Additional metadata for the resource.')),
    ),
    fromPlanPhase: v.pipe(
      v.string(),
      v.description('The key of the plan phase from the add-on becomes available for purchase.'),
    ),
    maxQuantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
        ),
      ),
    ),
  }),
  v.description('Resource update operation model.'),
)

export type PlanAddonReplaceUpdate = v.InferOutput<typeof PlanAddonReplaceUpdateSchema>

export const PlanCreateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A semi-unique identifier for the resource.'),
    ),
    alignment: v.optional(
      v.pipe(AlignmentSchema, v.description('Alignment configuration for the plan.')),
    ),
    currency: v.pipe(
      v.optional(CurrencyCodeSchema, 'USD'),
      v.description('The currency code of the plan.'),
    ),
    billingCadence: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description(
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      ),
      v.metadata({ examples: ['P1M'] }),
    ),
    proRatingConfig: v.pipe(
      v.optional(ProRatingConfigSchema, { enabled: true, mode: 'prorate_prices' }),
      v.description('Default pro-rating configuration for subscriptions using this plan.'),
    ),
    settlementMode: v.pipe(
      v.optional(BillingSettlementModeSchema, 'credit_then_invoice'),
      v.description(
        'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      ),
    ),
    phases: v.pipe(
      v.pipe(v.array(PlanPhaseSchema), v.minLength(1)),
      v.description(
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
      ),
    ),
  }),
  v.description('Resource create operation model.'),
)

export type PlanCreate = v.InferOutput<typeof PlanCreateSchema>

export const PlanOrderBySchema = v.pipe(
  v.picklist(['id', 'key', 'version', 'created_at', 'updated_at']),
  v.description('Order by options for plans.'),
)

export type PlanOrderBy = v.InferOutput<typeof PlanOrderBySchema>

export const PlanPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(PlanSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type PlanPaginatedResponse = v.InferOutput<typeof PlanPaginatedResponseSchema>

export const PlanReferenceInputSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The plan key.'),
    ),
    version: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('The plan version.')),
    ),
  }),
  v.description('References an exact plan defaulting to the current active version.'),
)

export type PlanReferenceInput = v.InferOutput<typeof PlanReferenceInputSchema>

export const PlanReplaceUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    alignment: v.optional(
      v.pipe(AlignmentSchema, v.description('Alignment configuration for the plan.')),
    ),
    billingCadence: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description(
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      ),
      v.metadata({ examples: ['P1M'] }),
    ),
    proRatingConfig: v.pipe(
      v.optional(ProRatingConfigSchema, { enabled: true, mode: 'prorate_prices' }),
      v.description('Default pro-rating configuration for subscriptions using this plan.'),
    ),
    settlementMode: v.pipe(
      v.optional(BillingSettlementModeSchema, 'credit_then_invoice'),
      v.description(
        'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      ),
    ),
    phases: v.pipe(
      v.pipe(v.array(PlanPhaseSchema), v.minLength(1)),
      v.description(
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
      ),
    ),
  }),
  v.description('Resource update operation model.'),
)

export type PlanReplaceUpdate = v.InferOutput<typeof PlanReplaceUpdateSchema>

export const PlanSubscriptionChangeSchema = v.pipe(
  v.object({
    timing: v.pipe(
      SubscriptionTimingSchema,
      v.description(
        'Timing configuration for the change, when the change should take effect.\nFor changing a subscription, the accepted values depend on the subscription configuration.',
      ),
    ),
    alignment: v.optional(
      v.pipe(
        AlignmentSchema,
        v.description('What alignment settings the subscription should have.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Arbitrary metadata associated with the subscription.')),
    ),
    plan: v.pipe(PlanReferenceInputSchema, v.description('The plan reference to change to.')),
    startingPhase: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the Subscription. If not provided the plan name is used.'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description for the Subscription.'))),
    billingAnchor: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    settlementMode: v.optional(
      v.pipe(
        BillingSettlementModeSchema,
        v.description('The settlement mode of the subscription.'),
      ),
    ),
    costBasisMode: v.pipe(
      v.optional(SubscriptionCostBasisModeSchema, 'dynamic'),
      v.description(
        'Controls how custom-currency cost bases are selected for the new subscription.',
      ),
    ),
  }),
  v.description('Change subscription based on plan.'),
)

export type PlanSubscriptionChange = v.InferOutput<typeof PlanSubscriptionChangeSchema>

export const PlanSubscriptionCreateSchema = v.pipe(
  v.object({
    alignment: v.optional(
      v.pipe(
        AlignmentSchema,
        v.description('What alignment settings the subscription should have.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(MetadataSchema, v.description('Arbitrary metadata associated with the subscription.')),
    ),
    plan: v.pipe(PlanReferenceInputSchema, v.description('The plan reference to change to.')),
    startingPhase: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the Subscription. If not provided the plan name is used.'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description for the Subscription.'))),
    settlementMode: v.optional(
      v.pipe(
        BillingSettlementModeSchema,
        v.description('The settlement mode of the subscription.'),
      ),
    ),
    costBasisMode: v.pipe(
      v.optional(SubscriptionCostBasisModeSchema, 'dynamic'),
      v.description(
        'Controls how custom-currency cost bases are selected for the new subscription.',
      ),
    ),
    timing: v.pipe(
      v.optional(SubscriptionTimingSchema, 'immediate'),
      v.description(
        'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
      ),
    ),
    customerId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description(
          'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
        ),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    customerKey: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The key of the customer. Provide either the key or ID.'),
      ),
    ),
    billingAnchor: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    billingStartsAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
  }),
  v.description('Create subscription based on plan.'),
)

export type PlanSubscriptionCreate = v.InferOutput<typeof PlanSubscriptionCreateSchema>

export const PortalTokenSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
      ),
    ),
    subject: v.pipe(v.string(), v.metadata({ examples: ['customer-1'] })),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    expired: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description('The token is only returned at creation.'),
        v.metadata({
          examples: [
            'om_portal_IAnD3PpWW2A2Wr8m9jfzeHlGX8xmCXwG.y5q4S-AWqFu6qjfaFz0zQq4Ez28RsnyVwJffX5qxMvo',
          ],
          readOnly: true,
        }),
      ),
    ),
    allowedMeterSlugs: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Optional, if defined only the specified meters will be allowed.'),
        v.metadata({ examples: [['tokens_total']] }),
      ),
    ),
  }),
  v.description(
    "A consumer portal token.\n\nValidator doesn't obey required for readOnly properties\nSee: https://github.com/stoplightio/spectral/issues/1274",
  ),
)

export type PortalToken = v.InferOutput<typeof PortalTokenSchema>

export const PreconditionFailedProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description(
    'One or more conditions given in the request header fields evaluated to false when tested on the server.',
  ),
)

export type PreconditionFailedProblemResponse = v.InferOutput<
  typeof PreconditionFailedProblemResponseSchema
>

export const TieredPriceSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('tiered'),
      v.description('The type of the price.\n\nOne of: flat, unit, or tiered.'),
    ),
    mode: v.pipe(
      TieredPriceModeSchema,
      v.description(
        'Defines if the tiering mode is volume-based or graduated:\n- In `volume`-based tiering, the maximum quantity within a period determines the per unit price.\n- In `graduated` tiering, pricing can change as the quantity grows.',
      ),
    ),
    tiers: v.pipe(
      v.pipe(v.array(PriceTierSchema), v.minLength(1)),
      v.description(
        'The tiers of the tiered price.\nAt least one price component is required in each tier.',
      ),
    ),
  }),
  v.description('Tiered price.'),
)

export type TieredPrice = v.InferOutput<typeof TieredPriceSchema>

export const PriceSchema = v.pipe(
  v.union([
    v.intersect([FlatPriceSchema, v.object({ type: v.literal('flat') })]),
    v.intersect([UnitPriceSchema, v.object({ type: v.literal('unit') })]),
    v.intersect([TieredPriceSchema, v.object({ type: v.literal('tiered') })]),
    v.intersect([DynamicPriceSchema, v.object({ type: v.literal('dynamic') })]),
    v.intersect([PackagePriceSchema, v.object({ type: v.literal('package') })]),
  ]),
  v.description('Price.\nOne of: flat, unit, or tiered.'),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const PriceTypeSchema = v.pipe(
  v.picklist(['flat', 'unit', 'tiered', 'dynamic', 'package']),
  v.description('The type of the price.'),
)

export type PriceType = v.InferOutput<typeof PriceTypeSchema>

export const ProgressSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Success is the number of items that succeeded'),
    ),
    failed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Failed is the number of items that failed'),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('The total number of items to process'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the progress was last updated'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
  }),
  v.description('Progress describes a progress of a task.'),
)

export type Progress = v.InferOutput<typeof ProgressSchema>

export const RateCardTypeSchema = v.pipe(
  v.picklist(['flat_fee', 'usage_based']),
  v.description('The type of the rate card.'),
)

export type RateCardType = v.InferOutput<typeof RateCardTypeSchema>

export const ResetEntitlementUsageInputSchema = v.pipe(
  v.partial(
    v.object({
      effectiveAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      retainAnchor: v.pipe(
        v.boolean(),
        v.description(
          'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
        ),
      ),
      preserveOverage: v.pipe(
        v.boolean(),
        v.description(
          "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
        ),
      ),
    }),
  ),
  v.description('Reset parameters'),
)

export type ResetEntitlementUsageInput = v.InferOutput<typeof ResetEntitlementUsageInputSchema>

export const ServiceUnavailableProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description(
    'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
  ),
)

export type ServiceUnavailableProblemResponse = v.InferOutput<
  typeof ServiceUnavailableProblemResponseSchema
>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASC', 'DESC']),
  v.description('The order direction.'),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const SpendCommitmentsSchema = v.pipe(
  v.partial(
    v.object({
      minimumAmount: v.pipe(
        NumericSchema,
        v.description('The customer is committed to spend at least the amount.'),
      ),
      maximumAmount: v.pipe(
        NumericSchema,
        v.description('The customer is limited to spend at most the amount.'),
      ),
    }),
  ),
  v.description(
    'Spending commitments.\nThe customer is committed to spend at least the minimum amount and at most the maximum amount.',
  ),
)

export type SpendCommitments = v.InferOutput<typeof SpendCommitmentsSchema>

export const StripeAPIKeyInputSchema = v.pipe(
  v.object({ secretAPIKey: v.string() }),
  v.description('The Stripe API key input.\nUsed to authenticate with the Stripe API.'),
)

export type StripeAPIKeyInput = v.InferOutput<typeof StripeAPIKeyInputSchema>

export const StripeCustomerAppDataBaseSchema = v.pipe(
  v.object({
    stripeCustomerId: v.pipe(v.string(), v.description('The Stripe customer ID.')),
    stripeDefaultPaymentMethodId: v.optional(
      v.pipe(v.string(), v.description('The Stripe default payment method ID.')),
    ),
  }),
  v.description('Stripe Customer App Data Base.'),
)

export type StripeCustomerAppDataBase = v.InferOutput<typeof StripeCustomerAppDataBaseSchema>

export const StripeCustomerPortalSessionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-id',
      ),
    ),
    stripeCustomerId: v.pipe(v.string(), v.description('The ID of the stripe customer.')),
    configurationId: v.pipe(
      v.string(),
      v.description(
        'Configuration used to customize the customer portal.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-configuration',
      ),
    ),
    livemode: v.pipe(
      v.boolean(),
      v.description(
        'Livemode.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-livemode',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Created at.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-created',
      ),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    returnUrl: v.pipe(
      v.string(),
      v.description(
        'Return URL.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-return_url',
      ),
    ),
    locale: v.pipe(
      v.string(),
      v.description(
        'Status.\n  /**\nThe IETF language tag of the locale customer portal is displayed in.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-locale',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        '/**\nThe ID of the customer.The URL to redirect the customer to after they have completed\ntheir requested actions.',
      ),
    ),
  }),
  v.description(
    'Stripe customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object',
  ),
)

export type StripeCustomerPortalSession = v.InferOutput<typeof StripeCustomerPortalSessionSchema>

export const StripeWebhookEventSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The event ID.')),
    type: v.pipe(v.string(), v.description('The event type.')),
    livemode: v.pipe(v.boolean(), v.description('Live mode.')),
    created: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The event created timestamp.'),
    ),
    data: v.pipe(v.object({ object: v.any() }), v.description('The event data.')),
  }),
  v.description('Stripe webhook event.'),
)

export type StripeWebhookEvent = v.InferOutput<typeof StripeWebhookEventSchema>

export const StripeWebhookResponseSchema = v.pipe(
  v.object({
    namespaceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    appId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    customerId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
        v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
        v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      ),
    ),
    message: v.optional(v.string()),
  }),
  v.description('Stripe webhook response.'),
)

export type StripeWebhookResponse = v.InferOutput<typeof StripeWebhookResponseSchema>

export const SubjectUpsertSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description(
        'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
      ),
      v.metadata({ examples: ['customer-db-id-123'] }),
    ),
    displayName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A human-readable display name for the subject.'),
        v.metadata({ examples: ['Customer Name'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.any())),
        v.description('Metadata for the subject.'),
        v.metadata({ examples: [{ hubspotId: '123456' }] }),
      ),
    ),
    currentPeriodStart: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start of the current period for the subject.'),
        v.metadata({ examples: ['2023-01-01T00:00:00Z'], deprecated: true }),
      ),
    ),
    currentPeriodEnd: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end of the current period for the subject.'),
        v.metadata({ examples: ['2023-02-01T00:00:00Z'], deprecated: true }),
      ),
    ),
    stripeCustomerId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The Stripe customer ID for the subject.'),
        v.metadata({ examples: ['cus_JMOlctsKV8'], deprecated: true }),
      ),
    ),
  }),
  v.description(
    'A subject is a unique identifier for a user or entity.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
  ),
  v.metadata({
    examples: [
      {
        key: 'customer-id',
        displayName: 'Customer Name',
        metadata: { hubspotId: '123456' },
        stripeCustomerId: 'cus_JMOlctsKV8',
      },
    ],
    deprecated: true,
  }),
)

export type SubjectUpsert = v.InferOutput<typeof SubjectUpsertSchema>

export const SubscriptionAddonTimelineSegmentSchema = v.pipe(
  v.object({
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The quantity of the add-on for the given period.'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
  }),
  v.description('A subscription add-on event.'),
)

export type SubscriptionAddonTimelineSegment = v.InferOutput<
  typeof SubscriptionAddonTimelineSegmentSchema
>

export const SubscriptionAddonRateCardSchema = v.pipe(
  v.object({
    rateCard: v.pipe(RateCardSchema, v.description('The rate card.')),
    affectedSubscriptionItemIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      ),
      v.description('The IDs of the subscription items that this rate card belongs to.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('A rate card for a subscription add-on.'),
)

export type SubscriptionAddonRateCard = v.InferOutput<typeof SubscriptionAddonRateCardSchema>

export const SubscriptionAddonSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    addon: v.pipe(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.description('The ID of the add-on.'),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        key: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A semi-unique identifier for the resource.'),
          v.metadata({ readOnly: true }),
        ),
        version: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description('The version of the Add-on which templates this instance.'),
          v.metadata({ readOnly: true }),
        ),
        instanceType: v.pipe(
          AddonInstanceTypeSchema,
          v.description('The instance type of the add-on.'),
          v.metadata({ readOnly: true }),
        ),
      }),
      v.description('Partially populated add-on properties.'),
    ),
    quantityAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('For which point in time the quantity was resolved to.'),
      v.metadata({ examples: ['2025-01-05T00:00:00Z'], readOnly: true }),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The quantity of the add-on. Always 1 for single instance add-ons.'),
      v.metadata({ examples: [1] }),
    ),
    timeline: v.pipe(
      v.array(SubscriptionAddonTimelineSegmentSchema),
      v.description('The timeline of the add-on. The returned periods are sorted and continuous.'),
      v.metadata({
        examples: [
          [
            { quantity: 1, activeFrom: '2025-01-01T00:00:00Z', activeTo: '2025-01-02T00:00:00Z' },
            { quantity: 0, activeFrom: '2025-01-02T00:00:00Z', activeTo: '2025-01-03T00:00:00Z' },
            { quantity: 1, activeFrom: '2025-01-03T00:00:00Z' },
          ],
        ],
        readOnly: true,
      }),
    ),
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The ID of the subscription.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    rateCards: v.pipe(
      v.array(SubscriptionAddonRateCardSchema),
      v.description('The rate cards of the add-on.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description(
    'A subscription add-on, represents concrete instances of an add-on for a given subscription.',
  ),
)

export type SubscriptionAddon = v.InferOutput<typeof SubscriptionAddonSchema>

export const SubscriptionAddonCreateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The quantity of the add-on. Always 1 for single instance add-ons.'),
      v.metadata({ examples: [1] }),
    ),
    timing: v.pipe(
      SubscriptionTimingSchema,
      v.description(
        'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
      ),
    ),
    addon: v.pipe(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.description('The ID of the add-on.'),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
      v.description('The add-on to create.'),
    ),
  }),
  v.description('A subscription add-on create body.'),
)

export type SubscriptionAddonCreate = v.InferOutput<typeof SubscriptionAddonCreateSchema>

export const SubscriptionAddonUpdateSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
      metadata: v.pipe(
        v.nullable(MetadataSchema),
        v.description('Additional metadata for the resource.'),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The quantity of the add-on. Always 1 for single instance add-ons.'),
        v.metadata({ examples: [1] }),
      ),
      timing: v.pipe(
        SubscriptionTimingSchema,
        v.description(
          'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
        ),
      ),
    }),
  ),
  v.description('Resource create or update operation model.'),
)

export type SubscriptionAddonUpdate = v.InferOutput<typeof SubscriptionAddonUpdateSchema>

export const SubscriptionAlignmentSchema = v.pipe(
  v.partial(
    v.object({
      billablesMustAlign: v.pipe(
        v.boolean(),
        v.description(
          "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
        ),
        v.metadata({ deprecated: true }),
      ),
      currentAlignedBillingPeriod: v.pipe(
        PeriodSchema,
        v.description(
          'The current billing period. Only has value if the subscription is aligned and active.',
        ),
      ),
    }),
  ),
  v.description('Alignment details enriched with the current billing period.'),
)

export type SubscriptionAlignment = v.InferOutput<typeof SubscriptionAlignmentSchema>

export const SubscriptionErrorExtensionsSchema = v.pipe(
  v.object({ validationErrors: v.array(ErrorExtensionSchema) }),
  v.description('Error extensions for the Subscription Errors.'),
)

export type SubscriptionErrorExtensions = v.InferOutput<typeof SubscriptionErrorExtensionsSchema>

export const SubscriptionBadRequestErrorResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.pipe(v.string(), v.url()), 'about:blank'),
      v.description('Type contains a URI that identifies the problem type.'),
      v.metadata({ examples: ['about:blank'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('A a short, human-readable summary of the problem type.'),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    status: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(400), v.maxValue(599)),
        v.description(
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    detail: v.pipe(
      v.string(),
      v.description('A human-readable explanation specific to this occurrence of the problem.'),
      v.metadata({ examples: ['The request body must be a JSON object.'] }),
    ),
    instance: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('A URI reference that identifies the specific occurrence of the problem.'),
      v.metadata({ examples: ['urn:request:local/JMOlctsKV8-000001'] }),
    ),
    extensions: v.optional(
      v.pipe(
        SubscriptionErrorExtensionsSchema,
        v.description('Additional properties specific to the problem type may be present.'),
      ),
    ),
  }),
  v.description(
    'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
  ),
)

export type SubscriptionBadRequestErrorResponse = v.InferOutput<
  typeof SubscriptionBadRequestErrorResponseSchema
>

export const SubscriptionChangeSchema = v.pipe(
  v.union([PlanSubscriptionChangeSchema, CustomSubscriptionChangeSchema]),
  v.description('Change a subscription.'),
)

export type SubscriptionChange = v.InferOutput<typeof SubscriptionChangeSchema>

export const SubscriptionItemIncludedSchema = v.pipe(
  v.object({
    feature: v.pipe(FeatureSchema, v.description('The feature the customer is entitled to use.')),
    entitlement: v.optional(
      v.pipe(EntitlementSchema, v.description('The entitlement of the Subscription Item.')),
    ),
  }),
  v.description('Included contents like Entitlement, or the Feature.'),
)

export type SubscriptionItemIncluded = v.InferOutput<typeof SubscriptionItemIncludedSchema>

export const SubscriptionItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description(
        'The identifier of the RateCard.\nSubscriptionItem/RateCard can be identified, it has a reference:\n\n1. If a Feature is associated with the SubscriptionItem, it is identified by the Feature\n1.1 It can be an ID reference, for an exact version of the Feature (Features can change across versions)\n1.2 It can be a Key reference, which always refers to the latest (active or inactive) version of a Feature\n\n2. If a Feature is not associated with the SubscriptionItem, it is referenced by the Price\n\nWe say "referenced by the Price" regardless of how a price itself is referenced, it colloquially makes sense to say "paying the same price for the same thing". In practice this should be derived from what\'s printed on the invoice line-item.',
      ),
    ),
    currency: v.optional(
      v.pipe(
        CurrencyCodeOrCustomSchema,
        v.description(
          "The materialized currency of the item's rate card. Present for priced items.",
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    featureKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description("The feature's key (if present)."),
      ),
    ),
    billingCadence: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
      ),
      v.description(
        'The billing cadence of the rate card.\nWhen null, the rate card is a one-time purchase.',
      ),
    ),
    price: v.pipe(
      v.nullable(RateCardUsageBasedPriceSchema),
      v.description('The price of the rate card.\nWhen null, the feature or service is free.'),
      v.metadata({ examples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }] }),
    ),
    discounts: v.optional(
      v.pipe(DiscountsSchema, v.description('The discounts applied to the rate card.')),
    ),
    included: v.optional(
      v.pipe(
        SubscriptionItemIncludedSchema,
        v.description('Describes what access is gained via the SubscriptionItem'),
      ),
    ),
    taxConfig: v.optional(
      v.pipe(
        TaxConfigSchema,
        v.description(
          'The tax config of the Subscription Item.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
        ),
      ),
    ),
  }),
  v.description(
    'The actual contents of the Subscription, what the user gets, what they pay, etc...',
  ),
)

export type SubscriptionItem = v.InferOutput<typeof SubscriptionItemSchema>

export const SubscriptionPhaseExpandedSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A locally unique identifier for the resource.'),
    ),
    discounts: v.optional(v.pipe(DiscountsSchema, v.description('The discounts on the plan.'))),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time from which the phase is active.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The until which the Phase is active.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    items: v.pipe(
      v.array(SubscriptionItemSchema),
      v.description(
        'The items of the phase. The structure is flattened to better conform to the Plan API.\nThe timelines are flattened according to the following rules:\n- for the current phase, the `items` contains only the active item for each key\n- for past phases, the `items` contains only the last item for each key\n- for future phases, the `items` contains only the first version of the item for each key',
      ),
    ),
    itemTimelines: v.pipe(
      v.record(v.string(), v.array(SubscriptionItemSchema)),
      v.description(
        'Includes all versions of the items on each key, including all edits, scheduled changes, etc...',
      ),
    ),
  }),
  v.description('Expanded subscription phase'),
)

export type SubscriptionPhaseExpanded = v.InferOutput<typeof SubscriptionPhaseExpandedSchema>

export const SubscriptionExpandedSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The cadence start of the resource.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The cadence end of the resource.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        AnnotationsSchema,
        v.description('Set of key-value pairs managed by the system. Cannot be modified by user.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    status: v.pipe(
      SubscriptionStatusSchema,
      v.description('The status of the subscription.'),
      v.metadata({ readOnly: true }),
    ),
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The customer ID of the subscription.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    plan: v.optional(v.pipe(PlanReferenceSchema, v.description('The plan of the subscription.'))),
    currency: v.pipe(
      v.optional(CurrencyCodeSchema, 'USD'),
      v.description('The fiat currency in which the subscription is invoiced.'),
    ),
    costBasisMode: v.pipe(
      v.optional(SubscriptionCostBasisModeSchema, 'dynamic'),
      v.description(
        'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
      ),
      v.metadata({ readOnly: true }),
    ),
    costBasisPins: v.pipe(
      v.array(SubscriptionCostBasisPinSchema),
      v.description('Cost bases pinned to custom-currency pairs for this subscription.'),
      v.metadata({ readOnly: true }),
    ),
    billingCadence: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.description(
        'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      ),
      v.metadata({ examples: ['P1M'], readOnly: true }),
    ),
    proRatingConfig: v.pipe(
      v.optional(ProRatingConfigSchema, { enabled: true, mode: 'prorate_prices' }),
      v.description('The pro-rating configuration for the subscriptions.'),
      v.metadata({ readOnly: true }),
    ),
    billingAnchor: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The normalizedbilling anchor of the subscription.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    billingStartsAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    settlementMode: v.pipe(
      v.optional(BillingSettlementModeSchema, 'credit_then_invoice'),
      v.description(
        'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      ),
      v.metadata({ readOnly: true }),
    ),
    alignment: v.optional(
      v.pipe(
        SubscriptionAlignmentSchema,
        v.description('Alignment details enriched with the current billing period.'),
      ),
    ),
    phases: v.pipe(
      v.array(SubscriptionPhaseExpandedSchema),
      v.description('The phases of the subscription.'),
    ),
  }),
  v.description('Expanded subscription'),
)

export type SubscriptionExpanded = v.InferOutput<typeof SubscriptionExpandedSchema>

export const SubscriptionChangeResponseBodySchema = v.pipe(
  v.object({
    current: v.pipe(
      SubscriptionSchema,
      v.description('The current subscription before the change.'),
    ),
    next: v.pipe(
      SubscriptionExpandedSchema,
      v.description('The new state of the subscription after the change.'),
    ),
  }),
  v.description('Response body for subscription change.'),
)

export type SubscriptionChangeResponseBody = v.InferOutput<
  typeof SubscriptionChangeResponseBodySchema
>

export const SubscriptionConflictErrorResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.pipe(v.string(), v.url()), 'about:blank'),
      v.description('Type contains a URI that identifies the problem type.'),
      v.metadata({ examples: ['about:blank'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('A a short, human-readable summary of the problem type.'),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    status: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(400), v.maxValue(599)),
        v.description(
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    detail: v.pipe(
      v.string(),
      v.description('A human-readable explanation specific to this occurrence of the problem.'),
      v.metadata({ examples: ['The request body must be a JSON object.'] }),
    ),
    instance: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('A URI reference that identifies the specific occurrence of the problem.'),
      v.metadata({ examples: ['urn:request:local/JMOlctsKV8-000001'] }),
    ),
    extensions: v.optional(
      v.pipe(
        SubscriptionErrorExtensionsSchema,
        v.description('Additional properties specific to the problem type may be present.'),
      ),
    ),
  }),
  v.description(
    'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
  ),
)

export type SubscriptionConflictErrorResponse = v.InferOutput<
  typeof SubscriptionConflictErrorResponseSchema
>

export const SubscriptionCreateSchema = v.pipe(
  v.union([PlanSubscriptionCreateSchema, CustomSubscriptionCreateSchema]),
  v.description('Create a subscription.'),
)

export type SubscriptionCreate = v.InferOutput<typeof SubscriptionCreateSchema>

export const SubscriptionEditOperationSchema = v.pipe(
  v.union([
    v.intersect([EditSubscriptionAddItemSchema, v.object({ op: v.literal('add_item') })]),
    v.intersect([EditSubscriptionRemoveItemSchema, v.object({ op: v.literal('remove_item') })]),
    v.intersect([EditSubscriptionAddPhaseSchema, v.object({ op: v.literal('add_phase') })]),
    v.intersect([EditSubscriptionRemovePhaseSchema, v.object({ op: v.literal('remove_phase') })]),
    v.intersect([EditSubscriptionStretchPhaseSchema, v.object({ op: v.literal('stretch_phase') })]),
    v.intersect([
      EditSubscriptionUnscheduleEditSchema,
      v.object({ op: v.literal('unschedule_edit') }),
    ]),
  ]),
  v.description('The operation to be performed on the subscription.'),
)

export type SubscriptionEditOperation = v.InferOutput<typeof SubscriptionEditOperationSchema>

export const SubscriptionEditSchema = v.pipe(
  v.object({
    customizations: v.pipe(
      v.pipe(v.array(SubscriptionEditOperationSchema), v.maxLength(100)),
      v.description(
        'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
      ),
    ),
    timing: v.optional(
      v.pipe(
        SubscriptionTimingSchema,
        v.description(
          'Whether the billing period should be restarted.Timing configuration to allow for the changes to take effect at different times.',
        ),
      ),
    ),
  }),
  v.description('Subscription edit input.'),
)

export type SubscriptionEdit = v.InferOutput<typeof SubscriptionEditSchema>

export const SubscriptionPaginatedResponseSchema = v.pipe(
  v.object({
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items.'),
      v.metadata({ examples: [500] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page index.'),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of items per page.'),
      v.metadata({ examples: [100] }),
    ),
    items: v.pipe(v.array(SubscriptionSchema), v.description('The items in the current page.')),
  }),
  v.description('Paginated response'),
)

export type SubscriptionPaginatedResponse = v.InferOutput<
  typeof SubscriptionPaginatedResponseSchema
>

export const SubscriptionPhaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('A unique identifier for the resource.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'], readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Optional description of the resource. Maximum 1024 characters.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(MetadataSchema), v.description('Additional metadata for the resource.')),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was created.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the resource was last updated.'),
      v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of when the resource was permanently deleted.'),
        v.metadata({ examples: ['2024-01-01T01:01:01.001Z'], readOnly: true }),
      ),
    ),
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A locally unique identifier for the resource.'),
    ),
    discounts: v.optional(v.pipe(DiscountsSchema, v.description('The discounts on the plan.'))),
    activeFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time from which the phase is active.'),
      v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
    ),
    activeTo: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The until which the Phase is active.'),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
  }),
  v.description('Subscription phase, analogous to plan phases.'),
)

export type SubscriptionPhase = v.InferOutput<typeof SubscriptionPhaseSchema>

export const ULIDOrExternalKeySchema = v.pipe(
  v.union([
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('ExternalKey is a looser version of key.'),
    ),
  ]),
  v.description(
    'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
  ),
)

export type ULIDOrExternalKey = v.InferOutput<typeof ULIDOrExternalKeySchema>

export const UnauthorizedProblemResponseSchema = v.pipe(
  UnexpectedProblemResponseSchema,
  v.description(
    'The request has not been applied because it lacks valid authentication credentials for the target resource.',
  ),
)

export type UnauthorizedProblemResponse = v.InferOutput<typeof UnauthorizedProblemResponseSchema>

export const ValidationErrorProblemResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.pipe(v.string(), v.url()), 'about:blank'),
      v.description('Type contains a URI that identifies the problem type.'),
      v.metadata({ examples: ['about:blank'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('A a short, human-readable summary of the problem type.'),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    status: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(400), v.maxValue(599)),
        v.description(
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    detail: v.pipe(
      v.string(),
      v.description('A human-readable explanation specific to this occurrence of the problem.'),
      v.metadata({ examples: ['The request body must be a JSON object.'] }),
    ),
    instance: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('A URI reference that identifies the specific occurrence of the problem.'),
      v.metadata({ examples: ['urn:request:local/JMOlctsKV8-000001'] }),
    ),
    extensions: v.optional(
      v.pipe(
        v.partial(v.object({ validationErrors: v.array(ValidationErrorSchema) })),
        v.description('Validation issues.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('A BadRequestError with a validationErrors extension.'),
)

export type ValidationErrorProblemResponse = v.InferOutput<
  typeof ValidationErrorProblemResponseSchema
>

export const VoidInvoiceLineDiscardActionSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('discard'), v.description('The action to take on the line item.')),
  }),
  v.description(
    'VoidInvoiceLineDiscardAction describes how to handle the voidied line item in the invoice.',
  ),
)

export type VoidInvoiceLineDiscardAction = v.InferOutput<typeof VoidInvoiceLineDiscardActionSchema>

export const VoidInvoiceLinePendingActionCreateSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('pending'), v.description('The action to take on the line item.')),
    nextInvoiceAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
  }),
  v.description(
    'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
  ),
)

export type VoidInvoiceLinePendingActionCreate = v.InferOutput<
  typeof VoidInvoiceLinePendingActionCreateSchema
>

export const VoidInvoiceLineActionCreateSchema = v.pipe(
  v.union([
    v.intersect([VoidInvoiceLineDiscardActionSchema, v.object({ type: v.literal('discard') })]),
    v.intersect([
      VoidInvoiceLinePendingActionCreateSchema,
      v.object({ type: v.literal('pending') }),
    ]),
  ]),
  v.description(
    'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  ),
)

export type VoidInvoiceLineActionCreate = v.InferOutput<typeof VoidInvoiceLineActionCreateSchema>

export const VoidInvoiceActionCreateSchema = v.pipe(
  v.object({
    percentage: v.pipe(
      PercentageSchema,
      v.description(
        'How much of the total line items to be voided? (e.g. 100% means all charges are voided)',
      ),
    ),
    action: v.pipe(
      VoidInvoiceLineActionCreateSchema,
      v.description('The action to take on the line items.'),
    ),
  }),
  v.description('InvoiceVoidAction describes how to handle the voided line items.'),
)

export type VoidInvoiceActionCreate = v.InferOutput<typeof VoidInvoiceActionCreateSchema>

export const VoidInvoiceLinePendingActionCreateItemSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('pending'), v.description('The action to take on the line item.')),
    nextInvoiceAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
  }),
  v.description(
    'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
  ),
)

export type VoidInvoiceLinePendingActionCreateItem = v.InferOutput<
  typeof VoidInvoiceLinePendingActionCreateItemSchema
>

export const VoidInvoiceLineActionCreateItemSchema = v.pipe(
  v.union([
    v.intersect([VoidInvoiceLineDiscardActionSchema, v.object({ type: v.literal('discard') })]),
    v.intersect([
      VoidInvoiceLinePendingActionCreateItemSchema,
      v.object({ type: v.literal('pending') }),
    ]),
  ]),
  v.description(
    'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  ),
)

export type VoidInvoiceLineActionCreateItem = v.InferOutput<
  typeof VoidInvoiceLineActionCreateItemSchema
>

export const VoidInvoiceActionCreateItemSchema = v.pipe(
  v.object({
    percentage: v.pipe(
      PercentageSchema,
      v.description(
        'How much of the total line items to be voided? (e.g. 100% means all charges are voided)',
      ),
    ),
    action: v.pipe(
      VoidInvoiceLineActionCreateItemSchema,
      v.description('The action to take on the line items.'),
    ),
  }),
  v.description('InvoiceVoidAction describes how to handle the voided line items.'),
)

export type VoidInvoiceActionCreateItem = v.InferOutput<typeof VoidInvoiceActionCreateItemSchema>

export const VoidInvoiceActionLineOverrideSchema = v.pipe(
  v.object({
    lineId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('The line item ID to override.'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    action: v.pipe(
      VoidInvoiceActionCreateItemSchema,
      v.description('The action to take on the line item.'),
    ),
  }),
  v.description(
    'VoidInvoiceLineOverride describes how to handle a specific line item in the invoice when voiding.',
  ),
)

export type VoidInvoiceActionLineOverride = v.InferOutput<
  typeof VoidInvoiceActionLineOverrideSchema
>

export const VoidInvoiceActionInputSchema = v.pipe(
  v.object({
    action: v.pipe(
      VoidInvoiceActionCreateSchema,
      v.description('The action to take on the voided line items.'),
    ),
    reason: v.pipe(v.string(), v.description('The reason for voiding the invoice.')),
    overrides: v.optional(
      v.pipe(
        v.nullable(v.array(VoidInvoiceActionLineOverrideSchema)),
        v.description(
          'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
        ),
      ),
    ),
  }),
  v.description('Request to void an invoice'),
)

export type VoidInvoiceActionInput = v.InferOutput<typeof VoidInvoiceActionInputSchema>

export const VoidInvoiceLineActionTypeSchema = v.pipe(
  v.picklist(['discard', 'pending']),
  v.description(
    'VoidInvoiceLineActionType describes how to handle the voidied line item in the invoice.',
  ),
)

export type VoidInvoiceLineActionType = v.InferOutput<typeof VoidInvoiceLineActionTypeSchema>

export const WindowedBalanceHistorySchema = v.pipe(
  v.object({
    windowedHistory: v.pipe(
      v.array(BalanceHistoryWindowSchema),
      v.description(
        'The windowed balance history.\n- It only returns rows for windows where there was usage.\n- The windows are inclusive at their start and exclusive at their end.\n- The last window may be smaller than the window size and is inclusive at both ends.',
      ),
    ),
    burndownHistory: v.pipe(
      v.array(GrantBurnDownHistorySegmentSchema),
      v.description('Grant burndown history.'),
    ),
  }),
  v.description('The windowed balance history.'),
)

export type WindowedBalanceHistory = v.InferOutput<typeof WindowedBalanceHistorySchema>

export const AddonOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const AddonOrderByOrderingOrderByParamsSchema = AddonOrderBySchema
export const BillingProfileCustomerOverrideOrderByOrderingOrderParamsSchema = v.optional(
  SortOrderSchema,
  'ASC',
)
export const BillingProfileCustomerOverrideOrderByOrderingOrderByParamsSchema =
  BillingProfileCustomerOverrideOrderBySchema
export const BillingProfileListCustomerOverridesParamsBillingProfileParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  ),
)
export const BillingProfileListCustomerOverridesParamsCustomerIdParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  ),
)
export const BillingProfileListCustomerOverridesParamsCustomerKeyParamsSchema = v.string()
export const BillingProfileListCustomerOverridesParamsCustomerNameParamsSchema = v.string()
export const BillingProfileListCustomerOverridesParamsCustomerPrimaryEmailParamsSchema = v.string()
export const BillingProfileListCustomerOverridesParamsCustomersWithoutPinnedProfileParamsSchema =
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  )
export const BillingProfileListCustomerOverridesParamsExpandParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(BillingProfileCustomerOverrideExpandSchema),
)
export const BillingProfileListCustomerOverridesParamsIncludeAllCustomersParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const BillingProfileOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const BillingProfileOrderByOrderingOrderByParamsSchema = BillingProfileOrderBySchema
export const CursorPaginationCursorParamsSchema = v.string()
export const CursorPaginationLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const CustomerOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const CustomerOrderByOrderingOrderByParamsSchema = CustomerOrderBySchema
export const CustomerSubscriptionOrderByOrderingOrderParamsSchema = v.optional(
  SortOrderSchema,
  'ASC',
)
export const CustomerSubscriptionOrderByOrderingOrderByParamsSchema =
  CustomerSubscriptionOrderBySchema
export const EntitlementOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const EntitlementOrderByOrderingOrderByParamsSchema = EntitlementOrderBySchema
export const FeatureOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const FeatureOrderByOrderingOrderByParamsSchema = FeatureOrderBySchema
export const GrantOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const GrantOrderByOrderingOrderByParamsSchema = GrantOrderBySchema
export const InvoiceListParamsCreatedAfterParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)
export const InvoiceListParamsCreatedBeforeParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)
export const InvoiceListParamsCustomersParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  ),
)
export const InvoiceListParamsExpandParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(InvoiceExpandSchema),
)
export const InvoiceListParamsExtendedStatusesParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const InvoiceListParamsIncludeDeletedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const InvoiceListParamsIssuedAfterParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)
export const InvoiceListParamsIssuedBeforeParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)
export const InvoiceListParamsPeriodStartAfterParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)
export const InvoiceListParamsPeriodStartBeforeParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)
export const InvoiceListParamsStatusesParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(InvoiceStatusSchema),
)
export const InvoiceOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const InvoiceOrderByOrderingOrderByParamsSchema = InvoiceOrderBySchema
export const LimitOffsetLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const LimitOffsetOffsetParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const MarketplaceApiKeyInstallRequestTypeParamsSchema = AppTypeSchema
export const MarketplaceInstallRequestTypeParamsSchema = AppTypeSchema
export const MarketplaceOAuth2InstallAuthorizeRequestTypeParamsSchema = AppTypeSchema
export const MeterOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const MeterOrderByOrderingOrderByParamsSchema = MeterOrderBySchema
export const MeterQueryClientIdParamsSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)
export const MeterQueryFilterCustomerIdParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
  v.maxLength(100),
)
export const MeterQueryFilterGroupByParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
    const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : input
  }),
  v.record(v.string(), v.string()),
)
export const MeterQueryFromParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)
export const MeterQueryGroupByParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const MeterQuerySubjectParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const MeterQueryToParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
)
export const MeterQueryWindowSizeParamsSchema = WindowSizeSchema
export const MeterQueryWindowTimeZoneParamsSchema = v.optional(v.string(), 'UTC')
export const NotificationChannelOrderByOrderingOrderParamsSchema = v.optional(
  SortOrderSchema,
  'ASC',
)
export const NotificationChannelOrderByOrderingOrderByParamsSchema =
  NotificationChannelOrderBySchema
export const NotificationEventOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const NotificationEventOrderByOrderingOrderByParamsSchema = NotificationEventOrderBySchema
export const NotificationRuleOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const NotificationRuleOrderByOrderingOrderByParamsSchema = NotificationRuleOrderBySchema
export const OAuth2AuthorizationCodeGrantErrorParamsErrorParamsSchema =
  OAuth2AuthorizationCodeGrantErrorTypeSchema
export const OAuth2AuthorizationCodeGrantErrorParamsErrorDescriptionParamsSchema = v.string()
export const OAuth2AuthorizationCodeGrantErrorParamsErrorUriParamsSchema = v.string()
export const OAuth2AuthorizationCodeGrantSuccessParamsCodeParamsSchema = v.string()
export const OAuth2AuthorizationCodeGrantSuccessParamsStateParamsSchema = v.string()
export const PaginationPageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const PaginationPageSizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const PlanAddonOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const PlanAddonOrderByOrderingOrderByParamsSchema = PlanAddonOrderBySchema
export const PlanOrderByOrderingOrderParamsSchema = v.optional(SortOrderSchema, 'ASC')
export const PlanOrderByOrderingOrderByParamsSchema = PlanOrderBySchema
export const ListCustomerAppDataParamsTypeParamsSchema = AppTypeSchema
export const QueryCustomerGetParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(CustomerExpandSchema),
)
export const QueryCustomerListExpandParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(CustomerExpandSchema),
)
export const QueryCustomerListIncludeDeletedParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const QueryCustomerListKeyParamsSchema = v.string()
export const QueryCustomerListNameParamsSchema = v.string()
export const QueryCustomerListPlanKeyParamsSchema = v.string()
export const QueryCustomerListPrimaryEmailParamsSchema = v.string()
export const QueryCustomerListSubjectParamsSchema = v.string()
export const QueryMeterListIncludeDeletedParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)

export const PortalTokenAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description: 'Consumer portal token.',
}

export const getApiV1AddonsHandler = defineHandler({
  query: v.object({
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('A key is a unique string that is used to identify a resource.'),
          ),
        ),
      ),
    ),
    keyVersion: v.optional(
      v.record(
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AddonStatusSchema),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CurrencyCodeSchema),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(AddonOrderBySchema),
  }),
  response: AddonPaginatedResponseSchema,
})

export const postApiV1AddonsHandler = defineHandler({
  json: AddonCreateSchema,
  response: AddonSchema,
})

export const getApiV1AddonsAddonIdHandler = defineHandler({
  param: v.object({
    addonId: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.object({
    includeLatest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: AddonSchema,
})

export const putApiV1AddonsAddonIdHandler = defineHandler({
  param: v.object({
    addonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: AddonReplaceUpdateSchema,
  response: AddonSchema,
})

export const deleteApiV1AddonsAddonIdHandler = defineHandler({
  param: v.object({
    addonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const postApiV1AddonsAddonIdArchiveHandler = defineHandler({
  param: v.object({
    addonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: AddonSchema,
})

export const postApiV1AddonsAddonIdPublishHandler = defineHandler({
  param: v.object({
    addonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: AddonSchema,
})

export const getApiV1AppsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: AppPaginatedResponseSchema,
})

export const postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: CustomInvoicingDraftSynchronizedRequestSchema,
})

export const postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: CustomInvoicingFinalizedRequestSchema,
})

export const postApiV1AppsCustomInvoicingInvoiceIdPaymentStatusHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: CustomInvoicingUpdatePaymentStatusRequestSchema,
})

export const getApiV1AppsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: AppSchema,
})

export const putApiV1AppsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: AppReplaceUpdateSchema,
  response: AppSchema,
})

export const deleteApiV1AppsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const putApiV1AppsIdStripeApiKeyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: StripeAPIKeyInputSchema,
})

export const postApiV1AppsIdStripeWebhookHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: StripeWebhookEventSchema,
  response: StripeWebhookResponseSchema,
})

export const getApiV1BillingCustomersHandler = defineHandler({
  query: v.object({
    billingProfile: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    customersWithoutPinnedProfile: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeAllCustomers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    customerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    customerName: v.optional(v.string()),
    customerKey: v.optional(v.string()),
    customerPrimaryEmail: v.optional(v.string()),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BillingProfileCustomerOverrideExpandSchema),
      ),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(BillingProfileCustomerOverrideOrderBySchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema,
})

export const getApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BillingProfileCustomerOverrideExpandSchema),
      ),
    }),
  ),
  response: BillingProfileCustomerOverrideWithDetailsSchema,
})

export const putApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: BillingProfileCustomerOverrideCreateSchema,
  response: BillingProfileCustomerOverrideWithDetailsSchema,
})

export const deleteApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const postApiV1BillingCustomersCustomerIdInvoicesPendingLinesHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: InvoicePendingLineCreateInputSchema,
  response: InvoicePendingLineCreateResponseSchema,
})

export const postApiV1BillingCustomersCustomerIdInvoicesSimulateHandler = defineHandler({
  param: v.object({
    customerId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: InvoiceSimulationInputSchema,
  response: InvoiceSchema,
})

export const getApiV1BillingInvoicesHandler = defineHandler({
  query: v.object({
    statuses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(InvoiceStatusSchema),
      ),
    ),
    extendedStatuses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    issuedAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    issuedBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    periodStartAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    periodStartBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(InvoiceExpandSchema),
      ),
    ),
    customers: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(InvoiceOrderBySchema),
  }),
  response: InvoicePaginatedResponseSchema,
})

export const postApiV1BillingInvoicesInvoiceHandler = defineHandler({
  json: InvoicePendingLinesActionInputSchema,
  response: v.array(InvoiceSchema),
})

export const getApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  query: v.object({
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(InvoiceExpandSchema),
      ),
      ['lines'],
    ),
    includeDeletedLines: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: InvoiceSchema,
})

export const putApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: InvoiceReplaceUpdateSchema,
  response: InvoiceSchema,
})

export const deleteApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const postApiV1BillingInvoicesInvoiceIdAdvanceHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdApproveHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdRetryHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdTaxesRecalculateHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdVoidHandler = defineHandler({
  param: v.object({
    invoiceId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: VoidInvoiceActionInputSchema,
  response: InvoiceSchema,
})

export const getApiV1BillingProfilesHandler = defineHandler({
  query: v.object({
    includeArchived: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BillingProfileExpandSchema),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(BillingProfileOrderBySchema),
  }),
  response: BillingProfilePaginatedResponseSchema,
})

export const postApiV1BillingProfilesHandler = defineHandler({
  json: BillingProfileCreateSchema,
  response: BillingProfileSchema,
})

export const getApiV1BillingProfilesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BillingProfileExpandSchema),
      ),
    }),
  ),
  response: BillingProfileSchema,
})

export const putApiV1BillingProfilesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: BillingProfileReplaceUpdateWithWorkflowSchema,
  response: BillingProfileSchema,
})

export const deleteApiV1BillingProfilesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const getApiV1CustomersHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(CustomerOrderBySchema),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    key: v.optional(v.string()),
    name: v.optional(v.string()),
    primaryEmail: v.optional(v.string()),
    subject: v.optional(v.string()),
    planKey: v.optional(v.string()),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CustomerExpandSchema),
      ),
    ),
  }),
  response: CustomerPaginatedResponseSchema,
})

export const postApiV1CustomersHandler = defineHandler({
  json: CustomerCreateSchema,
  response: CustomerSchema,
})

export const getApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CustomerExpandSchema),
      ),
    }),
  ),
  response: CustomerSchema,
})

export const putApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: CustomerReplaceUpdateSchema,
  response: CustomerSchema,
})

export const deleteApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
})

export const getApiV1CustomersCustomerIdOrKeyAccessHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  response: CustomerAccessSchema,
})

export const getApiV1CustomersCustomerIdOrKeyAppsHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    type: v.optional(AppTypeSchema),
  }),
  response: CustomerAppDataPaginatedResponseSchema,
})

export const putApiV1CustomersCustomerIdOrKeyAppsHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: v.array(CustomerAppDataCreateOrUpdateItemSchema),
  response: v.array(CustomerAppDataSchema),
})

export const deleteApiV1CustomersCustomerIdOrKeyAppsAppIdHandler = defineHandler({
  param: v.object({
    customerIdOrKey: ULIDOrExternalKeySchema,
    appId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueHandler = defineHandler({
  param: v.object({
    customerIdOrKey: ULIDOrExternalKeySchema,
    featureKey: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  response: EntitlementValueSchema,
})

export const getApiV1CustomersCustomerIdOrKeyStripeHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  response: StripeCustomerAppDataSchema,
})

export const putApiV1CustomersCustomerIdOrKeyStripeHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: StripeCustomerAppDataBaseSchema,
  response: StripeCustomerAppDataSchema,
})

export const postApiV1CustomersCustomerIdOrKeyStripePortalHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: CreateStripeCustomerPortalSessionParamsSchema,
  response: StripeCustomerPortalSessionSchema,
})

export const getApiV1CustomersCustomerIdOrKeySubscriptionsHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  query: v.object({
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SubscriptionStatusSchema),
      ),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(CustomerSubscriptionOrderBySchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: SubscriptionPaginatedResponseSchema,
})

export const getApiV1DebugMetricsHandler = defineHandler({})

export const getApiV1EntitlementsHandler = defineHandler({
  query: v.object({
    feature: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    entitlementType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EntitlementTypeSchema),
      ),
    ),
    excludeInactive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(EntitlementOrderBySchema),
  }),
  response: ListEntitlementsResultSchema,
})

export const getApiV1EntitlementsEntitlementIdHandler = defineHandler({
  param: v.object({
    entitlementId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: EntitlementSchema,
})

export const getApiV1EventsHandler = defineHandler({
  query: v.object({
    clientId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))),
    ingestedAtFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ingestedAtTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.optional(v.string()),
    subject: v.optional(v.string()),
    customerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(IngestedEventSchema),
})

export const postApiV1EventsHandler = defineHandler({ json: IngestEventsBodySchema })

export const getApiV1FeaturesHandler = defineHandler({
  query: v.object({
    meterSlug: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    includeArchived: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(FeatureOrderBySchema),
  }),
  response: ListFeaturesResultSchema,
})

export const postApiV1FeaturesHandler = defineHandler({
  json: FeatureCreateInputsSchema,
  response: FeatureSchema,
})

export const getApiV1FeaturesFeatureIdHandler = defineHandler({
  param: v.object({ featureId: v.string() }),
  response: FeatureSchema,
})

export const deleteApiV1FeaturesFeatureIdHandler = defineHandler({
  param: v.object({ featureId: v.string() }),
})

export const getApiV1GrantsHandler = defineHandler({
  query: v.object({
    feature: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(GrantOrderBySchema),
  }),
  response: v.union([v.array(EntitlementGrantSchema), GrantPaginatedResponseSchema]),
})

export const deleteApiV1GrantsGrantIdHandler = defineHandler({
  param: v.object({ grantId: v.string() }),
  query: v.partial(
    v.object({
      at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
})

export const getApiV1InfoCurrenciesHandler = defineHandler({ response: v.array(CurrencySchema) })

export const getApiV1InfoProgressIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ProgressSchema,
})

export const getApiV1MarketplaceListingsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: MarketplaceListingPaginatedResponseSchema,
})

export const getApiV1MarketplaceListingsTypeHandler = defineHandler({
  param: v.object({ type: AppTypeSchema }),
  response: MarketplaceListingSchema,
})

export const postApiV1MarketplaceListingsTypeInstallHandler = defineHandler({
  param: v.object({ type: AppTypeSchema }),
  json: MarketplaceInstallRequestPayloadSchema,
  response: MarketplaceInstallResponseSchema,
})

export const postApiV1MarketplaceListingsTypeInstallApikeyHandler = defineHandler({
  param: v.object({ type: AppTypeSchema }),
  json: v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
        ),
      ),
    ),
    createBillingProfile: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
      ),
    ),
    apiKey: v.pipe(
      v.string(),
      v.description('The API key for the provider.\nFor example, the Stripe API key.'),
    ),
  }),
  response: MarketplaceInstallResponseSchema,
})

export const getApiV1MarketplaceListingsTypeInstallOauth2Handler = defineHandler({
  param: v.object({ type: AppTypeSchema }),
  response: ClientAppStartResponseSchema,
})

export const getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeHandler = defineHandler({
  param: v.object({ type: AppTypeSchema }),
  query: v.partial(
    v.object({
      state: v.string(),
      code: v.string(),
      error: OAuth2AuthorizationCodeGrantErrorTypeSchema,
      error_description: v.string(),
      error_uri: v.string(),
    }),
  ),
})

export const getApiV1MetersHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(MeterOrderBySchema),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(MeterSchema),
})

export const postApiV1MetersHandler = defineHandler({
  json: MeterCreateSchema,
  response: MeterSchema,
})

export const getApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: v.object({
    meterIdOrSlug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  response: MeterSchema,
})

export const putApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: v.object({
    meterIdOrSlug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  json: MeterUpdateSchema,
  response: MeterSchema,
})

export const deleteApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: v.object({
    meterIdOrSlug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
})

export const getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesHandler = defineHandler({
  param: v.object({
    meterIdOrSlug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    groupByKey: v.string(),
  }),
  query: v.partial(
    v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const getApiV1MetersMeterIdOrSlugQueryHandler = defineHandler({
  param: v.object({
    meterIdOrSlug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.object({
    clientId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))),
    from: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    windowSize: v.optional(WindowSizeSchema),
    windowTimeZone: v.optional(v.string(), 'UTC'),
    subject: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    filterCustomerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(100),
      ),
    ),
    filterGroupBy: v.optional(v.record(v.string(), v.string())),
    groupBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: MeterQueryResultSchema,
})

export const postApiV1MetersMeterIdOrSlugQueryHandler = defineHandler({
  param: v.object({
    meterIdOrSlug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  json: MeterQueryRequestSchema,
  response: MeterQueryResultSchema,
})

export const getApiV1MetersMeterIdOrSlugSubjectsHandler = defineHandler({
  param: v.object({
    meterIdOrSlug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const getApiV1NotificationChannelsHandler = defineHandler({
  query: v.object({
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeDisabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(NotificationChannelOrderBySchema),
  }),
  response: NotificationChannelPaginatedResponseSchema,
})

export const postApiV1NotificationChannelsHandler = defineHandler({
  json: NotificationChannelCreateRequestSchema,
  response: NotificationChannelSchema,
})

export const getApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: NotificationChannelSchema,
})

export const putApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: NotificationChannelCreateRequestSchema,
  response: NotificationChannelSchema,
})

export const deleteApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const getApiV1NotificationEventsHandler = defineHandler({
  query: v.object({
    from: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    feature: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    rule: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(NotificationEventOrderBySchema),
  }),
  response: NotificationEventPaginatedResponseSchema,
})

export const getApiV1NotificationEventsEventIdHandler = defineHandler({
  param: v.object({ eventId: v.string() }),
  response: NotificationEventSchema,
})

export const postApiV1NotificationEventsEventIdResendHandler = defineHandler({
  param: v.object({
    eventId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: NotificationEventResendRequestSchema,
})

export const getApiV1NotificationRulesHandler = defineHandler({
  query: v.object({
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeDisabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    feature: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
            ),
          ),
        ),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(NotificationRuleOrderBySchema),
  }),
  response: NotificationRulePaginatedResponseSchema,
})

export const postApiV1NotificationRulesHandler = defineHandler({
  json: NotificationRuleCreateRequestSchema,
  response: NotificationRuleSchema,
})

export const getApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: NotificationRuleSchema,
})

export const putApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: NotificationRuleCreateRequestSchema,
  response: NotificationRuleSchema,
})

export const deleteApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const postApiV1NotificationRulesRuleIdTestHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: NotificationEventSchema,
})

export const getApiV1PlansHandler = defineHandler({
  query: v.object({
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('A key is a unique string that is used to identify a resource.'),
          ),
        ),
      ),
    ),
    keyVersion: v.optional(
      v.record(
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(PlanStatusSchema),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CurrencyCodeSchema),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(PlanOrderBySchema),
  }),
  response: PlanPaginatedResponseSchema,
})

export const postApiV1PlansHandler = defineHandler({ json: PlanCreateSchema, response: PlanSchema })

export const postApiV1PlansPlanIdOrKeyNextHandler = defineHandler({
  param: v.object({
    planIdOrKey: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  response: PlanSchema,
})

export const getApiV1PlansPlanIdHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.object({
    includeLatest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PlanSchema,
})

export const putApiV1PlansPlanIdHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: PlanReplaceUpdateSchema,
  response: PlanSchema,
})

export const deleteApiV1PlansPlanIdHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const getApiV1PlansPlanIdAddonsHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.object({
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('A key is a unique string that is used to identify a resource.'),
          ),
        ),
      ),
    ),
    keyVersion: v.optional(
      v.record(
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(PlanAddonOrderBySchema),
  }),
  response: PlanAddonPaginatedResponseSchema,
})

export const postApiV1PlansPlanIdAddonsHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: PlanAddonCreateSchema,
  response: PlanAddonSchema,
})

export const getApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    planAddonId: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  response: PlanAddonSchema,
})

export const putApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    planAddonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: PlanAddonReplaceUpdateSchema,
  response: PlanAddonSchema,
})

export const deleteApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    planAddonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const postApiV1PlansPlanIdArchiveHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: PlanSchema,
})

export const postApiV1PlansPlanIdPublishHandler = defineHandler({
  param: v.object({
    planId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: PlanSchema,
})

export const getApiV1PortalMetersMeterSlugQueryHandler = defineHandler({
  param: v.object({
    meterSlug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.object({
    clientId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))),
    from: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    windowSize: v.optional(WindowSizeSchema),
    windowTimeZone: v.optional(v.string(), 'UTC'),
    filterCustomerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(100),
      ),
    ),
    filterGroupBy: v.optional(v.record(v.string(), v.string())),
    groupBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: MeterQueryResultSchema,
})

export const getApiV1PortalTokensHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: v.array(PortalTokenSchema),
})

export const postApiV1PortalTokensHandler = defineHandler({
  json: PortalTokenSchema,
  response: PortalTokenSchema,
})

export const postApiV1PortalTokensInvalidateHandler = defineHandler({
  json: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Invalidate a portal token by ID.')),
      subject: v.pipe(v.string(), v.description('Invalidate all portal tokens for a subject.')),
    }),
  ),
})

export const postApiV1StripeCheckoutSessionsHandler = defineHandler({
  json: CreateStripeCheckoutSessionRequestSchema,
  response: CreateStripeCheckoutSessionResultSchema,
})

export const getApiV1SubjectsHandler = defineHandler({ response: v.array(SubjectSchema) })

export const postApiV1SubjectsHandler = defineHandler({
  json: v.array(SubjectUpsertSchema),
  response: v.array(SubjectSchema),
})

export const getApiV1SubjectsSubjectIdOrKeyHandler = defineHandler({
  param: v.object({ subjectIdOrKey: v.string() }),
  response: SubjectSchema,
})

export const deleteApiV1SubjectsSubjectIdOrKeyHandler = defineHandler({
  param: v.object({ subjectIdOrKey: v.string() }),
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsHandler = defineHandler({
  param: v.object({ subjectIdOrKey: v.string() }),
  query: v.object({
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(EntitlementSchema),
})

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsHandler = defineHandler({
  param: v.object({ subjectIdOrKey: v.string() }),
  json: EntitlementCreateInputsSchema,
  response: EntitlementSchema,
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: v.object({ subjectIdOrKey: v.string(), entitlementIdOrFeatureKey: v.string() }),
    query: v.object({
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      orderBy: v.optional(GrantOrderBySchema, 'updatedAt'),
    }),
    response: v.array(EntitlementGrantSchema),
  })

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: v.object({ subjectIdOrKey: v.string(), entitlementIdOrFeatureKey: v.string() }),
    json: EntitlementGrantCreateInputSchema,
    response: EntitlementGrantSchema,
  })

export const putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler =
  defineHandler({
    param: v.object({ subjectIdOrKey: v.string(), entitlementIdOrFeatureKey: v.string() }),
    json: EntitlementCreateInputsSchema,
    response: EntitlementSchema,
  })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler =
  defineHandler({
    param: v.object({ subjectIdOrKey: v.string(), entitlementIdOrFeatureKey: v.string() }),
    query: v.partial(
      v.object({
        time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    response: EntitlementValueSchema,
  })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler = defineHandler({
  param: v.object({ subjectIdOrKey: v.string(), entitlementId: v.string() }),
  response: EntitlementSchema,
})

export const deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler = defineHandler({
  param: v.object({ subjectIdOrKey: v.string(), entitlementId: v.string() }),
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryHandler = defineHandler({
  param: v.object({ subjectIdOrKey: v.string(), entitlementId: v.string() }),
  query: v.object({
    from: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
    windowSize: WindowSizeSchema,
    windowTimeZone: v.optional(v.string(), 'UTC'),
  }),
  response: WindowedBalanceHistorySchema,
})

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetHandler = defineHandler({
  param: v.object({ subjectIdOrKey: v.string(), entitlementId: v.string() }),
  json: ResetEntitlementUsageInputSchema,
})

export const postApiV1SubscriptionsHandler = defineHandler({
  json: SubscriptionCreateSchema,
  response: SubscriptionSchema,
})

export const getApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  query: v.partial(
    v.object({
      at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  response: SubscriptionExpandedSchema,
})

export const deleteApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
})

export const patchApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: SubscriptionEditSchema,
  response: SubscriptionSchema,
})

export const getApiV1SubscriptionsSubscriptionIdAddonsHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: v.array(SubscriptionAddonSchema),
})

export const postApiV1SubscriptionsSubscriptionIdAddonsHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: SubscriptionAddonCreateSchema,
  response: SubscriptionAddonSchema,
})

export const getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    subscriptionAddonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: SubscriptionAddonSchema,
})

export const patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
    subscriptionAddonId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: SubscriptionAddonUpdateSchema,
  response: SubscriptionAddonSchema,
})

export const postApiV1SubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: v.partial(
    v.object({
      timing: v.pipe(
        SubscriptionTimingSchema,
        v.description('If not provided the subscription is canceled immediately.'),
      ),
    }),
  ),
  response: SubscriptionSchema,
})

export const postApiV1SubscriptionsSubscriptionIdChangeHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: SubscriptionChangeSchema,
  response: SubscriptionChangeResponseBodySchema,
})

export const postApiV1SubscriptionsSubscriptionIdMigrateHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  json: v.object({
    timing: v.pipe(
      v.optional(SubscriptionTimingSchema, 'immediate'),
      v.description(
        'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
      ),
    ),
    targetVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
        ),
      ),
    ),
    startingPhase: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
        ),
      ),
    ),
    billingAnchor: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
        ),
        v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    ),
  }),
  response: SubscriptionChangeResponseBodySchema,
})

export const postApiV1SubscriptionsSubscriptionIdRestoreHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: SubscriptionSchema,
})

export const postApiV1SubscriptionsSubscriptionIdUnscheduleCancelationHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: SubscriptionSchema,
})

export const getApiV2CustomersCustomerIdOrKeyEntitlementsHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  query: v.object({
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(EntitlementOrderBySchema),
  }),
  response: EntitlementV2PaginatedResponseSchema,
})

export const postApiV2CustomersCustomerIdOrKeyEntitlementsHandler = defineHandler({
  param: v.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: EntitlementV2CreateInputsSchema,
  response: EntitlementV2Schema,
})

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler =
  defineHandler({
    param: v.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
    response: EntitlementV2Schema,
  })

export const deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler =
  defineHandler({
    param: v.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: v.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
    query: v.object({
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      order: v.optional(SortOrderSchema, 'ASC'),
      orderBy: v.optional(GrantOrderBySchema),
    }),
    response: GrantV2PaginatedResponseSchema,
  })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: v.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
    json: EntitlementGrantCreateInputV2Schema,
    response: EntitlementGrantV2Schema,
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryHandler =
  defineHandler({
    param: v.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
    query: v.object({
      from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      ),
      windowSize: WindowSizeSchema,
      windowTimeZone: v.optional(v.string(), 'UTC'),
    }),
    response: WindowedBalanceHistorySchema,
  })

export const putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler =
  defineHandler({
    param: v.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
    }),
    json: EntitlementV2CreateInputsSchema,
    response: EntitlementV2Schema,
  })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetHandler =
  defineHandler({
    param: v.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
    json: ResetEntitlementUsageInputSchema,
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler =
  defineHandler({
    param: v.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
    }),
    query: v.partial(
      v.object({
        time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    response: EntitlementValueV2Schema,
  })

export const getApiV2EntitlementsHandler = defineHandler({
  query: v.object({
    feature: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    customerKeys: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    customerIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    entitlementType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EntitlementTypeSchema),
      ),
    ),
    excludeInactive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(EntitlementOrderBySchema),
  }),
  response: EntitlementV2PaginatedResponseSchema,
})

export const getApiV2EntitlementsEntitlementIdHandler = defineHandler({
  param: v.object({
    entitlementId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
      v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    ),
  }),
  response: EntitlementV2Schema,
})

export const getApiV2EventsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    clientId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))),
  }),
  response: IngestedEventCursorPaginatedResponseSchema,
})

export const getApiV2GrantsHandler = defineHandler({
  query: v.object({
    feature: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    customer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ULIDOrExternalKeySchema),
      ),
    ),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(SortOrderSchema, 'ASC'),
    orderBy: v.optional(GrantOrderBySchema),
  }),
  response: GrantV2PaginatedResponseSchema,
})
