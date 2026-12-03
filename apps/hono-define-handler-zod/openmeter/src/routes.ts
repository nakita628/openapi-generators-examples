import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MetadataSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'Set of key-value pairs.\nMetadata can be used to store additional information about a resource.',
    examples: [{ externalId: '019142cc-a016-796a-8113-1a942fecd26d' }],
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const AnnotationsSchema = z
  .record(z.string(), z.any())
  .meta({
    description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
    examples: [{ externalId: '019142cc-a016-796a-8113-1a942fecd26d' }],
  })

export type Annotations = z.infer<typeof AnnotationsSchema>

export const AddonInstanceTypeSchema = z
  .enum(['single', 'multiple'])
  .meta({
    description:
      'The instanceType of the add-on.\nSingle instance add-ons can be added to subscription only once while add-ons with multiple type can be added more then once.',
  })

export type AddonInstanceType = z.infer<typeof AddonInstanceTypeSchema>

export const CurrencyCodeSchema = z
  .string()
  .regex(/^[A-Z]{3}$/)
  .length(3)
  .meta({
    description:
      'Three-letter [ISO4217](https://www.iso.org/iso-4217-currency-codes.html) currency code.\nCustom three-letter currency codes are also supported for convenience.',
    examples: ['USD'],
  })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const AddonStatusSchema = z
  .enum(['draft', 'active', 'archived'])
  .meta({
    description:
      'The status of the add-on defined by the effectiveFrom and effectiveTo properties.',
  })

export type AddonStatus = z.infer<typeof AddonStatusSchema>

export const RateCardMeteredEntitlementSchema = z
  .object({
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    type: z.literal('metered'),
    isSoftLimit: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      })
      .exactOptional(),
    issueAfterReset: z
      .number()
      .min(0)
      .meta({
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      })
      .exactOptional(),
    issueAfterResetPriority: z
      .int()
      .min(1)
      .max(255)
      .default(1)
      .meta({ description: 'Defines the grant priority for the default grant.' })
      .exactOptional(),
    preserveOverageAtReset: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      })
      .exactOptional(),
    usagePeriod: z.iso
      .duration()
      .meta({
        description:
          'The interval of the metered entitlement.\nDefaults to the billing cadence of the rate card.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The entitlement template with a metered entitlement.' })

export type RateCardMeteredEntitlement = z.infer<typeof RateCardMeteredEntitlementSchema>

export const RateCardStaticEntitlementSchema = z
  .object({
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    type: z.literal('static'),
    config: z
      .string()
      .meta({
        description:
          'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
        examples: ['{ "integrations": ["github"] }'],
      }),
  })
  .meta({ description: 'Entitlement template of a static entitlement.' })

export type RateCardStaticEntitlement = z.infer<typeof RateCardStaticEntitlementSchema>

export const RateCardBooleanEntitlementSchema = z
  .object({
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    type: z.literal('boolean'),
  })
  .meta({ description: 'Entitlement template of a boolean entitlement.' })

export type RateCardBooleanEntitlement = z.infer<typeof RateCardBooleanEntitlementSchema>

export const RateCardEntitlementSchema = z
  .xor([
    z.intersection(RateCardMeteredEntitlementSchema, z.object({ type: z.literal('metered') })),
    z.intersection(RateCardStaticEntitlementSchema, z.object({ type: z.literal('static') })),
    z.intersection(RateCardBooleanEntitlementSchema, z.object({ type: z.literal('boolean') })),
  ])
  .meta({
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  })

export type RateCardEntitlement = z.infer<typeof RateCardEntitlementSchema>

export const TaxBehaviorSchema = z
  .enum(['inclusive', 'exclusive'])
  .meta({
    description:
      'Tax behavior.\n\nThis enum is used to specify whether tax is included in the price or excluded from the price.',
  })

export type TaxBehavior = z.infer<typeof TaxBehaviorSchema>

export const StripeTaxConfigSchema = z
  .object({
    code: z
      .string()
      .regex(/^txcd_\d{8}$/)
      .meta({
        description: 'Product tax code.\n\nSee: https://docs.stripe.com/tax/tax-codes',
        examples: ['txcd_10000000'],
      }),
  })
  .meta({ description: 'The tax config for Stripe.' })

export type StripeTaxConfig = z.infer<typeof StripeTaxConfigSchema>

export const CustomInvoicingTaxConfigSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Tax code.\n\nThe tax code should be interpreted by the custom invoicing provider.',
      }),
  })
  .meta({ description: 'Custom invoicing tax config.' })

export type CustomInvoicingTaxConfig = z.infer<typeof CustomInvoicingTaxConfigSchema>

export const TaxConfigSchema = z
  .object({
    behavior: TaxBehaviorSchema.meta({
      description:
        "Tax behavior.\n\nIf not specified the billing profile is used to determine the tax behavior.\nIf not specified in the billing profile, the provider's default behavior is used.",
    }).exactOptional(),
    stripe: StripeTaxConfigSchema.meta({
      description: 'Stripe tax config.',
      deprecated: true,
    }).exactOptional(),
    customInvoicing: CustomInvoicingTaxConfigSchema.meta({
      description: 'Custom invoicing tax config.',
      deprecated: true,
    }).exactOptional(),
    taxCodeId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'Tax code reference.\n\nWhen both `taxCodeId` and `stripe.code` are provided, `taxCodeId` takes precedence:\nthe referenced tax code entity is used and `stripe.code` is ignored.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of provider specific tax configs.' })

export type TaxConfig = z.infer<typeof TaxConfigSchema>

export const NumericSchema = z
  .string()
  .regex(/^\-?[0-9]+(\.[0-9]+)?$/)
  .meta({ description: 'Numeric represents an arbitrary precision number.' })

export type Numeric = z.infer<typeof NumericSchema>

export const PricePaymentTermSchema = z
  .enum(['in_advance', 'in_arrears'])
  .meta({ description: 'The payment term of a flat price.\nOne of: in_advance or in_arrears.' })

export type PricePaymentTerm = z.infer<typeof PricePaymentTermSchema>

export const FlatPriceWithPaymentTermSchema = z
  .object({
    type: z.literal('flat').meta({ description: 'The type of the price.' }),
    amount: NumericSchema.meta({ description: 'The amount of the flat price.' }),
    paymentTerm: PricePaymentTermSchema.default('in_advance')
      .meta({ description: 'The payment term of the flat price.\nDefaults to in advance.' })
      .exactOptional(),
  })
  .meta({ description: 'Flat price with payment term.' })

export type FlatPriceWithPaymentTerm = z.infer<typeof FlatPriceWithPaymentTermSchema>

export const PercentageSchema = z
  .number()
  .meta({
    description: 'Numeric representation of a percentage\n\n50% is represented as 50',
    examples: [50],
  })

export type Percentage = z.infer<typeof PercentageSchema>

export const DiscountPercentageSchema = z
  .object({ percentage: PercentageSchema.meta({ description: 'The percentage of the discount.' }) })
  .meta({ description: 'Percentage discount.' })

export type DiscountPercentage = z.infer<typeof DiscountPercentageSchema>

export const DiscountUsageSchema = z
  .object({
    quantity: NumericSchema.meta({
      description: 'The quantity of the usage discount.\n\nMust be positive.',
    }),
  })
  .meta({
    description:
      'Usage discount.\n\nUsage discount means that the first N items are free. From billing perspective\nthis means that any usage on a specific feature is considered 0 until this discount\nis exhausted.',
  })

export type DiscountUsage = z.infer<typeof DiscountUsageSchema>

export const DiscountsSchema = z
  .object({
    percentage: DiscountPercentageSchema.meta({
      description: 'The percentage discount.',
    }).exactOptional(),
    usage: DiscountUsageSchema.meta({ description: 'The usage discount.' }).exactOptional(),
  })
  .meta({ description: 'Discount by type on a price' })

export type Discounts = z.infer<typeof DiscountsSchema>

export const RateCardFlatFeeSchema = z
  .object({
    type: z.literal('flat_fee').meta({ description: 'The type of the RateCard.' }),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A semi-unique identifier for the resource.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The feature the customer is entitled to use.' })
      .exactOptional(),
    entitlementTemplate: RateCardEntitlementSchema.meta({
      description: 'The entitlement of the rate card.\nOnly available when featureKey is set.',
    }).exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description:
        'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }).exactOptional(),
    billingCadence: z.iso
      .duration()
      .nullable()
      .meta({
        description:
          'The billing cadence of the rate card.\nWhen null it means it is a one time fee.',
      }),
    price: FlatPriceWithPaymentTermSchema.nullable().meta({
      description: 'The price of the rate card.\nWhen null, the feature or service is free.',
      examples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }],
    }),
    discounts: DiscountsSchema.meta({
      description:
        'The discount of the rate card. For flat fee rate cards only percentage discounts are supported.\nOnly available when price is set.',
    }).exactOptional(),
  })
  .meta({ description: 'A flat fee rate card defines a one-time purchase or a recurring fee.' })

export type RateCardFlatFee = z.infer<typeof RateCardFlatFeeSchema>

export const UnitPriceWithCommitmentsSchema = z
  .object({
    type: z.literal('unit').meta({ description: 'The type of the price.' }),
    amount: NumericSchema.meta({ description: 'The amount of the unit price.' }),
    minimumAmount: NumericSchema.meta({
      description: 'The customer is committed to spend at least the amount.',
    }).exactOptional(),
    maximumAmount: NumericSchema.meta({
      description: 'The customer is limited to spend at most the amount.',
    }).exactOptional(),
  })
  .meta({ description: 'Unit price with spend commitments.' })

export type UnitPriceWithCommitments = z.infer<typeof UnitPriceWithCommitmentsSchema>

export const TieredPriceModeSchema = z
  .enum(['volume', 'graduated'])
  .meta({ description: 'The mode of the tiered price.' })

export type TieredPriceMode = z.infer<typeof TieredPriceModeSchema>

export const FlatPriceSchema = z
  .object({
    type: z.literal('flat').meta({ description: 'The type of the price.' }),
    amount: NumericSchema.meta({ description: 'The amount of the flat price.' }),
  })
  .meta({ description: 'Flat price.' })

export type FlatPrice = z.infer<typeof FlatPriceSchema>

export const UnitPriceSchema = z
  .object({
    type: z.literal('unit').meta({ description: 'The type of the price.' }),
    amount: NumericSchema.meta({ description: 'The amount of the unit price.' }),
  })
  .meta({ description: 'Unit price.' })

export type UnitPrice = z.infer<typeof UnitPriceSchema>

export const PriceTierSchema = z
  .object({
    upToAmount: NumericSchema.meta({
      description:
        'Up to and including to this quantity will be contained in the tier.\nIf null, the tier is open-ended.',
    }).exactOptional(),
    flatPrice: FlatPriceSchema.nullable().meta({
      description: 'The flat price component of the tier.',
    }),
    unitPrice: UnitPriceSchema.nullable().meta({
      description: 'The unit price component of the tier.',
    }),
  })
  .meta({ description: 'A price tier.\nAt least one price component is required in each tier.' })

export type PriceTier = z.infer<typeof PriceTierSchema>

export const TieredPriceWithCommitmentsSchema = z
  .object({
    type: z
      .literal('tiered')
      .meta({ description: 'The type of the price.\n\nOne of: flat, unit, or tiered.' }),
    mode: TieredPriceModeSchema.meta({
      description:
        'Defines if the tiering mode is volume-based or graduated:\n- In `volume`-based tiering, the maximum quantity within a period determines the per unit price.\n- In `graduated` tiering, pricing can change as the quantity grows.',
    }),
    tiers: z
      .array(PriceTierSchema)
      .min(1)
      .meta({
        description:
          'The tiers of the tiered price.\nAt least one price component is required in each tier.',
      }),
    minimumAmount: NumericSchema.meta({
      description: 'The customer is committed to spend at least the amount.',
    }).exactOptional(),
    maximumAmount: NumericSchema.meta({
      description: 'The customer is limited to spend at most the amount.',
    }).exactOptional(),
  })
  .meta({ description: 'Tiered price with spend commitments.' })

export type TieredPriceWithCommitments = z.infer<typeof TieredPriceWithCommitmentsSchema>

export const DynamicPriceWithCommitmentsSchema = z
  .object({
    type: z.literal('dynamic').meta({ description: 'The type of the price.' }),
    multiplier: NumericSchema.default('1')
      .meta({
        description:
          'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
      })
      .exactOptional(),
    minimumAmount: NumericSchema.meta({
      description: 'The customer is committed to spend at least the amount.',
    }).exactOptional(),
    maximumAmount: NumericSchema.meta({
      description: 'The customer is limited to spend at most the amount.',
    }).exactOptional(),
  })
  .meta({ description: 'Dynamic price with spend commitments.' })

export type DynamicPriceWithCommitments = z.infer<typeof DynamicPriceWithCommitmentsSchema>

export const PackagePriceWithCommitmentsSchema = z
  .object({
    type: z.literal('package').meta({ description: 'The type of the price.' }),
    amount: NumericSchema.meta({ description: 'The price of one package.' }),
    quantityPerPackage: NumericSchema.meta({ description: 'The quantity per package.' }),
    minimumAmount: NumericSchema.meta({
      description: 'The customer is committed to spend at least the amount.',
    }).exactOptional(),
    maximumAmount: NumericSchema.meta({
      description: 'The customer is limited to spend at most the amount.',
    }).exactOptional(),
  })
  .meta({ description: 'Package price with spend commitments.' })

export type PackagePriceWithCommitments = z.infer<typeof PackagePriceWithCommitmentsSchema>

export const RateCardUsageBasedPriceSchema = z
  .xor([
    z.intersection(FlatPriceWithPaymentTermSchema, z.object({ type: z.literal('flat') })),
    z.intersection(UnitPriceWithCommitmentsSchema, z.object({ type: z.literal('unit') })),
    z.intersection(TieredPriceWithCommitmentsSchema, z.object({ type: z.literal('tiered') })),
    z.intersection(DynamicPriceWithCommitmentsSchema, z.object({ type: z.literal('dynamic') })),
    z.intersection(PackagePriceWithCommitmentsSchema, z.object({ type: z.literal('package') })),
  ])
  .meta({ description: 'The price of the usage based rate card.' })

export type RateCardUsageBasedPrice = z.infer<typeof RateCardUsageBasedPriceSchema>

export const RateCardUsageBasedSchema = z
  .object({
    type: z.literal('usage_based').meta({ description: 'The type of the RateCard.' }),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A semi-unique identifier for the resource.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The feature the customer is entitled to use.' })
      .exactOptional(),
    entitlementTemplate: RateCardEntitlementSchema.meta({
      description: 'The entitlement of the rate card.\nOnly available when featureKey is set.',
    }).exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description:
        'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }).exactOptional(),
    billingCadence: z.iso.duration().meta({ description: 'The billing cadence of the rate card.' }),
    price: RateCardUsageBasedPriceSchema.nullable().meta({
      description: 'The price of the rate card.\nWhen null, the feature or service is free.',
    }),
    discounts: DiscountsSchema.meta({
      description:
        'The discounts of the rate card.\n\nFlat fee rate cards only support percentage discounts.',
    }).exactOptional(),
  })
  .meta({ description: 'A usage-based rate card defines a price based on usage.' })

export type RateCardUsageBased = z.infer<typeof RateCardUsageBasedSchema>

export const RateCardSchema = z
  .xor([
    z.intersection(RateCardFlatFeeSchema, z.object({ type: z.literal('flat_fee') })),
    z.intersection(RateCardUsageBasedSchema, z.object({ type: z.literal('usage_based') })),
  ])
  .meta({ description: 'A rate card defines the pricing and entitlement of a feature or service.' })

export type RateCard = z.infer<typeof RateCardSchema>

export const ValidationErrorSchema = z
  .object({
    field: z
      .string()
      .meta({
        description: 'The path to the field.',
        examples: ['addons/pro/ratecards/token/featureKey'],
        readOnly: true,
      }),
    code: z
      .string()
      .meta({
        description: 'The machine readable description of the error.',
        examples: ['invalid_feature_key'],
        readOnly: true,
      }),
    message: z
      .string()
      .meta({
        description: 'The human readable description of the error.',
        examples: ['not found feature by key'],
        readOnly: true,
      }),
    attributes: AnnotationsSchema.meta({
      description: 'Additional attributes.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Validation errors providing detailed description of the issue.' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const AddonSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A semi-unique identifier for the resource.' }),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    version: z
      .int()
      .min(1)
      .default(1)
      .meta({
        description: 'Version of the add-on. Incremented when the add-on is updated.',
        readOnly: true,
      }),
    instanceType: AddonInstanceTypeSchema.meta({
      description: 'The instanceType of the add-ons. Can be "single" or "multiple".',
    }),
    currency: CurrencyCodeSchema.default('USD').meta({
      description: 'The currency code of the add-on.',
    }),
    effectiveFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the add-on becomes effective. When not specified, the add-on is a draft.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    effectiveTo: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the add-on is no longer effective. When not specified, the add-on is effective indefinitely.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    status: AddonStatusSchema.meta({
      description:
        'The status of the add-on.\nComputed based on the effective start and end dates:\n- draft = no effectiveFrom\n- active = effectiveFrom <= now < effectiveTo\n- archived  = effectiveTo <= now',
      readOnly: true,
    }),
    rateCards: z.array(RateCardSchema).meta({ description: 'The rate cards of the add-on.' }),
    validationErrors: z
      .array(ValidationErrorSchema)
      .nullable()
      .meta({ description: 'List of validation errors.', readOnly: true }),
  })
  .meta({
    description:
      'Add-on allows extending subscriptions with compatible plans with additional ratecards.',
  })

export type Addon = z.infer<typeof AddonSchema>

export const AddonCreateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A semi-unique identifier for the resource.' }),
    instanceType: AddonInstanceTypeSchema.meta({
      description: 'The instanceType of the add-ons. Can be "single" or "multiple".',
    }),
    currency: CurrencyCodeSchema.default('USD').meta({
      description: 'The currency code of the add-on.',
    }),
    rateCards: z.array(RateCardSchema).meta({ description: 'The rate cards of the add-on.' }),
  })
  .meta({ description: 'Resource create operation model.' })

export type AddonCreate = z.infer<typeof AddonCreateSchema>

export const AddonOrderBySchema = z
  .enum(['id', 'key', 'version', 'created_at', 'updated_at'])
  .meta({ description: 'Order by options for add-ons.' })

export type AddonOrderBy = z.infer<typeof AddonOrderBySchema>

export const AddonPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(AddonSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type AddonPaginatedResponse = z.infer<typeof AddonPaginatedResponseSchema>

export const AddonReplaceUpdateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    instanceType: AddonInstanceTypeSchema.meta({
      description: 'The instanceType of the add-ons. Can be "single" or "multiple".',
    }),
    rateCards: z.array(RateCardSchema).meta({ description: 'The rate cards of the add-on.' }),
  })
  .meta({ description: 'Resource update operation model.' })

export type AddonReplaceUpdate = z.infer<typeof AddonReplaceUpdateSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .length(2)
  .meta({
    description:
      '[ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 country code.\nCustom two-letter country codes are also supported for convenience.',
    examples: ['US'],
  })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const AddressSchema = z
  .object({
    country: CountryCodeSchema.meta({
      description:
        'Country code in [ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 format.',
    }).exactOptional(),
    postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
    state: z.string().meta({ description: 'State or province.' }).exactOptional(),
    city: z.string().meta({ description: 'City.' }).exactOptional(),
    line1: z.string().meta({ description: 'First line of the address.' }).exactOptional(),
    line2: z.string().meta({ description: 'Second line of the address.' }).exactOptional(),
    phoneNumber: z.string().meta({ description: 'Phone number.' }).exactOptional(),
  })
  .meta({ description: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AlignmentSchema = z
  .object({
    billablesMustAlign: z
      .boolean()
      .meta({
        description:
          "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Alignment configuration for a plan or subscription.', deprecated: true })

export type Alignment = z.infer<typeof AlignmentSchema>

export const AppTypeSchema = z
  .enum(['stripe', 'sandbox', 'custom_invoicing'])
  .meta({ description: 'Type of the app.' })

export type AppType = z.infer<typeof AppTypeSchema>

export const AppCapabilityTypeSchema = z
  .enum(['reportUsage', 'reportEvents', 'calculateTax', 'invoiceCustomers', 'collectPayments'])
  .meta({ description: 'App capability type.' })

export type AppCapabilityType = z.infer<typeof AppCapabilityTypeSchema>

export const AppCapabilitySchema = z
  .object({
    type: AppCapabilityTypeSchema.meta({ description: 'The capability type.' }),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'Key' }),
    name: z.string().meta({ description: 'The capability name.' }),
    description: z.string().meta({ description: 'The capability description.' }),
  })
  .meta({
    description:
      "App capability.\n\nCapabilities only exist in config so they don't extend the Resource model.",
    examples: [
      {
        type: 'collectPayments',
        key: 'stripe_collect_payment',
        name: 'Collect Payments',
        description:
          "Stripe payments collects outstanding revenue with Stripe customer's default payment method.",
      },
    ],
  })

export type AppCapability = z.infer<typeof AppCapabilitySchema>

export const InstallMethodSchema = z
  .enum(['with_oauth2', 'with_api_key', 'no_credentials_required'])
  .meta({ description: 'Install method of the application.' })

export type InstallMethod = z.infer<typeof InstallMethodSchema>

export const MarketplaceListingSchema = z
  .object({
    type: AppTypeSchema.meta({ description: "The app's type" }),
    name: z.string().meta({ description: "The app's name." }),
    description: z.string().meta({ description: "The app's description." }),
    capabilities: z.array(AppCapabilitySchema).meta({ description: "The app's capabilities." }),
    installMethods: z
      .array(InstallMethodSchema)
      .meta({ description: 'Install methods.\n\nList of methods to install the app.' }),
  })
  .meta({
    description:
      "A marketplace listing.\nRepresent an available app in the app marketplace that can be installed to the organization.\n\nMarketplace apps only exist in config so they don't extend the Resource model.",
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
  })

export type MarketplaceListing = z.infer<typeof MarketplaceListingSchema>

export const AppStatusSchema = z
  .enum(['ready', 'unauthorized'])
  .meta({ description: 'App installed status.' })

export type AppStatus = z.infer<typeof AppStatusSchema>

export const StripeAppSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    listing: MarketplaceListingSchema.meta({
      description: 'The marketplace listing that this installed app is based on.',
      readOnly: true,
    }),
    status: AppStatusSchema.meta({ description: 'Status of the app connection.', readOnly: true }),
    type: z.literal('stripe').meta({ description: "The app's type is Stripe." }),
    stripeAccountId: z.string().meta({ description: 'The Stripe account ID.', readOnly: true }),
    livemode: z
      .boolean()
      .meta({ description: 'Livemode, true if the app is in production mode.', readOnly: true }),
    maskedAPIKey: z
      .string()
      .meta({
        description: 'The masked API key.\nOnly shows the first 8 and last 3 characters.',
        readOnly: true,
      }),
  })
  .meta({
    description: 'A installed Stripe app object.',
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
  })

export type StripeApp = z.infer<typeof StripeAppSchema>

export const SandboxAppSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    listing: MarketplaceListingSchema.meta({
      description: 'The marketplace listing that this installed app is based on.',
      readOnly: true,
    }),
    status: AppStatusSchema.meta({ description: 'Status of the app connection.', readOnly: true }),
    type: z.literal('sandbox').meta({ description: "The app's type is Sandbox." }),
  })
  .meta({
    description:
      'Sandbox app can be used for testing OpenMeter features.\n\nThe app is not creating anything in external systems, thus it is safe to use for\nverifying OpenMeter features.',
  })

export type SandboxApp = z.infer<typeof SandboxAppSchema>

export const CustomInvoicingAppSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    listing: MarketplaceListingSchema.meta({
      description: 'The marketplace listing that this installed app is based on.',
      readOnly: true,
    }),
    status: AppStatusSchema.meta({ description: 'Status of the app connection.', readOnly: true }),
    type: z.literal('custom_invoicing').meta({ description: "The app's type is CustomInvoicing." }),
    enableDraftSyncHook: z
      .boolean()
      .meta({
        description:
          'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
      }),
    enableIssuingSyncHook: z
      .boolean()
      .meta({
        description:
          'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
      }),
  })
  .meta({
    description:
      'Custom Invoicing app can be used for interface with any invoicing or payment system.\n\nThis app provides ways to manipulate invoices and payments, however the integration\nmust rely on Notifications API to get notified about invoice changes.',
  })

export type CustomInvoicingApp = z.infer<typeof CustomInvoicingAppSchema>

export const AppSchema = z
  .xor([
    z.intersection(StripeAppSchema, z.object({ type: z.literal('stripe') })),
    z.intersection(SandboxAppSchema, z.object({ type: z.literal('sandbox') })),
    z.intersection(CustomInvoicingAppSchema, z.object({ type: z.literal('custom_invoicing') })),
  ])
  .meta({ description: 'App.\nOne of: stripe' })

export type App = z.infer<typeof AppSchema>

export const AppBaseSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    listing: MarketplaceListingSchema.meta({
      description: 'The marketplace listing that this installed app is based on.',
      readOnly: true,
    }),
    status: AppStatusSchema.meta({ description: 'Status of the app connection.', readOnly: true }),
  })
  .meta({
    description:
      'Abstract base model for installed apps.\n\nRepresent an app installed to the organization.\nThis is an actual instance, with its own configuration and credentials.',
  })

export type AppBase = z.infer<typeof AppBaseSchema>

export const AppPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(AppSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type AppPaginatedResponse = z.infer<typeof AppPaginatedResponseSchema>

export const StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    listing: MarketplaceListingSchema.meta({
      description: 'The marketplace listing that this installed app is based on.',
      readOnly: true,
    }),
    status: AppStatusSchema.meta({ description: 'Status of the app connection.', readOnly: true }),
    type: z.literal('stripe').meta({ description: "The app's type is Stripe." }),
    stripeAccountId: z.string().meta({ description: 'The Stripe account ID.', readOnly: true }),
    livemode: z
      .boolean()
      .meta({ description: 'Livemode, true if the app is in production mode.', readOnly: true }),
    maskedAPIKey: z
      .string()
      .meta({
        description: 'The masked API key.\nOnly shows the first 8 and last 3 characters.',
        readOnly: true,
      }),
    secretAPIKey: z.string().meta({ description: 'The Stripe API key.' }).exactOptional(),
  })
  .meta({
    description: 'A installed Stripe app object.',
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
  })

export type StripeAppReadOrCreateOrUpdateOrDeleteOrQuery = z.infer<
  typeof StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema
>

export const AppReadOrCreateOrUpdateOrDeleteOrQuerySchema = z
  .xor([
    z.intersection(
      StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
      z.object({ type: z.literal('stripe') }),
    ),
    z.intersection(SandboxAppSchema, z.object({ type: z.literal('sandbox') })),
    z.intersection(CustomInvoicingAppSchema, z.object({ type: z.literal('custom_invoicing') })),
  ])
  .meta({ description: 'App.\nOne of: stripe' })

export type AppReadOrCreateOrUpdateOrDeleteOrQuery = z.infer<
  typeof AppReadOrCreateOrUpdateOrDeleteOrQuerySchema
>

export const AppReferenceSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'The ID of the app.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  })
  .meta({
    description:
      'App reference\n\nCan be used as a short reference to an app if the full app object is not needed.',
  })

export type AppReference = z.infer<typeof AppReferenceSchema>

export const StripeAppReplaceUpdateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    type: z.literal('stripe').meta({ description: "The app's type is Stripe." }),
    secretAPIKey: z.string().meta({ description: 'The Stripe API key.' }).exactOptional(),
  })
  .meta({ description: 'Resource update operation model.' })

export type StripeAppReplaceUpdate = z.infer<typeof StripeAppReplaceUpdateSchema>

export const SandboxAppReplaceUpdateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    type: z.literal('sandbox').meta({ description: "The app's type is Sandbox." }),
  })
  .meta({ description: 'Resource update operation model.' })

export type SandboxAppReplaceUpdate = z.infer<typeof SandboxAppReplaceUpdateSchema>

export const CustomInvoicingAppReplaceUpdateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    type: z.literal('custom_invoicing').meta({ description: "The app's type is CustomInvoicing." }),
    enableDraftSyncHook: z
      .boolean()
      .meta({
        description:
          'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
      }),
    enableIssuingSyncHook: z
      .boolean()
      .meta({
        description:
          'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
      }),
  })
  .meta({ description: 'Resource update operation model.' })

export type CustomInvoicingAppReplaceUpdate = z.infer<typeof CustomInvoicingAppReplaceUpdateSchema>

export const AppReplaceUpdateSchema = z
  .xor([
    z.intersection(StripeAppReplaceUpdateSchema, z.object({ type: z.literal('stripe') })),
    z.intersection(SandboxAppReplaceUpdateSchema, z.object({ type: z.literal('sandbox') })),
    z.intersection(
      CustomInvoicingAppReplaceUpdateSchema,
      z.object({ type: z.literal('custom_invoicing') }),
    ),
  ])
  .meta({ description: 'App ReplaceUpdate Model' })

export type AppReplaceUpdate = z.infer<typeof AppReplaceUpdateSchema>

export const UnexpectedProblemResponseSchema = z
  .looseObject({
    type: z
      .url()
      .default('about:blank')
      .meta({
        description: 'Type contains a URI that identifies the problem type.',
        examples: ['about:blank'],
      }),
    title: z
      .string()
      .meta({
        description: 'A a short, human-readable summary of the problem type.',
        examples: ['Bad Request'],
      }),
    status: z
      .int()
      .min(400)
      .max(599)
      .meta({
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        examples: [400],
      })
      .exactOptional(),
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
        examples: ['The request body must be a JSON object.'],
      }),
    instance: z
      .url()
      .meta({
        description: 'A URI reference that identifies the specific occurrence of the problem.',
        examples: ['urn:request:local/JMOlctsKV8-000001'],
      }),
    extensions: z
      .record(z.string(), z.any())
      .meta({
        description: 'Additional properties specific to the problem type may be present.',
        examples: [
          {
            validationErrors: [{ code: 'validation_error', message: 'Validation error' }],
            otherAttribute: 'otherValue',
          },
        ],
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['type', 'title', 'status', 'detail', 'instance', 'extensions'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )
  .meta({
    description:
      'A Problem Details object (RFC 7807).\nAdditional properties specific to the problem type may be present.',
  })

export type UnexpectedProblemResponse = z.infer<typeof UnexpectedProblemResponseSchema>

export const BadRequestProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description:
    'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
})

export type BadRequestProblemResponse = z.infer<typeof BadRequestProblemResponseSchema>

export const PeriodSchema = z
  .object({
    from: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Period start time.', examples: ['2023-01-01T01:01:01.001Z'] }),
    to: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Period end time.', examples: ['2023-02-01T01:01:01.001Z'] }),
  })
  .meta({ description: 'A period with a start and end time.' })

export type Period = z.infer<typeof PeriodSchema>

export const BalanceHistoryWindowSchema = z
  .object({
    period: PeriodSchema,
    usage: z
      .number()
      .meta({
        description: 'The total usage of the feature in the period.',
        examples: [100],
        readOnly: true,
      }),
    balanceAtStart: z
      .number()
      .meta({
        description: 'The entitlement balance at the start of the period.',
        examples: [100],
        readOnly: true,
      }),
  })
  .meta({ description: 'The balance history window.' })

export type BalanceHistoryWindow = z.infer<typeof BalanceHistoryWindowSchema>

export const BillingCollectionAlignmentSchema = z
  .enum(['subscription', 'anchored'])
  .meta({
    description:
      'BillingCollectionAlignment specifies when the pending line items should be collected into\nan invoice.',
  })

export type BillingCollectionAlignment = z.infer<typeof BillingCollectionAlignmentSchema>

export const BillingTaxIdentificationCodeSchema = z
  .string()
  .min(1)
  .max(32)
  .meta({
    description:
      'TaxIdentificationCode is a normalized tax code shown on the original identity document.',
  })

export type BillingTaxIdentificationCode = z.infer<typeof BillingTaxIdentificationCodeSchema>

export const BillingPartyTaxIdentitySchema = z
  .object({
    code: BillingTaxIdentificationCodeSchema.meta({
      description: 'Normalized tax code shown on the original identity document.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Identity stores the details required to identify an entity for tax purposes in a specific country.',
  })

export type BillingPartyTaxIdentity = z.infer<typeof BillingPartyTaxIdentitySchema>

export const BillingPartySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the party (if available)', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'An optional unique key of the party (if available)' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Legal name or representation of the organization.' })
      .exactOptional(),
    taxId: BillingPartyTaxIdentitySchema.meta({
      description:
        "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
    }).exactOptional(),
    addresses: z
      .array(AddressSchema)
      .max(1)
      .meta({
        description: 'Regular post addresses for where information should be sent if needed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Party represents a person or business entity.' })

export type BillingParty = z.infer<typeof BillingPartySchema>

export const BillingWorkflowCollectionAlignmentSubscriptionSchema = z
  .object({ type: z.literal('subscription').meta({ description: 'The type of alignment.' }) })
  .meta({
    description:
      'BillingWorkflowCollectionAlignmentSubscription specifies the alignment for collecting the pending line items\ninto an invoice.',
  })

export type BillingWorkflowCollectionAlignmentSubscription = z.infer<
  typeof BillingWorkflowCollectionAlignmentSubscriptionSchema
>

export const RecurringPeriodIntervalEnumSchema = z
  .enum(['DAY', 'WEEK', 'MONTH', 'YEAR'])
  .meta({
    description: 'The unit of time for the interval.\nOne of: `day`, `week`, `month`, or `year`.',
  })

export type RecurringPeriodIntervalEnum = z.infer<typeof RecurringPeriodIntervalEnumSchema>

export const RecurringPeriodIntervalSchema = z
  .union([
    z
      .string()
      .regex(
        /^P(?:\d+(?:\.\d+)?Y)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?W)?(?:\d+(?:\.\d+)?D)?(?:T(?:\d+(?:\.\d+)?H)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?S)?)?$/,
      ),
    RecurringPeriodIntervalEnumSchema,
  ])
  .meta({ description: 'Period duration for the recurrence' })

export type RecurringPeriodInterval = z.infer<typeof RecurringPeriodIntervalSchema>

export const RecurringPeriodV2Schema = z
  .object({
    interval: RecurringPeriodIntervalSchema.meta({
      description:
        'The unit of time for the interval. Heuristically maps ISO duraitons to enum values or returns the ISO duration.',
    }),
    anchor: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A date-time anchor to base the recurring period on.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
  })
  .meta({ description: 'Recurring period with an interval and an anchor.' })

export type RecurringPeriodV2 = z.infer<typeof RecurringPeriodV2Schema>

export const BillingWorkflowCollectionAlignmentAnchoredSchema = z
  .object({
    type: z.literal('anchored').meta({ description: 'The type of alignment.' }),
    recurringPeriod: RecurringPeriodV2Schema.meta({
      description: 'The recurring period for the alignment.',
    }),
  })
  .meta({
    description:
      'BillingWorkflowCollectionAlignmentAnchored specifies the alignment for collecting the pending line items\ninto an invoice.',
  })

export type BillingWorkflowCollectionAlignmentAnchored = z.infer<
  typeof BillingWorkflowCollectionAlignmentAnchoredSchema
>

