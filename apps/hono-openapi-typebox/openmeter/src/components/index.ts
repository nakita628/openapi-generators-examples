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

export const MetadataSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'Metadata',
  description:
    'Set of key-value pairs.\nMetadata can be used to store additional information about a resource.',
  examples: [{ externalId: '019142cc-a016-796a-8113-1a942fecd26d' }],
})

export type Metadata = Static<typeof MetadataSchema>

export const AnnotationsSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'Annotations',
  description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
  examples: [{ externalId: '019142cc-a016-796a-8113-1a942fecd26d' }],
})

export type Annotations = Static<typeof AnnotationsSchema>

export const AddonInstanceTypeSchema = Type.Union(
  [Type.Literal('single'), Type.Literal('multiple')],
  {
    ref: 'AddonInstanceType',
    description:
      'The instanceType of the add-on.\nSingle instance add-ons can be added to subscription only once while add-ons with multiple type can be added more then once.',
  },
)

export type AddonInstanceType = Static<typeof AddonInstanceTypeSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'CurrencyCode',
  pattern: '^[A-Z]{3}$',
  minLength: 3,
  maxLength: 3,
  description:
    'Three-letter [ISO4217](https://www.iso.org/iso-4217-currency-codes.html) currency code.\nCustom three-letter currency codes are also supported for convenience.',
  examples: ['USD'],
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const AddonStatusSchema = Type.Union(
  [Type.Literal('draft'), Type.Literal('active'), Type.Literal('archived')],
  {
    ref: 'AddonStatus',
    description:
      'The status of the add-on defined by the effectiveFrom and effectiveTo properties.',
  },
)

export type AddonStatus = Static<typeof AddonStatusSchema>

export const RateCardMeteredEntitlementSchema = Type.Object(
  {
    metadata: Type.Optional(MetadataSchema),
    type: Type.Literal('metered'),
    isSoftLimit: Type.Optional(
      Type.Boolean({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    issueAfterReset: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      }),
    ),
    issueAfterResetPriority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description: 'Defines the grant priority for the default grant.',
        default: 1,
      }),
    ),
    preserveOverageAtReset: Type.Optional(
      Type.Boolean({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
    usagePeriod: Type.Optional(
      Type.String({
        description:
          'The interval of the metered entitlement.\nDefaults to the billing cadence of the rate card.',
      }),
    ),
  },
  {
    ref: 'RateCardMeteredEntitlement',
    description: 'The entitlement template with a metered entitlement.',
  },
)

export type RateCardMeteredEntitlement = Static<typeof RateCardMeteredEntitlementSchema>

export const RateCardStaticEntitlementSchema = Type.Object(
  {
    metadata: Type.Optional(MetadataSchema),
    type: Type.Literal('static'),
    config: Type.String({
      description:
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
      examples: ['{ "integrations": ["github"] }'],
    }),
  },
  {
    ref: 'RateCardStaticEntitlement',
    description: 'Entitlement template of a static entitlement.',
  },
)

export type RateCardStaticEntitlement = Static<typeof RateCardStaticEntitlementSchema>

export const RateCardBooleanEntitlementSchema = Type.Object(
  { metadata: Type.Optional(MetadataSchema), type: Type.Literal('boolean') },
  {
    ref: 'RateCardBooleanEntitlement',
    description: 'Entitlement template of a boolean entitlement.',
  },
)

export type RateCardBooleanEntitlement = Static<typeof RateCardBooleanEntitlementSchema>

export const RateCardEntitlementSchema = Type.Union(
  [
    Type.Intersect([
      RateCardMeteredEntitlementSchema,
      Type.Object({ type: Type.Literal('metered') }),
    ]),
    Type.Intersect([
      RateCardStaticEntitlementSchema,
      Type.Object({ type: Type.Literal('static') }),
    ]),
    Type.Intersect([
      RateCardBooleanEntitlementSchema,
      Type.Object({ type: Type.Literal('boolean') }),
    ]),
  ],
  {
    ref: 'RateCardEntitlement',
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  },
)

export type RateCardEntitlement = Static<typeof RateCardEntitlementSchema>

export const TaxBehaviorSchema = Type.Union(
  [Type.Literal('inclusive'), Type.Literal('exclusive')],
  {
    ref: 'TaxBehavior',
    description:
      'Tax behavior.\n\nThis enum is used to specify whether tax is included in the price or excluded from the price.',
  },
)

export type TaxBehavior = Static<typeof TaxBehaviorSchema>

export const StripeTaxConfigSchema = Type.Object(
  {
    code: Type.String({
      pattern: '^txcd_\\d{8}$',
      description: 'Product tax code.\n\nSee: https://docs.stripe.com/tax/tax-codes',
      examples: ['txcd_10000000'],
    }),
  },
  { ref: 'StripeTaxConfig', description: 'The tax config for Stripe.' },
)

export type StripeTaxConfig = Static<typeof StripeTaxConfigSchema>

export const CustomInvoicingTaxConfigSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Tax code.\n\nThe tax code should be interpreted by the custom invoicing provider.',
    }),
  },
  { ref: 'CustomInvoicingTaxConfig', description: 'Custom invoicing tax config.' },
)

export type CustomInvoicingTaxConfig = Static<typeof CustomInvoicingTaxConfigSchema>

export const TaxConfigSchema = Type.Object(
  {
    behavior: Type.Optional(TaxBehaviorSchema),
    stripe: Type.Optional(StripeTaxConfigSchema),
    customInvoicing: Type.Optional(CustomInvoicingTaxConfigSchema),
    taxCodeId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'Tax code reference.\n\nWhen both `taxCodeId` and `stripe.code` are provided, `taxCodeId` takes precedence:\nthe referenced tax code entity is used and `stripe.code` is ignored.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  { ref: 'TaxConfig', description: 'Set of provider specific tax configs.' },
)

export type TaxConfig = Static<typeof TaxConfigSchema>

export const NumericSchema = Type.String({
  ref: 'Numeric',
  pattern: '^\\-?[0-9]+(\\.[0-9]+)?$',
  description: 'Numeric represents an arbitrary precision number.',
})

export type Numeric = Static<typeof NumericSchema>

export const PricePaymentTermSchema = Type.Union(
  [Type.Literal('in_advance'), Type.Literal('in_arrears')],
  {
    ref: 'PricePaymentTerm',
    description: 'The payment term of a flat price.\nOne of: in_advance or in_arrears.',
  },
)

export type PricePaymentTerm = Static<typeof PricePaymentTermSchema>

export const FlatPriceWithPaymentTermSchema = Type.Object(
  {
    type: Type.Literal('flat', { description: 'The type of the price.' }),
    amount: NumericSchema,
    paymentTerm: Type.Optional(
      Type.Intersect([PricePaymentTermSchema], {
        default: 'in_advance',
        description: 'The payment term of the flat price.\nDefaults to in advance.',
      }),
    ),
  },
  { ref: 'FlatPriceWithPaymentTerm', description: 'Flat price with payment term.' },
)

export type FlatPriceWithPaymentTerm = Static<typeof FlatPriceWithPaymentTermSchema>

export const PercentageSchema = Type.Number({
  ref: 'Percentage',
  description: 'Numeric representation of a percentage\n\n50% is represented as 50',
  examples: [50],
})

export type Percentage = Static<typeof PercentageSchema>

export const DiscountPercentageSchema = Type.Object(
  { percentage: PercentageSchema },
  { ref: 'DiscountPercentage', description: 'Percentage discount.' },
)

export type DiscountPercentage = Static<typeof DiscountPercentageSchema>

export const DiscountUsageSchema = Type.Object(
  { quantity: NumericSchema },
  {
    ref: 'DiscountUsage',
    description:
      'Usage discount.\n\nUsage discount means that the first N items are free. From billing perspective\nthis means that any usage on a specific feature is considered 0 until this discount\nis exhausted.',
  },
)

export type DiscountUsage = Static<typeof DiscountUsageSchema>

export const DiscountsSchema = Type.Object(
  {
    percentage: Type.Optional(DiscountPercentageSchema),
    usage: Type.Optional(DiscountUsageSchema),
  },
  { ref: 'Discounts', description: 'Discount by type on a price' },
)

export type Discounts = Static<typeof DiscountsSchema>

export const RateCardFlatFeeSchema = Type.Object(
  {
    type: Type.Literal('flat_fee', { description: 'The type of the RateCard.' }),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A semi-unique identifier for the resource.',
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature the customer is entitled to use.',
      }),
    ),
    entitlementTemplate: Type.Optional(RateCardEntitlementSchema),
    taxConfig: Type.Optional(TaxConfigSchema),
    billingCadence: Type.Union([
      Type.String({
        description:
          'The billing cadence of the rate card.\nWhen null it means it is a one time fee.',
      }),
      Type.Null(),
    ]),
    price: Type.Union([FlatPriceWithPaymentTermSchema, Type.Null()]),
    discounts: Type.Optional(DiscountsSchema),
  },
  {
    ref: 'RateCardFlatFee',
    description: 'A flat fee rate card defines a one-time purchase or a recurring fee.',
  },
)

export type RateCardFlatFee = Static<typeof RateCardFlatFeeSchema>

export const UnitPriceWithCommitmentsSchema = Type.Object(
  {
    type: Type.Literal('unit', { description: 'The type of the price.' }),
    amount: NumericSchema,
    minimumAmount: Type.Optional(NumericSchema),
    maximumAmount: Type.Optional(NumericSchema),
  },
  { ref: 'UnitPriceWithCommitments', description: 'Unit price with spend commitments.' },
)

export type UnitPriceWithCommitments = Static<typeof UnitPriceWithCommitmentsSchema>

export const TieredPriceModeSchema = Type.Union(
  [Type.Literal('volume'), Type.Literal('graduated')],
  { ref: 'TieredPriceMode', description: 'The mode of the tiered price.' },
)

export type TieredPriceMode = Static<typeof TieredPriceModeSchema>

export const FlatPriceSchema = Type.Object(
  { type: Type.Literal('flat', { description: 'The type of the price.' }), amount: NumericSchema },
  { ref: 'FlatPrice', description: 'Flat price.' },
)

export type FlatPrice = Static<typeof FlatPriceSchema>

export const UnitPriceSchema = Type.Object(
  { type: Type.Literal('unit', { description: 'The type of the price.' }), amount: NumericSchema },
  { ref: 'UnitPrice', description: 'Unit price.' },
)

export type UnitPrice = Static<typeof UnitPriceSchema>

export const PriceTierSchema = Type.Object(
  {
    upToAmount: Type.Optional(NumericSchema),
    flatPrice: Type.Union([FlatPriceSchema, Type.Null()]),
    unitPrice: Type.Union([UnitPriceSchema, Type.Null()]),
  },
  {
    ref: 'PriceTier',
    description: 'A price tier.\nAt least one price component is required in each tier.',
  },
)

export type PriceTier = Static<typeof PriceTierSchema>

export const TieredPriceWithCommitmentsSchema = Type.Object(
  {
    type: Type.Literal('tiered', {
      description: 'The type of the price.\n\nOne of: flat, unit, or tiered.',
    }),
    mode: TieredPriceModeSchema,
    tiers: Type.Array(PriceTierSchema, {
      minItems: 1,
      description:
        'The tiers of the tiered price.\nAt least one price component is required in each tier.',
    }),
    minimumAmount: Type.Optional(NumericSchema),
    maximumAmount: Type.Optional(NumericSchema),
  },
  { ref: 'TieredPriceWithCommitments', description: 'Tiered price with spend commitments.' },
)

export type TieredPriceWithCommitments = Static<typeof TieredPriceWithCommitmentsSchema>

export const DynamicPriceWithCommitmentsSchema = Type.Object(
  {
    type: Type.Literal('dynamic', { description: 'The type of the price.' }),
    multiplier: Type.Optional(
      Type.Intersect([NumericSchema], {
        default: '1',
        description:
          'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
      }),
    ),
    minimumAmount: Type.Optional(NumericSchema),
    maximumAmount: Type.Optional(NumericSchema),
  },
  { ref: 'DynamicPriceWithCommitments', description: 'Dynamic price with spend commitments.' },
)

export type DynamicPriceWithCommitments = Static<typeof DynamicPriceWithCommitmentsSchema>

export const PackagePriceWithCommitmentsSchema = Type.Object(
  {
    type: Type.Literal('package', { description: 'The type of the price.' }),
    amount: NumericSchema,
    quantityPerPackage: NumericSchema,
    minimumAmount: Type.Optional(NumericSchema),
    maximumAmount: Type.Optional(NumericSchema),
  },
  { ref: 'PackagePriceWithCommitments', description: 'Package price with spend commitments.' },
)

export type PackagePriceWithCommitments = Static<typeof PackagePriceWithCommitmentsSchema>

export const RateCardUsageBasedPriceSchema = Type.Union(
  [
    Type.Intersect([FlatPriceWithPaymentTermSchema, Type.Object({ type: Type.Literal('flat') })]),
    Type.Intersect([UnitPriceWithCommitmentsSchema, Type.Object({ type: Type.Literal('unit') })]),
    Type.Intersect([
      TieredPriceWithCommitmentsSchema,
      Type.Object({ type: Type.Literal('tiered') }),
    ]),
    Type.Intersect([
      DynamicPriceWithCommitmentsSchema,
      Type.Object({ type: Type.Literal('dynamic') }),
    ]),
    Type.Intersect([
      PackagePriceWithCommitmentsSchema,
      Type.Object({ type: Type.Literal('package') }),
    ]),
  ],
  { ref: 'RateCardUsageBasedPrice', description: 'The price of the usage based rate card.' },
)

export type RateCardUsageBasedPrice = Static<typeof RateCardUsageBasedPriceSchema>

export const RateCardUsageBasedSchema = Type.Object(
  {
    type: Type.Literal('usage_based', { description: 'The type of the RateCard.' }),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A semi-unique identifier for the resource.',
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature the customer is entitled to use.',
      }),
    ),
    entitlementTemplate: Type.Optional(RateCardEntitlementSchema),
    taxConfig: Type.Optional(TaxConfigSchema),
    billingCadence: Type.String({ description: 'The billing cadence of the rate card.' }),
    price: Type.Union([RateCardUsageBasedPriceSchema, Type.Null()]),
    discounts: Type.Optional(DiscountsSchema),
  },
  {
    ref: 'RateCardUsageBased',
    description: 'A usage-based rate card defines a price based on usage.',
  },
)

export type RateCardUsageBased = Static<typeof RateCardUsageBasedSchema>

export const RateCardSchema = Type.Union(
  [
    Type.Intersect([RateCardFlatFeeSchema, Type.Object({ type: Type.Literal('flat_fee') })]),
    Type.Intersect([RateCardUsageBasedSchema, Type.Object({ type: Type.Literal('usage_based') })]),
  ],
  {
    ref: 'RateCard',
    description: 'A rate card defines the pricing and entitlement of a feature or service.',
  },
)

export type RateCard = Static<typeof RateCardSchema>

export const ValidationErrorSchema = Type.Object(
  {
    field: Type.String({
      description: 'The path to the field.',
      examples: ['addons/pro/ratecards/token/featureKey'],
      readOnly: true,
    }),
    code: Type.String({
      description: 'The machine readable description of the error.',
      examples: ['invalid_feature_key'],
      readOnly: true,
    }),
    message: Type.String({
      description: 'The human readable description of the error.',
      examples: ['not found feature by key'],
      readOnly: true,
    }),
    attributes: Type.Optional(AnnotationsSchema),
  },
  {
    ref: 'ValidationError',
    description: 'Validation errors providing detailed description of the issue.',
  },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const AddonSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A semi-unique identifier for the resource.',
    }),
    annotations: Type.Optional(AnnotationsSchema),
    version: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Version of the add-on. Incremented when the add-on is updated.',
        readOnly: true,
        default: 1,
      }),
    ),
    instanceType: AddonInstanceTypeSchema,
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema], {
        default: 'USD',
        description: 'The currency code of the add-on.',
      }),
    ),
    effectiveFrom: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the add-on becomes effective. When not specified, the add-on is a draft.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    effectiveTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the add-on is no longer effective. When not specified, the add-on is effective indefinitely.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    status: AddonStatusSchema,
    rateCards: Type.Array(RateCardSchema, { description: 'The rate cards of the add-on.' }),
    validationErrors: Type.Union([
      Type.Array(ValidationErrorSchema, {
        description: 'List of validation errors.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'Addon',
    description:
      'Add-on allows extending subscriptions with compatible plans with additional ratecards.',
  },
)

export type Addon = Static<typeof AddonSchema>

export const AddonCreateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A semi-unique identifier for the resource.',
    }),
    instanceType: AddonInstanceTypeSchema,
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema], {
        default: 'USD',
        description: 'The currency code of the add-on.',
      }),
    ),
    rateCards: Type.Array(RateCardSchema, { description: 'The rate cards of the add-on.' }),
  },
  { ref: 'AddonCreate', description: 'Resource create operation model.' },
)

export type AddonCreate = Static<typeof AddonCreateSchema>

export const AddonOrderBySchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('key'),
    Type.Literal('version'),
    Type.Literal('created_at'),
    Type.Literal('updated_at'),
  ],
  { ref: 'AddonOrderBy', description: 'Order by options for add-ons.' },
)

export type AddonOrderBy = Static<typeof AddonOrderBySchema>

export const AddonPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(AddonSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'AddonPaginatedResponse', description: 'Paginated response' },
)

export type AddonPaginatedResponse = Static<typeof AddonPaginatedResponseSchema>

export const AddonReplaceUpdateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    instanceType: AddonInstanceTypeSchema,
    rateCards: Type.Array(RateCardSchema, { description: 'The rate cards of the add-on.' }),
  },
  { ref: 'AddonReplaceUpdate', description: 'Resource update operation model.' },
)

export type AddonReplaceUpdate = Static<typeof AddonReplaceUpdateSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2}$',
  minLength: 2,
  maxLength: 2,
  description:
    '[ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 country code.\nCustom two-letter country codes are also supported for convenience.',
  examples: ['US'],
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const AddressSchema = Type.Object(
  {
    country: Type.Optional(CountryCodeSchema),
    postalCode: Type.Optional(Type.String({ description: 'Postal code.' })),
    state: Type.Optional(Type.String({ description: 'State or province.' })),
    city: Type.Optional(Type.String({ description: 'City.' })),
    line1: Type.Optional(Type.String({ description: 'First line of the address.' })),
    line2: Type.Optional(Type.String({ description: 'Second line of the address.' })),
    phoneNumber: Type.Optional(Type.String({ description: 'Phone number.' })),
  },
  { ref: 'Address', description: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const AlignmentSchema = Type.Object(
  {
    billablesMustAlign: Type.Optional(
      Type.Boolean({
        description:
          "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'Alignment',
    description: 'Alignment configuration for a plan or subscription.',
    deprecated: true,
  },
)

export type Alignment = Static<typeof AlignmentSchema>

export const AppTypeSchema = Type.Union(
  [Type.Literal('stripe'), Type.Literal('sandbox'), Type.Literal('custom_invoicing')],
  { ref: 'AppType', description: 'Type of the app.' },
)

export type AppType = Static<typeof AppTypeSchema>

export const AppCapabilityTypeSchema = Type.Union(
  [
    Type.Literal('reportUsage'),
    Type.Literal('reportEvents'),
    Type.Literal('calculateTax'),
    Type.Literal('invoiceCustomers'),
    Type.Literal('collectPayments'),
  ],
  { ref: 'AppCapabilityType', description: 'App capability type.' },
)

export type AppCapabilityType = Static<typeof AppCapabilityTypeSchema>

export const AppCapabilitySchema = Type.Object(
  {
    type: AppCapabilityTypeSchema,
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'Key',
    }),
    name: Type.String({ description: 'The capability name.' }),
    description: Type.String({ description: 'The capability description.' }),
  },
  {
    ref: 'AppCapability',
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
  },
)

export type AppCapability = Static<typeof AppCapabilitySchema>

export const InstallMethodSchema = Type.Union(
  [
    Type.Literal('with_oauth2'),
    Type.Literal('with_api_key'),
    Type.Literal('no_credentials_required'),
  ],
  { ref: 'InstallMethod', description: 'Install method of the application.' },
)

export type InstallMethod = Static<typeof InstallMethodSchema>

export const MarketplaceListingSchema = Type.Object(
  {
    type: AppTypeSchema,
    name: Type.String({ description: "The app's name." }),
    description: Type.String({ description: "The app's description." }),
    capabilities: Type.Array(AppCapabilitySchema, { description: "The app's capabilities." }),
    installMethods: Type.Array(InstallMethodSchema, {
      description: 'Install methods.\n\nList of methods to install the app.',
    }),
  },
  {
    ref: 'MarketplaceListing',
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
  },
)

export type MarketplaceListing = Static<typeof MarketplaceListingSchema>

export const AppStatusSchema = Type.Union([Type.Literal('ready'), Type.Literal('unauthorized')], {
  ref: 'AppStatus',
  description: 'App installed status.',
})

export type AppStatus = Static<typeof AppStatusSchema>

export const StripeAppSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    listing: MarketplaceListingSchema,
    status: AppStatusSchema,
    type: Type.Literal('stripe', { description: "The app's type is Stripe." }),
    stripeAccountId: Type.String({ description: 'The Stripe account ID.', readOnly: true }),
    livemode: Type.Boolean({
      description: 'Livemode, true if the app is in production mode.',
      readOnly: true,
    }),
    maskedAPIKey: Type.String({
      description: 'The masked API key.\nOnly shows the first 8 and last 3 characters.',
      readOnly: true,
    }),
  },
  {
    ref: 'StripeApp',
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
  },
)

export type StripeApp = Static<typeof StripeAppSchema>

export const SandboxAppSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    listing: MarketplaceListingSchema,
    status: AppStatusSchema,
    type: Type.Literal('sandbox', { description: "The app's type is Sandbox." }),
  },
  {
    ref: 'SandboxApp',
    description:
      'Sandbox app can be used for testing OpenMeter features.\n\nThe app is not creating anything in external systems, thus it is safe to use for\nverifying OpenMeter features.',
  },
)

export type SandboxApp = Static<typeof SandboxAppSchema>

export const CustomInvoicingAppSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    listing: MarketplaceListingSchema,
    status: AppStatusSchema,
    type: Type.Literal('custom_invoicing', { description: "The app's type is CustomInvoicing." }),
    enableDraftSyncHook: Type.Boolean({
      description:
        'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
    }),
    enableIssuingSyncHook: Type.Boolean({
      description:
        'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
    }),
  },
  {
    ref: 'CustomInvoicingApp',
    description:
      'Custom Invoicing app can be used for interface with any invoicing or payment system.\n\nThis app provides ways to manipulate invoices and payments, however the integration\nmust rely on Notifications API to get notified about invoice changes.',
  },
)

export type CustomInvoicingApp = Static<typeof CustomInvoicingAppSchema>

export const AppSchema = Type.Union(
  [
    Type.Intersect([StripeAppSchema, Type.Object({ type: Type.Literal('stripe') })]),
    Type.Intersect([SandboxAppSchema, Type.Object({ type: Type.Literal('sandbox') })]),
    Type.Intersect([
      CustomInvoicingAppSchema,
      Type.Object({ type: Type.Literal('custom_invoicing') }),
    ]),
  ],
  { ref: 'App', description: 'App.\nOne of: stripe' },
)

export type App = Static<typeof AppSchema>

export const AppBaseSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    listing: MarketplaceListingSchema,
    status: AppStatusSchema,
  },
  {
    ref: 'AppBase',
    description:
      'Abstract base model for installed apps.\n\nRepresent an app installed to the organization.\nThis is an actual instance, with its own configuration and credentials.',
  },
)

export type AppBase = Static<typeof AppBaseSchema>

export const AppPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(AppSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'AppPaginatedResponse', description: 'Paginated response' },
)

export type AppPaginatedResponse = Static<typeof AppPaginatedResponseSchema>

export const StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    listing: MarketplaceListingSchema,
    status: AppStatusSchema,
    type: Type.Literal('stripe', { description: "The app's type is Stripe." }),
    stripeAccountId: Type.String({ description: 'The Stripe account ID.', readOnly: true }),
    livemode: Type.Boolean({
      description: 'Livemode, true if the app is in production mode.',
      readOnly: true,
    }),
    maskedAPIKey: Type.String({
      description: 'The masked API key.\nOnly shows the first 8 and last 3 characters.',
      readOnly: true,
    }),
    secretAPIKey: Type.Optional(Type.String({ description: 'The Stripe API key.' })),
  },
  {
    ref: 'StripeAppReadOrCreateOrUpdateOrDeleteOrQuery',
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
  },
)

export type StripeAppReadOrCreateOrUpdateOrDeleteOrQuery = Static<
  typeof StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema
>

export const AppReadOrCreateOrUpdateOrDeleteOrQuerySchema = Type.Union(
  [
    Type.Intersect([
      StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
      Type.Object({ type: Type.Literal('stripe') }),
    ]),
    Type.Intersect([SandboxAppSchema, Type.Object({ type: Type.Literal('sandbox') })]),
    Type.Intersect([
      CustomInvoicingAppSchema,
      Type.Object({ type: Type.Literal('custom_invoicing') }),
    ]),
  ],
  { ref: 'AppReadOrCreateOrUpdateOrDeleteOrQuery', description: 'App.\nOne of: stripe' },
)

export type AppReadOrCreateOrUpdateOrDeleteOrQuery = Static<
  typeof AppReadOrCreateOrUpdateOrDeleteOrQuerySchema
>

export const AppReferenceSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The ID of the app.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  },
  {
    ref: 'AppReference',
    description:
      'App reference\n\nCan be used as a short reference to an app if the full app object is not needed.',
  },
)

export type AppReference = Static<typeof AppReferenceSchema>

export const StripeAppReplaceUpdateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    type: Type.Literal('stripe', { description: "The app's type is Stripe." }),
    secretAPIKey: Type.Optional(Type.String({ description: 'The Stripe API key.' })),
  },
  { ref: 'StripeAppReplaceUpdate', description: 'Resource update operation model.' },
)

export type StripeAppReplaceUpdate = Static<typeof StripeAppReplaceUpdateSchema>

export const SandboxAppReplaceUpdateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    type: Type.Literal('sandbox', { description: "The app's type is Sandbox." }),
  },
  { ref: 'SandboxAppReplaceUpdate', description: 'Resource update operation model.' },
)

export type SandboxAppReplaceUpdate = Static<typeof SandboxAppReplaceUpdateSchema>

export const CustomInvoicingAppReplaceUpdateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    type: Type.Literal('custom_invoicing', { description: "The app's type is CustomInvoicing." }),
    enableDraftSyncHook: Type.Boolean({
      description:
        'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
    }),
    enableIssuingSyncHook: Type.Boolean({
      description:
        'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
    }),
  },
  { ref: 'CustomInvoicingAppReplaceUpdate', description: 'Resource update operation model.' },
)

export type CustomInvoicingAppReplaceUpdate = Static<typeof CustomInvoicingAppReplaceUpdateSchema>

export const AppReplaceUpdateSchema = Type.Union(
  [
    Type.Intersect([StripeAppReplaceUpdateSchema, Type.Object({ type: Type.Literal('stripe') })]),
    Type.Intersect([SandboxAppReplaceUpdateSchema, Type.Object({ type: Type.Literal('sandbox') })]),
    Type.Intersect([
      CustomInvoicingAppReplaceUpdateSchema,
      Type.Object({ type: Type.Literal('custom_invoicing') }),
    ]),
  ],
  { ref: 'AppReplaceUpdate', description: 'App ReplaceUpdate Model' },
)

export type AppReplaceUpdate = Static<typeof AppReplaceUpdateSchema>

export const UnexpectedProblemResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Type contains a URI that identifies the problem type.',
        examples: ['about:blank'],
        default: 'about:blank',
      }),
    ),
    title: Type.String({
      description: 'A a short, human-readable summary of the problem type.',
      examples: ['Bad Request'],
    }),
    status: Type.Optional(
      Type.Integer({
        minimum: 400,
        maximum: 599,
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        examples: [400],
      }),
    ),
    detail: Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
      examples: ['The request body must be a JSON object.'],
    }),
    instance: Type.String({
      format: 'uri',
      description: 'A URI reference that identifies the specific occurrence of the problem.',
      examples: ['urn:request:local/JMOlctsKV8-000001'],
    }),
    extensions: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Additional properties specific to the problem type may be present.',
        examples: [
          {
            validationErrors: [{ code: 'validation_error', message: 'Validation error' }],
            otherAttribute: 'otherValue',
          },
        ],
      }),
    ),
  },
  {
    ref: 'UnexpectedProblemResponse',
    additionalProperties: Type.Any(),
    description:
      'A Problem Details object (RFC 7807).\nAdditional properties specific to the problem type may be present.',
  },
)

export type UnexpectedProblemResponse = Static<typeof UnexpectedProblemResponseSchema>

export const BadRequestProblemResponseSchema = UnexpectedProblemResponseSchema

export type BadRequestProblemResponse = Static<typeof BadRequestProblemResponseSchema>

export const PeriodSchema = Type.Object(
  {
    from: Type.String({
      format: 'date-time',
      description: 'Period start time.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    to: Type.String({
      format: 'date-time',
      description: 'Period end time.',
      examples: ['2023-02-01T01:01:01.001Z'],
    }),
  },
  { ref: 'Period', description: 'A period with a start and end time.' },
)

export type Period = Static<typeof PeriodSchema>

export const BalanceHistoryWindowSchema = Type.Object(
  {
    period: PeriodSchema,
    usage: Type.Number({
      description: 'The total usage of the feature in the period.',
      examples: [100],
      readOnly: true,
    }),
    balanceAtStart: Type.Number({
      description: 'The entitlement balance at the start of the period.',
      examples: [100],
      readOnly: true,
    }),
  },
  { ref: 'BalanceHistoryWindow', description: 'The balance history window.' },
)

export type BalanceHistoryWindow = Static<typeof BalanceHistoryWindowSchema>

export const BillingCollectionAlignmentSchema = Type.Union(
  [Type.Literal('subscription'), Type.Literal('anchored')],
  {
    ref: 'BillingCollectionAlignment',
    description:
      'BillingCollectionAlignment specifies when the pending line items should be collected into\nan invoice.',
  },
)

export type BillingCollectionAlignment = Static<typeof BillingCollectionAlignmentSchema>

export const BillingTaxIdentificationCodeSchema = Type.String({
  ref: 'BillingTaxIdentificationCode',
  minLength: 1,
  maxLength: 32,
  description:
    'TaxIdentificationCode is a normalized tax code shown on the original identity document.',
})

export type BillingTaxIdentificationCode = Static<typeof BillingTaxIdentificationCodeSchema>

export const BillingPartyTaxIdentitySchema = Type.Object(
  { code: Type.Optional(BillingTaxIdentificationCodeSchema) },
  {
    ref: 'BillingPartyTaxIdentity',
    description:
      'Identity stores the details required to identify an entity for tax purposes in a specific country.',
  },
)

export type BillingPartyTaxIdentity = Static<typeof BillingPartyTaxIdentitySchema>