export const BillingWorkflowCollectionAlignmentSchema = z
  .xor([
    z.intersection(
      BillingWorkflowCollectionAlignmentSubscriptionSchema,
      z.object({ type: z.literal('subscription') }),
    ),
    z.intersection(
      BillingWorkflowCollectionAlignmentAnchoredSchema,
      z.object({ type: z.literal('anchored') }),
    ),
  ])
  .meta({
    description:
      'The alignment for collecting the pending line items into an invoice.\n\nDefaults to subscription, which means that we are to create a new invoice every time the\na subscription period starts (for in advance items) or ends (for in arrears items).',
  })

export type BillingWorkflowCollectionAlignment = z.infer<
  typeof BillingWorkflowCollectionAlignmentSchema
>

export const BillingWorkflowCollectionSettingsSchema = z
  .object({
    alignment: BillingWorkflowCollectionAlignmentSchema.default({ type: 'subscription' })
      .meta({ description: 'The alignment for collecting the pending line items into an invoice.' })
      .exactOptional(),
    interval: z
      .string()
      .default('PT1H')
      .meta({
        description:
          'This grace period can be used to delay the collection of the pending line items specified in\nalignment.\n\nThis is useful, in case of multiple subscriptions having slightly different billing periods.',
        examples: ['P1D'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Workflow collection specifies how to collect the pending line items for an invoice',
  })

export type BillingWorkflowCollectionSettings = z.infer<
  typeof BillingWorkflowCollectionSettingsSchema
>

export const BillingWorkflowInvoicingSubscriptionEndProrationModeSchema = z
  .enum(['bill_full_period', 'bill_actual_period'])
  .meta({ description: 'Billing workflow subscription end proration mode.' })

export type BillingWorkflowInvoicingSubscriptionEndProrationMode = z.infer<
  typeof BillingWorkflowInvoicingSubscriptionEndProrationModeSchema
>

export const BillingWorkflowInvoicingSettingsSchema = z
  .object({
    autoAdvance: z
      .boolean()
      .default(true)
      .meta({
        description: 'Whether to automatically issue the invoice after the draftPeriod has passed.',
      })
      .exactOptional(),
    draftPeriod: z
      .string()
      .default('P0D')
      .meta({
        description: 'The period for the invoice to be kept in draft status for manual reviews.',
        examples: ['P1D'],
      })
      .exactOptional(),
    dueAfter: z
      .string()
      .default('P30D')
      .meta({
        description:
          "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
        examples: ['P30D'],
      })
      .exactOptional(),
    progressiveBilling: z
      .boolean()
      .default(true)
      .meta({ description: 'Should progressive billing be allowed for this workflow?' })
      .exactOptional(),
    subscriptionEndProrationMode:
      BillingWorkflowInvoicingSubscriptionEndProrationModeSchema.default('bill_actual_period')
        .meta({
          description: 'Controls how subscription-ending shortened service periods are billed.',
        })
        .exactOptional(),
    defaultTaxConfig: TaxConfigSchema.meta({
      description:
        "Default tax configuration to apply to the invoices.\n\nSetting a tax code (`stripe.code` / `taxCodeId`) on a profile's default tax config is\ndeprecated and can no longer be added or changed: the organization default tax code is\nused instead. Existing tax-code values may still be removed, and `behavior` remains\nfully supported.",
    }).exactOptional(),
  })
  .meta({
    description:
      'BillingWorkflowInvoicingSettings represents the invoice settings for a billing workflow',
  })

export type BillingWorkflowInvoicingSettings = z.infer<
  typeof BillingWorkflowInvoicingSettingsSchema
>

export const CollectionMethodSchema = z
  .enum(['charge_automatically', 'send_invoice'])
  .meta({
    description:
      'CollectionMethod specifies how the invoice should be collected (automatic vs manual)',
  })

export type CollectionMethod = z.infer<typeof CollectionMethodSchema>

export const BillingWorkflowPaymentSettingsSchema = z
  .object({
    collectionMethod: CollectionMethodSchema.default('charge_automatically')
      .meta({ description: 'The payment method for the invoice.' })
      .exactOptional(),
  })
  .meta({
    description:
      'BillingWorkflowPaymentSettings represents the payment settings for a billing workflow',
  })

export type BillingWorkflowPaymentSettings = z.infer<typeof BillingWorkflowPaymentSettingsSchema>

export const BillingWorkflowTaxSettingsSchema = z
  .object({
    enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Enable automatic tax calculation when tax is supported by the app.\nFor example, with Stripe Invoicing when enabled, tax is calculated via Stripe Tax.',
      })
      .exactOptional(),
    enforced: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Enforce tax calculation when tax is supported by the app.\nWhen enabled, OpenMeter will not allow to create an invoice without tax calculation.\nEnforcement is different per apps, for example, Stripe app requires customer\nto have a tax location when starting a paid subscription.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'BillingWorkflowTaxSettings represents the tax settings for a billing workflow',
  })

export type BillingWorkflowTaxSettings = z.infer<typeof BillingWorkflowTaxSettingsSchema>

export const BillingWorkflowSchema = z
  .object({
    collection: BillingWorkflowCollectionSettingsSchema.meta({
      description: 'The collection settings for this workflow',
    }).exactOptional(),
    invoicing: BillingWorkflowInvoicingSettingsSchema.meta({
      description: 'The invoicing settings for this workflow',
    }).exactOptional(),
    payment: BillingWorkflowPaymentSettingsSchema.meta({
      description: 'The payment settings for this workflow',
    }).exactOptional(),
    tax: BillingWorkflowTaxSettingsSchema.meta({
      description: 'The tax settings for this workflow',
    }).exactOptional(),
  })
  .meta({ description: 'BillingWorkflow represents the settings for a billing workflow.' })

export type BillingWorkflow = z.infer<typeof BillingWorkflowSchema>

export const BillingProfileAppsSchema = z
  .object({
    tax: AppSchema.meta({ description: 'The tax app used for this workflow', readOnly: true }),
    invoicing: AppSchema.meta({
      description: 'The invoicing app used for this workflow',
      readOnly: true,
    }),
    payment: AppSchema.meta({
      description: 'The payment app used for this workflow',
      readOnly: true,
    }),
  })
  .meta({ description: 'BillingProfileApps represents the applications used by a billing profile' })

export type BillingProfileApps = z.infer<typeof BillingProfileAppsSchema>

export const BillingProfileAppReferencesSchema = z
  .object({
    tax: AppReferenceSchema.meta({
      description: 'The tax app used for this workflow',
      readOnly: true,
    }),
    invoicing: AppReferenceSchema.meta({
      description: 'The invoicing app used for this workflow',
      readOnly: true,
    }),
    payment: AppReferenceSchema.meta({
      description: 'The payment app used for this workflow',
      readOnly: true,
    }),
  })
  .meta({
    description:
      'BillingProfileAppReferences represents the references (id, type) to the apps used by a billing profile',
  })

export type BillingProfileAppReferences = z.infer<typeof BillingProfileAppReferencesSchema>

export const BillingProfileAppsOrReferenceSchema = z
  .union([BillingProfileAppsSchema, BillingProfileAppReferencesSchema])
  .meta({
    description:
      'ProfileAppsOrReference represents the union of ProfileApps and ProfileAppReferences\nfor a billing profile.',
  })

export type BillingProfileAppsOrReference = z.infer<typeof BillingProfileAppsOrReferenceSchema>

export const BillingCustomerProfileSchema = z
  .object({
    supplier: BillingPartySchema.meta({
      description:
        'The name and contact information for the supplier this billing profile represents',
      readOnly: true,
    }),
    workflow: BillingWorkflowSchema.meta({
      description: 'The billing workflow settings for this profile',
      readOnly: true,
    }),
    apps: BillingProfileAppsOrReferenceSchema.meta({
      description:
        'The applications used by this billing profile.\n\nExpand settings govern if this includes the whole app object or just the ID references.',
      readOnly: true,
    }),
  })
  .meta({
    description:
      'Customer specific merged profile.\n\nThis profile is calculated from the customer override and the billing profile it references or the default.\n\nThus this does not have any kind of resource fields, only the calculated values.',
  })

export type BillingCustomerProfile = z.infer<typeof BillingCustomerProfileSchema>

export const BillingDiscountMetadataSchema = z
  .object({
    correlationId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Billing specific fields for product catalog discounts.' })

export type BillingDiscountMetadata = z.infer<typeof BillingDiscountMetadataSchema>

export const BillingDiscountPercentageSchema = z
  .object({
    percentage: PercentageSchema.meta({ description: 'The percentage of the discount.' }),
    correlationId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A percentage discount.' })

export type BillingDiscountPercentage = z.infer<typeof BillingDiscountPercentageSchema>

export const DiscountReasonMaximumSpendSchema = z
  .object({ type: z.literal('maximum_spend') })
  .meta({ description: 'The reason for the discount is a maximum spend.' })

export type DiscountReasonMaximumSpend = z.infer<typeof DiscountReasonMaximumSpendSchema>

export const DiscountReasonRatecardPercentageSchema = z
  .object({
    type: z.literal('ratecard_percentage'),
    percentage: PercentageSchema.meta({ description: 'The percentage of the discount.' }),
    correlationId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The reason for the discount is a ratecard percentage.' })

export type DiscountReasonRatecardPercentage = z.infer<
  typeof DiscountReasonRatecardPercentageSchema
>

export const DiscountReasonRatecardUsageSchema = z
  .object({
    type: z.literal('ratecard_usage'),
    quantity: NumericSchema.meta({
      description: 'The quantity of the usage discount.\n\nMust be positive.',
    }),
    correlationId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The reason for the discount is a ratecard usage.' })

export type DiscountReasonRatecardUsage = z.infer<typeof DiscountReasonRatecardUsageSchema>

export const BillingDiscountReasonSchema = z
  .xor([
    z.intersection(
      DiscountReasonMaximumSpendSchema,
      z.object({ type: z.literal('maximum_spend') }),
    ),
    z.intersection(
      DiscountReasonRatecardPercentageSchema,
      z.object({ type: z.literal('ratecard_percentage') }),
    ),
    z.intersection(
      DiscountReasonRatecardUsageSchema,
      z.object({ type: z.literal('ratecard_usage') }),
    ),
  ])
  .meta({ description: 'The reason for the discount.' })

export type BillingDiscountReason = z.infer<typeof BillingDiscountReasonSchema>

export const BillingDiscountUsageSchema = z
  .object({
    quantity: NumericSchema.meta({
      description: 'The quantity of the usage discount.\n\nMust be positive.',
    }),
    correlationId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A usage discount.' })

export type BillingDiscountUsage = z.infer<typeof BillingDiscountUsageSchema>

export const BillingDiscountsSchema = z
  .object({
    percentage: BillingDiscountPercentageSchema.meta({
      description: 'The percentage discount.',
    }).exactOptional(),
    usage: BillingDiscountUsageSchema.meta({ description: 'The usage discount.' }).exactOptional(),
  })
  .meta({ description: 'A discount by type.' })

export type BillingDiscounts = z.infer<typeof BillingDiscountsSchema>

export const CustomerUsageAttributionSchema = z
  .object({
    subjectKeys: z
      .array(
        z
          .string()
          .min(1)
          .meta({ description: 'SubjectKey is a key that is used to identify a subject.' }),
      )
      .min(0)
      .meta({
        description:
          'The subjects that are attributed to the customer.\nCan be empty when no subjects are associated with the customer.',
      }),
  })
  .meta({
    description:
      'Mapping to attribute metered usage to the customer.\nOne customer can have zero or more subjects,\nbut one subject can only belong to one customer.',
  })

export type CustomerUsageAttribution = z.infer<typeof CustomerUsageAttributionSchema>

export const BillingInvoiceCustomerExtendedDetailsSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the party (if available)', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'An optional unique key of the party (if available)' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Legal name or representation of the organization.' })
      .exactOptional(),
    taxId: BillingPartyTaxIdentitySchema.meta({
      description:
        "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
    }).exactOptional(),
    addresses: z
      .array(AddressSchema)
      .max(1)
      .meta({
        description: 'Regular post addresses for where information should be sent if needed.',
      })
      .exactOptional(),
    usageAttribution: CustomerUsageAttributionSchema.meta({
      description: 'Mapping to attribute metered usage to the customer',
    }),
  })
  .meta({
    description:
      'BillingInvoiceCustomerExtendedDetails is a collection of fields that are used to extend the billing party details for invoices.\n\nThese fields contain the OpenMeter specific details for the customer, that are not strictly required for the invoice itself.',
  })

export type BillingInvoiceCustomerExtendedDetails = z.infer<
  typeof BillingInvoiceCustomerExtendedDetailsSchema
>

export const BillingPartyReplaceUpdateSchema = z
  .object({
    key: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'An optional unique key of the party (if available)' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Legal name or representation of the organization.' })
      .exactOptional(),
    taxId: BillingPartyTaxIdentitySchema.meta({
      description:
        "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
    }).exactOptional(),
    addresses: z
      .array(AddressSchema)
      .max(1)
      .meta({
        description: 'Regular post addresses for where information should be sent if needed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource update operation model.' })

export type BillingPartyReplaceUpdate = z.infer<typeof BillingPartyReplaceUpdateSchema>

export const BillingProfileSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    supplier: BillingPartySchema.meta({
      description:
        'The name and contact information for the supplier this billing profile represents',
    }),
    workflow: BillingWorkflowSchema.meta({
      description: 'The billing workflow settings for this profile',
      readOnly: true,
    }),
    apps: BillingProfileAppsOrReferenceSchema.meta({
      description:
        'The applications used by this billing profile.\n\nExpand settings govern if this includes the whole app object or just the ID references.',
      readOnly: true,
    }),
    default: z.boolean().meta({ description: 'Is this the default profile?' }),
  })
  .meta({ description: 'BillingProfile represents a billing profile' })

export type BillingProfile = z.infer<typeof BillingProfileSchema>

export const BillingProfileAppsCreateSchema = z
  .object({
    tax: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The tax app used for this workflow',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    invoicing: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The invoicing app used for this workflow',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    payment: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The payment app used for this workflow',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
  })
  .meta({
    description:
      "BillingProfileAppsCreate represents the input for creating a billing profile's apps",
  })

export type BillingProfileAppsCreate = z.infer<typeof BillingProfileAppsCreateSchema>

export const BillingWorkflowCreateSchema = z
  .object({
    collection: BillingWorkflowCollectionSettingsSchema.meta({
      description: 'The collection settings for this workflow',
    }).exactOptional(),
    invoicing: BillingWorkflowInvoicingSettingsSchema.meta({
      description: 'The invoicing settings for this workflow',
    }).exactOptional(),
    payment: BillingWorkflowPaymentSettingsSchema.meta({
      description: 'The payment settings for this workflow',
    }).exactOptional(),
    tax: BillingWorkflowTaxSettingsSchema.meta({
      description: 'The tax settings for this workflow',
    }).exactOptional(),
  })
  .meta({ description: 'Resource create operation model.' })

export type BillingWorkflowCreate = z.infer<typeof BillingWorkflowCreateSchema>

export const BillingProfileCreateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    supplier: BillingPartySchema.meta({
      description:
        'The name and contact information for the supplier this billing profile represents',
    }),
    default: z.boolean().meta({ description: 'Is this the default profile?' }),
    workflow: BillingWorkflowCreateSchema.meta({
      description: 'The billing workflow settings for this profile.',
    }),
    apps: BillingProfileAppsCreateSchema.meta({
      description: 'The apps used by this billing profile.',
    }),
  })
  .meta({ description: 'BillingProfileCreate represents the input for creating a billing profile' })

export type BillingProfileCreate = z.infer<typeof BillingProfileCreateSchema>

export const BillingProfileCustomerOverrideSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    billingProfileId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The billing profile this override is associated with.\n\nIf empty the default profile is looked up dynamically.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The customer id this override is associated with.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
  })
  .meta({ description: 'Customer override values.' })

export type BillingProfileCustomerOverride = z.infer<typeof BillingProfileCustomerOverrideSchema>

export const BillingProfileCustomerOverrideCreateSchema = z
  .object({
    billingProfileId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload for creating a new or updating an existing customer override.' })

export type BillingProfileCustomerOverrideCreate = z.infer<
  typeof BillingProfileCustomerOverrideCreateSchema
>

export const BillingProfileCustomerOverrideExpandSchema = z
  .enum(['apps', 'customer'])
  .meta({ description: 'CustomerOverrideExpand specifies the parts of the profile to expand.' })

export type BillingProfileCustomerOverrideExpand = z.infer<
  typeof BillingProfileCustomerOverrideExpandSchema
>

export const BillingProfileCustomerOverrideOrderBySchema = z
  .enum(['customerId', 'customerName', 'customerKey', 'customerPrimaryEmail', 'customerCreatedAt'])
  .meta({ description: 'Order by options for customers.' })

export type BillingProfileCustomerOverrideOrderBy = z.infer<
  typeof BillingProfileCustomerOverrideOrderBySchema
>

export const SubscriptionStatusSchema = z
  .enum(['active', 'inactive', 'canceled', 'scheduled'])
  .meta({ description: 'Subscription status.' })

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>

export const PlanReferenceSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'The plan ID.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The plan key.' }),
    version: z.int().meta({ description: 'The plan version.' }),
  })
  .meta({ description: 'References an exact plan.' })

export type PlanReference = z.infer<typeof PlanReferenceSchema>

export const SubscriptionCostBasisModeSchema = z
  .enum(['dynamic', 'pinned'])
  .meta({
    description: 'Controls how custom-currency cost bases are selected for the subscription.',
  })

export type SubscriptionCostBasisMode = z.infer<typeof SubscriptionCostBasisModeSchema>

export const SubscriptionCostBasisPinSchema = z
  .object({
    customCurrencyId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The managed custom currency ID.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    invoiceCurrency: CurrencyCodeSchema.meta({
      description: 'The fiat currency in which the subscription is invoiced.',
      readOnly: true,
    }),
    costBasisId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The pinned cost basis resource ID.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
  })
  .meta({ description: 'A cost basis pinned to a custom-currency pair for the subscription.' })

export type SubscriptionCostBasisPin = z.infer<typeof SubscriptionCostBasisPinSchema>

export const ProRatingModeSchema = z
  .literal('prorate_prices')
  .meta({ description: 'Pro-rating mode options for handling billing period changes.' })

export type ProRatingMode = z.infer<typeof ProRatingModeSchema>

export const ProRatingConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether pro-rating is enabled for this plan.' }),
    mode: ProRatingModeSchema.default('prorate_prices').meta({
      description: 'How to handle pro-rating for billing period changes.',
    }),
  })
  .meta({ description: 'Configuration for pro-rating behavior.' })

export type ProRatingConfig = z.infer<typeof ProRatingConfigSchema>

export const BillingSettlementModeSchema = z
  .enum(['credit_then_invoice', 'credit_only'])
  .meta({
    description:
      'The settlement mode of a plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced. This is the default and most common settlement mode.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.',
  })

export type BillingSettlementMode = z.infer<typeof BillingSettlementModeSchema>

export const SubscriptionSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    alignment: AlignmentSchema.meta({
      description: 'Alignment configuration for the plan.',
    }).exactOptional(),
    status: SubscriptionStatusSchema.meta({
      description: 'The status of the subscription.',
      readOnly: true,
    }),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The customer ID of the subscription.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    plan: PlanReferenceSchema.meta({
      description: 'The plan of the subscription.',
    }).exactOptional(),
    currency: CurrencyCodeSchema.default('USD').meta({
      description: 'The fiat currency in which the subscription is invoiced.',
    }),
    costBasisMode: SubscriptionCostBasisModeSchema.default('dynamic').meta({
      description:
        'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
      readOnly: true,
    }),
    costBasisPins: z
      .array(SubscriptionCostBasisPinSchema)
      .meta({
        description: 'Cost bases pinned to custom-currency pairs for this subscription.',
        readOnly: true,
      }),
    billingCadence: z.iso
      .duration()
      .meta({
        description:
          'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        examples: ['P1M'],
        readOnly: true,
      }),
    proRatingConfig: ProRatingConfigSchema.default({ enabled: true, mode: 'prorate_prices' })
      .meta({ description: 'The pro-rating configuration for the subscriptions.', readOnly: true })
      .exactOptional(),
    billingAnchor: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The normalizedbilling anchor of the subscription.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    billingStartsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    settlementMode: BillingSettlementModeSchema.default('credit_then_invoice').meta({
      description:
        'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Subscription is an exact subscription instance.' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const CustomerSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      })
      .exactOptional(),
    usageAttribution: CustomerUsageAttributionSchema.meta({
      description:
        'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
    }).exactOptional(),
    primaryEmail: z
      .string()
      .meta({ description: 'The primary email address of the customer.' })
      .exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description: 'Currency of the customer.\nUsed for billing, tax and invoicing.',
    }).exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The billing address of the customer.\nUsed for tax and invoicing.',
    }).exactOptional(),
    currentSubscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The ID of the Subscription if the customer has one.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      })
      .exactOptional(),
    subscriptions: z
      .array(SubscriptionSchema)
      .meta({
        description:
          'The subscriptions of the customer.\nOnly with the `subscriptions` expand option.',
        readOnly: true,
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description: 'A customer object.',
    examples: [
      {
        id: '01G65Z755AFWAKHE12NY0CQ9FH',
        name: 'ACME Inc.',
        usageAttribution: { subjectKeys: ['my_subject_key'] },
        createdAt: '2024-01-01T01:01:01.001Z',
        updatedAt: '2024-01-01T01:01:01.001Z',
      },
    ],
  })

export type Customer = z.infer<typeof CustomerSchema>

export const BillingProfileCustomerOverrideWithDetailsSchema = z
  .object({
    customerOverride: BillingProfileCustomerOverrideSchema.meta({
      description:
        'The customer override values.\n\nIf empty the merged values are calculated based on the default profile.',
    }).exactOptional(),
    baseBillingProfileId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The billing profile the customerProfile is associated with at the time of query.\n\ncustomerOverride contains the explicit mapping set in the customer override object. If that is\nempty, then the baseBillingProfileId is the default profile.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    customerProfile: BillingCustomerProfileSchema.meta({
      description: 'Merged billing profile with the customer specific overrides.',
    }).exactOptional(),
    customer: CustomerSchema.meta({
      description: 'The customer this override belongs to.',
    }).exactOptional(),
  })
  .meta({ description: 'Customer specific workflow overrides.' })

export type BillingProfileCustomerOverrideWithDetails = z.infer<
  typeof BillingProfileCustomerOverrideWithDetailsSchema
>

export const BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z
      .array(BillingProfileCustomerOverrideWithDetailsSchema)
      .meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type BillingProfileCustomerOverrideWithDetailsPaginatedResponse = z.infer<
  typeof BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema
>

export const BillingProfileCustomerWorkflowOverrideSchema = z
  .object({
    collection: BillingWorkflowCollectionSettingsSchema.meta({
      description: 'The collection settings for this workflow',
    }).exactOptional(),
    invoicing: BillingWorkflowInvoicingSettingsSchema.meta({
      description: 'The invoicing settings for this workflow',
    }).exactOptional(),
    payment: BillingWorkflowPaymentSettingsSchema.meta({
      description: 'The payment settings for this workflow',
    }).exactOptional(),
    tax: BillingWorkflowTaxSettingsSchema.meta({
      description: 'The tax settings for this workflow',
    }).exactOptional(),
    taxApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.meta({
      description: 'The tax app used for this workflow',
      readOnly: true,
    }),
    invoicingApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.meta({
      description: 'The invoicing app used for this workflow',
      readOnly: true,
    }),
    paymentApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.meta({
      description: 'The payment app used for this workflow',
      readOnly: true,
    }),
  })
  .meta({ description: 'Customer specific workflow overrides.' })

export type BillingProfileCustomerWorkflowOverride = z.infer<
  typeof BillingProfileCustomerWorkflowOverrideSchema
>

export const BillingProfileExpandSchema = z
  .literal('apps')
  .meta({ description: 'BillingProfileExpand details what profile fields to expand' })

export type BillingProfileExpand = z.infer<typeof BillingProfileExpandSchema>

export const BillingProfileOrderBySchema = z
  .enum(['createdAt', 'updatedAt', 'default', 'name'])
  .meta({ description: 'BillingProfileOrderBy specifies the ordering options for profiles' })

export type BillingProfileOrderBy = z.infer<typeof BillingProfileOrderBySchema>

export const BillingProfilePaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(BillingProfileSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type BillingProfilePaginatedResponse = z.infer<typeof BillingProfilePaginatedResponseSchema>

export const BillingProfileReplaceUpdateWithWorkflowSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    supplier: BillingPartySchema.meta({
      description:
        'The name and contact information for the supplier this billing profile represents',
    }),
    default: z.boolean().meta({ description: 'Is this the default profile?' }),
    workflow: BillingWorkflowSchema.meta({
      description: 'The billing workflow settings for this profile.',
    }),
  })
  .meta({
    description:
      'BillingProfileReplaceUpdate represents the input for updating a billing profile\n\nThe apps field cannot be updated directly, if an app change is desired a new\nprofile should be created.',
  })

export type BillingProfileReplaceUpdateWithWorkflow = z.infer<
  typeof BillingProfileReplaceUpdateWithWorkflowSchema
>

export const BillingWorkflowAppReferenceTypeSchema = z
  .enum(['app_id', 'app_type'])
  .meta({
    description: 'App reference type specifies the type of reference inside an app reference',
  })

export type BillingWorkflowAppReferenceType = z.infer<typeof BillingWorkflowAppReferenceTypeSchema>

export const BillingWorkflowLineResolutionSchema = z
  .enum(['day', 'period'])
  .meta({
    description:
      'BillingWorkflowLineResolution specifies how the line items should be resolved in the invoice',
  })

export type BillingWorkflowLineResolution = z.infer<typeof BillingWorkflowLineResolutionSchema>

export const CheckoutSessionCustomTextAfterSubmitParamsSchema = z
  .object({
    afterSubmit: z
      .object({ message: z.string().max(1200).exactOptional() })
      .meta({
        description: 'Custom text that should be displayed after the payment confirmation button.',
      })
      .exactOptional(),
    shippingAddress: z
      .object({ message: z.string().max(1200).exactOptional() })
      .meta({
        description: 'Custom text that should be displayed alongside shipping address collection.',
      })
      .exactOptional(),
    submit: z
      .object({ message: z.string().max(1200).exactOptional() })
      .meta({
        description:
          'Custom text that should be displayed alongside the payment confirmation button.',
      })
      .exactOptional(),
    termsOfServiceAcceptance: z
      .object({ message: z.string().max(1200).exactOptional() })
      .meta({
        description:
          'Custom text that should be displayed in place of the default terms of service agreement text.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Stripe CheckoutSession.custom_text' })

export type CheckoutSessionCustomTextAfterSubmitParams = z.infer<
  typeof CheckoutSessionCustomTextAfterSubmitParamsSchema
>

export const CheckoutSessionUIModeSchema = z
  .enum(['embedded', 'hosted'])
  .meta({ description: 'Stripe CheckoutSession.ui_mode' })

export type CheckoutSessionUIMode = z.infer<typeof CheckoutSessionUIModeSchema>

export const ClientAppStartResponseSchema = z
  .object({
    url: z
      .string()
      .meta({ description: 'The URL to start the OAuth2 authorization code grant flow.' }),
  })
  .meta({
    description: 'Response from the client app (OpenMeter backend) to start the OAuth2 flow.',
  })

export type ClientAppStartResponse = z.infer<typeof ClientAppStartResponseSchema>

export const ConflictProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description:
    'The request could not be completed due to a conflict with the current state of the target resource.',
})

export type ConflictProblemResponse = z.infer<typeof ConflictProblemResponseSchema>

export const CreateCheckoutSessionTaxIdCollectionRequiredSchema = z
  .enum(['if_supported', 'never'])
  .meta({ description: 'Create Stripe checkout session tax ID collection required.' })

export type CreateCheckoutSessionTaxIdCollectionRequired = z.infer<
  typeof CreateCheckoutSessionTaxIdCollectionRequiredSchema
>

export const CreateCheckoutSessionTaxIdCollectionSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Enable tax ID collection during checkout. Defaults to false.' }),
    required: CreateCheckoutSessionTaxIdCollectionRequiredSchema.meta({
      description: 'Describes whether a tax ID is required during checkout. Defaults to never.',
    }).exactOptional(),
  })
  .meta({ description: 'Create Stripe checkout session tax ID collection.' })

export type CreateCheckoutSessionTaxIdCollection = z.infer<
  typeof CreateCheckoutSessionTaxIdCollectionSchema
>

export const CreateStripeCheckoutSessionBillingAddressCollectionSchema = z
  .enum(['auto', 'required'])
  .meta({ description: 'Specify whether Checkout should collect the customer’s billing address.' })

export type CreateStripeCheckoutSessionBillingAddressCollection = z.infer<
  typeof CreateStripeCheckoutSessionBillingAddressCollectionSchema
>

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema =
  z
    .enum(['auto', 'hidden'])
    .meta({ description: 'Create Stripe checkout session consent collection agreement position.' })

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPosition =
  z.infer<
    typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema
  >

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema = z
  .object({
    position:
      CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema.exactOptional(),
  })
  .meta({ description: 'Create Stripe checkout session payment method reuse agreement.' })

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreement = z.infer<
  typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema
>

export const CreateStripeCheckoutSessionConsentCollectionPromotionsSchema = z
  .enum(['auto', 'none'])
  .meta({ description: 'Create Stripe checkout session consent collection promotions.' })

export type CreateStripeCheckoutSessionConsentCollectionPromotions = z.infer<
  typeof CreateStripeCheckoutSessionConsentCollectionPromotionsSchema
>

export const CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema = z
  .enum(['none', 'required'])
  .meta({ description: 'Create Stripe checkout session consent collection terms of service.' })

export type CreateStripeCheckoutSessionConsentCollectionTermsOfService = z.infer<
  typeof CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema
>

export const CreateStripeCheckoutSessionConsentCollectionSchema = z
  .object({
    paymentMethodReuseAgreement:
      CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema.meta({
        description:
          'Determines the position and visibility of the payment method reuse agreement in the UI.\nWhen set to auto, Stripe’s defaults will be used. When set to hidden, the payment method reuse agreement text will always be hidden in the UI.',
      }).exactOptional(),
    promotions: CreateStripeCheckoutSessionConsentCollectionPromotionsSchema.meta({
      description:
        'If set to auto, enables the collection of customer consent for promotional communications.\nThe Checkout Session will determine whether to display an option to opt into promotional\ncommunication from the merchant depending on the customer’s locale. Only available to US merchants.',
    }).exactOptional(),
    termsOfService: CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema.meta({
      description:
        'If set to required, it requires customers to check a terms of service checkbox before being able to pay.\nThere must be a valid terms of service URL set in your Stripe Dashboard settings.\nhttps://dashboard.stripe.com/settings/public',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configure fields for the Checkout Session to gather active consent from customers.',
  })

export type CreateStripeCheckoutSessionConsentCollection = z.infer<
  typeof CreateStripeCheckoutSessionConsentCollectionSchema
>

export const CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema = z
  .enum(['auto', 'never'])
  .meta({ description: 'Create Stripe checkout session customer update behavior.' })

export type CreateStripeCheckoutSessionCustomerUpdateBehavior = z.infer<
  typeof CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema
>

export const CreateStripeCheckoutSessionCustomerUpdateSchema = z
  .object({
    address: CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.meta({
      description:
        'Describes whether Checkout saves the billing address onto customer.address.\nTo always collect a full billing address, use billing_address_collection.\nDefaults to never.',
    }).exactOptional(),
    name: CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.meta({
      description:
        'Describes whether Checkout saves the name onto customer.name.\nDefaults to never.',
    }).exactOptional(),
    shipping: CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.meta({
      description:
        'Describes whether Checkout saves shipping information onto customer.shipping.\nTo collect shipping information, use shipping_address_collection.\nDefaults to never.',
    }).exactOptional(),
  })
  .meta({ description: 'Controls what fields on Customer can be updated by the Checkout Session.' })

export type CreateStripeCheckoutSessionCustomerUpdate = z.infer<
  typeof CreateStripeCheckoutSessionCustomerUpdateSchema
>

export const CreateStripeCheckoutSessionRedirectOnCompletionSchema = z
  .enum(['always', 'if_required', 'never'])
  .meta({ description: 'Create Stripe checkout session redirect on completion.' })

export type CreateStripeCheckoutSessionRedirectOnCompletion = z.infer<
  typeof CreateStripeCheckoutSessionRedirectOnCompletionSchema
>

export const CustomerIdSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
  })
  .meta({ description: 'Create Stripe checkout session with customer ID.' })

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const CustomerKeySchema = z
  .object({ key: z.string() })
  .meta({ description: 'Create Stripe checkout session with customer key.' })

export type CustomerKey = z.infer<typeof CustomerKeySchema>

export const CustomerCreateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    key: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      })
      .exactOptional(),
    usageAttribution: CustomerUsageAttributionSchema.meta({
      description:
        'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
    }).exactOptional(),
    primaryEmail: z
      .string()
      .meta({ description: 'The primary email address of the customer.' })
      .exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description: 'Currency of the customer.\nUsed for billing, tax and invoicing.',
    }).exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The billing address of the customer.\nUsed for tax and invoicing.',
    }).exactOptional(),
  })
  .meta({ description: 'Resource create operation model.' })

export type CustomerCreate = z.infer<typeof CustomerCreateSchema>

export const CreateStripeCheckoutSessionRequestOptionsSchema = z
  .object({
    billingAddressCollection: CreateStripeCheckoutSessionBillingAddressCollectionSchema.meta({
      description:
        'Specify whether Checkout should collect the customer’s billing address. Defaults to auto.',
    }).exactOptional(),
    cancelURL: z
      .string()
      .meta({
        description:
          'If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website.\nThis parameter is not allowed if ui_mode is embedded.',
      })
      .exactOptional(),
    clientReferenceID: z
      .string()
      .meta({
        description:
          'A unique string to reference the Checkout Session. This can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
      })
      .exactOptional(),
    customerUpdate: CreateStripeCheckoutSessionCustomerUpdateSchema.meta({
      description: 'Controls what fields on Customer can be updated by the Checkout Session.',
    }).exactOptional(),
    consentCollection: CreateStripeCheckoutSessionConsentCollectionSchema.meta({
      description:
        'Configure fields for the Checkout Session to gather active consent from customers.',
    }).exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO currency code, in lowercase.',
    }).exactOptional(),
    customText: CheckoutSessionCustomTextAfterSubmitParamsSchema.meta({
      description: 'Display additional text for your customers using custom text.',
    }).exactOptional(),
    expiresAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The Epoch time in seconds at which the Checkout Session will expire.\nIt can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.',
      })
      .exactOptional(),
    locale: z.string().exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Set of key-value pairs that you can attach to an object.\nThis can be useful for storing additional information about the object in a structured format.\nIndividual keys can be unset by posting an empty value to them.\nAll keys can be unset by posting an empty value to metadata.',
      })
      .exactOptional(),
    returnURL: z
      .string()
      .meta({
        description:
          'The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method’s app or site.\nThis parameter is required if ui_mode is embedded and redirect-based payment methods are enabled on the session.',
      })
      .exactOptional(),
    successURL: z
      .string()
      .meta({
        description:
          'The URL to which Stripe should send customers when payment or setup is complete.\nThis parameter is not allowed if ui_mode is embedded.\nIf you’d like to use information from the successful Checkout Session on your page, read the guide on customizing your success page:\nhttps://docs.stripe.com/payments/checkout/custom-success-page',
      })
      .exactOptional(),
    uiMode: CheckoutSessionUIModeSchema.meta({
      description: 'The UI mode of the Session. Defaults to hosted.',
    }).exactOptional(),
    paymentMethodTypes: z
      .array(z.string())
      .meta({
        description:
          'A list of the types of payment methods (e.g., card) this Checkout Session can accept.',
      })
      .exactOptional(),
    redirectOnCompletion: CreateStripeCheckoutSessionRedirectOnCompletionSchema.meta({
      description:
        'This parameter applies to ui_mode: embedded. Defaults to always.\nLearn more about the redirect behavior of embedded sessions at\nhttps://docs.stripe.com/payments/checkout/custom-success-page?payment-ui=embedded-form',
    }).exactOptional(),
    taxIdCollection: CreateCheckoutSessionTaxIdCollectionSchema.meta({
      description: 'Controls tax ID collection during checkout.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Create Stripe checkout session options\nSee https://docs.stripe.com/api/checkout/sessions/create',
  })

export type CreateStripeCheckoutSessionRequestOptions = z.infer<
  typeof CreateStripeCheckoutSessionRequestOptionsSchema
>

export const CreateStripeCheckoutSessionRequestSchema = z
  .object({
    appId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'If not provided, the default Stripe app is used if any.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    customer: z
      .union([CustomerIdSchema, CustomerKeySchema, CustomerCreateSchema])
      .meta({
        description:
          'Provide a customer ID or key to use an existing OpenMeter customer.\nor provide a customer object to create a new customer.',
      }),
    stripeCustomerId: z
      .string()
      .meta({
        description:
          "Stripe customer ID.\nIf not provided OpenMeter creates a new Stripe customer or\nuses the OpenMeter customer's default Stripe customer ID.",
      })
      .exactOptional(),
    options: CreateStripeCheckoutSessionRequestOptionsSchema.meta({
      description: 'Options passed to Stripe when creating the checkout session.',
    }),
  })
  .meta({
    description: 'Create Stripe checkout session request.',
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
  })

export type CreateStripeCheckoutSessionRequest = z.infer<
  typeof CreateStripeCheckoutSessionRequestSchema
>

export const StripeCheckoutSessionModeSchema = z
  .literal('setup')
  .meta({ description: 'Stripe CheckoutSession.mode' })

export type StripeCheckoutSessionMode = z.infer<typeof StripeCheckoutSessionModeSchema>

export const CreateStripeCheckoutSessionResultSchema = z
  .object({
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The OpenMeter customer ID.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    stripeCustomerId: z.string().meta({ description: 'The Stripe customer ID.' }),
    sessionId: z.string().meta({ description: 'The checkout session ID.' }),
    setupIntentId: z.string().meta({ description: 'The checkout session setup intent ID.' }),
    clientSecret: z
      .string()
      .meta({
        description:
          'The client secret of the checkout session.\nThis can be used to initialize Stripe.js for your client-side implementation.',
      })
      .exactOptional(),
    clientReferenceId: z
      .string()
      .meta({
        description:
          'A unique string to reference the Checkout Session.\nThis can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
      })
      .exactOptional(),
    customerEmail: z
      .string()
      .meta({ description: "Customer's email address provided to Stripe." })
      .exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO currency code, in lowercase.',
    }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp at which the checkout session was created.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp at which the checkout session will expire.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of key-value pairs attached to the checkout session.' })
      .exactOptional(),
    status: z.string().meta({ description: 'The status of the checkout session.' }).exactOptional(),
    url: z.string().meta({ description: 'URL to show the checkout session.' }).exactOptional(),
    mode: StripeCheckoutSessionModeSchema.meta({ description: 'Mode\nAlways `setup` for now.' }),
    cancelURL: z.string().meta({ description: 'Cancel URL.' }).exactOptional(),
    successURL: z.string().meta({ description: 'Success URL.' }).exactOptional(),
    returnURL: z.string().meta({ description: 'Return URL.' }).exactOptional(),
  })
  .meta({ description: 'Create Stripe Checkout Session response.' })

export type CreateStripeCheckoutSessionResult = z.infer<
  typeof CreateStripeCheckoutSessionResultSchema
>

export const CreateStripeCustomerPortalSessionParamsSchema = z
  .object({
    configurationId: z
      .string()
      .meta({
        description:
          'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
      })
      .exactOptional(),
    returnUrl: z
      .string()
      .meta({
        description:
          'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
      })
      .exactOptional(),
  })
  .meta({ description: 'Stripe customer portal request params.' })

export type CreateStripeCustomerPortalSessionParams = z.infer<
  typeof CreateStripeCustomerPortalSessionParamsSchema
>

export const InvoiceNumberSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'InvoiceNumber is a unique identifier for the invoice, generated by the\ninvoicing app.\n\nThe uniqueness depends on a lot of factors:\n- app setting (unique per app or unique per customer)\n- multiple app scenarios (multiple apps generating invoices with the same prefix)',
    examples: ['INV-2024-01-01-01'],
  })

export type InvoiceNumber = z.infer<typeof InvoiceNumberSchema>

export const InvoiceDocumentRefTypeSchema = z
  .literal('credit_note_original_invoice')
  .meta({
    description: 'InvoiceDocumentRefType defines the type of document that is being referenced.',
  })

export type InvoiceDocumentRefType = z.infer<typeof InvoiceDocumentRefTypeSchema>

export const InvoiceGenericDocumentRefSchema = z
  .object({
    type: InvoiceDocumentRefTypeSchema.meta({
      description: 'Type of the document referenced.',
      readOnly: true,
    }),
    reason: z
      .string()
      .meta({
        description:
          'Human readable description on why this reference is here or needs to be used.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Additional details about the document.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Omitted fields:\nperiod: Tax period in which the referred document had an effect required by some tax regimes and formats.\nstamps: Seals of approval from other organisations that may need to be listed.\next: \tExtensions for additional codes that may be required.',
  })

export type InvoiceGenericDocumentRef = z.infer<typeof InvoiceGenericDocumentRefSchema>

export const CreditNoteOriginalInvoiceRefSchema = InvoiceGenericDocumentRefSchema.meta({
  description:
    'CreditNoteOriginalInvoiceRef is used to reference the original invoice that a credit note is based on.',
})

export type CreditNoteOriginalInvoiceRef = z.infer<typeof CreditNoteOriginalInvoiceRefSchema>

export const CurrencySchema = z
  .object({
    code: CurrencyCodeSchema.meta({ description: 'The currency ISO code.' }),
    name: z.string().meta({ description: 'The currency name.' }),
    symbol: z.string().meta({ description: 'The currency symbol.' }),
    subunits: z.uint32().meta({ description: 'Subunit of the currency.' }),
  })
  .meta({ description: 'Currency describes a currency supported by OpenMeter.' })

export type Currency = z.infer<typeof CurrencySchema>

export const CurrencyCodeOrCustomSchema = z
  .string()
  .min(3)
  .max(24)
  .meta({ description: 'Fiat or managed custom currency code.' })

export type CurrencyCodeOrCustom = z.infer<typeof CurrencyCodeOrCustomSchema>

export const CustomInvoicingCustomerAppDataSchema = z
  .object({
    app: CustomInvoicingAppSchema.meta({
      description: 'The installed custom invoicing app this data belongs to.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    type: z.literal('custom_invoicing').meta({ description: 'The app name.' }),
    metadata: MetadataSchema.meta({
      description: 'Metadata to be used by the custom invoicing provider.',
    }).exactOptional(),
  })
  .meta({ description: 'Custom Invoicing Customer App Data.' })

export type CustomInvoicingCustomerAppData = z.infer<typeof CustomInvoicingCustomerAppDataSchema>

export const CustomInvoicingLineExternalIdMappingSchema = z
  .object({
    lineId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'The line ID.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    externalId: z
      .string()
      .meta({ description: "The external ID (e.g. custom invoicing system's ID)." }),
  })
  .meta({ description: 'Mapping between lines and external IDs.' })

export type CustomInvoicingLineExternalIdMapping = z.infer<
  typeof CustomInvoicingLineExternalIdMappingSchema
>

export const CustomInvoicingLineDiscountExternalIdMappingSchema = z
  .object({
    lineDiscountId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'The line discount ID.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    externalId: z
      .string()
      .meta({ description: "The external ID (e.g. custom invoicing system's ID)." }),
  })
  .meta({ description: 'Mapping between line discounts and external IDs.' })

export type CustomInvoicingLineDiscountExternalIdMapping = z.infer<
  typeof CustomInvoicingLineDiscountExternalIdMappingSchema
>

export const CustomInvoicingSyncResultSchema = z
  .object({
    invoiceNumber: InvoiceNumberSchema.meta({
      description: "If set the invoice's number will be set to this value.",
    }).exactOptional(),
    externalId: z
      .string()
      .meta({
        description: "If set the invoice's invoicing external ID will be set to this value.",
      })
      .exactOptional(),
    lineExternalIds: z
      .array(CustomInvoicingLineExternalIdMappingSchema)
      .meta({
        description:
          "If set the invoice's line external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
      })
      .exactOptional(),
    lineDiscountExternalIds: z
      .array(CustomInvoicingLineDiscountExternalIdMappingSchema)
      .meta({
        description:
          "If set the invoice's line discount external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Information to synchronize the invoice.\n\nCan be used to store external app's IDs on the invoice or lines.",
  })

export type CustomInvoicingSyncResult = z.infer<typeof CustomInvoicingSyncResultSchema>

export const CustomInvoicingDraftSynchronizedRequestSchema = z
  .object({
    invoicing: CustomInvoicingSyncResultSchema.meta({
      description: 'The result of the synchronization.',
    }).exactOptional(),
  })
  .meta({ description: 'Information to finalize the draft details of an invoice.' })

export type CustomInvoicingDraftSynchronizedRequest = z.infer<
  typeof CustomInvoicingDraftSynchronizedRequestSchema
>

export const CustomInvoicingFinalizedInvoicingRequestSchema = z
  .object({
    invoiceNumber: InvoiceNumberSchema.meta({
      description: "If set the invoice's number will be set to this value.",
    }).exactOptional(),
    sentToCustomerAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: "If set the invoice's sent to customer at will be set to this value.",
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Information to finalize the invoicing details of an invoice.' })

export type CustomInvoicingFinalizedInvoicingRequest = z.infer<
  typeof CustomInvoicingFinalizedInvoicingRequestSchema
>

export const CustomInvoicingFinalizedPaymentRequestSchema = z
  .object({
    externalId: z
      .string()
      .meta({ description: "If set the invoice's payment external ID will be set to this value." })
      .exactOptional(),
  })
  .meta({ description: 'Information to finalize the payment details of an invoice.' })

export type CustomInvoicingFinalizedPaymentRequest = z.infer<
  typeof CustomInvoicingFinalizedPaymentRequestSchema
>

export const CustomInvoicingFinalizedRequestSchema = z
  .object({
    invoicing: CustomInvoicingFinalizedInvoicingRequestSchema.meta({
      description: 'The result of the synchronization.',
    }).exactOptional(),
    payment: CustomInvoicingFinalizedPaymentRequestSchema.meta({
      description: 'The result of the payment synchronization.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Information to finalize the invoice.\n\nIf invoicing.invoiceNumber is not set, then a new invoice number will be generated (INV- prefix).',
  })

export type CustomInvoicingFinalizedRequest = z.infer<typeof CustomInvoicingFinalizedRequestSchema>

export const CustomInvoicingPaymentTriggerSchema = z
  .enum([
    'paid',
    'payment_failed',
    'payment_uncollectible',
    'payment_overdue',
    'action_required',
    'void',
  ])
  .meta({ description: 'Payment trigger to execute on a finalized invoice.' })

export type CustomInvoicingPaymentTrigger = z.infer<typeof CustomInvoicingPaymentTriggerSchema>

export const CustomInvoicingUpdatePaymentStatusRequestSchema = z
  .object({
    trigger: CustomInvoicingPaymentTriggerSchema.meta({
      description: 'The trigger to be executed on the invoice.',
    }),
  })
  .meta({
    description:
      "Update payment status request.\n\nCan be used to manipulate invoice's payment status (when custominvoicing app is being used).",
  })

export type CustomInvoicingUpdatePaymentStatusRequest = z.infer<
  typeof CustomInvoicingUpdatePaymentStatusRequestSchema
>

export const PlanPhaseSchema = z
  .object({
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A semi-unique identifier for the resource.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    duration: z.iso
      .duration()
      .nullable()
      .meta({ description: 'The duration of the phase.', examples: ['P1Y'] }),
    rateCards: z.array(RateCardSchema).meta({ description: 'The rate cards of the plan.' }),
  })
  .meta({
    description:
      "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.",
  })

export type PlanPhase = z.infer<typeof PlanPhaseSchema>

export const CustomPlanInputSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    alignment: AlignmentSchema.meta({
      description: 'Alignment configuration for the plan.',
    }).exactOptional(),
    currency: CurrencyCodeSchema.default('USD').meta({
      description: 'The currency code of the plan.',
    }),
    billingCadence: z.iso
      .duration()
      .meta({
        description:
          'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        examples: ['P1M'],
      }),
    proRatingConfig: ProRatingConfigSchema.default({ enabled: true, mode: 'prorate_prices' })
      .meta({ description: 'Default pro-rating configuration for subscriptions using this plan.' })
      .exactOptional(),
    settlementMode: BillingSettlementModeSchema.default('credit_then_invoice')
      .meta({
        description:
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      })
      .exactOptional(),
    phases: z
      .array(PlanPhaseSchema)
      .min(1)
      .meta({
        description:
          "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
      }),
  })
  .meta({ description: 'The template for omitting properties.' })
  .meta({ description: 'Plan input for custom subscription creation (without key and version).' })

export type CustomPlanInput = z.infer<typeof CustomPlanInputSchema>

export const SubscriptionTimingEnumSchema = z
  .enum(['immediate', 'next_billing_cycle'])
  .meta({
    description:
      'Subscription edit timing.\nWhen immediate, the requested changes take effect immediately.\nWhen nextBillingCycle, the requested changes take effect at the next billing cycle.',
  })

export type SubscriptionTimingEnum = z.infer<typeof SubscriptionTimingEnumSchema>

export const SubscriptionTimingSchema = z
  .xor([
    SubscriptionTimingEnumSchema,
    z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
  ])
  .meta({
    description:
      'Subscription edit timing defined when the changes should take effect.\nIf the provided configuration is not supported by the subscription, an error will be returned.',
  })

export type SubscriptionTiming = z.infer<typeof SubscriptionTimingSchema>

export const CustomSubscriptionChangeSchema = z
  .object({
    timing: SubscriptionTimingSchema.meta({
      description:
        'Timing configuration for the change, when the change should take effect.\nFor changing a subscription, the accepted values depend on the subscription configuration.',
    }),
    billingAnchor: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    costBasisMode: SubscriptionCostBasisModeSchema.default('dynamic')
      .meta({
        description:
          'Controls how custom-currency cost bases are selected for the new subscription.',
      })
      .exactOptional(),
    customPlan: CustomPlanInputSchema.meta({
      description: 'The custom plan description which defines the Subscription.',
    }),
  })
  .meta({ description: 'Change a custom subscription.' })

export type CustomSubscriptionChange = z.infer<typeof CustomSubscriptionChangeSchema>

export const CustomSubscriptionCreateSchema = z
  .object({
    costBasisMode: SubscriptionCostBasisModeSchema.default('dynamic')
      .meta({
        description:
          'Controls how custom-currency cost bases are selected for the new subscription.',
      })
      .exactOptional(),
    customPlan: CustomPlanInputSchema.meta({
      description: 'The custom plan description which defines the Subscription.',
    }),
    timing: SubscriptionTimingSchema.default('immediate')
      .meta({
        description:
          'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
      })
      .exactOptional(),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    customerKey: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The key of the customer. Provide either the key or ID.' })
      .exactOptional(),
    billingAnchor: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    billingStartsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Create a custom subscription.' })

export type CustomSubscriptionCreate = z.infer<typeof CustomSubscriptionCreateSchema>

export const EntitlementValueSchema = z
  .object({
    hasAccess: z
      .boolean()
      .meta({
        description:
          'Whether the subject has access to the feature. Shared accross all entitlement types.',
        examples: [true],
        readOnly: true,
      }),
    balance: z
      .number()
      .meta({
        description:
          "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
        examples: [100],
        readOnly: true,
      })
      .exactOptional(),
    usage: z
      .number()
      .meta({
        description:
          'Only available for metered entitlements. Returns the total feature usage in the current period.',
        examples: [50],
        readOnly: true,
      })
      .exactOptional(),
    overage: z
      .number()
      .meta({
        description:
          "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
        examples: [0],
        readOnly: true,
      })
      .exactOptional(),
    totalAvailableGrantAmount: z
      .number()
      .meta({
        description:
          'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
        examples: [100],
        readOnly: true,
      })
      .exactOptional(),
    config: z
      .string()
      .meta({
        description:
          'Only available for static entitlements. The JSON parsable config of the entitlement.',
        examples: ['{ key: "value" }'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Entitlements are the core of OpenMeter access management. They define access to features for subjects. Entitlements can be metered, boolean, or static.',
  })

export type EntitlementValue = z.infer<typeof EntitlementValueSchema>

export const CustomerAccessSchema = z
  .object({
    entitlements: z
      .record(z.string(), EntitlementValueSchema)
      .meta({
        description:
          'Map of entitlements the customer has access to.\nThe key is the feature key, the value is the entitlement value + the entitlement ID.',
        readOnly: true,
      }),
  })
  .meta({ description: 'CustomerAccess describes what features the customer has access to.' })

export type CustomerAccess = z.infer<typeof CustomerAccessSchema>

export const StripeCustomerAppDataSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    type: z.literal('stripe').meta({ description: 'The app name.' }),
    stripeCustomerId: z.string().meta({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: z
      .string()
      .meta({ description: 'The Stripe default payment method ID.' })
      .exactOptional(),
    app: StripeAppSchema.meta({
      description: 'The installed stripe app this data belongs to.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description: 'Stripe Customer App Data.',
    examples: [{ type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' }],
  })

export type StripeCustomerAppData = z.infer<typeof StripeCustomerAppDataSchema>

export const SandboxCustomerAppDataSchema = z
  .object({
    app: SandboxAppSchema.meta({
      description: 'The installed sandbox app this data belongs to.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    type: z.literal('sandbox').meta({ description: 'The app name.' }),
  })
  .meta({ description: 'Sandbox Customer App Data.' })

export type SandboxCustomerAppData = z.infer<typeof SandboxCustomerAppDataSchema>

export const CustomerAppDataSchema = z
  .xor([
    z.intersection(StripeCustomerAppDataSchema, z.object({ type: z.literal('stripe') })),
    z.intersection(SandboxCustomerAppDataSchema, z.object({ type: z.literal('sandbox') })),
    z.intersection(
      CustomInvoicingCustomerAppDataSchema,
      z.object({ type: z.literal('custom_invoicing') }),
    ),
  ])
  .meta({
    description:
      'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  })

export type CustomerAppData = z.infer<typeof CustomerAppDataSchema>

export const StripeCustomerAppDataCreateOrUpdateItemSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    type: z.literal('stripe').meta({ description: 'The app name.' }),
    stripeCustomerId: z.string().meta({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: z
      .string()
      .meta({ description: 'The Stripe default payment method ID.' })
      .exactOptional(),
  })
  .meta({
    description: 'Stripe Customer App Data.',
    examples: [{ type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' }],
  })

export type StripeCustomerAppDataCreateOrUpdateItem = z.infer<
  typeof StripeCustomerAppDataCreateOrUpdateItemSchema
>

export const CustomerAppDataCreateOrUpdateItemSchema = z
  .xor([
    z.intersection(
      StripeCustomerAppDataCreateOrUpdateItemSchema,
      z.object({ type: z.literal('stripe') }),
    ),
    z.intersection(SandboxCustomerAppDataSchema, z.object({ type: z.literal('sandbox') })),
    z.intersection(
      CustomInvoicingCustomerAppDataSchema,
      z.object({ type: z.literal('custom_invoicing') }),
    ),
  ])
  .meta({
    description:
      'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  })

export type CustomerAppDataCreateOrUpdateItem = z.infer<
  typeof CustomerAppDataCreateOrUpdateItemSchema
>

export const CustomerAppDataPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(CustomerAppDataSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type CustomerAppDataPaginatedResponse = z.infer<
  typeof CustomerAppDataPaginatedResponseSchema
>

export const CustomerExpandSchema = z
  .literal('subscriptions')
  .meta({
    description: 'CustomerExpand specifies the parts of the customer to expand in the list output.',
  })

export type CustomerExpand = z.infer<typeof CustomerExpandSchema>

export const CustomerOrderBySchema = z
  .enum(['id', 'name', 'createdAt'])
  .meta({ description: 'Order by options for customers.' })

export type CustomerOrderBy = z.infer<typeof CustomerOrderBySchema>

export const CustomerPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(CustomerSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type CustomerPaginatedResponse = z.infer<typeof CustomerPaginatedResponseSchema>

export const CustomerReplaceUpdateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    key: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      })
      .exactOptional(),
    usageAttribution: CustomerUsageAttributionSchema.meta({
      description:
        'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
    }).exactOptional(),
    primaryEmail: z
      .string()
      .meta({ description: 'The primary email address of the customer.' })
      .exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description: 'Currency of the customer.\nUsed for billing, tax and invoicing.',
    }).exactOptional(),
    billingAddress: AddressSchema.meta({
      description: 'The billing address of the customer.\nUsed for tax and invoicing.',
    }).exactOptional(),
  })
  .meta({ description: 'Resource update operation model.' })

export type CustomerReplaceUpdate = z.infer<typeof CustomerReplaceUpdateSchema>

export const CustomerSubscriptionOrderBySchema = z
  .enum(['activeFrom', 'activeTo'])
  .meta({ description: 'Order by options for customer subscriptions.' })

export type CustomerSubscriptionOrderBy = z.infer<typeof CustomerSubscriptionOrderBySchema>

export const DiscountReasonTypeSchema = z
  .enum(['maximum_spend', 'ratecard_percentage', 'ratecard_usage'])
  .meta({ description: 'The type of the discount reason.' })

export type DiscountReasonType = z.infer<typeof DiscountReasonTypeSchema>

export const DynamicPriceSchema = z
  .object({
    type: z.literal('dynamic').meta({ description: 'The type of the price.' }),
    multiplier: NumericSchema.default('1')
      .meta({
        description:
          'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Dynamic price.\n\nThe underlying meter's value is considered the base price in the\ncustomer's currency.\n\nThe rate specifies the markup over the price.",
  })

export type DynamicPrice = z.infer<typeof DynamicPriceSchema>

export const EditOpSchema = z
  .enum([
    'add_item',
    'remove_item',
    'unschedule_edit',
    'add_phase',
    'remove_phase',
    'stretch_phase',
  ])
  .meta({ description: 'Enum listing the different operation types.' })

export type EditOp = z.infer<typeof EditOpSchema>

export const EditSubscriptionAddItemSchema = z
  .object({ op: z.literal('add_item'), phaseKey: z.string(), rateCard: RateCardSchema })
  .meta({ description: 'Add a new item to a phase.' })

export type EditSubscriptionAddItem = z.infer<typeof EditSubscriptionAddItemSchema>

export const SubscriptionPhaseCreateSchema = z
  .object({
    startAfter: z.iso
      .duration()
      .nullable()
      .meta({
        description:
          'Interval after the subscription starts to transition to the phase.\nWhen null, the phase starts immediately after the subscription starts.',
        examples: ['P1Y'],
      }),
    duration: z.iso
      .duration()
      .meta({
        description:
          'The intended duration of the new phase.\nDuration is required when the phase will not be the last phase.',
        examples: ['P1M'],
      })
      .exactOptional(),
    discounts: DiscountsSchema.meta({ description: 'The discounts on the plan.' }).exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A locally unique identifier for the phase.' }),
    name: z.string().meta({ description: 'The name of the phase.' }),
    description: z.string().meta({ description: 'The description of the phase.' }).exactOptional(),
  })
  .meta({ description: 'Subscription phase create input.' })

export type SubscriptionPhaseCreate = z.infer<typeof SubscriptionPhaseCreateSchema>

export const EditSubscriptionAddPhaseSchema = z
  .object({ op: z.literal('add_phase'), phase: SubscriptionPhaseCreateSchema })
  .meta({ description: 'Add a new phase' })

export type EditSubscriptionAddPhase = z.infer<typeof EditSubscriptionAddPhaseSchema>

export const EditSubscriptionRemoveItemSchema = z
  .object({ op: z.literal('remove_item'), phaseKey: z.string(), itemKey: z.string() })
  .meta({ description: 'Remove an item from a phase.' })

export type EditSubscriptionRemoveItem = z.infer<typeof EditSubscriptionRemoveItemSchema>

export const RemovePhaseShiftingSchema = z
  .enum(['next', 'prev'])
  .meta({ description: 'The direction of the phase shift when a phase is removed.' })

export type RemovePhaseShifting = z.infer<typeof RemovePhaseShiftingSchema>

export const EditSubscriptionRemovePhaseSchema = z
  .object({ op: z.literal('remove_phase'), phaseKey: z.string(), shift: RemovePhaseShiftingSchema })
  .meta({ description: 'Remove a phase' })

export type EditSubscriptionRemovePhase = z.infer<typeof EditSubscriptionRemovePhaseSchema>

export const EditSubscriptionStretchPhaseSchema = z
  .object({ op: z.literal('stretch_phase'), phaseKey: z.string(), extendBy: z.iso.duration() })
  .meta({ description: 'Stretch a phase' })

export type EditSubscriptionStretchPhase = z.infer<typeof EditSubscriptionStretchPhaseSchema>

export const EditSubscriptionUnscheduleEditSchema = z
  .object({ op: z.literal('unschedule_edit') })
  .meta({ description: 'Unschedules any edits from the current phase.' })

export type EditSubscriptionUnscheduleEdit = z.infer<typeof EditSubscriptionUnscheduleEditSchema>

export const RecurringPeriodSchema = z
  .object({
    interval: RecurringPeriodIntervalSchema.meta({
      description:
        'The unit of time for the interval. Heuristically maps ISO duraitons to enum values or returns the ISO duration.',
    }),
    anchor: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A date-time anchor to base the recurring period on.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    intervalISO: z.iso
      .duration()
      .meta({ description: 'The unit of time for the interval in ISO8601 format.' }),
  })
  .meta({
    description: 'Recurring period with an interval and an anchor.',
    examples: [{ interval: 'DAY', intervalISO: 'P1D', anchor: '2023-01-01T01:01:01.001Z' }],
    deprecated: true,
  })

export type RecurringPeriod = z.infer<typeof RecurringPeriodSchema>

export const EntitlementMeteredSchema = z
  .object({
    type: z.literal('metered'),
    isSoftLimit: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      })
      .exactOptional(),
    isUnlimited: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
        deprecated: true,
      })
      .exactOptional(),
    issueAfterReset: z
      .number()
      .min(0)
      .meta({
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      })
      .exactOptional(),
    issueAfterResetPriority: z
      .int()
      .min(1)
      .max(255)
      .default(1)
      .meta({ description: 'Defines the grant priority for the default grant.' })
      .exactOptional(),
    preserveOverageAtReset: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'The annotations of the entitlement.',
      examples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    subjectKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
        examples: ['customer-1'],
      }),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['example-feature-key'],
      }),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    lastReset: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the last reset happened.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    currentUsagePeriod: PeriodSchema.meta({
      description: 'The current usage period.',
      readOnly: true,
    }),
    measureUsageFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    usagePeriod: RecurringPeriodSchema.meta({
      description: 'THe usage period of the entitlement.',
      readOnly: true,
    }),
  })
  .meta({
    description:
      'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
    deprecated: true,
  })

export type EntitlementMetered = z.infer<typeof EntitlementMeteredSchema>

export const EntitlementStaticSchema = z
  .object({
    type: z.literal('static'),
    config: z
      .string()
      .meta({
        description:
          'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
        examples: ['{ "integrations": ["github"] }'],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'The annotations of the entitlement.',
      examples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    subjectKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
        examples: ['customer-1'],
      }),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['example-feature-key'],
      }),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    currentUsagePeriod: PeriodSchema.meta({
      description: 'The current usage period.',
    }).exactOptional(),
    usagePeriod: RecurringPeriodSchema.meta({
      description: 'The defined usage period of the entitlement',
    }).exactOptional(),
  })
  .meta({ description: 'A static entitlement.', deprecated: true })

export type EntitlementStatic = z.infer<typeof EntitlementStaticSchema>

export const EntitlementBooleanSchema = z
  .object({
    type: z.literal('boolean'),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'The annotations of the entitlement.',
      examples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    subjectKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
        examples: ['customer-1'],
      }),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['example-feature-key'],
      }),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    currentUsagePeriod: PeriodSchema.meta({
      description: 'The current usage period.',
    }).exactOptional(),
    usagePeriod: RecurringPeriodSchema.meta({
      description: 'The defined usage period of the entitlement',
    }).exactOptional(),
  })
  .meta({ description: 'Entitlement template of a boolean entitlement.', deprecated: true })

export type EntitlementBoolean = z.infer<typeof EntitlementBooleanSchema>

export const EntitlementSchema = z
  .xor([
    z.intersection(EntitlementMeteredSchema, z.object({ type: z.literal('metered') })),
    z.intersection(EntitlementStaticSchema, z.object({ type: z.literal('static') })),
    z.intersection(EntitlementBooleanSchema, z.object({ type: z.literal('boolean') })),
  ])
  .meta({
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
    deprecated: true,
  })

export type Entitlement = z.infer<typeof EntitlementSchema>

export const EntitlementTypeSchema = z
  .enum(['metered', 'boolean', 'static'])
  .meta({ description: 'Type of the entitlement.', deprecated: true })

export type EntitlementType = z.infer<typeof EntitlementTypeSchema>

export const EntitlementBaseTemplateSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'The annotations of the entitlement.',
      examples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    type: EntitlementTypeSchema.meta({ description: 'The type of the entitlement.' }),
    subjectKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
        examples: ['customer-1'],
      }),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['example-feature-key'],
      }),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    currentUsagePeriod: PeriodSchema.meta({
      description: 'The current usage period.',
    }).exactOptional(),
    usagePeriod: RecurringPeriodSchema.meta({
      description: 'The defined usage period of the entitlement',
    }).exactOptional(),
  })
  .meta({ description: 'Shared fields of the entitlement templates.' })

export type EntitlementBaseTemplate = z.infer<typeof EntitlementBaseTemplateSchema>

export const RecurringPeriodCreateInputSchema = z
  .object({
    interval: RecurringPeriodIntervalSchema.meta({
      description: 'The unit of time for the interval.',
    }),
    anchor: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A date-time anchor to base the recurring period on.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Recurring period with an interval and an anchor.',
    examples: [{ interval: 'DAY', anchor: '2023-01-01T01:01:01.001Z' }],
  })

export type RecurringPeriodCreateInput = z.infer<typeof RecurringPeriodCreateInputSchema>

export const EntitlementBooleanCreateInputsSchema = z
  .object({
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      })
      .exactOptional(),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    usagePeriod: RecurringPeriodCreateInputSchema.meta({
      description: 'The usage period associated with the entitlement.',
    }).exactOptional(),
    type: z.literal('boolean'),
  })
  .meta({ description: 'Create inputs for boolean entitlement', deprecated: true })

export type EntitlementBooleanCreateInputs = z.infer<typeof EntitlementBooleanCreateInputsSchema>

export const EntitlementBooleanV2Schema = z
  .object({
    type: z.literal('boolean'),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'The annotations of the entitlement.',
      examples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['example-feature-key'],
      }),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    currentUsagePeriod: PeriodSchema.meta({
      description: 'The current usage period.',
    }).exactOptional(),
    usagePeriod: RecurringPeriodSchema.meta({
      description: 'The defined usage period of the entitlement',
    }).exactOptional(),
    customerKey: z
      .string()
      .meta({ description: 'The identifier key unique to the customer', examples: ['customer-1'] })
      .exactOptional(),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The identifier unique to the customer',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
  })
  .meta({ description: 'Entitlement template of a boolean entitlement.' })

export type EntitlementBooleanV2 = z.infer<typeof EntitlementBooleanV2Schema>

export const MeasureUsageFromPresetSchema = z
  .enum(['CURRENT_PERIOD_START', 'NOW'])
  .meta({ description: 'Start of measurement options' })

export type MeasureUsageFromPreset = z.infer<typeof MeasureUsageFromPresetSchema>

export const MeasureUsageFromTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
    examples: ['2023-01-01T01:01:01.001Z'],
  })

export type MeasureUsageFromTime = z.infer<typeof MeasureUsageFromTimeSchema>

export const MeasureUsageFromSchema = z
  .xor([MeasureUsageFromPresetSchema, MeasureUsageFromTimeSchema])
  .meta({ description: 'Measure usage from' })

export type MeasureUsageFrom = z.infer<typeof MeasureUsageFromSchema>

export const EntitlementMeteredCreateInputsSchema = z
  .object({
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      })
      .exactOptional(),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    type: z.literal('metered'),
    isSoftLimit: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      })
      .exactOptional(),
    isUnlimited: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
        deprecated: true,
      })
      .exactOptional(),
    usagePeriod: RecurringPeriodCreateInputSchema.meta({
      description: 'The usage period associated with the entitlement.',
    }),
    measureUsageFrom: MeasureUsageFromSchema.meta({
      description:
        'Defines the time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
    }).exactOptional(),
    issueAfterReset: z
      .number()
      .min(0)
      .meta({
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      })
      .exactOptional(),
    issueAfterResetPriority: z
      .int()
      .min(1)
      .max(255)
      .default(1)
      .meta({ description: 'Defines the grant priority for the default grant.' })
      .exactOptional(),
    preserveOverageAtReset: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Create inpurs for metered entitlement', deprecated: true })

export type EntitlementMeteredCreateInputs = z.infer<typeof EntitlementMeteredCreateInputsSchema>

export const EntitlementStaticCreateInputsSchema = z
  .object({
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      })
      .exactOptional(),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    usagePeriod: RecurringPeriodCreateInputSchema.meta({
      description: 'The usage period associated with the entitlement.',
    }).exactOptional(),
    type: z.literal('static'),
    config: z
      .string()
      .meta({
        description:
          'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
        examples: ['{ "integrations": ["github"] }'],
      }),
  })
  .meta({ description: 'Create inputs for static entitlement', deprecated: true })

export type EntitlementStaticCreateInputs = z.infer<typeof EntitlementStaticCreateInputsSchema>

export const EntitlementCreateInputsSchema = z
  .xor([
    z.intersection(EntitlementMeteredCreateInputsSchema, z.object({ type: z.literal('metered') })),
    z.intersection(EntitlementStaticCreateInputsSchema, z.object({ type: z.literal('static') })),
    z.intersection(EntitlementBooleanCreateInputsSchema, z.object({ type: z.literal('boolean') })),
  ])
  .meta({ description: 'Create inputs for entitlement' })

export type EntitlementCreateInputs = z.infer<typeof EntitlementCreateInputsSchema>

export const EntitlementCreateSharedFieldsSchema = z
  .object({
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      })
      .exactOptional(),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    usagePeriod: RecurringPeriodCreateInputSchema.meta({
      description: 'The usage period associated with the entitlement.',
    }).exactOptional(),
  })
  .meta({ description: 'Shared fields for entitlement creation' })

export type EntitlementCreateSharedFields = z.infer<typeof EntitlementCreateSharedFieldsSchema>

export const EntitlementCustomerFieldsSchema = z
  .object({
    customerKey: z
      .string()
      .meta({ description: 'The identifier key unique to the customer', examples: ['customer-1'] })
      .exactOptional(),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The identifier unique to the customer',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
  })
  .meta({ description: 'Customer fields for entitlements' })