export const BillingPartySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the party (if available)',
        readOnly: true,
      }),
    ),
    key: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'An optional unique key of the party (if available)',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Legal name or representation of the organization.' }),
    ),
    taxId: Type.Optional(BillingPartyTaxIdentitySchema),
    addresses: Type.Optional(
      Type.Array(AddressSchema, {
        maxItems: 1,
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
    ),
  },
  { ref: 'BillingParty', description: 'Party represents a person or business entity.' },
)

export type BillingParty = Static<typeof BillingPartySchema>

export const BillingWorkflowCollectionAlignmentSubscriptionSchema = Type.Object(
  { type: Type.Literal('subscription', { description: 'The type of alignment.' }) },
  {
    ref: 'BillingWorkflowCollectionAlignmentSubscription',
    description:
      'BillingWorkflowCollectionAlignmentSubscription specifies the alignment for collecting the pending line items\ninto an invoice.',
  },
)

export type BillingWorkflowCollectionAlignmentSubscription = Static<
  typeof BillingWorkflowCollectionAlignmentSubscriptionSchema
>

export const RecurringPeriodIntervalEnumSchema = Type.Union(
  [Type.Literal('DAY'), Type.Literal('WEEK'), Type.Literal('MONTH'), Type.Literal('YEAR')],
  {
    ref: 'RecurringPeriodIntervalEnum',
    description: 'The unit of time for the interval.\nOne of: `day`, `week`, `month`, or `year`.',
  },
)

export type RecurringPeriodIntervalEnum = Static<typeof RecurringPeriodIntervalEnumSchema>

export const RecurringPeriodIntervalSchema = Type.Union(
  [
    Type.String({
      pattern:
        '^P(?:\\d+(?:\\.\\d+)?Y)?(?:\\d+(?:\\.\\d+)?M)?(?:\\d+(?:\\.\\d+)?W)?(?:\\d+(?:\\.\\d+)?D)?(?:T(?:\\d+(?:\\.\\d+)?H)?(?:\\d+(?:\\.\\d+)?M)?(?:\\d+(?:\\.\\d+)?S)?)?$',
    }),
    RecurringPeriodIntervalEnumSchema,
  ],
  { ref: 'RecurringPeriodInterval', description: 'Period duration for the recurrence' },
)

export type RecurringPeriodInterval = Static<typeof RecurringPeriodIntervalSchema>

export const RecurringPeriodV2Schema = Type.Object(
  {
    interval: RecurringPeriodIntervalSchema,
    anchor: Type.String({
      format: 'date-time',
      description: 'A date-time anchor to base the recurring period on.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
  },
  { ref: 'RecurringPeriodV2', description: 'Recurring period with an interval and an anchor.' },
)

export type RecurringPeriodV2 = Static<typeof RecurringPeriodV2Schema>

export const BillingWorkflowCollectionAlignmentAnchoredSchema = Type.Object(
  {
    type: Type.Literal('anchored', { description: 'The type of alignment.' }),
    recurringPeriod: RecurringPeriodV2Schema,
  },
  {
    ref: 'BillingWorkflowCollectionAlignmentAnchored',
    description:
      'BillingWorkflowCollectionAlignmentAnchored specifies the alignment for collecting the pending line items\ninto an invoice.',
  },
)

export type BillingWorkflowCollectionAlignmentAnchored = Static<
  typeof BillingWorkflowCollectionAlignmentAnchoredSchema
>

export const BillingWorkflowCollectionAlignmentSchema = Type.Union(
  [
    Type.Intersect([
      BillingWorkflowCollectionAlignmentSubscriptionSchema,
      Type.Object({ type: Type.Literal('subscription') }),
    ]),
    Type.Intersect([
      BillingWorkflowCollectionAlignmentAnchoredSchema,
      Type.Object({ type: Type.Literal('anchored') }),
    ]),
  ],
  {
    ref: 'BillingWorkflowCollectionAlignment',
    description:
      'The alignment for collecting the pending line items into an invoice.\n\nDefaults to subscription, which means that we are to create a new invoice every time the\na subscription period starts (for in advance items) or ends (for in arrears items).',
  },
)

export type BillingWorkflowCollectionAlignment = Static<
  typeof BillingWorkflowCollectionAlignmentSchema
>

export const BillingWorkflowCollectionSettingsSchema = Type.Object(
  {
    alignment: Type.Optional(
      Type.Intersect([BillingWorkflowCollectionAlignmentSchema], {
        default: { type: 'subscription' },
        description: 'The alignment for collecting the pending line items into an invoice.',
      }),
    ),
    interval: Type.Optional(
      Type.String({
        description:
          'This grace period can be used to delay the collection of the pending line items specified in\nalignment.\n\nThis is useful, in case of multiple subscriptions having slightly different billing periods.',
        examples: ['P1D'],
        default: 'PT1H',
      }),
    ),
  },
  {
    ref: 'BillingWorkflowCollectionSettings',
    description:
      'Workflow collection specifies how to collect the pending line items for an invoice',
  },
)

export type BillingWorkflowCollectionSettings = Static<
  typeof BillingWorkflowCollectionSettingsSchema
>

export const BillingWorkflowInvoicingSubscriptionEndProrationModeSchema = Type.Union(
  [Type.Literal('bill_full_period'), Type.Literal('bill_actual_period')],
  {
    ref: 'BillingWorkflowInvoicingSubscriptionEndProrationMode',
    description: 'Billing workflow subscription end proration mode.',
  },
)

export type BillingWorkflowInvoicingSubscriptionEndProrationMode = Static<
  typeof BillingWorkflowInvoicingSubscriptionEndProrationModeSchema
>

export const BillingWorkflowInvoicingSettingsSchema = Type.Object(
  {
    autoAdvance: Type.Optional(
      Type.Boolean({
        description: 'Whether to automatically issue the invoice after the draftPeriod has passed.',
        default: true,
      }),
    ),
    draftPeriod: Type.Optional(
      Type.String({
        description: 'The period for the invoice to be kept in draft status for manual reviews.',
        examples: ['P1D'],
        default: 'P0D',
      }),
    ),
    dueAfter: Type.Optional(
      Type.String({
        description:
          "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
        examples: ['P30D'],
        default: 'P30D',
      }),
    ),
    progressiveBilling: Type.Optional(
      Type.Boolean({
        description: 'Should progressive billing be allowed for this workflow?',
        default: true,
      }),
    ),
    subscriptionEndProrationMode: Type.Optional(
      Type.Intersect([BillingWorkflowInvoicingSubscriptionEndProrationModeSchema], {
        default: 'bill_actual_period',
        description: 'Controls how subscription-ending shortened service periods are billed.',
      }),
    ),
    defaultTaxConfig: Type.Optional(TaxConfigSchema),
  },
  {
    ref: 'BillingWorkflowInvoicingSettings',
    description:
      'BillingWorkflowInvoicingSettings represents the invoice settings for a billing workflow',
  },
)

export type BillingWorkflowInvoicingSettings = Static<typeof BillingWorkflowInvoicingSettingsSchema>

export const CollectionMethodSchema = Type.Union(
  [Type.Literal('charge_automatically'), Type.Literal('send_invoice')],
  {
    ref: 'CollectionMethod',
    description:
      'CollectionMethod specifies how the invoice should be collected (automatic vs manual)',
  },
)

export type CollectionMethod = Static<typeof CollectionMethodSchema>

export const BillingWorkflowPaymentSettingsSchema = Type.Object(
  {
    collectionMethod: Type.Optional(
      Type.Intersect([CollectionMethodSchema], {
        default: 'charge_automatically',
        description: 'The payment method for the invoice.',
      }),
    ),
  },
  {
    ref: 'BillingWorkflowPaymentSettings',
    description:
      'BillingWorkflowPaymentSettings represents the payment settings for a billing workflow',
  },
)

export type BillingWorkflowPaymentSettings = Static<typeof BillingWorkflowPaymentSettingsSchema>

export const BillingWorkflowTaxSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Enable automatic tax calculation when tax is supported by the app.\nFor example, with Stripe Invoicing when enabled, tax is calculated via Stripe Tax.',
        default: true,
      }),
    ),
    enforced: Type.Optional(
      Type.Boolean({
        description:
          'Enforce tax calculation when tax is supported by the app.\nWhen enabled, OpenMeter will not allow to create an invoice without tax calculation.\nEnforcement is different per apps, for example, Stripe app requires customer\nto have a tax location when starting a paid subscription.',
        default: false,
      }),
    ),
  },
  {
    ref: 'BillingWorkflowTaxSettings',
    description: 'BillingWorkflowTaxSettings represents the tax settings for a billing workflow',
  },
)

export type BillingWorkflowTaxSettings = Static<typeof BillingWorkflowTaxSettingsSchema>

export const BillingWorkflowSchema = Type.Object(
  {
    collection: Type.Optional(BillingWorkflowCollectionSettingsSchema),
    invoicing: Type.Optional(BillingWorkflowInvoicingSettingsSchema),
    payment: Type.Optional(BillingWorkflowPaymentSettingsSchema),
    tax: Type.Optional(BillingWorkflowTaxSettingsSchema),
  },
  {
    ref: 'BillingWorkflow',
    description: 'BillingWorkflow represents the settings for a billing workflow.',
  },
)

export type BillingWorkflow = Static<typeof BillingWorkflowSchema>

export const BillingProfileAppsSchema = Type.Object(
  { tax: AppSchema, invoicing: AppSchema, payment: AppSchema },
  {
    ref: 'BillingProfileApps',
    description: 'BillingProfileApps represents the applications used by a billing profile',
  },
)

export type BillingProfileApps = Static<typeof BillingProfileAppsSchema>

export const BillingProfileAppReferencesSchema = Type.Object(
  { tax: AppReferenceSchema, invoicing: AppReferenceSchema, payment: AppReferenceSchema },
  {
    ref: 'BillingProfileAppReferences',
    description:
      'BillingProfileAppReferences represents the references (id, type) to the apps used by a billing profile',
  },
)

export type BillingProfileAppReferences = Static<typeof BillingProfileAppReferencesSchema>

export const BillingProfileAppsOrReferenceSchema = Type.Union(
  [BillingProfileAppsSchema, BillingProfileAppReferencesSchema],
  {
    ref: 'BillingProfileAppsOrReference',
    description:
      'ProfileAppsOrReference represents the union of ProfileApps and ProfileAppReferences\nfor a billing profile.',
  },
)

export type BillingProfileAppsOrReference = Static<typeof BillingProfileAppsOrReferenceSchema>

export const BillingCustomerProfileSchema = Type.Object(
  {
    supplier: BillingPartySchema,
    workflow: BillingWorkflowSchema,
    apps: BillingProfileAppsOrReferenceSchema,
  },
  {
    ref: 'BillingCustomerProfile',
    description:
      'Customer specific merged profile.\n\nThis profile is calculated from the customer override and the billing profile it references or the default.\n\nThus this does not have any kind of resource fields, only the calculated values.',
  },
)

export type BillingCustomerProfile = Static<typeof BillingCustomerProfileSchema>

export const BillingDiscountMetadataSchema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  {
    ref: 'BillingDiscountMetadata',
    description: 'Billing specific fields for product catalog discounts.',
  },
)

export type BillingDiscountMetadata = Static<typeof BillingDiscountMetadataSchema>

export const BillingDiscountPercentageSchema = Type.Object(
  {
    percentage: PercentageSchema,
    correlationId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  { ref: 'BillingDiscountPercentage', description: 'A percentage discount.' },
)

export type BillingDiscountPercentage = Static<typeof BillingDiscountPercentageSchema>

export const DiscountReasonMaximumSpendSchema = Type.Object(
  { type: Type.Literal('maximum_spend') },
  {
    ref: 'DiscountReasonMaximumSpend',
    description: 'The reason for the discount is a maximum spend.',
  },
)

export type DiscountReasonMaximumSpend = Static<typeof DiscountReasonMaximumSpendSchema>

export const DiscountReasonRatecardPercentageSchema = Type.Object(
  {
    type: Type.Literal('ratecard_percentage'),
    percentage: PercentageSchema,
    correlationId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  {
    ref: 'DiscountReasonRatecardPercentage',
    description: 'The reason for the discount is a ratecard percentage.',
  },
)

export type DiscountReasonRatecardPercentage = Static<typeof DiscountReasonRatecardPercentageSchema>

export const DiscountReasonRatecardUsageSchema = Type.Object(
  {
    type: Type.Literal('ratecard_usage'),
    quantity: NumericSchema,
    correlationId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  {
    ref: 'DiscountReasonRatecardUsage',
    description: 'The reason for the discount is a ratecard usage.',
  },
)

export type DiscountReasonRatecardUsage = Static<typeof DiscountReasonRatecardUsageSchema>

export const BillingDiscountReasonSchema = Type.Union(
  [
    Type.Intersect([
      DiscountReasonMaximumSpendSchema,
      Type.Object({ type: Type.Literal('maximum_spend') }),
    ]),
    Type.Intersect([
      DiscountReasonRatecardPercentageSchema,
      Type.Object({ type: Type.Literal('ratecard_percentage') }),
    ]),
    Type.Intersect([
      DiscountReasonRatecardUsageSchema,
      Type.Object({ type: Type.Literal('ratecard_usage') }),
    ]),
  ],
  { ref: 'BillingDiscountReason', description: 'The reason for the discount.' },
)

export type BillingDiscountReason = Static<typeof BillingDiscountReasonSchema>

export const BillingDiscountUsageSchema = Type.Object(
  {
    quantity: NumericSchema,
    correlationId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  { ref: 'BillingDiscountUsage', description: 'A usage discount.' },
)

export type BillingDiscountUsage = Static<typeof BillingDiscountUsageSchema>

export const BillingDiscountsSchema = Type.Object(
  {
    percentage: Type.Optional(BillingDiscountPercentageSchema),
    usage: Type.Optional(BillingDiscountUsageSchema),
  },
  { ref: 'BillingDiscounts', description: 'A discount by type.' },
)

export type BillingDiscounts = Static<typeof BillingDiscountsSchema>

export const CustomerUsageAttributionSchema = Type.Object(
  {
    subjectKeys: Type.Array(
      Type.String({
        minLength: 1,
        description: 'SubjectKey is a key that is used to identify a subject.',
      }),
      {
        minItems: 0,
        description:
          'The subjects that are attributed to the customer.\nCan be empty when no subjects are associated with the customer.',
      },
    ),
  },
  {
    ref: 'CustomerUsageAttribution',
    description:
      'Mapping to attribute metered usage to the customer.\nOne customer can have zero or more subjects,\nbut one subject can only belong to one customer.',
  },
)

export type CustomerUsageAttribution = Static<typeof CustomerUsageAttributionSchema>

export const BillingInvoiceCustomerExtendedDetailsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the party (if available)',
        readOnly: true,
      }),
    ),
    key: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'An optional unique key of the party (if available)',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Legal name or representation of the organization.' }),
    ),
    taxId: Type.Optional(BillingPartyTaxIdentitySchema),
    addresses: Type.Optional(
      Type.Array(AddressSchema, {
        maxItems: 1,
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
    ),
    usageAttribution: CustomerUsageAttributionSchema,
  },
  {
    ref: 'BillingInvoiceCustomerExtendedDetails',
    description:
      'BillingInvoiceCustomerExtendedDetails is a collection of fields that are used to extend the billing party details for invoices.\n\nThese fields contain the OpenMeter specific details for the customer, that are not strictly required for the invoice itself.',
  },
)

export type BillingInvoiceCustomerExtendedDetails = Static<
  typeof BillingInvoiceCustomerExtendedDetailsSchema
>

export const BillingPartyReplaceUpdateSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'An optional unique key of the party (if available)',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Legal name or representation of the organization.' }),
    ),
    taxId: Type.Optional(BillingPartyTaxIdentitySchema),
    addresses: Type.Optional(
      Type.Array(AddressSchema, {
        maxItems: 1,
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
    ),
  },
  { ref: 'BillingPartyReplaceUpdate', description: 'Resource update operation model.' },
)

export type BillingPartyReplaceUpdate = Static<typeof BillingPartyReplaceUpdateSchema>

export const BillingProfileSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    supplier: BillingPartySchema,
    workflow: BillingWorkflowSchema,
    apps: BillingProfileAppsOrReferenceSchema,
    default: Type.Boolean({ description: 'Is this the default profile?' }),
  },
  { ref: 'BillingProfile', description: 'BillingProfile represents a billing profile' },
)

export type BillingProfile = Static<typeof BillingProfileSchema>

export const BillingProfileAppsCreateSchema = Type.Object(
  {
    tax: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The tax app used for this workflow',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    invoicing: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The invoicing app used for this workflow',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    payment: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The payment app used for this workflow',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  },
  {
    ref: 'BillingProfileAppsCreate',
    description:
      "BillingProfileAppsCreate represents the input for creating a billing profile's apps",
  },
)

export type BillingProfileAppsCreate = Static<typeof BillingProfileAppsCreateSchema>

export const BillingWorkflowCreateSchema = Type.Object(
  {
    collection: Type.Optional(BillingWorkflowCollectionSettingsSchema),
    invoicing: Type.Optional(BillingWorkflowInvoicingSettingsSchema),
    payment: Type.Optional(BillingWorkflowPaymentSettingsSchema),
    tax: Type.Optional(BillingWorkflowTaxSettingsSchema),
  },
  { ref: 'BillingWorkflowCreate', description: 'Resource create operation model.' },
)

export type BillingWorkflowCreate = Static<typeof BillingWorkflowCreateSchema>

export const BillingProfileCreateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    supplier: BillingPartySchema,
    default: Type.Boolean({ description: 'Is this the default profile?' }),
    workflow: BillingWorkflowCreateSchema,
    apps: BillingProfileAppsCreateSchema,
  },
  {
    ref: 'BillingProfileCreate',
    description: 'BillingProfileCreate represents the input for creating a billing profile',
  },
)

export type BillingProfileCreate = Static<typeof BillingProfileCreateSchema>

export const BillingProfileCustomerOverrideSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    billingProfileId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The billing profile this override is associated with.\n\nIf empty the default profile is looked up dynamically.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The customer id this override is associated with.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  },
  { ref: 'BillingProfileCustomerOverride', description: 'Customer override values.' },
)

export type BillingProfileCustomerOverride = Static<typeof BillingProfileCustomerOverrideSchema>

export const BillingProfileCustomerOverrideCreateSchema = Type.Object(
  {
    billingProfileId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  {
    ref: 'BillingProfileCustomerOverrideCreate',
    description: 'Payload for creating a new or updating an existing customer override.',
  },
)

export type BillingProfileCustomerOverrideCreate = Static<
  typeof BillingProfileCustomerOverrideCreateSchema
>

export const BillingProfileCustomerOverrideExpandSchema = Type.Union(
  [Type.Literal('apps'), Type.Literal('customer')],
  {
    ref: 'BillingProfileCustomerOverrideExpand',
    description: 'CustomerOverrideExpand specifies the parts of the profile to expand.',
  },
)

export type BillingProfileCustomerOverrideExpand = Static<
  typeof BillingProfileCustomerOverrideExpandSchema
>

export const BillingProfileCustomerOverrideOrderBySchema = Type.Union(
  [
    Type.Literal('customerId'),
    Type.Literal('customerName'),
    Type.Literal('customerKey'),
    Type.Literal('customerPrimaryEmail'),
    Type.Literal('customerCreatedAt'),
  ],
  { ref: 'BillingProfileCustomerOverrideOrderBy', description: 'Order by options for customers.' },
)

export type BillingProfileCustomerOverrideOrderBy = Static<
  typeof BillingProfileCustomerOverrideOrderBySchema
>

export const SubscriptionStatusSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('inactive'),
    Type.Literal('canceled'),
    Type.Literal('scheduled'),
  ],
  { ref: 'SubscriptionStatus', description: 'Subscription status.' },
)

export type SubscriptionStatus = Static<typeof SubscriptionStatusSchema>

export const PlanReferenceSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The plan ID.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The plan key.',
    }),
    version: Type.Integer({ description: 'The plan version.' }),
  },
  { ref: 'PlanReference', description: 'References an exact plan.' },
)

export type PlanReference = Static<typeof PlanReferenceSchema>

export const SubscriptionCostBasisModeSchema = Type.Union(
  [Type.Literal('dynamic'), Type.Literal('pinned')],
  {
    ref: 'SubscriptionCostBasisMode',
    description: 'Controls how custom-currency cost bases are selected for the subscription.',
  },
)

export type SubscriptionCostBasisMode = Static<typeof SubscriptionCostBasisModeSchema>

export const SubscriptionCostBasisPinSchema = Type.Object(
  {
    customCurrencyId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The managed custom currency ID.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    invoiceCurrency: CurrencyCodeSchema,
    costBasisId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The pinned cost basis resource ID.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
  },
  {
    ref: 'SubscriptionCostBasisPin',
    description: 'A cost basis pinned to a custom-currency pair for the subscription.',
  },
)

export type SubscriptionCostBasisPin = Static<typeof SubscriptionCostBasisPinSchema>

export const ProRatingModeSchema = Type.Literal('prorate_prices', {
  ref: 'ProRatingMode',
  description: 'Pro-rating mode options for handling billing period changes.',
})

export type ProRatingMode = Static<typeof ProRatingModeSchema>

export const ProRatingConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether pro-rating is enabled for this plan.', default: true }),
    ),
    mode: Type.Optional(
      Type.Intersect([ProRatingModeSchema], {
        default: 'prorate_prices',
        description: 'How to handle pro-rating for billing period changes.',
      }),
    ),
  },
  { ref: 'ProRatingConfig', description: 'Configuration for pro-rating behavior.' },
)

export type ProRatingConfig = Static<typeof ProRatingConfigSchema>

export const BillingSettlementModeSchema = Type.Union(
  [Type.Literal('credit_then_invoice'), Type.Literal('credit_only')],
  {
    ref: 'BillingSettlementMode',
    description:
      'The settlement mode of a plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced. This is the default and most common settlement mode.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.',
  },
)

export type BillingSettlementMode = Static<typeof BillingSettlementModeSchema>

export const SubscriptionSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    alignment: Type.Optional(AlignmentSchema),
    status: SubscriptionStatusSchema,
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The customer ID of the subscription.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    plan: Type.Optional(PlanReferenceSchema),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema], {
        default: 'USD',
        description: 'The fiat currency in which the subscription is invoiced.',
      }),
    ),
    costBasisMode: Type.Optional(
      Type.Intersect([SubscriptionCostBasisModeSchema], {
        default: 'dynamic',
        description:
          'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
        readOnly: true,
      }),
    ),
    costBasisPins: Type.Array(SubscriptionCostBasisPinSchema, {
      description: 'Cost bases pinned to custom-currency pairs for this subscription.',
      readOnly: true,
    }),
    billingCadence: Type.String({
      description:
        'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      examples: ['P1M'],
      readOnly: true,
    }),
    proRatingConfig: Type.Optional(
      Type.Intersect([ProRatingConfigSchema], {
        default: { enabled: true, mode: 'prorate_prices' },
        description: 'The pro-rating configuration for the subscriptions.',
        readOnly: true,
      }),
    ),
    billingAnchor: Type.String({
      format: 'date-time',
      description: 'The normalizedbilling anchor of the subscription.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    billingStartsAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    settlementMode: Type.Optional(
      Type.Intersect([BillingSettlementModeSchema], {
        default: 'credit_then_invoice',
        description:
          'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Subscription', description: 'Subscription is an exact subscription instance.' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const CustomerSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    key: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      }),
    ),
    usageAttribution: Type.Optional(CustomerUsageAttributionSchema),
    primaryEmail: Type.Optional(
      Type.String({ description: 'The primary email address of the customer.' }),
    ),
    currency: Type.Optional(CurrencyCodeSchema),
    billingAddress: Type.Optional(AddressSchema),
    currentSubscriptionId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'The ID of the Subscription if the customer has one.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(SubscriptionSchema, {
        description:
          'The subscriptions of the customer.\nOnly with the `subscriptions` expand option.',
        readOnly: true,
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
  },
  {
    ref: 'Customer',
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
  },
)

export type Customer = Static<typeof CustomerSchema>

export const BillingProfileCustomerOverrideWithDetailsSchema = Type.Object(
  {
    customerOverride: Type.Optional(BillingProfileCustomerOverrideSchema),
    baseBillingProfileId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description:
        'The billing profile the customerProfile is associated with at the time of query.\n\ncustomerOverride contains the explicit mapping set in the customer override object. If that is\nempty, then the baseBillingProfileId is the default profile.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    customerProfile: Type.Optional(BillingCustomerProfileSchema),
    customer: Type.Optional(CustomerSchema),
  },
  {
    ref: 'BillingProfileCustomerOverrideWithDetails',
    description: 'Customer specific workflow overrides.',
  },
)

export type BillingProfileCustomerOverrideWithDetails = Static<
  typeof BillingProfileCustomerOverrideWithDetailsSchema
>

export const BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(BillingProfileCustomerOverrideWithDetailsSchema, {
      description: 'The items in the current page.',
    }),
  },
  {
    ref: 'BillingProfileCustomerOverrideWithDetailsPaginatedResponse',
    description: 'Paginated response',
  },
)

export type BillingProfileCustomerOverrideWithDetailsPaginatedResponse = Static<
  typeof BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema
>

export const BillingProfileCustomerWorkflowOverrideSchema = Type.Object(
  {
    collection: Type.Optional(BillingWorkflowCollectionSettingsSchema),
    invoicing: Type.Optional(BillingWorkflowInvoicingSettingsSchema),
    payment: Type.Optional(BillingWorkflowPaymentSettingsSchema),
    tax: Type.Optional(BillingWorkflowTaxSettingsSchema),
    taxApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
    invoicingApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
    paymentApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema,
  },
  {
    ref: 'BillingProfileCustomerWorkflowOverride',
    description: 'Customer specific workflow overrides.',
  },
)

export type BillingProfileCustomerWorkflowOverride = Static<
  typeof BillingProfileCustomerWorkflowOverrideSchema
>

export const BillingProfileExpandSchema = Type.Literal('apps', {
  ref: 'BillingProfileExpand',
  description: 'BillingProfileExpand details what profile fields to expand',
})

export type BillingProfileExpand = Static<typeof BillingProfileExpandSchema>

export const BillingProfileOrderBySchema = Type.Union(
  [
    Type.Literal('createdAt'),
    Type.Literal('updatedAt'),
    Type.Literal('default'),
    Type.Literal('name'),
  ],
  {
    ref: 'BillingProfileOrderBy',
    description: 'BillingProfileOrderBy specifies the ordering options for profiles',
  },
)

export type BillingProfileOrderBy = Static<typeof BillingProfileOrderBySchema>

export const BillingProfilePaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(BillingProfileSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'BillingProfilePaginatedResponse', description: 'Paginated response' },
)

export type BillingProfilePaginatedResponse = Static<typeof BillingProfilePaginatedResponseSchema>

export const BillingProfileReplaceUpdateWithWorkflowSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    supplier: BillingPartySchema,
    default: Type.Boolean({ description: 'Is this the default profile?' }),
    workflow: BillingWorkflowSchema,
  },
  {
    ref: 'BillingProfileReplaceUpdateWithWorkflow',
    description:
      'BillingProfileReplaceUpdate represents the input for updating a billing profile\n\nThe apps field cannot be updated directly, if an app change is desired a new\nprofile should be created.',
  },
)

export type BillingProfileReplaceUpdateWithWorkflow = Static<
  typeof BillingProfileReplaceUpdateWithWorkflowSchema
>

export const BillingWorkflowAppReferenceTypeSchema = Type.Union(
  [Type.Literal('app_id'), Type.Literal('app_type')],
  {
    ref: 'BillingWorkflowAppReferenceType',
    description: 'App reference type specifies the type of reference inside an app reference',
  },
)

export type BillingWorkflowAppReferenceType = Static<typeof BillingWorkflowAppReferenceTypeSchema>

export const BillingWorkflowLineResolutionSchema = Type.Union(
  [Type.Literal('day'), Type.Literal('period')],
  {
    ref: 'BillingWorkflowLineResolution',
    description:
      'BillingWorkflowLineResolution specifies how the line items should be resolved in the invoice',
  },
)

export type BillingWorkflowLineResolution = Static<typeof BillingWorkflowLineResolutionSchema>

export const CheckoutSessionCustomTextAfterSubmitParamsSchema = Type.Object(
  {
    afterSubmit: Type.Optional(
      Type.Object(
        { message: Type.Optional(Type.String({ maxLength: 1200 })) },
        {
          description:
            'Custom text that should be displayed after the payment confirmation button.',
        },
      ),
    ),
    shippingAddress: Type.Optional(
      Type.Object(
        { message: Type.Optional(Type.String({ maxLength: 1200 })) },
        {
          description:
            'Custom text that should be displayed alongside shipping address collection.',
        },
      ),
    ),
    submit: Type.Optional(
      Type.Object(
        { message: Type.Optional(Type.String({ maxLength: 1200 })) },
        {
          description:
            'Custom text that should be displayed alongside the payment confirmation button.',
        },
      ),
    ),
    termsOfServiceAcceptance: Type.Optional(
      Type.Object(
        { message: Type.Optional(Type.String({ maxLength: 1200 })) },
        {
          description:
            'Custom text that should be displayed in place of the default terms of service agreement text.',
        },
      ),
    ),
  },
  {
    ref: 'CheckoutSessionCustomTextAfterSubmitParams',
    description: 'Stripe CheckoutSession.custom_text',
  },
)

export type CheckoutSessionCustomTextAfterSubmitParams = Static<
  typeof CheckoutSessionCustomTextAfterSubmitParamsSchema
>

export const CheckoutSessionUIModeSchema = Type.Union(
  [Type.Literal('embedded'), Type.Literal('hosted')],
  { ref: 'CheckoutSessionUIMode', description: 'Stripe CheckoutSession.ui_mode' },
)

export type CheckoutSessionUIMode = Static<typeof CheckoutSessionUIModeSchema>

export const ClientAppStartResponseSchema = Type.Object(
  {
    url: Type.String({ description: 'The URL to start the OAuth2 authorization code grant flow.' }),
  },
  {
    ref: 'ClientAppStartResponse',
    description: 'Response from the client app (OpenMeter backend) to start the OAuth2 flow.',
  },
)

export type ClientAppStartResponse = Static<typeof ClientAppStartResponseSchema>

export const ConflictProblemResponseSchema = UnexpectedProblemResponseSchema

export type ConflictProblemResponse = Static<typeof ConflictProblemResponseSchema>

export const CreateCheckoutSessionTaxIdCollectionRequiredSchema = Type.Union(
  [Type.Literal('if_supported'), Type.Literal('never')],
  {
    ref: 'CreateCheckoutSessionTaxIdCollectionRequired',
    description: 'Create Stripe checkout session tax ID collection required.',
  },
)

export type CreateCheckoutSessionTaxIdCollectionRequired = Static<
  typeof CreateCheckoutSessionTaxIdCollectionRequiredSchema
>

export const CreateCheckoutSessionTaxIdCollectionSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'Enable tax ID collection during checkout. Defaults to false.',
    }),
    required: Type.Optional(CreateCheckoutSessionTaxIdCollectionRequiredSchema),
  },
  {
    ref: 'CreateCheckoutSessionTaxIdCollection',
    description: 'Create Stripe checkout session tax ID collection.',
  },
)