export type EntitlementCustomerFields = z.infer<typeof EntitlementCustomerFieldsSchema>

export const ExpirationDurationSchema = z
  .enum(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR'])
  .meta({ description: 'The expiration duration enum' })

export type ExpirationDuration = z.infer<typeof ExpirationDurationSchema>

export const ExpirationPeriodSchema = z
  .object({
    duration: ExpirationDurationSchema.meta({
      description: 'The unit of time for the expiration period.',
    }),
    count: z
      .uint32()
      .min(1)
      .max(1000)
      .meta({ description: 'The number of time units in the expiration period.', examples: [12] }),
  })
  .meta({ description: 'The grant expiration definition' })

export type ExpirationPeriod = z.infer<typeof ExpirationPeriodSchema>

export const EntitlementGrantSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    amount: z
      .number()
      .min(0)
      .meta({ description: 'The amount to grant. Should be a positive number.', examples: [100] }),
    priority: z
      .int()
      .min(1)
      .max(255)
      .meta({
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        examples: [1],
      })
      .exactOptional(),
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    expiration: ExpirationPeriodSchema.meta({ description: 'The grant expiration definition' }),
    maxRolloverAmount: z
      .number()
      .default(0)
      .meta({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      })
      .exactOptional(),
    minRolloverAmount: z
      .number()
      .default(0)
      .meta({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'The grant metadata.',
      examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    entitlementId: z
      .string()
      .meta({
        description: 'The unique entitlement ULID that the grant is associated with.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    nextRecurrence: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The next time the grant will recurr.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the grant expires.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    voidedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the grant was voided.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    recurrence: RecurringPeriodSchema.meta({
      description: 'The recurrence period of the grant.',
    }).exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'Grant annotations',
      examples: [{ issueAfterReset: true }],
    }).exactOptional(),
  })
  .meta({ description: 'The grant.', deprecated: true })

export type EntitlementGrant = z.infer<typeof EntitlementGrantSchema>

export const EntitlementGrantCreateInputSchema = z
  .object({
    amount: z
      .number()
      .min(0)
      .meta({ description: 'The amount to grant. Should be a positive number.', examples: [100] }),
    priority: z
      .int()
      .min(1)
      .max(255)
      .meta({
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        examples: [1],
      })
      .exactOptional(),
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    expiration: ExpirationPeriodSchema.meta({ description: 'The grant expiration definition' }),
    maxRolloverAmount: z
      .number()
      .default(0)
      .meta({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      })
      .exactOptional(),
    minRolloverAmount: z
      .number()
      .default(0)
      .meta({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'The grant metadata.',
      examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
    }).exactOptional(),
    recurrence: RecurringPeriodCreateInputSchema.meta({
      description: 'The subject of the grant.',
    }).exactOptional(),
  })
  .meta({ description: 'The grant creation input.', deprecated: true })

export type EntitlementGrantCreateInput = z.infer<typeof EntitlementGrantCreateInputSchema>

export const EntitlementGrantCreateInputV2Schema = z
  .object({
    amount: z
      .number()
      .min(0)
      .meta({ description: 'The amount to grant. Should be a positive number.', examples: [100] }),
    priority: z
      .int()
      .min(1)
      .max(255)
      .meta({
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        examples: [1],
      })
      .exactOptional(),
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    minRolloverAmount: z
      .number()
      .default(0)
      .meta({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'The grant metadata.',
      examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
    }).exactOptional(),
    recurrence: RecurringPeriodCreateInputSchema.meta({
      description: 'The subject of the grant.',
    }).exactOptional(),
    maxRolloverAmount: z
      .number()
      .meta({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      })
      .exactOptional(),
    expiration: ExpirationPeriodSchema.meta({
      description:
        'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
    }).exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'Grant annotations',
      examples: [{ internal_reference: 'internal_reference' }],
    }).exactOptional(),
  })
  .meta({ description: 'The grant creation input.' })

export type EntitlementGrantCreateInputV2 = z.infer<typeof EntitlementGrantCreateInputV2Schema>

export const EntitlementGrantV2Schema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    amount: z
      .number()
      .min(0)
      .meta({ description: 'The amount to grant. Should be a positive number.', examples: [100] }),
    priority: z
      .int()
      .min(1)
      .max(255)
      .meta({
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        examples: [1],
      })
      .exactOptional(),
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    minRolloverAmount: z
      .number()
      .default(0)
      .meta({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'The grant metadata.',
      examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
    }).exactOptional(),
    maxRolloverAmount: z
      .number()
      .meta({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      })
      .exactOptional(),
    expiration: ExpirationPeriodSchema.meta({
      description:
        'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
    }).exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'Grant annotations',
      examples: [{ internal_reference: 'internal_reference' }],
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    entitlementId: z
      .string()
      .meta({
        description: 'The unique entitlement ULID that the grant is associated with.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    nextRecurrence: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The next time the grant will recurr.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the grant expires.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    voidedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the grant was voided.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    recurrence: RecurringPeriodSchema.meta({
      description: 'The recurrence period of the grant.',
    }).exactOptional(),
  })
  .meta({ description: 'The grant.' })

export type EntitlementGrantV2 = z.infer<typeof EntitlementGrantV2Schema>

export const EntitlementMeteredCalculatedFieldsSchema = z
  .object({
    lastReset: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the last reset happened.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    currentUsagePeriod: PeriodSchema.meta({
      description: 'The current usage period.',
      readOnly: true,
    }),
    measureUsageFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    usagePeriod: RecurringPeriodSchema.meta({
      description: 'THe usage period of the entitlement.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Calculated fields for metered entitlements.' })

export type EntitlementMeteredCalculatedFields = z.infer<
  typeof EntitlementMeteredCalculatedFieldsSchema
>

export const IssueAfterResetSchema = z
  .object({
    amount: z.number().min(0).meta({ description: 'The initial grant amount' }),
    priority: z
      .int()
      .min(1)
      .max(255)
      .default(1)
      .meta({ description: 'The priority of the issue after reset' })
      .exactOptional(),
  })
  .meta({ description: 'Issue after reset' })

export type IssueAfterReset = z.infer<typeof IssueAfterResetSchema>

export const EntitlementMeteredV2Schema = z
  .object({
    type: z.literal('metered'),
    isSoftLimit: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      })
      .exactOptional(),
    preserveOverageAtReset: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      })
      .exactOptional(),
    issueAfterReset: z
      .number()
      .min(0)
      .meta({
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        deprecated: true,
      })
      .exactOptional(),
    issueAfterResetPriority: z
      .int()
      .min(1)
      .max(255)
      .default(1)
      .meta({ description: 'Defines the grant priority for the default grant.', deprecated: true })
      .exactOptional(),
    issue: IssueAfterResetSchema.meta({ description: 'Issue after reset' }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'The annotations of the entitlement.',
      examples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['example-feature-key'],
      }),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    lastReset: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the last reset happened.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    currentUsagePeriod: PeriodSchema.meta({
      description: 'The current usage period.',
      readOnly: true,
    }),
    measureUsageFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    usagePeriod: RecurringPeriodSchema.meta({
      description: 'THe usage period of the entitlement.',
      readOnly: true,
    }),
    customerKey: z
      .string()
      .meta({ description: 'The identifier key unique to the customer', examples: ['customer-1'] })
      .exactOptional(),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The identifier unique to the customer',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
  })
  .meta({
    description:
      'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
  })

export type EntitlementMeteredV2 = z.infer<typeof EntitlementMeteredV2Schema>

export const EntitlementMeteredV2CreateInputsSchema = z
  .object({
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      })
      .exactOptional(),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    type: z.literal('metered'),
    isSoftLimit: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
      })
      .exactOptional(),
    usagePeriod: RecurringPeriodCreateInputSchema.meta({
      description: 'The usage period associated with the entitlement.',
    }),
    measureUsageFrom: MeasureUsageFromSchema.meta({
      description:
        'Defines the time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
    }).exactOptional(),
    preserveOverageAtReset: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
      })
      .exactOptional(),
    issueAfterReset: z
      .number()
      .min(0)
      .meta({
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        deprecated: true,
      })
      .exactOptional(),
    issueAfterResetPriority: z
      .int()
      .min(1)
      .max(255)
      .default(1)
      .meta({ description: 'Defines the grant priority for the default grant.', deprecated: true })
      .exactOptional(),
    issue: IssueAfterResetSchema.meta({ description: 'Issue after reset' }).exactOptional(),
    grants: z
      .array(EntitlementGrantCreateInputV2Schema)
      .meta({ description: 'Grants' })
      .exactOptional(),
  })
  .meta({ description: 'Create inputs for metered entitlement' })

export type EntitlementMeteredV2CreateInputs = z.infer<
  typeof EntitlementMeteredV2CreateInputsSchema
>

export const EntitlementOrderBySchema = z
  .enum(['createdAt', 'updatedAt'])
  .meta({ description: 'Order by options for entitlements.' })

export type EntitlementOrderBy = z.infer<typeof EntitlementOrderBySchema>

export const EntitlementPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(EntitlementSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type EntitlementPaginatedResponse = z.infer<typeof EntitlementPaginatedResponseSchema>

export const EntitlementStaticV2Schema = z
  .object({
    type: z.literal('static'),
    config: z
      .string()
      .meta({
        description:
          'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
        examples: ['{ "integrations": ["github"] }'],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the feature.',
    }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'The annotations of the entitlement.',
      examples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['example-feature-key'],
      }),
    featureId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The feature the subject is entitled to use.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    currentUsagePeriod: PeriodSchema.meta({
      description: 'The current usage period.',
    }).exactOptional(),
    usagePeriod: RecurringPeriodSchema.meta({
      description: 'The defined usage period of the entitlement',
    }).exactOptional(),
    customerKey: z
      .string()
      .meta({ description: 'The identifier key unique to the customer', examples: ['customer-1'] })
      .exactOptional(),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The identifier unique to the customer',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
  })
  .meta({ description: 'A static entitlement.' })

export type EntitlementStaticV2 = z.infer<typeof EntitlementStaticV2Schema>

export const EntitlementV2Schema = z
  .xor([
    z.intersection(EntitlementMeteredV2Schema, z.object({ type: z.literal('metered') })),
    z.intersection(EntitlementStaticV2Schema, z.object({ type: z.literal('static') })),
    z.intersection(EntitlementBooleanV2Schema, z.object({ type: z.literal('boolean') })),
  ])
  .meta({
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  })

export type EntitlementV2 = z.infer<typeof EntitlementV2Schema>

export const EntitlementV2CreateInputsSchema = z
  .xor([
    z.intersection(
      EntitlementMeteredV2CreateInputsSchema,
      z.object({ type: z.literal('metered') }),
    ),
    z.intersection(EntitlementStaticCreateInputsSchema, z.object({ type: z.literal('static') })),
    z.intersection(EntitlementBooleanCreateInputsSchema, z.object({ type: z.literal('boolean') })),
  ])
  .meta({ description: 'Create inputs for entitlement' })

export type EntitlementV2CreateInputs = z.infer<typeof EntitlementV2CreateInputsSchema>

export const EntitlementV2PaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(EntitlementV2Schema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type EntitlementV2PaginatedResponse = z.infer<typeof EntitlementV2PaginatedResponseSchema>

export const EntitlementValueV2Schema = z
  .object({
    hasAccess: z
      .boolean()
      .meta({
        description:
          'Whether the subject has access to the feature. Shared accross all entitlement types.',
        examples: [true],
        readOnly: true,
      }),
    balance: z
      .number()
      .meta({
        description:
          "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
        examples: [100],
        readOnly: true,
      })
      .exactOptional(),
    usage: z
      .number()
      .meta({
        description:
          'Only available for metered entitlements. Returns the total feature usage in the current period.',
        examples: [50],
        readOnly: true,
      })
      .exactOptional(),
    overage: z
      .number()
      .meta({
        description:
          "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
        examples: [0],
        readOnly: true,
      })
      .exactOptional(),
    totalAvailableGrantAmount: z
      .number()
      .meta({
        description:
          'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
        examples: [100],
        readOnly: true,
      })
      .exactOptional(),
    config: z
      .string()
      .meta({
        description:
          'Only available for static entitlements. The JSON parsable config of the entitlement.',
        examples: ['{ key: "value" }'],
        readOnly: true,
      })
      .exactOptional(),
    grantBalances: z
      .record(z.string(), z.number())
      .meta({
        description:
          'Only available for metered entitlements. The closing balance of each active grant at query time.\nThe key is the grant ID and the value is the remaining balance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'EntitlementValueV2 returns entitlement access state and value fields for customer-scoped V2 APIs.',
  })

export type EntitlementValueV2 = z.infer<typeof EntitlementValueV2Schema>

export const ErrorExtensionSchema = z
  .looseObject({
    field: z
      .string()
      .meta({
        description: 'The path to the field.',
        examples: ['addons/pro/ratecards/token/featureKey'],
        readOnly: true,
      }),
    code: z
      .string()
      .meta({
        description: 'The machine readable description of the error.',
        examples: ['invalid_feature_key'],
        readOnly: true,
      }),
    message: z
      .string()
      .meta({
        description: 'The human readable description of the error.',
        examples: ['not found feature by key'],
        readOnly: true,
      }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['field', 'code', 'message'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({ description: 'Generic ErrorExtension as part of HTTPProblem.Extensions.[StatusCode]' })

export type ErrorExtension = z.infer<typeof ErrorExtensionSchema>

export const EventSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .meta({
        description: 'Identifies the event.',
        examples: ['5c10fade-1c9e-4d6c-8275-c52c36731d3c'],
      }),
    source: z
      .string()
      .min(1)
      .meta({
        description: 'Identifies the context in which an event happened.',
        examples: ['service-name'],
      }),
    specversion: z
      .string()
      .min(1)
      .default('1.0')
      .meta({
        description: 'The version of the CloudEvents specification which the event uses.',
        examples: ['1.0'],
      }),
    type: z
      .string()
      .min(1)
      .meta({
        description:
          'Contains a value describing the type of event related to the originating occurrence.',
        examples: ['com.example.someevent'],
      }),
    datacontenttype: z
      .literal('application/json')
      .nullable()
      .meta({
        description:
          'Content type of the CloudEvents data value. Only the value "application/json" is allowed over HTTP.',
        examples: ['application/json'],
      })
      .exactOptional(),
    dataschema: z
      .url()
      .min(1)
      .nullable()
      .meta({ description: 'Identifies the schema that data adheres to.' })
      .exactOptional(),
    subject: z
      .string()
      .min(1)
      .meta({
        description:
          'Describes the subject of the event in the context of the event producer (identified by source).',
        examples: ['customer-id'],
      }),
    time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Timestamp of when the occurrence happened. Must adhere to RFC 3339.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    data: z
      .record(z.string(), z.any())
      .nullable()
      .meta({ description: 'The event payload.\nOptional, if present it must be a JSON object.' })
      .exactOptional(),
  })
  .meta({
    description:
      'CloudEvents Specification JSON Schema\n\nOptional properties are nullable according to the CloudEvents specification:\nOPTIONAL not omitted attributes MAY be represented as a null JSON value.',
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
  })

export type Event = z.infer<typeof EventSchema>

export const EventDeliveryAttemptResponseSchema = z
  .object({
    statusCode: z
      .int()
      .meta({ description: 'Status code of the response if available.', readOnly: true })
      .exactOptional(),
    body: z.string().meta({ description: 'The body of the response.', readOnly: true }),
    durationMs: z
      .int()
      .meta({ description: 'The duration of the response in milliseconds.', readOnly: true }),
    url: z
      .string()
      .meta({
        description:
          'URL where the event was sent in case of notification channel with webhook type.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The response of the event delivery attempt.' })

export type EventDeliveryAttemptResponse = z.infer<typeof EventDeliveryAttemptResponseSchema>

type FilterStringType = {
  $eq?: string | null
  $ne?: string | null
  $in?: string[] | null
  $nin?: string[] | null
  $like?: string | null
  $nlike?: string | null
  $ilike?: string | null
  $nilike?: string | null
  $gt?: string | null
  $gte?: string | null
  $lt?: string | null
  $lte?: string | null
  $and?: FilterStringType[] | null
  $or?: FilterStringType[] | null
}

export const FilterStringSchema: z.ZodType<FilterStringType> = z
  .object({
    $eq: z
      .string()
      .nullable()
      .meta({ description: 'The field must be equal to the provided value.' })
      .exactOptional(),
    $ne: z
      .string()
      .nullable()
      .meta({ description: 'The field must not be equal to the provided value.' })
      .exactOptional(),
    $in: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The field must be in the provided list of values.' })
      .exactOptional(),
    $nin: z
      .array(z.string())
      .nullable()
      .meta({ description: 'The field must not be in the provided list of values.' })
      .exactOptional(),
    $like: z
      .string()
      .nullable()
      .meta({ description: 'The field must match the provided value.' })
      .exactOptional(),
    $nlike: z
      .string()
      .nullable()
      .meta({ description: 'The field must not match the provided value.' })
      .exactOptional(),
    $ilike: z
      .string()
      .nullable()
      .meta({ description: 'The field must match the provided value, ignoring case.' })
      .exactOptional(),
    $nilike: z
      .string()
      .nullable()
      .meta({ description: 'The field must not match the provided value, ignoring case.' })
      .exactOptional(),
    $gt: z
      .string()
      .nullable()
      .meta({ description: 'The field must be greater than the provided value.' })
      .exactOptional(),
    $gte: z
      .string()
      .nullable()
      .meta({ description: 'The field must be greater than or equal to the provided value.' })
      .exactOptional(),
    $lt: z
      .string()
      .nullable()
      .meta({ description: 'The field must be less than the provided value.' })
      .exactOptional(),
    $lte: z
      .string()
      .nullable()
      .meta({ description: 'The field must be less than or equal to the provided value.' })
      .exactOptional(),
    $and: z
      .array(z.lazy(() => FilterStringSchema))
      .nullable()
      .meta({ description: 'Provide a list of filters to be combined with a logical AND.' })
      .exactOptional(),
    $or: z
      .array(z.lazy(() => FilterStringSchema))
      .nullable()
      .meta({ description: 'Provide a list of filters to be combined with a logical OR.' })
      .exactOptional(),
  })
  .meta({ description: 'A filter for a string field.' })

export type FilterString = z.infer<typeof FilterStringSchema>

export const FeatureManualUnitCostSchema = z
  .object({
    type: z.literal('manual'),
    amount: NumericSchema.meta({ description: 'Fixed per-unit cost amount in USD.' }),
  })
  .meta({ description: 'A fixed per-unit cost amount.' })

export type FeatureManualUnitCost = z.infer<typeof FeatureManualUnitCostSchema>

export const FeatureLLMUnitCostPricingSchema = z
  .object({
    inputPerToken: NumericSchema.meta({ description: 'Cost per input token in USD.' }),
    outputPerToken: NumericSchema.meta({ description: 'Cost per output token in USD.' }),
    cacheReadPerToken: NumericSchema.meta({
      description: 'Cost per cache read token in USD.',
    }).exactOptional(),
    reasoningPerToken: NumericSchema.meta({
      description: 'Cost per reasoning token in USD.',
    }).exactOptional(),
    cacheWritePerToken: NumericSchema.meta({
      description: 'Cost per cache write token in USD.',
    }).exactOptional(),
  })
  .meta({ description: 'Resolved per-token pricing from the LLM cost database.' })

export type FeatureLLMUnitCostPricing = z.infer<typeof FeatureLLMUnitCostPricingSchema>

export const FeatureLLMUnitCostSchema = z
  .object({
    type: z.literal('llm'),
    providerProperty: z
      .string()
      .meta({
        description:
          'Meter group-by property that holds the LLM provider.\nUse this when the meter has a group-by dimension for provider.\nMutually exclusive with `provider`.',
      })
      .exactOptional(),
    provider: z
      .string()
      .meta({
        description:
          'Static LLM provider value (e.g., "openai", "anthropic").\nUse this when the feature tracks a single provider.\nMutually exclusive with `providerProperty`.',
      })
      .exactOptional(),
    modelProperty: z
      .string()
      .meta({
        description:
          'Meter group-by property that holds the model ID.\nUse this when the meter has a group-by dimension for model.\nMutually exclusive with `model`.',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Static model ID value (e.g., "gpt-4", "claude-3-5-sonnet").\nUse this when the feature tracks a single model.\nMutually exclusive with `modelProperty`.',
      })
      .exactOptional(),
    tokenTypeProperty: z
      .string()
      .meta({
        description:
          'Meter group-by property that holds the token type.\nUse this when the meter has a group-by dimension for token type.\nMutually exclusive with `tokenType`.',
      })
      .exactOptional(),
    tokenType: z
      .string()
      .meta({
        description:
          'Static token type value.\nUse this when the feature tracks a single token type (e.g., only input tokens).\nExpected values: input, output, cache_read, reasoning, cache_write, request, response.\n`request` is an alias for `input`, `response` is an alias for `output`.\nMutually exclusive with `tokenTypeProperty`.',
      })
      .exactOptional(),
    pricing: FeatureLLMUnitCostPricingSchema.meta({
      description:
        "Resolved per-token pricing from the LLM cost database.\nOnly populated in responses when the feature's meter group-by filters\nspecify exact provider and model values.",
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'LLM cost lookup configuration.\nMaps meter group-by dimensions to LLM cost database fields.',
  })

export type FeatureLLMUnitCost = z.infer<typeof FeatureLLMUnitCostSchema>

export const FeatureUnitCostSchema = z
  .xor([
    z.intersection(FeatureManualUnitCostSchema, z.object({ type: z.literal('manual') })),
    z.intersection(FeatureLLMUnitCostSchema, z.object({ type: z.literal('llm') })),
  ])
  .meta({
    description:
      'Per-unit cost configuration for a feature.\nEither a fixed manual amount or a dynamic LLM cost lookup.',
  })

export type FeatureUnitCost = z.infer<typeof FeatureUnitCostSchema>

export const FeatureSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was archived.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A key is a unique string that is used to identify a resource.' }),
    name: z.string(),
    metadata: MetadataSchema.meta({ examples: [{ key: 'value' }] }).exactOptional(),
    meterSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'A key is a unique string that is used to identify a resource.',
        examples: ['tokens_total'],
      })
      .exactOptional(),
    meterGroupByFilters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
        examples: [{ model: 'gpt-4', type: 'input' }],
        deprecated: true,
      })
      .exactOptional(),
    advancedMeterGroupByFilters: z
      .record(z.string(), FilterStringSchema)
      .meta({
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
      })
      .exactOptional(),
    unitCost: FeatureUnitCostSchema.meta({
      description:
        'Optional per-unit cost configuration.\nUse "manual" for a fixed per-unit cost, or "llm" to look up cost\nfrom the LLM cost database based on meter group-by properties.',
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Readonly unique ULID identifier.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
  })
  .meta({
    description:
      'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
  })

export type Feature = z.infer<typeof FeatureSchema>

export const FeatureCreateInputsSchema = z
  .object({
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A key is a unique string that is used to identify a resource.' }),
    name: z.string(),
    metadata: MetadataSchema.meta({ examples: [{ key: 'value' }] }).exactOptional(),
    meterSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'A key is a unique string that is used to identify a resource.',
        examples: ['tokens_total'],
      })
      .exactOptional(),
    meterGroupByFilters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
        examples: [{ model: 'gpt-4', type: 'input' }],
        deprecated: true,
      })
      .exactOptional(),
    advancedMeterGroupByFilters: z
      .record(z.string(), FilterStringSchema)
      .meta({
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
      })
      .exactOptional(),
    unitCost: FeatureUnitCostSchema.meta({
      description:
        'Optional per-unit cost configuration.\nUse "manual" for a fixed per-unit cost, or "llm" to look up cost\nfrom the LLM cost database based on meter group-by properties.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
  })

export type FeatureCreateInputs = z.infer<typeof FeatureCreateInputsSchema>

export const FeatureMetaSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Unique identifier of a feature.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    key: z
      .string()
      .meta({
        description:
          "The key is an immutable unique identifier of the feature used throughout the API,\nfor example when interacting with a subject's entitlements.",
        examples: ['gpt4_tokens'],
      }),
  })
  .meta({
    description:
      'Limited representation of a feature resource which includes only its unique identifiers (id, key).',
  })

export type FeatureMeta = z.infer<typeof FeatureMetaSchema>

export const FeatureOrderBySchema = z
  .enum(['id', 'key', 'name', 'createdAt', 'updatedAt'])
  .meta({ description: 'Order by options for features.' })

export type FeatureOrderBy = z.infer<typeof FeatureOrderBySchema>

export const FeaturePaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(FeatureSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type FeaturePaginatedResponse = z.infer<typeof FeaturePaginatedResponseSchema>

export const FeatureUnitCostTypeSchema = z
  .enum(['llm', 'manual'])
  .meta({ description: 'The type of unit cost.' })

export type FeatureUnitCostType = z.infer<typeof FeatureUnitCostTypeSchema>

export const FilterBooleanSchema = z
  .object({
    $eq: z
      .boolean()
      .nullable()
      .meta({ description: 'The field must be equal to the provided value.' })
      .exactOptional(),
  })
  .meta({ description: 'A filter for a boolean field.' })

export type FilterBoolean = z.infer<typeof FilterBooleanSchema>

type FilterFloatType = {
  $eq?: number | null
  $ne?: number | null
  $gt?: number | null
  $gte?: number | null
  $lt?: number | null
  $lte?: number | null
  $and?: FilterFloatType[] | null
  $or?: FilterFloatType[] | null
}

export const FilterFloatSchema: z.ZodType<FilterFloatType> = z
  .object({
    $eq: z
      .number()
      .nullable()
      .meta({ description: 'The field must be equal to the provided value.' })
      .exactOptional(),
    $ne: z
      .number()
      .nullable()
      .meta({ description: 'The field must not be equal to the provided value.' })
      .exactOptional(),
    $gt: z
      .number()
      .nullable()
      .meta({ description: 'The field must be greater than the provided value.' })
      .exactOptional(),
    $gte: z
      .number()
      .nullable()
      .meta({ description: 'The field must be greater than or equal to the provided value.' })
      .exactOptional(),
    $lt: z
      .number()
      .nullable()
      .meta({ description: 'The field must be less than the provided value.' })
      .exactOptional(),
    $lte: z
      .number()
      .nullable()
      .meta({ description: 'The field must be less than or equal to the provided value.' })
      .exactOptional(),
    $and: z
      .array(z.lazy(() => FilterFloatSchema))
      .nullable()
      .meta({ description: 'Provide a list of filters to be combined with a logical AND.' })
      .exactOptional(),
    $or: z
      .array(z.lazy(() => FilterFloatSchema))
      .nullable()
      .meta({ description: 'Provide a list of filters to be combined with a logical OR.' })
      .exactOptional(),
  })
  .meta({ description: 'A filter for a float field.' })

export type FilterFloat = z.infer<typeof FilterFloatSchema>

export const FilterIDExactSchema = z
  .object({
    $in: z
      .array(
        z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      )
      .nullable()
      .meta({ description: 'The field must be in the provided list of values.' })
      .exactOptional(),
  })
  .meta({ description: 'A filter for a ID (ULID) field allowing only equality or inclusion.' })

export type FilterIDExact = z.infer<typeof FilterIDExactSchema>

type FilterIntegerType = {
  $eq?: number | null
  $ne?: number | null
  $gt?: number | null
  $gte?: number | null
  $lt?: number | null
  $lte?: number | null
  $and?: FilterIntegerType[] | null
  $or?: FilterIntegerType[] | null
}

export const FilterIntegerSchema: z.ZodType<FilterIntegerType> = z
  .object({
    $eq: z
      .int()
      .nullable()
      .meta({ description: 'The field must be equal to the provided value.' })
      .exactOptional(),
    $ne: z
      .int()
      .nullable()
      .meta({ description: 'The field must not be equal to the provided value.' })
      .exactOptional(),
    $gt: z
      .int()
      .nullable()
      .meta({ description: 'The field must be greater than the provided value.' })
      .exactOptional(),
    $gte: z
      .int()
      .nullable()
      .meta({ description: 'The field must be greater than or equal to the provided value.' })
      .exactOptional(),
    $lt: z
      .int()
      .nullable()
      .meta({ description: 'The field must be less than the provided value.' })
      .exactOptional(),
    $lte: z
      .int()
      .nullable()
      .meta({ description: 'The field must be less than or equal to the provided value.' })
      .exactOptional(),
    $and: z
      .array(z.lazy(() => FilterIntegerSchema))
      .nullable()
      .meta({ description: 'Provide a list of filters to be combined with a logical AND.' })
      .exactOptional(),
    $or: z
      .array(z.lazy(() => FilterIntegerSchema))
      .nullable()
      .meta({ description: 'Provide a list of filters to be combined with a logical OR.' })
      .exactOptional(),
  })
  .meta({ description: 'A filter for an integer field.' })

export type FilterInteger = z.infer<typeof FilterIntegerSchema>

type FilterTimeType = {
  $gt?: string | null
  $gte?: string | null
  $lt?: string | null
  $lte?: string | null
  $and?: FilterTimeType[] | null
  $or?: FilterTimeType[] | null
}

export const FilterTimeSchema: z.ZodType<FilterTimeType> = z
  .object({
    $gt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The field must be greater than the provided value.' })
      .exactOptional(),
    $gte: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The field must be greater than or equal to the provided value.' })
      .exactOptional(),
    $lt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The field must be less than the provided value.' })
      .exactOptional(),
    $lte: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The field must be less than or equal to the provided value.' })
      .exactOptional(),
    $and: z
      .array(z.lazy(() => FilterTimeSchema))
      .nullable()
      .meta({ description: 'Provide a list of filters to be combined with a logical AND.' })
      .exactOptional(),
    $or: z
      .array(z.lazy(() => FilterTimeSchema))
      .nullable()
      .meta({ description: 'Provide a list of filters to be combined with a logical OR.' })
      .exactOptional(),
  })
  .meta({ description: 'A filter for a time field.' })

export type FilterTime = z.infer<typeof FilterTimeSchema>

export const ForbiddenProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description: 'The server understood the request but refuses to authorize it.',
})

export type ForbiddenProblemResponse = z.infer<typeof ForbiddenProblemResponseSchema>

export const GatewayTimeoutProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description:
    'The server, while acting as a gateway or proxy, did not receive a timely response from an upstream server it needed to access in order to complete the request.',
})

export type GatewayTimeoutProblemResponse = z.infer<typeof GatewayTimeoutProblemResponseSchema>

export const GrantUsageRecordSchema = z
  .object({
    grantId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'The id of the grant', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    usage: z.number().meta({ description: 'The usage in the period', examples: [100] }),
  })
  .meta({ description: 'Usage Record' })

export type GrantUsageRecord = z.infer<typeof GrantUsageRecordSchema>

export const GrantBurnDownHistorySegmentSchema = z
  .object({
    period: PeriodSchema.meta({ description: 'The period of the segment.' }),
    usage: z
      .number()
      .meta({
        description: 'The total usage of the grant in the period.',
        examples: [100],
        readOnly: true,
      }),
    overage: z
      .number()
      .meta({
        description: "Overuse that wasn't covered by grants.",
        examples: [100],
        readOnly: true,
      }),
    balanceAtStart: z
      .number()
      .meta({
        description: 'entitlement balance at the start of the period.',
        examples: [100],
        readOnly: true,
      }),
    grantBalancesAtStart: z
      .record(z.string(), z.number())
      .meta({
        description:
          'The balance breakdown of each active grant at the start of the period: GrantID: Balance',
        examples: [{ '01G65Z755AFWAKHE12NY0CQ9FH': 100 }],
        readOnly: true,
      }),
    balanceAtEnd: z
      .number()
      .meta({
        description: 'The entitlement balance at the end of the period.',
        examples: [100],
        readOnly: true,
      }),
    grantBalancesAtEnd: z
      .record(z.string(), z.number())
      .meta({
        description:
          'The balance breakdown of each active grant at the end of the period: GrantID: Balance',
        examples: [{ '01G65Z755AFWAKHE12NY0CQ9FH': 100 }],
        readOnly: true,
      }),
    grantUsages: z
      .array(GrantUsageRecordSchema)
      .meta({
        description: 'Which grants were actually burnt down in the period and by what amount.',
        readOnly: true,
      }),
  })
  .meta({
    description:
      'A segment of the grant burn down history.\n\nA given segment represents the usage of a grant between events that changed either the grant burn down priority order or the usag period.',
  })

export type GrantBurnDownHistorySegment = z.infer<typeof GrantBurnDownHistorySegmentSchema>

export const GrantOrderBySchema = z
  .enum(['id', 'createdAt', 'updatedAt'])
  .meta({ description: 'Order by options for grants.' })

export type GrantOrderBy = z.infer<typeof GrantOrderBySchema>

export const GrantPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(EntitlementGrantSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type GrantPaginatedResponse = z.infer<typeof GrantPaginatedResponseSchema>

export const GrantV2PaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z
      .array(EntitlementGrantV2Schema)
      .meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type GrantV2PaginatedResponse = z.infer<typeof GrantV2PaginatedResponseSchema>

export const IDResourceSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
  })
  .meta({ description: 'IDResource is a resouce with an ID.' })

export type IDResource = z.infer<typeof IDResourceSchema>

export const IngestEventsBodySchema = z
  .union([EventSchema, z.array(EventSchema)])
  .meta({
    description: 'The body of the events request.\nEither a single event or a batch of events.',
  })

export type IngestEventsBody = z.infer<typeof IngestEventsBodySchema>

export const IngestedEventSchema = z
  .object({
    event: EventSchema.meta({ description: 'The original event ingested.' }),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The customer ID if the event is associated with a customer.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    validationError: z
      .string()
      .meta({ description: 'The validation error if the event failed validation.' })
      .exactOptional(),
    ingestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the event was ingested.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    storedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the event was stored.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
  })
  .meta({
    description: 'An ingested event with optional validation error.',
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
  })

export type IngestedEvent = z.infer<typeof IngestedEventSchema>

export const IngestedEventCursorPaginatedResponseSchema = z
  .object({
    items: z
      .array(IngestedEventSchema)
      .max(100)
      .meta({ description: 'The items in the response.' }),
    nextCursor: z
      .string()
      .meta({ description: 'The cursor of the last item in the list.' })
      .exactOptional(),
  })
  .meta({ description: 'A response for cursor pagination.' })

export type IngestedEventCursorPaginatedResponse = z.infer<
  typeof IngestedEventCursorPaginatedResponseSchema
>

export const InternalServerErrorProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description:
    'The server encountered an unexpected condition that prevented it from fulfilling the request.',
})

export type InternalServerErrorProblemResponse = z.infer<
  typeof InternalServerErrorProblemResponseSchema
>

export const InvoiceTypeSchema = z
  .enum(['standard', 'credit_note'])
  .meta({
    description:
      'InvoiceType represents the type of invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.',
  })

export type InvoiceType = z.infer<typeof InvoiceTypeSchema>

export const InvoiceDocumentRefSchema = CreditNoteOriginalInvoiceRefSchema.meta({
  description:
    'InvoiceDocumentRef is used to describe a reference to an existing document (invoice).',
})

export type InvoiceDocumentRef = z.infer<typeof InvoiceDocumentRefSchema>

export const InvoiceTotalsSchema = z
  .object({
    amount: NumericSchema.meta({
      description: 'The total value of the line before taxes, discounts and commitments.',
      readOnly: true,
    }),
    chargesTotal: NumericSchema.meta({
      description: 'The amount of value of the line that are due to additional charges.',
      readOnly: true,
    }),
    discountsTotal: NumericSchema.meta({
      description: 'The amount of value of the line that are due to discounts.',
      readOnly: true,
    }),
    creditsTotal: NumericSchema.meta({
      description: 'The amount of value of the line that are due to credits.',
      readOnly: true,
    }),
    taxesInclusiveTotal: NumericSchema.meta({
      description: 'The total amount of taxes that are included in the line.',
      readOnly: true,
    }),
    taxesExclusiveTotal: NumericSchema.meta({
      description: 'The total amount of taxes that are added on top of amount from the line.',
      readOnly: true,
    }),
    taxesTotal: NumericSchema.meta({
      description: 'The total amount of taxes for this line.',
      readOnly: true,
    }),
    total: NumericSchema.meta({
      description: 'The total amount value of the line after taxes, discounts and commitments.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Totals contains the summaries of all calculations for the invoice.' })

export type InvoiceTotals = z.infer<typeof InvoiceTotalsSchema>

export const InvoiceStatusSchema = z
  .enum([
    'gathering',
    'draft',
    'issuing',
    'issued',
    'payment_processing',
    'overdue',
    'paid',
    'uncollectible',
    'voided',
  ])
  .meta({ description: 'InvoiceStatus describes the status of an invoice.' })

export type InvoiceStatus = z.infer<typeof InvoiceStatusSchema>

export const InvoiceAvailableActionDetailsSchema = z
  .object({
    resultingState: z
      .string()
      .meta({
        description:
          'The state the invoice will reach if the action is activated and\nall intermediate steps are successful.\n\nFor example advancing a draft_created invoice will result in a draft_manual_approval_needed invoice.',
        readOnly: true,
      }),
  })
  .meta({
    description:
      'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\nnon-gathering invoices.',
  })

export type InvoiceAvailableActionDetails = z.infer<typeof InvoiceAvailableActionDetailsSchema>

export const InvoiceAvailableActionInvoiceDetailsSchema = z
  .object({})
  .meta({
    description:
      'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\ngathering invoices.',
  })

export type InvoiceAvailableActionInvoiceDetails = z.infer<
  typeof InvoiceAvailableActionInvoiceDetailsSchema
>

export const InvoiceAvailableActionsSchema = z
  .object({
    advance: InvoiceAvailableActionDetailsSchema.meta({
      description: 'Advance the invoice to the next status.',
      readOnly: true,
    }).exactOptional(),
    approve: InvoiceAvailableActionDetailsSchema.meta({
      description: 'Approve an invoice that requires manual approval.',
      readOnly: true,
    }).exactOptional(),
    delete: InvoiceAvailableActionDetailsSchema.meta({
      description: 'Delete the invoice (only non-issued invoices can be deleted).',
      readOnly: true,
    }).exactOptional(),
    retry: InvoiceAvailableActionDetailsSchema.meta({
      description: 'Retry an invoice issuing step that failed.',
      readOnly: true,
    }).exactOptional(),
    snapshotQuantities: InvoiceAvailableActionDetailsSchema.meta({
      description: 'Snapshot quantities for usage based line items.',
      readOnly: true,
    }).exactOptional(),
    void: InvoiceAvailableActionDetailsSchema.meta({
      description: 'Void an already issued invoice.',
      readOnly: true,
    }).exactOptional(),
    invoice: InvoiceAvailableActionInvoiceDetailsSchema.meta({
      description: 'Invoice a gathering invoice',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoiceAvailableActions represents the actions that can be performed on the invoice.',
  })

export type InvoiceAvailableActions = z.infer<typeof InvoiceAvailableActionsSchema>

export const InvoiceStatusDetailsSchema = z
  .object({
    immutable: z.boolean().meta({ description: 'Is the invoice editable?', readOnly: true }),
    failed: z.boolean().meta({ description: 'Is the invoice in a failed state?', readOnly: true }),
    extendedStatus: z
      .string()
      .meta({ description: 'Extended status information for the invoice.', readOnly: true }),
    availableActions: InvoiceAvailableActionsSchema.meta({
      description: 'The actions that can be performed on the invoice.',
    }),
  })
  .meta({
    description:
      'InvoiceStatusDetails represents the details of the invoice status.\n\nAPI users are encouraged to rely on the immutable/failed/avaliableActions fields to determine\nthe next steps of the invoice instead of the extendedStatus field.',
  })

export type InvoiceStatusDetails = z.infer<typeof InvoiceStatusDetailsSchema>

export const InvoiceWorkflowSettingsSchema = z
  .object({
    apps: BillingProfileAppsOrReferenceSchema.meta({
      description: "The apps that will be used to orchestrate the invoice's workflow.",
      readOnly: true,
    }).exactOptional(),
    sourceBillingProfileId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'sourceBillingProfileID is the billing profile on which the workflow was based on.\n\nThe profile is snapshotted on invoice creation, after which it can be altered independently\nof the profile itself.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    workflow: BillingWorkflowSchema.meta({
      description: 'The workflow details used by this invoice.',
    }),
  })
  .meta({
    description:
      "InvoiceWorkflowSettings represents the workflow settings used by the invoice.\n\nThis is a clone of the billing profile's workflow settings at the time of invoice creation\nwith customer overrides considered.",
  })

export type InvoiceWorkflowSettings = z.infer<typeof InvoiceWorkflowSettingsSchema>

export const InvoiceLineManagedBySchema = z
  .enum(['subscription', 'system', 'manual'])
  .meta({ description: 'InvoiceLineManagedBy specifies who manages the line.' })

export type InvoiceLineManagedBy = z.infer<typeof InvoiceLineManagedBySchema>

export const InvoiceLineStatusSchema = z
  .enum(['valid', 'detailed', 'split'])
  .meta({ description: 'Line status specifies the status of the line.' })

export type InvoiceLineStatus = z.infer<typeof InvoiceLineStatusSchema>

export const InvoiceLineAppExternalIdsSchema = z
  .object({
    invoicing: z
      .string()
      .meta({
        description: 'The external ID of the invoice in the invoicing app if available.',
        readOnly: true,
      })
      .exactOptional(),
    tax: z
      .string()
      .meta({
        description: 'The external ID of the invoice in the tax app if available.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'InvoiceLineAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
  })

export type InvoiceLineAppExternalIds = z.infer<typeof InvoiceLineAppExternalIdsSchema>

export const InvoiceLineAmountDiscountSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ID of the charge or discount.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    reason: BillingDiscountReasonSchema.meta({ description: 'Reason code.', readOnly: true }),
    description: z
      .string()
      .meta({ description: 'Text description as to why the discount was applied.', readOnly: true })
      .exactOptional(),
    externalIds: InvoiceLineAppExternalIdsSchema.meta({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }).exactOptional(),
    amount: NumericSchema.meta({
      description: 'Fixed discount amount to apply (calculated if percent present).',
      readOnly: true,
    }),
  })
  .meta({
    description:
      'InvoiceLineAmountDiscount represents an amount deducted from the line, and will be applied before taxes.',
  })

export type InvoiceLineAmountDiscount = z.infer<typeof InvoiceLineAmountDiscountSchema>

export const InvoiceLineUsageDiscountSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ID of the charge or discount.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    reason: BillingDiscountReasonSchema.meta({ description: 'Reason code.', readOnly: true }),
    description: z
      .string()
      .meta({ description: 'Text description as to why the discount was applied.', readOnly: true })
      .exactOptional(),
    externalIds: InvoiceLineAppExternalIdsSchema.meta({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }).exactOptional(),
    quantity: NumericSchema.meta({ description: 'The usage to apply.', readOnly: true }),
    preLinePeriodQuantity: NumericSchema.meta({
      description:
        'The usage discount already applied to the previous split lines.\n\nOnly set if progressive billing is enabled and the line is a split line.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoiceLineUsageDiscount represents an usage-based discount applied to the line.\n\nThe deduction is done before the pricing algorithm is applied.',
  })

export type InvoiceLineUsageDiscount = z.infer<typeof InvoiceLineUsageDiscountSchema>

export const InvoiceLineDiscountsSchema = z
  .object({
    amount: z
      .array(InvoiceLineAmountDiscountSchema)
      .meta({
        description:
          'Amount based discounts applied to the line.\n\nAmount based discounts are deduced from the total price of the line.',
      })
      .exactOptional(),
    usage: z
      .array(InvoiceLineUsageDiscountSchema)
      .meta({
        description:
          'Usage based discounts applied to the line.\n\nUsage based discounts are deduced from the usage of the line before price calculations are applied.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'InvoiceLineDiscounts represents the discounts applied to the invoice line by type.',
  })

export type InvoiceLineDiscounts = z.infer<typeof InvoiceLineDiscountsSchema>

export const InvoiceLineCreditAllocationSchema = z
  .object({
    amount: NumericSchema.meta({ description: 'Amount allocated from credits.', readOnly: true }),
    description: z
      .string()
      .meta({ description: 'Text description as to why the credit was allocated.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'InvoiceLineCreditAllocation represents a credit amount allocated to the line before taxes are applied.',
  })

export type InvoiceLineCreditAllocation = z.infer<typeof InvoiceLineCreditAllocationSchema>

export const InvoiceReferenceSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The ID of the invoice.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    number: InvoiceNumberSchema.meta({
      description: 'The number of the invoice.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Reference to an invoice.' })

export type InvoiceReference = z.infer<typeof InvoiceReferenceSchema>

export const InvoiceLineTaxBehaviorSchema = z
  .enum(['inclusive', 'exclusive'])
  .meta({
    description:
      'InvoiceLineTaxBehavior details how the tax item is applied to the base amount.\n\nInclusive means the tax is included in the base amount.\nExclusive means the tax is added to the base amount.',
  })

export type InvoiceLineTaxBehavior = z.infer<typeof InvoiceLineTaxBehaviorSchema>

export const InvoiceLineTaxItemSchema = z
  .object({
    config: TaxConfigSchema.meta({
      description: 'Tax provider configuration.',
      readOnly: true,
    }).exactOptional(),
    percent: PercentageSchema.meta({
      description:
        'Percent defines the percentage set manually or determined from\nthe rate key (calculated if rate present). A nil percent implies that\nthis tax combo is **exempt** from tax.")',
      readOnly: true,
    }).exactOptional(),
    surcharge: NumericSchema.meta({
      description: 'Some countries require an additional surcharge (calculated if rate present).',
      readOnly: true,
    }).exactOptional(),
    behavior: InvoiceLineTaxBehaviorSchema.meta({
      description: 'Is the tax item inclusive or exclusive of the base amount.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description: 'TaxConfig stores the configuration for a tax line relative to an invoice line.',
  })

export type InvoiceLineTaxItem = z.infer<typeof InvoiceLineTaxItemSchema>

export const InvoiceLineSubscriptionReferenceSchema = z
  .object({
    subscription: IDResourceSchema.meta({ description: 'The subscription.', readOnly: true }),
    phase: IDResourceSchema.meta({ description: 'The phase of the subscription.', readOnly: true }),
    item: IDResourceSchema.meta({
      description: 'The item this line is related to.',
      readOnly: true,
    }),
    billingPeriod: PeriodSchema.meta({
      description:
        "The billing period of the subscription. In case the subscription item's billing period is different\nfrom the subscription's billing period, this field will contain the billing period of the subscription itself.\n\nFor example, in case of:\n- A monthly billed subscription anchored to 2025-01-01\n- A subscription item billed daily\n\nAn example line would have the period of 2025-01-02 to 2025-01-03 as the item is billed daily, but the subscription's billing period\nwill be 2025-01-01 to 2025-01-31.",
      readOnly: true,
    }),
  })
  .meta({
    description:
      'InvoiceLineSubscriptionReference contains the references to the subscription that this line is related to.',
  })

export type InvoiceLineSubscriptionReference = z.infer<
  typeof InvoiceLineSubscriptionReferenceSchema
>

export const InvoiceDetailedLineRateCardSchema = z
  .object({
    taxConfig: TaxConfigSchema.meta({
      description:
        'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }).exactOptional(),
    price: FlatPriceWithPaymentTermSchema.nullable().meta({
      description: 'The price of the rate card.\nWhen null, the feature or service is free.',
      examples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }],
    }),
    quantity: NumericSchema.meta({
      description: 'Quantity of the item being sold.\n\nDefault: 1',
    }).exactOptional(),
    discounts: BillingDiscountsSchema.meta({
      description: 'The discounts that are applied to the line.',
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoiceDetailedLineRateCard represents the rate card (intent) for a flat fee line.',
  })

export type InvoiceDetailedLineRateCard = z.infer<typeof InvoiceDetailedLineRateCardSchema>

export const InvoiceDetailedLineCostCategorySchema = z
  .enum(['regular', 'commitment'])
  .meta({
    description:
      'InvoiceDetailedLineCostCategory determines if the flat fee is a regular fee due to use due to a\ncommitment.',
  })

export type InvoiceDetailedLineCostCategory = z.infer<typeof InvoiceDetailedLineCostCategorySchema>

export const InvoiceDetailedLineSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'ID of the line.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    managedBy: InvoiceLineManagedBySchema.meta({
      description:
        'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
      readOnly: true,
    }),
    status: InvoiceLineStatusSchema.meta({
      description:
        'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
      readOnly: true,
    }),
    discounts: InvoiceLineDiscountsSchema.meta({
      description:
        "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
      readOnly: true,
    }).exactOptional(),
    creditAllocations: z
      .array(InvoiceLineCreditAllocationSchema)
      .meta({
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      })
      .exactOptional(),
    invoice: InvoiceReferenceSchema.meta({
      description: 'The invoice this item belongs to.',
    }).exactOptional(),
    currency: CurrencyCodeSchema.meta({ description: 'The currency of this line.' }),
    taxes: z
      .array(InvoiceLineTaxItemSchema)
      .meta({ description: 'Taxes applied to the invoice totals.', readOnly: true })
      .exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description: 'Tax config specify the tax configuration for this line.',
      deprecated: true,
    }).exactOptional(),
    totals: InvoiceTotalsSchema.meta({ description: 'Totals for this line.', readOnly: true }),
    period: PeriodSchema.meta({
      description:
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
    }),
    externalIds: InvoiceLineAppExternalIdsSchema.meta({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }).exactOptional(),
    subscription: InvoiceLineSubscriptionReferenceSchema.meta({
      description:
        'Subscription are the references to the subscritpions that this line is related to.',
      readOnly: true,
    }).exactOptional(),
    invoiceAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this line item should be invoiced.',
        examples: ['2023-01-01T01:01:01.001Z'],
        deprecated: true,
      }),
    type: z
      .literal('flat_fee')
      .meta({ description: 'Type of the line.', deprecated: true, readOnly: true }),
    perUnitAmount: NumericSchema.meta({
      description: 'Price of the item being sold.',
      deprecated: true,
    }).exactOptional(),
    paymentTerm: PricePaymentTermSchema.default('in_advance')
      .meta({ description: 'Payment term of the line.', deprecated: true })
      .exactOptional(),
    quantity: NumericSchema.meta({
      description: 'Quantity of the item being sold.',
      deprecated: true,
    }).exactOptional(),
    rateCard: InvoiceDetailedLineRateCardSchema.meta({
      description: 'The rate card that is used for this line.',
    }).exactOptional(),
    category: InvoiceDetailedLineCostCategorySchema.default('regular')
      .meta({ description: 'Category of the flat fee.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'InvoiceDetailedLine represents a line item that is sold to the customer as a manually added fee.',
  })

export type InvoiceDetailedLine = z.infer<typeof InvoiceDetailedLineSchema>

export const InvoiceUsageBasedRateCardSchema = z
  .object({
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The feature the customer is entitled to use.' })
      .exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description:
        'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }).exactOptional(),
    price: RateCardUsageBasedPriceSchema.nullable().meta({
      description: 'The price of the rate card.\nWhen null, the feature or service is free.',
    }),
    discounts: BillingDiscountsSchema.meta({
      description: 'The discounts that are applied to the line.',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoiceUsageBasedRateCard represents the rate card (intent) for an usage-based line.',
  })

export type InvoiceUsageBasedRateCard = z.infer<typeof InvoiceUsageBasedRateCardSchema>

export const InvoiceLineSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'ID of the line.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    managedBy: InvoiceLineManagedBySchema.meta({
      description:
        'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
      readOnly: true,
    }),
    status: InvoiceLineStatusSchema.meta({
      description:
        'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
      readOnly: true,
    }),
    discounts: InvoiceLineDiscountsSchema.meta({
      description:
        "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
      readOnly: true,
    }).exactOptional(),
    creditAllocations: z
      .array(InvoiceLineCreditAllocationSchema)
      .meta({
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      })
      .exactOptional(),
    invoice: InvoiceReferenceSchema.meta({
      description: 'The invoice this item belongs to.',
    }).exactOptional(),
    currency: CurrencyCodeSchema.meta({ description: 'The currency of this line.' }),
    taxes: z
      .array(InvoiceLineTaxItemSchema)
      .meta({ description: 'Taxes applied to the invoice totals.', readOnly: true })
      .exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description: 'Tax config specify the tax configuration for this line.',
      deprecated: true,
    }).exactOptional(),
    totals: InvoiceTotalsSchema.meta({ description: 'Totals for this line.', readOnly: true }),
    period: PeriodSchema.meta({
      description:
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
    }),
    invoiceAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this line item should be invoiced.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    externalIds: InvoiceLineAppExternalIdsSchema.meta({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }).exactOptional(),
    subscription: InvoiceLineSubscriptionReferenceSchema.meta({
      description:
        'Subscription are the references to the subscritpions that this line is related to.',
      readOnly: true,
    }).exactOptional(),
    type: z
      .literal('usage_based')
      .meta({ description: 'Type of the line.', deprecated: true, readOnly: true }),
    price: RateCardUsageBasedPriceSchema.meta({
      description: 'Price of the usage-based item being sold.',
      deprecated: true,
    }).exactOptional(),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The feature that the usage is based on.', deprecated: true })
      .exactOptional(),
    children: z
      .array(InvoiceDetailedLineSchema)
      .meta({ description: 'The lines detailing the item or service sold.', readOnly: true })
      .exactOptional(),
    rateCard: InvoiceUsageBasedRateCardSchema.meta({
      description:
        'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
    }).exactOptional(),
    quantity: NumericSchema.meta({
      description:
        'The quantity of the item being sold.\n\nAny usage discounts applied previously are deducted from this quantity.',
      readOnly: true,
    }).exactOptional(),
    meteredQuantity: NumericSchema.meta({
      description:
        'The quantity of the item that has been metered for the period before any discounts were applied.',
      readOnly: true,
    }).exactOptional(),
    preLinePeriodQuantity: NumericSchema.meta({
      description:
        "The quantity of the item used before this line's period.\n\nIt is non-zero in case of progressive billing, when this shows how much of the usage was already billed.\n\nAny usage discounts applied previously are deducted from this quantity.",
      readOnly: true,
    }).exactOptional(),
    meteredPreLinePeriodQuantity: NumericSchema.meta({
      description:
        "The metered quantity of the item used in before this line's period without any discounts applied.\n\nIt is non-zero in case of progressive billing, when this shows how much of the usage was already billed.",
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoiceUsageBasedLine represents a line item that is sold to the customer based on usage.',
  })

export type InvoiceLine = z.infer<typeof InvoiceLineSchema>

export const PaymentTermInstantSchema = z
  .object({
    type: z.literal('instant').meta({ description: 'Type of terms to be applied.' }),
    detail: z
      .string()
      .meta({ description: 'Text detail of the chosen payment terms.', readOnly: true })
      .exactOptional(),
    notes: z
      .string()
      .meta({ description: 'Description of the conditions for payment.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'PaymentTermInstant defines the terms for payment on receipt of invoice.' })

export type PaymentTermInstant = z.infer<typeof PaymentTermInstantSchema>

export const PaymentDueDateSchema = z
  .object({
    dueAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the payment is due.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    notes: z
      .string()
      .meta({ description: 'Other details to take into account for the due date.', readOnly: true })
      .exactOptional(),
    amount: NumericSchema.meta({
      description: 'How much needs to be paid by the date.',
      readOnly: true,
    }),
    percent: PercentageSchema.meta({
      description: 'Percentage of the total that should be paid by the date.',
      readOnly: true,
    }).exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description: "If different from the parent document's base currency.",
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'PaymentDueDate contains an amount that should be paid by the given date.' })

export type PaymentDueDate = z.infer<typeof PaymentDueDateSchema>

export const PaymentTermDueDateSchema = z
  .object({
    type: z.literal('due_date').meta({ description: 'Type of terms to be applied.' }),
    detail: z
      .string()
      .meta({ description: 'Text detail of the chosen payment terms.', readOnly: true })
      .exactOptional(),
    notes: z
      .string()
      .meta({ description: 'Description of the conditions for payment.', readOnly: true })
      .exactOptional(),
    dueAt: z
      .array(PaymentDueDateSchema)
      .min(1)
      .meta({ description: 'When the payment is due.', readOnly: true }),
  })
  .meta({ description: 'PaymentTermDueDate defines the terms for payment on a specific date.' })

export type PaymentTermDueDate = z.infer<typeof PaymentTermDueDateSchema>

export const PaymentTermsSchema = z
  .union([PaymentTermInstantSchema, PaymentTermDueDateSchema])
  .meta({ description: 'PaymentTerms defines the terms for payment.' })

export type PaymentTerms = z.infer<typeof PaymentTermsSchema>

export const InvoicePaymentTermsSchema = z
  .object({
    terms: PaymentTermsSchema.meta({
      description: 'The terms of payment for the invoice.',
    }).exactOptional(),
  })
  .meta({ description: 'Payment contains details as to how the invoice should be paid.' })

export type InvoicePaymentTerms = z.infer<typeof InvoicePaymentTermsSchema>

export const ValidationIssueSeveritySchema = z
  .enum(['critical', 'warning'])
  .meta({
    description:
      'ValidationIssueSeverity describes the severity of a validation issue.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
  })

export type ValidationIssueSeverity = z.infer<typeof ValidationIssueSeveritySchema>

export const ValidationIssueSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ID of the charge or discount.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    severity: ValidationIssueSeveritySchema.meta({
      description: 'The severity of the issue.',
      readOnly: true,
    }),
    field: z
      .string()
      .meta({
        description: 'The field that the issue is related to, if available in JSON path format.',
        readOnly: true,
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description: 'Machine indentifiable code for the issue, if available.',
        readOnly: true,
      })
      .exactOptional(),
    component: z.string().meta({ description: 'Component reporting the issue.', readOnly: true }),
    message: z
      .string()
      .meta({ description: 'A human-readable description of the issue.', readOnly: true }),
    metadata: MetadataSchema.meta({
      description: 'Additional context for the issue.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'ValidationIssue captures any validation issues related to the invoice.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
  })

export type ValidationIssue = z.infer<typeof ValidationIssueSchema>

export const InvoiceAppExternalIdsSchema = z
  .object({
    invoicing: z
      .string()
      .meta({
        description: 'The external ID of the invoice in the invoicing app if available.',
        readOnly: true,
      })
      .exactOptional(),
    tax: z
      .string()
      .meta({
        description: 'The external ID of the invoice in the tax app if available.',
        readOnly: true,
      })
      .exactOptional(),
    payment: z
      .string()
      .meta({
        description: 'The external ID of the invoice in the payment app if available.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'InvoiceAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
  })

export type InvoiceAppExternalIds = z.infer<typeof InvoiceAppExternalIdsSchema>

export const InvoiceSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    type: InvoiceTypeSchema.meta({
      description:
        'Type of the invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.\n\nSupported types:\n- standard: A regular commercial invoice document between a supplier and customer.\n- credit_note: Reflects a refund either partial or complete of the preceding document. A credit note effectively *extends* the previous document.',
      readOnly: true,
    }),
    supplier: BillingPartySchema.meta({
      description: 'The taxable entity supplying the goods or services.',
    }),
    customer: BillingInvoiceCustomerExtendedDetailsSchema.meta({
      description: 'Legal entity receiving the goods or services.',
    }),
    number: InvoiceNumberSchema.meta({
      description:
        "Number specifies the human readable key used to reference this Invoice.\n\nThe invoice number can change in the draft phases, as we are allocating temporary draft\ninvoice numbers, but it's final as soon as the invoice gets finalized (issued state).\n\nPlease note that the number is (depending on the upstream settings) either unique for the\nwhole organization or unique for the customer, or in multi (stripe) account setups unique for the\naccount.",
      readOnly: true,
    }),
    currency: CurrencyCodeSchema.meta({
      description:
        'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
    }),
    preceding: z
      .array(InvoiceDocumentRefSchema)
      .meta({
        description:
          'Key information regarding previous invoices and potentially details as to why they were corrected.',
        readOnly: true,
      })
      .exactOptional(),
    totals: InvoiceTotalsSchema.meta({
      description: 'Summary of all the invoice totals, including taxes (calculated).',
      readOnly: true,
    }),
    status: InvoiceStatusSchema.meta({
      description:
        'The status of the invoice.\n\nThis field only conatins a simplified status, for more detailed information use the statusDetails field.',
      readOnly: true,
    }),
    statusDetails: InvoiceStatusDetailsSchema.meta({
      description: 'The details of the current invoice status.',
      readOnly: true,
    }),
    issuedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time the invoice was issued.\n\nDepending on the status of the invoice this can mean multiple things:\n- draft, gathering: The time the invoice will be issued based on the workflow settings.\n- issued: The time the invoice was issued.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    draftUntil: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time until the invoice is in draft status.\n\nOn draft invoice creation it is calculated from the workflow settings.\n\nIf manual approval is required, the draftUntil time is set.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    quantitySnapshotedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time when the quantity snapshots on the invoice lines were taken.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    collectionAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time when the invoice will be/has been collected.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    dueAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Due time of the fulfillment of the invoice (if available).',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    period: PeriodSchema.meta({
      description: "The period the invoice covers. If the invoice has no line items, it's not set.",
    }).exactOptional(),
    voidedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time the invoice was voided.\n\nIf the invoice was voided, this field will be set to the time the invoice was voided.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    sentToCustomerAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the invoice was sent to customer.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    workflow: InvoiceWorkflowSettingsSchema.meta({
      description:
        'The workflow associated with the invoice.\n\nIt is always a snapshot of the workflow settings at the time of invoice creation. The\nfield is optional as it should be explicitly requested with expand options.',
    }),
    lines: z
      .array(InvoiceLineSchema)
      .meta({
        description: 'List of invoice lines representing each of the items sold to the customer.',
      })
      .exactOptional(),
    payment: InvoicePaymentTermsSchema.meta({
      description: 'Information on when, how, and to whom the invoice should be paid.',
      readOnly: true,
    }).exactOptional(),
    validationIssues: z
      .array(ValidationIssueSchema)
      .meta({ description: 'Validation issues reported by the invoice workflow.', readOnly: true })
      .exactOptional(),
    externalIds: InvoiceAppExternalIdsSchema.meta({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Invoice represents an invoice in the system.' })

export type Invoice = z.infer<typeof InvoiceSchema>

export const InvoiceDiscountBaseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ID of the charge or discount.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    reason: BillingDiscountReasonSchema.meta({ description: 'Reason code.', readOnly: true }),
    description: z
      .string()
      .meta({ description: 'Text description as to why the discount was applied.', readOnly: true })
      .exactOptional(),
    externalIds: InvoiceLineAppExternalIdsSchema.meta({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoiceDiscountBase represents a charge or discount that can be applied to a line or the entire invoice.',
  })

export type InvoiceDiscountBase = z.infer<typeof InvoiceDiscountBaseSchema>

export const InvoiceExpandSchema = z
  .enum(['lines', 'preceding', 'workflow.apps'])
  .meta({
    description: 'InvoiceExpand specifies the parts of the invoice to expand in the list output.',
  })

export type InvoiceExpand = z.infer<typeof InvoiceExpandSchema>

export const InvoiceLineTypesSchema = z
  .enum(['flat_fee', 'usage_based'])
  .meta({
    description:
      'LineTypes represents the different types of lines that can be used in an invoice.',
    deprecated: true,
  })

export type InvoiceLineTypes = z.infer<typeof InvoiceLineTypesSchema>

export const InvoiceLineBaseSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'ID of the line.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    type: InvoiceLineTypesSchema.meta({
      description: "Type of the line.\n\nA line's type cannot be changed after creation.",
      deprecated: true,
      readOnly: true,
    }),
    managedBy: InvoiceLineManagedBySchema.meta({
      description:
        'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
      readOnly: true,
    }),
    status: InvoiceLineStatusSchema.meta({
      description:
        'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
      readOnly: true,
    }),
    discounts: InvoiceLineDiscountsSchema.meta({
      description:
        "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
      readOnly: true,
    }).exactOptional(),
    creditAllocations: z
      .array(InvoiceLineCreditAllocationSchema)
      .meta({
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      })
      .exactOptional(),
    invoice: InvoiceReferenceSchema.meta({
      description: 'The invoice this item belongs to.',
    }).exactOptional(),
    currency: CurrencyCodeSchema.meta({ description: 'The currency of this line.' }),
    taxes: z
      .array(InvoiceLineTaxItemSchema)
      .meta({ description: 'Taxes applied to the invoice totals.', readOnly: true })
      .exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description: 'Tax config specify the tax configuration for this line.',
      deprecated: true,
    }).exactOptional(),
    totals: InvoiceTotalsSchema.meta({ description: 'Totals for this line.', readOnly: true }),
    period: PeriodSchema.meta({
      description:
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
    }),
    invoiceAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this line item should be invoiced.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    externalIds: InvoiceLineAppExternalIdsSchema.meta({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }).exactOptional(),
    subscription: InvoiceLineSubscriptionReferenceSchema.meta({
      description:
        'Subscription are the references to the subscritpions that this line is related to.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoiceLine represents a single item or service sold to the customer.\n\nThis is a base class for all line types, and should not be used directly.',
  })

export type InvoiceLineBase = z.infer<typeof InvoiceLineBaseSchema>

export const InvoiceLineReplaceUpdateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description: 'Tax config specify the tax configuration for this line.',
      deprecated: true,
    }).exactOptional(),
    period: PeriodSchema.meta({
      description:
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
    }),
    invoiceAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this line item should be invoiced.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    price: RateCardUsageBasedPriceSchema.meta({
      description: 'Price of the usage-based item being sold.',
      deprecated: true,
    }).exactOptional(),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The feature that the usage is based on.', deprecated: true })
      .exactOptional(),
    rateCard: InvoiceUsageBasedRateCardSchema.meta({
      description:
        'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ description: 'The ID of the line.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] })
      .exactOptional(),
  })
  .meta({
    description:
      'InvoiceLineReplaceUpdate represents the update model for an UBP invoice line.\n\nThis type makes ID optional to allow for creating new lines as part of the update.',
  })

export type InvoiceLineReplaceUpdate = z.infer<typeof InvoiceLineReplaceUpdateSchema>

export const InvoiceOrderBySchema = z
  .enum(['customer.name', 'issuedAt', 'status', 'createdAt', 'updatedAt', 'periodStart'])
  .meta({ description: 'InvoiceOrderBy specifies the ordering options for invoice listing.' })

export type InvoiceOrderBy = z.infer<typeof InvoiceOrderBySchema>

export const InvoicePaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(InvoiceSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type InvoicePaginatedResponse = z.infer<typeof InvoicePaginatedResponseSchema>

export const InvoicePendingLineCreateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description: 'Tax config specify the tax configuration for this line.',
      deprecated: true,
    }).exactOptional(),
    period: PeriodSchema.meta({
      description:
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
    }),
    invoiceAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this line item should be invoiced.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    price: RateCardUsageBasedPriceSchema.meta({
      description: 'Price of the usage-based item being sold.',
      deprecated: true,
    }).exactOptional(),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The feature that the usage is based on.', deprecated: true })
      .exactOptional(),
    rateCard: InvoiceUsageBasedRateCardSchema.meta({
      description:
        'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoicePendingLineCreate represents the create model for an invoice line that is sold to the customer based on usage.',
  })

export type InvoicePendingLineCreate = z.infer<typeof InvoicePendingLineCreateSchema>

export const InvoicePendingLineCreateInputSchema = z
  .object({
    currency: CurrencyCodeSchema.meta({ description: 'The currency of the lines to be created.' }),
    lines: z
      .array(InvoicePendingLineCreateSchema)
      .min(1)
      .meta({ description: 'The lines to be created.' }),
  })
  .meta({
    description: 'InvoicePendingLineCreate represents the create model for a pending invoice line.',
  })

export type InvoicePendingLineCreateInput = z.infer<typeof InvoicePendingLineCreateInputSchema>

export const InvoicePendingLineCreateResponseSchema = z
  .object({
    lines: z
      .array(InvoiceLineSchema)
      .meta({ description: 'The lines that were created.', readOnly: true }),
    invoice: InvoiceSchema.meta({
      description: 'The invoice containing the created lines.',
      readOnly: true,
    }),
    isInvoiceNew: z
      .boolean()
      .meta({ description: 'Whether the invoice was newly created.', readOnly: true }),
  })
  .meta({
    description:
      'InvoicePendingLineCreateResponse represents the response from the create pending line endpoint.',
  })

export type InvoicePendingLineCreateResponse = z.infer<
  typeof InvoicePendingLineCreateResponseSchema
>