export type CreateCheckoutSessionTaxIdCollection = Static<
  typeof CreateCheckoutSessionTaxIdCollectionSchema
>

export const CreateStripeCheckoutSessionBillingAddressCollectionSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('required')],
  {
    ref: 'CreateStripeCheckoutSessionBillingAddressCollection',
    description: 'Specify whether Checkout should collect the customer’s billing address.',
  },
)

export type CreateStripeCheckoutSessionBillingAddressCollection = Static<
  typeof CreateStripeCheckoutSessionBillingAddressCollectionSchema
>

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema =
  Type.Union([Type.Literal('auto'), Type.Literal('hidden')], {
    ref: 'CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPosition',
    description: 'Create Stripe checkout session consent collection agreement position.',
  })

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPosition =
  Static<
    typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema
  >

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema =
  Type.Object(
    {
      position: Type.Optional(
        CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema,
      ),
    },
    {
      ref: 'CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreement',
      description: 'Create Stripe checkout session payment method reuse agreement.',
    },
  )

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreement = Static<
  typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema
>

export const CreateStripeCheckoutSessionConsentCollectionPromotionsSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('none')],
  {
    ref: 'CreateStripeCheckoutSessionConsentCollectionPromotions',
    description: 'Create Stripe checkout session consent collection promotions.',
  },
)

export type CreateStripeCheckoutSessionConsentCollectionPromotions = Static<
  typeof CreateStripeCheckoutSessionConsentCollectionPromotionsSchema
>

export const CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('required')],
  {
    ref: 'CreateStripeCheckoutSessionConsentCollectionTermsOfService',
    description: 'Create Stripe checkout session consent collection terms of service.',
  },
)

export type CreateStripeCheckoutSessionConsentCollectionTermsOfService = Static<
  typeof CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema
>

export const CreateStripeCheckoutSessionConsentCollectionSchema = Type.Object(
  {
    paymentMethodReuseAgreement: Type.Optional(
      CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema,
    ),
    promotions: Type.Optional(CreateStripeCheckoutSessionConsentCollectionPromotionsSchema),
    termsOfService: Type.Optional(CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema),
  },
  {
    ref: 'CreateStripeCheckoutSessionConsentCollection',
    description:
      'Configure fields for the Checkout Session to gather active consent from customers.',
  },
)

export type CreateStripeCheckoutSessionConsentCollection = Static<
  typeof CreateStripeCheckoutSessionConsentCollectionSchema
>

export const CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('never')],
  {
    ref: 'CreateStripeCheckoutSessionCustomerUpdateBehavior',
    description: 'Create Stripe checkout session customer update behavior.',
  },
)

export type CreateStripeCheckoutSessionCustomerUpdateBehavior = Static<
  typeof CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema
>

export const CreateStripeCheckoutSessionCustomerUpdateSchema = Type.Object(
  {
    address: Type.Optional(CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema),
    name: Type.Optional(CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema),
    shipping: Type.Optional(CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema),
  },
  {
    ref: 'CreateStripeCheckoutSessionCustomerUpdate',
    description: 'Controls what fields on Customer can be updated by the Checkout Session.',
  },
)

export type CreateStripeCheckoutSessionCustomerUpdate = Static<
  typeof CreateStripeCheckoutSessionCustomerUpdateSchema
>

export const CreateStripeCheckoutSessionRedirectOnCompletionSchema = Type.Union(
  [Type.Literal('always'), Type.Literal('if_required'), Type.Literal('never')],
  {
    ref: 'CreateStripeCheckoutSessionRedirectOnCompletion',
    description: 'Create Stripe checkout session redirect on completion.',
  },
)

export type CreateStripeCheckoutSessionRedirectOnCompletion = Static<
  typeof CreateStripeCheckoutSessionRedirectOnCompletionSchema
>

export const CustomerIdSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  },
  { ref: 'CustomerId', description: 'Create Stripe checkout session with customer ID.' },
)

export type CustomerId = Static<typeof CustomerIdSchema>

export const CustomerKeySchema = Type.Object(
  { key: Type.String() },
  { ref: 'CustomerKey', description: 'Create Stripe checkout session with customer key.' },
)

export type CustomerKey = Static<typeof CustomerKeySchema>

export const CustomerCreateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    key: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      }),
    ),
    usageAttribution: Type.Optional(CustomerUsageAttributionSchema),
    primaryEmail: Type.Optional(
      Type.String({ description: 'The primary email address of the customer.' }),
    ),
    currency: Type.Optional(CurrencyCodeSchema),
    billingAddress: Type.Optional(AddressSchema),
  },
  { ref: 'CustomerCreate', description: 'Resource create operation model.' },
)

export type CustomerCreate = Static<typeof CustomerCreateSchema>

export const CreateStripeCheckoutSessionRequestOptionsSchema = Type.Object(
  {
    billingAddressCollection: Type.Optional(
      CreateStripeCheckoutSessionBillingAddressCollectionSchema,
    ),
    cancelURL: Type.Optional(
      Type.String({
        description:
          'If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website.\nThis parameter is not allowed if ui_mode is embedded.',
      }),
    ),
    clientReferenceID: Type.Optional(
      Type.String({
        description:
          'A unique string to reference the Checkout Session. This can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
      }),
    ),
    customerUpdate: Type.Optional(CreateStripeCheckoutSessionCustomerUpdateSchema),
    consentCollection: Type.Optional(CreateStripeCheckoutSessionConsentCollectionSchema),
    currency: Type.Optional(CurrencyCodeSchema),
    customText: Type.Optional(CheckoutSessionCustomTextAfterSubmitParamsSchema),
    expiresAt: Type.Optional(
      Type.Integer({
        description:
          'The Epoch time in seconds at which the Checkout Session will expire.\nIt can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.',
      }),
    ),
    locale: Type.Optional(Type.String()),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Set of key-value pairs that you can attach to an object.\nThis can be useful for storing additional information about the object in a structured format.\nIndividual keys can be unset by posting an empty value to them.\nAll keys can be unset by posting an empty value to metadata.',
      }),
    ),
    returnURL: Type.Optional(
      Type.String({
        description:
          'The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method’s app or site.\nThis parameter is required if ui_mode is embedded and redirect-based payment methods are enabled on the session.',
      }),
    ),
    successURL: Type.Optional(
      Type.String({
        description:
          'The URL to which Stripe should send customers when payment or setup is complete.\nThis parameter is not allowed if ui_mode is embedded.\nIf you’d like to use information from the successful Checkout Session on your page, read the guide on customizing your success page:\nhttps://docs.stripe.com/payments/checkout/custom-success-page',
      }),
    ),
    uiMode: Type.Optional(CheckoutSessionUIModeSchema),
    paymentMethodTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the types of payment methods (e.g., card) this Checkout Session can accept.',
      }),
    ),
    redirectOnCompletion: Type.Optional(CreateStripeCheckoutSessionRedirectOnCompletionSchema),
    taxIdCollection: Type.Optional(CreateCheckoutSessionTaxIdCollectionSchema),
  },
  {
    ref: 'CreateStripeCheckoutSessionRequestOptions',
    description:
      'Create Stripe checkout session options\nSee https://docs.stripe.com/api/checkout/sessions/create',
  },
)

export type CreateStripeCheckoutSessionRequestOptions = Static<
  typeof CreateStripeCheckoutSessionRequestOptionsSchema
>

export const CreateStripeCheckoutSessionRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'If not provided, the default Stripe app is used if any.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    customer: Type.Union([CustomerIdSchema, CustomerKeySchema, CustomerCreateSchema], {
      description:
        'Provide a customer ID or key to use an existing OpenMeter customer.\nor provide a customer object to create a new customer.',
    }),
    stripeCustomerId: Type.Optional(
      Type.String({
        description:
          "Stripe customer ID.\nIf not provided OpenMeter creates a new Stripe customer or\nuses the OpenMeter customer's default Stripe customer ID.",
      }),
    ),
    options: CreateStripeCheckoutSessionRequestOptionsSchema,
  },
  {
    ref: 'CreateStripeCheckoutSessionRequest',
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
  },
)

export type CreateStripeCheckoutSessionRequest = Static<
  typeof CreateStripeCheckoutSessionRequestSchema
>

export const StripeCheckoutSessionModeSchema = Type.Literal('setup', {
  ref: 'StripeCheckoutSessionMode',
  description: 'Stripe CheckoutSession.mode',
})

export type StripeCheckoutSessionMode = Static<typeof StripeCheckoutSessionModeSchema>

export const CreateStripeCheckoutSessionResultSchema = Type.Object(
  {
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The OpenMeter customer ID.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    stripeCustomerId: Type.String({ description: 'The Stripe customer ID.' }),
    sessionId: Type.String({ description: 'The checkout session ID.' }),
    setupIntentId: Type.String({ description: 'The checkout session setup intent ID.' }),
    clientSecret: Type.Optional(
      Type.String({
        description:
          'The client secret of the checkout session.\nThis can be used to initialize Stripe.js for your client-side implementation.',
      }),
    ),
    clientReferenceId: Type.Optional(
      Type.String({
        description:
          'A unique string to reference the Checkout Session.\nThis can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
      }),
    ),
    customerEmail: Type.Optional(
      Type.String({ description: "Customer's email address provided to Stripe." }),
    ),
    currency: Type.Optional(CurrencyCodeSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp at which the checkout session was created.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp at which the checkout session will expire.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of key-value pairs attached to the checkout session.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'The status of the checkout session.' })),
    url: Type.Optional(Type.String({ description: 'URL to show the checkout session.' })),
    mode: StripeCheckoutSessionModeSchema,
    cancelURL: Type.Optional(Type.String({ description: 'Cancel URL.' })),
    successURL: Type.Optional(Type.String({ description: 'Success URL.' })),
    returnURL: Type.Optional(Type.String({ description: 'Return URL.' })),
  },
  {
    ref: 'CreateStripeCheckoutSessionResult',
    description: 'Create Stripe Checkout Session response.',
  },
)

export type CreateStripeCheckoutSessionResult = Static<
  typeof CreateStripeCheckoutSessionResultSchema
>

export const CreateStripeCustomerPortalSessionParamsSchema = Type.Object(
  {
    configurationId: Type.Optional(
      Type.String({
        description:
          'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
      }),
    ),
    returnUrl: Type.Optional(
      Type.String({
        description:
          'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
      }),
    ),
  },
  {
    ref: 'CreateStripeCustomerPortalSessionParams',
    description: 'Stripe customer portal request params.',
  },
)

export type CreateStripeCustomerPortalSessionParams = Static<
  typeof CreateStripeCustomerPortalSessionParamsSchema
>

export const InvoiceNumberSchema = Type.String({
  ref: 'InvoiceNumber',
  minLength: 1,
  maxLength: 256,
  description:
    'InvoiceNumber is a unique identifier for the invoice, generated by the\ninvoicing app.\n\nThe uniqueness depends on a lot of factors:\n- app setting (unique per app or unique per customer)\n- multiple app scenarios (multiple apps generating invoices with the same prefix)',
  examples: ['INV-2024-01-01-01'],
})

export type InvoiceNumber = Static<typeof InvoiceNumberSchema>

export const InvoiceDocumentRefTypeSchema = Type.Literal('credit_note_original_invoice', {
  ref: 'InvoiceDocumentRefType',
  description: 'InvoiceDocumentRefType defines the type of document that is being referenced.',
})

export type InvoiceDocumentRefType = Static<typeof InvoiceDocumentRefTypeSchema>

export const InvoiceGenericDocumentRefSchema = Type.Object(
  {
    type: InvoiceDocumentRefTypeSchema,
    reason: Type.Optional(
      Type.String({
        description:
          'Human readable description on why this reference is here or needs to be used.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Additional details about the document.', readOnly: true }),
    ),
  },
  {
    ref: 'InvoiceGenericDocumentRef',
    description:
      'Omitted fields:\nperiod: Tax period in which the referred document had an effect required by some tax regimes and formats.\nstamps: Seals of approval from other organisations that may need to be listed.\next: \tExtensions for additional codes that may be required.',
  },
)

export type InvoiceGenericDocumentRef = Static<typeof InvoiceGenericDocumentRefSchema>

export const CreditNoteOriginalInvoiceRefSchema = InvoiceGenericDocumentRefSchema

export type CreditNoteOriginalInvoiceRef = Static<typeof CreditNoteOriginalInvoiceRefSchema>

export const CurrencySchema = Type.Object(
  {
    code: CurrencyCodeSchema,
    name: Type.String({ description: 'The currency name.' }),
    symbol: Type.String({ description: 'The currency symbol.' }),
    subunits: Type.Integer({ description: 'Subunit of the currency.' }),
  },
  { ref: 'Currency', description: 'Currency describes a currency supported by OpenMeter.' },
)

export type Currency = Static<typeof CurrencySchema>

export const CurrencyCodeOrCustomSchema = Type.String({
  ref: 'CurrencyCodeOrCustom',
  minLength: 3,
  maxLength: 24,
  description: 'Fiat or managed custom currency code.',
})

export type CurrencyCodeOrCustom = Static<typeof CurrencyCodeOrCustomSchema>

export const CustomInvoicingCustomerAppDataSchema = Type.Object(
  {
    app: Type.Optional(CustomInvoicingAppSchema),
    id: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    type: Type.Literal('custom_invoicing', { description: 'The app name.' }),
    metadata: Type.Optional(MetadataSchema),
  },
  { ref: 'CustomInvoicingCustomerAppData', description: 'Custom Invoicing Customer App Data.' },
)

export type CustomInvoicingCustomerAppData = Static<typeof CustomInvoicingCustomerAppDataSchema>

export const CustomInvoicingLineExternalIdMappingSchema = Type.Object(
  {
    lineId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The line ID.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    externalId: Type.String({
      description: "The external ID (e.g. custom invoicing system's ID).",
    }),
  },
  {
    ref: 'CustomInvoicingLineExternalIdMapping',
    description: 'Mapping between lines and external IDs.',
  },
)

export type CustomInvoicingLineExternalIdMapping = Static<
  typeof CustomInvoicingLineExternalIdMappingSchema
>

export const CustomInvoicingLineDiscountExternalIdMappingSchema = Type.Object(
  {
    lineDiscountId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The line discount ID.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    externalId: Type.String({
      description: "The external ID (e.g. custom invoicing system's ID).",
    }),
  },
  {
    ref: 'CustomInvoicingLineDiscountExternalIdMapping',
    description: 'Mapping between line discounts and external IDs.',
  },
)

export type CustomInvoicingLineDiscountExternalIdMapping = Static<
  typeof CustomInvoicingLineDiscountExternalIdMappingSchema
>

export const CustomInvoicingSyncResultSchema = Type.Object(
  {
    invoiceNumber: Type.Optional(InvoiceNumberSchema),
    externalId: Type.Optional(
      Type.String({
        description: "If set the invoice's invoicing external ID will be set to this value.",
      }),
    ),
    lineExternalIds: Type.Optional(
      Type.Array(CustomInvoicingLineExternalIdMappingSchema, {
        description:
          "If set the invoice's line external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
      }),
    ),
    lineDiscountExternalIds: Type.Optional(
      Type.Array(CustomInvoicingLineDiscountExternalIdMappingSchema, {
        description:
          "If set the invoice's line discount external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
      }),
    ),
  },
  {
    ref: 'CustomInvoicingSyncResult',
    description:
      "Information to synchronize the invoice.\n\nCan be used to store external app's IDs on the invoice or lines.",
  },
)

export type CustomInvoicingSyncResult = Static<typeof CustomInvoicingSyncResultSchema>

export const CustomInvoicingDraftSynchronizedRequestSchema = Type.Object(
  { invoicing: Type.Optional(CustomInvoicingSyncResultSchema) },
  {
    ref: 'CustomInvoicingDraftSynchronizedRequest',
    description: 'Information to finalize the draft details of an invoice.',
  },
)

export type CustomInvoicingDraftSynchronizedRequest = Static<
  typeof CustomInvoicingDraftSynchronizedRequestSchema
>

export const CustomInvoicingFinalizedInvoicingRequestSchema = Type.Object(
  {
    invoiceNumber: Type.Optional(InvoiceNumberSchema),
    sentToCustomerAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "If set the invoice's sent to customer at will be set to this value.",
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
  },
  {
    ref: 'CustomInvoicingFinalizedInvoicingRequest',
    description: 'Information to finalize the invoicing details of an invoice.',
  },
)

export type CustomInvoicingFinalizedInvoicingRequest = Static<
  typeof CustomInvoicingFinalizedInvoicingRequestSchema
>

export const CustomInvoicingFinalizedPaymentRequestSchema = Type.Object(
  {
    externalId: Type.Optional(
      Type.String({
        description: "If set the invoice's payment external ID will be set to this value.",
      }),
    ),
  },
  {
    ref: 'CustomInvoicingFinalizedPaymentRequest',
    description: 'Information to finalize the payment details of an invoice.',
  },
)

export type CustomInvoicingFinalizedPaymentRequest = Static<
  typeof CustomInvoicingFinalizedPaymentRequestSchema
>

export const CustomInvoicingFinalizedRequestSchema = Type.Object(
  {
    invoicing: Type.Optional(CustomInvoicingFinalizedInvoicingRequestSchema),
    payment: Type.Optional(CustomInvoicingFinalizedPaymentRequestSchema),
  },
  {
    ref: 'CustomInvoicingFinalizedRequest',
    description:
      'Information to finalize the invoice.\n\nIf invoicing.invoiceNumber is not set, then a new invoice number will be generated (INV- prefix).',
  },
)

export type CustomInvoicingFinalizedRequest = Static<typeof CustomInvoicingFinalizedRequestSchema>

export const CustomInvoicingPaymentTriggerSchema = Type.Union(
  [
    Type.Literal('paid'),
    Type.Literal('payment_failed'),
    Type.Literal('payment_uncollectible'),
    Type.Literal('payment_overdue'),
    Type.Literal('action_required'),
    Type.Literal('void'),
  ],
  {
    ref: 'CustomInvoicingPaymentTrigger',
    description: 'Payment trigger to execute on a finalized invoice.',
  },
)

export type CustomInvoicingPaymentTrigger = Static<typeof CustomInvoicingPaymentTriggerSchema>

export const CustomInvoicingUpdatePaymentStatusRequestSchema = Type.Object(
  { trigger: CustomInvoicingPaymentTriggerSchema },
  {
    ref: 'CustomInvoicingUpdatePaymentStatusRequest',
    description:
      "Update payment status request.\n\nCan be used to manipulate invoice's payment status (when custominvoicing app is being used).",
  },
)

export type CustomInvoicingUpdatePaymentStatusRequest = Static<
  typeof CustomInvoicingUpdatePaymentStatusRequestSchema
>

export const PlanPhaseSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A semi-unique identifier for the resource.',
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    duration: Type.Union([
      Type.String({ description: 'The duration of the phase.', examples: ['P1Y'] }),
      Type.Null(),
    ]),
    rateCards: Type.Array(RateCardSchema, { description: 'The rate cards of the plan.' }),
  },
  {
    ref: 'PlanPhase',
    description:
      "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.",
  },
)

export type PlanPhase = Static<typeof PlanPhaseSchema>

export const CustomPlanInputSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    alignment: Type.Optional(AlignmentSchema),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema], {
        default: 'USD',
        description: 'The currency code of the plan.',
      }),
    ),
    billingCadence: Type.String({
      description:
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      examples: ['P1M'],
    }),
    proRatingConfig: Type.Optional(
      Type.Intersect([ProRatingConfigSchema], {
        default: { enabled: true, mode: 'prorate_prices' },
        description: 'Default pro-rating configuration for subscriptions using this plan.',
      }),
    ),
    settlementMode: Type.Optional(
      Type.Intersect([BillingSettlementModeSchema], {
        default: 'credit_then_invoice',
        description:
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      }),
    ),
    phases: Type.Array(PlanPhaseSchema, {
      minItems: 1,
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
  },
  { description: 'The template for omitting properties.' },
)

export type CustomPlanInput = Static<typeof CustomPlanInputSchema>

export const SubscriptionTimingEnumSchema = Type.Union(
  [Type.Literal('immediate'), Type.Literal('next_billing_cycle')],
  {
    ref: 'SubscriptionTimingEnum',
    description:
      'Subscription edit timing.\nWhen immediate, the requested changes take effect immediately.\nWhen nextBillingCycle, the requested changes take effect at the next billing cycle.',
  },
)

export type SubscriptionTimingEnum = Static<typeof SubscriptionTimingEnumSchema>

export const SubscriptionTimingSchema = Type.Union(
  [
    SubscriptionTimingEnumSchema,
    Type.String({
      format: 'date-time',
      description:
        '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
  ],
  {
    ref: 'SubscriptionTiming',
    description:
      'Subscription edit timing defined when the changes should take effect.\nIf the provided configuration is not supported by the subscription, an error will be returned.',
  },
)

export type SubscriptionTiming = Static<typeof SubscriptionTimingSchema>

export const CustomSubscriptionChangeSchema = Type.Object(
  {
    timing: SubscriptionTimingSchema,
    billingAnchor: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    costBasisMode: Type.Optional(
      Type.Intersect([SubscriptionCostBasisModeSchema], {
        default: 'dynamic',
        description:
          'Controls how custom-currency cost bases are selected for the new subscription.',
      }),
    ),
    customPlan: CustomPlanInputSchema,
  },
  { ref: 'CustomSubscriptionChange', description: 'Change a custom subscription.' },
)

export type CustomSubscriptionChange = Static<typeof CustomSubscriptionChangeSchema>

export const CustomSubscriptionCreateSchema = Type.Object(
  {
    costBasisMode: Type.Optional(
      Type.Intersect([SubscriptionCostBasisModeSchema], {
        default: 'dynamic',
        description:
          'Controls how custom-currency cost bases are selected for the new subscription.',
      }),
    ),
    customPlan: CustomPlanInputSchema,
    timing: Type.Optional(
      Type.Intersect([SubscriptionTimingSchema], {
        default: 'immediate',
        description:
          'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
      }),
    ),
    customerId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    customerKey: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'The key of the customer. Provide either the key or ID.',
      }),
    ),
    billingAnchor: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    billingStartsAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
  },
  { ref: 'CustomSubscriptionCreate', description: 'Create a custom subscription.' },
)

export type CustomSubscriptionCreate = Static<typeof CustomSubscriptionCreateSchema>

export const EntitlementValueSchema = Type.Object(
  {
    hasAccess: Type.Boolean({
      description:
        'Whether the subject has access to the feature. Shared accross all entitlement types.',
      examples: [true],
      readOnly: true,
    }),
    balance: Type.Optional(
      Type.Number({
        description:
          "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
        examples: [100],
        readOnly: true,
      }),
    ),
    usage: Type.Optional(
      Type.Number({
        description:
          'Only available for metered entitlements. Returns the total feature usage in the current period.',
        examples: [50],
        readOnly: true,
      }),
    ),
    overage: Type.Optional(
      Type.Number({
        description:
          "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
        examples: [0],
        readOnly: true,
      }),
    ),
    totalAvailableGrantAmount: Type.Optional(
      Type.Number({
        description:
          'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
        examples: [100],
        readOnly: true,
      }),
    ),
    config: Type.Optional(
      Type.String({
        description:
          'Only available for static entitlements. The JSON parsable config of the entitlement.',
        examples: ['{ key: "value" }'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'EntitlementValue',
    description:
      'Entitlements are the core of OpenMeter access management. They define access to features for subjects. Entitlements can be metered, boolean, or static.',
  },
)

export type EntitlementValue = Static<typeof EntitlementValueSchema>

export const CustomerAccessSchema = Type.Object(
  {
    entitlements: Type.Record(Type.String(), EntitlementValueSchema, {
      description:
        'Map of entitlements the customer has access to.\nThe key is the feature key, the value is the entitlement value + the entitlement ID.',
      readOnly: true,
    }),
  },
  {
    ref: 'CustomerAccess',
    description: 'CustomerAccess describes what features the customer has access to.',
  },
)

export type CustomerAccess = Static<typeof CustomerAccessSchema>

export const StripeCustomerAppDataSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    type: Type.Literal('stripe', { description: 'The app name.' }),
    stripeCustomerId: Type.String({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: Type.Optional(
      Type.String({ description: 'The Stripe default payment method ID.' }),
    ),
    app: Type.Optional(StripeAppSchema),
  },
  {
    ref: 'StripeCustomerAppData',
    description: 'Stripe Customer App Data.',
    examples: [{ type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' }],
  },
)

export type StripeCustomerAppData = Static<typeof StripeCustomerAppDataSchema>

export const SandboxCustomerAppDataSchema = Type.Object(
  {
    app: Type.Optional(SandboxAppSchema),
    id: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    type: Type.Literal('sandbox', { description: 'The app name.' }),
  },
  { ref: 'SandboxCustomerAppData', description: 'Sandbox Customer App Data.' },
)

export type SandboxCustomerAppData = Static<typeof SandboxCustomerAppDataSchema>

export const CustomerAppDataSchema = Type.Union(
  [
    Type.Intersect([StripeCustomerAppDataSchema, Type.Object({ type: Type.Literal('stripe') })]),
    Type.Intersect([SandboxCustomerAppDataSchema, Type.Object({ type: Type.Literal('sandbox') })]),
    Type.Intersect([
      CustomInvoicingCustomerAppDataSchema,
      Type.Object({ type: Type.Literal('custom_invoicing') }),
    ]),
  ],
  {
    ref: 'CustomerAppData',
    description:
      'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  },
)

export type CustomerAppData = Static<typeof CustomerAppDataSchema>

export const StripeCustomerAppDataCreateOrUpdateItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    type: Type.Literal('stripe', { description: 'The app name.' }),
    stripeCustomerId: Type.String({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: Type.Optional(
      Type.String({ description: 'The Stripe default payment method ID.' }),
    ),
  },
  {
    ref: 'StripeCustomerAppDataCreateOrUpdateItem',
    description: 'Stripe Customer App Data.',
    examples: [{ type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' }],
  },
)

export type StripeCustomerAppDataCreateOrUpdateItem = Static<
  typeof StripeCustomerAppDataCreateOrUpdateItemSchema
>

export const CustomerAppDataCreateOrUpdateItemSchema = Type.Union(
  [
    Type.Intersect([
      StripeCustomerAppDataCreateOrUpdateItemSchema,
      Type.Object({ type: Type.Literal('stripe') }),
    ]),
    Type.Intersect([SandboxCustomerAppDataSchema, Type.Object({ type: Type.Literal('sandbox') })]),
    Type.Intersect([
      CustomInvoicingCustomerAppDataSchema,
      Type.Object({ type: Type.Literal('custom_invoicing') }),
    ]),
  ],
  {
    ref: 'CustomerAppDataCreateOrUpdateItem',
    description:
      'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  },
)

export type CustomerAppDataCreateOrUpdateItem = Static<
  typeof CustomerAppDataCreateOrUpdateItemSchema
>

export const CustomerAppDataPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(CustomerAppDataSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'CustomerAppDataPaginatedResponse', description: 'Paginated response' },
)

export type CustomerAppDataPaginatedResponse = Static<typeof CustomerAppDataPaginatedResponseSchema>

export const CustomerExpandSchema = Type.Literal('subscriptions', {
  ref: 'CustomerExpand',
  description: 'CustomerExpand specifies the parts of the customer to expand in the list output.',
})

export type CustomerExpand = Static<typeof CustomerExpandSchema>

export const CustomerOrderBySchema = Type.Union(
  [Type.Literal('id'), Type.Literal('name'), Type.Literal('createdAt')],
  { ref: 'CustomerOrderBy', description: 'Order by options for customers.' },
)

export type CustomerOrderBy = Static<typeof CustomerOrderBySchema>

export const CustomerPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(CustomerSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'CustomerPaginatedResponse', description: 'Paginated response' },
)

export type CustomerPaginatedResponse = Static<typeof CustomerPaginatedResponseSchema>

export const CustomerReplaceUpdateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    key: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      }),
    ),
    usageAttribution: Type.Optional(CustomerUsageAttributionSchema),
    primaryEmail: Type.Optional(
      Type.String({ description: 'The primary email address of the customer.' }),
    ),
    currency: Type.Optional(CurrencyCodeSchema),
    billingAddress: Type.Optional(AddressSchema),
  },
  { ref: 'CustomerReplaceUpdate', description: 'Resource update operation model.' },
)

export type CustomerReplaceUpdate = Static<typeof CustomerReplaceUpdateSchema>

export const CustomerSubscriptionOrderBySchema = Type.Union(
  [Type.Literal('activeFrom'), Type.Literal('activeTo')],
  {
    ref: 'CustomerSubscriptionOrderBy',
    description: 'Order by options for customer subscriptions.',
  },
)

export type CustomerSubscriptionOrderBy = Static<typeof CustomerSubscriptionOrderBySchema>

export const DiscountReasonTypeSchema = Type.Union(
  [
    Type.Literal('maximum_spend'),
    Type.Literal('ratecard_percentage'),
    Type.Literal('ratecard_usage'),
  ],
  { ref: 'DiscountReasonType', description: 'The type of the discount reason.' },
)

export type DiscountReasonType = Static<typeof DiscountReasonTypeSchema>

export const DynamicPriceSchema = Type.Object(
  {
    type: Type.Literal('dynamic', { description: 'The type of the price.' }),
    multiplier: Type.Optional(
      Type.Intersect([NumericSchema], {
        default: '1',
        description:
          'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
      }),
    ),
  },
  {
    ref: 'DynamicPrice',
    description:
      "Dynamic price.\n\nThe underlying meter's value is considered the base price in the\ncustomer's currency.\n\nThe rate specifies the markup over the price.",
  },
)

export type DynamicPrice = Static<typeof DynamicPriceSchema>

export const EditOpSchema = Type.Union(
  [
    Type.Literal('add_item'),
    Type.Literal('remove_item'),
    Type.Literal('unschedule_edit'),
    Type.Literal('add_phase'),
    Type.Literal('remove_phase'),
    Type.Literal('stretch_phase'),
  ],
  { ref: 'EditOp', description: 'Enum listing the different operation types.' },
)

export type EditOp = Static<typeof EditOpSchema>

export const EditSubscriptionAddItemSchema = Type.Object(
  { op: Type.Literal('add_item'), phaseKey: Type.String(), rateCard: RateCardSchema },
  { ref: 'EditSubscriptionAddItem', description: 'Add a new item to a phase.' },
)

export type EditSubscriptionAddItem = Static<typeof EditSubscriptionAddItemSchema>

export const SubscriptionPhaseCreateSchema = Type.Object(
  {
    startAfter: Type.Union([
      Type.String({
        description:
          'Interval after the subscription starts to transition to the phase.\nWhen null, the phase starts immediately after the subscription starts.',
        examples: ['P1Y'],
      }),
      Type.Null(),
    ]),
    duration: Type.Optional(
      Type.String({
        description:
          'The intended duration of the new phase.\nDuration is required when the phase will not be the last phase.',
        examples: ['P1M'],
      }),
    ),
    discounts: Type.Optional(DiscountsSchema),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A locally unique identifier for the phase.',
    }),
    name: Type.String({ description: 'The name of the phase.' }),
    description: Type.Optional(Type.String({ description: 'The description of the phase.' })),
  },
  { ref: 'SubscriptionPhaseCreate', description: 'Subscription phase create input.' },
)

export type SubscriptionPhaseCreate = Static<typeof SubscriptionPhaseCreateSchema>

export const EditSubscriptionAddPhaseSchema = Type.Object(
  { op: Type.Literal('add_phase'), phase: SubscriptionPhaseCreateSchema },
  { ref: 'EditSubscriptionAddPhase', description: 'Add a new phase' },
)

export type EditSubscriptionAddPhase = Static<typeof EditSubscriptionAddPhaseSchema>

export const EditSubscriptionRemoveItemSchema = Type.Object(
  { op: Type.Literal('remove_item'), phaseKey: Type.String(), itemKey: Type.String() },
  { ref: 'EditSubscriptionRemoveItem', description: 'Remove an item from a phase.' },
)

export type EditSubscriptionRemoveItem = Static<typeof EditSubscriptionRemoveItemSchema>

export const RemovePhaseShiftingSchema = Type.Union([Type.Literal('next'), Type.Literal('prev')], {
  ref: 'RemovePhaseShifting',
  description: 'The direction of the phase shift when a phase is removed.',
})

export type RemovePhaseShifting = Static<typeof RemovePhaseShiftingSchema>

export const EditSubscriptionRemovePhaseSchema = Type.Object(
  { op: Type.Literal('remove_phase'), phaseKey: Type.String(), shift: RemovePhaseShiftingSchema },
  { ref: 'EditSubscriptionRemovePhase', description: 'Remove a phase' },
)

export type EditSubscriptionRemovePhase = Static<typeof EditSubscriptionRemovePhaseSchema>

export const EditSubscriptionStretchPhaseSchema = Type.Object(
  { op: Type.Literal('stretch_phase'), phaseKey: Type.String(), extendBy: Type.String() },
  { ref: 'EditSubscriptionStretchPhase', description: 'Stretch a phase' },
)

export type EditSubscriptionStretchPhase = Static<typeof EditSubscriptionStretchPhaseSchema>

export const EditSubscriptionUnscheduleEditSchema = Type.Object(
  { op: Type.Literal('unschedule_edit') },
  {
    ref: 'EditSubscriptionUnscheduleEdit',
    description: 'Unschedules any edits from the current phase.',
  },
)

export type EditSubscriptionUnscheduleEdit = Static<typeof EditSubscriptionUnscheduleEditSchema>

export const RecurringPeriodSchema = Type.Object(
  {
    interval: RecurringPeriodIntervalSchema,
    anchor: Type.String({
      format: 'date-time',
      description: 'A date-time anchor to base the recurring period on.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    intervalISO: Type.String({
      description: 'The unit of time for the interval in ISO8601 format.',
    }),
  },
  {
    ref: 'RecurringPeriod',
    description: 'Recurring period with an interval and an anchor.',
    examples: [{ interval: 'DAY', intervalISO: 'P1D', anchor: '2023-01-01T01:01:01.001Z' }],
    deprecated: true,
  },
)

export type RecurringPeriod = Static<typeof RecurringPeriodSchema>

export const EntitlementMeteredSchema = Type.Object(
  {
    type: Type.Literal('metered'),
    isSoftLimit: Type.Optional(
      Type.Boolean({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    isUnlimited: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
        deprecated: true,
        default: false,
      }),
    ),
    issueAfterReset: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      }),
    ),
    issueAfterResetPriority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description: 'Defines the grant priority for the default grant.',
        default: 1,
      }),
    ),
    preserveOverageAtReset: Type.Optional(
      Type.Boolean({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    subjectKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description:
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
      examples: ['customer-1'],
    }),
    featureKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The feature the subject is entitled to use.',
      examples: ['example-feature-key'],
    }),
    featureId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The feature the subject is entitled to use.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    lastReset: Type.String({
      format: 'date-time',
      description: 'The time the last reset happened.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    currentUsagePeriod: PeriodSchema,
    measureUsageFrom: Type.String({
      format: 'date-time',
      description:
        'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    usagePeriod: RecurringPeriodSchema,
  },
  {
    ref: 'EntitlementMetered',
    description:
      'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
    deprecated: true,
  },
)

export type EntitlementMetered = Static<typeof EntitlementMeteredSchema>

export const EntitlementStaticSchema = Type.Object(
  {
    type: Type.Literal('static'),
    config: Type.String({
      description:
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
      examples: ['{ "integrations": ["github"] }'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    subjectKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description:
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
      examples: ['customer-1'],
    }),
    featureKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The feature the subject is entitled to use.',
      examples: ['example-feature-key'],
    }),
    featureId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The feature the subject is entitled to use.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    currentUsagePeriod: Type.Optional(PeriodSchema),
    usagePeriod: Type.Optional(RecurringPeriodSchema),
  },
  { ref: 'EntitlementStatic', description: 'A static entitlement.', deprecated: true },
)

export type EntitlementStatic = Static<typeof EntitlementStaticSchema>

export const EntitlementBooleanSchema = Type.Object(
  {
    type: Type.Literal('boolean'),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    subjectKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description:
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
      examples: ['customer-1'],
    }),
    featureKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The feature the subject is entitled to use.',
      examples: ['example-feature-key'],
    }),
    featureId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The feature the subject is entitled to use.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    currentUsagePeriod: Type.Optional(PeriodSchema),
    usagePeriod: Type.Optional(RecurringPeriodSchema),
  },
  {
    ref: 'EntitlementBoolean',
    description: 'Entitlement template of a boolean entitlement.',
    deprecated: true,
  },
)