export const InvoicePendingLinesActionFiltersInputSchema = z
  .object({
    lineIds: z
      .array(
        z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      )
      .meta({
        description:
          'The pending line items to include in the invoice, if not provided:\n- all line items that have invoice_at < asOf will be included\n- [progressive billing only] all usage based line items will be included up to asOf, new\nusage-based line items will be staged for the rest of the billing cycle\n\nAll lineIDs present in the list, must exists and must be invoicable as of asOf, or the action will fail.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'InvoicePendingLinesActionFiltersInput specifies which lines to include in the invoice.',
  })

export type InvoicePendingLinesActionFiltersInput = z.infer<
  typeof InvoicePendingLinesActionFiltersInputSchema
>

export const InvoicePendingLinesActionInputSchema = z
  .object({
    filters: InvoicePendingLinesActionFiltersInputSchema.meta({
      description: 'Filters to apply when creating the invoice.',
    }).exactOptional(),
    asOf: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time as of which the invoice is created.\n\nIf not provided, the current time is used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The customer ID for which to create the invoice.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    progressiveBillingOverride: z
      .boolean()
      .meta({
        description:
          "Override the progressive billing setting of the customer.\n\nCan be used to disable/enable progressive billing in case the business logic\nrequires it, if not provided the billing profile's progressive billing setting will be used.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'BillingInvoiceActionInput is the input for creating an invoice.\n\nInvoice creation is always based on already pending line items created by the billingCreateLineByCustomer\noperation. Empty invoices are not allowed.',
  })

export type InvoicePendingLinesActionInput = z.infer<typeof InvoicePendingLinesActionInputSchema>

export const InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema = z
  .object({
    autoAdvance: z
      .boolean()
      .default(true)
      .meta({
        description: 'Whether to automatically issue the invoice after the draftPeriod has passed.',
      })
      .exactOptional(),
    draftPeriod: z
      .string()
      .default('P0D')
      .meta({
        description: 'The period for the invoice to be kept in draft status for manual reviews.',
        examples: ['P1D'],
      })
      .exactOptional(),
    dueAfter: z
      .string()
      .default('P30D')
      .meta({
        description:
          "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
        examples: ['P30D'],
      })
      .exactOptional(),
    subscriptionEndProrationMode:
      BillingWorkflowInvoicingSubscriptionEndProrationModeSchema.default('bill_actual_period')
        .meta({
          description: 'Controls how subscription-ending shortened service periods are billed.',
        })
        .exactOptional(),
    defaultTaxConfig: TaxConfigSchema.meta({
      description:
        "Default tax configuration to apply to the invoices.\n\nSetting a tax code (`stripe.code` / `taxCodeId`) on a profile's default tax config is\ndeprecated and can no longer be added or changed: the organization default tax code is\nused instead. Existing tax-code values may still be removed, and `behavior` remains\nfully supported.",
    }).exactOptional(),
  })
  .meta({
    description:
      'InvoiceWorkflowInvoicingSettingsReplaceUpdate represents the update model for the invoicing settings of an invoice workflow.',
  })

export type InvoiceWorkflowInvoicingSettingsReplaceUpdate = z.infer<
  typeof InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema
>

export const InvoiceWorkflowSettingsReplaceUpdateSchema = z
  .object({
    invoicing: InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema.meta({
      description: 'The invoicing settings for this workflow',
    }),
    payment: BillingWorkflowPaymentSettingsSchema.meta({
      description: 'The payment settings for this workflow',
    }),
  })
  .meta({
    description:
      "Mutable workflow settings for an invoice.\n\nOther fields on the invoice's workflow are not mutable, they serve as a history of the invoice's workflow\nat creation time.",
  })

export type InvoiceWorkflowSettingsReplaceUpdate = z.infer<
  typeof InvoiceWorkflowSettingsReplaceUpdateSchema
>

export const InvoiceWorkflowReplaceUpdateSchema = z
  .object({
    workflow: InvoiceWorkflowSettingsReplaceUpdateSchema.meta({
      description: 'The workflow used for this invoice.',
    }),
  })
  .meta({
    description:
      'InvoiceWorkflowReplaceUpdate represents the update model for an invoice workflow.\n\nFields that are immutable a re removed from the model. This is based on InvoiceWorkflowSettings.',
  })

export type InvoiceWorkflowReplaceUpdate = z.infer<typeof InvoiceWorkflowReplaceUpdateSchema>

export const InvoiceReplaceUpdateSchema = z
  .object({
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    supplier: BillingPartyReplaceUpdateSchema.meta({
      description: 'The supplier of the lines included in the invoice.',
    }),
    customer: BillingPartyReplaceUpdateSchema.meta({
      description: 'The customer the invoice is sent to.',
    }),
    lines: z
      .array(InvoiceLineReplaceUpdateSchema)
      .meta({ description: 'The lines included in the invoice.' }),
    workflow: InvoiceWorkflowReplaceUpdateSchema.meta({
      description: 'The workflow settings for the invoice.',
    }),
  })
  .meta({ description: 'InvoiceReplaceUpdate represents the update model for an invoice.' })

export type InvoiceReplaceUpdate = z.infer<typeof InvoiceReplaceUpdateSchema>

export const InvoiceSimulationLineSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description: 'Tax config specify the tax configuration for this line.',
      deprecated: true,
    }).exactOptional(),
    period: PeriodSchema.meta({
      description:
        'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
    }),
    invoiceAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this line item should be invoiced.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    price: RateCardUsageBasedPriceSchema.meta({
      description: 'Price of the usage-based item being sold.',
      deprecated: true,
    }).exactOptional(),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The feature that the usage is based on.', deprecated: true })
      .exactOptional(),
    rateCard: InvoiceUsageBasedRateCardSchema.meta({
      description:
        'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
    }).exactOptional(),
    quantity: NumericSchema.meta({ description: 'The quantity of the item being sold.' }),
    preLinePeriodQuantity: NumericSchema.meta({
      description:
        "The quantity of the item used before this line's period, if the line is billed progressively.",
    }).exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'ID of the line. If not specified it will be auto-generated.\n\nWhen discounts are specified, this must be provided, so that the discount can reference it.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'InvoiceSimulationLine represents a usage-based line item that can be input to the simulation endpoint.',
  })

export type InvoiceSimulationLine = z.infer<typeof InvoiceSimulationLineSchema>

export const InvoiceSimulationInputSchema = z
  .object({
    number: InvoiceNumberSchema.meta({ description: 'The number of the invoice.' }).exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description:
        'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
    }),
    lines: z
      .array(InvoiceSimulationLineSchema)
      .meta({ description: 'Lines to be included in the generated invoice.' }),
  })
  .meta({ description: 'InvoiceSimulationInput is the input for simulating an invoice.' })

export type InvoiceSimulationInput = z.infer<typeof InvoiceSimulationInputSchema>

export const ListAppsRequestSchema = z
  .object({
    page: z
      .int()
      .min(1)
      .default(1)
      .meta({ description: 'Page index.\n\nDefault is 1.', examples: [1] })
      .exactOptional(),
    pageSize: z
      .int()
      .min(1)
      .max(1000)
      .default(100)
      .meta({
        description: 'The maximum number of items per page.\n\nDefault is 100.',
        examples: [100],
      })
      .exactOptional(),
  })
  .meta({ description: 'Query params for listing installed apps' })

export type ListAppsRequest = z.infer<typeof ListAppsRequestSchema>

export const ListEntitlementsResultSchema = z
  .xor([z.array(EntitlementSchema), EntitlementPaginatedResponseSchema])
  .meta({ description: 'List entitlements result' })

export type ListEntitlementsResult = z.infer<typeof ListEntitlementsResultSchema>

export const ListFeaturesResultSchema = z
  .xor([z.array(FeatureSchema), FeaturePaginatedResponseSchema])
  .meta({ description: 'List features result' })

export type ListFeaturesResult = z.infer<typeof ListFeaturesResultSchema>

export const MarketplaceInstallRequestPayloadSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
      })
      .exactOptional(),
    createBillingProfile: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Marketplace install request payload.' })

export type MarketplaceInstallRequestPayload = z.infer<
  typeof MarketplaceInstallRequestPayloadSchema
>

export const MarketplaceInstallResponseSchema = z
  .object({
    app: AppSchema,
    defaultForCapabilityTypes: z
      .array(AppCapabilityTypeSchema)
      .meta({ description: 'Default for capabilities' }),
  })
  .meta({ description: 'Marketplace install response.' })

export type MarketplaceInstallResponse = z.infer<typeof MarketplaceInstallResponseSchema>

export const MarketplaceListingPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z
      .array(MarketplaceListingSchema)
      .meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type MarketplaceListingPaginatedResponse = z.infer<
  typeof MarketplaceListingPaginatedResponseSchema
>

export const MeterAggregationSchema = z
  .enum(['SUM', 'COUNT', 'UNIQUE_COUNT', 'AVG', 'MIN', 'MAX', 'LATEST'])
  .meta({ description: 'The aggregation type to use for the meter.' })

export type MeterAggregation = z.infer<typeof MeterAggregationSchema>

export const MeterSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      })
      .exactOptional(),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
        examples: ['tokens_total'],
      }),
    aggregation: MeterAggregationSchema.meta({
      description: 'The aggregation type to use for the meter.',
      examples: ['SUM'],
    }),
    eventType: z
      .string()
      .min(1)
      .meta({ description: 'The event type to aggregate.', examples: ['prompt'] }),
    eventFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    valueProperty: z
      .string()
      .min(1)
      .meta({
        description:
          "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
        examples: ['$.tokens'],
      })
      .exactOptional(),
    groupBy: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        examples: [{ type: '$.type' }],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.nullable()
      .meta({
        description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'A meter is a configuration that defines how to match and aggregate events.',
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
  })

export type Meter = z.infer<typeof MeterSchema>

export const MeterCreateSchema = z
  .object({
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      })
      .exactOptional(),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
        examples: ['tokens_total'],
      }),
    aggregation: MeterAggregationSchema.meta({
      description: 'The aggregation type to use for the meter.',
      examples: ['SUM'],
    }),
    eventType: z
      .string()
      .min(1)
      .meta({ description: 'The event type to aggregate.', examples: ['prompt'] }),
    eventFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    valueProperty: z
      .string()
      .min(1)
      .meta({
        description:
          "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
        examples: ['$.tokens'],
      })
      .exactOptional(),
    groupBy: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        examples: [{ type: '$.type' }],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A meter create model.',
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
  })

export type MeterCreate = z.infer<typeof MeterCreateSchema>

export const MeterOrderBySchema = z
  .enum(['key', 'name', 'aggregation', 'createdAt', 'updatedAt'])
  .meta({ description: 'Order by options for meters.' })

export type MeterOrderBy = z.infer<typeof MeterOrderBySchema>

export const WindowSizeSchema = z
  .enum(['MINUTE', 'HOUR', 'DAY', 'MONTH'])
  .meta({ description: 'Aggregation window size.' })

export type WindowSize = z.infer<typeof WindowSizeSchema>

export const MeterQueryRequestSchema = z
  .object({
    clientId: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description: 'Client ID\nUseful to track progress of a query.',
        examples: ['f74e58ed-94ce-4041-ae06-cf45420451a3'],
      })
      .exactOptional(),
    from: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Start date-time in RFC 3339 format.\n\nInclusive.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'End date-time in RFC 3339 format.\n\nInclusive.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    windowSize: WindowSizeSchema.meta({
      description:
        'If not specified, a single usage aggregate will be returned for the entirety of the specified period for each subject and group.',
      examples: ['DAY'],
    }).exactOptional(),
    windowTimeZone: z
      .string()
      .default('UTC')
      .meta({
        description:
          'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
        examples: ['UTC'],
      })
      .exactOptional(),
    subject: z
      .array(z.string())
      .max(100)
      .meta({
        description: 'Filtering by multiple subjects.',
        examples: [['subject-1', 'subject-2']],
      })
      .exactOptional(),
    filterCustomerId: z
      .array(z.string())
      .max(100)
      .meta({ description: 'Filtering by multiple customers.', examples: [['id-1', 'id-2']] })
      .exactOptional(),
    filterGroupBy: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description: 'Simple filter for group bys with exact match.',
        examples: [{ model: ['gpt-4-turbo', 'gpt-4o'], type: ['prompt'] }],
      })
      .exactOptional(),
    advancedMeterGroupByFilters: z
      .record(z.string(), FilterStringSchema)
      .meta({
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
      })
      .exactOptional(),
    groupBy: z
      .array(z.string())
      .max(100)
      .meta({
        description:
          'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
        examples: [['model', 'type']],
      })
      .exactOptional(),
  })
  .meta({ description: 'A meter query request.' })

export type MeterQueryRequest = z.infer<typeof MeterQueryRequestSchema>

export const MeterQueryRowSchema = z
  .object({
    value: z.number().meta({ description: 'The aggregated value.' }),
    windowStart: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start of the window the value is aggregated over.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    windowEnd: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end of the window the value is aggregated over.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    subject: z
      .string()
      .nullable()
      .meta({
        description:
          'The subject the value is aggregated over.\nIf not specified, the value is aggregated over all subjects.',
      }),
    customerId: z
      .string()
      .meta({ description: 'The customer ID the value is aggregated over.' })
      .exactOptional(),
    groupBy: z
      .record(z.string(), z.string().nullable())
      .meta({ description: 'The group by values the value is aggregated over.' }),
  })
  .meta({
    description: 'A row in the result of a meter query.',
    examples: [
      {
        value: 12,
        windowStart: '2023-01-01T00:00:00Z',
        windowEnd: '2023-01-02T00:00:00Z',
        subject: 'customer-1',
        groupBy: { model: 'gpt-4-turbo', type: 'prompt' },
      },
    ],
  })

export type MeterQueryRow = z.infer<typeof MeterQueryRowSchema>

export const MeterQueryResultSchema = z
  .object({
    from: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The start of the period the usage is queried from.\nIf not specified, the usage is queried from the beginning of time.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The end of the period the usage is queried to.\nIf not specified, the usage is queried up to the current time.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    windowSize: WindowSizeSchema.meta({
      description:
        'The window size that the usage is aggregated.\nIf not specified, the usage is aggregated over the entire period.',
    }).exactOptional(),
    data: z
      .array(MeterQueryRowSchema)
      .meta({
        description: 'The usage data.\nIf no data is available, an empty array is returned.',
      }),
  })
  .meta({
    description: 'The result of a meter query.',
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
  })

export type MeterQueryResult = z.infer<typeof MeterQueryResultSchema>

export const MeterUpdateSchema = z
  .object({
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      })
      .exactOptional(),
    groupBy: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        examples: [{ type: '$.type' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A meter update model.\n\nOnly the properties that can be updated are included.\nFor example, the slug and aggregation cannot be updated.',
    examples: [
      {
        name: 'Tokens Total',
        description: 'AI Token Usage',
        groupBy: { model: '$.model', type: '$.type' },
      },
    ],
  })

export type MeterUpdate = z.infer<typeof MeterUpdateSchema>

export const NotFoundProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description:
    'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
})

export type NotFoundProblemResponse = z.infer<typeof NotFoundProblemResponseSchema>

export const NotImplementedProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description: 'The server does not support the functionality required to fulfill the request.',
})

export type NotImplementedProblemResponse = z.infer<typeof NotImplementedProblemResponseSchema>

export const NotificationEventTypeSchema = z
  .enum([
    'entitlements.balance.threshold',
    'entitlements.reset',
    'invoice.created',
    'invoice.updated',
  ])
  .meta({ description: 'Type of the notification event.' })

export type NotificationEventType = z.infer<typeof NotificationEventTypeSchema>

export const NotificationChannelWebhookSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Identifies the notification channel.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    type: z.literal('WEBHOOK').meta({ description: 'Notification channel type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'User friendly name of the channel.', examples: ['customer-webhook'] }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the channel is disabled or not.', examples: [true] })
      .exactOptional(),
    eventTypeFilter: z
      .array(NotificationEventTypeSchema)
      .meta({
        description:
          'Event types subscribed to by this channel, using legacy names.\nAn empty list means no events are forwarded.',
        readOnly: true,
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'Webhook URL where the notification is sent.',
        examples: ['https://example.com/webhook'],
      }),
    customHeaders: z
      .record(z.string(), z.string())
      .meta({ description: 'Custom HTTP headers sent as part of the webhook request.' })
      .exactOptional(),
    signingSecret: z
      .string()
      .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
      .meta({
        description:
          'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
        examples: ['whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Notification channel with webhook type.' })

export type NotificationChannelWebhook = z.infer<typeof NotificationChannelWebhookSchema>

export const NotificationChannelSchema = NotificationChannelWebhookSchema.meta({
  description: 'Notification channel.',
})

export type NotificationChannel = z.infer<typeof NotificationChannelSchema>

export const NotificationChannelWebhookCreateRequestSchema = z
  .object({
    type: z.literal('WEBHOOK').meta({ description: 'Notification channel type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'User friendly name of the channel.', examples: ['customer-webhook'] }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the channel is disabled or not.', examples: [true] })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'Webhook URL where the notification is sent.',
        examples: ['https://example.com/webhook'],
      }),
    customHeaders: z
      .record(z.string(), z.string())
      .meta({ description: 'Custom HTTP headers sent as part of the webhook request.' })
      .exactOptional(),
    signingSecret: z
      .string()
      .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
      .meta({
        description:
          'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
        examples: ['whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request with input parameters for creating new notification channel with webhook type.',
  })

export type NotificationChannelWebhookCreateRequest = z.infer<
  typeof NotificationChannelWebhookCreateRequestSchema
>

export const NotificationChannelCreateRequestSchema =
  NotificationChannelWebhookCreateRequestSchema.meta({
    description: 'Union type for requests creating new notification channel with certain type.',
  })

export type NotificationChannelCreateRequest = z.infer<
  typeof NotificationChannelCreateRequestSchema
>

export const NotificationChannelTypeSchema = z
  .literal('WEBHOOK')
  .meta({ description: 'Type of the notification channel.' })

export type NotificationChannelType = z.infer<typeof NotificationChannelTypeSchema>

export const NotificationChannelMetaSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Identifies the notification channel.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    type: NotificationChannelTypeSchema.meta({ description: 'Notification channel type.' }),
  })
  .meta({ description: 'Metadata only fields of a notification channel.' })

export type NotificationChannelMeta = z.infer<typeof NotificationChannelMetaSchema>

export const NotificationChannelOrderBySchema = z
  .enum(['id', 'type', 'createdAt', 'updatedAt'])
  .meta({ description: 'Order by options for notification channels.' })

export type NotificationChannelOrderBy = z.infer<typeof NotificationChannelOrderBySchema>

export const NotificationChannelPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z
      .array(NotificationChannelSchema)
      .meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type NotificationChannelPaginatedResponse = z.infer<
  typeof NotificationChannelPaginatedResponseSchema
>

export const NotificationRuleBalanceThresholdValueTypeSchema = z
  .enum(['PERCENT', 'NUMBER', 'balance_value', 'usage_percentage', 'usage_value'])
  .meta({
    description:
      'Type of the rule in the balance threshold specification:\n* `balance_value`: threshold defined by the remaining balance value based on usage and the total of grants in the current usage period\n* `usage_percentage`: threshold defined by the usage percentage compared to the total of grants in the current usage period\n* `usage_value`: threshold defined by the usage value in the current usage period\n* `NUMBER` (**deprecated**): see `usage_value`\n* `PERCENT` (**deprecated**): see `usage_percentage`',
  })

export type NotificationRuleBalanceThresholdValueType = z.infer<
  typeof NotificationRuleBalanceThresholdValueTypeSchema
>

export const NotificationRuleBalanceThresholdValueSchema = z
  .object({
    value: z.number().meta({ description: 'Value of the threshold.', examples: [100] }),
    type: NotificationRuleBalanceThresholdValueTypeSchema.meta({
      description: 'Type of the threshold.',
      examples: ['usage_value'],
    }),
  })
  .meta({ description: 'Threshold value with multiple supported types.' })

export type NotificationRuleBalanceThresholdValue = z.infer<
  typeof NotificationRuleBalanceThresholdValueSchema
>

export const NotificationRuleBalanceThresholdSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Identifies the notification rule.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    type: z
      .literal('entitlements.balance.threshold')
      .meta({ description: 'Notification rule type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'The user friendly name of the notification rule.',
        examples: ['Balance threshold reached'],
      }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled or not.', examples: [true] })
      .exactOptional(),
    channels: z
      .array(NotificationChannelMetaSchema)
      .meta({ description: 'List of notification channels the rule applies to.' }),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    thresholds: z
      .array(NotificationRuleBalanceThresholdValueSchema)
      .min(1)
      .max(10)
      .meta({ description: 'List of thresholds the rule suppose to be triggered.' }),
    features: z
      .array(FeatureMetaSchema)
      .min(1)
      .meta({ description: 'Optional field containing list of features the rule applies to.' })
      .exactOptional(),
  })
  .meta({ description: 'Notification rule with entitlements.balance.threshold type.' })

export type NotificationRuleBalanceThreshold = z.infer<
  typeof NotificationRuleBalanceThresholdSchema
>

export const NotificationRuleEntitlementResetSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Identifies the notification rule.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    type: z.literal('entitlements.reset').meta({ description: 'Notification rule type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'The user friendly name of the notification rule.',
        examples: ['Balance threshold reached'],
      }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled or not.', examples: [true] })
      .exactOptional(),
    channels: z
      .array(NotificationChannelMetaSchema)
      .meta({ description: 'List of notification channels the rule applies to.' }),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    features: z
      .array(FeatureMetaSchema)
      .min(1)
      .meta({ description: 'Optional field containing list of features the rule applies to.' })
      .exactOptional(),
  })
  .meta({ description: 'Notification rule with entitlements.reset type.' })

export type NotificationRuleEntitlementReset = z.infer<
  typeof NotificationRuleEntitlementResetSchema
>

export const NotificationRuleInvoiceCreatedSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Identifies the notification rule.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    type: z.literal('invoice.created').meta({ description: 'Notification rule type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'The user friendly name of the notification rule.',
        examples: ['Balance threshold reached'],
      }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled or not.', examples: [true] })
      .exactOptional(),
    channels: z
      .array(NotificationChannelMetaSchema)
      .meta({ description: 'List of notification channels the rule applies to.' }),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Notification rule with invoice.created type.' })

export type NotificationRuleInvoiceCreated = z.infer<typeof NotificationRuleInvoiceCreatedSchema>

export const NotificationRuleInvoiceUpdatedSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Identifies the notification rule.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    type: z.literal('invoice.updated').meta({ description: 'Notification rule type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'The user friendly name of the notification rule.',
        examples: ['Balance threshold reached'],
      }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled or not.', examples: [true] })
      .exactOptional(),
    channels: z
      .array(NotificationChannelMetaSchema)
      .meta({ description: 'List of notification channels the rule applies to.' }),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Notification rule with invoice.updated type.' })

export type NotificationRuleInvoiceUpdated = z.infer<typeof NotificationRuleInvoiceUpdatedSchema>

export const NotificationRuleSchema = z
  .xor([
    z.intersection(
      NotificationRuleBalanceThresholdSchema,
      z.object({ type: z.literal('entitlements.balance.threshold') }),
    ),
    z.intersection(
      NotificationRuleEntitlementResetSchema,
      z.object({ type: z.literal('entitlements.reset') }),
    ),
    z.intersection(
      NotificationRuleInvoiceCreatedSchema,
      z.object({ type: z.literal('invoice.created') }),
    ),
    z.intersection(
      NotificationRuleInvoiceUpdatedSchema,
      z.object({ type: z.literal('invoice.updated') }),
    ),
  ])
  .meta({ description: 'Notification Rule.' })

export type NotificationRule = z.infer<typeof NotificationRuleSchema>

export const NotificationEventDeliveryStatusStateSchema = z
  .enum(['SUCCESS', 'FAILED', 'SENDING', 'PENDING', 'RESENDING'])
  .meta({ description: 'The delivery state of the notification event to the channel.' })

export type NotificationEventDeliveryStatusState = z.infer<
  typeof NotificationEventDeliveryStatusStateSchema
>

export const NotificationEventDeliveryAttemptSchema = z
  .object({
    state: NotificationEventDeliveryStatusStateSchema.meta({
      description: 'State of teh delivery attempt.',
      examples: ['SUCCESS'],
      readOnly: true,
    }),
    response: EventDeliveryAttemptResponseSchema.meta({
      description: 'Response returned by the notification event recipient.',
      readOnly: true,
    }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of the delivery attempt.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
  })
  .meta({ description: 'The delivery attempt of the notification event.' })

export type NotificationEventDeliveryAttempt = z.infer<
  typeof NotificationEventDeliveryAttemptSchema
>

export const NotificationEventDeliveryStatusSchema = z
  .object({
    state: NotificationEventDeliveryStatusStateSchema.meta({
      description: 'Delivery state of the notification event to the channel.',
      examples: ['SUCCESS'],
      readOnly: true,
    }),
    reason: z
      .string()
      .meta({
        description: 'The reason of the last deliverry state update.',
        examples: ['Failed to dispatch event due to provider error.'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the status was last updated in RFC 3339 format.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    channel: NotificationChannelMetaSchema.meta({
      description: 'Notification channel the delivery status associated with.',
      readOnly: true,
    }),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    nextAttempt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp of the next delivery attempt. If null it means there will be no more delivery attempts.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    attempts: z
      .array(NotificationEventDeliveryAttemptSchema)
      .meta({ description: 'List of delivery attempts.', readOnly: true }),
  })
  .meta({ description: 'The delivery status of the notification event.' })

export type NotificationEventDeliveryStatus = z.infer<typeof NotificationEventDeliveryStatusSchema>

export const SubjectSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the subject.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    key: z
      .string()
      .meta({
        description:
          'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
        examples: ['customer-db-id-123'],
      }),
    displayName: z
      .string()
      .nullable()
      .meta({
        description: 'A human-readable display name for the subject.',
        examples: ['Customer Name'],
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .nullable()
      .meta({ description: 'Metadata for the subject.', examples: [{ hubspotId: '123456' }] })
      .exactOptional(),
    currentPeriodStart: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start of the current period for the subject.',
        examples: ['2023-01-01T00:00:00Z'],
        deprecated: true,
      })
      .exactOptional(),
    currentPeriodEnd: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end of the current period for the subject.',
        examples: ['2023-02-01T00:00:00Z'],
        deprecated: true,
      })
      .exactOptional(),
    stripeCustomerId: z
      .string()
      .nullable()
      .meta({
        description: 'The Stripe customer ID for the subject.',
        examples: ['cus_JMOlctsKV8'],
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A subject is a unique identifier for a usage attribution by its key.\nSubjects only exist in the concept of metering.\nSubjects are optional to create and work as an enrichment for the subject key like displayName, metadata, etc.\nSubjects are useful when you are reporting usage events with your own database ID but want to enrich the subject with a human-readable name or metadata.\nFor most use cases, a subject is equivalent to a customer.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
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
  })

export type Subject = z.infer<typeof SubjectSchema>

export const NotificationEventEntitlementValuePayloadBaseSchema = z
  .object({
    entitlement: EntitlementMeteredSchema.meta({ readOnly: true }),
    feature: FeatureSchema.meta({ readOnly: true }),
    subject: SubjectSchema.meta({ readOnly: true }),
    value: EntitlementValueSchema.meta({ readOnly: true }),
    customer: CustomerSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Base data for any payload with entitlement entitlement value.' })

export type NotificationEventEntitlementValuePayloadBase = z.infer<
  typeof NotificationEventEntitlementValuePayloadBaseSchema
>

export const NotificationEventResetPayloadSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the notification event the payload belongs to.',
        examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
        readOnly: true,
      }),
    type: z
      .literal('entitlements.reset')
      .meta({ description: 'Type of the notification event.', readOnly: true }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    data: NotificationEventEntitlementValuePayloadBaseSchema.meta({
      description: 'The data of the payload.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Payload for notification event with `entitlements.reset` type.' })

export type NotificationEventResetPayload = z.infer<typeof NotificationEventResetPayloadSchema>

export const NotificationEventBalanceThresholdPayloadDataSchema = z
  .object({
    entitlement: EntitlementMeteredSchema.meta({ readOnly: true }),
    feature: FeatureSchema.meta({ readOnly: true }),
    subject: SubjectSchema.meta({ readOnly: true }),
    value: EntitlementValueSchema.meta({ readOnly: true }),
    customer: CustomerSchema.meta({ readOnly: true }).exactOptional(),
    threshold: NotificationRuleBalanceThresholdValueSchema.meta({ readOnly: true }),
  })
  .meta({
    description:
      'Data of the payload for notification event with `entitlements.balance.threshold` type.',
  })

export type NotificationEventBalanceThresholdPayloadData = z.infer<
  typeof NotificationEventBalanceThresholdPayloadDataSchema
>

export const NotificationEventBalanceThresholdPayloadSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the notification event the payload belongs to.',
        examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
        readOnly: true,
      }),
    type: z
      .literal('entitlements.balance.threshold')
      .meta({ description: 'Type of the notification event.', readOnly: true }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    data: NotificationEventBalanceThresholdPayloadDataSchema.meta({
      description: 'The data of the payload.',
      readOnly: true,
    }),
  })
  .meta({
    description: 'Payload for notification event with `entitlements.balance.threshold` type.',
  })

export type NotificationEventBalanceThresholdPayload = z.infer<
  typeof NotificationEventBalanceThresholdPayloadSchema
>

export const NotificationEventInvoiceCreatedPayloadSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the notification event the payload belongs to.',
        examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
        readOnly: true,
      }),
    type: z
      .literal('invoice.created')
      .meta({ description: 'Type of the notification event.', readOnly: true }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    data: InvoiceSchema.meta({ description: 'The data of the payload.', readOnly: true }),
  })
  .meta({ description: 'Payload for notification event with `invoice.created` type.' })

export type NotificationEventInvoiceCreatedPayload = z.infer<
  typeof NotificationEventInvoiceCreatedPayloadSchema
>

export const NotificationEventInvoiceUpdatedPayloadSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the notification event the payload belongs to.',
        examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
        readOnly: true,
      }),
    type: z
      .literal('invoice.updated')
      .meta({ description: 'Type of the notification event.', readOnly: true }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    data: InvoiceSchema.meta({ description: 'The data of the payload.', readOnly: true }),
  })
  .meta({ description: 'Payload for notification event with `invoice.updated` type.' })

export type NotificationEventInvoiceUpdatedPayload = z.infer<
  typeof NotificationEventInvoiceUpdatedPayloadSchema
>

export const NotificationEventPayloadSchema = z
  .xor([
    z.intersection(
      NotificationEventResetPayloadSchema,
      z.object({ type: z.literal('entitlements.reset') }),
    ),
    z.intersection(
      NotificationEventBalanceThresholdPayloadSchema,
      z.object({ type: z.literal('entitlements.balance.threshold') }),
    ),
    z.intersection(
      NotificationEventInvoiceCreatedPayloadSchema,
      z.object({ type: z.literal('invoice.created') }),
    ),
    z.intersection(
      NotificationEventInvoiceUpdatedPayloadSchema,
      z.object({ type: z.literal('invoice.updated') }),
    ),
  ])
  .meta({ description: 'The delivery status of the notification event.' })

export type NotificationEventPayload = z.infer<typeof NotificationEventPayloadSchema>

export const NotificationEventSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier of the notification event.',
        examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
        readOnly: true,
      }),
    type: NotificationEventTypeSchema.meta({
      description: 'Type of the notification event.',
      readOnly: true,
    }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    rule: NotificationRuleSchema.meta({
      description: 'The nnotification rule which generated this event.',
      readOnly: true,
    }),
    deliveryStatus: z
      .array(NotificationEventDeliveryStatusSchema)
      .meta({ description: 'The delivery status of the notification event.', readOnly: true }),
    payload: NotificationEventPayloadSchema.meta({
      description: 'Timestamp when the notification event was created in RFC 3339 format.',
      readOnly: true,
    }),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Type of the notification event.' })

export type NotificationEvent = z.infer<typeof NotificationEventSchema>

export const NotificationEventOrderBySchema = z
  .enum(['id', 'createdAt'])
  .meta({ description: 'Order by options for notification channels.' })

export type NotificationEventOrderBy = z.infer<typeof NotificationEventOrderBySchema>

export const NotificationEventPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(NotificationEventSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type NotificationEventPaginatedResponse = z.infer<
  typeof NotificationEventPaginatedResponseSchema
>

export const NotificationEventResendRequestSchema = z
  .object({
    channels: z
      .array(
        z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      )
      .meta({ description: 'Notification channels to which the event should be re-sent.' })
      .exactOptional(),
  })
  .meta({ description: 'A notification event that will be re-sent.' })

export type NotificationEventResendRequest = z.infer<typeof NotificationEventResendRequestSchema>

export const NotificationRuleBalanceThresholdCreateRequestSchema = z
  .object({
    type: z
      .literal('entitlements.balance.threshold')
      .meta({ description: 'Notification rule type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'The user friendly name of the notification rule.',
        examples: ['Balance threshold reached'],
      }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled or not.', examples: [true] })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    thresholds: z
      .array(NotificationRuleBalanceThresholdValueSchema)
      .min(1)
      .max(10)
      .meta({ description: 'List of thresholds the rule suppose to be triggered.' }),
    channels: z
      .array(
        z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      )
      .min(1)
      .meta({ description: 'List of notification channels the rule is applied to.' }),
    features: z
      .array(
        z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
          }),
      )
      .min(1)
      .meta({
        description:
          'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request with input parameters for creating new notification rule with entitlements.balance.threshold type.',
  })

export type NotificationRuleBalanceThresholdCreateRequest = z.infer<
  typeof NotificationRuleBalanceThresholdCreateRequestSchema
>

export const NotificationRuleEntitlementResetCreateRequestSchema = z
  .object({
    type: z.literal('entitlements.reset').meta({ description: 'Notification rule type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'The user friendly name of the notification rule.',
        examples: ['Balance threshold reached'],
      }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled or not.', examples: [true] })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    channels: z
      .array(
        z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      )
      .min(1)
      .meta({ description: 'List of notification channels the rule is applied to.' }),
    features: z
      .array(
        z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
          }),
      )
      .min(1)
      .meta({
        description:
          'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request with input parameters for creating new notification rule with entitlements.reset type.',
  })

export type NotificationRuleEntitlementResetCreateRequest = z.infer<
  typeof NotificationRuleEntitlementResetCreateRequestSchema
>

export const NotificationRuleInvoiceCreatedCreateRequestSchema = z
  .object({
    type: z.literal('invoice.created').meta({ description: 'Notification rule type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'The user friendly name of the notification rule.',
        examples: ['Balance threshold reached'],
      }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled or not.', examples: [true] })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    channels: z
      .array(
        z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      )
      .min(1)
      .meta({ description: 'List of notification channels the rule is applied to.' }),
  })
  .meta({
    description:
      'Request with input parameters for creating new notification rule with invoice.created type.',
  })

export type NotificationRuleInvoiceCreatedCreateRequest = z.infer<
  typeof NotificationRuleInvoiceCreatedCreateRequestSchema
>

export const NotificationRuleInvoiceUpdatedCreateRequestSchema = z
  .object({
    type: z.literal('invoice.updated').meta({ description: 'Notification rule type.' }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'The user friendly name of the notification rule.',
        examples: ['Balance threshold reached'],
      }),
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled or not.', examples: [true] })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    channels: z
      .array(
        z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      )
      .min(1)
      .meta({ description: 'List of notification channels the rule is applied to.' }),
  })
  .meta({
    description:
      'Request with input parameters for creating new notification rule with invoice.updated  type.',
  })

export type NotificationRuleInvoiceUpdatedCreateRequest = z.infer<
  typeof NotificationRuleInvoiceUpdatedCreateRequestSchema
>

export const NotificationRuleCreateRequestSchema = z
  .xor([
    z.intersection(
      NotificationRuleBalanceThresholdCreateRequestSchema,
      z.object({ type: z.literal('entitlements.balance.threshold') }),
    ),
    z.intersection(
      NotificationRuleEntitlementResetCreateRequestSchema,
      z.object({ type: z.literal('entitlements.reset') }),
    ),
    z.intersection(
      NotificationRuleInvoiceCreatedCreateRequestSchema,
      z.object({ type: z.literal('invoice.created') }),
    ),
    z.intersection(
      NotificationRuleInvoiceUpdatedCreateRequestSchema,
      z.object({ type: z.literal('invoice.updated') }),
    ),
  ])
  .meta({
    description: 'Union type for requests creating new notification rule with certain type.',
  })

export type NotificationRuleCreateRequest = z.infer<typeof NotificationRuleCreateRequestSchema>

export const NotificationRuleMetaSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'Identifies the notification rule.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        readOnly: true,
      }),
    type: NotificationEventTypeSchema.meta({
      description: 'Notification rule type.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Metadata only fields of a notification channel.' })

export type NotificationRuleMeta = z.infer<typeof NotificationRuleMetaSchema>

export const NotificationRuleOrderBySchema = z
  .enum(['id', 'type', 'createdAt', 'updatedAt'])
  .meta({ description: 'Order by options for notification channels.' })

export type NotificationRuleOrderBy = z.infer<typeof NotificationRuleOrderBySchema>

export const NotificationRulePaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(NotificationRuleSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type NotificationRulePaginatedResponse = z.infer<
  typeof NotificationRulePaginatedResponseSchema
>

export const OAuth2AuthorizationCodeGrantErrorTypeSchema = z
  .enum([
    'invalid_request',
    'unauthorized_client',
    'access_denied',
    'unsupported_response_type',
    'invalid_scope',
    'server_error',
    'temporarily_unavailable',
  ])
  .meta({ description: 'OAuth2 authorization code grant error types.' })

export type OAuth2AuthorizationCodeGrantErrorType = z.infer<
  typeof OAuth2AuthorizationCodeGrantErrorTypeSchema
>

export const PackagePriceSchema = z
  .object({
    type: z.literal('package').meta({ description: 'The type of the price.' }),
    amount: NumericSchema.meta({ description: 'The price of one package.' }),
    quantityPerPackage: NumericSchema.meta({ description: 'The quantity per package.' }),
  })
  .meta({
    description:
      'Package price.\n\nThe item is sold in packages. Each package contains quantityPerPackage items, the price of the\npackage is set in amount.\n\nThe total price of the usage will be enough packages that can accomodate all the usage.\n\nExamples (given a package size of 20, and an amount of $10):\n- if the quantity is 98, the price will be 5*$10=$50.\n- if the quantity is zero, the price will be 0*$10=$0, as even the first package is not purchased.\n- if the quantity is 20, the price will be 1*$10=$10, as the usage fits into the first package.\n- if the quantity is 20.1, the price will be 2*$10=$20, as the additional 0.1 usage (compared to the\nprevious example) requires a new package.',
  })

export type PackagePrice = z.infer<typeof PackagePriceSchema>

export const PaymentTermTypeSchema = z
  .enum(['due_date', 'instant'])
  .meta({ description: 'PaymentTermType defines the type of terms to be applied.' })

export type PaymentTermType = z.infer<typeof PaymentTermTypeSchema>

export const PlanStatusSchema = z
  .enum(['draft', 'active', 'archived', 'scheduled'])
  .meta({ description: 'The status of a plan.' })

export type PlanStatus = z.infer<typeof PlanStatusSchema>

export const PlanSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A semi-unique identifier for the resource.' }),
    alignment: AlignmentSchema.meta({
      description: 'Alignment configuration for the plan.',
    }).exactOptional(),
    version: z
      .int()
      .min(1)
      .default(1)
      .meta({
        description: 'Version of the plan. Incremented when the plan is updated.',
        readOnly: true,
      }),
    currency: CurrencyCodeSchema.default('USD').meta({
      description: 'The currency code of the plan.',
    }),
    billingCadence: z.iso
      .duration()
      .meta({
        description:
          'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        examples: ['P1M'],
      }),
    proRatingConfig: ProRatingConfigSchema.default({ enabled: true, mode: 'prorate_prices' })
      .meta({ description: 'Default pro-rating configuration for subscriptions using this plan.' })
      .exactOptional(),
    effectiveFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the plan becomes effective. When not specified, the plan is a draft.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    effectiveTo: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the plan is no longer effective. When not specified, the plan is effective indefinitely.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    status: PlanStatusSchema.meta({
      description:
        'The status of the plan.\nComputed based on the effective start and end dates:\n- draft = no effectiveFrom\n- active = effectiveFrom <= now < effectiveTo\n- archived / inactive = effectiveTo <= now\n- scheduled = now < effectiveFrom < effectiveTo',
      readOnly: true,
    }),
    settlementMode: BillingSettlementModeSchema.default('credit_then_invoice')
      .meta({
        description:
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      })
      .exactOptional(),
    phases: z
      .array(PlanPhaseSchema)
      .min(1)
      .meta({
        description:
          "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
      }),
    validationErrors: z
      .array(ValidationErrorSchema)
      .nullable()
      .meta({ description: 'List of validation errors.', readOnly: true }),
  })
  .meta({ description: 'Plans provide a template for subscriptions.' })

export type Plan = z.infer<typeof PlanSchema>

export const PlanAddonSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the resource.',
    }).exactOptional(),
    addon: AddonSchema.meta({ description: 'Add-on object.', readOnly: true }),
    fromPlanPhase: z
      .string()
      .meta({
        description: 'The key of the plan phase from the add-on becomes available for purchase.',
      }),
    maxQuantity: z
      .int()
      .meta({
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      })
      .exactOptional(),
    validationErrors: z
      .array(ValidationErrorSchema)
      .nullable()
      .meta({ description: 'List of validation errors.', readOnly: true }),
  })
  .meta({ description: 'The PlanAddon describes the association between a plan and add-on.' })

export type PlanAddon = z.infer<typeof PlanAddonSchema>

export const PlanAddonCreateSchema = z
  .object({
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the resource.',
    }).exactOptional(),
    fromPlanPhase: z
      .string()
      .meta({
        description: 'The key of the plan phase from the add-on becomes available for purchase.',
      }),
    maxQuantity: z
      .int()
      .meta({
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      })
      .exactOptional(),
    addonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The add-on unique identifier in ULID format.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
  })
  .meta({ description: 'A plan add-on assignment create request.' })

export type PlanAddonCreate = z.infer<typeof PlanAddonCreateSchema>

export const PlanAddonOrderBySchema = z
  .enum(['id', 'key', 'version', 'created_at', 'updated_at'])
  .meta({ description: 'Order by options for plan add-on assignments.' })

export type PlanAddonOrderBy = z.infer<typeof PlanAddonOrderBySchema>

export const PlanAddonPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(PlanAddonSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type PlanAddonPaginatedResponse = z.infer<typeof PlanAddonPaginatedResponseSchema>

export const PlanAddonReplaceUpdateSchema = z
  .object({
    metadata: MetadataSchema.meta({
      description: 'Additional metadata for the resource.',
    }).exactOptional(),
    fromPlanPhase: z
      .string()
      .meta({
        description: 'The key of the plan phase from the add-on becomes available for purchase.',
      }),
    maxQuantity: z
      .int()
      .meta({
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource update operation model.' })

export type PlanAddonReplaceUpdate = z.infer<typeof PlanAddonReplaceUpdateSchema>

export const PlanCreateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A semi-unique identifier for the resource.' }),
    alignment: AlignmentSchema.meta({
      description: 'Alignment configuration for the plan.',
    }).exactOptional(),
    currency: CurrencyCodeSchema.default('USD').meta({
      description: 'The currency code of the plan.',
    }),
    billingCadence: z.iso
      .duration()
      .meta({
        description:
          'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        examples: ['P1M'],
      }),
    proRatingConfig: ProRatingConfigSchema.default({ enabled: true, mode: 'prorate_prices' })
      .meta({ description: 'Default pro-rating configuration for subscriptions using this plan.' })
      .exactOptional(),
    settlementMode: BillingSettlementModeSchema.default('credit_then_invoice')
      .meta({
        description:
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      })
      .exactOptional(),
    phases: z
      .array(PlanPhaseSchema)
      .min(1)
      .meta({
        description:
          "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
      }),
  })
  .meta({ description: 'Resource create operation model.' })

export type PlanCreate = z.infer<typeof PlanCreateSchema>

export const PlanOrderBySchema = z
  .enum(['id', 'key', 'version', 'created_at', 'updated_at'])
  .meta({ description: 'Order by options for plans.' })

export type PlanOrderBy = z.infer<typeof PlanOrderBySchema>

export const PlanPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(PlanSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type PlanPaginatedResponse = z.infer<typeof PlanPaginatedResponseSchema>

export const PlanReferenceInputSchema = z
  .object({
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The plan key.' }),
    version: z.int().meta({ description: 'The plan version.' }).exactOptional(),
  })
  .meta({ description: 'References an exact plan defaulting to the current active version.' })

export type PlanReferenceInput = z.infer<typeof PlanReferenceInputSchema>

export const PlanReplaceUpdateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    alignment: AlignmentSchema.meta({
      description: 'Alignment configuration for the plan.',
    }).exactOptional(),
    billingCadence: z.iso
      .duration()
      .meta({
        description:
          'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        examples: ['P1M'],
      }),
    proRatingConfig: ProRatingConfigSchema.default({ enabled: true, mode: 'prorate_prices' })
      .meta({ description: 'Default pro-rating configuration for subscriptions using this plan.' })
      .exactOptional(),
    settlementMode: BillingSettlementModeSchema.default('credit_then_invoice')
      .meta({
        description:
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      })
      .exactOptional(),
    phases: z
      .array(PlanPhaseSchema)
      .min(1)
      .meta({
        description:
          "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
      }),
  })
  .meta({ description: 'Resource update operation model.' })

export type PlanReplaceUpdate = z.infer<typeof PlanReplaceUpdateSchema>

export const PlanSubscriptionChangeSchema = z
  .object({
    timing: SubscriptionTimingSchema.meta({
      description:
        'Timing configuration for the change, when the change should take effect.\nFor changing a subscription, the accepted values depend on the subscription configuration.',
    }),
    alignment: AlignmentSchema.meta({
      description: 'What alignment settings the subscription should have.',
    }).exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Arbitrary metadata associated with the subscription.',
    }).exactOptional(),
    plan: PlanReferenceInputSchema.meta({ description: 'The plan reference to change to.' }),
    startingPhase: z
      .string()
      .min(1)
      .meta({
        description:
          'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the Subscription. If not provided the plan name is used.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for the Subscription.' })
      .exactOptional(),
    billingAnchor: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    settlementMode: BillingSettlementModeSchema.meta({
      description: 'The settlement mode of the subscription.',
    }).exactOptional(),
    costBasisMode: SubscriptionCostBasisModeSchema.default('dynamic')
      .meta({
        description:
          'Controls how custom-currency cost bases are selected for the new subscription.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Change subscription based on plan.' })

export type PlanSubscriptionChange = z.infer<typeof PlanSubscriptionChangeSchema>

export const PlanSubscriptionCreateSchema = z
  .object({
    alignment: AlignmentSchema.meta({
      description: 'What alignment settings the subscription should have.',
    }).exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Arbitrary metadata associated with the subscription.',
    }).exactOptional(),
    plan: PlanReferenceInputSchema.meta({ description: 'The plan reference to change to.' }),
    startingPhase: z
      .string()
      .min(1)
      .meta({
        description:
          'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the Subscription. If not provided the plan name is used.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for the Subscription.' })
      .exactOptional(),
    settlementMode: BillingSettlementModeSchema.meta({
      description: 'The settlement mode of the subscription.',
    }).exactOptional(),
    costBasisMode: SubscriptionCostBasisModeSchema.default('dynamic')
      .meta({
        description:
          'Controls how custom-currency cost bases are selected for the new subscription.',
      })
      .exactOptional(),
    timing: SubscriptionTimingSchema.default('immediate')
      .meta({
        description:
          'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
      })
      .exactOptional(),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description:
          'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    customerKey: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The key of the customer. Provide either the key or ID.' })
      .exactOptional(),
    billingAnchor: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    billingStartsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Create subscription based on plan.' })

export type PlanSubscriptionCreate = z.infer<typeof PlanSubscriptionCreateSchema>

export const PortalTokenSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      })
      .exactOptional(),
    subject: z.string().meta({ examples: ['customer-1'] }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    expired: z.boolean().meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'The token is only returned at creation.',
        examples: [
          'om_portal_IAnD3PpWW2A2Wr8m9jfzeHlGX8xmCXwG.y5q4S-AWqFu6qjfaFz0zQq4Ez28RsnyVwJffX5qxMvo',
        ],
        readOnly: true,
      })
      .exactOptional(),
    allowedMeterSlugs: z
      .array(z.string())
      .meta({
        description: 'Optional, if defined only the specified meters will be allowed.',
        examples: [['tokens_total']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A consumer portal token.\n\nValidator doesn't obey required for readOnly properties\nSee: https://github.com/stoplightio/spectral/issues/1274",
  })

export type PortalToken = z.infer<typeof PortalTokenSchema>

export const PreconditionFailedProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description:
    'One or more conditions given in the request header fields evaluated to false when tested on the server.',
})

export type PreconditionFailedProblemResponse = z.infer<
  typeof PreconditionFailedProblemResponseSchema
>

export const TieredPriceSchema = z
  .object({
    type: z
      .literal('tiered')
      .meta({ description: 'The type of the price.\n\nOne of: flat, unit, or tiered.' }),
    mode: TieredPriceModeSchema.meta({
      description:
        'Defines if the tiering mode is volume-based or graduated:\n- In `volume`-based tiering, the maximum quantity within a period determines the per unit price.\n- In `graduated` tiering, pricing can change as the quantity grows.',
    }),
    tiers: z
      .array(PriceTierSchema)
      .min(1)
      .meta({
        description:
          'The tiers of the tiered price.\nAt least one price component is required in each tier.',
      }),
  })
  .meta({ description: 'Tiered price.' })

export type TieredPrice = z.infer<typeof TieredPriceSchema>

export const PriceSchema = z
  .xor([
    z.intersection(FlatPriceSchema, z.object({ type: z.literal('flat') })),
    z.intersection(UnitPriceSchema, z.object({ type: z.literal('unit') })),
    z.intersection(TieredPriceSchema, z.object({ type: z.literal('tiered') })),
    z.intersection(DynamicPriceSchema, z.object({ type: z.literal('dynamic') })),
    z.intersection(PackagePriceSchema, z.object({ type: z.literal('package') })),
  ])
  .meta({ description: 'Price.\nOne of: flat, unit, or tiered.' })

export type Price = z.infer<typeof PriceSchema>

export const PriceTypeSchema = z
  .enum(['flat', 'unit', 'tiered', 'dynamic', 'package'])
  .meta({ description: 'The type of the price.' })

export type PriceType = z.infer<typeof PriceTypeSchema>

export const ProgressSchema = z
  .object({
    success: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Success is the number of items that succeeded' }),
    failed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Failed is the number of items that failed' }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'The total number of items to process' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the progress was last updated',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
  })
  .meta({ description: 'Progress describes a progress of a task.' })

export type Progress = z.infer<typeof ProgressSchema>

export const RateCardTypeSchema = z
  .enum(['flat_fee', 'usage_based'])
  .meta({ description: 'The type of the rate card.' })

export type RateCardType = z.infer<typeof RateCardTypeSchema>

export const ResetEntitlementUsageInputSchema = z
  .object({
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    retainAnchor: z
      .boolean()
      .meta({
        description:
          'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
      })
      .exactOptional(),
    preserveOverage: z
      .boolean()
      .meta({
        description:
          "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Reset parameters' })

export type ResetEntitlementUsageInput = z.infer<typeof ResetEntitlementUsageInputSchema>

export const ServiceUnavailableProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description:
    'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
})

export type ServiceUnavailableProblemResponse = z.infer<
  typeof ServiceUnavailableProblemResponseSchema
>

export const SortOrderSchema = z.enum(['ASC', 'DESC']).meta({ description: 'The order direction.' })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const SpendCommitmentsSchema = z
  .object({
    minimumAmount: NumericSchema.meta({
      description: 'The customer is committed to spend at least the amount.',
    }).exactOptional(),
    maximumAmount: NumericSchema.meta({
      description: 'The customer is limited to spend at most the amount.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Spending commitments.\nThe customer is committed to spend at least the minimum amount and at most the maximum amount.',
  })

export type SpendCommitments = z.infer<typeof SpendCommitmentsSchema>

export const StripeAPIKeyInputSchema = z
  .object({ secretAPIKey: z.string() })
  .meta({ description: 'The Stripe API key input.\nUsed to authenticate with the Stripe API.' })

export type StripeAPIKeyInput = z.infer<typeof StripeAPIKeyInputSchema>

export const StripeCustomerAppDataBaseSchema = z
  .object({
    stripeCustomerId: z.string().meta({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: z
      .string()
      .meta({ description: 'The Stripe default payment method ID.' })
      .exactOptional(),
  })
  .meta({ description: 'Stripe Customer App Data Base.' })

export type StripeCustomerAppDataBase = z.infer<typeof StripeCustomerAppDataBaseSchema>

export const StripeCustomerPortalSessionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The ID of the customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-id',
      }),
    stripeCustomerId: z.string().meta({ description: 'The ID of the stripe customer.' }),
    configurationId: z
      .string()
      .meta({
        description:
          'Configuration used to customize the customer portal.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-configuration',
      }),
    livemode: z
      .boolean()
      .meta({
        description:
          'Livemode.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-livemode',
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Created at.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-created',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    returnUrl: z
      .string()
      .meta({
        description:
          'Return URL.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-return_url',
      }),
    locale: z
      .string()
      .meta({
        description:
          'Status.\n  /**\nThe IETF language tag of the locale customer portal is displayed in.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-locale',
      }),
    url: z
      .string()
      .meta({
        description:
          '/**\nThe ID of the customer.The URL to redirect the customer to after they have completed\ntheir requested actions.',
      }),
  })
  .meta({
    description:
      'Stripe customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object',
  })

export type StripeCustomerPortalSession = z.infer<typeof StripeCustomerPortalSessionSchema>

export const StripeWebhookEventSchema = z
  .object({
    id: z.string().meta({ description: 'The event ID.' }),
    type: z.string().meta({ description: 'The event type.' }),
    livemode: z.boolean().meta({ description: 'Live mode.' }),
    created: z.int32().meta({ description: 'The event created timestamp.' }),
    data: z.object({ object: z.any() }).meta({ description: 'The event data.' }),
  })
  .meta({ description: 'Stripe webhook event.' })

export type StripeWebhookEvent = z.infer<typeof StripeWebhookEventSchema>

export const StripeWebhookResponseSchema = z
  .object({
    namespaceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    appId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      })
      .exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ description: 'Stripe webhook response.' })

export type StripeWebhookResponse = z.infer<typeof StripeWebhookResponseSchema>

export const SubjectUpsertSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
        examples: ['customer-db-id-123'],
      }),
    displayName: z
      .string()
      .nullable()
      .meta({
        description: 'A human-readable display name for the subject.',
        examples: ['Customer Name'],
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .nullable()
      .meta({ description: 'Metadata for the subject.', examples: [{ hubspotId: '123456' }] })
      .exactOptional(),
    currentPeriodStart: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start of the current period for the subject.',
        examples: ['2023-01-01T00:00:00Z'],
        deprecated: true,
      })
      .exactOptional(),
    currentPeriodEnd: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end of the current period for the subject.',
        examples: ['2023-02-01T00:00:00Z'],
        deprecated: true,
      })
      .exactOptional(),
    stripeCustomerId: z
      .string()
      .nullable()
      .meta({
        description: 'The Stripe customer ID for the subject.',
        examples: ['cus_JMOlctsKV8'],
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A subject is a unique identifier for a user or entity.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
    examples: [
      {
        key: 'customer-id',
        displayName: 'Customer Name',
        metadata: { hubspotId: '123456' },
        stripeCustomerId: 'cus_JMOlctsKV8',
      },
    ],
    deprecated: true,
  })

export type SubjectUpsert = z.infer<typeof SubjectUpsertSchema>

export const SubscriptionAddonTimelineSegmentSchema = z
  .object({
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    quantity: z
      .int()
      .min(0)
      .meta({
        description: 'The quantity of the add-on for the given period.',
        examples: [1],
        readOnly: true,
      }),
  })
  .meta({ description: 'A subscription add-on event.' })

export type SubscriptionAddonTimelineSegment = z.infer<
  typeof SubscriptionAddonTimelineSegmentSchema
>

export const SubscriptionAddonRateCardSchema = z
  .object({
    rateCard: RateCardSchema.meta({ description: 'The rate card.' }),
    affectedSubscriptionItemIds: z
      .array(
        z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      )
      .meta({
        description: 'The IDs of the subscription items that this rate card belongs to.',
        readOnly: true,
      }),
  })
  .meta({ description: 'A rate card for a subscription add-on.' })

export type SubscriptionAddonRateCard = z.infer<typeof SubscriptionAddonRateCardSchema>

export const SubscriptionAddonSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    addon: z
      .object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ description: 'The ID of the add-on.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        key: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .min(1)
          .max(64)
          .meta({ description: 'A semi-unique identifier for the resource.', readOnly: true }),
        version: z
          .int()
          .min(1)
          .default(1)
          .meta({
            description: 'The version of the Add-on which templates this instance.',
            readOnly: true,
          }),
        instanceType: AddonInstanceTypeSchema.meta({
          description: 'The instance type of the add-on.',
          readOnly: true,
        }),
      })
      .meta({ description: 'Partially populated add-on properties.' }),
    quantityAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'For which point in time the quantity was resolved to.',
        examples: ['2025-01-05T00:00:00Z'],
        readOnly: true,
      }),
    quantity: z
      .int()
      .min(0)
      .meta({
        description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
        examples: [1],
      }),
    timeline: z.array(SubscriptionAddonTimelineSegmentSchema).meta({
      description: 'The timeline of the add-on. The returned periods are sorted and continuous.',
      examples: [
        [
          { quantity: 1, activeFrom: '2025-01-01T00:00:00Z', activeTo: '2025-01-02T00:00:00Z' },
          { quantity: 0, activeFrom: '2025-01-02T00:00:00Z', activeTo: '2025-01-03T00:00:00Z' },
          { quantity: 1, activeFrom: '2025-01-03T00:00:00Z' },
        ],
      ],
      readOnly: true,
    }),
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The ID of the subscription.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    rateCards: z
      .array(SubscriptionAddonRateCardSchema)
      .meta({ description: 'The rate cards of the add-on.', readOnly: true }),
  })
  .meta({
    description:
      'A subscription add-on, represents concrete instances of an add-on for a given subscription.',
  })

export type SubscriptionAddon = z.infer<typeof SubscriptionAddonSchema>

export const SubscriptionAddonCreateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    quantity: z
      .int()
      .min(0)
      .meta({
        description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
        examples: [1],
      }),
    timing: SubscriptionTimingSchema.meta({
      description:
        'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
    }),
    addon: z
      .object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ description: 'The ID of the add-on.', examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      })
      .meta({ description: 'The add-on to create.' }),
  })
  .meta({ description: 'A subscription add-on create body.' })

export type SubscriptionAddonCreate = z.infer<typeof SubscriptionAddonCreateSchema>

export const SubscriptionAddonUpdateSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' })
      .exactOptional(),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    quantity: z
      .int()
      .min(0)
      .meta({
        description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
        examples: [1],
      })
      .exactOptional(),
    timing: SubscriptionTimingSchema.meta({
      description:
        'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
    }).exactOptional(),
  })
  .meta({ description: 'Resource create or update operation model.' })

export type SubscriptionAddonUpdate = z.infer<typeof SubscriptionAddonUpdateSchema>

export const SubscriptionAlignmentSchema = z
  .object({
    billablesMustAlign: z
      .boolean()
      .meta({
        description:
          "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
        deprecated: true,
      })
      .exactOptional(),
    currentAlignedBillingPeriod: PeriodSchema.meta({
      description:
        'The current billing period. Only has value if the subscription is aligned and active.',
    }).exactOptional(),
  })
  .meta({ description: 'Alignment details enriched with the current billing period.' })

export type SubscriptionAlignment = z.infer<typeof SubscriptionAlignmentSchema>

export const SubscriptionErrorExtensionsSchema = z
  .object({ validationErrors: z.array(ErrorExtensionSchema) })
  .meta({ description: 'Error extensions for the Subscription Errors.' })

export type SubscriptionErrorExtensions = z.infer<typeof SubscriptionErrorExtensionsSchema>

export const SubscriptionBadRequestErrorResponseSchema = z
  .object({
    type: z
      .url()
      .default('about:blank')
      .meta({
        description: 'Type contains a URI that identifies the problem type.',
        examples: ['about:blank'],
      }),
    title: z
      .string()
      .meta({
        description: 'A a short, human-readable summary of the problem type.',
        examples: ['Bad Request'],
      }),
    status: z
      .int()
      .min(400)
      .max(599)
      .meta({
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        examples: [400],
      })
      .exactOptional(),
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
        examples: ['The request body must be a JSON object.'],
      }),
    instance: z
      .url()
      .meta({
        description: 'A URI reference that identifies the specific occurrence of the problem.',
        examples: ['urn:request:local/JMOlctsKV8-000001'],
      }),
    extensions: SubscriptionErrorExtensionsSchema.meta({
      description: 'Additional properties specific to the problem type may be present.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
  })

export type SubscriptionBadRequestErrorResponse = z.infer<
  typeof SubscriptionBadRequestErrorResponseSchema
>

export const SubscriptionChangeSchema = z
  .xor([PlanSubscriptionChangeSchema, CustomSubscriptionChangeSchema])
  .meta({ description: 'Change a subscription.' })

export type SubscriptionChange = z.infer<typeof SubscriptionChangeSchema>

export const SubscriptionItemIncludedSchema = z
  .object({
    feature: FeatureSchema.meta({ description: 'The feature the customer is entitled to use.' }),
    entitlement: EntitlementSchema.meta({
      description: 'The entitlement of the Subscription Item.',
    }).exactOptional(),
  })
  .meta({ description: 'Included contents like Entitlement, or the Feature.' })

export type SubscriptionItemIncluded = z.infer<typeof SubscriptionItemIncludedSchema>

export const SubscriptionItemSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The identifier of the RateCard.\nSubscriptionItem/RateCard can be identified, it has a reference:\n\n1. If a Feature is associated with the SubscriptionItem, it is identified by the Feature\n1.1 It can be an ID reference, for an exact version of the Feature (Features can change across versions)\n1.2 It can be a Key reference, which always refers to the latest (active or inactive) version of a Feature\n\n2. If a Feature is not associated with the SubscriptionItem, it is referenced by the Price\n\nWe say "referenced by the Price" regardless of how a price itself is referenced, it colloquially makes sense to say "paying the same price for the same thing". In practice this should be derived from what\'s printed on the invoice line-item.',
      }),
    currency: CurrencyCodeOrCustomSchema.meta({
      description: "The materialized currency of the item's rate card. Present for priced items.",
      readOnly: true,
    }).exactOptional(),
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: "The feature's key (if present)." })
      .exactOptional(),
    billingCadence: z.iso
      .duration()
      .nullable()
      .meta({
        description:
          'The billing cadence of the rate card.\nWhen null, the rate card is a one-time purchase.',
      }),
    price: RateCardUsageBasedPriceSchema.nullable().meta({
      description: 'The price of the rate card.\nWhen null, the feature or service is free.',
      examples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }],
    }),
    discounts: DiscountsSchema.meta({
      description: 'The discounts applied to the rate card.',
    }).exactOptional(),
    included: SubscriptionItemIncludedSchema.meta({
      description: 'Describes what access is gained via the SubscriptionItem',
    }).exactOptional(),
    taxConfig: TaxConfigSchema.meta({
      description:
        'The tax config of the Subscription Item.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The actual contents of the Subscription, what the user gets, what they pay, etc...',
  })

export type SubscriptionItem = z.infer<typeof SubscriptionItemSchema>

export const SubscriptionPhaseExpandedSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A locally unique identifier for the resource.' }),
    discounts: DiscountsSchema.meta({ description: 'The discounts on the plan.' }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time from which the phase is active.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The until which the Phase is active.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    items: z
      .array(SubscriptionItemSchema)
      .meta({
        description:
          'The items of the phase. The structure is flattened to better conform to the Plan API.\nThe timelines are flattened according to the following rules:\n- for the current phase, the `items` contains only the active item for each key\n- for past phases, the `items` contains only the last item for each key\n- for future phases, the `items` contains only the first version of the item for each key',
      }),
    itemTimelines: z
      .record(z.string(), z.array(SubscriptionItemSchema))
      .meta({
        description:
          'Includes all versions of the items on each key, including all edits, scheduled changes, etc...',
      }),
  })
  .meta({ description: 'Expanded subscription phase' })

export type SubscriptionPhaseExpanded = z.infer<typeof SubscriptionPhaseExpandedSchema>

export const SubscriptionExpandedSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence start of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
    annotations: AnnotationsSchema.meta({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }).exactOptional(),
    status: SubscriptionStatusSchema.meta({
      description: 'The status of the subscription.',
      readOnly: true,
    }),
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The customer ID of the subscription.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    plan: PlanReferenceSchema.meta({
      description: 'The plan of the subscription.',
    }).exactOptional(),
    currency: CurrencyCodeSchema.default('USD').meta({
      description: 'The fiat currency in which the subscription is invoiced.',
    }),
    costBasisMode: SubscriptionCostBasisModeSchema.default('dynamic').meta({
      description:
        'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
      readOnly: true,
    }),
    costBasisPins: z
      .array(SubscriptionCostBasisPinSchema)
      .meta({
        description: 'Cost bases pinned to custom-currency pairs for this subscription.',
        readOnly: true,
      }),
    billingCadence: z.iso
      .duration()
      .meta({
        description:
          'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        examples: ['P1M'],
        readOnly: true,
      }),
    proRatingConfig: ProRatingConfigSchema.default({ enabled: true, mode: 'prorate_prices' })
      .meta({ description: 'The pro-rating configuration for the subscriptions.', readOnly: true })
      .exactOptional(),
    billingAnchor: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The normalizedbilling anchor of the subscription.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    billingStartsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    settlementMode: BillingSettlementModeSchema.default('credit_then_invoice').meta({
      description:
        'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      readOnly: true,
    }),
    alignment: SubscriptionAlignmentSchema.meta({
      description: 'Alignment details enriched with the current billing period.',
    }).exactOptional(),
    phases: z
      .array(SubscriptionPhaseExpandedSchema)
      .meta({ description: 'The phases of the subscription.' }),
  })
  .meta({ description: 'Expanded subscription' })

export type SubscriptionExpanded = z.infer<typeof SubscriptionExpandedSchema>

export const SubscriptionChangeResponseBodySchema = z
  .object({
    current: SubscriptionSchema.meta({
      description: 'The current subscription before the change.',
    }),
    next: SubscriptionExpandedSchema.meta({
      description: 'The new state of the subscription after the change.',
    }),
  })
  .meta({ description: 'Response body for subscription change.' })

export type SubscriptionChangeResponseBody = z.infer<typeof SubscriptionChangeResponseBodySchema>

export const SubscriptionConflictErrorResponseSchema = z
  .object({
    type: z
      .url()
      .default('about:blank')
      .meta({
        description: 'Type contains a URI that identifies the problem type.',
        examples: ['about:blank'],
      }),
    title: z
      .string()
      .meta({
        description: 'A a short, human-readable summary of the problem type.',
        examples: ['Bad Request'],
      }),
    status: z
      .int()
      .min(400)
      .max(599)
      .meta({
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        examples: [400],
      })
      .exactOptional(),
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
        examples: ['The request body must be a JSON object.'],
      }),
    instance: z
      .url()
      .meta({
        description: 'A URI reference that identifies the specific occurrence of the problem.',
        examples: ['urn:request:local/JMOlctsKV8-000001'],
      }),
    extensions: SubscriptionErrorExtensionsSchema.meta({
      description: 'Additional properties specific to the problem type may be present.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
  })

export type SubscriptionConflictErrorResponse = z.infer<
  typeof SubscriptionConflictErrorResponseSchema
>

export const SubscriptionCreateSchema = z
  .xor([PlanSubscriptionCreateSchema, CustomSubscriptionCreateSchema])
  .meta({ description: 'Create a subscription.' })

export type SubscriptionCreate = z.infer<typeof SubscriptionCreateSchema>

export const SubscriptionEditOperationSchema = z
  .xor([
    z.intersection(EditSubscriptionAddItemSchema, z.object({ op: z.literal('add_item') })),
    z.intersection(EditSubscriptionRemoveItemSchema, z.object({ op: z.literal('remove_item') })),
    z.intersection(EditSubscriptionAddPhaseSchema, z.object({ op: z.literal('add_phase') })),
    z.intersection(EditSubscriptionRemovePhaseSchema, z.object({ op: z.literal('remove_phase') })),
    z.intersection(
      EditSubscriptionStretchPhaseSchema,
      z.object({ op: z.literal('stretch_phase') }),
    ),
    z.intersection(
      EditSubscriptionUnscheduleEditSchema,
      z.object({ op: z.literal('unschedule_edit') }),
    ),
  ])
  .meta({ description: 'The operation to be performed on the subscription.' })

export type SubscriptionEditOperation = z.infer<typeof SubscriptionEditOperationSchema>

export const SubscriptionEditSchema = z
  .object({
    customizations: z
      .array(SubscriptionEditOperationSchema)
      .max(100)
      .meta({
        description:
          'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
      }),
    timing: SubscriptionTimingSchema.meta({
      description:
        'Whether the billing period should be restarted.Timing configuration to allow for the changes to take effect at different times.',
    }).exactOptional(),
  })
  .meta({ description: 'Subscription edit input.' })

export type SubscriptionEdit = z.infer<typeof SubscriptionEditSchema>

export const SubscriptionPaginatedResponseSchema = z
  .object({
    totalCount: z.int().meta({ description: 'The total number of items.', examples: [500] }),
    page: z.int().meta({ description: 'The page index.', examples: [1] }),
    pageSize: z
      .int()
      .meta({ description: 'The maximum number of items per page.', examples: [100] }),
    items: z.array(SubscriptionSchema).meta({ description: 'The items in the current page.' }),
  })
  .meta({ description: 'Paginated response' })

export type SubscriptionPaginatedResponse = z.infer<typeof SubscriptionPaginatedResponseSchema>