export type EntitlementBoolean = Static<typeof EntitlementBooleanSchema>

export const EntitlementSchema = Type.Union(
  [
    Type.Intersect([EntitlementMeteredSchema, Type.Object({ type: Type.Literal('metered') })]),
    Type.Intersect([EntitlementStaticSchema, Type.Object({ type: Type.Literal('static') })]),
    Type.Intersect([EntitlementBooleanSchema, Type.Object({ type: Type.Literal('boolean') })]),
  ],
  {
    ref: 'Entitlement',
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
    deprecated: true,
  },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const EntitlementTypeSchema = Type.Union(
  [Type.Literal('metered'), Type.Literal('boolean'), Type.Literal('static')],
  { ref: 'EntitlementType', description: 'Type of the entitlement.', deprecated: true },
)

export type EntitlementType = Static<typeof EntitlementTypeSchema>

export const EntitlementBaseTemplateSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    type: EntitlementTypeSchema,
    subjectKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description:
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
      examples: ['customer-1'],
    }),
    featureKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The feature the subject is entitled to use.',
      examples: ['example-feature-key'],
    }),
    featureId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The feature the subject is entitled to use.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    currentUsagePeriod: Type.Optional(PeriodSchema),
    usagePeriod: Type.Optional(RecurringPeriodSchema),
  },
  { ref: 'EntitlementBaseTemplate', description: 'Shared fields of the entitlement templates.' },
)

export type EntitlementBaseTemplate = Static<typeof EntitlementBaseTemplateSchema>

export const RecurringPeriodCreateInputSchema = Type.Object(
  {
    interval: RecurringPeriodIntervalSchema,
    anchor: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A date-time anchor to base the recurring period on.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
  },
  {
    ref: 'RecurringPeriodCreateInput',
    description: 'Recurring period with an interval and an anchor.',
    examples: [{ interval: 'DAY', anchor: '2023-01-01T01:01:01.001Z' }],
  },
)

export type RecurringPeriodCreateInput = Static<typeof RecurringPeriodCreateInputSchema>

export const EntitlementBooleanCreateInputsSchema = Type.Object(
  {
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      }),
    ),
    featureId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    usagePeriod: Type.Optional(RecurringPeriodCreateInputSchema),
    type: Type.Literal('boolean'),
  },
  {
    ref: 'EntitlementBooleanCreateInputs',
    description: 'Create inputs for boolean entitlement',
    deprecated: true,
  },
)

export type EntitlementBooleanCreateInputs = Static<typeof EntitlementBooleanCreateInputsSchema>

export const EntitlementBooleanV2Schema = Type.Object(
  {
    type: Type.Literal('boolean'),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    featureKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The feature the subject is entitled to use.',
      examples: ['example-feature-key'],
    }),
    featureId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The feature the subject is entitled to use.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    currentUsagePeriod: Type.Optional(PeriodSchema),
    usagePeriod: Type.Optional(RecurringPeriodSchema),
    customerKey: Type.Optional(
      Type.String({
        description: 'The identifier key unique to the customer',
        examples: ['customer-1'],
      }),
    ),
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The identifier unique to the customer',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  },
  { ref: 'EntitlementBooleanV2', description: 'Entitlement template of a boolean entitlement.' },
)

export type EntitlementBooleanV2 = Static<typeof EntitlementBooleanV2Schema>

export const MeasureUsageFromPresetSchema = Type.Union(
  [Type.Literal('CURRENT_PERIOD_START'), Type.Literal('NOW')],
  { ref: 'MeasureUsageFromPreset', description: 'Start of measurement options' },
)

export type MeasureUsageFromPreset = Static<typeof MeasureUsageFromPresetSchema>

export const MeasureUsageFromTimeSchema = Type.String({
  ref: 'MeasureUsageFromTime',
  format: 'date-time',
  description: '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
  examples: ['2023-01-01T01:01:01.001Z'],
})

export type MeasureUsageFromTime = Static<typeof MeasureUsageFromTimeSchema>

export const MeasureUsageFromSchema = Type.Union(
  [MeasureUsageFromPresetSchema, MeasureUsageFromTimeSchema],
  { ref: 'MeasureUsageFrom', description: 'Measure usage from' },
)

export type MeasureUsageFrom = Static<typeof MeasureUsageFromSchema>

export const EntitlementMeteredCreateInputsSchema = Type.Object(
  {
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      }),
    ),
    featureId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    type: Type.Literal('metered'),
    isSoftLimit: Type.Optional(
      Type.Boolean({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    isUnlimited: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
        deprecated: true,
        default: false,
      }),
    ),
    usagePeriod: RecurringPeriodCreateInputSchema,
    measureUsageFrom: Type.Optional(MeasureUsageFromSchema),
    issueAfterReset: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      }),
    ),
    issueAfterResetPriority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description: 'Defines the grant priority for the default grant.',
        default: 1,
      }),
    ),
    preserveOverageAtReset: Type.Optional(
      Type.Boolean({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
  },
  {
    ref: 'EntitlementMeteredCreateInputs',
    description: 'Create inpurs for metered entitlement',
    deprecated: true,
  },
)

export type EntitlementMeteredCreateInputs = Static<typeof EntitlementMeteredCreateInputsSchema>

export const EntitlementStaticCreateInputsSchema = Type.Object(
  {
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      }),
    ),
    featureId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    usagePeriod: Type.Optional(RecurringPeriodCreateInputSchema),
    type: Type.Literal('static'),
    config: Type.String({
      description:
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
      examples: ['{ "integrations": ["github"] }'],
    }),
  },
  {
    ref: 'EntitlementStaticCreateInputs',
    description: 'Create inputs for static entitlement',
    deprecated: true,
  },
)

export type EntitlementStaticCreateInputs = Static<typeof EntitlementStaticCreateInputsSchema>

export const EntitlementCreateInputsSchema = Type.Union(
  [
    Type.Intersect([
      EntitlementMeteredCreateInputsSchema,
      Type.Object({ type: Type.Literal('metered') }),
    ]),
    Type.Intersect([
      EntitlementStaticCreateInputsSchema,
      Type.Object({ type: Type.Literal('static') }),
    ]),
    Type.Intersect([
      EntitlementBooleanCreateInputsSchema,
      Type.Object({ type: Type.Literal('boolean') }),
    ]),
  ],
  { ref: 'EntitlementCreateInputs', description: 'Create inputs for entitlement' },
)

export type EntitlementCreateInputs = Static<typeof EntitlementCreateInputsSchema>

export const EntitlementCreateSharedFieldsSchema = Type.Object(
  {
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      }),
    ),
    featureId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    usagePeriod: Type.Optional(RecurringPeriodCreateInputSchema),
  },
  { ref: 'EntitlementCreateSharedFields', description: 'Shared fields for entitlement creation' },
)

export type EntitlementCreateSharedFields = Static<typeof EntitlementCreateSharedFieldsSchema>

export const EntitlementCustomerFieldsSchema = Type.Object(
  {
    customerKey: Type.Optional(
      Type.String({
        description: 'The identifier key unique to the customer',
        examples: ['customer-1'],
      }),
    ),
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The identifier unique to the customer',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  },
  { ref: 'EntitlementCustomerFields', description: 'Customer fields for entitlements' },
)

export type EntitlementCustomerFields = Static<typeof EntitlementCustomerFieldsSchema>

export const ExpirationDurationSchema = Type.Union(
  [
    Type.Literal('HOUR'),
    Type.Literal('DAY'),
    Type.Literal('WEEK'),
    Type.Literal('MONTH'),
    Type.Literal('YEAR'),
  ],
  { ref: 'ExpirationDuration', description: 'The expiration duration enum' },
)

export type ExpirationDuration = Static<typeof ExpirationDurationSchema>

export const ExpirationPeriodSchema = Type.Object(
  {
    duration: ExpirationDurationSchema,
    count: Type.Integer({
      minimum: 1,
      maximum: 1000,
      description: 'The number of time units in the expiration period.',
      examples: [12],
    }),
  },
  { ref: 'ExpirationPeriod', description: 'The grant expiration definition' },
)

export type ExpirationPeriod = Static<typeof ExpirationPeriodSchema>

export const EntitlementGrantSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    amount: Type.Number({
      minimum: 0,
      description: 'The amount to grant. Should be a positive number.',
      examples: [100],
    }),
    priority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        examples: [1],
      }),
    ),
    effectiveAt: Type.String({
      format: 'date-time',
      description:
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    expiration: ExpirationPeriodSchema,
    maxRolloverAmount: Type.Optional(
      Type.Number({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
        default: 0,
      }),
    ),
    minRolloverAmount: Type.Optional(
      Type.Number({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
        default: 0,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    entitlementId: Type.String({
      description: 'The unique entitlement ULID that the grant is associated with.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    nextRecurrence: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The next time the grant will recurr.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the grant expires.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    voidedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the grant was voided.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    recurrence: Type.Optional(RecurringPeriodSchema),
    annotations: Type.Optional(AnnotationsSchema),
  },
  { ref: 'EntitlementGrant', description: 'The grant.', deprecated: true },
)

export type EntitlementGrant = Static<typeof EntitlementGrantSchema>

export const EntitlementGrantCreateInputSchema = Type.Object(
  {
    amount: Type.Number({
      minimum: 0,
      description: 'The amount to grant. Should be a positive number.',
      examples: [100],
    }),
    priority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        examples: [1],
      }),
    ),
    effectiveAt: Type.String({
      format: 'date-time',
      description:
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    expiration: ExpirationPeriodSchema,
    maxRolloverAmount: Type.Optional(
      Type.Number({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
        default: 0,
      }),
    ),
    minRolloverAmount: Type.Optional(
      Type.Number({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
        default: 0,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    recurrence: Type.Optional(RecurringPeriodCreateInputSchema),
  },
  {
    ref: 'EntitlementGrantCreateInput',
    description: 'The grant creation input.',
    deprecated: true,
  },
)

export type EntitlementGrantCreateInput = Static<typeof EntitlementGrantCreateInputSchema>

export const EntitlementGrantCreateInputV2Schema = Type.Object(
  {
    amount: Type.Number({
      minimum: 0,
      description: 'The amount to grant. Should be a positive number.',
      examples: [100],
    }),
    priority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        examples: [1],
      }),
    ),
    effectiveAt: Type.String({
      format: 'date-time',
      description:
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    minRolloverAmount: Type.Optional(
      Type.Number({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
        default: 0,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    recurrence: Type.Optional(RecurringPeriodCreateInputSchema),
    maxRolloverAmount: Type.Optional(
      Type.Number({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      }),
    ),
    expiration: Type.Optional(ExpirationPeriodSchema),
    annotations: Type.Optional(AnnotationsSchema),
  },
  { ref: 'EntitlementGrantCreateInputV2', description: 'The grant creation input.' },
)

export type EntitlementGrantCreateInputV2 = Static<typeof EntitlementGrantCreateInputV2Schema>

export const EntitlementGrantV2Schema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    amount: Type.Number({
      minimum: 0,
      description: 'The amount to grant. Should be a positive number.',
      examples: [100],
    }),
    priority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
        examples: [1],
      }),
    ),
    effectiveAt: Type.String({
      format: 'date-time',
      description:
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    minRolloverAmount: Type.Optional(
      Type.Number({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
        default: 0,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    maxRolloverAmount: Type.Optional(
      Type.Number({
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        examples: [100],
      }),
    ),
    expiration: Type.Optional(ExpirationPeriodSchema),
    annotations: Type.Optional(AnnotationsSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    entitlementId: Type.String({
      description: 'The unique entitlement ULID that the grant is associated with.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    nextRecurrence: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The next time the grant will recurr.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the grant expires.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    voidedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the grant was voided.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    recurrence: Type.Optional(RecurringPeriodSchema),
  },
  { ref: 'EntitlementGrantV2', description: 'The grant.' },
)

export type EntitlementGrantV2 = Static<typeof EntitlementGrantV2Schema>

export const EntitlementMeteredCalculatedFieldsSchema = Type.Object(
  {
    lastReset: Type.String({
      format: 'date-time',
      description: 'The time the last reset happened.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    currentUsagePeriod: PeriodSchema,
    measureUsageFrom: Type.String({
      format: 'date-time',
      description:
        'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    usagePeriod: RecurringPeriodSchema,
  },
  {
    ref: 'EntitlementMeteredCalculatedFields',
    description: 'Calculated fields for metered entitlements.',
  },
)

export type EntitlementMeteredCalculatedFields = Static<
  typeof EntitlementMeteredCalculatedFieldsSchema
>

export const IssueAfterResetSchema = Type.Object(
  {
    amount: Type.Number({ minimum: 0, description: 'The initial grant amount' }),
    priority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description: 'The priority of the issue after reset',
        default: 1,
      }),
    ),
  },
  { ref: 'IssueAfterReset', description: 'Issue after reset' },
)

export type IssueAfterReset = Static<typeof IssueAfterResetSchema>

export const EntitlementMeteredV2Schema = Type.Object(
  {
    type: Type.Literal('metered'),
    isSoftLimit: Type.Optional(
      Type.Boolean({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    preserveOverageAtReset: Type.Optional(
      Type.Boolean({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
    issueAfterReset: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        deprecated: true,
      }),
    ),
    issueAfterResetPriority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description: 'Defines the grant priority for the default grant.',
        deprecated: true,
        default: 1,
      }),
    ),
    issue: Type.Optional(IssueAfterResetSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    featureKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The feature the subject is entitled to use.',
      examples: ['example-feature-key'],
    }),
    featureId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The feature the subject is entitled to use.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    lastReset: Type.String({
      format: 'date-time',
      description: 'The time the last reset happened.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    currentUsagePeriod: PeriodSchema,
    measureUsageFrom: Type.String({
      format: 'date-time',
      description:
        'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    usagePeriod: RecurringPeriodSchema,
    customerKey: Type.Optional(
      Type.String({
        description: 'The identifier key unique to the customer',
        examples: ['customer-1'],
      }),
    ),
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The identifier unique to the customer',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  },
  {
    ref: 'EntitlementMeteredV2',
    description:
      'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
  },
)

export type EntitlementMeteredV2 = Static<typeof EntitlementMeteredV2Schema>

export const EntitlementMeteredV2CreateInputsSchema = Type.Object(
  {
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['example-feature-key'],
      }),
    ),
    featureId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    type: Type.Literal('metered'),
    isSoftLimit: Type.Optional(
      Type.Boolean({
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    usagePeriod: RecurringPeriodCreateInputSchema,
    measureUsageFrom: Type.Optional(MeasureUsageFromSchema),
    preserveOverageAtReset: Type.Optional(
      Type.Boolean({
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
    issueAfterReset: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        deprecated: true,
      }),
    ),
    issueAfterResetPriority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 255,
        description: 'Defines the grant priority for the default grant.',
        deprecated: true,
        default: 1,
      }),
    ),
    issue: Type.Optional(IssueAfterResetSchema),
    grants: Type.Optional(
      Type.Array(EntitlementGrantCreateInputV2Schema, { description: 'Grants' }),
    ),
  },
  { ref: 'EntitlementMeteredV2CreateInputs', description: 'Create inputs for metered entitlement' },
)

export type EntitlementMeteredV2CreateInputs = Static<typeof EntitlementMeteredV2CreateInputsSchema>

export const EntitlementOrderBySchema = Type.Union(
  [Type.Literal('createdAt'), Type.Literal('updatedAt')],
  { ref: 'EntitlementOrderBy', description: 'Order by options for entitlements.' },
)

export type EntitlementOrderBy = Static<typeof EntitlementOrderBySchema>

export const EntitlementPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(EntitlementSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'EntitlementPaginatedResponse', description: 'Paginated response' },
)

export type EntitlementPaginatedResponse = Static<typeof EntitlementPaginatedResponseSchema>

export const EntitlementStaticV2Schema = Type.Object(
  {
    type: Type.Literal('static'),
    config: Type.String({
      description:
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
      examples: ['{ "integrations": ["github"] }'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    featureKey: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The feature the subject is entitled to use.',
      examples: ['example-feature-key'],
    }),
    featureId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The feature the subject is entitled to use.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    currentUsagePeriod: Type.Optional(PeriodSchema),
    usagePeriod: Type.Optional(RecurringPeriodSchema),
    customerKey: Type.Optional(
      Type.String({
        description: 'The identifier key unique to the customer',
        examples: ['customer-1'],
      }),
    ),
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The identifier unique to the customer',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  },
  { ref: 'EntitlementStaticV2', description: 'A static entitlement.' },
)

export type EntitlementStaticV2 = Static<typeof EntitlementStaticV2Schema>

export const EntitlementV2Schema = Type.Union(
  [
    Type.Intersect([EntitlementMeteredV2Schema, Type.Object({ type: Type.Literal('metered') })]),
    Type.Intersect([EntitlementStaticV2Schema, Type.Object({ type: Type.Literal('static') })]),
    Type.Intersect([EntitlementBooleanV2Schema, Type.Object({ type: Type.Literal('boolean') })]),
  ],
  {
    ref: 'EntitlementV2',
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  },
)

export type EntitlementV2 = Static<typeof EntitlementV2Schema>

export const EntitlementV2CreateInputsSchema = Type.Union(
  [
    Type.Intersect([
      EntitlementMeteredV2CreateInputsSchema,
      Type.Object({ type: Type.Literal('metered') }),
    ]),
    Type.Intersect([
      EntitlementStaticCreateInputsSchema,
      Type.Object({ type: Type.Literal('static') }),
    ]),
    Type.Intersect([
      EntitlementBooleanCreateInputsSchema,
      Type.Object({ type: Type.Literal('boolean') }),
    ]),
  ],
  { ref: 'EntitlementV2CreateInputs', description: 'Create inputs for entitlement' },
)

export type EntitlementV2CreateInputs = Static<typeof EntitlementV2CreateInputsSchema>

export const EntitlementV2PaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(EntitlementV2Schema, { description: 'The items in the current page.' }),
  },
  { ref: 'EntitlementV2PaginatedResponse', description: 'Paginated response' },
)

export type EntitlementV2PaginatedResponse = Static<typeof EntitlementV2PaginatedResponseSchema>

export const EntitlementValueV2Schema = Type.Object(
  {
    hasAccess: Type.Boolean({
      description:
        'Whether the subject has access to the feature. Shared accross all entitlement types.',
      examples: [true],
      readOnly: true,
    }),
    balance: Type.Optional(
      Type.Number({
        description:
          "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
        examples: [100],
        readOnly: true,
      }),
    ),
    usage: Type.Optional(
      Type.Number({
        description:
          'Only available for metered entitlements. Returns the total feature usage in the current period.',
        examples: [50],
        readOnly: true,
      }),
    ),
    overage: Type.Optional(
      Type.Number({
        description:
          "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
        examples: [0],
        readOnly: true,
      }),
    ),
    totalAvailableGrantAmount: Type.Optional(
      Type.Number({
        description:
          'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
        examples: [100],
        readOnly: true,
      }),
    ),
    config: Type.Optional(
      Type.String({
        description:
          'Only available for static entitlements. The JSON parsable config of the entitlement.',
        examples: ['{ key: "value" }'],
        readOnly: true,
      }),
    ),
    grantBalances: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          'Only available for metered entitlements. The closing balance of each active grant at query time.\nThe key is the grant ID and the value is the remaining balance.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'EntitlementValueV2',
    description:
      'EntitlementValueV2 returns entitlement access state and value fields for customer-scoped V2 APIs.',
  },
)

export type EntitlementValueV2 = Static<typeof EntitlementValueV2Schema>

export const ErrorExtensionSchema = Type.Object(
  {
    field: Type.String({
      description: 'The path to the field.',
      examples: ['addons/pro/ratecards/token/featureKey'],
      readOnly: true,
    }),
    code: Type.String({
      description: 'The machine readable description of the error.',
      examples: ['invalid_feature_key'],
      readOnly: true,
    }),
    message: Type.String({
      description: 'The human readable description of the error.',
      examples: ['not found feature by key'],
      readOnly: true,
    }),
  },
  {
    ref: 'ErrorExtension',
    additionalProperties: Type.Any(),
    description: 'Generic ErrorExtension as part of HTTPProblem.Extensions.[StatusCode]',
  },
)

export type ErrorExtension = Static<typeof ErrorExtensionSchema>

export const EventSchema = Type.Object(
  {
    id: Type.String({
      minLength: 1,
      description: 'Identifies the event.',
      examples: ['5c10fade-1c9e-4d6c-8275-c52c36731d3c'],
    }),
    source: Type.String({
      minLength: 1,
      description: 'Identifies the context in which an event happened.',
      examples: ['service-name'],
    }),
    specversion: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The version of the CloudEvents specification which the event uses.',
        examples: ['1.0'],
        default: '1.0',
      }),
    ),
    type: Type.String({
      minLength: 1,
      description:
        'Contains a value describing the type of event related to the originating occurrence.',
      examples: ['com.example.someevent'],
    }),
    datacontenttype: Type.Optional(
      Type.Union([
        Type.Literal('application/json', {
          description:
            'Content type of the CloudEvents data value. Only the value "application/json" is allowed over HTTP.',
          examples: ['application/json'],
        }),
        Type.Null(),
      ]),
    ),
    dataschema: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          minLength: 1,
          description: 'Identifies the schema that data adheres to.',
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({
      minLength: 1,
      description:
        'Describes the subject of the event in the context of the event producer (identified by source).',
      examples: ['customer-id'],
    }),
    time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp of when the occurrence happened. Must adhere to RFC 3339.',
          examples: ['2023-01-01T01:01:01.001Z'],
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
          description: 'The event payload.\nOptional, if present it must be a JSON object.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Event',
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
  },
)

export type Event = Static<typeof EventSchema>

export const EventDeliveryAttemptResponseSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Integer({ description: 'Status code of the response if available.', readOnly: true }),
    ),
    body: Type.String({ description: 'The body of the response.', readOnly: true }),
    durationMs: Type.Integer({
      description: 'The duration of the response in milliseconds.',
      readOnly: true,
    }),
    url: Type.Optional(
      Type.String({
        description:
          'URL where the event was sent in case of notification channel with webhook type.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'EventDeliveryAttemptResponse',
    description: 'The response of the event delivery attempt.',
  },
)

export type EventDeliveryAttemptResponse = Static<typeof EventDeliveryAttemptResponseSchema>

export const FilterStringSchema = Type.Cyclic(
  {
    FilterStringSchema: Type.Object(
      {
        $eq: Type.Optional(
          Type.Union([
            Type.String({ description: 'The field must be equal to the provided value.' }),
            Type.Null(),
          ]),
        ),
        $ne: Type.Optional(
          Type.Union([
            Type.String({ description: 'The field must not be equal to the provided value.' }),
            Type.Null(),
          ]),
        ),
        $in: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'The field must be in the provided list of values.',
            }),
            Type.Null(),
          ]),
        ),
        $nin: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'The field must not be in the provided list of values.',
            }),
            Type.Null(),
          ]),
        ),
        $like: Type.Optional(
          Type.Union([
            Type.String({ description: 'The field must match the provided value.' }),
            Type.Null(),
          ]),
        ),
        $nlike: Type.Optional(
          Type.Union([
            Type.String({ description: 'The field must not match the provided value.' }),
            Type.Null(),
          ]),
        ),
        $ilike: Type.Optional(
          Type.Union([
            Type.String({ description: 'The field must match the provided value, ignoring case.' }),
            Type.Null(),
          ]),
        ),
        $nilike: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The field must not match the provided value, ignoring case.',
            }),
            Type.Null(),
          ]),
        ),
        $gt: Type.Optional(
          Type.Union([
            Type.String({ description: 'The field must be greater than the provided value.' }),
            Type.Null(),
          ]),
        ),
        $gte: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The field must be greater than or equal to the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $lt: Type.Optional(
          Type.Union([
            Type.String({ description: 'The field must be less than the provided value.' }),
            Type.Null(),
          ]),
        ),
        $lte: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The field must be less than or equal to the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $and: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('FilterStringSchema'), {
              description: 'Provide a list of filters to be combined with a logical AND.',
            }),
            Type.Null(),
          ]),
        ),
        $or: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('FilterStringSchema'), {
              description: 'Provide a list of filters to be combined with a logical OR.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'A filter for a string field.' },
    ),
  },
  'FilterStringSchema',
  { ref: 'FilterString' },
)

export type FilterString = Static<typeof FilterStringSchema>

export const FeatureManualUnitCostSchema = Type.Object(
  { type: Type.Literal('manual'), amount: NumericSchema },
  { ref: 'FeatureManualUnitCost', description: 'A fixed per-unit cost amount.' },
)

export type FeatureManualUnitCost = Static<typeof FeatureManualUnitCostSchema>

export const FeatureLLMUnitCostPricingSchema = Type.Object(
  {
    inputPerToken: NumericSchema,
    outputPerToken: NumericSchema,
    cacheReadPerToken: Type.Optional(NumericSchema),
    reasoningPerToken: Type.Optional(NumericSchema),
    cacheWritePerToken: Type.Optional(NumericSchema),
  },
  {
    ref: 'FeatureLLMUnitCostPricing',
    description: 'Resolved per-token pricing from the LLM cost database.',
  },
)

export type FeatureLLMUnitCostPricing = Static<typeof FeatureLLMUnitCostPricingSchema>

export const FeatureLLMUnitCostSchema = Type.Object(
  {
    type: Type.Literal('llm'),
    providerProperty: Type.Optional(
      Type.String({
        description:
          'Meter group-by property that holds the LLM provider.\nUse this when the meter has a group-by dimension for provider.\nMutually exclusive with `provider`.',
      }),
    ),
    provider: Type.Optional(
      Type.String({
        description:
          'Static LLM provider value (e.g., "openai", "anthropic").\nUse this when the feature tracks a single provider.\nMutually exclusive with `providerProperty`.',
      }),
    ),
    modelProperty: Type.Optional(
      Type.String({
        description:
          'Meter group-by property that holds the model ID.\nUse this when the meter has a group-by dimension for model.\nMutually exclusive with `model`.',
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Static model ID value (e.g., "gpt-4", "claude-3-5-sonnet").\nUse this when the feature tracks a single model.\nMutually exclusive with `modelProperty`.',
      }),
    ),
    tokenTypeProperty: Type.Optional(
      Type.String({
        description:
          'Meter group-by property that holds the token type.\nUse this when the meter has a group-by dimension for token type.\nMutually exclusive with `tokenType`.',
      }),
    ),
    tokenType: Type.Optional(
      Type.String({
        description:
          'Static token type value.\nUse this when the feature tracks a single token type (e.g., only input tokens).\nExpected values: input, output, cache_read, reasoning, cache_write, request, response.\n`request` is an alias for `input`, `response` is an alias for `output`.\nMutually exclusive with `tokenTypeProperty`.',
      }),
    ),
    pricing: Type.Optional(FeatureLLMUnitCostPricingSchema),
  },
  {
    ref: 'FeatureLLMUnitCost',
    description:
      'LLM cost lookup configuration.\nMaps meter group-by dimensions to LLM cost database fields.',
  },
)

export type FeatureLLMUnitCost = Static<typeof FeatureLLMUnitCostSchema>

export const FeatureUnitCostSchema = Type.Union(
  [
    Type.Intersect([FeatureManualUnitCostSchema, Type.Object({ type: Type.Literal('manual') })]),
    Type.Intersect([FeatureLLMUnitCostSchema, Type.Object({ type: Type.Literal('llm') })]),
  ],
  {
    ref: 'FeatureUnitCost',
    description:
      'Per-unit cost configuration for a feature.\nEither a fixed manual amount or a dynamic LLM cost lookup.',
  },
)

export type FeatureUnitCost = Static<typeof FeatureUnitCostSchema>

export const FeatureSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was archived.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A key is a unique string that is used to identify a resource.',
    }),
    name: Type.String(),
    metadata: Type.Optional(MetadataSchema),
    meterSlug: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'A key is a unique string that is used to identify a resource.',
        examples: ['tokens_total'],
      }),
    ),
    meterGroupByFilters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
        examples: [{ model: 'gpt-4', type: 'input' }],
        deprecated: true,
      }),
    ),
    advancedMeterGroupByFilters: Type.Optional(
      Type.Record(Type.String(), FilterStringSchema, {
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
      }),
    ),
    unitCost: Type.Optional(FeatureUnitCostSchema),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Readonly unique ULID identifier.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
  },
  {
    ref: 'Feature',
    description:
      'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
  },
)

export type Feature = Static<typeof FeatureSchema>

export const FeatureCreateInputsSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A key is a unique string that is used to identify a resource.',
    }),
    name: Type.String(),
    metadata: Type.Optional(MetadataSchema),
    meterSlug: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'A key is a unique string that is used to identify a resource.',
        examples: ['tokens_total'],
      }),
    ),
    meterGroupByFilters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
        examples: [{ model: 'gpt-4', type: 'input' }],
        deprecated: true,
      }),
    ),
    advancedMeterGroupByFilters: Type.Optional(
      Type.Record(Type.String(), FilterStringSchema, {
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
      }),
    ),
    unitCost: Type.Optional(FeatureUnitCostSchema),
  },
  {
    ref: 'FeatureCreateInputs',
    description:
      'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
  },
)

export type FeatureCreateInputs = Static<typeof FeatureCreateInputsSchema>

export const FeatureMetaSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Unique identifier of a feature.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    key: Type.String({
      description:
        "The key is an immutable unique identifier of the feature used throughout the API,\nfor example when interacting with a subject's entitlements.",
      examples: ['gpt4_tokens'],
    }),
  },
  {
    ref: 'FeatureMeta',
    description:
      'Limited representation of a feature resource which includes only its unique identifiers (id, key).',
  },
)

export type FeatureMeta = Static<typeof FeatureMetaSchema>

export const FeatureOrderBySchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('key'),
    Type.Literal('name'),
    Type.Literal('createdAt'),
    Type.Literal('updatedAt'),
  ],
  { ref: 'FeatureOrderBy', description: 'Order by options for features.' },
)

export type FeatureOrderBy = Static<typeof FeatureOrderBySchema>

export const FeaturePaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(FeatureSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'FeaturePaginatedResponse', description: 'Paginated response' },
)

export type FeaturePaginatedResponse = Static<typeof FeaturePaginatedResponseSchema>

export const FeatureUnitCostTypeSchema = Type.Union([Type.Literal('llm'), Type.Literal('manual')], {
  ref: 'FeatureUnitCostType',
  description: 'The type of unit cost.',
})

export type FeatureUnitCostType = Static<typeof FeatureUnitCostTypeSchema>

export const FilterBooleanSchema = Type.Object(
  {
    $eq: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'The field must be equal to the provided value.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FilterBoolean', description: 'A filter for a boolean field.' },
)

export type FilterBoolean = Static<typeof FilterBooleanSchema>

export const FilterFloatSchema = Type.Cyclic(
  {
    FilterFloatSchema: Type.Object(
      {
        $eq: Type.Optional(
          Type.Union([
            Type.Number({ description: 'The field must be equal to the provided value.' }),
            Type.Null(),
          ]),
        ),
        $ne: Type.Optional(
          Type.Union([
            Type.Number({ description: 'The field must not be equal to the provided value.' }),
            Type.Null(),
          ]),
        ),
        $gt: Type.Optional(
          Type.Union([
            Type.Number({ description: 'The field must be greater than the provided value.' }),
            Type.Null(),
          ]),
        ),
        $gte: Type.Optional(
          Type.Union([
            Type.Number({
              description: 'The field must be greater than or equal to the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $lt: Type.Optional(
          Type.Union([
            Type.Number({ description: 'The field must be less than the provided value.' }),
            Type.Null(),
          ]),
        ),
        $lte: Type.Optional(
          Type.Union([
            Type.Number({
              description: 'The field must be less than or equal to the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $and: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('FilterFloatSchema'), {
              description: 'Provide a list of filters to be combined with a logical AND.',
            }),
            Type.Null(),
          ]),
        ),
        $or: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('FilterFloatSchema'), {
              description: 'Provide a list of filters to be combined with a logical OR.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'A filter for a float field.' },
    ),
  },
  'FilterFloatSchema',
  { ref: 'FilterFloat' },
)

export type FilterFloat = Static<typeof FilterFloatSchema>

export const FilterIDExactSchema = Type.Object(
  {
    $in: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
          { description: 'The field must be in the provided list of values.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'FilterIDExact',
    description: 'A filter for a ID (ULID) field allowing only equality or inclusion.',
  },
)

export type FilterIDExact = Static<typeof FilterIDExactSchema>

export const FilterIntegerSchema = Type.Cyclic(
  {
    FilterIntegerSchema: Type.Object(
      {
        $eq: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'The field must be equal to the provided value.' }),
            Type.Null(),
          ]),
        ),
        $ne: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'The field must not be equal to the provided value.' }),
            Type.Null(),
          ]),
        ),
        $gt: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'The field must be greater than the provided value.' }),
            Type.Null(),
          ]),
        ),
        $gte: Type.Optional(
          Type.Union([
            Type.Integer({
              description: 'The field must be greater than or equal to the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $lt: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'The field must be less than the provided value.' }),
            Type.Null(),
          ]),
        ),
        $lte: Type.Optional(
          Type.Union([
            Type.Integer({
              description: 'The field must be less than or equal to the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $and: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('FilterIntegerSchema'), {
              description: 'Provide a list of filters to be combined with a logical AND.',
            }),
            Type.Null(),
          ]),
        ),
        $or: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('FilterIntegerSchema'), {
              description: 'Provide a list of filters to be combined with a logical OR.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'A filter for an integer field.' },
    ),
  },
  'FilterIntegerSchema',
  { ref: 'FilterInteger' },
)

export type FilterInteger = Static<typeof FilterIntegerSchema>

export const FilterTimeSchema = Type.Cyclic(
  {
    FilterTimeSchema: Type.Object(
      {
        $gt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The field must be greater than the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $gte: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The field must be greater than or equal to the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $lt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The field must be less than the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $lte: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The field must be less than or equal to the provided value.',
            }),
            Type.Null(),
          ]),
        ),
        $and: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('FilterTimeSchema'), {
              description: 'Provide a list of filters to be combined with a logical AND.',
            }),
            Type.Null(),
          ]),
        ),
        $or: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('FilterTimeSchema'), {
              description: 'Provide a list of filters to be combined with a logical OR.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'A filter for a time field.' },
    ),
  },
  'FilterTimeSchema',
  { ref: 'FilterTime' },
)

export type FilterTime = Static<typeof FilterTimeSchema>

export const ForbiddenProblemResponseSchema = UnexpectedProblemResponseSchema

export type ForbiddenProblemResponse = Static<typeof ForbiddenProblemResponseSchema>

export const GatewayTimeoutProblemResponseSchema = UnexpectedProblemResponseSchema

export type GatewayTimeoutProblemResponse = Static<typeof GatewayTimeoutProblemResponseSchema>

export const GrantUsageRecordSchema = Type.Object(
  {
    grantId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The id of the grant',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    usage: Type.Number({ description: 'The usage in the period', examples: [100] }),
  },
  { ref: 'GrantUsageRecord', description: 'Usage Record' },
)

export type GrantUsageRecord = Static<typeof GrantUsageRecordSchema>

export const GrantBurnDownHistorySegmentSchema = Type.Object(
  {
    period: PeriodSchema,
    usage: Type.Number({
      description: 'The total usage of the grant in the period.',
      examples: [100],
      readOnly: true,
    }),
    overage: Type.Number({
      description: "Overuse that wasn't covered by grants.",
      examples: [100],
      readOnly: true,
    }),
    balanceAtStart: Type.Number({
      description: 'entitlement balance at the start of the period.',
      examples: [100],
      readOnly: true,
    }),
    grantBalancesAtStart: Type.Record(Type.String(), Type.Number(), {
      description:
        'The balance breakdown of each active grant at the start of the period: GrantID: Balance',
      examples: [{ '01G65Z755AFWAKHE12NY0CQ9FH': 100 }],
      readOnly: true,
    }),
    balanceAtEnd: Type.Number({
      description: 'The entitlement balance at the end of the period.',
      examples: [100],
      readOnly: true,
    }),
    grantBalancesAtEnd: Type.Record(Type.String(), Type.Number(), {
      description:
        'The balance breakdown of each active grant at the end of the period: GrantID: Balance',
      examples: [{ '01G65Z755AFWAKHE12NY0CQ9FH': 100 }],
      readOnly: true,
    }),
    grantUsages: Type.Array(GrantUsageRecordSchema, {
      description: 'Which grants were actually burnt down in the period and by what amount.',
      readOnly: true,
    }),
  },
  {
    ref: 'GrantBurnDownHistorySegment',
    description:
      'A segment of the grant burn down history.\n\nA given segment represents the usage of a grant between events that changed either the grant burn down priority order or the usag period.',
  },
)

export type GrantBurnDownHistorySegment = Static<typeof GrantBurnDownHistorySegmentSchema>

export const GrantOrderBySchema = Type.Union(
  [Type.Literal('id'), Type.Literal('createdAt'), Type.Literal('updatedAt')],
  { ref: 'GrantOrderBy', description: 'Order by options for grants.' },
)

export type GrantOrderBy = Static<typeof GrantOrderBySchema>

export const GrantPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(EntitlementGrantSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'GrantPaginatedResponse', description: 'Paginated response' },
)

export type GrantPaginatedResponse = Static<typeof GrantPaginatedResponseSchema>

export const GrantV2PaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(EntitlementGrantV2Schema, { description: 'The items in the current page.' }),
  },
  { ref: 'GrantV2PaginatedResponse', description: 'Paginated response' },
)

export type GrantV2PaginatedResponse = Static<typeof GrantV2PaginatedResponseSchema>

export const IDResourceSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
  },
  { ref: 'IDResource', description: 'IDResource is a resouce with an ID.' },
)

export type IDResource = Static<typeof IDResourceSchema>

export const IngestEventsBodySchema = Type.Union([EventSchema, Type.Array(EventSchema)], {
  ref: 'IngestEventsBody',
  description: 'The body of the events request.\nEither a single event or a batch of events.',
})

export type IngestEventsBody = Static<typeof IngestEventsBodySchema>

export const IngestedEventSchema = Type.Object(
  {
    event: EventSchema,
    customerId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'The customer ID if the event is associated with a customer.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    validationError: Type.Optional(
      Type.String({ description: 'The validation error if the event failed validation.' }),
    ),
    ingestedAt: Type.String({
      format: 'date-time',
      description: 'The date and time the event was ingested.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    storedAt: Type.String({
      format: 'date-time',
      description: 'The date and time the event was stored.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
  },
  {
    ref: 'IngestedEvent',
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
  },
)

export type IngestedEvent = Static<typeof IngestedEventSchema>

export const IngestedEventCursorPaginatedResponseSchema = Type.Object(
  {
    items: Type.Array(IngestedEventSchema, {
      maxItems: 100,
      description: 'The items in the response.',
    }),
    nextCursor: Type.Optional(
      Type.String({ description: 'The cursor of the last item in the list.' }),
    ),
  },
  { ref: 'IngestedEventCursorPaginatedResponse', description: 'A response for cursor pagination.' },
)

export type IngestedEventCursorPaginatedResponse = Static<
  typeof IngestedEventCursorPaginatedResponseSchema
>

export const InternalServerErrorProblemResponseSchema = UnexpectedProblemResponseSchema

export type InternalServerErrorProblemResponse = Static<
  typeof InternalServerErrorProblemResponseSchema
>

export const InvoiceTypeSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('credit_note')],
  {
    ref: 'InvoiceType',
    description:
      'InvoiceType represents the type of invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.',
  },
)

export type InvoiceType = Static<typeof InvoiceTypeSchema>

export const InvoiceDocumentRefSchema = CreditNoteOriginalInvoiceRefSchema

export type InvoiceDocumentRef = Static<typeof InvoiceDocumentRefSchema>

export const InvoiceTotalsSchema = Type.Object(
  {
    amount: NumericSchema,
    chargesTotal: NumericSchema,
    discountsTotal: NumericSchema,
    creditsTotal: NumericSchema,
    taxesInclusiveTotal: NumericSchema,
    taxesExclusiveTotal: NumericSchema,
    taxesTotal: NumericSchema,
    total: NumericSchema,
  },
  {
    ref: 'InvoiceTotals',
    description: 'Totals contains the summaries of all calculations for the invoice.',
  },
)

export type InvoiceTotals = Static<typeof InvoiceTotalsSchema>

export const InvoiceStatusSchema = Type.Union(
  [
    Type.Literal('gathering'),
    Type.Literal('draft'),
    Type.Literal('issuing'),
    Type.Literal('issued'),
    Type.Literal('payment_processing'),
    Type.Literal('overdue'),
    Type.Literal('paid'),
    Type.Literal('uncollectible'),
    Type.Literal('voided'),
  ],
  { ref: 'InvoiceStatus', description: 'InvoiceStatus describes the status of an invoice.' },
)

export type InvoiceStatus = Static<typeof InvoiceStatusSchema>

export const InvoiceAvailableActionDetailsSchema = Type.Object(
  {
    resultingState: Type.String({
      description:
        'The state the invoice will reach if the action is activated and\nall intermediate steps are successful.\n\nFor example advancing a draft_created invoice will result in a draft_manual_approval_needed invoice.',
      readOnly: true,
    }),
  },
  {
    ref: 'InvoiceAvailableActionDetails',
    description:
      'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\nnon-gathering invoices.',
  },
)

export type InvoiceAvailableActionDetails = Static<typeof InvoiceAvailableActionDetailsSchema>

export const InvoiceAvailableActionInvoiceDetailsSchema = Type.Object(
  {},
  {
    ref: 'InvoiceAvailableActionInvoiceDetails',
    description:
      'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\ngathering invoices.',
  },
)

export type InvoiceAvailableActionInvoiceDetails = Static<
  typeof InvoiceAvailableActionInvoiceDetailsSchema
>

export const InvoiceAvailableActionsSchema = Type.Object(
  {
    advance: Type.Optional(InvoiceAvailableActionDetailsSchema),
    approve: Type.Optional(InvoiceAvailableActionDetailsSchema),
    delete: Type.Optional(InvoiceAvailableActionDetailsSchema),
    retry: Type.Optional(InvoiceAvailableActionDetailsSchema),
    snapshotQuantities: Type.Optional(InvoiceAvailableActionDetailsSchema),
    void: Type.Optional(InvoiceAvailableActionDetailsSchema),
    invoice: Type.Optional(InvoiceAvailableActionInvoiceDetailsSchema),
  },
  {
    ref: 'InvoiceAvailableActions',
    description:
      'InvoiceAvailableActions represents the actions that can be performed on the invoice.',
  },
)

export type InvoiceAvailableActions = Static<typeof InvoiceAvailableActionsSchema>

export const InvoiceStatusDetailsSchema = Type.Object(
  {
    immutable: Type.Boolean({ description: 'Is the invoice editable?', readOnly: true }),
    failed: Type.Boolean({ description: 'Is the invoice in a failed state?', readOnly: true }),
    extendedStatus: Type.String({
      description: 'Extended status information for the invoice.',
      readOnly: true,
    }),
    availableActions: InvoiceAvailableActionsSchema,
  },
  {
    ref: 'InvoiceStatusDetails',
    description:
      'InvoiceStatusDetails represents the details of the invoice status.\n\nAPI users are encouraged to rely on the immutable/failed/avaliableActions fields to determine\nthe next steps of the invoice instead of the extendedStatus field.',
  },
)

export type InvoiceStatusDetails = Static<typeof InvoiceStatusDetailsSchema>

export const InvoiceWorkflowSettingsSchema = Type.Object(
  {
    apps: Type.Optional(BillingProfileAppsOrReferenceSchema),
    sourceBillingProfileId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description:
        'sourceBillingProfileID is the billing profile on which the workflow was based on.\n\nThe profile is snapshotted on invoice creation, after which it can be altered independently\nof the profile itself.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    workflow: BillingWorkflowSchema,
  },
  {
    ref: 'InvoiceWorkflowSettings',
    description:
      "InvoiceWorkflowSettings represents the workflow settings used by the invoice.\n\nThis is a clone of the billing profile's workflow settings at the time of invoice creation\nwith customer overrides considered.",
  },
)

export type InvoiceWorkflowSettings = Static<typeof InvoiceWorkflowSettingsSchema>

export const InvoiceLineManagedBySchema = Type.Union(
  [Type.Literal('subscription'), Type.Literal('system'), Type.Literal('manual')],
  {
    ref: 'InvoiceLineManagedBy',
    description: 'InvoiceLineManagedBy specifies who manages the line.',
  },
)

export type InvoiceLineManagedBy = Static<typeof InvoiceLineManagedBySchema>

export const InvoiceLineStatusSchema = Type.Union(
  [Type.Literal('valid'), Type.Literal('detailed'), Type.Literal('split')],
  { ref: 'InvoiceLineStatus', description: 'Line status specifies the status of the line.' },
)

export type InvoiceLineStatus = Static<typeof InvoiceLineStatusSchema>

export const InvoiceLineAppExternalIdsSchema = Type.Object(
  {
    invoicing: Type.Optional(
      Type.String({
        description: 'The external ID of the invoice in the invoicing app if available.',
        readOnly: true,
      }),
    ),
    tax: Type.Optional(
      Type.String({
        description: 'The external ID of the invoice in the tax app if available.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'InvoiceLineAppExternalIds',
    description:
      'InvoiceLineAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
  },
)

export type InvoiceLineAppExternalIds = Static<typeof InvoiceLineAppExternalIdsSchema>

export const InvoiceLineAmountDiscountSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ID of the charge or discount.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    reason: BillingDiscountReasonSchema,
    description: Type.Optional(
      Type.String({
        description: 'Text description as to why the discount was applied.',
        readOnly: true,
      }),
    ),
    externalIds: Type.Optional(InvoiceLineAppExternalIdsSchema),
    amount: NumericSchema,
  },
  {
    ref: 'InvoiceLineAmountDiscount',
    description:
      'InvoiceLineAmountDiscount represents an amount deducted from the line, and will be applied before taxes.',
  },
)

export type InvoiceLineAmountDiscount = Static<typeof InvoiceLineAmountDiscountSchema>

export const InvoiceLineUsageDiscountSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ID of the charge or discount.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    reason: BillingDiscountReasonSchema,
    description: Type.Optional(
      Type.String({
        description: 'Text description as to why the discount was applied.',
        readOnly: true,
      }),
    ),
    externalIds: Type.Optional(InvoiceLineAppExternalIdsSchema),
    quantity: NumericSchema,
    preLinePeriodQuantity: Type.Optional(NumericSchema),
  },
  {
    ref: 'InvoiceLineUsageDiscount',
    description:
      'InvoiceLineUsageDiscount represents an usage-based discount applied to the line.\n\nThe deduction is done before the pricing algorithm is applied.',
  },
)

export type InvoiceLineUsageDiscount = Static<typeof InvoiceLineUsageDiscountSchema>

export const InvoiceLineDiscountsSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Array(InvoiceLineAmountDiscountSchema, {
        description:
          'Amount based discounts applied to the line.\n\nAmount based discounts are deduced from the total price of the line.',
      }),
    ),
    usage: Type.Optional(
      Type.Array(InvoiceLineUsageDiscountSchema, {
        description:
          'Usage based discounts applied to the line.\n\nUsage based discounts are deduced from the usage of the line before price calculations are applied.',
      }),
    ),
  },
  {
    ref: 'InvoiceLineDiscounts',
    description:
      'InvoiceLineDiscounts represents the discounts applied to the invoice line by type.',
  },
)

export type InvoiceLineDiscounts = Static<typeof InvoiceLineDiscountsSchema>

export const InvoiceLineCreditAllocationSchema = Type.Object(
  {
    amount: NumericSchema,
    description: Type.Optional(
      Type.String({
        description: 'Text description as to why the credit was allocated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'InvoiceLineCreditAllocation',
    description:
      'InvoiceLineCreditAllocation represents a credit amount allocated to the line before taxes are applied.',
  },
)

export type InvoiceLineCreditAllocation = Static<typeof InvoiceLineCreditAllocationSchema>

export const InvoiceReferenceSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The ID of the invoice.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    number: Type.Optional(InvoiceNumberSchema),
  },
  { ref: 'InvoiceReference', description: 'Reference to an invoice.' },
)

export type InvoiceReference = Static<typeof InvoiceReferenceSchema>

export const InvoiceLineTaxBehaviorSchema = Type.Union(
  [Type.Literal('inclusive'), Type.Literal('exclusive')],
  {
    ref: 'InvoiceLineTaxBehavior',
    description:
      'InvoiceLineTaxBehavior details how the tax item is applied to the base amount.\n\nInclusive means the tax is included in the base amount.\nExclusive means the tax is added to the base amount.',
  },
)

export type InvoiceLineTaxBehavior = Static<typeof InvoiceLineTaxBehaviorSchema>

export const InvoiceLineTaxItemSchema = Type.Object(
  {
    config: Type.Optional(TaxConfigSchema),
    percent: Type.Optional(PercentageSchema),
    surcharge: Type.Optional(NumericSchema),
    behavior: Type.Optional(InvoiceLineTaxBehaviorSchema),
  },
  {
    ref: 'InvoiceLineTaxItem',
    description: 'TaxConfig stores the configuration for a tax line relative to an invoice line.',
  },
)

export type InvoiceLineTaxItem = Static<typeof InvoiceLineTaxItemSchema>

export const InvoiceLineSubscriptionReferenceSchema = Type.Object(
  {
    subscription: IDResourceSchema,
    phase: IDResourceSchema,
    item: IDResourceSchema,
    billingPeriod: PeriodSchema,
  },
  {
    ref: 'InvoiceLineSubscriptionReference',
    description:
      'InvoiceLineSubscriptionReference contains the references to the subscription that this line is related to.',
  },
)

export type InvoiceLineSubscriptionReference = Static<typeof InvoiceLineSubscriptionReferenceSchema>

export const InvoiceDetailedLineRateCardSchema = Type.Object(
  {
    taxConfig: Type.Optional(TaxConfigSchema),
    price: Type.Union([FlatPriceWithPaymentTermSchema, Type.Null()]),
    quantity: Type.Optional(NumericSchema),
    discounts: Type.Optional(BillingDiscountsSchema),
  },
  {
    ref: 'InvoiceDetailedLineRateCard',
    description:
      'InvoiceDetailedLineRateCard represents the rate card (intent) for a flat fee line.',
  },
)

export type InvoiceDetailedLineRateCard = Static<typeof InvoiceDetailedLineRateCardSchema>

export const InvoiceDetailedLineCostCategorySchema = Type.Union(
  [Type.Literal('regular'), Type.Literal('commitment')],
  {
    ref: 'InvoiceDetailedLineCostCategory',
    description:
      'InvoiceDetailedLineCostCategory determines if the flat fee is a regular fee due to use due to a\ncommitment.',
  },
)

export type InvoiceDetailedLineCostCategory = Static<typeof InvoiceDetailedLineCostCategorySchema>

export const InvoiceDetailedLineSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ID of the line.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    managedBy: InvoiceLineManagedBySchema,
    status: InvoiceLineStatusSchema,
    discounts: Type.Optional(InvoiceLineDiscountsSchema),
    creditAllocations: Type.Optional(
      Type.Array(InvoiceLineCreditAllocationSchema, {
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      }),
    ),
    invoice: Type.Optional(InvoiceReferenceSchema),
    currency: CurrencyCodeSchema,
    taxes: Type.Optional(
      Type.Array(InvoiceLineTaxItemSchema, {
        description: 'Taxes applied to the invoice totals.',
        readOnly: true,
      }),
    ),
    taxConfig: Type.Optional(TaxConfigSchema),
    totals: InvoiceTotalsSchema,
    period: PeriodSchema,
    externalIds: Type.Optional(InvoiceLineAppExternalIdsSchema),
    subscription: Type.Optional(InvoiceLineSubscriptionReferenceSchema),
    invoiceAt: Type.String({
      format: 'date-time',
      description: 'The time this line item should be invoiced.',
      examples: ['2023-01-01T01:01:01.001Z'],
      deprecated: true,
    }),
    type: Type.Literal('flat_fee', {
      description: 'Type of the line.',
      deprecated: true,
      readOnly: true,
    }),
    perUnitAmount: Type.Optional(NumericSchema),
    paymentTerm: Type.Optional(
      Type.Intersect([PricePaymentTermSchema], {
        default: 'in_advance',
        description: 'Payment term of the line.',
        deprecated: true,
      }),
    ),
    quantity: Type.Optional(NumericSchema),
    rateCard: Type.Optional(InvoiceDetailedLineRateCardSchema),
    category: Type.Optional(
      Type.Intersect([InvoiceDetailedLineCostCategorySchema], {
        default: 'regular',
        description: 'Category of the flat fee.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'InvoiceDetailedLine',
    description:
      'InvoiceDetailedLine represents a line item that is sold to the customer as a manually added fee.',
  },
)

export type InvoiceDetailedLine = Static<typeof InvoiceDetailedLineSchema>

export const InvoiceUsageBasedRateCardSchema = Type.Object(
  {
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature the customer is entitled to use.',
      }),
    ),
    taxConfig: Type.Optional(TaxConfigSchema),
    price: Type.Union([RateCardUsageBasedPriceSchema, Type.Null()]),
    discounts: Type.Optional(BillingDiscountsSchema),
  },
  {
    ref: 'InvoiceUsageBasedRateCard',
    description:
      'InvoiceUsageBasedRateCard represents the rate card (intent) for an usage-based line.',
  },
)

export type InvoiceUsageBasedRateCard = Static<typeof InvoiceUsageBasedRateCardSchema>

export const InvoiceLineSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ID of the line.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    managedBy: InvoiceLineManagedBySchema,
    status: InvoiceLineStatusSchema,
    discounts: Type.Optional(InvoiceLineDiscountsSchema),
    creditAllocations: Type.Optional(
      Type.Array(InvoiceLineCreditAllocationSchema, {
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      }),
    ),
    invoice: Type.Optional(InvoiceReferenceSchema),
    currency: CurrencyCodeSchema,
    taxes: Type.Optional(
      Type.Array(InvoiceLineTaxItemSchema, {
        description: 'Taxes applied to the invoice totals.',
        readOnly: true,
      }),
    ),
    taxConfig: Type.Optional(TaxConfigSchema),
    totals: InvoiceTotalsSchema,
    period: PeriodSchema,
    invoiceAt: Type.String({
      format: 'date-time',
      description: 'The time this line item should be invoiced.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    externalIds: Type.Optional(InvoiceLineAppExternalIdsSchema),
    subscription: Type.Optional(InvoiceLineSubscriptionReferenceSchema),
    type: Type.Literal('usage_based', {
      description: 'Type of the line.',
      deprecated: true,
      readOnly: true,
    }),
    price: Type.Optional(RateCardUsageBasedPriceSchema),
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature that the usage is based on.',
        deprecated: true,
      }),
    ),
    children: Type.Optional(
      Type.Array(InvoiceDetailedLineSchema, {
        description: 'The lines detailing the item or service sold.',
        readOnly: true,
      }),
    ),
    rateCard: Type.Optional(InvoiceUsageBasedRateCardSchema),
    quantity: Type.Optional(NumericSchema),
    meteredQuantity: Type.Optional(NumericSchema),
    preLinePeriodQuantity: Type.Optional(NumericSchema),
    meteredPreLinePeriodQuantity: Type.Optional(NumericSchema),
  },
  {
    ref: 'InvoiceLine',
    description:
      'InvoiceUsageBasedLine represents a line item that is sold to the customer based on usage.',
  },
)

export type InvoiceLine = Static<typeof InvoiceLineSchema>

export const PaymentTermInstantSchema = Type.Object(
  {
    type: Type.Literal('instant', { description: 'Type of terms to be applied.' }),
    detail: Type.Optional(
      Type.String({ description: 'Text detail of the chosen payment terms.', readOnly: true }),
    ),
    notes: Type.Optional(
      Type.String({ description: 'Description of the conditions for payment.', readOnly: true }),
    ),
  },
  {
    ref: 'PaymentTermInstant',
    description: 'PaymentTermInstant defines the terms for payment on receipt of invoice.',
  },
)

export type PaymentTermInstant = Static<typeof PaymentTermInstantSchema>