export const SubscriptionPhaseSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'A unique identifier for the resource.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Human-readable name for the resource. Between 1 and 256 characters.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
      .exactOptional(),
    metadata: MetadataSchema.nullable()
      .meta({ description: 'Additional metadata for the resource.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was created.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was last updated.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64)
      .meta({ description: 'A locally unique identifier for the resource.' }),
    discounts: DiscountsSchema.meta({ description: 'The discounts on the plan.' }).exactOptional(),
    activeFrom: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time from which the phase is active.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    activeTo: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The until which the Phase is active.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Subscription phase, analogous to plan phases.' })

export type SubscriptionPhase = z.infer<typeof SubscriptionPhaseSchema>

export const ULIDOrExternalKeySchema = z
  .union([
    z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    z.string().min(1).max(256).meta({ description: 'ExternalKey is a looser version of key.' }),
  ])
  .meta({
    description:
      'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
  })

export type ULIDOrExternalKey = z.infer<typeof ULIDOrExternalKeySchema>

export const UnauthorizedProblemResponseSchema = UnexpectedProblemResponseSchema.meta({
  description:
    'The request has not been applied because it lacks valid authentication credentials for the target resource.',
})

export type UnauthorizedProblemResponse = z.infer<typeof UnauthorizedProblemResponseSchema>

export const ValidationErrorProblemResponseSchema = z
  .object({
    type: z
      .url()
      .default('about:blank')
      .meta({
        description: 'Type contains a URI that identifies the problem type.',
        examples: ['about:blank'],
      }),
    title: z
      .string()
      .meta({
        description: 'A a short, human-readable summary of the problem type.',
        examples: ['Bad Request'],
      }),
    status: z
      .int()
      .min(400)
      .max(599)
      .meta({
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        examples: [400],
      })
      .exactOptional(),
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
        examples: ['The request body must be a JSON object.'],
      }),
    instance: z
      .url()
      .meta({
        description: 'A URI reference that identifies the specific occurrence of the problem.',
        examples: ['urn:request:local/JMOlctsKV8-000001'],
      }),
    extensions: z
      .object({ validationErrors: z.array(ValidationErrorSchema).exactOptional() })
      .meta({ description: 'Validation issues.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A BadRequestError with a validationErrors extension.' })

export type ValidationErrorProblemResponse = z.infer<typeof ValidationErrorProblemResponseSchema>

export const VoidInvoiceLineDiscardActionSchema = z
  .object({
    type: z.literal('discard').meta({ description: 'The action to take on the line item.' }),
  })
  .meta({
    description:
      'VoidInvoiceLineDiscardAction describes how to handle the voidied line item in the invoice.',
  })

export type VoidInvoiceLineDiscardAction = z.infer<typeof VoidInvoiceLineDiscardActionSchema>

export const VoidInvoiceLinePendingActionCreateSchema = z
  .object({
    type: z.literal('pending').meta({ description: 'The action to take on the line item.' }),
    nextInvoiceAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
  })

export type VoidInvoiceLinePendingActionCreate = z.infer<
  typeof VoidInvoiceLinePendingActionCreateSchema
>

export const VoidInvoiceLineActionCreateSchema = z
  .xor([
    z.intersection(VoidInvoiceLineDiscardActionSchema, z.object({ type: z.literal('discard') })),
    z.intersection(
      VoidInvoiceLinePendingActionCreateSchema,
      z.object({ type: z.literal('pending') }),
    ),
  ])
  .meta({
    description:
      'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  })

export type VoidInvoiceLineActionCreate = z.infer<typeof VoidInvoiceLineActionCreateSchema>

export const VoidInvoiceActionCreateSchema = z
  .object({
    percentage: PercentageSchema.meta({
      description:
        'How much of the total line items to be voided? (e.g. 100% means all charges are voided)',
    }),
    action: VoidInvoiceLineActionCreateSchema.meta({
      description: 'The action to take on the line items.',
    }),
  })
  .meta({ description: 'InvoiceVoidAction describes how to handle the voided line items.' })

export type VoidInvoiceActionCreate = z.infer<typeof VoidInvoiceActionCreateSchema>

export const VoidInvoiceLinePendingActionCreateItemSchema = z
  .object({
    type: z.literal('pending').meta({ description: 'The action to take on the line item.' }),
    nextInvoiceAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
  })

export type VoidInvoiceLinePendingActionCreateItem = z.infer<
  typeof VoidInvoiceLinePendingActionCreateItemSchema
>

export const VoidInvoiceLineActionCreateItemSchema = z
  .xor([
    z.intersection(VoidInvoiceLineDiscardActionSchema, z.object({ type: z.literal('discard') })),
    z.intersection(
      VoidInvoiceLinePendingActionCreateItemSchema,
      z.object({ type: z.literal('pending') }),
    ),
  ])
  .meta({
    description:
      'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  })

export type VoidInvoiceLineActionCreateItem = z.infer<typeof VoidInvoiceLineActionCreateItemSchema>

export const VoidInvoiceActionCreateItemSchema = z
  .object({
    percentage: PercentageSchema.meta({
      description:
        'How much of the total line items to be voided? (e.g. 100% means all charges are voided)',
    }),
    action: VoidInvoiceLineActionCreateItemSchema.meta({
      description: 'The action to take on the line items.',
    }),
  })
  .meta({ description: 'InvoiceVoidAction describes how to handle the voided line items.' })

export type VoidInvoiceActionCreateItem = z.infer<typeof VoidInvoiceActionCreateItemSchema>

export const VoidInvoiceActionLineOverrideSchema = z
  .object({
    lineId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'The line item ID to override.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    action: VoidInvoiceActionCreateItemSchema.meta({
      description: 'The action to take on the line item.',
    }),
  })
  .meta({
    description:
      'VoidInvoiceLineOverride describes how to handle a specific line item in the invoice when voiding.',
  })

export type VoidInvoiceActionLineOverride = z.infer<typeof VoidInvoiceActionLineOverrideSchema>

export const VoidInvoiceActionInputSchema = z
  .object({
    action: VoidInvoiceActionCreateSchema.meta({
      description: 'The action to take on the voided line items.',
    }),
    reason: z.string().meta({ description: 'The reason for voiding the invoice.' }),
    overrides: z
      .array(VoidInvoiceActionLineOverrideSchema)
      .nullable()
      .meta({
        description:
          'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to void an invoice' })

export type VoidInvoiceActionInput = z.infer<typeof VoidInvoiceActionInputSchema>

export const VoidInvoiceLineActionTypeSchema = z
  .enum(['discard', 'pending'])
  .meta({
    description:
      'VoidInvoiceLineActionType describes how to handle the voidied line item in the invoice.',
  })

export type VoidInvoiceLineActionType = z.infer<typeof VoidInvoiceLineActionTypeSchema>

export const WindowedBalanceHistorySchema = z
  .object({
    windowedHistory: z
      .array(BalanceHistoryWindowSchema)
      .meta({
        description:
          'The windowed balance history.\n- It only returns rows for windows where there was usage.\n- The windows are inclusive at their start and exclusive at their end.\n- The last window may be smaller than the window size and is inclusive at both ends.',
      }),
    burndownHistory: z
      .array(GrantBurnDownHistorySegmentSchema)
      .meta({ description: 'Grant burndown history.' }),
  })
  .meta({ description: 'The windowed balance history.' })

export type WindowedBalanceHistory = z.infer<typeof WindowedBalanceHistorySchema>

export const AddonOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const AddonOrderByOrderingOrderByParamsSchema = AddonOrderBySchema
export const BillingProfileCustomerOverrideOrderByOrderingOrderParamsSchema =
  SortOrderSchema.default('ASC')
export const BillingProfileCustomerOverrideOrderByOrderingOrderByParamsSchema =
  BillingProfileCustomerOverrideOrderBySchema
export const BillingProfileListCustomerOverridesParamsBillingProfileParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
  ),
)
export const BillingProfileListCustomerOverridesParamsCustomerIdParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
  ),
)
export const BillingProfileListCustomerOverridesParamsCustomerKeyParamsSchema = z.string()
export const BillingProfileListCustomerOverridesParamsCustomerNameParamsSchema = z.string()
export const BillingProfileListCustomerOverridesParamsCustomerPrimaryEmailParamsSchema = z.string()
export const BillingProfileListCustomerOverridesParamsCustomersWithoutPinnedProfileParamsSchema =
  z.stringbool()
export const BillingProfileListCustomerOverridesParamsExpandParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(BillingProfileCustomerOverrideExpandSchema),
)
export const BillingProfileListCustomerOverridesParamsIncludeAllCustomersParamsSchema = z
  .stringbool()
  .default(true)
export const BillingProfileOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const BillingProfileOrderByOrderingOrderByParamsSchema = BillingProfileOrderBySchema
export const CursorPaginationCursorParamsSchema = z.string()
export const CursorPaginationLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(100)
export const CustomerOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const CustomerOrderByOrderingOrderByParamsSchema = CustomerOrderBySchema
export const CustomerSubscriptionOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const CustomerSubscriptionOrderByOrderingOrderByParamsSchema =
  CustomerSubscriptionOrderBySchema
export const EntitlementOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const EntitlementOrderByOrderingOrderByParamsSchema = EntitlementOrderBySchema
export const FeatureOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const FeatureOrderByOrderingOrderByParamsSchema = FeatureOrderBySchema
export const GrantOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const GrantOrderByOrderingOrderByParamsSchema = GrantOrderBySchema
export const InvoiceListParamsCreatedAfterParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsCreatedBeforeParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsCustomersParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
  ),
)
export const InvoiceListParamsExpandParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(InvoiceExpandSchema),
)
export const InvoiceListParamsExtendedStatusesParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const InvoiceListParamsIncludeDeletedParamsSchema = z.stringbool()
export const InvoiceListParamsIssuedAfterParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsIssuedBeforeParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsPeriodStartAfterParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsPeriodStartBeforeParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsStatusesParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(InvoiceStatusSchema),
)
export const InvoiceOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const InvoiceOrderByOrderingOrderByParamsSchema = InvoiceOrderBySchema
export const LimitOffsetLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  )
  .default(100)
export const LimitOffsetOffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  )
  .default(0)
export const MarketplaceApiKeyInstallRequestTypeParamsSchema = AppTypeSchema
export const MarketplaceInstallRequestTypeParamsSchema = AppTypeSchema
export const MarketplaceOAuth2InstallAuthorizeRequestTypeParamsSchema = AppTypeSchema
export const MeterOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const MeterOrderByOrderingOrderByParamsSchema = MeterOrderBySchema
export const MeterQueryClientIdParamsSchema = z.string().min(1).max(36)
export const MeterQueryFilterCustomerIdParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()).max(100),
)
export const MeterQueryFilterGroupByParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
    const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : val
  },
  z.record(z.string(), z.string()),
)
export const MeterQueryFromParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
export const MeterQueryGroupByParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const MeterQuerySubjectParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const MeterQueryToParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
export const MeterQueryWindowSizeParamsSchema = WindowSizeSchema
export const MeterQueryWindowTimeZoneParamsSchema = z.string().default('UTC')
export const NotificationChannelOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const NotificationChannelOrderByOrderingOrderByParamsSchema =
  NotificationChannelOrderBySchema
export const NotificationEventOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const NotificationEventOrderByOrderingOrderByParamsSchema = NotificationEventOrderBySchema
export const NotificationRuleOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const NotificationRuleOrderByOrderingOrderByParamsSchema = NotificationRuleOrderBySchema
export const OAuth2AuthorizationCodeGrantErrorParamsErrorParamsSchema =
  OAuth2AuthorizationCodeGrantErrorTypeSchema
export const OAuth2AuthorizationCodeGrantErrorParamsErrorDescriptionParamsSchema = z.string()
export const OAuth2AuthorizationCodeGrantErrorParamsErrorUriParamsSchema = z.string()
export const OAuth2AuthorizationCodeGrantSuccessParamsCodeParamsSchema = z.string()
export const OAuth2AuthorizationCodeGrantSuccessParamsStateParamsSchema = z.string()
export const PaginationPageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1),
  )
  .default(1)
export const PaginationPageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  )
  .default(100)
export const PlanAddonOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const PlanAddonOrderByOrderingOrderByParamsSchema = PlanAddonOrderBySchema
export const PlanOrderByOrderingOrderParamsSchema = SortOrderSchema.default('ASC')
export const PlanOrderByOrderingOrderByParamsSchema = PlanOrderBySchema
export const ListCustomerAppDataParamsTypeParamsSchema = AppTypeSchema
export const QueryCustomerGetParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(CustomerExpandSchema),
)
export const QueryCustomerListExpandParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(CustomerExpandSchema),
)
export const QueryCustomerListIncludeDeletedParamsSchema = z.stringbool().default(false)
export const QueryCustomerListKeyParamsSchema = z.string()
export const QueryCustomerListNameParamsSchema = z.string()
export const QueryCustomerListPlanKeyParamsSchema = z.string()
export const QueryCustomerListPrimaryEmailParamsSchema = z.string()
export const QueryCustomerListSubjectParamsSchema = z.string()
export const QueryMeterListIncludeDeletedParamsSchema = z.stringbool().default(false)

export const PortalTokenAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description: 'Consumer portal token.',
}

export const getApiV1AddonsHandler = defineHandler({
  query: z.object({
    includeDeleted: z.stringbool().default(false).exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    key: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .min(1)
            .max(64)
            .meta({ description: 'A key is a unique string that is used to identify a resource.' }),
        ),
      )
      .exactOptional(),
    keyVersion: z
      .record(
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AddonStatusSchema),
      )
      .exactOptional(),
    currency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CurrencyCodeSchema),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: AddonOrderBySchema.exactOptional(),
  }),
  response: AddonPaginatedResponseSchema,
})

export const postApiV1AddonsHandler = defineHandler({
  json: AddonCreateSchema,
  response: AddonSchema,
})

export const getApiV1AddonsAddonIdHandler = defineHandler({
  param: z.object({
    addonId: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  query: z.object({ includeLatest: z.stringbool().default(false).exactOptional() }),
  response: AddonSchema,
})

export const putApiV1AddonsAddonIdHandler = defineHandler({
  param: z.object({
    addonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: AddonReplaceUpdateSchema,
  response: AddonSchema,
})

export const deleteApiV1AddonsAddonIdHandler = defineHandler({
  param: z.object({
    addonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const postApiV1AddonsAddonIdArchiveHandler = defineHandler({
  param: z.object({
    addonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: AddonSchema,
})

export const postApiV1AddonsAddonIdPublishHandler = defineHandler({
  param: z.object({
    addonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: AddonSchema,
})

export const getApiV1AppsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: AppPaginatedResponseSchema,
})

export const postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: CustomInvoicingDraftSynchronizedRequestSchema,
})

export const postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: CustomInvoicingFinalizedRequestSchema,
})

export const postApiV1AppsCustomInvoicingInvoiceIdPaymentStatusHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: CustomInvoicingUpdatePaymentStatusRequestSchema,
})

export const getApiV1AppsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: AppSchema,
})

export const putApiV1AppsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: AppReplaceUpdateSchema,
  response: AppSchema,
})

export const deleteApiV1AppsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const putApiV1AppsIdStripeApiKeyHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: StripeAPIKeyInputSchema,
})

export const postApiV1AppsIdStripeWebhookHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: StripeWebhookEventSchema,
  response: StripeWebhookResponseSchema,
})

export const getApiV1BillingCustomersHandler = defineHandler({
  query: z.object({
    billingProfile: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    customersWithoutPinnedProfile: z.stringbool().exactOptional(),
    includeAllCustomers: z.stringbool().default(true).exactOptional(),
    customerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    customerName: z.string().exactOptional(),
    customerKey: z.string().exactOptional(),
    customerPrimaryEmail: z.string().exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(BillingProfileCustomerOverrideExpandSchema),
      )
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: BillingProfileCustomerOverrideOrderBySchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema,
})

export const getApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: z.object({
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(BillingProfileCustomerOverrideExpandSchema),
      )
      .exactOptional(),
  }),
  response: BillingProfileCustomerOverrideWithDetailsSchema,
})

export const putApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: z.object({
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: BillingProfileCustomerOverrideCreateSchema,
  response: BillingProfileCustomerOverrideWithDetailsSchema,
})

export const deleteApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: z.object({
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const postApiV1BillingCustomersCustomerIdInvoicesPendingLinesHandler = defineHandler({
  param: z.object({
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: InvoicePendingLineCreateInputSchema,
  response: InvoicePendingLineCreateResponseSchema,
})

export const postApiV1BillingCustomersCustomerIdInvoicesSimulateHandler = defineHandler({
  param: z.object({
    customerId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: InvoiceSimulationInputSchema,
  response: InvoiceSchema,
})

export const getApiV1BillingInvoicesHandler = defineHandler({
  query: z.object({
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InvoiceStatusSchema),
      )
      .exactOptional(),
    extendedStatuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    issuedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    issuedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    periodStartAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    periodStartBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InvoiceExpandSchema),
      )
      .exactOptional(),
    customers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: InvoiceOrderBySchema.exactOptional(),
  }),
  response: InvoicePaginatedResponseSchema,
})

export const postApiV1BillingInvoicesInvoiceHandler = defineHandler({
  json: InvoicePendingLinesActionInputSchema,
  response: z.array(InvoiceSchema),
})

export const getApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InvoiceExpandSchema),
      )
      .default(['lines'])
      .exactOptional(),
    includeDeletedLines: z.stringbool().default(false).exactOptional(),
  }),
  response: InvoiceSchema,
})

export const putApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: InvoiceReplaceUpdateSchema,
  response: InvoiceSchema,
})

export const deleteApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const postApiV1BillingInvoicesInvoiceIdAdvanceHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdApproveHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdRetryHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdTaxesRecalculateHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: InvoiceSchema,
})

export const postApiV1BillingInvoicesInvoiceIdVoidHandler = defineHandler({
  param: z.object({
    invoiceId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: VoidInvoiceActionInputSchema,
  response: InvoiceSchema,
})

export const getApiV1BillingProfilesHandler = defineHandler({
  query: z.object({
    includeArchived: z.stringbool().default(false).exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(BillingProfileExpandSchema),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: BillingProfileOrderBySchema.exactOptional(),
  }),
  response: BillingProfilePaginatedResponseSchema,
})

export const postApiV1BillingProfilesHandler = defineHandler({
  json: BillingProfileCreateSchema,
  response: BillingProfileSchema,
})

export const getApiV1BillingProfilesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(BillingProfileExpandSchema),
      )
      .exactOptional(),
  }),
  response: BillingProfileSchema,
})

export const putApiV1BillingProfilesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: BillingProfileReplaceUpdateWithWorkflowSchema,
  response: BillingProfileSchema,
})

export const deleteApiV1BillingProfilesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const getApiV1CustomersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: CustomerOrderBySchema.exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
    key: z.string().exactOptional(),
    name: z.string().exactOptional(),
    primaryEmail: z.string().exactOptional(),
    subject: z.string().exactOptional(),
    planKey: z.string().exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CustomerExpandSchema),
      )
      .exactOptional(),
  }),
  response: CustomerPaginatedResponseSchema,
})

export const postApiV1CustomersHandler = defineHandler({
  json: CustomerCreateSchema,
  response: CustomerSchema,
})

export const getApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CustomerExpandSchema),
      )
      .exactOptional(),
  }),
  response: CustomerSchema,
})

export const putApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: CustomerReplaceUpdateSchema,
  response: CustomerSchema,
})

export const deleteApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
})

export const getApiV1CustomersCustomerIdOrKeyAccessHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  response: CustomerAccessSchema,
})

export const getApiV1CustomersCustomerIdOrKeyAppsHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    type: AppTypeSchema.exactOptional(),
  }),
  response: CustomerAppDataPaginatedResponseSchema,
})

export const putApiV1CustomersCustomerIdOrKeyAppsHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: z.array(CustomerAppDataCreateOrUpdateItemSchema),
  response: z.array(CustomerAppDataSchema),
})

export const deleteApiV1CustomersCustomerIdOrKeyAppsAppIdHandler = defineHandler({
  param: z.object({
    customerIdOrKey: ULIDOrExternalKeySchema,
    appId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueHandler = defineHandler({
  param: z.object({
    customerIdOrKey: ULIDOrExternalKeySchema,
    featureKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    time: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
  }),
  response: EntitlementValueSchema,
})

export const getApiV1CustomersCustomerIdOrKeyStripeHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  response: StripeCustomerAppDataSchema,
})

export const putApiV1CustomersCustomerIdOrKeyStripeHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: StripeCustomerAppDataBaseSchema,
  response: StripeCustomerAppDataSchema,
})

export const postApiV1CustomersCustomerIdOrKeyStripePortalHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: CreateStripeCustomerPortalSessionParamsSchema,
  response: StripeCustomerPortalSessionSchema,
})

export const getApiV1CustomersCustomerIdOrKeySubscriptionsHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  query: z.object({
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubscriptionStatusSchema),
      )
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: CustomerSubscriptionOrderBySchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: SubscriptionPaginatedResponseSchema,
})

export const getApiV1DebugMetricsHandler = defineHandler({})

export const getApiV1EntitlementsHandler = defineHandler({
  query: z.object({
    feature: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    entitlementType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(EntitlementTypeSchema),
      )
      .exactOptional(),
    excludeInactive: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: EntitlementOrderBySchema.exactOptional(),
  }),
  response: ListEntitlementsResultSchema,
})

export const getApiV1EntitlementsEntitlementIdHandler = defineHandler({
  param: z.object({
    entitlementId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: EntitlementSchema,
})

export const getApiV1EventsHandler = defineHandler({
  query: z.object({
    clientId: z.string().min(1).max(36).exactOptional(),
    ingestedAtFrom: z.iso.datetime({ offset: true }).exactOptional(),
    ingestedAtTo: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.string().exactOptional(),
    subject: z.string().exactOptional(),
    customerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    from: z.iso.datetime({ offset: true }).exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(IngestedEventSchema),
})

export const postApiV1EventsHandler = defineHandler({ json: IngestEventsBodySchema })

export const getApiV1FeaturesHandler = defineHandler({
  query: z.object({
    meterSlug: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includeArchived: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: FeatureOrderBySchema.exactOptional(),
  }),
  response: ListFeaturesResultSchema,
})

export const postApiV1FeaturesHandler = defineHandler({
  json: FeatureCreateInputsSchema,
  response: FeatureSchema,
})

export const getApiV1FeaturesFeatureIdHandler = defineHandler({
  param: z.object({ featureId: z.string() }),
  response: FeatureSchema,
})

export const deleteApiV1FeaturesFeatureIdHandler = defineHandler({
  param: z.object({ featureId: z.string() }),
})

export const getApiV1GrantsHandler = defineHandler({
  query: z.object({
    feature: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: GrantOrderBySchema.exactOptional(),
  }),
  response: z.union([z.array(EntitlementGrantSchema), GrantPaginatedResponseSchema]),
})

export const deleteApiV1GrantsGrantIdHandler = defineHandler({
  param: z.object({ grantId: z.string() }),
  query: z.object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
  }),
})

export const getApiV1InfoCurrenciesHandler = defineHandler({ response: z.array(CurrencySchema) })

export const getApiV1InfoProgressIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ProgressSchema,
})

export const getApiV1MarketplaceListingsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: MarketplaceListingPaginatedResponseSchema,
})

export const getApiV1MarketplaceListingsTypeHandler = defineHandler({
  param: z.object({ type: AppTypeSchema }),
  response: MarketplaceListingSchema,
})

export const postApiV1MarketplaceListingsTypeInstallHandler = defineHandler({
  param: z.object({ type: AppTypeSchema }),
  json: MarketplaceInstallRequestPayloadSchema,
  response: MarketplaceInstallResponseSchema,
})

export const postApiV1MarketplaceListingsTypeInstallApikeyHandler = defineHandler({
  param: z.object({ type: AppTypeSchema }),
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
      })
      .exactOptional(),
    createBillingProfile: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
      })
      .exactOptional(),
    apiKey: z
      .string()
      .meta({ description: 'The API key for the provider.\nFor example, the Stripe API key.' }),
  }),
  response: MarketplaceInstallResponseSchema,
})

export const getApiV1MarketplaceListingsTypeInstallOauth2Handler = defineHandler({
  param: z.object({ type: AppTypeSchema }),
  response: ClientAppStartResponseSchema,
})

export const getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeHandler = defineHandler({
  param: z.object({ type: AppTypeSchema }),
  query: z.object({
    state: z.string().exactOptional(),
    code: z.string().exactOptional(),
    error: OAuth2AuthorizationCodeGrantErrorTypeSchema.exactOptional(),
    error_description: z.string().exactOptional(),
    error_uri: z.string().exactOptional(),
  }),
})

export const getApiV1MetersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: MeterOrderBySchema.exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(MeterSchema),
})

export const postApiV1MetersHandler = defineHandler({
  json: MeterCreateSchema,
  response: MeterSchema,
})

export const getApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: z.object({
    meterIdOrSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  response: MeterSchema,
})

export const putApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: z.object({
    meterIdOrSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  json: MeterUpdateSchema,
  response: MeterSchema,
})

export const deleteApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: z.object({
    meterIdOrSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
})

export const getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesHandler = defineHandler({
  param: z.object({
    meterIdOrSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
    groupByKey: z.string(),
  }),
  query: z.object({
    from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getApiV1MetersMeterIdOrSlugQueryHandler = defineHandler({
  param: z.object({
    meterIdOrSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    clientId: z.string().min(1).max(36).exactOptional(),
    from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    windowSize: WindowSizeSchema.exactOptional(),
    windowTimeZone: z.string().default('UTC').exactOptional(),
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    filterCustomerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(100),
      )
      .exactOptional(),
    filterGroupBy: z.record(z.string(), z.string()).exactOptional(),
    groupBy: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: MeterQueryResultSchema,
})

export const postApiV1MetersMeterIdOrSlugQueryHandler = defineHandler({
  param: z.object({
    meterIdOrSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  json: MeterQueryRequestSchema,
  response: MeterQueryResultSchema,
})

export const getApiV1MetersMeterIdOrSlugSubjectsHandler = defineHandler({
  param: z.object({
    meterIdOrSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getApiV1NotificationChannelsHandler = defineHandler({
  query: z.object({
    includeDeleted: z.stringbool().default(false).exactOptional(),
    includeDisabled: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: NotificationChannelOrderBySchema.exactOptional(),
  }),
  response: NotificationChannelPaginatedResponseSchema,
})

export const postApiV1NotificationChannelsHandler = defineHandler({
  json: NotificationChannelCreateRequestSchema,
  response: NotificationChannelSchema,
})

export const getApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: NotificationChannelSchema,
})

export const putApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: NotificationChannelCreateRequestSchema,
  response: NotificationChannelSchema,
})

export const deleteApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const getApiV1NotificationEventsHandler = defineHandler({
  query: z.object({
    from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    feature: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    rule: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    channel: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: NotificationEventOrderBySchema.exactOptional(),
  }),
  response: NotificationEventPaginatedResponseSchema,
})

export const getApiV1NotificationEventsEventIdHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  response: NotificationEventSchema,
})

export const postApiV1NotificationEventsEventIdResendHandler = defineHandler({
  param: z.object({
    eventId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: NotificationEventResendRequestSchema,
})

export const getApiV1NotificationRulesHandler = defineHandler({
  query: z.object({
    includeDeleted: z.stringbool().default(false).exactOptional(),
    includeDisabled: z.stringbool().default(false).exactOptional(),
    feature: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .min(1)
            .max(64)
            .meta({
              description:
                'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
            }),
        ),
      )
      .exactOptional(),
    channel: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: NotificationRuleOrderBySchema.exactOptional(),
  }),
  response: NotificationRulePaginatedResponseSchema,
})

export const postApiV1NotificationRulesHandler = defineHandler({
  json: NotificationRuleCreateRequestSchema,
  response: NotificationRuleSchema,
})

export const getApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: NotificationRuleSchema,
})

export const putApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: NotificationRuleCreateRequestSchema,
  response: NotificationRuleSchema,
})

export const deleteApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const postApiV1NotificationRulesRuleIdTestHandler = defineHandler({
  param: z.object({
    ruleId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: NotificationEventSchema,
})

export const getApiV1PlansHandler = defineHandler({
  query: z.object({
    includeDeleted: z.stringbool().default(false).exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    key: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .min(1)
            .max(64)
            .meta({ description: 'A key is a unique string that is used to identify a resource.' }),
        ),
      )
      .exactOptional(),
    keyVersion: z
      .record(
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PlanStatusSchema),
      )
      .exactOptional(),
    currency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CurrencyCodeSchema),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: PlanOrderBySchema.exactOptional(),
  }),
  response: PlanPaginatedResponseSchema,
})

export const postApiV1PlansHandler = defineHandler({ json: PlanCreateSchema, response: PlanSchema })

export const postApiV1PlansPlanIdOrKeyNextHandler = defineHandler({
  param: z.object({
    planIdOrKey: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  response: PlanSchema,
})

export const getApiV1PlansPlanIdHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  query: z.object({ includeLatest: z.stringbool().default(false).exactOptional() }),
  response: PlanSchema,
})

export const putApiV1PlansPlanIdHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: PlanReplaceUpdateSchema,
  response: PlanSchema,
})

export const deleteApiV1PlansPlanIdHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const getApiV1PlansPlanIdAddonsHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    includeDeleted: z.stringbool().default(false).exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
            .meta({
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
        ),
      )
      .exactOptional(),
    key: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
            .min(1)
            .max(64)
            .meta({ description: 'A key is a unique string that is used to identify a resource.' }),
        ),
      )
      .exactOptional(),
    keyVersion: z
      .record(
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: PlanAddonOrderBySchema.exactOptional(),
  }),
  response: PlanAddonPaginatedResponseSchema,
})

export const postApiV1PlansPlanIdAddonsHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: PlanAddonCreateSchema,
  response: PlanAddonSchema,
})

export const getApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
    planAddonId: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .min(1)
      .max(64),
  }),
  response: PlanAddonSchema,
})

export const putApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    planAddonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: PlanAddonReplaceUpdateSchema,
  response: PlanAddonSchema,
})

export const deleteApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    planAddonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const postApiV1PlansPlanIdArchiveHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: PlanSchema,
})

export const postApiV1PlansPlanIdPublishHandler = defineHandler({
  param: z.object({
    planId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: PlanSchema,
})

export const getApiV1PortalMetersMeterSlugQueryHandler = defineHandler({
  param: z.object({
    meterSlug: z
      .string()
      .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    clientId: z.string().min(1).max(36).exactOptional(),
    from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    windowSize: WindowSizeSchema.exactOptional(),
    windowTimeZone: z.string().default('UTC').exactOptional(),
    filterCustomerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(100),
      )
      .exactOptional(),
    filterGroupBy: z.record(z.string(), z.string()).exactOptional(),
    groupBy: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: MeterQueryResultSchema,
})

export const getApiV1PortalTokensHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
  }),
  response: z.array(PortalTokenSchema),
})

export const postApiV1PortalTokensHandler = defineHandler({
  json: PortalTokenSchema,
  response: PortalTokenSchema,
})

export const postApiV1PortalTokensInvalidateHandler = defineHandler({
  json: z.object({
    id: z.string().meta({ description: 'Invalidate a portal token by ID.' }).exactOptional(),
    subject: z
      .string()
      .meta({ description: 'Invalidate all portal tokens for a subject.' })
      .exactOptional(),
  }),
})

export const postApiV1StripeCheckoutSessionsHandler = defineHandler({
  json: CreateStripeCheckoutSessionRequestSchema,
  response: CreateStripeCheckoutSessionResultSchema,
})

export const getApiV1SubjectsHandler = defineHandler({ response: z.array(SubjectSchema) })

export const postApiV1SubjectsHandler = defineHandler({
  json: z.array(SubjectUpsertSchema),
  response: z.array(SubjectSchema),
})

export const getApiV1SubjectsSubjectIdOrKeyHandler = defineHandler({
  param: z.object({ subjectIdOrKey: z.string() }),
  response: SubjectSchema,
})

export const deleteApiV1SubjectsSubjectIdOrKeyHandler = defineHandler({
  param: z.object({ subjectIdOrKey: z.string() }),
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsHandler = defineHandler({
  param: z.object({ subjectIdOrKey: z.string() }),
  query: z.object({ includeDeleted: z.stringbool().default(false).exactOptional() }),
  response: z.array(EntitlementSchema),
})

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsHandler = defineHandler({
  param: z.object({ subjectIdOrKey: z.string() }),
  json: EntitlementCreateInputsSchema,
  response: EntitlementSchema,
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }),
    query: z.object({
      includeDeleted: z.stringbool().default(false).exactOptional(),
      orderBy: GrantOrderBySchema.default('updatedAt').exactOptional(),
    }),
    response: z.array(EntitlementGrantSchema),
  })

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }),
    json: EntitlementGrantCreateInputSchema,
    response: EntitlementGrantSchema,
  })

export const putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler =
  defineHandler({
    param: z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }),
    json: EntitlementCreateInputsSchema,
    response: EntitlementSchema,
  })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler =
  defineHandler({
    param: z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }),
    query: z.object({
      time: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
        .exactOptional(),
    }),
    response: EntitlementValueSchema,
  })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler = defineHandler({
  param: z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() }),
  response: EntitlementSchema,
})

export const deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler = defineHandler({
  param: z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() }),
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryHandler = defineHandler({
  param: z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() }),
  query: z.object({
    from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
    windowSize: WindowSizeSchema,
    windowTimeZone: z.string().default('UTC').exactOptional(),
  }),
  response: WindowedBalanceHistorySchema,
})

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetHandler = defineHandler({
  param: z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() }),
  json: ResetEntitlementUsageInputSchema,
})

export const postApiV1SubscriptionsHandler = defineHandler({
  json: SubscriptionCreateSchema,
  response: SubscriptionSchema,
})

export const getApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  query: z.object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
      .exactOptional(),
  }),
  response: SubscriptionExpandedSchema,
})

export const deleteApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
})

export const patchApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: SubscriptionEditSchema,
  response: SubscriptionSchema,
})

export const getApiV1SubscriptionsSubscriptionIdAddonsHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: z.array(SubscriptionAddonSchema),
})

export const postApiV1SubscriptionsSubscriptionIdAddonsHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: SubscriptionAddonCreateSchema,
  response: SubscriptionAddonSchema,
})

export const getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    subscriptionAddonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: SubscriptionAddonSchema,
})

export const patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    subscriptionAddonId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: SubscriptionAddonUpdateSchema,
  response: SubscriptionAddonSchema,
})

export const postApiV1SubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: z.object({
    timing: SubscriptionTimingSchema.meta({
      description: 'If not provided the subscription is canceled immediately.',
    }).exactOptional(),
  }),
  response: SubscriptionSchema,
})

export const postApiV1SubscriptionsSubscriptionIdChangeHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: SubscriptionChangeSchema,
  response: SubscriptionChangeResponseBodySchema,
})

export const postApiV1SubscriptionsSubscriptionIdMigrateHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  json: z.object({
    timing: SubscriptionTimingSchema.default('immediate')
      .meta({
        description:
          'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
      })
      .exactOptional(),
    targetVersion: z
      .int()
      .min(1)
      .meta({
        description:
          'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
      })
      .exactOptional(),
    startingPhase: z
      .string()
      .min(1)
      .meta({
        description:
          'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
      })
      .exactOptional(),
    billingAnchor: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
        examples: ['2023-01-01T01:01:01.001Z'],
      })
      .exactOptional(),
  }),
  response: SubscriptionChangeResponseBodySchema,
})

export const postApiV1SubscriptionsSubscriptionIdRestoreHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: SubscriptionSchema,
})

export const postApiV1SubscriptionsSubscriptionIdUnscheduleCancelationHandler = defineHandler({
  param: z.object({
    subscriptionId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: SubscriptionSchema,
})

export const getApiV2CustomersCustomerIdOrKeyEntitlementsHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  query: z.object({
    includeDeleted: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: EntitlementOrderBySchema.exactOptional(),
  }),
  response: EntitlementV2PaginatedResponseSchema,
})

export const postApiV2CustomersCustomerIdOrKeyEntitlementsHandler = defineHandler({
  param: z.object({ customerIdOrKey: ULIDOrExternalKeySchema }),
  json: EntitlementV2CreateInputsSchema,
  response: EntitlementV2Schema,
})

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler =
  defineHandler({
    param: z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
    }),
    response: EntitlementV2Schema,
  })

export const deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler =
  defineHandler({
    param: z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
    }),
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
    }),
    query: z.object({
      includeDeleted: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: GrantOrderBySchema.exactOptional(),
    }),
    response: GrantV2PaginatedResponseSchema,
  })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
    }),
    json: EntitlementGrantCreateInputV2Schema,
    response: EntitlementGrantV2Schema,
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryHandler =
  defineHandler({
    param: z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
    }),
    query: z.object({
      from: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
        .exactOptional(),
      to: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
        .exactOptional(),
      windowSize: WindowSizeSchema,
      windowTimeZone: z.string().default('UTC').exactOptional(),
    }),
    response: WindowedBalanceHistorySchema,
  })

export const putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler =
  defineHandler({
    param: z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
    }),
    json: EntitlementV2CreateInputsSchema,
    response: EntitlementV2Schema,
  })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetHandler =
  defineHandler({
    param: z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
    }),
    json: ResetEntitlementUsageInputSchema,
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler =
  defineHandler({
    param: z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
    }),
    query: z.object({
      time: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
        .exactOptional(),
    }),
    response: EntitlementValueV2Schema,
  })

export const getApiV2EntitlementsHandler = defineHandler({
  query: z.object({
    feature: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    customerKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    customerIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    entitlementType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(EntitlementTypeSchema),
      )
      .exactOptional(),
    excludeInactive: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: EntitlementOrderBySchema.exactOptional(),
  }),
  response: EntitlementV2PaginatedResponseSchema,
})

export const getApiV2EntitlementsEntitlementIdHandler = defineHandler({
  param: z.object({
    entitlementId: z
      .string()
      .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
      .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  }),
  response: EntitlementV2Schema,
})

export const getApiV2EventsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    clientId: z.string().min(1).max(36).exactOptional(),
  }),
  response: IngestedEventCursorPaginatedResponseSchema,
})

export const getApiV2GrantsHandler = defineHandler({
  query: z.object({
    feature: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    customer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ULIDOrExternalKeySchema),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: SortOrderSchema.default('ASC').exactOptional(),
    orderBy: GrantOrderBySchema.exactOptional(),
  }),
  response: GrantV2PaginatedResponseSchema,
})