export const PaymentDueDateSchema = Type.Object(
  {
    dueAt: Type.String({
      format: 'date-time',
      description: 'When the payment is due.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    notes: Type.Optional(
      Type.String({
        description: 'Other details to take into account for the due date.',
        readOnly: true,
      }),
    ),
    amount: NumericSchema,
    percent: Type.Optional(PercentageSchema),
    currency: Type.Optional(CurrencyCodeSchema),
  },
  {
    ref: 'PaymentDueDate',
    description: 'PaymentDueDate contains an amount that should be paid by the given date.',
  },
)

export type PaymentDueDate = Static<typeof PaymentDueDateSchema>

export const PaymentTermDueDateSchema = Type.Object(
  {
    type: Type.Literal('due_date', { description: 'Type of terms to be applied.' }),
    detail: Type.Optional(
      Type.String({ description: 'Text detail of the chosen payment terms.', readOnly: true }),
    ),
    notes: Type.Optional(
      Type.String({ description: 'Description of the conditions for payment.', readOnly: true }),
    ),
    dueAt: Type.Array(PaymentDueDateSchema, {
      minItems: 1,
      description: 'When the payment is due.',
      readOnly: true,
    }),
  },
  {
    ref: 'PaymentTermDueDate',
    description: 'PaymentTermDueDate defines the terms for payment on a specific date.',
  },
)

export type PaymentTermDueDate = Static<typeof PaymentTermDueDateSchema>

export const PaymentTermsSchema = Type.Union([PaymentTermInstantSchema, PaymentTermDueDateSchema], {
  ref: 'PaymentTerms',
  description: 'PaymentTerms defines the terms for payment.',
})

export type PaymentTerms = Static<typeof PaymentTermsSchema>

export const InvoicePaymentTermsSchema = Type.Object(
  { terms: Type.Optional(PaymentTermsSchema) },
  {
    ref: 'InvoicePaymentTerms',
    description: 'Payment contains details as to how the invoice should be paid.',
  },
)

export type InvoicePaymentTerms = Static<typeof InvoicePaymentTermsSchema>

export const ValidationIssueSeveritySchema = Type.Union(
  [Type.Literal('critical'), Type.Literal('warning')],
  {
    ref: 'ValidationIssueSeverity',
    description:
      'ValidationIssueSeverity describes the severity of a validation issue.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
  },
)

export type ValidationIssueSeverity = Static<typeof ValidationIssueSeveritySchema>

export const ValidationIssueSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ID of the charge or discount.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    severity: ValidationIssueSeveritySchema,
    field: Type.Optional(
      Type.String({
        description: 'The field that the issue is related to, if available in JSON path format.',
        readOnly: true,
      }),
    ),
    code: Type.Optional(
      Type.String({
        description: 'Machine indentifiable code for the issue, if available.',
        readOnly: true,
      }),
    ),
    component: Type.String({ description: 'Component reporting the issue.', readOnly: true }),
    message: Type.String({
      description: 'A human-readable description of the issue.',
      readOnly: true,
    }),
    metadata: Type.Optional(MetadataSchema),
  },
  {
    ref: 'ValidationIssue',
    description:
      'ValidationIssue captures any validation issues related to the invoice.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
  },
)

export type ValidationIssue = Static<typeof ValidationIssueSchema>

export const InvoiceAppExternalIdsSchema = Type.Object(
  {
    invoicing: Type.Optional(
      Type.String({
        description: 'The external ID of the invoice in the invoicing app if available.',
        readOnly: true,
      }),
    ),
    tax: Type.Optional(
      Type.String({
        description: 'The external ID of the invoice in the tax app if available.',
        readOnly: true,
      }),
    ),
    payment: Type.Optional(
      Type.String({
        description: 'The external ID of the invoice in the payment app if available.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'InvoiceAppExternalIds',
    description:
      'InvoiceAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
  },
)

export type InvoiceAppExternalIds = Static<typeof InvoiceAppExternalIdsSchema>

export const InvoiceSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    type: InvoiceTypeSchema,
    supplier: BillingPartySchema,
    customer: BillingInvoiceCustomerExtendedDetailsSchema,
    number: InvoiceNumberSchema,
    currency: CurrencyCodeSchema,
    preceding: Type.Optional(
      Type.Array(InvoiceDocumentRefSchema, {
        description:
          'Key information regarding previous invoices and potentially details as to why they were corrected.',
        readOnly: true,
      }),
    ),
    totals: InvoiceTotalsSchema,
    status: InvoiceStatusSchema,
    statusDetails: InvoiceStatusDetailsSchema,
    issuedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time the invoice was issued.\n\nDepending on the status of the invoice this can mean multiple things:\n- draft, gathering: The time the invoice will be issued based on the workflow settings.\n- issued: The time the invoice was issued.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    draftUntil: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time until the invoice is in draft status.\n\nOn draft invoice creation it is calculated from the workflow settings.\n\nIf manual approval is required, the draftUntil time is set.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    quantitySnapshotedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the quantity snapshots on the invoice lines were taken.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    collectionAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the invoice will be/has been collected.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    dueAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Due time of the fulfillment of the invoice (if available).',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    period: Type.Optional(PeriodSchema),
    voidedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time the invoice was voided.\n\nIf the invoice was voided, this field will be set to the time the invoice was voided.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    sentToCustomerAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the invoice was sent to customer.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    workflow: InvoiceWorkflowSettingsSchema,
    lines: Type.Optional(
      Type.Array(InvoiceLineSchema, {
        description: 'List of invoice lines representing each of the items sold to the customer.',
      }),
    ),
    payment: Type.Optional(InvoicePaymentTermsSchema),
    validationIssues: Type.Optional(
      Type.Array(ValidationIssueSchema, {
        description: 'Validation issues reported by the invoice workflow.',
        readOnly: true,
      }),
    ),
    externalIds: Type.Optional(InvoiceAppExternalIdsSchema),
  },
  { ref: 'Invoice', description: 'Invoice represents an invoice in the system.' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const InvoiceDiscountBaseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ID of the charge or discount.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    reason: BillingDiscountReasonSchema,
    description: Type.Optional(
      Type.String({
        description: 'Text description as to why the discount was applied.',
        readOnly: true,
      }),
    ),
    externalIds: Type.Optional(InvoiceLineAppExternalIdsSchema),
  },
  {
    ref: 'InvoiceDiscountBase',
    description:
      'InvoiceDiscountBase represents a charge or discount that can be applied to a line or the entire invoice.',
  },
)

export type InvoiceDiscountBase = Static<typeof InvoiceDiscountBaseSchema>

export const InvoiceExpandSchema = Type.Union(
  [Type.Literal('lines'), Type.Literal('preceding'), Type.Literal('workflow.apps')],
  {
    ref: 'InvoiceExpand',
    description: 'InvoiceExpand specifies the parts of the invoice to expand in the list output.',
  },
)

export type InvoiceExpand = Static<typeof InvoiceExpandSchema>

export const InvoiceLineTypesSchema = Type.Union(
  [Type.Literal('flat_fee'), Type.Literal('usage_based')],
  {
    ref: 'InvoiceLineTypes',
    description:
      'LineTypes represents the different types of lines that can be used in an invoice.',
    deprecated: true,
  },
)

export type InvoiceLineTypes = Static<typeof InvoiceLineTypesSchema>

export const InvoiceLineBaseSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ID of the line.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    type: InvoiceLineTypesSchema,
    managedBy: InvoiceLineManagedBySchema,
    status: InvoiceLineStatusSchema,
    discounts: Type.Optional(InvoiceLineDiscountsSchema),
    creditAllocations: Type.Optional(
      Type.Array(InvoiceLineCreditAllocationSchema, {
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      }),
    ),
    invoice: Type.Optional(InvoiceReferenceSchema),
    currency: CurrencyCodeSchema,
    taxes: Type.Optional(
      Type.Array(InvoiceLineTaxItemSchema, {
        description: 'Taxes applied to the invoice totals.',
        readOnly: true,
      }),
    ),
    taxConfig: Type.Optional(TaxConfigSchema),
    totals: InvoiceTotalsSchema,
    period: PeriodSchema,
    invoiceAt: Type.String({
      format: 'date-time',
      description: 'The time this line item should be invoiced.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    externalIds: Type.Optional(InvoiceLineAppExternalIdsSchema),
    subscription: Type.Optional(InvoiceLineSubscriptionReferenceSchema),
  },
  {
    ref: 'InvoiceLineBase',
    description:
      'InvoiceLine represents a single item or service sold to the customer.\n\nThis is a base class for all line types, and should not be used directly.',
  },
)

export type InvoiceLineBase = Static<typeof InvoiceLineBaseSchema>

export const InvoiceLineReplaceUpdateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    taxConfig: Type.Optional(TaxConfigSchema),
    period: PeriodSchema,
    invoiceAt: Type.String({
      format: 'date-time',
      description: 'The time this line item should be invoiced.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    price: Type.Optional(RateCardUsageBasedPriceSchema),
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature that the usage is based on.',
        deprecated: true,
      }),
    ),
    rateCard: Type.Optional(InvoiceUsageBasedRateCardSchema),
    id: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'The ID of the line.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  {
    ref: 'InvoiceLineReplaceUpdate',
    description:
      'InvoiceLineReplaceUpdate represents the update model for an UBP invoice line.\n\nThis type makes ID optional to allow for creating new lines as part of the update.',
  },
)

export type InvoiceLineReplaceUpdate = Static<typeof InvoiceLineReplaceUpdateSchema>

export const InvoiceOrderBySchema = Type.Union(
  [
    Type.Literal('customer.name'),
    Type.Literal('issuedAt'),
    Type.Literal('status'),
    Type.Literal('createdAt'),
    Type.Literal('updatedAt'),
    Type.Literal('periodStart'),
  ],
  {
    ref: 'InvoiceOrderBy',
    description: 'InvoiceOrderBy specifies the ordering options for invoice listing.',
  },
)

export type InvoiceOrderBy = Static<typeof InvoiceOrderBySchema>

export const InvoicePaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(InvoiceSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'InvoicePaginatedResponse', description: 'Paginated response' },
)

export type InvoicePaginatedResponse = Static<typeof InvoicePaginatedResponseSchema>

export const InvoicePendingLineCreateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    taxConfig: Type.Optional(TaxConfigSchema),
    period: PeriodSchema,
    invoiceAt: Type.String({
      format: 'date-time',
      description: 'The time this line item should be invoiced.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    price: Type.Optional(RateCardUsageBasedPriceSchema),
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature that the usage is based on.',
        deprecated: true,
      }),
    ),
    rateCard: Type.Optional(InvoiceUsageBasedRateCardSchema),
  },
  {
    ref: 'InvoicePendingLineCreate',
    description:
      'InvoicePendingLineCreate represents the create model for an invoice line that is sold to the customer based on usage.',
  },
)

export type InvoicePendingLineCreate = Static<typeof InvoicePendingLineCreateSchema>

export const InvoicePendingLineCreateInputSchema = Type.Object(
  {
    currency: CurrencyCodeSchema,
    lines: Type.Array(InvoicePendingLineCreateSchema, {
      minItems: 1,
      description: 'The lines to be created.',
    }),
  },
  {
    ref: 'InvoicePendingLineCreateInput',
    description: 'InvoicePendingLineCreate represents the create model for a pending invoice line.',
  },
)

export type InvoicePendingLineCreateInput = Static<typeof InvoicePendingLineCreateInputSchema>

export const InvoicePendingLineCreateResponseSchema = Type.Object(
  {
    lines: Type.Array(InvoiceLineSchema, {
      description: 'The lines that were created.',
      readOnly: true,
    }),
    invoice: InvoiceSchema,
    isInvoiceNew: Type.Boolean({
      description: 'Whether the invoice was newly created.',
      readOnly: true,
    }),
  },
  {
    ref: 'InvoicePendingLineCreateResponse',
    description:
      'InvoicePendingLineCreateResponse represents the response from the create pending line endpoint.',
  },
)

export type InvoicePendingLineCreateResponse = Static<typeof InvoicePendingLineCreateResponseSchema>

export const InvoicePendingLinesActionFiltersInputSchema = Type.Object(
  {
    lineIds: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
        {
          description:
            'The pending line items to include in the invoice, if not provided:\n- all line items that have invoice_at < asOf will be included\n- [progressive billing only] all usage based line items will be included up to asOf, new\nusage-based line items will be staged for the rest of the billing cycle\n\nAll lineIDs present in the list, must exists and must be invoicable as of asOf, or the action will fail.',
        },
      ),
    ),
  },
  {
    ref: 'InvoicePendingLinesActionFiltersInput',
    description:
      'InvoicePendingLinesActionFiltersInput specifies which lines to include in the invoice.',
  },
)

export type InvoicePendingLinesActionFiltersInput = Static<
  typeof InvoicePendingLinesActionFiltersInputSchema
>

export const InvoicePendingLinesActionInputSchema = Type.Object(
  {
    filters: Type.Optional(InvoicePendingLinesActionFiltersInputSchema),
    asOf: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time as of which the invoice is created.\n\nIf not provided, the current time is used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The customer ID for which to create the invoice.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    progressiveBillingOverride: Type.Optional(
      Type.Boolean({
        description:
          "Override the progressive billing setting of the customer.\n\nCan be used to disable/enable progressive billing in case the business logic\nrequires it, if not provided the billing profile's progressive billing setting will be used.",
      }),
    ),
  },
  {
    ref: 'InvoicePendingLinesActionInput',
    description:
      'BillingInvoiceActionInput is the input for creating an invoice.\n\nInvoice creation is always based on already pending line items created by the billingCreateLineByCustomer\noperation. Empty invoices are not allowed.',
  },
)

export type InvoicePendingLinesActionInput = Static<typeof InvoicePendingLinesActionInputSchema>

export const InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema = Type.Object(
  {
    autoAdvance: Type.Optional(
      Type.Boolean({
        description: 'Whether to automatically issue the invoice after the draftPeriod has passed.',
        default: true,
      }),
    ),
    draftPeriod: Type.Optional(
      Type.String({
        description: 'The period for the invoice to be kept in draft status for manual reviews.',
        examples: ['P1D'],
        default: 'P0D',
      }),
    ),
    dueAfter: Type.Optional(
      Type.String({
        description:
          "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
        examples: ['P30D'],
        default: 'P30D',
      }),
    ),
    subscriptionEndProrationMode: Type.Optional(
      Type.Intersect([BillingWorkflowInvoicingSubscriptionEndProrationModeSchema], {
        default: 'bill_actual_period',
        description: 'Controls how subscription-ending shortened service periods are billed.',
      }),
    ),
    defaultTaxConfig: Type.Optional(TaxConfigSchema),
  },
  {
    ref: 'InvoiceWorkflowInvoicingSettingsReplaceUpdate',
    description:
      'InvoiceWorkflowInvoicingSettingsReplaceUpdate represents the update model for the invoicing settings of an invoice workflow.',
  },
)

export type InvoiceWorkflowInvoicingSettingsReplaceUpdate = Static<
  typeof InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema
>

export const InvoiceWorkflowSettingsReplaceUpdateSchema = Type.Object(
  {
    invoicing: InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema,
    payment: BillingWorkflowPaymentSettingsSchema,
  },
  {
    ref: 'InvoiceWorkflowSettingsReplaceUpdate',
    description:
      "Mutable workflow settings for an invoice.\n\nOther fields on the invoice's workflow are not mutable, they serve as a history of the invoice's workflow\nat creation time.",
  },
)

export type InvoiceWorkflowSettingsReplaceUpdate = Static<
  typeof InvoiceWorkflowSettingsReplaceUpdateSchema
>

export const InvoiceWorkflowReplaceUpdateSchema = Type.Object(
  { workflow: InvoiceWorkflowSettingsReplaceUpdateSchema },
  {
    ref: 'InvoiceWorkflowReplaceUpdate',
    description:
      'InvoiceWorkflowReplaceUpdate represents the update model for an invoice workflow.\n\nFields that are immutable a re removed from the model. This is based on InvoiceWorkflowSettings.',
  },
)

export type InvoiceWorkflowReplaceUpdate = Static<typeof InvoiceWorkflowReplaceUpdateSchema>

export const InvoiceReplaceUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    supplier: BillingPartyReplaceUpdateSchema,
    customer: BillingPartyReplaceUpdateSchema,
    lines: Type.Array(InvoiceLineReplaceUpdateSchema, {
      description: 'The lines included in the invoice.',
    }),
    workflow: InvoiceWorkflowReplaceUpdateSchema,
  },
  {
    ref: 'InvoiceReplaceUpdate',
    description: 'InvoiceReplaceUpdate represents the update model for an invoice.',
  },
)

export type InvoiceReplaceUpdate = Static<typeof InvoiceReplaceUpdateSchema>

export const InvoiceSimulationLineSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    taxConfig: Type.Optional(TaxConfigSchema),
    period: PeriodSchema,
    invoiceAt: Type.String({
      format: 'date-time',
      description: 'The time this line item should be invoiced.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    price: Type.Optional(RateCardUsageBasedPriceSchema),
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature that the usage is based on.',
        deprecated: true,
      }),
    ),
    rateCard: Type.Optional(InvoiceUsageBasedRateCardSchema),
    quantity: NumericSchema,
    preLinePeriodQuantity: Type.Optional(NumericSchema),
    id: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'ID of the line. If not specified it will be auto-generated.\n\nWhen discounts are specified, this must be provided, so that the discount can reference it.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  },
  {
    ref: 'InvoiceSimulationLine',
    description:
      'InvoiceSimulationLine represents a usage-based line item that can be input to the simulation endpoint.',
  },
)

export type InvoiceSimulationLine = Static<typeof InvoiceSimulationLineSchema>

export const InvoiceSimulationInputSchema = Type.Object(
  {
    number: Type.Optional(InvoiceNumberSchema),
    currency: CurrencyCodeSchema,
    lines: Type.Array(InvoiceSimulationLineSchema, {
      description: 'Lines to be included in the generated invoice.',
    }),
  },
  {
    ref: 'InvoiceSimulationInput',
    description: 'InvoiceSimulationInput is the input for simulating an invoice.',
  },
)

export type InvoiceSimulationInput = Static<typeof InvoiceSimulationInputSchema>

export const ListAppsRequestSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Page index.\n\nDefault is 1.',
        examples: [1],
        default: 1,
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The maximum number of items per page.\n\nDefault is 100.',
        examples: [100],
        default: 100,
      }),
    ),
  },
  { ref: 'ListAppsRequest', description: 'Query params for listing installed apps' },
)

export type ListAppsRequest = Static<typeof ListAppsRequestSchema>

export const ListEntitlementsResultSchema = Type.Union(
  [Type.Array(EntitlementSchema), EntitlementPaginatedResponseSchema],
  { ref: 'ListEntitlementsResult', description: 'List entitlements result' },
)

export type ListEntitlementsResult = Static<typeof ListEntitlementsResultSchema>

export const ListFeaturesResultSchema = Type.Union(
  [Type.Array(FeatureSchema), FeaturePaginatedResponseSchema],
  { ref: 'ListFeaturesResult', description: 'List features result' },
)

export type ListFeaturesResult = Static<typeof ListFeaturesResultSchema>

export const MarketplaceInstallRequestPayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
      }),
    ),
    createBillingProfile: Type.Optional(
      Type.Boolean({
        description:
          'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
        default: true,
      }),
    ),
  },
  { ref: 'MarketplaceInstallRequestPayload', description: 'Marketplace install request payload.' },
)

export type MarketplaceInstallRequestPayload = Static<typeof MarketplaceInstallRequestPayloadSchema>

export const MarketplaceInstallResponseSchema = Type.Object(
  {
    app: AppSchema,
    defaultForCapabilityTypes: Type.Array(AppCapabilityTypeSchema, {
      description: 'Default for capabilities',
    }),
  },
  { ref: 'MarketplaceInstallResponse', description: 'Marketplace install response.' },
)

export type MarketplaceInstallResponse = Static<typeof MarketplaceInstallResponseSchema>

export const MarketplaceListingPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(MarketplaceListingSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'MarketplaceListingPaginatedResponse', description: 'Paginated response' },
)

export type MarketplaceListingPaginatedResponse = Static<
  typeof MarketplaceListingPaginatedResponseSchema
>

export const MeterAggregationSchema = Type.Union(
  [
    Type.Literal('SUM'),
    Type.Literal('COUNT'),
    Type.Literal('UNIQUE_COUNT'),
    Type.Literal('AVG'),
    Type.Literal('MIN'),
    Type.Literal('MAX'),
    Type.Literal('LATEST'),
  ],
  { ref: 'MeterAggregation', description: 'The aggregation type to use for the meter.' },
)

export type MeterAggregation = Static<typeof MeterAggregationSchema>

export const MeterSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      }),
    ),
    slug: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description:
        'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
      examples: ['tokens_total'],
    }),
    aggregation: MeterAggregationSchema,
    eventType: Type.String({
      minLength: 1,
      description: 'The event type to aggregate.',
      examples: ['prompt'],
    }),
    eventFrom: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    valueProperty: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
        examples: ['$.tokens'],
      }),
    ),
    groupBy: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        examples: [{ type: '$.type' }],
      }),
    ),
    annotations: Type.Optional(Type.Union([AnnotationsSchema, Type.Null()])),
  },
  {
    ref: 'Meter',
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
  },
)

export type Meter = Static<typeof MeterSchema>

export const MeterCreateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      }),
    ),
    slug: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description:
        'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
      examples: ['tokens_total'],
    }),
    aggregation: MeterAggregationSchema,
    eventType: Type.String({
      minLength: 1,
      description: 'The event type to aggregate.',
      examples: ['prompt'],
    }),
    eventFrom: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    valueProperty: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
        examples: ['$.tokens'],
      }),
    ),
    groupBy: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        examples: [{ type: '$.type' }],
      }),
    ),
  },
  {
    ref: 'MeterCreate',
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
  },
)

export type MeterCreate = Static<typeof MeterCreateSchema>

export const MeterOrderBySchema = Type.Union(
  [
    Type.Literal('key'),
    Type.Literal('name'),
    Type.Literal('aggregation'),
    Type.Literal('createdAt'),
    Type.Literal('updatedAt'),
  ],
  { ref: 'MeterOrderBy', description: 'Order by options for meters.' },
)

export type MeterOrderBy = Static<typeof MeterOrderBySchema>

export const WindowSizeSchema = Type.Union(
  [Type.Literal('MINUTE'), Type.Literal('HOUR'), Type.Literal('DAY'), Type.Literal('MONTH')],
  { ref: 'WindowSize', description: 'Aggregation window size.' },
)

export type WindowSize = Static<typeof WindowSizeSchema>

export const MeterQueryRequestSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 36,
        description: 'Client ID\nUseful to track progress of a query.',
        examples: ['f74e58ed-94ce-4041-ae06-cf45420451a3'],
      }),
    ),
    from: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Start date-time in RFC 3339 format.\n\nInclusive.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    to: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'End date-time in RFC 3339 format.\n\nInclusive.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    windowSize: Type.Optional(WindowSizeSchema),
    windowTimeZone: Type.Optional(
      Type.String({
        description:
          'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
        examples: ['UTC'],
        default: 'UTC',
      }),
    ),
    subject: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 100,
        description: 'Filtering by multiple subjects.',
        examples: [['subject-1', 'subject-2']],
      }),
    ),
    filterCustomerId: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 100,
        description: 'Filtering by multiple customers.',
        examples: [['id-1', 'id-2']],
      }),
    ),
    filterGroupBy: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'Simple filter for group bys with exact match.',
        examples: [{ model: ['gpt-4-turbo', 'gpt-4o'], type: ['prompt'] }],
      }),
    ),
    advancedMeterGroupByFilters: Type.Optional(
      Type.Record(Type.String(), FilterStringSchema, {
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
        examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
      }),
    ),
    groupBy: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 100,
        description:
          'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
        examples: [['model', 'type']],
      }),
    ),
  },
  { ref: 'MeterQueryRequest', description: 'A meter query request.' },
)

export type MeterQueryRequest = Static<typeof MeterQueryRequestSchema>

export const MeterQueryRowSchema = Type.Object(
  {
    value: Type.Number({ description: 'The aggregated value.' }),
    windowStart: Type.String({
      format: 'date-time',
      description: 'The start of the window the value is aggregated over.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    windowEnd: Type.String({
      format: 'date-time',
      description: 'The end of the window the value is aggregated over.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    subject: Type.Union([
      Type.String({
        description:
          'The subject the value is aggregated over.\nIf not specified, the value is aggregated over all subjects.',
      }),
      Type.Null(),
    ]),
    customerId: Type.Optional(
      Type.String({ description: 'The customer ID the value is aggregated over.' }),
    ),
    groupBy: Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
      description: 'The group by values the value is aggregated over.',
    }),
  },
  {
    ref: 'MeterQueryRow',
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
  },
)

export type MeterQueryRow = Static<typeof MeterQueryRowSchema>

export const MeterQueryResultSchema = Type.Object(
  {
    from: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The start of the period the usage is queried from.\nIf not specified, the usage is queried from the beginning of time.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    to: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The end of the period the usage is queried to.\nIf not specified, the usage is queried up to the current time.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    windowSize: Type.Optional(WindowSizeSchema),
    data: Type.Array(MeterQueryRowSchema, {
      description: 'The usage data.\nIf no data is available, an empty array is returned.',
    }),
  },
  {
    ref: 'MeterQueryResult',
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
  },
)

export type MeterQueryResult = Static<typeof MeterQueryResultSchema>

export const MeterUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      }),
    ),
    groupBy: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
        examples: [{ type: '$.type' }],
      }),
    ),
  },
  {
    ref: 'MeterUpdate',
    description:
      'A meter update model.\n\nOnly the properties that can be updated are included.\nFor example, the slug and aggregation cannot be updated.',
    examples: [
      {
        name: 'Tokens Total',
        description: 'AI Token Usage',
        groupBy: { model: '$.model', type: '$.type' },
      },
    ],
  },
)

export type MeterUpdate = Static<typeof MeterUpdateSchema>

export const NotFoundProblemResponseSchema = UnexpectedProblemResponseSchema

export type NotFoundProblemResponse = Static<typeof NotFoundProblemResponseSchema>

export const NotImplementedProblemResponseSchema = UnexpectedProblemResponseSchema

export type NotImplementedProblemResponse = Static<typeof NotImplementedProblemResponseSchema>

export const NotificationEventTypeSchema = Type.Union(
  [
    Type.Literal('entitlements.balance.threshold'),
    Type.Literal('entitlements.reset'),
    Type.Literal('invoice.created'),
    Type.Literal('invoice.updated'),
  ],
  { ref: 'NotificationEventType', description: 'Type of the notification event.' },
)

export type NotificationEventType = Static<typeof NotificationEventTypeSchema>

export const NotificationChannelWebhookSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Identifies the notification channel.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    type: Type.Literal('WEBHOOK', { description: 'Notification channel type.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'User friendly name of the channel.',
      examples: ['customer-webhook'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the channel is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    eventTypeFilter: Type.Optional(
      Type.Array(NotificationEventTypeSchema, {
        description:
          'Event types subscribed to by this channel, using legacy names.\nAn empty list means no events are forwarded.',
        readOnly: true,
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    url: Type.String({
      description: 'Webhook URL where the notification is sent.',
      examples: ['https://example.com/webhook'],
    }),
    customHeaders: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Custom HTTP headers sent as part of the webhook request.',
      }),
    ),
    signingSecret: Type.Optional(
      Type.String({
        pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
        description:
          'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
        examples: ['whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8'],
      }),
    ),
  },
  { ref: 'NotificationChannelWebhook', description: 'Notification channel with webhook type.' },
)

export type NotificationChannelWebhook = Static<typeof NotificationChannelWebhookSchema>

export const NotificationChannelSchema = NotificationChannelWebhookSchema

export type NotificationChannel = Static<typeof NotificationChannelSchema>

export const NotificationChannelWebhookCreateRequestSchema = Type.Object(
  {
    type: Type.Literal('WEBHOOK', { description: 'Notification channel type.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'User friendly name of the channel.',
      examples: ['customer-webhook'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the channel is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    url: Type.String({
      description: 'Webhook URL where the notification is sent.',
      examples: ['https://example.com/webhook'],
    }),
    customHeaders: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Custom HTTP headers sent as part of the webhook request.',
      }),
    ),
    signingSecret: Type.Optional(
      Type.String({
        pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
        description:
          'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
        examples: ['whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8'],
      }),
    ),
  },
  {
    ref: 'NotificationChannelWebhookCreateRequest',
    description:
      'Request with input parameters for creating new notification channel with webhook type.',
  },
)

export type NotificationChannelWebhookCreateRequest = Static<
  typeof NotificationChannelWebhookCreateRequestSchema
>

export const NotificationChannelCreateRequestSchema = NotificationChannelWebhookCreateRequestSchema

export type NotificationChannelCreateRequest = Static<typeof NotificationChannelCreateRequestSchema>

export const NotificationChannelTypeSchema = Type.Literal('WEBHOOK', {
  ref: 'NotificationChannelType',
  description: 'Type of the notification channel.',
})

export type NotificationChannelType = Static<typeof NotificationChannelTypeSchema>

export const NotificationChannelMetaSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Identifies the notification channel.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    type: NotificationChannelTypeSchema,
  },
  {
    ref: 'NotificationChannelMeta',
    description: 'Metadata only fields of a notification channel.',
  },
)

export type NotificationChannelMeta = Static<typeof NotificationChannelMetaSchema>

export const NotificationChannelOrderBySchema = Type.Union(
  [Type.Literal('id'), Type.Literal('type'), Type.Literal('createdAt'), Type.Literal('updatedAt')],
  { ref: 'NotificationChannelOrderBy', description: 'Order by options for notification channels.' },
)

export type NotificationChannelOrderBy = Static<typeof NotificationChannelOrderBySchema>

export const NotificationChannelPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(NotificationChannelSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'NotificationChannelPaginatedResponse', description: 'Paginated response' },
)

export type NotificationChannelPaginatedResponse = Static<
  typeof NotificationChannelPaginatedResponseSchema
>

export const NotificationRuleBalanceThresholdValueTypeSchema = Type.Union(
  [
    Type.Literal('PERCENT'),
    Type.Literal('NUMBER'),
    Type.Literal('balance_value'),
    Type.Literal('usage_percentage'),
    Type.Literal('usage_value'),
  ],
  {
    ref: 'NotificationRuleBalanceThresholdValueType',
    description:
      'Type of the rule in the balance threshold specification:\n* `balance_value`: threshold defined by the remaining balance value based on usage and the total of grants in the current usage period\n* `usage_percentage`: threshold defined by the usage percentage compared to the total of grants in the current usage period\n* `usage_value`: threshold defined by the usage value in the current usage period\n* `NUMBER` (**deprecated**): see `usage_value`\n* `PERCENT` (**deprecated**): see `usage_percentage`',
  },
)

export type NotificationRuleBalanceThresholdValueType = Static<
  typeof NotificationRuleBalanceThresholdValueTypeSchema
>

export const NotificationRuleBalanceThresholdValueSchema = Type.Object(
  {
    value: Type.Number({ description: 'Value of the threshold.', examples: [100] }),
    type: NotificationRuleBalanceThresholdValueTypeSchema,
  },
  {
    ref: 'NotificationRuleBalanceThresholdValue',
    description: 'Threshold value with multiple supported types.',
  },
)

export type NotificationRuleBalanceThresholdValue = Static<
  typeof NotificationRuleBalanceThresholdValueSchema
>

export const NotificationRuleBalanceThresholdSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Identifies the notification rule.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    type: Type.Literal('entitlements.balance.threshold', {
      description: 'Notification rule type.',
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The user friendly name of the notification rule.',
      examples: ['Balance threshold reached'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the rule is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    channels: Type.Array(NotificationChannelMetaSchema, {
      description: 'List of notification channels the rule applies to.',
    }),
    annotations: Type.Optional(AnnotationsSchema),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    thresholds: Type.Array(NotificationRuleBalanceThresholdValueSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'List of thresholds the rule suppose to be triggered.',
    }),
    features: Type.Optional(
      Type.Array(FeatureMetaSchema, {
        minItems: 1,
        description: 'Optional field containing list of features the rule applies to.',
      }),
    ),
  },
  {
    ref: 'NotificationRuleBalanceThreshold',
    description: 'Notification rule with entitlements.balance.threshold type.',
  },
)

export type NotificationRuleBalanceThreshold = Static<typeof NotificationRuleBalanceThresholdSchema>

export const NotificationRuleEntitlementResetSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Identifies the notification rule.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    type: Type.Literal('entitlements.reset', { description: 'Notification rule type.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The user friendly name of the notification rule.',
      examples: ['Balance threshold reached'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the rule is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    channels: Type.Array(NotificationChannelMetaSchema, {
      description: 'List of notification channels the rule applies to.',
    }),
    annotations: Type.Optional(AnnotationsSchema),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    features: Type.Optional(
      Type.Array(FeatureMetaSchema, {
        minItems: 1,
        description: 'Optional field containing list of features the rule applies to.',
      }),
    ),
  },
  {
    ref: 'NotificationRuleEntitlementReset',
    description: 'Notification rule with entitlements.reset type.',
  },
)

export type NotificationRuleEntitlementReset = Static<typeof NotificationRuleEntitlementResetSchema>

export const NotificationRuleInvoiceCreatedSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Identifies the notification rule.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    type: Type.Literal('invoice.created', { description: 'Notification rule type.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The user friendly name of the notification rule.',
      examples: ['Balance threshold reached'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the rule is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    channels: Type.Array(NotificationChannelMetaSchema, {
      description: 'List of notification channels the rule applies to.',
    }),
    annotations: Type.Optional(AnnotationsSchema),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
  },
  {
    ref: 'NotificationRuleInvoiceCreated',
    description: 'Notification rule with invoice.created type.',
  },
)

export type NotificationRuleInvoiceCreated = Static<typeof NotificationRuleInvoiceCreatedSchema>

export const NotificationRuleInvoiceUpdatedSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Identifies the notification rule.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    type: Type.Literal('invoice.updated', { description: 'Notification rule type.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The user friendly name of the notification rule.',
      examples: ['Balance threshold reached'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the rule is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    channels: Type.Array(NotificationChannelMetaSchema, {
      description: 'List of notification channels the rule applies to.',
    }),
    annotations: Type.Optional(AnnotationsSchema),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
  },
  {
    ref: 'NotificationRuleInvoiceUpdated',
    description: 'Notification rule with invoice.updated type.',
  },
)

export type NotificationRuleInvoiceUpdated = Static<typeof NotificationRuleInvoiceUpdatedSchema>

export const NotificationRuleSchema = Type.Union(
  [
    Type.Intersect([
      NotificationRuleBalanceThresholdSchema,
      Type.Object({ type: Type.Literal('entitlements.balance.threshold') }),
    ]),
    Type.Intersect([
      NotificationRuleEntitlementResetSchema,
      Type.Object({ type: Type.Literal('entitlements.reset') }),
    ]),
    Type.Intersect([
      NotificationRuleInvoiceCreatedSchema,
      Type.Object({ type: Type.Literal('invoice.created') }),
    ]),
    Type.Intersect([
      NotificationRuleInvoiceUpdatedSchema,
      Type.Object({ type: Type.Literal('invoice.updated') }),
    ]),
  ],
  { ref: 'NotificationRule', description: 'Notification Rule.' },
)

export type NotificationRule = Static<typeof NotificationRuleSchema>

export const NotificationEventDeliveryStatusStateSchema = Type.Union(
  [
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('SENDING'),
    Type.Literal('PENDING'),
    Type.Literal('RESENDING'),
  ],
  {
    ref: 'NotificationEventDeliveryStatusState',
    description: 'The delivery state of the notification event to the channel.',
  },
)

export type NotificationEventDeliveryStatusState = Static<
  typeof NotificationEventDeliveryStatusStateSchema
>

export const NotificationEventDeliveryAttemptSchema = Type.Object(
  {
    state: NotificationEventDeliveryStatusStateSchema,
    response: EventDeliveryAttemptResponseSchema,
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp of the delivery attempt.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  },
  {
    ref: 'NotificationEventDeliveryAttempt',
    description: 'The delivery attempt of the notification event.',
  },
)

export type NotificationEventDeliveryAttempt = Static<typeof NotificationEventDeliveryAttemptSchema>

export const NotificationEventDeliveryStatusSchema = Type.Object(
  {
    state: NotificationEventDeliveryStatusStateSchema,
    reason: Type.String({
      description: 'The reason of the last deliverry state update.',
      examples: ['Failed to dispatch event due to provider error.'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the status was last updated in RFC 3339 format.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    channel: NotificationChannelMetaSchema,
    annotations: Type.Optional(AnnotationsSchema),
    nextAttempt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp of the next delivery attempt. If null it means there will be no more delivery attempts.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    attempts: Type.Array(NotificationEventDeliveryAttemptSchema, {
      description: 'List of delivery attempts.',
      readOnly: true,
    }),
  },
  {
    ref: 'NotificationEventDeliveryStatus',
    description: 'The delivery status of the notification event.',
  },
)

export type NotificationEventDeliveryStatus = Static<typeof NotificationEventDeliveryStatusSchema>

export const SubjectSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the subject.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    key: Type.String({
      description:
        'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
      examples: ['customer-db-id-123'],
    }),
    displayName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A human-readable display name for the subject.',
          examples: ['Customer Name'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
          description: 'Metadata for the subject.',
          examples: [{ hubspotId: '123456' }],
        }),
        Type.Null(),
      ]),
    ),
    currentPeriodStart: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start of the current period for the subject.',
        examples: ['2023-01-01T00:00:00Z'],
        deprecated: true,
      }),
    ),
    currentPeriodEnd: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end of the current period for the subject.',
        examples: ['2023-02-01T00:00:00Z'],
        deprecated: true,
      }),
    ),
    stripeCustomerId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The Stripe customer ID for the subject.',
          examples: ['cus_JMOlctsKV8'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Subject',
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
  },
)

export type Subject = Static<typeof SubjectSchema>

export const NotificationEventEntitlementValuePayloadBaseSchema = Type.Object(
  {
    entitlement: EntitlementMeteredSchema,
    feature: FeatureSchema,
    subject: SubjectSchema,
    value: EntitlementValueSchema,
    customer: Type.Optional(CustomerSchema),
  },
  {
    ref: 'NotificationEventEntitlementValuePayloadBase',
    description: 'Base data for any payload with entitlement entitlement value.',
  },
)

export type NotificationEventEntitlementValuePayloadBase = Static<
  typeof NotificationEventEntitlementValuePayloadBaseSchema
>

export const NotificationEventResetPayloadSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the notification event the payload belongs to.',
      examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
      readOnly: true,
    }),
    type: Type.Literal('entitlements.reset', {
      description: 'Type of the notification event.',
      readOnly: true,
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp when the notification event was created in RFC 3339 format.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    data: NotificationEventEntitlementValuePayloadBaseSchema,
  },
  {
    ref: 'NotificationEventResetPayload',
    description: 'Payload for notification event with `entitlements.reset` type.',
  },
)

export type NotificationEventResetPayload = Static<typeof NotificationEventResetPayloadSchema>

export const NotificationEventBalanceThresholdPayloadDataSchema = Type.Object(
  {
    entitlement: EntitlementMeteredSchema,
    feature: FeatureSchema,
    subject: SubjectSchema,
    value: EntitlementValueSchema,
    customer: Type.Optional(CustomerSchema),
    threshold: NotificationRuleBalanceThresholdValueSchema,
  },
  {
    ref: 'NotificationEventBalanceThresholdPayloadData',
    description:
      'Data of the payload for notification event with `entitlements.balance.threshold` type.',
  },
)

export type NotificationEventBalanceThresholdPayloadData = Static<
  typeof NotificationEventBalanceThresholdPayloadDataSchema
>

export const NotificationEventBalanceThresholdPayloadSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the notification event the payload belongs to.',
      examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
      readOnly: true,
    }),
    type: Type.Literal('entitlements.balance.threshold', {
      description: 'Type of the notification event.',
      readOnly: true,
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp when the notification event was created in RFC 3339 format.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    data: NotificationEventBalanceThresholdPayloadDataSchema,
  },
  {
    ref: 'NotificationEventBalanceThresholdPayload',
    description: 'Payload for notification event with `entitlements.balance.threshold` type.',
  },
)

export type NotificationEventBalanceThresholdPayload = Static<
  typeof NotificationEventBalanceThresholdPayloadSchema
>

export const NotificationEventInvoiceCreatedPayloadSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the notification event the payload belongs to.',
      examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
      readOnly: true,
    }),
    type: Type.Literal('invoice.created', {
      description: 'Type of the notification event.',
      readOnly: true,
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp when the notification event was created in RFC 3339 format.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    data: InvoiceSchema,
  },
  {
    ref: 'NotificationEventInvoiceCreatedPayload',
    description: 'Payload for notification event with `invoice.created` type.',
  },
)

export type NotificationEventInvoiceCreatedPayload = Static<
  typeof NotificationEventInvoiceCreatedPayloadSchema
>

export const NotificationEventInvoiceUpdatedPayloadSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the notification event the payload belongs to.',
      examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
      readOnly: true,
    }),
    type: Type.Literal('invoice.updated', {
      description: 'Type of the notification event.',
      readOnly: true,
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp when the notification event was created in RFC 3339 format.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    data: InvoiceSchema,
  },
  {
    ref: 'NotificationEventInvoiceUpdatedPayload',
    description: 'Payload for notification event with `invoice.updated` type.',
  },
)

export type NotificationEventInvoiceUpdatedPayload = Static<
  typeof NotificationEventInvoiceUpdatedPayloadSchema
>

export const NotificationEventPayloadSchema = Type.Union(
  [
    Type.Intersect([
      NotificationEventResetPayloadSchema,
      Type.Object({ type: Type.Literal('entitlements.reset') }),
    ]),
    Type.Intersect([
      NotificationEventBalanceThresholdPayloadSchema,
      Type.Object({ type: Type.Literal('entitlements.balance.threshold') }),
    ]),
    Type.Intersect([
      NotificationEventInvoiceCreatedPayloadSchema,
      Type.Object({ type: Type.Literal('invoice.created') }),
    ]),
    Type.Intersect([
      NotificationEventInvoiceUpdatedPayloadSchema,
      Type.Object({ type: Type.Literal('invoice.updated') }),
    ]),
  ],
  {
    ref: 'NotificationEventPayload',
    description: 'The delivery status of the notification event.',
  },
)

export type NotificationEventPayload = Static<typeof NotificationEventPayloadSchema>

export const NotificationEventSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier of the notification event.',
      examples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
      readOnly: true,
    }),
    type: NotificationEventTypeSchema,
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the notification event was created in RFC 3339 format.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    rule: NotificationRuleSchema,
    deliveryStatus: Type.Array(NotificationEventDeliveryStatusSchema, {
      description: 'The delivery status of the notification event.',
      readOnly: true,
    }),
    payload: NotificationEventPayloadSchema,
    annotations: Type.Optional(AnnotationsSchema),
  },
  { ref: 'NotificationEvent', description: 'Type of the notification event.' },
)

export type NotificationEvent = Static<typeof NotificationEventSchema>

export const NotificationEventOrderBySchema = Type.Union(
  [Type.Literal('id'), Type.Literal('createdAt')],
  { ref: 'NotificationEventOrderBy', description: 'Order by options for notification channels.' },
)

export type NotificationEventOrderBy = Static<typeof NotificationEventOrderBySchema>

export const NotificationEventPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(NotificationEventSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'NotificationEventPaginatedResponse', description: 'Paginated response' },
)

export type NotificationEventPaginatedResponse = Static<
  typeof NotificationEventPaginatedResponseSchema
>

export const NotificationEventResendRequestSchema = Type.Object(
  {
    channels: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
        { description: 'Notification channels to which the event should be re-sent.' },
      ),
    ),
  },
  {
    ref: 'NotificationEventResendRequest',
    description: 'A notification event that will be re-sent.',
  },
)

export type NotificationEventResendRequest = Static<typeof NotificationEventResendRequestSchema>

export const NotificationRuleBalanceThresholdCreateRequestSchema = Type.Object(
  {
    type: Type.Literal('entitlements.balance.threshold', {
      description: 'Notification rule type.',
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The user friendly name of the notification rule.',
      examples: ['Balance threshold reached'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the rule is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    thresholds: Type.Array(NotificationRuleBalanceThresholdValueSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'List of thresholds the rule suppose to be triggered.',
    }),
    channels: Type.Array(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
      { minItems: 1, description: 'List of notification channels the rule is applied to.' },
    ),
    features: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
          description:
            'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
        }),
        {
          minItems: 1,
          description:
            'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
        },
      ),
    ),
  },
  {
    ref: 'NotificationRuleBalanceThresholdCreateRequest',
    description:
      'Request with input parameters for creating new notification rule with entitlements.balance.threshold type.',
  },
)

export type NotificationRuleBalanceThresholdCreateRequest = Static<
  typeof NotificationRuleBalanceThresholdCreateRequestSchema
>

export const NotificationRuleEntitlementResetCreateRequestSchema = Type.Object(
  {
    type: Type.Literal('entitlements.reset', { description: 'Notification rule type.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The user friendly name of the notification rule.',
      examples: ['Balance threshold reached'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the rule is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    channels: Type.Array(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
      { minItems: 1, description: 'List of notification channels the rule is applied to.' },
    ),
    features: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
          description:
            'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
        }),
        {
          minItems: 1,
          description:
            'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
        },
      ),
    ),
  },
  {
    ref: 'NotificationRuleEntitlementResetCreateRequest',
    description:
      'Request with input parameters for creating new notification rule with entitlements.reset type.',
  },
)

export type NotificationRuleEntitlementResetCreateRequest = Static<
  typeof NotificationRuleEntitlementResetCreateRequestSchema
>

export const NotificationRuleInvoiceCreatedCreateRequestSchema = Type.Object(
  {
    type: Type.Literal('invoice.created', { description: 'Notification rule type.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The user friendly name of the notification rule.',
      examples: ['Balance threshold reached'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the rule is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    channels: Type.Array(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
      { minItems: 1, description: 'List of notification channels the rule is applied to.' },
    ),
  },
  {
    ref: 'NotificationRuleInvoiceCreatedCreateRequest',
    description:
      'Request with input parameters for creating new notification rule with invoice.created type.',
  },
)

export type NotificationRuleInvoiceCreatedCreateRequest = Static<
  typeof NotificationRuleInvoiceCreatedCreateRequestSchema
>

export const NotificationRuleInvoiceUpdatedCreateRequestSchema = Type.Object(
  {
    type: Type.Literal('invoice.updated', { description: 'Notification rule type.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'The user friendly name of the notification rule.',
      examples: ['Balance threshold reached'],
    }),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the rule is disabled or not.',
        examples: [true],
        default: false,
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    channels: Type.Array(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
      { minItems: 1, description: 'List of notification channels the rule is applied to.' },
    ),
  },
  {
    ref: 'NotificationRuleInvoiceUpdatedCreateRequest',
    description:
      'Request with input parameters for creating new notification rule with invoice.updated  type.',
  },
)

export type NotificationRuleInvoiceUpdatedCreateRequest = Static<
  typeof NotificationRuleInvoiceUpdatedCreateRequestSchema
>

export const NotificationRuleCreateRequestSchema = Type.Union(
  [
    Type.Intersect([
      NotificationRuleBalanceThresholdCreateRequestSchema,
      Type.Object({ type: Type.Literal('entitlements.balance.threshold') }),
    ]),
    Type.Intersect([
      NotificationRuleEntitlementResetCreateRequestSchema,
      Type.Object({ type: Type.Literal('entitlements.reset') }),
    ]),
    Type.Intersect([
      NotificationRuleInvoiceCreatedCreateRequestSchema,
      Type.Object({ type: Type.Literal('invoice.created') }),
    ]),
    Type.Intersect([
      NotificationRuleInvoiceUpdatedCreateRequestSchema,
      Type.Object({ type: Type.Literal('invoice.updated') }),
    ]),
  ],
  {
    ref: 'NotificationRuleCreateRequest',
    description: 'Union type for requests creating new notification rule with certain type.',
  },
)

export type NotificationRuleCreateRequest = Static<typeof NotificationRuleCreateRequestSchema>

export const NotificationRuleMetaSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'Identifies the notification rule.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      readOnly: true,
    }),
    type: NotificationEventTypeSchema,
  },
  { ref: 'NotificationRuleMeta', description: 'Metadata only fields of a notification channel.' },
)

export type NotificationRuleMeta = Static<typeof NotificationRuleMetaSchema>

export const NotificationRuleOrderBySchema = Type.Union(
  [Type.Literal('id'), Type.Literal('type'), Type.Literal('createdAt'), Type.Literal('updatedAt')],
  { ref: 'NotificationRuleOrderBy', description: 'Order by options for notification channels.' },
)

export type NotificationRuleOrderBy = Static<typeof NotificationRuleOrderBySchema>

export const NotificationRulePaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(NotificationRuleSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'NotificationRulePaginatedResponse', description: 'Paginated response' },
)

export type NotificationRulePaginatedResponse = Static<
  typeof NotificationRulePaginatedResponseSchema
>

export const OAuth2AuthorizationCodeGrantErrorTypeSchema = Type.Union(
  [
    Type.Literal('invalid_request'),
    Type.Literal('unauthorized_client'),
    Type.Literal('access_denied'),
    Type.Literal('unsupported_response_type'),
    Type.Literal('invalid_scope'),
    Type.Literal('server_error'),
    Type.Literal('temporarily_unavailable'),
  ],
  {
    ref: 'OAuth2AuthorizationCodeGrantErrorType',
    description: 'OAuth2 authorization code grant error types.',
  },
)

export type OAuth2AuthorizationCodeGrantErrorType = Static<
  typeof OAuth2AuthorizationCodeGrantErrorTypeSchema
>

export const PackagePriceSchema = Type.Object(
  {
    type: Type.Literal('package', { description: 'The type of the price.' }),
    amount: NumericSchema,
    quantityPerPackage: NumericSchema,
  },
  {
    ref: 'PackagePrice',
    description:
      'Package price.\n\nThe item is sold in packages. Each package contains quantityPerPackage items, the price of the\npackage is set in amount.\n\nThe total price of the usage will be enough packages that can accomodate all the usage.\n\nExamples (given a package size of 20, and an amount of $10):\n- if the quantity is 98, the price will be 5*$10=$50.\n- if the quantity is zero, the price will be 0*$10=$0, as even the first package is not purchased.\n- if the quantity is 20, the price will be 1*$10=$10, as the usage fits into the first package.\n- if the quantity is 20.1, the price will be 2*$10=$20, as the additional 0.1 usage (compared to the\nprevious example) requires a new package.',
  },
)

export type PackagePrice = Static<typeof PackagePriceSchema>

export const PaymentTermTypeSchema = Type.Union(
  [Type.Literal('due_date'), Type.Literal('instant')],
  {
    ref: 'PaymentTermType',
    description: 'PaymentTermType defines the type of terms to be applied.',
  },
)

export type PaymentTermType = Static<typeof PaymentTermTypeSchema>

export const PlanStatusSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('active'),
    Type.Literal('archived'),
    Type.Literal('scheduled'),
  ],
  { ref: 'PlanStatus', description: 'The status of a plan.' },
)

export type PlanStatus = Static<typeof PlanStatusSchema>

export const PlanSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A semi-unique identifier for the resource.',
    }),
    alignment: Type.Optional(AlignmentSchema),
    version: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Version of the plan. Incremented when the plan is updated.',
        readOnly: true,
        default: 1,
      }),
    ),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema], {
        default: 'USD',
        description: 'The currency code of the plan.',
      }),
    ),
    billingCadence: Type.String({
      description:
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      examples: ['P1M'],
    }),
    proRatingConfig: Type.Optional(
      Type.Intersect([ProRatingConfigSchema], {
        default: { enabled: true, mode: 'prorate_prices' },
        description: 'Default pro-rating configuration for subscriptions using this plan.',
      }),
    ),
    effectiveFrom: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the plan becomes effective. When not specified, the plan is a draft.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    effectiveTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the plan is no longer effective. When not specified, the plan is effective indefinitely.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    status: PlanStatusSchema,
    settlementMode: Type.Optional(
      Type.Intersect([BillingSettlementModeSchema], {
        default: 'credit_then_invoice',
        description:
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      }),
    ),
    phases: Type.Array(PlanPhaseSchema, {
      minItems: 1,
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
    validationErrors: Type.Union([
      Type.Array(ValidationErrorSchema, {
        description: 'List of validation errors.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Plan', description: 'Plans provide a template for subscriptions.' },
)

export type Plan = Static<typeof PlanSchema>

export const PlanAddonSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    metadata: Type.Optional(MetadataSchema),
    addon: AddonSchema,
    fromPlanPhase: Type.String({
      description: 'The key of the plan phase from the add-on becomes available for purchase.',
    }),
    maxQuantity: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      }),
    ),
    validationErrors: Type.Union([
      Type.Array(ValidationErrorSchema, {
        description: 'List of validation errors.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'PlanAddon',
    description: 'The PlanAddon describes the association between a plan and add-on.',
  },
)

export type PlanAddon = Static<typeof PlanAddonSchema>

export const PlanAddonCreateSchema = Type.Object(
  {
    metadata: Type.Optional(MetadataSchema),
    fromPlanPhase: Type.String({
      description: 'The key of the plan phase from the add-on becomes available for purchase.',
    }),
    maxQuantity: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      }),
    ),
    addonId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The add-on unique identifier in ULID format.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  },
  { ref: 'PlanAddonCreate', description: 'A plan add-on assignment create request.' },
)

export type PlanAddonCreate = Static<typeof PlanAddonCreateSchema>

export const PlanAddonOrderBySchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('key'),
    Type.Literal('version'),
    Type.Literal('created_at'),
    Type.Literal('updated_at'),
  ],
  { ref: 'PlanAddonOrderBy', description: 'Order by options for plan add-on assignments.' },
)

export type PlanAddonOrderBy = Static<typeof PlanAddonOrderBySchema>

export const PlanAddonPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(PlanAddonSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'PlanAddonPaginatedResponse', description: 'Paginated response' },
)

export type PlanAddonPaginatedResponse = Static<typeof PlanAddonPaginatedResponseSchema>

export const PlanAddonReplaceUpdateSchema = Type.Object(
  {
    metadata: Type.Optional(MetadataSchema),
    fromPlanPhase: Type.String({
      description: 'The key of the plan phase from the add-on becomes available for purchase.',
    }),
    maxQuantity: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      }),
    ),
  },
  { ref: 'PlanAddonReplaceUpdate', description: 'Resource update operation model.' },
)

export type PlanAddonReplaceUpdate = Static<typeof PlanAddonReplaceUpdateSchema>

export const PlanCreateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A semi-unique identifier for the resource.',
    }),
    alignment: Type.Optional(AlignmentSchema),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema], {
        default: 'USD',
        description: 'The currency code of the plan.',
      }),
    ),
    billingCadence: Type.String({
      description:
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      examples: ['P1M'],
    }),
    proRatingConfig: Type.Optional(
      Type.Intersect([ProRatingConfigSchema], {
        default: { enabled: true, mode: 'prorate_prices' },
        description: 'Default pro-rating configuration for subscriptions using this plan.',
      }),
    ),
    settlementMode: Type.Optional(
      Type.Intersect([BillingSettlementModeSchema], {
        default: 'credit_then_invoice',
        description:
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      }),
    ),
    phases: Type.Array(PlanPhaseSchema, {
      minItems: 1,
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
  },
  { ref: 'PlanCreate', description: 'Resource create operation model.' },
)

export type PlanCreate = Static<typeof PlanCreateSchema>

export const PlanOrderBySchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('key'),
    Type.Literal('version'),
    Type.Literal('created_at'),
    Type.Literal('updated_at'),
  ],
  { ref: 'PlanOrderBy', description: 'Order by options for plans.' },
)

export type PlanOrderBy = Static<typeof PlanOrderBySchema>

export const PlanPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(PlanSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'PlanPaginatedResponse', description: 'Paginated response' },
)

export type PlanPaginatedResponse = Static<typeof PlanPaginatedResponseSchema>

export const PlanReferenceInputSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The plan key.',
    }),
    version: Type.Optional(Type.Integer({ description: 'The plan version.' })),
  },
  {
    ref: 'PlanReferenceInput',
    description: 'References an exact plan defaulting to the current active version.',
  },
)

export type PlanReferenceInput = Static<typeof PlanReferenceInputSchema>

export const PlanReplaceUpdateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    alignment: Type.Optional(AlignmentSchema),
    billingCadence: Type.String({
      description:
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      examples: ['P1M'],
    }),
    proRatingConfig: Type.Optional(
      Type.Intersect([ProRatingConfigSchema], {
        default: { enabled: true, mode: 'prorate_prices' },
        description: 'Default pro-rating configuration for subscriptions using this plan.',
      }),
    ),
    settlementMode: Type.Optional(
      Type.Intersect([BillingSettlementModeSchema], {
        default: 'credit_then_invoice',
        description:
          'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
      }),
    ),
    phases: Type.Array(PlanPhaseSchema, {
      minItems: 1,
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
  },
  { ref: 'PlanReplaceUpdate', description: 'Resource update operation model.' },
)

export type PlanReplaceUpdate = Static<typeof PlanReplaceUpdateSchema>

export const PlanSubscriptionChangeSchema = Type.Object(
  {
    timing: SubscriptionTimingSchema,
    alignment: Type.Optional(AlignmentSchema),
    metadata: Type.Optional(MetadataSchema),
    plan: PlanReferenceInputSchema,
    startingPhase: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the Subscription. If not provided the plan name is used.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description for the Subscription.' })),
    billingAnchor: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    settlementMode: Type.Optional(BillingSettlementModeSchema),
    costBasisMode: Type.Optional(
      Type.Intersect([SubscriptionCostBasisModeSchema], {
        default: 'dynamic',
        description:
          'Controls how custom-currency cost bases are selected for the new subscription.',
      }),
    ),
  },
  { ref: 'PlanSubscriptionChange', description: 'Change subscription based on plan.' },
)

export type PlanSubscriptionChange = Static<typeof PlanSubscriptionChangeSchema>

export const PlanSubscriptionCreateSchema = Type.Object(
  {
    alignment: Type.Optional(AlignmentSchema),
    metadata: Type.Optional(MetadataSchema),
    plan: PlanReferenceInputSchema,
    startingPhase: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the Subscription. If not provided the plan name is used.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description for the Subscription.' })),
    settlementMode: Type.Optional(BillingSettlementModeSchema),
    costBasisMode: Type.Optional(
      Type.Intersect([SubscriptionCostBasisModeSchema], {
        default: 'dynamic',
        description:
          'Controls how custom-currency cost bases are selected for the new subscription.',
      }),
    ),
    timing: Type.Optional(
      Type.Intersect([SubscriptionTimingSchema], {
        default: 'immediate',
        description:
          'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
      }),
    ),
    customerId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description:
          'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    customerKey: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'The key of the customer. Provide either the key or ID.',
      }),
    ),
    billingAnchor: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    billingStartsAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
  },
  { ref: 'PlanSubscriptionCreate', description: 'Create subscription based on plan.' },
)

export type PlanSubscriptionCreate = Static<typeof PlanSubscriptionCreateSchema>

export const PortalTokenSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        readOnly: true,
      }),
    ),
    subject: Type.String({ examples: ['customer-1'] }),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    expired: Type.Optional(Type.Boolean({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    token: Type.Optional(
      Type.String({
        description: 'The token is only returned at creation.',
        examples: [
          'om_portal_IAnD3PpWW2A2Wr8m9jfzeHlGX8xmCXwG.y5q4S-AWqFu6qjfaFz0zQq4Ez28RsnyVwJffX5qxMvo',
        ],
        readOnly: true,
      }),
    ),
    allowedMeterSlugs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional, if defined only the specified meters will be allowed.',
        examples: [['tokens_total']],
      }),
    ),
  },
  {
    ref: 'PortalToken',
    description:
      "A consumer portal token.\n\nValidator doesn't obey required for readOnly properties\nSee: https://github.com/stoplightio/spectral/issues/1274",
  },
)

export type PortalToken = Static<typeof PortalTokenSchema>

export const PreconditionFailedProblemResponseSchema = UnexpectedProblemResponseSchema

export type PreconditionFailedProblemResponse = Static<
  typeof PreconditionFailedProblemResponseSchema
>

export const TieredPriceSchema = Type.Object(
  {
    type: Type.Literal('tiered', {
      description: 'The type of the price.\n\nOne of: flat, unit, or tiered.',
    }),
    mode: TieredPriceModeSchema,
    tiers: Type.Array(PriceTierSchema, {
      minItems: 1,
      description:
        'The tiers of the tiered price.\nAt least one price component is required in each tier.',
    }),
  },
  { ref: 'TieredPrice', description: 'Tiered price.' },
)

export type TieredPrice = Static<typeof TieredPriceSchema>

export const PriceSchema = Type.Union(
  [
    Type.Intersect([FlatPriceSchema, Type.Object({ type: Type.Literal('flat') })]),
    Type.Intersect([UnitPriceSchema, Type.Object({ type: Type.Literal('unit') })]),
    Type.Intersect([TieredPriceSchema, Type.Object({ type: Type.Literal('tiered') })]),
    Type.Intersect([DynamicPriceSchema, Type.Object({ type: Type.Literal('dynamic') })]),
    Type.Intersect([PackagePriceSchema, Type.Object({ type: Type.Literal('package') })]),
  ],
  { ref: 'Price', description: 'Price.\nOne of: flat, unit, or tiered.' },
)

export type Price = Static<typeof PriceSchema>

export const PriceTypeSchema = Type.Union(
  [
    Type.Literal('flat'),
    Type.Literal('unit'),
    Type.Literal('tiered'),
    Type.Literal('dynamic'),
    Type.Literal('package'),
  ],
  { ref: 'PriceType', description: 'The type of the price.' },
)

export type PriceType = Static<typeof PriceTypeSchema>

export const ProgressSchema = Type.Object(
  {
    success: Type.Integer({ description: 'Success is the number of items that succeeded' }),
    failed: Type.Integer({ description: 'Failed is the number of items that failed' }),
    total: Type.Integer({ description: 'The total number of items to process' }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The time the progress was last updated',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
  },
  { ref: 'Progress', description: 'Progress describes a progress of a task.' },
)

export type Progress = Static<typeof ProgressSchema>

export const RateCardTypeSchema = Type.Union(
  [Type.Literal('flat_fee'), Type.Literal('usage_based')],
  { ref: 'RateCardType', description: 'The type of the rate card.' },
)

export type RateCardType = Static<typeof RateCardTypeSchema>

export const ResetEntitlementUsageInputSchema = Type.Object(
  {
    effectiveAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    retainAnchor: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
      }),
    ),
    preserveOverage: Type.Optional(
      Type.Boolean({
        description:
          "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
      }),
    ),
  },
  { ref: 'ResetEntitlementUsageInput', description: 'Reset parameters' },
)

export type ResetEntitlementUsageInput = Static<typeof ResetEntitlementUsageInputSchema>

export const ServiceUnavailableProblemResponseSchema = UnexpectedProblemResponseSchema

export type ServiceUnavailableProblemResponse = Static<
  typeof ServiceUnavailableProblemResponseSchema
>

export const SortOrderSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'SortOrder',
  description: 'The order direction.',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const SpendCommitmentsSchema = Type.Object(
  { minimumAmount: Type.Optional(NumericSchema), maximumAmount: Type.Optional(NumericSchema) },
  {
    ref: 'SpendCommitments',
    description:
      'Spending commitments.\nThe customer is committed to spend at least the minimum amount and at most the maximum amount.',
  },
)

export type SpendCommitments = Static<typeof SpendCommitmentsSchema>

export const StripeAPIKeyInputSchema = Type.Object(
  { secretAPIKey: Type.String() },
  {
    ref: 'StripeAPIKeyInput',
    description: 'The Stripe API key input.\nUsed to authenticate with the Stripe API.',
  },
)

export type StripeAPIKeyInput = Static<typeof StripeAPIKeyInputSchema>

export const StripeCustomerAppDataBaseSchema = Type.Object(
  {
    stripeCustomerId: Type.String({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: Type.Optional(
      Type.String({ description: 'The Stripe default payment method ID.' }),
    ),
  },
  { ref: 'StripeCustomerAppDataBase', description: 'Stripe Customer App Data Base.' },
)

export type StripeCustomerAppDataBase = Static<typeof StripeCustomerAppDataBaseSchema>

export const StripeCustomerPortalSessionSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The ID of the customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-id',
    }),
    stripeCustomerId: Type.String({ description: 'The ID of the stripe customer.' }),
    configurationId: Type.String({
      description:
        'Configuration used to customize the customer portal.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-configuration',
    }),
    livemode: Type.Boolean({
      description:
        'Livemode.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-livemode',
    }),
    createdAt: Type.String({
      format: 'date-time',
      description:
        'Created at.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-created',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    returnUrl: Type.String({
      description:
        'Return URL.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-return_url',
    }),
    locale: Type.String({
      description:
        'Status.\n  /**\nThe IETF language tag of the locale customer portal is displayed in.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-locale',
    }),
    url: Type.String({
      description:
        '/**\nThe ID of the customer.The URL to redirect the customer to after they have completed\ntheir requested actions.',
    }),
  },
  {
    ref: 'StripeCustomerPortalSession',
    description:
      'Stripe customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object',
  },
)

export type StripeCustomerPortalSession = Static<typeof StripeCustomerPortalSessionSchema>

export const StripeWebhookEventSchema = Type.Object(
  {
    id: Type.String({ description: 'The event ID.' }),
    type: Type.String({ description: 'The event type.' }),
    livemode: Type.Boolean({ description: 'Live mode.' }),
    created: Type.Integer({ description: 'The event created timestamp.' }),
    data: Type.Object({ object: Type.Any() }, { description: 'The event data.' }),
  },
  { ref: 'StripeWebhookEvent', description: 'Stripe webhook event.' },
)

export type StripeWebhookEvent = Static<typeof StripeWebhookEventSchema>

export const StripeWebhookResponseSchema = Type.Object(
  {
    namespaceId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    appId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    customerId: Type.Optional(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
    message: Type.Optional(Type.String()),
  },
  { ref: 'StripeWebhookResponse', description: 'Stripe webhook response.' },
)

export type StripeWebhookResponse = Static<typeof StripeWebhookResponseSchema>

export const SubjectUpsertSchema = Type.Object(
  {
    key: Type.String({
      description:
        'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
      examples: ['customer-db-id-123'],
    }),
    displayName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A human-readable display name for the subject.',
          examples: ['Customer Name'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
          description: 'Metadata for the subject.',
          examples: [{ hubspotId: '123456' }],
        }),
        Type.Null(),
      ]),
    ),
    currentPeriodStart: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start of the current period for the subject.',
        examples: ['2023-01-01T00:00:00Z'],
        deprecated: true,
      }),
    ),
    currentPeriodEnd: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end of the current period for the subject.',
        examples: ['2023-02-01T00:00:00Z'],
        deprecated: true,
      }),
    ),
    stripeCustomerId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The Stripe customer ID for the subject.',
          examples: ['cus_JMOlctsKV8'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SubjectUpsert',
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
  },
)

export type SubjectUpsert = Static<typeof SubjectUpsertSchema>

export const SubscriptionAddonTimelineSegmentSchema = Type.Object(
  {
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    quantity: Type.Integer({
      minimum: 0,
      description: 'The quantity of the add-on for the given period.',
      examples: [1],
      readOnly: true,
    }),
  },
  { ref: 'SubscriptionAddonTimelineSegment', description: 'A subscription add-on event.' },
)

export type SubscriptionAddonTimelineSegment = Static<typeof SubscriptionAddonTimelineSegmentSchema>

export const SubscriptionAddonRateCardSchema = Type.Object(
  {
    rateCard: RateCardSchema,
    affectedSubscriptionItemIds: Type.Array(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
      {
        description: 'The IDs of the subscription items that this rate card belongs to.',
        readOnly: true,
      },
    ),
  },
  { ref: 'SubscriptionAddonRateCard', description: 'A rate card for a subscription add-on.' },
)

export type SubscriptionAddonRateCard = Static<typeof SubscriptionAddonRateCardSchema>

export const SubscriptionAddonSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    addon: Type.Object(
      {
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          description: 'The ID of the add-on.',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
        key: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
          minLength: 1,
          maxLength: 64,
          description: 'A semi-unique identifier for the resource.',
          readOnly: true,
        }),
        version: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'The version of the Add-on which templates this instance.',
            readOnly: true,
            default: 1,
          }),
        ),
        instanceType: AddonInstanceTypeSchema,
      },
      { description: 'Partially populated add-on properties.' },
    ),
    quantityAt: Type.String({
      format: 'date-time',
      description: 'For which point in time the quantity was resolved to.',
      examples: ['2025-01-05T00:00:00Z'],
      readOnly: true,
    }),
    quantity: Type.Integer({
      minimum: 0,
      description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
      examples: [1],
    }),
    timeline: Type.Array(SubscriptionAddonTimelineSegmentSchema, {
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
    subscriptionId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The ID of the subscription.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    rateCards: Type.Array(SubscriptionAddonRateCardSchema, {
      description: 'The rate cards of the add-on.',
      readOnly: true,
    }),
  },
  {
    ref: 'SubscriptionAddon',
    description:
      'A subscription add-on, represents concrete instances of an add-on for a given subscription.',
  },
)

export type SubscriptionAddon = Static<typeof SubscriptionAddonSchema>

export const SubscriptionAddonCreateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    quantity: Type.Integer({
      minimum: 0,
      description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
      examples: [1],
    }),
    timing: SubscriptionTimingSchema,
    addon: Type.Object(
      {
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          description: 'The ID of the add-on.',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      },
      { description: 'The add-on to create.' },
    ),
  },
  { ref: 'SubscriptionAddonCreate', description: 'A subscription add-on create body.' },
)

export type SubscriptionAddonCreate = Static<typeof SubscriptionAddonCreateSchema>

export const SubscriptionAddonUpdateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'Human-readable name for the resource. Between 1 and 256 characters.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    quantity: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
        examples: [1],
      }),
    ),
    timing: Type.Optional(SubscriptionTimingSchema),
  },
  { ref: 'SubscriptionAddonUpdate', description: 'Resource create or update operation model.' },
)

export type SubscriptionAddonUpdate = Static<typeof SubscriptionAddonUpdateSchema>

export const SubscriptionAlignmentSchema = Type.Object(
  {
    billablesMustAlign: Type.Optional(
      Type.Boolean({
        description:
          "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
        deprecated: true,
      }),
    ),
    currentAlignedBillingPeriod: Type.Optional(PeriodSchema),
  },
  {
    ref: 'SubscriptionAlignment',
    description: 'Alignment details enriched with the current billing period.',
  },
)

export type SubscriptionAlignment = Static<typeof SubscriptionAlignmentSchema>

export const SubscriptionErrorExtensionsSchema = Type.Object(
  { validationErrors: Type.Array(ErrorExtensionSchema) },
  {
    ref: 'SubscriptionErrorExtensions',
    description: 'Error extensions for the Subscription Errors.',
  },
)

export type SubscriptionErrorExtensions = Static<typeof SubscriptionErrorExtensionsSchema>

export const SubscriptionBadRequestErrorResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Type contains a URI that identifies the problem type.',
        examples: ['about:blank'],
        default: 'about:blank',
      }),
    ),
    title: Type.String({
      description: 'A a short, human-readable summary of the problem type.',
      examples: ['Bad Request'],
    }),
    status: Type.Optional(
      Type.Integer({
        minimum: 400,
        maximum: 599,
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        examples: [400],
      }),
    ),
    detail: Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
      examples: ['The request body must be a JSON object.'],
    }),
    instance: Type.String({
      format: 'uri',
      description: 'A URI reference that identifies the specific occurrence of the problem.',
      examples: ['urn:request:local/JMOlctsKV8-000001'],
    }),
    extensions: Type.Optional(SubscriptionErrorExtensionsSchema),
  },
  {
    ref: 'SubscriptionBadRequestErrorResponse',
    description:
      'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
  },
)

export type SubscriptionBadRequestErrorResponse = Static<
  typeof SubscriptionBadRequestErrorResponseSchema
>

export const SubscriptionChangeSchema = Type.Union(
  [PlanSubscriptionChangeSchema, CustomSubscriptionChangeSchema],
  { ref: 'SubscriptionChange', description: 'Change a subscription.' },
)

export type SubscriptionChange = Static<typeof SubscriptionChangeSchema>

export const SubscriptionItemIncludedSchema = Type.Object(
  { feature: FeatureSchema, entitlement: Type.Optional(EntitlementSchema) },
  {
    ref: 'SubscriptionItemIncluded',
    description: 'Included contents like Entitlement, or the Feature.',
  },
)

export type SubscriptionItemIncluded = Static<typeof SubscriptionItemIncludedSchema>

export const SubscriptionItemSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description:
        'The identifier of the RateCard.\nSubscriptionItem/RateCard can be identified, it has a reference:\n\n1. If a Feature is associated with the SubscriptionItem, it is identified by the Feature\n1.1 It can be an ID reference, for an exact version of the Feature (Features can change across versions)\n1.2 It can be a Key reference, which always refers to the latest (active or inactive) version of a Feature\n\n2. If a Feature is not associated with the SubscriptionItem, it is referenced by the Price\n\nWe say "referenced by the Price" regardless of how a price itself is referenced, it colloquially makes sense to say "paying the same price for the same thing". In practice this should be derived from what\'s printed on the invoice line-item.',
    }),
    currency: Type.Optional(CurrencyCodeOrCustomSchema),
    featureKey: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: "The feature's key (if present).",
      }),
    ),
    billingCadence: Type.Union([
      Type.String({
        description:
          'The billing cadence of the rate card.\nWhen null, the rate card is a one-time purchase.',
      }),
      Type.Null(),
    ]),
    price: Type.Union([RateCardUsageBasedPriceSchema, Type.Null()]),
    discounts: Type.Optional(DiscountsSchema),
    included: Type.Optional(SubscriptionItemIncludedSchema),
    taxConfig: Type.Optional(TaxConfigSchema),
  },
  {
    ref: 'SubscriptionItem',
    description:
      'The actual contents of the Subscription, what the user gets, what they pay, etc...',
  },
)

export type SubscriptionItem = Static<typeof SubscriptionItemSchema>

export const SubscriptionPhaseExpandedSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A locally unique identifier for the resource.',
    }),
    discounts: Type.Optional(DiscountsSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The time from which the phase is active.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The until which the Phase is active.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    items: Type.Array(SubscriptionItemSchema, {
      description:
        'The items of the phase. The structure is flattened to better conform to the Plan API.\nThe timelines are flattened according to the following rules:\n- for the current phase, the `items` contains only the active item for each key\n- for past phases, the `items` contains only the last item for each key\n- for future phases, the `items` contains only the first version of the item for each key',
    }),
    itemTimelines: Type.Record(Type.String(), Type.Array(SubscriptionItemSchema), {
      description:
        'Includes all versions of the items on each key, including all edits, scheduled changes, etc...',
    }),
  },
  { ref: 'SubscriptionPhaseExpanded', description: 'Expanded subscription phase' },
)

export type SubscriptionPhaseExpanded = Static<typeof SubscriptionPhaseExpandedSchema>

export const SubscriptionExpandedSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The cadence start of the resource.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The cadence end of the resource.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
    annotations: Type.Optional(AnnotationsSchema),
    status: SubscriptionStatusSchema,
    customerId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The customer ID of the subscription.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    plan: Type.Optional(PlanReferenceSchema),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema], {
        default: 'USD',
        description: 'The fiat currency in which the subscription is invoiced.',
      }),
    ),
    costBasisMode: Type.Optional(
      Type.Intersect([SubscriptionCostBasisModeSchema], {
        default: 'dynamic',
        description:
          'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
        readOnly: true,
      }),
    ),
    costBasisPins: Type.Array(SubscriptionCostBasisPinSchema, {
      description: 'Cost bases pinned to custom-currency pairs for this subscription.',
      readOnly: true,
    }),
    billingCadence: Type.String({
      description:
        'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
      examples: ['P1M'],
      readOnly: true,
    }),
    proRatingConfig: Type.Optional(
      Type.Intersect([ProRatingConfigSchema], {
        default: { enabled: true, mode: 'prorate_prices' },
        description: 'The pro-rating configuration for the subscriptions.',
        readOnly: true,
      }),
    ),
    billingAnchor: Type.String({
      format: 'date-time',
      description: 'The normalizedbilling anchor of the subscription.',
      examples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    billingStartsAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
        examples: ['2023-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    settlementMode: Type.Optional(
      Type.Intersect([BillingSettlementModeSchema], {
        default: 'credit_then_invoice',
        description:
          'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
        readOnly: true,
      }),
    ),
    alignment: Type.Optional(SubscriptionAlignmentSchema),
    phases: Type.Array(SubscriptionPhaseExpandedSchema, {
      description: 'The phases of the subscription.',
    }),
  },
  { ref: 'SubscriptionExpanded', description: 'Expanded subscription' },
)

export type SubscriptionExpanded = Static<typeof SubscriptionExpandedSchema>

export const SubscriptionChangeResponseBodySchema = Type.Object(
  { current: SubscriptionSchema, next: SubscriptionExpandedSchema },
  { ref: 'SubscriptionChangeResponseBody', description: 'Response body for subscription change.' },
)

export type SubscriptionChangeResponseBody = Static<typeof SubscriptionChangeResponseBodySchema>

export const SubscriptionConflictErrorResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Type contains a URI that identifies the problem type.',
        examples: ['about:blank'],
        default: 'about:blank',
      }),
    ),
    title: Type.String({
      description: 'A a short, human-readable summary of the problem type.',
      examples: ['Bad Request'],
    }),
    status: Type.Optional(
      Type.Integer({
        minimum: 400,
        maximum: 599,
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        examples: [400],
      }),
    ),
    detail: Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
      examples: ['The request body must be a JSON object.'],
    }),
    instance: Type.String({
      format: 'uri',
      description: 'A URI reference that identifies the specific occurrence of the problem.',
      examples: ['urn:request:local/JMOlctsKV8-000001'],
    }),
    extensions: Type.Optional(SubscriptionErrorExtensionsSchema),
  },
  {
    ref: 'SubscriptionConflictErrorResponse',
    description:
      'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
  },
)

export type SubscriptionConflictErrorResponse = Static<
  typeof SubscriptionConflictErrorResponseSchema
>

export const SubscriptionCreateSchema = Type.Union(
  [PlanSubscriptionCreateSchema, CustomSubscriptionCreateSchema],
  { ref: 'SubscriptionCreate', description: 'Create a subscription.' },
)

export type SubscriptionCreate = Static<typeof SubscriptionCreateSchema>

export const SubscriptionEditOperationSchema = Type.Union(
  [
    Type.Intersect([EditSubscriptionAddItemSchema, Type.Object({ op: Type.Literal('add_item') })]),
    Type.Intersect([
      EditSubscriptionRemoveItemSchema,
      Type.Object({ op: Type.Literal('remove_item') }),
    ]),
    Type.Intersect([
      EditSubscriptionAddPhaseSchema,
      Type.Object({ op: Type.Literal('add_phase') }),
    ]),
    Type.Intersect([
      EditSubscriptionRemovePhaseSchema,
      Type.Object({ op: Type.Literal('remove_phase') }),
    ]),
    Type.Intersect([
      EditSubscriptionStretchPhaseSchema,
      Type.Object({ op: Type.Literal('stretch_phase') }),
    ]),
    Type.Intersect([
      EditSubscriptionUnscheduleEditSchema,
      Type.Object({ op: Type.Literal('unschedule_edit') }),
    ]),
  ],
  {
    ref: 'SubscriptionEditOperation',
    description: 'The operation to be performed on the subscription.',
  },
)

export type SubscriptionEditOperation = Static<typeof SubscriptionEditOperationSchema>

export const SubscriptionEditSchema = Type.Object(
  {
    customizations: Type.Array(SubscriptionEditOperationSchema, {
      maxItems: 100,
      description:
        'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
    }),
    timing: Type.Optional(SubscriptionTimingSchema),
  },
  { ref: 'SubscriptionEdit', description: 'Subscription edit input.' },
)

export type SubscriptionEdit = Static<typeof SubscriptionEditSchema>

export const SubscriptionPaginatedResponseSchema = Type.Object(
  {
    totalCount: Type.Integer({ description: 'The total number of items.', examples: [500] }),
    page: Type.Integer({ description: 'The page index.', examples: [1] }),
    pageSize: Type.Integer({
      description: 'The maximum number of items per page.',
      examples: [100],
    }),
    items: Type.Array(SubscriptionSchema, { description: 'The items in the current page.' }),
  },
  { ref: 'SubscriptionPaginatedResponse', description: 'Paginated response' },
)

export type SubscriptionPaginatedResponse = Static<typeof SubscriptionPaginatedResponseSchema>

export const SubscriptionPhaseSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'A unique identifier for the resource.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: Type.Optional(Type.Union([MetadataSchema, Type.Null()])),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was created.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the resource was last updated.',
      examples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the resource was permanently deleted.',
        examples: ['2024-01-01T01:01:01.001Z'],
        readOnly: true,
      }),
    ),
    key: Type.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A locally unique identifier for the resource.',
    }),
    discounts: Type.Optional(DiscountsSchema),
    activeFrom: Type.String({
      format: 'date-time',
      description: 'The time from which the phase is active.',
      examples: ['2023-01-01T01:01:01.001Z'],
    }),
    activeTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The until which the Phase is active.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
  },
  { ref: 'SubscriptionPhase', description: 'Subscription phase, analogous to plan phases.' },
)

export type SubscriptionPhase = Static<typeof SubscriptionPhaseSchema>

export const ULIDOrExternalKeySchema = Type.Union(
  [
    Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'ExternalKey is a looser version of key.',
    }),
  ],
  {
    ref: 'ULIDOrExternalKey',
    description:
      'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
  },
)

export type ULIDOrExternalKey = Static<typeof ULIDOrExternalKeySchema>

export const UnauthorizedProblemResponseSchema = UnexpectedProblemResponseSchema

export type UnauthorizedProblemResponse = Static<typeof UnauthorizedProblemResponseSchema>

export const ValidationErrorProblemResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Type contains a URI that identifies the problem type.',
        examples: ['about:blank'],
        default: 'about:blank',
      }),
    ),
    title: Type.String({
      description: 'A a short, human-readable summary of the problem type.',
      examples: ['Bad Request'],
    }),
    status: Type.Optional(
      Type.Integer({
        minimum: 400,
        maximum: 599,
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        examples: [400],
      }),
    ),
    detail: Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
      examples: ['The request body must be a JSON object.'],
    }),
    instance: Type.String({
      format: 'uri',
      description: 'A URI reference that identifies the specific occurrence of the problem.',
      examples: ['urn:request:local/JMOlctsKV8-000001'],
    }),
    extensions: Type.Optional(
      Type.Object(
        { validationErrors: Type.Optional(Type.Array(ValidationErrorSchema)) },
        { description: 'Validation issues.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ValidationErrorProblemResponse',
    description: 'A BadRequestError with a validationErrors extension.',
  },
)

export type ValidationErrorProblemResponse = Static<typeof ValidationErrorProblemResponseSchema>

export const VoidInvoiceLineDiscardActionSchema = Type.Object(
  { type: Type.Literal('discard', { description: 'The action to take on the line item.' }) },
  {
    ref: 'VoidInvoiceLineDiscardAction',
    description:
      'VoidInvoiceLineDiscardAction describes how to handle the voidied line item in the invoice.',
  },
)

export type VoidInvoiceLineDiscardAction = Static<typeof VoidInvoiceLineDiscardActionSchema>

export const VoidInvoiceLinePendingActionCreateSchema = Type.Object(
  {
    type: Type.Literal('pending', { description: 'The action to take on the line item.' }),
    nextInvoiceAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
  },
  {
    ref: 'VoidInvoiceLinePendingActionCreate',
    description:
      'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
  },
)

export type VoidInvoiceLinePendingActionCreate = Static<
  typeof VoidInvoiceLinePendingActionCreateSchema
>

export const VoidInvoiceLineActionCreateSchema = Type.Union(
  [
    Type.Intersect([
      VoidInvoiceLineDiscardActionSchema,
      Type.Object({ type: Type.Literal('discard') }),
    ]),
    Type.Intersect([
      VoidInvoiceLinePendingActionCreateSchema,
      Type.Object({ type: Type.Literal('pending') }),
    ]),
  ],
  {
    ref: 'VoidInvoiceLineActionCreate',
    description:
      'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  },
)

export type VoidInvoiceLineActionCreate = Static<typeof VoidInvoiceLineActionCreateSchema>

export const VoidInvoiceActionCreateSchema = Type.Object(
  { percentage: PercentageSchema, action: VoidInvoiceLineActionCreateSchema },
  {
    ref: 'VoidInvoiceActionCreate',
    description: 'InvoiceVoidAction describes how to handle the voided line items.',
  },
)

export type VoidInvoiceActionCreate = Static<typeof VoidInvoiceActionCreateSchema>

export const VoidInvoiceLinePendingActionCreateItemSchema = Type.Object(
  {
    type: Type.Literal('pending', { description: 'The action to take on the line item.' }),
    nextInvoiceAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
        examples: ['2023-01-01T01:01:01.001Z'],
      }),
    ),
  },
  {
    ref: 'VoidInvoiceLinePendingActionCreateItem',
    description:
      'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
  },
)

export type VoidInvoiceLinePendingActionCreateItem = Static<
  typeof VoidInvoiceLinePendingActionCreateItemSchema
>

export const VoidInvoiceLineActionCreateItemSchema = Type.Union(
  [
    Type.Intersect([
      VoidInvoiceLineDiscardActionSchema,
      Type.Object({ type: Type.Literal('discard') }),
    ]),
    Type.Intersect([
      VoidInvoiceLinePendingActionCreateItemSchema,
      Type.Object({ type: Type.Literal('pending') }),
    ]),
  ],
  {
    ref: 'VoidInvoiceLineActionCreateItem',
    description:
      'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  },
)

export type VoidInvoiceLineActionCreateItem = Static<typeof VoidInvoiceLineActionCreateItemSchema>

export const VoidInvoiceActionCreateItemSchema = Type.Object(
  { percentage: PercentageSchema, action: VoidInvoiceLineActionCreateItemSchema },
  {
    ref: 'VoidInvoiceActionCreateItem',
    description: 'InvoiceVoidAction describes how to handle the voided line items.',
  },
)

export type VoidInvoiceActionCreateItem = Static<typeof VoidInvoiceActionCreateItemSchema>

export const VoidInvoiceActionLineOverrideSchema = Type.Object(
  {
    lineId: Type.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      description: 'The line item ID to override.',
      examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    action: VoidInvoiceActionCreateItemSchema,
  },
  {
    ref: 'VoidInvoiceActionLineOverride',
    description:
      'VoidInvoiceLineOverride describes how to handle a specific line item in the invoice when voiding.',
  },
)

export type VoidInvoiceActionLineOverride = Static<typeof VoidInvoiceActionLineOverrideSchema>

export const VoidInvoiceActionInputSchema = Type.Object(
  {
    action: VoidInvoiceActionCreateSchema,
    reason: Type.String({ description: 'The reason for voiding the invoice.' }),
    overrides: Type.Optional(
      Type.Union([
        Type.Array(VoidInvoiceActionLineOverrideSchema, {
          description:
            'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VoidInvoiceActionInput', description: 'Request to void an invoice' },
)

export type VoidInvoiceActionInput = Static<typeof VoidInvoiceActionInputSchema>

export const VoidInvoiceLineActionTypeSchema = Type.Union(
  [Type.Literal('discard'), Type.Literal('pending')],
  {
    ref: 'VoidInvoiceLineActionType',
    description:
      'VoidInvoiceLineActionType describes how to handle the voidied line item in the invoice.',
  },
)

export type VoidInvoiceLineActionType = Static<typeof VoidInvoiceLineActionTypeSchema>

export const WindowedBalanceHistorySchema = Type.Object(
  {
    windowedHistory: Type.Array(BalanceHistoryWindowSchema, {
      description:
        'The windowed balance history.\n- It only returns rows for windows where there was usage.\n- The windows are inclusive at their start and exclusive at their end.\n- The last window may be smaller than the window size and is inclusive at both ends.',
    }),
    burndownHistory: Type.Array(GrantBurnDownHistorySegmentSchema, {
      description: 'Grant burndown history.',
    }),
  },
  { ref: 'WindowedBalanceHistory', description: 'The windowed balance history.' },
)

export type WindowedBalanceHistory = Static<typeof WindowedBalanceHistorySchema>

export const AddonOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const AddonOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(AddonOrderBySchema),
)
export const BillingProfileCustomerOverrideOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const BillingProfileCustomerOverrideOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(BillingProfileCustomerOverrideOrderBySchema),
)
export const BillingProfileListCustomerOverridesParamsBillingProfileParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  ),
)
export const BillingProfileListCustomerOverridesParamsCustomerIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  ),
)
export const BillingProfileListCustomerOverridesParamsCustomerKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const BillingProfileListCustomerOverridesParamsCustomerNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const BillingProfileListCustomerOverridesParamsCustomerPrimaryEmailParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const BillingProfileListCustomerOverridesParamsCustomersWithoutPinnedProfileParamsSchema =
  resolver(
    toStandardSchemaV1(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  )
export const BillingProfileListCustomerOverridesParamsExpandParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(BillingProfileCustomerOverrideExpandSchema)),
)
export const BillingProfileListCustomerOverridesParamsIncludeAllCustomersParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const BillingProfileOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const BillingProfileOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(BillingProfileOrderBySchema),
)
export const CursorPaginationCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorPaginationLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const CustomerOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const CustomerOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(CustomerOrderBySchema),
)
export const CustomerSubscriptionOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const CustomerSubscriptionOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(CustomerSubscriptionOrderBySchema),
)
export const EntitlementOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const EntitlementOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(EntitlementOrderBySchema),
)
export const FeatureOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const FeatureOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(FeatureOrderBySchema),
)
export const GrantOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const GrantOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(GrantOrderBySchema),
)
export const InvoiceListParamsCreatedAfterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] })),
)
export const InvoiceListParamsCreatedBeforeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] })),
)
export const InvoiceListParamsCustomersParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  ),
)
export const InvoiceListParamsExpandParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(InvoiceExpandSchema)),
)
export const InvoiceListParamsExtendedStatusesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const InvoiceListParamsIncludeDeletedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const InvoiceListParamsIssuedAfterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] })),
)
export const InvoiceListParamsIssuedBeforeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] })),
)
export const InvoiceListParamsPeriodStartAfterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] })),
)
export const InvoiceListParamsPeriodStartBeforeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] })),
)
export const InvoiceListParamsStatusesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(InvoiceStatusSchema)),
)
export const InvoiceOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const InvoiceOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(InvoiceOrderBySchema),
)
export const LimitOffsetLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const LimitOffsetOffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const MarketplaceApiKeyInstallRequestTypeParamsSchema = resolver(
  toStandardSchemaV1(AppTypeSchema),
)
export const MarketplaceInstallRequestTypeParamsSchema = resolver(toStandardSchemaV1(AppTypeSchema))
export const MarketplaceOAuth2InstallAuthorizeRequestTypeParamsSchema = resolver(
  toStandardSchemaV1(AppTypeSchema),
)
export const MeterOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const MeterOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(MeterOrderBySchema),
)
export const MeterQueryClientIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 1, maxLength: 36 })),
)
export const MeterQueryFilterCustomerIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { maxItems: 100 })),
)
export const MeterQueryFilterGroupByParamsSchema = resolver(
  toStandardSchemaV1(Type.Record(Type.String(), Type.String())),
)
export const MeterQueryFromParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] })),
)
export const MeterQueryGroupByParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const MeterQuerySubjectParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const MeterQueryToParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] })),
)
export const MeterQueryWindowSizeParamsSchema = resolver(toStandardSchemaV1(WindowSizeSchema))
export const MeterQueryWindowTimeZoneParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'UTC' }))),
)
export const NotificationChannelOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const NotificationChannelOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(NotificationChannelOrderBySchema),
)
export const NotificationEventOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const NotificationEventOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(NotificationEventOrderBySchema),
)
export const NotificationRuleOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const NotificationRuleOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(NotificationRuleOrderBySchema),
)
export const OAuth2AuthorizationCodeGrantErrorParamsErrorParamsSchema = resolver(
  toStandardSchemaV1(OAuth2AuthorizationCodeGrantErrorTypeSchema),
)
export const OAuth2AuthorizationCodeGrantErrorParamsErrorDescriptionParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const OAuth2AuthorizationCodeGrantErrorParamsErrorUriParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const OAuth2AuthorizationCodeGrantSuccessParamsCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const OAuth2AuthorizationCodeGrantSuccessParamsStateParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const PaginationPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PaginationPageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PlanAddonOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const PlanAddonOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(PlanAddonOrderBySchema),
)
export const PlanOrderByOrderingOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' }))),
)
export const PlanOrderByOrderingOrderByParamsSchema = resolver(
  toStandardSchemaV1(PlanOrderBySchema),
)
export const ListCustomerAppDataParamsTypeParamsSchema = resolver(toStandardSchemaV1(AppTypeSchema))
export const QueryCustomerGetParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(CustomerExpandSchema)),
)
export const QueryCustomerListExpandParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(CustomerExpandSchema)),
)
export const QueryCustomerListIncludeDeletedParamsSchema = resolver(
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
export const QueryCustomerListKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryCustomerListNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryCustomerListPlanKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryCustomerListPrimaryEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryCustomerListSubjectParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryMeterListIncludeDeletedParamsSchema = resolver(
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

export const PortalTokenAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description: 'Consumer portal token.',
}
