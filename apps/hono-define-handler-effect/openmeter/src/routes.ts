import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MetadataSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description:
    'Set of key-value pairs.\nMetadata can be used to store additional information about a resource.',
  jsonSchemaExamples: [{ externalId: '019142cc-a016-796a-8113-1a942fecd26d' }],
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const AnnotationsSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
  jsonSchemaExamples: [{ externalId: '019142cc-a016-796a-8113-1a942fecd26d' }],
})

export type Annotations = Schema.Schema.Type<typeof AnnotationsSchema>

export const AddonInstanceTypeSchema = Schema.Literals(['single', 'multiple']).annotate({
  description:
    'The instanceType of the add-on.\nSingle instance add-ons can be added to subscription only once while add-ons with multiple type can be added more then once.',
})

export type AddonInstanceType = Schema.Schema.Type<typeof AddonInstanceTypeSchema>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{3}$/),
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'Three-letter [ISO4217](https://www.iso.org/iso-4217-currency-codes.html) currency code.\nCustom three-letter currency codes are also supported for convenience.',
  jsonSchemaExamples: ['USD'],
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const AddonStatusSchema = Schema.Literals(['draft', 'active', 'archived']).annotate({
  description: 'The status of the add-on defined by the effectiveFrom and effectiveTo properties.',
})

export type AddonStatus = Schema.Schema.Type<typeof AddonStatusSchema>

export const RateCardMeteredEntitlementSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  type: Schema.Literal('metered'),
  isSoftLimit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  }),
  issueAfterReset: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
    }),
  ),
  issueAfterResetPriority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Defines the grant priority for the default grant.' }),
  preserveOverageAtReset: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  }),
  usagePeriod: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ).annotate({
      description:
        'The interval of the metered entitlement.\nDefaults to the billing cadence of the rate card.',
    }),
  ),
}).annotate({ description: 'The entitlement template with a metered entitlement.' })

export type RateCardMeteredEntitlement = Schema.Schema.Type<typeof RateCardMeteredEntitlementSchema>

export const RateCardStaticEntitlementSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  type: Schema.Literal('static'),
  config: Schema.String.annotate({
    description:
      'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
    jsonSchemaExamples: ['{ "integrations": ["github"] }'],
  }),
}).annotate({ description: 'Entitlement template of a static entitlement.' })

export type RateCardStaticEntitlement = Schema.Schema.Type<typeof RateCardStaticEntitlementSchema>

export const RateCardBooleanEntitlementSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  type: Schema.Literal('boolean'),
}).annotate({ description: 'Entitlement template of a boolean entitlement.' })

export type RateCardBooleanEntitlement = Schema.Schema.Type<typeof RateCardBooleanEntitlementSchema>

export const RateCardEntitlementSchema = Schema.Union([
  (() => {
    const M0 = RateCardMeteredEntitlementSchema
    const M1 = Schema.Struct({ type: Schema.Literal('metered') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = RateCardStaticEntitlementSchema
    const M1 = Schema.Struct({ type: Schema.Literal('static') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = RateCardBooleanEntitlementSchema
    const M1 = Schema.Struct({ type: Schema.Literal('boolean') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
})

export type RateCardEntitlement = Schema.Schema.Type<typeof RateCardEntitlementSchema>

export const TaxBehaviorSchema = Schema.Literals(['inclusive', 'exclusive']).annotate({
  description:
    'Tax behavior.\n\nThis enum is used to specify whether tax is included in the price or excluded from the price.',
})

export type TaxBehavior = Schema.Schema.Type<typeof TaxBehaviorSchema>

export const StripeTaxConfigSchema = Schema.Struct({
  code: Schema.String.check(Schema.isPattern(/^txcd_\d{8}$/)).annotate({
    description: 'Product tax code.\n\nSee: https://docs.stripe.com/tax/tax-codes',
    jsonSchemaExamples: ['txcd_10000000'],
  }),
}).annotate({ description: 'The tax config for Stripe.' })

export type StripeTaxConfig = Schema.Schema.Type<typeof StripeTaxConfigSchema>

export const CustomInvoicingTaxConfigSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Tax code.\n\nThe tax code should be interpreted by the custom invoicing provider.',
  }),
}).annotate({ description: 'Custom invoicing tax config.' })

export type CustomInvoicingTaxConfig = Schema.Schema.Type<typeof CustomInvoicingTaxConfigSchema>

export const TaxConfigSchema = Schema.Struct({
  behavior: Schema.optionalKey(
    TaxBehaviorSchema.annotate({
      description:
        "Tax behavior.\n\nIf not specified the billing profile is used to determine the tax behavior.\nIf not specified in the billing profile, the provider's default behavior is used.",
    }),
  ),
  stripe: Schema.optionalKey(
    StripeTaxConfigSchema.annotate({
      description: 'Stripe tax config.',
      jsonSchemaDeprecated: true,
    }),
  ),
  customInvoicing: Schema.optionalKey(
    CustomInvoicingTaxConfigSchema.annotate({
      description: 'Custom invoicing tax config.',
      jsonSchemaDeprecated: true,
    }),
  ),
  taxCodeId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'Tax code reference.\n\nWhen both `taxCodeId` and `stripe.code` are provided, `taxCodeId` takes precedence:\nthe referenced tax code entity is used and `stripe.code` is ignored.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({ description: 'Set of provider specific tax configs.' })

export type TaxConfig = Schema.Schema.Type<typeof TaxConfigSchema>

export const NumericSchema = Schema.String.check(
  Schema.isPattern(/^\-?[0-9]+(\.[0-9]+)?$/),
).annotate({ description: 'Numeric represents an arbitrary precision number.' })

export type Numeric = Schema.Schema.Type<typeof NumericSchema>

export const PricePaymentTermSchema = Schema.Literals(['in_advance', 'in_arrears']).annotate({
  description: 'The payment term of a flat price.\nOne of: in_advance or in_arrears.',
})

export type PricePaymentTerm = Schema.Schema.Type<typeof PricePaymentTermSchema>

export const FlatPriceWithPaymentTermSchema = Schema.Struct({
  type: Schema.Literal('flat').annotate({ description: 'The type of the price.' }),
  amount: NumericSchema.annotate({ description: 'The amount of the flat price.' }),
  paymentTerm: PricePaymentTermSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('in_advance')),
  ).annotate({ description: 'The payment term of the flat price.\nDefaults to in advance.' }),
}).annotate({ description: 'Flat price with payment term.' })

export type FlatPriceWithPaymentTerm = Schema.Schema.Type<typeof FlatPriceWithPaymentTermSchema>

export const PercentageSchema = Schema.Number.annotate({
  description: 'Numeric representation of a percentage\n\n50% is represented as 50',
  jsonSchemaExamples: [50],
})

export type Percentage = Schema.Schema.Type<typeof PercentageSchema>

export const DiscountPercentageSchema = Schema.Struct({
  percentage: PercentageSchema.annotate({ description: 'The percentage of the discount.' }),
}).annotate({ description: 'Percentage discount.' })

export type DiscountPercentage = Schema.Schema.Type<typeof DiscountPercentageSchema>

export const DiscountUsageSchema = Schema.Struct({
  quantity: NumericSchema.annotate({
    description: 'The quantity of the usage discount.\n\nMust be positive.',
  }),
}).annotate({
  description:
    'Usage discount.\n\nUsage discount means that the first N items are free. From billing perspective\nthis means that any usage on a specific feature is considered 0 until this discount\nis exhausted.',
})

export type DiscountUsage = Schema.Schema.Type<typeof DiscountUsageSchema>

export const DiscountsSchema = Schema.Struct({
  percentage: Schema.optionalKey(
    DiscountPercentageSchema.annotate({ description: 'The percentage discount.' }),
  ),
  usage: Schema.optionalKey(DiscountUsageSchema.annotate({ description: 'The usage discount.' })),
}).annotate({ description: 'Discount by type on a price' })

export type Discounts = Schema.Schema.Type<typeof DiscountsSchema>

export const RateCardFlatFeeSchema = Schema.Struct({
  type: Schema.Literal('flat_fee').annotate({ description: 'The type of the RateCard.' }),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A semi-unique identifier for the resource.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The feature the customer is entitled to use.' }),
  ),
  entitlementTemplate: Schema.optionalKey(
    RateCardEntitlementSchema.annotate({
      description: 'The entitlement of the rate card.\nOnly available when featureKey is set.',
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description:
        'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }),
  ),
  billingCadence: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ),
  ).annotate({
    description: 'The billing cadence of the rate card.\nWhen null it means it is a one time fee.',
  }),
  price: Schema.NullOr(FlatPriceWithPaymentTermSchema).annotate({
    description: 'The price of the rate card.\nWhen null, the feature or service is free.',
    jsonSchemaExamples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }],
  }),
  discounts: Schema.optionalKey(
    DiscountsSchema.annotate({
      description:
        'The discount of the rate card. For flat fee rate cards only percentage discounts are supported.\nOnly available when price is set.',
    }),
  ),
}).annotate({ description: 'A flat fee rate card defines a one-time purchase or a recurring fee.' })

export type RateCardFlatFee = Schema.Schema.Type<typeof RateCardFlatFeeSchema>

export const UnitPriceWithCommitmentsSchema = Schema.Struct({
  type: Schema.Literal('unit').annotate({ description: 'The type of the price.' }),
  amount: NumericSchema.annotate({ description: 'The amount of the unit price.' }),
  minimumAmount: Schema.optionalKey(
    NumericSchema.annotate({
      description: 'The customer is committed to spend at least the amount.',
    }),
  ),
  maximumAmount: Schema.optionalKey(
    NumericSchema.annotate({ description: 'The customer is limited to spend at most the amount.' }),
  ),
}).annotate({ description: 'Unit price with spend commitments.' })

export type UnitPriceWithCommitments = Schema.Schema.Type<typeof UnitPriceWithCommitmentsSchema>

export const TieredPriceModeSchema = Schema.Literals(['volume', 'graduated']).annotate({
  description: 'The mode of the tiered price.',
})

export type TieredPriceMode = Schema.Schema.Type<typeof TieredPriceModeSchema>

export const FlatPriceSchema = Schema.Struct({
  type: Schema.Literal('flat').annotate({ description: 'The type of the price.' }),
  amount: NumericSchema.annotate({ description: 'The amount of the flat price.' }),
}).annotate({ description: 'Flat price.' })

export type FlatPrice = Schema.Schema.Type<typeof FlatPriceSchema>

export const UnitPriceSchema = Schema.Struct({
  type: Schema.Literal('unit').annotate({ description: 'The type of the price.' }),
  amount: NumericSchema.annotate({ description: 'The amount of the unit price.' }),
}).annotate({ description: 'Unit price.' })

export type UnitPrice = Schema.Schema.Type<typeof UnitPriceSchema>

export const PriceTierSchema = Schema.Struct({
  upToAmount: Schema.optionalKey(
    NumericSchema.annotate({
      description:
        'Up to and including to this quantity will be contained in the tier.\nIf null, the tier is open-ended.',
    }),
  ),
  flatPrice: Schema.NullOr(FlatPriceSchema).annotate({
    description: 'The flat price component of the tier.',
  }),
  unitPrice: Schema.NullOr(UnitPriceSchema).annotate({
    description: 'The unit price component of the tier.',
  }),
}).annotate({
  description: 'A price tier.\nAt least one price component is required in each tier.',
})

export type PriceTier = Schema.Schema.Type<typeof PriceTierSchema>

export const TieredPriceWithCommitmentsSchema = Schema.Struct({
  type: Schema.Literal('tiered').annotate({
    description: 'The type of the price.\n\nOne of: flat, unit, or tiered.',
  }),
  mode: TieredPriceModeSchema.annotate({
    description:
      'Defines if the tiering mode is volume-based or graduated:\n- In `volume`-based tiering, the maximum quantity within a period determines the per unit price.\n- In `graduated` tiering, pricing can change as the quantity grows.',
  }),
  tiers: Schema.Array(PriceTierSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The tiers of the tiered price.\nAt least one price component is required in each tier.',
    }),
  minimumAmount: Schema.optionalKey(
    NumericSchema.annotate({
      description: 'The customer is committed to spend at least the amount.',
    }),
  ),
  maximumAmount: Schema.optionalKey(
    NumericSchema.annotate({ description: 'The customer is limited to spend at most the amount.' }),
  ),
}).annotate({ description: 'Tiered price with spend commitments.' })

export type TieredPriceWithCommitments = Schema.Schema.Type<typeof TieredPriceWithCommitmentsSchema>

export const DynamicPriceWithCommitmentsSchema = Schema.Struct({
  type: Schema.Literal('dynamic').annotate({ description: 'The type of the price.' }),
  multiplier: NumericSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
  }),
  minimumAmount: Schema.optionalKey(
    NumericSchema.annotate({
      description: 'The customer is committed to spend at least the amount.',
    }),
  ),
  maximumAmount: Schema.optionalKey(
    NumericSchema.annotate({ description: 'The customer is limited to spend at most the amount.' }),
  ),
}).annotate({ description: 'Dynamic price with spend commitments.' })

export type DynamicPriceWithCommitments = Schema.Schema.Type<
  typeof DynamicPriceWithCommitmentsSchema
>

export const PackagePriceWithCommitmentsSchema = Schema.Struct({
  type: Schema.Literal('package').annotate({ description: 'The type of the price.' }),
  amount: NumericSchema.annotate({ description: 'The price of one package.' }),
  quantityPerPackage: NumericSchema.annotate({ description: 'The quantity per package.' }),
  minimumAmount: Schema.optionalKey(
    NumericSchema.annotate({
      description: 'The customer is committed to spend at least the amount.',
    }),
  ),
  maximumAmount: Schema.optionalKey(
    NumericSchema.annotate({ description: 'The customer is limited to spend at most the amount.' }),
  ),
}).annotate({ description: 'Package price with spend commitments.' })

export type PackagePriceWithCommitments = Schema.Schema.Type<
  typeof PackagePriceWithCommitmentsSchema
>

export const RateCardUsageBasedPriceSchema = Schema.Union([
  (() => {
    const M0 = FlatPriceWithPaymentTermSchema
    const M1 = Schema.Struct({ type: Schema.Literal('flat') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = UnitPriceWithCommitmentsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('unit') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = TieredPriceWithCommitmentsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('tiered') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = DynamicPriceWithCommitmentsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('dynamic') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = PackagePriceWithCommitmentsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('package') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'The price of the usage based rate card.' })

export type RateCardUsageBasedPrice = Schema.Schema.Type<typeof RateCardUsageBasedPriceSchema>

export const RateCardUsageBasedSchema = Schema.Struct({
  type: Schema.Literal('usage_based').annotate({ description: 'The type of the RateCard.' }),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A semi-unique identifier for the resource.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The feature the customer is entitled to use.' }),
  ),
  entitlementTemplate: Schema.optionalKey(
    RateCardEntitlementSchema.annotate({
      description: 'The entitlement of the rate card.\nOnly available when featureKey is set.',
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description:
        'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }),
  ),
  billingCadence: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).annotate({ description: 'The billing cadence of the rate card.' }),
  price: Schema.NullOr(RateCardUsageBasedPriceSchema).annotate({
    description: 'The price of the rate card.\nWhen null, the feature or service is free.',
  }),
  discounts: Schema.optionalKey(
    DiscountsSchema.annotate({
      description:
        'The discounts of the rate card.\n\nFlat fee rate cards only support percentage discounts.',
    }),
  ),
}).annotate({ description: 'A usage-based rate card defines a price based on usage.' })

export type RateCardUsageBased = Schema.Schema.Type<typeof RateCardUsageBasedSchema>

export const RateCardSchema = Schema.Union([
  (() => {
    const M0 = RateCardFlatFeeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('flat_fee') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = RateCardUsageBasedSchema
    const M1 = Schema.Struct({ type: Schema.Literal('usage_based') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description: 'A rate card defines the pricing and entitlement of a feature or service.',
})

export type RateCard = Schema.Schema.Type<typeof RateCardSchema>

export const ValidationErrorSchema = Schema.Struct({
  field: Schema.String.annotate({
    description: 'The path to the field.',
    jsonSchemaExamples: ['addons/pro/ratecards/token/featureKey'],
    readOnly: true,
  }),
  code: Schema.String.annotate({
    description: 'The machine readable description of the error.',
    jsonSchemaExamples: ['invalid_feature_key'],
    readOnly: true,
  }),
  message: Schema.String.annotate({
    description: 'The human readable description of the error.',
    jsonSchemaExamples: ['not found feature by key'],
    readOnly: true,
  }),
  attributes: Schema.optionalKey(
    AnnotationsSchema.annotate({ description: 'Additional attributes.', readOnly: true }),
  ),
}).annotate({ description: 'Validation errors providing detailed description of the issue.' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const AddonSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A semi-unique identifier for the resource.' }),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Version of the add-on. Incremented when the add-on is updated.',
      readOnly: true,
    }),
  instanceType: AddonInstanceTypeSchema.annotate({
    description: 'The instanceType of the add-ons. Can be "single" or "multiple".',
  }),
  currency: CurrencyCodeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'The currency code of the add-on.',
  }),
  effectiveFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the add-on becomes effective. When not specified, the add-on is a draft.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  effectiveTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the add-on is no longer effective. When not specified, the add-on is effective indefinitely.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  status: AddonStatusSchema.annotate({
    description:
      'The status of the add-on.\nComputed based on the effective start and end dates:\n- draft = no effectiveFrom\n- active = effectiveFrom <= now < effectiveTo\n- archived  = effectiveTo <= now',
    readOnly: true,
  }),
  rateCards: Schema.Array(RateCardSchema).annotate({
    description: 'The rate cards of the add-on.',
  }),
  validationErrors: Schema.NullOr(Schema.Array(ValidationErrorSchema)).annotate({
    description: 'List of validation errors.',
    readOnly: true,
  }),
}).annotate({
  description:
    'Add-on allows extending subscriptions with compatible plans with additional ratecards.',
})

export type Addon = Schema.Schema.Type<typeof AddonSchema>

export const AddonCreateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A semi-unique identifier for the resource.' }),
  instanceType: AddonInstanceTypeSchema.annotate({
    description: 'The instanceType of the add-ons. Can be "single" or "multiple".',
  }),
  currency: CurrencyCodeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'The currency code of the add-on.',
  }),
  rateCards: Schema.Array(RateCardSchema).annotate({
    description: 'The rate cards of the add-on.',
  }),
}).annotate({ description: 'Resource create operation model.' })

export type AddonCreate = Schema.Schema.Type<typeof AddonCreateSchema>

export const AddonOrderBySchema = Schema.Literals([
  'id',
  'key',
  'version',
  'created_at',
  'updated_at',
]).annotate({ description: 'Order by options for add-ons.' })

export type AddonOrderBy = Schema.Schema.Type<typeof AddonOrderBySchema>

export const AddonPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(AddonSchema).annotate({ description: 'The items in the current page.' }),
}).annotate({ description: 'Paginated response' })

export type AddonPaginatedResponse = Schema.Schema.Type<typeof AddonPaginatedResponseSchema>

export const AddonReplaceUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  instanceType: AddonInstanceTypeSchema.annotate({
    description: 'The instanceType of the add-ons. Can be "single" or "multiple".',
  }),
  rateCards: Schema.Array(RateCardSchema).annotate({
    description: 'The rate cards of the add-on.',
  }),
}).annotate({ description: 'Resource update operation model.' })

export type AddonReplaceUpdate = Schema.Schema.Type<typeof AddonReplaceUpdateSchema>

export const CountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{2}$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    '[ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 country code.\nCustom two-letter country codes are also supported for convenience.',
  jsonSchemaExamples: ['US'],
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const AddressSchema = Schema.Struct({
  country: Schema.optionalKey(
    CountryCodeSchema.annotate({
      description:
        'Country code in [ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 format.',
    }),
  ),
  postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'Postal code.' })),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State or province.' })),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City.' })),
  line1: Schema.optionalKey(Schema.String.annotate({ description: 'First line of the address.' })),
  line2: Schema.optionalKey(Schema.String.annotate({ description: 'Second line of the address.' })),
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number.' })),
}).annotate({ description: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AlignmentSchema = Schema.Struct({
  billablesMustAlign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description: 'Alignment configuration for a plan or subscription.',
  jsonSchemaDeprecated: true,
})

export type Alignment = Schema.Schema.Type<typeof AlignmentSchema>

export const AppTypeSchema = Schema.Literals(['stripe', 'sandbox', 'custom_invoicing']).annotate({
  description: 'Type of the app.',
})

export type AppType = Schema.Schema.Type<typeof AppTypeSchema>

export const AppCapabilityTypeSchema = Schema.Literals([
  'reportUsage',
  'reportEvents',
  'calculateTax',
  'invoiceCustomers',
  'collectPayments',
]).annotate({ description: 'App capability type.' })

export type AppCapabilityType = Schema.Schema.Type<typeof AppCapabilityTypeSchema>

export const AppCapabilitySchema = Schema.Struct({
  type: AppCapabilityTypeSchema.annotate({ description: 'The capability type.' }),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'Key' }),
  name: Schema.String.annotate({ description: 'The capability name.' }),
  description: Schema.String.annotate({ description: 'The capability description.' }),
}).annotate({
  description:
    "App capability.\n\nCapabilities only exist in config so they don't extend the Resource model.",
  jsonSchemaExamples: [
    {
      type: 'collectPayments',
      key: 'stripe_collect_payment',
      name: 'Collect Payments',
      description:
        "Stripe payments collects outstanding revenue with Stripe customer's default payment method.",
    },
  ],
})

export type AppCapability = Schema.Schema.Type<typeof AppCapabilitySchema>

export const InstallMethodSchema = Schema.Literals([
  'with_oauth2',
  'with_api_key',
  'no_credentials_required',
]).annotate({ description: 'Install method of the application.' })

export type InstallMethod = Schema.Schema.Type<typeof InstallMethodSchema>

export const MarketplaceListingSchema = Schema.Struct({
  type: AppTypeSchema.annotate({ description: "The app's type" }),
  name: Schema.String.annotate({ description: "The app's name." }),
  description: Schema.String.annotate({ description: "The app's description." }),
  capabilities: Schema.Array(AppCapabilitySchema).annotate({
    description: "The app's capabilities.",
  }),
  installMethods: Schema.Array(InstallMethodSchema).annotate({
    description: 'Install methods.\n\nList of methods to install the app.',
  }),
}).annotate({
  description:
    "A marketplace listing.\nRepresent an available app in the app marketplace that can be installed to the organization.\n\nMarketplace apps only exist in config so they don't extend the Resource model.",
  jsonSchemaExamples: [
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

export type MarketplaceListing = Schema.Schema.Type<typeof MarketplaceListingSchema>

export const AppStatusSchema = Schema.Literals(['ready', 'unauthorized']).annotate({
  description: 'App installed status.',
})

export type AppStatus = Schema.Schema.Type<typeof AppStatusSchema>

export const StripeAppSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  listing: MarketplaceListingSchema.annotate({
    description: 'The marketplace listing that this installed app is based on.',
    readOnly: true,
  }),
  status: AppStatusSchema.annotate({
    description: 'Status of the app connection.',
    readOnly: true,
  }),
  type: Schema.Literal('stripe').annotate({ description: "The app's type is Stripe." }),
  stripeAccountId: Schema.String.annotate({
    description: 'The Stripe account ID.',
    readOnly: true,
  }),
  livemode: Schema.Boolean.annotate({
    description: 'Livemode, true if the app is in production mode.',
    readOnly: true,
  }),
  maskedAPIKey: Schema.String.annotate({
    description: 'The masked API key.\nOnly shows the first 8 and last 3 characters.',
    readOnly: true,
  }),
}).annotate({
  description: 'A installed Stripe app object.',
  jsonSchemaExamples: [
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

export type StripeApp = Schema.Schema.Type<typeof StripeAppSchema>

export const SandboxAppSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  listing: MarketplaceListingSchema.annotate({
    description: 'The marketplace listing that this installed app is based on.',
    readOnly: true,
  }),
  status: AppStatusSchema.annotate({
    description: 'Status of the app connection.',
    readOnly: true,
  }),
  type: Schema.Literal('sandbox').annotate({ description: "The app's type is Sandbox." }),
}).annotate({
  description:
    'Sandbox app can be used for testing OpenMeter features.\n\nThe app is not creating anything in external systems, thus it is safe to use for\nverifying OpenMeter features.',
})

export type SandboxApp = Schema.Schema.Type<typeof SandboxAppSchema>

export const CustomInvoicingAppSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  listing: MarketplaceListingSchema.annotate({
    description: 'The marketplace listing that this installed app is based on.',
    readOnly: true,
  }),
  status: AppStatusSchema.annotate({
    description: 'Status of the app connection.',
    readOnly: true,
  }),
  type: Schema.Literal('custom_invoicing').annotate({
    description: "The app's type is CustomInvoicing.",
  }),
  enableDraftSyncHook: Schema.Boolean.annotate({
    description:
      'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
  }),
  enableIssuingSyncHook: Schema.Boolean.annotate({
    description:
      'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
  }),
}).annotate({
  description:
    'Custom Invoicing app can be used for interface with any invoicing or payment system.\n\nThis app provides ways to manipulate invoices and payments, however the integration\nmust rely on Notifications API to get notified about invoice changes.',
})

export type CustomInvoicingApp = Schema.Schema.Type<typeof CustomInvoicingAppSchema>

export const AppSchema = Schema.Union([
  (() => {
    const M0 = StripeAppSchema
    const M1 = Schema.Struct({ type: Schema.Literal('stripe') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = SandboxAppSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sandbox') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = CustomInvoicingAppSchema
    const M1 = Schema.Struct({ type: Schema.Literal('custom_invoicing') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'App.\nOne of: stripe' })

export type App = Schema.Schema.Type<typeof AppSchema>

export const AppBaseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  listing: MarketplaceListingSchema.annotate({
    description: 'The marketplace listing that this installed app is based on.',
    readOnly: true,
  }),
  status: AppStatusSchema.annotate({
    description: 'Status of the app connection.',
    readOnly: true,
  }),
}).annotate({
  description:
    'Abstract base model for installed apps.\n\nRepresent an app installed to the organization.\nThis is an actual instance, with its own configuration and credentials.',
})

export type AppBase = Schema.Schema.Type<typeof AppBaseSchema>

export const AppPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(AppSchema).annotate({ description: 'The items in the current page.' }),
}).annotate({ description: 'Paginated response' })

export type AppPaginatedResponse = Schema.Schema.Type<typeof AppPaginatedResponseSchema>

export const StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  listing: MarketplaceListingSchema.annotate({
    description: 'The marketplace listing that this installed app is based on.',
    readOnly: true,
  }),
  status: AppStatusSchema.annotate({
    description: 'Status of the app connection.',
    readOnly: true,
  }),
  type: Schema.Literal('stripe').annotate({ description: "The app's type is Stripe." }),
  stripeAccountId: Schema.String.annotate({
    description: 'The Stripe account ID.',
    readOnly: true,
  }),
  livemode: Schema.Boolean.annotate({
    description: 'Livemode, true if the app is in production mode.',
    readOnly: true,
  }),
  maskedAPIKey: Schema.String.annotate({
    description: 'The masked API key.\nOnly shows the first 8 and last 3 characters.',
    readOnly: true,
  }),
  secretAPIKey: Schema.optionalKey(Schema.String.annotate({ description: 'The Stripe API key.' })),
}).annotate({
  description: 'A installed Stripe app object.',
  jsonSchemaExamples: [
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

export type StripeAppReadOrCreateOrUpdateOrDeleteOrQuery = Schema.Schema.Type<
  typeof StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema
>

export const AppReadOrCreateOrUpdateOrDeleteOrQuerySchema = Schema.Union([
  (() => {
    const M0 = StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema
    const M1 = Schema.Struct({ type: Schema.Literal('stripe') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = SandboxAppSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sandbox') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = CustomInvoicingAppSchema
    const M1 = Schema.Struct({ type: Schema.Literal('custom_invoicing') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'App.\nOne of: stripe' })

export type AppReadOrCreateOrUpdateOrDeleteOrQuery = Schema.Schema.Type<
  typeof AppReadOrCreateOrUpdateOrDeleteOrQuerySchema
>

export const AppReferenceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'The ID of the app.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
}).annotate({
  description:
    'App reference\n\nCan be used as a short reference to an app if the full app object is not needed.',
})

export type AppReference = Schema.Schema.Type<typeof AppReferenceSchema>

export const StripeAppReplaceUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  type: Schema.Literal('stripe').annotate({ description: "The app's type is Stripe." }),
  secretAPIKey: Schema.optionalKey(Schema.String.annotate({ description: 'The Stripe API key.' })),
}).annotate({ description: 'Resource update operation model.' })

export type StripeAppReplaceUpdate = Schema.Schema.Type<typeof StripeAppReplaceUpdateSchema>

export const SandboxAppReplaceUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  type: Schema.Literal('sandbox').annotate({ description: "The app's type is Sandbox." }),
}).annotate({ description: 'Resource update operation model.' })

export type SandboxAppReplaceUpdate = Schema.Schema.Type<typeof SandboxAppReplaceUpdateSchema>

export const CustomInvoicingAppReplaceUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  type: Schema.Literal('custom_invoicing').annotate({
    description: "The app's type is CustomInvoicing.",
  }),
  enableDraftSyncHook: Schema.Boolean.annotate({
    description:
      'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
  }),
  enableIssuingSyncHook: Schema.Boolean.annotate({
    description:
      'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
  }),
}).annotate({ description: 'Resource update operation model.' })

export type CustomInvoicingAppReplaceUpdate = Schema.Schema.Type<
  typeof CustomInvoicingAppReplaceUpdateSchema
>

export const AppReplaceUpdateSchema = Schema.Union([
  (() => {
    const M0 = StripeAppReplaceUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('stripe') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = SandboxAppReplaceUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sandbox') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = CustomInvoicingAppReplaceUpdateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('custom_invoicing') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'App ReplaceUpdate Model' })

export type AppReplaceUpdate = Schema.Schema.Type<typeof AppReplaceUpdateSchema>

export const UnexpectedProblemResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
      .pipe(Schema.withDecodingDefault(Effect.succeed('about:blank')))
      .annotate({
        description: 'Type contains a URI that identifies the problem type.',
        jsonSchemaExamples: ['about:blank'],
      }),
    title: Schema.String.annotate({
      description: 'A a short, human-readable summary of the problem type.',
      jsonSchemaExamples: ['Bad Request'],
    }),
    status: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(400),
        Schema.isLessThanOrEqualTo(599),
      ).annotate({
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
        jsonSchemaExamples: [400],
      }),
    ),
    detail: Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
      jsonSchemaExamples: ['The request body must be a JSON object.'],
    }),
    instance: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A URI reference that identifies the specific occurrence of the problem.',
      jsonSchemaExamples: ['urn:request:local/JMOlctsKV8-000001'],
    }),
    extensions: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description: 'Additional properties specific to the problem type may be present.',
        jsonSchemaExamples: [
          {
            validationErrors: [{ code: 'validation_error', message: 'Validation error' }],
            otherAttribute: 'otherValue',
          },
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['type', 'title', 'status', 'detail', 'instance', 'extensions'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A Problem Details object (RFC 7807).\nAdditional properties specific to the problem type may be present.',
  })

export type UnexpectedProblemResponse = Schema.Schema.Type<typeof UnexpectedProblemResponseSchema>

export const BadRequestProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description:
    'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
})

export type BadRequestProblemResponse = Schema.Schema.Type<typeof BadRequestProblemResponseSchema>

export const PeriodSchema = Schema.Struct({
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Period start time.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  to: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Period end time.', jsonSchemaExamples: ['2023-02-01T01:01:01.001Z'] }),
}).annotate({ description: 'A period with a start and end time.' })

export type Period = Schema.Schema.Type<typeof PeriodSchema>

export const BalanceHistoryWindowSchema = Schema.Struct({
  period: PeriodSchema,
  usage: Schema.Number.annotate({
    description: 'The total usage of the feature in the period.',
    jsonSchemaExamples: [100],
    readOnly: true,
  }),
  balanceAtStart: Schema.Number.annotate({
    description: 'The entitlement balance at the start of the period.',
    jsonSchemaExamples: [100],
    readOnly: true,
  }),
}).annotate({ description: 'The balance history window.' })

export type BalanceHistoryWindow = Schema.Schema.Type<typeof BalanceHistoryWindowSchema>

export const BillingCollectionAlignmentSchema = Schema.Literals([
  'subscription',
  'anchored',
]).annotate({
  description:
    'BillingCollectionAlignment specifies when the pending line items should be collected into\nan invoice.',
})

export type BillingCollectionAlignment = Schema.Schema.Type<typeof BillingCollectionAlignmentSchema>

export const BillingTaxIdentificationCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
).annotate({
  description:
    'TaxIdentificationCode is a normalized tax code shown on the original identity document.',
})

export type BillingTaxIdentificationCode = Schema.Schema.Type<
  typeof BillingTaxIdentificationCodeSchema
>

export const BillingPartyTaxIdentitySchema = Schema.Struct({
  code: Schema.optionalKey(
    BillingTaxIdentificationCodeSchema.annotate({
      description: 'Normalized tax code shown on the original identity document.',
    }),
  ),
}).annotate({
  description:
    'Identity stores the details required to identify an entity for tax purposes in a specific country.',
})

export type BillingPartyTaxIdentity = Schema.Schema.Type<typeof BillingPartyTaxIdentitySchema>

export const BillingPartySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the party (if available)',
      readOnly: true,
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'An optional unique key of the party (if available)' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Legal name or representation of the organization.' }),
  ),
  taxId: Schema.optionalKey(
    BillingPartyTaxIdentitySchema.annotate({
      description:
        "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
    }),
  ),
  addresses: Schema.optionalKey(
    Schema.Array(AddressSchema)
      .check(Schema.isMaxLength(1))
      .annotate({
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
  ),
}).annotate({ description: 'Party represents a person or business entity.' })

export type BillingParty = Schema.Schema.Type<typeof BillingPartySchema>

export const BillingWorkflowCollectionAlignmentSubscriptionSchema = Schema.Struct({
  type: Schema.Literal('subscription').annotate({ description: 'The type of alignment.' }),
}).annotate({
  description:
    'BillingWorkflowCollectionAlignmentSubscription specifies the alignment for collecting the pending line items\ninto an invoice.',
})

export type BillingWorkflowCollectionAlignmentSubscription = Schema.Schema.Type<
  typeof BillingWorkflowCollectionAlignmentSubscriptionSchema
>

export const RecurringPeriodIntervalEnumSchema = Schema.Literals([
  'DAY',
  'WEEK',
  'MONTH',
  'YEAR',
]).annotate({
  description: 'The unit of time for the interval.\nOne of: `day`, `week`, `month`, or `year`.',
})

export type RecurringPeriodIntervalEnum = Schema.Schema.Type<
  typeof RecurringPeriodIntervalEnumSchema
>

export const RecurringPeriodIntervalSchema = Schema.Union([
  Schema.String.check(
    Schema.isPattern(
      /^P(?:\d+(?:\.\d+)?Y)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?W)?(?:\d+(?:\.\d+)?D)?(?:T(?:\d+(?:\.\d+)?H)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?S)?)?$/,
    ),
  ),
  RecurringPeriodIntervalEnumSchema,
]).annotate({ description: 'Period duration for the recurrence' })

export type RecurringPeriodInterval = Schema.Schema.Type<typeof RecurringPeriodIntervalSchema>

export const RecurringPeriodV2Schema = Schema.Struct({
  interval: RecurringPeriodIntervalSchema.annotate({
    description:
      'The unit of time for the interval. Heuristically maps ISO duraitons to enum values or returns the ISO duration.',
  }),
  anchor: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'A date-time anchor to base the recurring period on.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
}).annotate({ description: 'Recurring period with an interval and an anchor.' })

export type RecurringPeriodV2 = Schema.Schema.Type<typeof RecurringPeriodV2Schema>

export const BillingWorkflowCollectionAlignmentAnchoredSchema = Schema.Struct({
  type: Schema.Literal('anchored').annotate({ description: 'The type of alignment.' }),
  recurringPeriod: RecurringPeriodV2Schema.annotate({
    description: 'The recurring period for the alignment.',
  }),
}).annotate({
  description:
    'BillingWorkflowCollectionAlignmentAnchored specifies the alignment for collecting the pending line items\ninto an invoice.',
})

export type BillingWorkflowCollectionAlignmentAnchored = Schema.Schema.Type<
  typeof BillingWorkflowCollectionAlignmentAnchoredSchema
>

export const BillingWorkflowCollectionAlignmentSchema = Schema.Union([
  (() => {
    const M0 = BillingWorkflowCollectionAlignmentSubscriptionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('subscription') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = BillingWorkflowCollectionAlignmentAnchoredSchema
    const M1 = Schema.Struct({ type: Schema.Literal('anchored') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'The alignment for collecting the pending line items into an invoice.\n\nDefaults to subscription, which means that we are to create a new invoice every time the\na subscription period starts (for in advance items) or ends (for in arrears items).',
})

export type BillingWorkflowCollectionAlignment = Schema.Schema.Type<
  typeof BillingWorkflowCollectionAlignmentSchema
>

export const BillingWorkflowCollectionSettingsSchema = Schema.Struct({
  alignment: BillingWorkflowCollectionAlignmentSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({ type: 'subscription' })),
  ).annotate({
    description: 'The alignment for collecting the pending line items into an invoice.',
  }),
  interval: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('PT1H'))).annotate({
    description:
      'This grace period can be used to delay the collection of the pending line items specified in\nalignment.\n\nThis is useful, in case of multiple subscriptions having slightly different billing periods.',
    jsonSchemaExamples: ['P1D'],
  }),
}).annotate({
  description: 'Workflow collection specifies how to collect the pending line items for an invoice',
})

export type BillingWorkflowCollectionSettings = Schema.Schema.Type<
  typeof BillingWorkflowCollectionSettingsSchema
>

export const BillingWorkflowInvoicingSubscriptionEndProrationModeSchema = Schema.Literals([
  'bill_full_period',
  'bill_actual_period',
]).annotate({ description: 'Billing workflow subscription end proration mode.' })

export type BillingWorkflowInvoicingSubscriptionEndProrationMode = Schema.Schema.Type<
  typeof BillingWorkflowInvoicingSubscriptionEndProrationModeSchema
>

export const BillingWorkflowInvoicingSettingsSchema = Schema.Struct({
  autoAdvance: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether to automatically issue the invoice after the draftPeriod has passed.',
  }),
  draftPeriod: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('P0D'))).annotate({
    description: 'The period for the invoice to be kept in draft status for manual reviews.',
    jsonSchemaExamples: ['P1D'],
  }),
  dueAfter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('P30D'))).annotate({
    description:
      "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
    jsonSchemaExamples: ['P30D'],
  }),
  progressiveBilling: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Should progressive billing be allowed for this workflow?' }),
  subscriptionEndProrationMode: BillingWorkflowInvoicingSubscriptionEndProrationModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('bill_actual_period')),
  ).annotate({
    description: 'Controls how subscription-ending shortened service periods are billed.',
  }),
  defaultTaxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description:
        "Default tax configuration to apply to the invoices.\n\nSetting a tax code (`stripe.code` / `taxCodeId`) on a profile's default tax config is\ndeprecated and can no longer be added or changed: the organization default tax code is\nused instead. Existing tax-code values may still be removed, and `behavior` remains\nfully supported.",
    }),
  ),
}).annotate({
  description:
    'BillingWorkflowInvoicingSettings represents the invoice settings for a billing workflow',
})

export type BillingWorkflowInvoicingSettings = Schema.Schema.Type<
  typeof BillingWorkflowInvoicingSettingsSchema
>

export const CollectionMethodSchema = Schema.Literals([
  'charge_automatically',
  'send_invoice',
]).annotate({
  description:
    'CollectionMethod specifies how the invoice should be collected (automatic vs manual)',
})

export type CollectionMethod = Schema.Schema.Type<typeof CollectionMethodSchema>

export const BillingWorkflowPaymentSettingsSchema = Schema.Struct({
  collectionMethod: CollectionMethodSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('charge_automatically')),
  ).annotate({ description: 'The payment method for the invoice.' }),
}).annotate({
  description:
    'BillingWorkflowPaymentSettings represents the payment settings for a billing workflow',
})

export type BillingWorkflowPaymentSettings = Schema.Schema.Type<
  typeof BillingWorkflowPaymentSettingsSchema
>

export const BillingWorkflowTaxSettingsSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Enable automatic tax calculation when tax is supported by the app.\nFor example, with Stripe Invoicing when enabled, tax is calculated via Stripe Tax.',
  }),
  enforced: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enforce tax calculation when tax is supported by the app.\nWhen enabled, OpenMeter will not allow to create an invoice without tax calculation.\nEnforcement is different per apps, for example, Stripe app requires customer\nto have a tax location when starting a paid subscription.',
  }),
}).annotate({
  description: 'BillingWorkflowTaxSettings represents the tax settings for a billing workflow',
})

export type BillingWorkflowTaxSettings = Schema.Schema.Type<typeof BillingWorkflowTaxSettingsSchema>

export const BillingWorkflowSchema = Schema.Struct({
  collection: Schema.optionalKey(
    BillingWorkflowCollectionSettingsSchema.annotate({
      description: 'The collection settings for this workflow',
    }),
  ),
  invoicing: Schema.optionalKey(
    BillingWorkflowInvoicingSettingsSchema.annotate({
      description: 'The invoicing settings for this workflow',
    }),
  ),
  payment: Schema.optionalKey(
    BillingWorkflowPaymentSettingsSchema.annotate({
      description: 'The payment settings for this workflow',
    }),
  ),
  tax: Schema.optionalKey(
    BillingWorkflowTaxSettingsSchema.annotate({
      description: 'The tax settings for this workflow',
    }),
  ),
}).annotate({ description: 'BillingWorkflow represents the settings for a billing workflow.' })

export type BillingWorkflow = Schema.Schema.Type<typeof BillingWorkflowSchema>

export const BillingProfileAppsSchema = Schema.Struct({
  tax: AppSchema.annotate({ description: 'The tax app used for this workflow', readOnly: true }),
  invoicing: AppSchema.annotate({
    description: 'The invoicing app used for this workflow',
    readOnly: true,
  }),
  payment: AppSchema.annotate({
    description: 'The payment app used for this workflow',
    readOnly: true,
  }),
}).annotate({
  description: 'BillingProfileApps represents the applications used by a billing profile',
})

export type BillingProfileApps = Schema.Schema.Type<typeof BillingProfileAppsSchema>

export const BillingProfileAppReferencesSchema = Schema.Struct({
  tax: AppReferenceSchema.annotate({
    description: 'The tax app used for this workflow',
    readOnly: true,
  }),
  invoicing: AppReferenceSchema.annotate({
    description: 'The invoicing app used for this workflow',
    readOnly: true,
  }),
  payment: AppReferenceSchema.annotate({
    description: 'The payment app used for this workflow',
    readOnly: true,
  }),
}).annotate({
  description:
    'BillingProfileAppReferences represents the references (id, type) to the apps used by a billing profile',
})

export type BillingProfileAppReferences = Schema.Schema.Type<
  typeof BillingProfileAppReferencesSchema
>

export const BillingProfileAppsOrReferenceSchema = Schema.Union([
  BillingProfileAppsSchema,
  BillingProfileAppReferencesSchema,
]).annotate({
  description:
    'ProfileAppsOrReference represents the union of ProfileApps and ProfileAppReferences\nfor a billing profile.',
})

export type BillingProfileAppsOrReference = Schema.Schema.Type<
  typeof BillingProfileAppsOrReferenceSchema
>

export const BillingCustomerProfileSchema = Schema.Struct({
  supplier: BillingPartySchema.annotate({
    description:
      'The name and contact information for the supplier this billing profile represents',
    readOnly: true,
  }),
  workflow: BillingWorkflowSchema.annotate({
    description: 'The billing workflow settings for this profile',
    readOnly: true,
  }),
  apps: BillingProfileAppsOrReferenceSchema.annotate({
    description:
      'The applications used by this billing profile.\n\nExpand settings govern if this includes the whole app object or just the ID references.',
    readOnly: true,
  }),
}).annotate({
  description:
    'Customer specific merged profile.\n\nThis profile is calculated from the customer override and the billing profile it references or the default.\n\nThus this does not have any kind of resource fields, only the calculated values.',
})

export type BillingCustomerProfile = Schema.Schema.Type<typeof BillingCustomerProfileSchema>

export const BillingDiscountMetadataSchema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({ description: 'Billing specific fields for product catalog discounts.' })

export type BillingDiscountMetadata = Schema.Schema.Type<typeof BillingDiscountMetadataSchema>

export const BillingDiscountPercentageSchema = Schema.Struct({
  percentage: PercentageSchema.annotate({ description: 'The percentage of the discount.' }),
  correlationId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({ description: 'A percentage discount.' })

export type BillingDiscountPercentage = Schema.Schema.Type<typeof BillingDiscountPercentageSchema>

export const DiscountReasonMaximumSpendSchema = Schema.Struct({
  type: Schema.Literal('maximum_spend'),
}).annotate({ description: 'The reason for the discount is a maximum spend.' })

export type DiscountReasonMaximumSpend = Schema.Schema.Type<typeof DiscountReasonMaximumSpendSchema>

export const DiscountReasonRatecardPercentageSchema = Schema.Struct({
  type: Schema.Literal('ratecard_percentage'),
  percentage: PercentageSchema.annotate({ description: 'The percentage of the discount.' }),
  correlationId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({ description: 'The reason for the discount is a ratecard percentage.' })

export type DiscountReasonRatecardPercentage = Schema.Schema.Type<
  typeof DiscountReasonRatecardPercentageSchema
>

export const DiscountReasonRatecardUsageSchema = Schema.Struct({
  type: Schema.Literal('ratecard_usage'),
  quantity: NumericSchema.annotate({
    description: 'The quantity of the usage discount.\n\nMust be positive.',
  }),
  correlationId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({ description: 'The reason for the discount is a ratecard usage.' })

export type DiscountReasonRatecardUsage = Schema.Schema.Type<
  typeof DiscountReasonRatecardUsageSchema
>

export const BillingDiscountReasonSchema = Schema.Union([
  (() => {
    const M0 = DiscountReasonMaximumSpendSchema
    const M1 = Schema.Struct({ type: Schema.Literal('maximum_spend') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = DiscountReasonRatecardPercentageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ratecard_percentage') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = DiscountReasonRatecardUsageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ratecard_usage') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'The reason for the discount.' })

export type BillingDiscountReason = Schema.Schema.Type<typeof BillingDiscountReasonSchema>

export const BillingDiscountUsageSchema = Schema.Struct({
  quantity: NumericSchema.annotate({
    description: 'The quantity of the usage discount.\n\nMust be positive.',
  }),
  correlationId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({ description: 'A usage discount.' })

export type BillingDiscountUsage = Schema.Schema.Type<typeof BillingDiscountUsageSchema>

export const BillingDiscountsSchema = Schema.Struct({
  percentage: Schema.optionalKey(
    BillingDiscountPercentageSchema.annotate({ description: 'The percentage discount.' }),
  ),
  usage: Schema.optionalKey(
    BillingDiscountUsageSchema.annotate({ description: 'The usage discount.' }),
  ),
}).annotate({ description: 'A discount by type.' })

export type BillingDiscounts = Schema.Schema.Type<typeof BillingDiscountsSchema>

export const CustomerUsageAttributionSchema = Schema.Struct({
  subjectKeys: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'SubjectKey is a key that is used to identify a subject.' }),
  )
    .check(Schema.isMinLength(0))
    .annotate({
      description:
        'The subjects that are attributed to the customer.\nCan be empty when no subjects are associated with the customer.',
    }),
}).annotate({
  description:
    'Mapping to attribute metered usage to the customer.\nOne customer can have zero or more subjects,\nbut one subject can only belong to one customer.',
})

export type CustomerUsageAttribution = Schema.Schema.Type<typeof CustomerUsageAttributionSchema>

export const BillingInvoiceCustomerExtendedDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the party (if available)',
      readOnly: true,
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'An optional unique key of the party (if available)' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Legal name or representation of the organization.' }),
  ),
  taxId: Schema.optionalKey(
    BillingPartyTaxIdentitySchema.annotate({
      description:
        "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
    }),
  ),
  addresses: Schema.optionalKey(
    Schema.Array(AddressSchema)
      .check(Schema.isMaxLength(1))
      .annotate({
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
  ),
  usageAttribution: CustomerUsageAttributionSchema.annotate({
    description: 'Mapping to attribute metered usage to the customer',
  }),
}).annotate({
  description:
    'BillingInvoiceCustomerExtendedDetails is a collection of fields that are used to extend the billing party details for invoices.\n\nThese fields contain the OpenMeter specific details for the customer, that are not strictly required for the invoice itself.',
})

export type BillingInvoiceCustomerExtendedDetails = Schema.Schema.Type<
  typeof BillingInvoiceCustomerExtendedDetailsSchema
>

export const BillingPartyReplaceUpdateSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'An optional unique key of the party (if available)' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Legal name or representation of the organization.' }),
  ),
  taxId: Schema.optionalKey(
    BillingPartyTaxIdentitySchema.annotate({
      description:
        "The entity's legal ID code used for tax purposes. They may have\nother numbers, but we're only interested in those valid for tax purposes.",
    }),
  ),
  addresses: Schema.optionalKey(
    Schema.Array(AddressSchema)
      .check(Schema.isMaxLength(1))
      .annotate({
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
  ),
}).annotate({ description: 'Resource update operation model.' })

export type BillingPartyReplaceUpdate = Schema.Schema.Type<typeof BillingPartyReplaceUpdateSchema>

export const BillingProfileSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  supplier: BillingPartySchema.annotate({
    description:
      'The name and contact information for the supplier this billing profile represents',
  }),
  workflow: BillingWorkflowSchema.annotate({
    description: 'The billing workflow settings for this profile',
    readOnly: true,
  }),
  apps: BillingProfileAppsOrReferenceSchema.annotate({
    description:
      'The applications used by this billing profile.\n\nExpand settings govern if this includes the whole app object or just the ID references.',
    readOnly: true,
  }),
  default: Schema.Boolean.annotate({ description: 'Is this the default profile?' }),
}).annotate({ description: 'BillingProfile represents a billing profile' })

export type BillingProfile = Schema.Schema.Type<typeof BillingProfileSchema>

export const BillingProfileAppsCreateSchema = Schema.Struct({
  tax: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate(
    {
      description: 'The tax app used for this workflow',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    },
  ),
  invoicing: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The invoicing app used for this workflow',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  payment: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The payment app used for this workflow',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
}).annotate({
  description:
    "BillingProfileAppsCreate represents the input for creating a billing profile's apps",
})

export type BillingProfileAppsCreate = Schema.Schema.Type<typeof BillingProfileAppsCreateSchema>

export const BillingWorkflowCreateSchema = Schema.Struct({
  collection: Schema.optionalKey(
    BillingWorkflowCollectionSettingsSchema.annotate({
      description: 'The collection settings for this workflow',
    }),
  ),
  invoicing: Schema.optionalKey(
    BillingWorkflowInvoicingSettingsSchema.annotate({
      description: 'The invoicing settings for this workflow',
    }),
  ),
  payment: Schema.optionalKey(
    BillingWorkflowPaymentSettingsSchema.annotate({
      description: 'The payment settings for this workflow',
    }),
  ),
  tax: Schema.optionalKey(
    BillingWorkflowTaxSettingsSchema.annotate({
      description: 'The tax settings for this workflow',
    }),
  ),
}).annotate({ description: 'Resource create operation model.' })

export type BillingWorkflowCreate = Schema.Schema.Type<typeof BillingWorkflowCreateSchema>

export const BillingProfileCreateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  supplier: BillingPartySchema.annotate({
    description:
      'The name and contact information for the supplier this billing profile represents',
  }),
  default: Schema.Boolean.annotate({ description: 'Is this the default profile?' }),
  workflow: BillingWorkflowCreateSchema.annotate({
    description: 'The billing workflow settings for this profile.',
  }),
  apps: BillingProfileAppsCreateSchema.annotate({
    description: 'The apps used by this billing profile.',
  }),
}).annotate({
  description: 'BillingProfileCreate represents the input for creating a billing profile',
})

export type BillingProfileCreate = Schema.Schema.Type<typeof BillingProfileCreateSchema>

export const BillingProfileCustomerOverrideSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  billingProfileId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The billing profile this override is associated with.\n\nIf empty the default profile is looked up dynamically.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The customer id this override is associated with.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
}).annotate({ description: 'Customer override values.' })

export type BillingProfileCustomerOverride = Schema.Schema.Type<
  typeof BillingProfileCustomerOverrideSchema
>

export const BillingProfileCustomerOverrideCreateSchema = Schema.Struct({
  billingProfileId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({
  description: 'Payload for creating a new or updating an existing customer override.',
})

export type BillingProfileCustomerOverrideCreate = Schema.Schema.Type<
  typeof BillingProfileCustomerOverrideCreateSchema
>

export const BillingProfileCustomerOverrideExpandSchema = Schema.Literals([
  'apps',
  'customer',
]).annotate({ description: 'CustomerOverrideExpand specifies the parts of the profile to expand.' })

export type BillingProfileCustomerOverrideExpand = Schema.Schema.Type<
  typeof BillingProfileCustomerOverrideExpandSchema
>

export const BillingProfileCustomerOverrideOrderBySchema = Schema.Literals([
  'customerId',
  'customerName',
  'customerKey',
  'customerPrimaryEmail',
  'customerCreatedAt',
]).annotate({ description: 'Order by options for customers.' })

export type BillingProfileCustomerOverrideOrderBy = Schema.Schema.Type<
  typeof BillingProfileCustomerOverrideOrderBySchema
>

export const SubscriptionStatusSchema = Schema.Literals([
  'active',
  'inactive',
  'canceled',
  'scheduled',
]).annotate({ description: 'Subscription status.' })

export type SubscriptionStatus = Schema.Schema.Type<typeof SubscriptionStatusSchema>

export const PlanReferenceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'The plan ID.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'The plan key.' }),
  version: Schema.Number.check(Schema.isInt()).annotate({ description: 'The plan version.' }),
}).annotate({ description: 'References an exact plan.' })

export type PlanReference = Schema.Schema.Type<typeof PlanReferenceSchema>

export const SubscriptionCostBasisModeSchema = Schema.Literals(['dynamic', 'pinned']).annotate({
  description: 'Controls how custom-currency cost bases are selected for the subscription.',
})

export type SubscriptionCostBasisMode = Schema.Schema.Type<typeof SubscriptionCostBasisModeSchema>

export const SubscriptionCostBasisPinSchema = Schema.Struct({
  customCurrencyId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The managed custom currency ID.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  invoiceCurrency: CurrencyCodeSchema.annotate({
    description: 'The fiat currency in which the subscription is invoiced.',
    readOnly: true,
  }),
  costBasisId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The pinned cost basis resource ID.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
}).annotate({ description: 'A cost basis pinned to a custom-currency pair for the subscription.' })

export type SubscriptionCostBasisPin = Schema.Schema.Type<typeof SubscriptionCostBasisPinSchema>

export const ProRatingModeSchema = Schema.Literal('prorate_prices').annotate({
  description: 'Pro-rating mode options for handling billing period changes.',
})

export type ProRatingMode = Schema.Schema.Type<typeof ProRatingModeSchema>

export const ProRatingConfigSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether pro-rating is enabled for this plan.',
  }),
  mode: ProRatingModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('prorate_prices')),
  ).annotate({ description: 'How to handle pro-rating for billing period changes.' }),
}).annotate({ description: 'Configuration for pro-rating behavior.' })

export type ProRatingConfig = Schema.Schema.Type<typeof ProRatingConfigSchema>

export const BillingSettlementModeSchema = Schema.Literals([
  'credit_then_invoice',
  'credit_only',
]).annotate({
  description:
    'The settlement mode of a plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced. This is the default and most common settlement mode.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.',
})

export type BillingSettlementMode = Schema.Schema.Type<typeof BillingSettlementModeSchema>

export const SubscriptionSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  alignment: Schema.optionalKey(
    AlignmentSchema.annotate({ description: 'Alignment configuration for the plan.' }),
  ),
  status: SubscriptionStatusSchema.annotate({
    description: 'The status of the subscription.',
    readOnly: true,
  }),
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The customer ID of the subscription.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  plan: Schema.optionalKey(
    PlanReferenceSchema.annotate({ description: 'The plan of the subscription.' }),
  ),
  currency: CurrencyCodeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'The fiat currency in which the subscription is invoiced.',
  }),
  costBasisMode: SubscriptionCostBasisModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('dynamic')),
  ).annotate({
    description:
      'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
    readOnly: true,
  }),
  costBasisPins: Schema.Array(SubscriptionCostBasisPinSchema).annotate({
    description: 'Cost bases pinned to custom-currency pairs for this subscription.',
    readOnly: true,
  }),
  billingCadence: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).annotate({
    description:
      'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    jsonSchemaExamples: ['P1M'],
    readOnly: true,
  }),
  proRatingConfig: ProRatingConfigSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({ enabled: true, mode: 'prorate_prices' })),
  ).annotate({
    description: 'The pro-rating configuration for the subscriptions.',
    readOnly: true,
  }),
  billingAnchor: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The normalizedbilling anchor of the subscription.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  billingStartsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  settlementMode: BillingSettlementModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('credit_then_invoice')),
  ).annotate({
    description:
      'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
    readOnly: true,
  }),
}).annotate({ description: 'Subscription is an exact subscription instance.' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const CustomerSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
    }),
  ),
  usageAttribution: Schema.optionalKey(
    CustomerUsageAttributionSchema.annotate({
      description:
        'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
    }),
  ),
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary email address of the customer.' }),
  ),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({
      description: 'Currency of the customer.\nUsed for billing, tax and invoicing.',
    }),
  ),
  billingAddress: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'The billing address of the customer.\nUsed for tax and invoicing.',
    }),
  ),
  currentSubscriptionId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'The ID of the Subscription if the customer has one.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(SubscriptionSchema).annotate({
      description:
        'The subscriptions of the customer.\nOnly with the `subscriptions` expand option.',
      readOnly: true,
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A customer object.',
  jsonSchemaExamples: [
    {
      id: '01G65Z755AFWAKHE12NY0CQ9FH',
      name: 'ACME Inc.',
      usageAttribution: { subjectKeys: ['my_subject_key'] },
      createdAt: '2024-01-01T01:01:01.001Z',
      updatedAt: '2024-01-01T01:01:01.001Z',
    },
  ],
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const BillingProfileCustomerOverrideWithDetailsSchema = Schema.Struct({
  customerOverride: Schema.optionalKey(
    BillingProfileCustomerOverrideSchema.annotate({
      description:
        'The customer override values.\n\nIf empty the merged values are calculated based on the default profile.',
    }),
  ),
  baseBillingProfileId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description:
      'The billing profile the customerProfile is associated with at the time of query.\n\ncustomerOverride contains the explicit mapping set in the customer override object. If that is\nempty, then the baseBillingProfileId is the default profile.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  customerProfile: Schema.optionalKey(
    BillingCustomerProfileSchema.annotate({
      description: 'Merged billing profile with the customer specific overrides.',
    }),
  ),
  customer: Schema.optionalKey(
    CustomerSchema.annotate({ description: 'The customer this override belongs to.' }),
  ),
}).annotate({ description: 'Customer specific workflow overrides.' })

export type BillingProfileCustomerOverrideWithDetails = Schema.Schema.Type<
  typeof BillingProfileCustomerOverrideWithDetailsSchema
>

export const BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(BillingProfileCustomerOverrideWithDetailsSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type BillingProfileCustomerOverrideWithDetailsPaginatedResponse = Schema.Schema.Type<
  typeof BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema
>

export const BillingProfileCustomerWorkflowOverrideSchema = Schema.Struct({
  collection: Schema.optionalKey(
    BillingWorkflowCollectionSettingsSchema.annotate({
      description: 'The collection settings for this workflow',
    }),
  ),
  invoicing: Schema.optionalKey(
    BillingWorkflowInvoicingSettingsSchema.annotate({
      description: 'The invoicing settings for this workflow',
    }),
  ),
  payment: Schema.optionalKey(
    BillingWorkflowPaymentSettingsSchema.annotate({
      description: 'The payment settings for this workflow',
    }),
  ),
  tax: Schema.optionalKey(
    BillingWorkflowTaxSettingsSchema.annotate({
      description: 'The tax settings for this workflow',
    }),
  ),
  taxApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.annotate({
    description: 'The tax app used for this workflow',
    readOnly: true,
  }),
  invoicingApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.annotate({
    description: 'The invoicing app used for this workflow',
    readOnly: true,
  }),
  paymentApp: AppReadOrCreateOrUpdateOrDeleteOrQuerySchema.annotate({
    description: 'The payment app used for this workflow',
    readOnly: true,
  }),
}).annotate({ description: 'Customer specific workflow overrides.' })

export type BillingProfileCustomerWorkflowOverride = Schema.Schema.Type<
  typeof BillingProfileCustomerWorkflowOverrideSchema
>

export const BillingProfileExpandSchema = Schema.Literal('apps').annotate({
  description: 'BillingProfileExpand details what profile fields to expand',
})

export type BillingProfileExpand = Schema.Schema.Type<typeof BillingProfileExpandSchema>

export const BillingProfileOrderBySchema = Schema.Literals([
  'createdAt',
  'updatedAt',
  'default',
  'name',
]).annotate({ description: 'BillingProfileOrderBy specifies the ordering options for profiles' })

export type BillingProfileOrderBy = Schema.Schema.Type<typeof BillingProfileOrderBySchema>

export const BillingProfilePaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(BillingProfileSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type BillingProfilePaginatedResponse = Schema.Schema.Type<
  typeof BillingProfilePaginatedResponseSchema
>

export const BillingProfileReplaceUpdateWithWorkflowSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  supplier: BillingPartySchema.annotate({
    description:
      'The name and contact information for the supplier this billing profile represents',
  }),
  default: Schema.Boolean.annotate({ description: 'Is this the default profile?' }),
  workflow: BillingWorkflowSchema.annotate({
    description: 'The billing workflow settings for this profile.',
  }),
}).annotate({
  description:
    'BillingProfileReplaceUpdate represents the input for updating a billing profile\n\nThe apps field cannot be updated directly, if an app change is desired a new\nprofile should be created.',
})

export type BillingProfileReplaceUpdateWithWorkflow = Schema.Schema.Type<
  typeof BillingProfileReplaceUpdateWithWorkflowSchema
>

export const BillingWorkflowAppReferenceTypeSchema = Schema.Literals([
  'app_id',
  'app_type',
]).annotate({
  description: 'App reference type specifies the type of reference inside an app reference',
})

export type BillingWorkflowAppReferenceType = Schema.Schema.Type<
  typeof BillingWorkflowAppReferenceTypeSchema
>

export const BillingWorkflowLineResolutionSchema = Schema.Literals(['day', 'period']).annotate({
  description:
    'BillingWorkflowLineResolution specifies how the line items should be resolved in the invoice',
})

export type BillingWorkflowLineResolution = Schema.Schema.Type<
  typeof BillingWorkflowLineResolutionSchema
>

export const CheckoutSessionCustomTextAfterSubmitParamsSchema = Schema.Struct({
  afterSubmit: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1200, {
            expected: 'a string of at most 1200 characters',
          }),
        ),
      ),
    }).annotate({
      description: 'Custom text that should be displayed after the payment confirmation button.',
    }),
  ),
  shippingAddress: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1200, {
            expected: 'a string of at most 1200 characters',
          }),
        ),
      ),
    }).annotate({
      description: 'Custom text that should be displayed alongside shipping address collection.',
    }),
  ),
  submit: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1200, {
            expected: 'a string of at most 1200 characters',
          }),
        ),
      ),
    }).annotate({
      description:
        'Custom text that should be displayed alongside the payment confirmation button.',
    }),
  ),
  termsOfServiceAcceptance: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1200, {
            expected: 'a string of at most 1200 characters',
          }),
        ),
      ),
    }).annotate({
      description:
        'Custom text that should be displayed in place of the default terms of service agreement text.',
    }),
  ),
}).annotate({ description: 'Stripe CheckoutSession.custom_text' })

export type CheckoutSessionCustomTextAfterSubmitParams = Schema.Schema.Type<
  typeof CheckoutSessionCustomTextAfterSubmitParamsSchema
>

export const CheckoutSessionUIModeSchema = Schema.Literals(['embedded', 'hosted']).annotate({
  description: 'Stripe CheckoutSession.ui_mode',
})

export type CheckoutSessionUIMode = Schema.Schema.Type<typeof CheckoutSessionUIModeSchema>

export const ClientAppStartResponseSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'The URL to start the OAuth2 authorization code grant flow.',
  }),
}).annotate({
  description: 'Response from the client app (OpenMeter backend) to start the OAuth2 flow.',
})

export type ClientAppStartResponse = Schema.Schema.Type<typeof ClientAppStartResponseSchema>

export const ConflictProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description:
    'The request could not be completed due to a conflict with the current state of the target resource.',
})

export type ConflictProblemResponse = Schema.Schema.Type<typeof ConflictProblemResponseSchema>

export const CreateCheckoutSessionTaxIdCollectionRequiredSchema = Schema.Literals([
  'if_supported',
  'never',
]).annotate({ description: 'Create Stripe checkout session tax ID collection required.' })

export type CreateCheckoutSessionTaxIdCollectionRequired = Schema.Schema.Type<
  typeof CreateCheckoutSessionTaxIdCollectionRequiredSchema
>

export const CreateCheckoutSessionTaxIdCollectionSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Enable tax ID collection during checkout. Defaults to false.',
  }),
  required: Schema.optionalKey(
    CreateCheckoutSessionTaxIdCollectionRequiredSchema.annotate({
      description: 'Describes whether a tax ID is required during checkout. Defaults to never.',
    }),
  ),
}).annotate({ description: 'Create Stripe checkout session tax ID collection.' })

export type CreateCheckoutSessionTaxIdCollection = Schema.Schema.Type<
  typeof CreateCheckoutSessionTaxIdCollectionSchema
>

export const CreateStripeCheckoutSessionBillingAddressCollectionSchema = Schema.Literals([
  'auto',
  'required',
]).annotate({
  description: 'Specify whether Checkout should collect the customer’s billing address.',
})

export type CreateStripeCheckoutSessionBillingAddressCollection = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionBillingAddressCollectionSchema
>

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema =
  Schema.Literals(['auto', 'hidden']).annotate({
    description: 'Create Stripe checkout session consent collection agreement position.',
  })

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPosition =
  Schema.Schema.Type<
    typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema
  >

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema =
  Schema.Struct({
    position: Schema.optionalKey(
      CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema,
    ),
  }).annotate({ description: 'Create Stripe checkout session payment method reuse agreement.' })

export type CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreement =
  Schema.Schema.Type<
    typeof CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema
  >

export const CreateStripeCheckoutSessionConsentCollectionPromotionsSchema = Schema.Literals([
  'auto',
  'none',
]).annotate({ description: 'Create Stripe checkout session consent collection promotions.' })

export type CreateStripeCheckoutSessionConsentCollectionPromotions = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionConsentCollectionPromotionsSchema
>

export const CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema = Schema.Literals([
  'none',
  'required',
]).annotate({ description: 'Create Stripe checkout session consent collection terms of service.' })

export type CreateStripeCheckoutSessionConsentCollectionTermsOfService = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema
>

export const CreateStripeCheckoutSessionConsentCollectionSchema = Schema.Struct({
  paymentMethodReuseAgreement: Schema.optionalKey(
    CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema.annotate({
      description:
        'Determines the position and visibility of the payment method reuse agreement in the UI.\nWhen set to auto, Stripe’s defaults will be used. When set to hidden, the payment method reuse agreement text will always be hidden in the UI.',
    }),
  ),
  promotions: Schema.optionalKey(
    CreateStripeCheckoutSessionConsentCollectionPromotionsSchema.annotate({
      description:
        'If set to auto, enables the collection of customer consent for promotional communications.\nThe Checkout Session will determine whether to display an option to opt into promotional\ncommunication from the merchant depending on the customer’s locale. Only available to US merchants.',
    }),
  ),
  termsOfService: Schema.optionalKey(
    CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema.annotate({
      description:
        'If set to required, it requires customers to check a terms of service checkbox before being able to pay.\nThere must be a valid terms of service URL set in your Stripe Dashboard settings.\nhttps://dashboard.stripe.com/settings/public',
    }),
  ),
}).annotate({
  description: 'Configure fields for the Checkout Session to gather active consent from customers.',
})

export type CreateStripeCheckoutSessionConsentCollection = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionConsentCollectionSchema
>

export const CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema = Schema.Literals([
  'auto',
  'never',
]).annotate({ description: 'Create Stripe checkout session customer update behavior.' })

export type CreateStripeCheckoutSessionCustomerUpdateBehavior = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema
>

export const CreateStripeCheckoutSessionCustomerUpdateSchema = Schema.Struct({
  address: Schema.optionalKey(
    CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.annotate({
      description:
        'Describes whether Checkout saves the billing address onto customer.address.\nTo always collect a full billing address, use billing_address_collection.\nDefaults to never.',
    }),
  ),
  name: Schema.optionalKey(
    CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.annotate({
      description:
        'Describes whether Checkout saves the name onto customer.name.\nDefaults to never.',
    }),
  ),
  shipping: Schema.optionalKey(
    CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema.annotate({
      description:
        'Describes whether Checkout saves shipping information onto customer.shipping.\nTo collect shipping information, use shipping_address_collection.\nDefaults to never.',
    }),
  ),
}).annotate({
  description: 'Controls what fields on Customer can be updated by the Checkout Session.',
})

export type CreateStripeCheckoutSessionCustomerUpdate = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionCustomerUpdateSchema
>

export const CreateStripeCheckoutSessionRedirectOnCompletionSchema = Schema.Literals([
  'always',
  'if_required',
  'never',
]).annotate({ description: 'Create Stripe checkout session redirect on completion.' })

export type CreateStripeCheckoutSessionRedirectOnCompletion = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionRedirectOnCompletionSchema
>

export const CustomerIdSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
}).annotate({ description: 'Create Stripe checkout session with customer ID.' })

export type CustomerId = Schema.Schema.Type<typeof CustomerIdSchema>

export const CustomerKeySchema = Schema.Struct({ key: Schema.String }).annotate({
  description: 'Create Stripe checkout session with customer key.',
})

export type CustomerKey = Schema.Schema.Type<typeof CustomerKeySchema>

export const CustomerCreateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
    }),
  ),
  usageAttribution: Schema.optionalKey(
    CustomerUsageAttributionSchema.annotate({
      description:
        'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
    }),
  ),
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary email address of the customer.' }),
  ),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({
      description: 'Currency of the customer.\nUsed for billing, tax and invoicing.',
    }),
  ),
  billingAddress: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'The billing address of the customer.\nUsed for tax and invoicing.',
    }),
  ),
}).annotate({ description: 'Resource create operation model.' })

export type CustomerCreate = Schema.Schema.Type<typeof CustomerCreateSchema>

export const CreateStripeCheckoutSessionRequestOptionsSchema = Schema.Struct({
  billingAddressCollection: Schema.optionalKey(
    CreateStripeCheckoutSessionBillingAddressCollectionSchema.annotate({
      description:
        'Specify whether Checkout should collect the customer’s billing address. Defaults to auto.',
    }),
  ),
  cancelURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website.\nThis parameter is not allowed if ui_mode is embedded.',
    }),
  ),
  clientReferenceID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique string to reference the Checkout Session. This can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
    }),
  ),
  customerUpdate: Schema.optionalKey(
    CreateStripeCheckoutSessionCustomerUpdateSchema.annotate({
      description: 'Controls what fields on Customer can be updated by the Checkout Session.',
    }),
  ),
  consentCollection: Schema.optionalKey(
    CreateStripeCheckoutSessionConsentCollectionSchema.annotate({
      description:
        'Configure fields for the Checkout Session to gather active consent from customers.',
    }),
  ),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({ description: 'Three-letter ISO currency code, in lowercase.' }),
  ),
  customText: Schema.optionalKey(
    CheckoutSessionCustomTextAfterSubmitParamsSchema.annotate({
      description: 'Display additional text for your customers using custom text.',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The Epoch time in seconds at which the Checkout Session will expire.\nIt can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.',
      }),
  ),
  locale: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Set of key-value pairs that you can attach to an object.\nThis can be useful for storing additional information about the object in a structured format.\nIndividual keys can be unset by posting an empty value to them.\nAll keys can be unset by posting an empty value to metadata.',
    }),
  ),
  returnURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method’s app or site.\nThis parameter is required if ui_mode is embedded and redirect-based payment methods are enabled on the session.',
    }),
  ),
  successURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to which Stripe should send customers when payment or setup is complete.\nThis parameter is not allowed if ui_mode is embedded.\nIf you’d like to use information from the successful Checkout Session on your page, read the guide on customizing your success page:\nhttps://docs.stripe.com/payments/checkout/custom-success-page',
    }),
  ),
  uiMode: Schema.optionalKey(
    CheckoutSessionUIModeSchema.annotate({
      description: 'The UI mode of the Session. Defaults to hosted.',
    }),
  ),
  paymentMethodTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of the types of payment methods (e.g., card) this Checkout Session can accept.',
    }),
  ),
  redirectOnCompletion: Schema.optionalKey(
    CreateStripeCheckoutSessionRedirectOnCompletionSchema.annotate({
      description:
        'This parameter applies to ui_mode: embedded. Defaults to always.\nLearn more about the redirect behavior of embedded sessions at\nhttps://docs.stripe.com/payments/checkout/custom-success-page?payment-ui=embedded-form',
    }),
  ),
  taxIdCollection: Schema.optionalKey(
    CreateCheckoutSessionTaxIdCollectionSchema.annotate({
      description: 'Controls tax ID collection during checkout.',
    }),
  ),
}).annotate({
  description:
    'Create Stripe checkout session options\nSee https://docs.stripe.com/api/checkout/sessions/create',
})

export type CreateStripeCheckoutSessionRequestOptions = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionRequestOptionsSchema
>

export const CreateStripeCheckoutSessionRequestSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'If not provided, the default Stripe app is used if any.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  customer: Schema.Union([CustomerIdSchema, CustomerKeySchema, CustomerCreateSchema]).annotate({
    description:
      'Provide a customer ID or key to use an existing OpenMeter customer.\nor provide a customer object to create a new customer.',
  }),
  stripeCustomerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Stripe customer ID.\nIf not provided OpenMeter creates a new Stripe customer or\nuses the OpenMeter customer's default Stripe customer ID.",
    }),
  ),
  options: CreateStripeCheckoutSessionRequestOptionsSchema.annotate({
    description: 'Options passed to Stripe when creating the checkout session.',
  }),
}).annotate({
  description: 'Create Stripe checkout session request.',
  jsonSchemaExamples: [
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

export type CreateStripeCheckoutSessionRequest = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionRequestSchema
>

export const StripeCheckoutSessionModeSchema = Schema.Literal('setup').annotate({
  description: 'Stripe CheckoutSession.mode',
})

export type StripeCheckoutSessionMode = Schema.Schema.Type<typeof StripeCheckoutSessionModeSchema>

export const CreateStripeCheckoutSessionResultSchema = Schema.Struct({
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The OpenMeter customer ID.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  stripeCustomerId: Schema.String.annotate({ description: 'The Stripe customer ID.' }),
  sessionId: Schema.String.annotate({ description: 'The checkout session ID.' }),
  setupIntentId: Schema.String.annotate({ description: 'The checkout session setup intent ID.' }),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client secret of the checkout session.\nThis can be used to initialize Stripe.js for your client-side implementation.',
    }),
  ),
  clientReferenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique string to reference the Checkout Session.\nThis can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
    }),
  ),
  customerEmail: Schema.optionalKey(
    Schema.String.annotate({ description: "Customer's email address provided to Stripe." }),
  ),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({ description: 'Three-letter ISO currency code, in lowercase.' }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp at which the checkout session was created.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp at which the checkout session will expire.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Set of key-value pairs attached to the checkout session.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status of the checkout session.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to show the checkout session.' }),
  ),
  mode: StripeCheckoutSessionModeSchema.annotate({ description: 'Mode\nAlways `setup` for now.' }),
  cancelURL: Schema.optionalKey(Schema.String.annotate({ description: 'Cancel URL.' })),
  successURL: Schema.optionalKey(Schema.String.annotate({ description: 'Success URL.' })),
  returnURL: Schema.optionalKey(Schema.String.annotate({ description: 'Return URL.' })),
}).annotate({ description: 'Create Stripe Checkout Session response.' })

export type CreateStripeCheckoutSessionResult = Schema.Schema.Type<
  typeof CreateStripeCheckoutSessionResultSchema
>

export const CreateStripeCustomerPortalSessionParamsSchema = Schema.Struct({
  configurationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
    }),
  ),
  returnUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
    }),
  ),
}).annotate({ description: 'Stripe customer portal request params.' })

export type CreateStripeCustomerPortalSessionParams = Schema.Schema.Type<
  typeof CreateStripeCustomerPortalSessionParamsSchema
>

export const InvoiceNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({
  description:
    'InvoiceNumber is a unique identifier for the invoice, generated by the\ninvoicing app.\n\nThe uniqueness depends on a lot of factors:\n- app setting (unique per app or unique per customer)\n- multiple app scenarios (multiple apps generating invoices with the same prefix)',
  jsonSchemaExamples: ['INV-2024-01-01-01'],
})

export type InvoiceNumber = Schema.Schema.Type<typeof InvoiceNumberSchema>

export const InvoiceDocumentRefTypeSchema = Schema.Literal('credit_note_original_invoice').annotate(
  { description: 'InvoiceDocumentRefType defines the type of document that is being referenced.' },
)

export type InvoiceDocumentRefType = Schema.Schema.Type<typeof InvoiceDocumentRefTypeSchema>

export const InvoiceGenericDocumentRefSchema = Schema.Struct({
  type: InvoiceDocumentRefTypeSchema.annotate({
    description: 'Type of the document referenced.',
    readOnly: true,
  }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable description on why this reference is here or needs to be used.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional details about the document.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Omitted fields:\nperiod: Tax period in which the referred document had an effect required by some tax regimes and formats.\nstamps: Seals of approval from other organisations that may need to be listed.\next: \tExtensions for additional codes that may be required.',
})

export type InvoiceGenericDocumentRef = Schema.Schema.Type<typeof InvoiceGenericDocumentRefSchema>

export const CreditNoteOriginalInvoiceRefSchema = InvoiceGenericDocumentRefSchema.annotate({
  description:
    'CreditNoteOriginalInvoiceRef is used to reference the original invoice that a credit note is based on.',
})

export type CreditNoteOriginalInvoiceRef = Schema.Schema.Type<
  typeof CreditNoteOriginalInvoiceRefSchema
>

export const CurrencySchema = Schema.Struct({
  code: CurrencyCodeSchema.annotate({ description: 'The currency ISO code.' }),
  name: Schema.String.annotate({ description: 'The currency name.' }),
  symbol: Schema.String.annotate({ description: 'The currency symbol.' }),
  subunits: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Subunit of the currency.',
  }),
}).annotate({ description: 'Currency describes a currency supported by OpenMeter.' })

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const CurrencyCodeOrCustomSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 24, {
    expected: 'a string of at most 24 characters',
  }),
).annotate({ description: 'Fiat or managed custom currency code.' })

export type CurrencyCodeOrCustom = Schema.Schema.Type<typeof CurrencyCodeOrCustomSchema>

export const CustomInvoicingCustomerAppDataSchema = Schema.Struct({
  app: Schema.optionalKey(
    CustomInvoicingAppSchema.annotate({
      description: 'The installed custom invoicing app this data belongs to.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'The app ID.\nIf not provided, it will use the global default for the app type.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  type: Schema.Literal('custom_invoicing').annotate({ description: 'The app name.' }),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'Metadata to be used by the custom invoicing provider.',
    }),
  ),
}).annotate({ description: 'Custom Invoicing Customer App Data.' })

export type CustomInvoicingCustomerAppData = Schema.Schema.Type<
  typeof CustomInvoicingCustomerAppDataSchema
>

export const CustomInvoicingLineExternalIdMappingSchema = Schema.Struct({
  lineId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({ description: 'The line ID.', jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
  externalId: Schema.String.annotate({
    description: "The external ID (e.g. custom invoicing system's ID).",
  }),
}).annotate({ description: 'Mapping between lines and external IDs.' })

export type CustomInvoicingLineExternalIdMapping = Schema.Schema.Type<
  typeof CustomInvoicingLineExternalIdMappingSchema
>

export const CustomInvoicingLineDiscountExternalIdMappingSchema = Schema.Struct({
  lineDiscountId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The line discount ID.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  externalId: Schema.String.annotate({
    description: "The external ID (e.g. custom invoicing system's ID).",
  }),
}).annotate({ description: 'Mapping between line discounts and external IDs.' })

export type CustomInvoicingLineDiscountExternalIdMapping = Schema.Schema.Type<
  typeof CustomInvoicingLineDiscountExternalIdMappingSchema
>

export const CustomInvoicingSyncResultSchema = Schema.Struct({
  invoiceNumber: Schema.optionalKey(
    InvoiceNumberSchema.annotate({
      description: "If set the invoice's number will be set to this value.",
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "If set the invoice's invoicing external ID will be set to this value.",
    }),
  ),
  lineExternalIds: Schema.optionalKey(
    Schema.Array(CustomInvoicingLineExternalIdMappingSchema).annotate({
      description:
        "If set the invoice's line external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
    }),
  ),
  lineDiscountExternalIds: Schema.optionalKey(
    Schema.Array(CustomInvoicingLineDiscountExternalIdMappingSchema).annotate({
      description:
        "If set the invoice's line discount external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
    }),
  ),
}).annotate({
  description:
    "Information to synchronize the invoice.\n\nCan be used to store external app's IDs on the invoice or lines.",
})

export type CustomInvoicingSyncResult = Schema.Schema.Type<typeof CustomInvoicingSyncResultSchema>

export const CustomInvoicingDraftSynchronizedRequestSchema = Schema.Struct({
  invoicing: Schema.optionalKey(
    CustomInvoicingSyncResultSchema.annotate({ description: 'The result of the synchronization.' }),
  ),
}).annotate({ description: 'Information to finalize the draft details of an invoice.' })

export type CustomInvoicingDraftSynchronizedRequest = Schema.Schema.Type<
  typeof CustomInvoicingDraftSynchronizedRequestSchema
>

export const CustomInvoicingFinalizedInvoicingRequestSchema = Schema.Struct({
  invoiceNumber: Schema.optionalKey(
    InvoiceNumberSchema.annotate({
      description: "If set the invoice's number will be set to this value.",
    }),
  ),
  sentToCustomerAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "If set the invoice's sent to customer at will be set to this value.",
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
}).annotate({ description: 'Information to finalize the invoicing details of an invoice.' })

export type CustomInvoicingFinalizedInvoicingRequest = Schema.Schema.Type<
  typeof CustomInvoicingFinalizedInvoicingRequestSchema
>

export const CustomInvoicingFinalizedPaymentRequestSchema = Schema.Struct({
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "If set the invoice's payment external ID will be set to this value.",
    }),
  ),
}).annotate({ description: 'Information to finalize the payment details of an invoice.' })

export type CustomInvoicingFinalizedPaymentRequest = Schema.Schema.Type<
  typeof CustomInvoicingFinalizedPaymentRequestSchema
>

export const CustomInvoicingFinalizedRequestSchema = Schema.Struct({
  invoicing: Schema.optionalKey(
    CustomInvoicingFinalizedInvoicingRequestSchema.annotate({
      description: 'The result of the synchronization.',
    }),
  ),
  payment: Schema.optionalKey(
    CustomInvoicingFinalizedPaymentRequestSchema.annotate({
      description: 'The result of the payment synchronization.',
    }),
  ),
}).annotate({
  description:
    'Information to finalize the invoice.\n\nIf invoicing.invoiceNumber is not set, then a new invoice number will be generated (INV- prefix).',
})

export type CustomInvoicingFinalizedRequest = Schema.Schema.Type<
  typeof CustomInvoicingFinalizedRequestSchema
>

export const CustomInvoicingPaymentTriggerSchema = Schema.Literals([
  'paid',
  'payment_failed',
  'payment_uncollectible',
  'payment_overdue',
  'action_required',
  'void',
]).annotate({ description: 'Payment trigger to execute on a finalized invoice.' })

export type CustomInvoicingPaymentTrigger = Schema.Schema.Type<
  typeof CustomInvoicingPaymentTriggerSchema
>

export const CustomInvoicingUpdatePaymentStatusRequestSchema = Schema.Struct({
  trigger: CustomInvoicingPaymentTriggerSchema.annotate({
    description: 'The trigger to be executed on the invoice.',
  }),
}).annotate({
  description:
    "Update payment status request.\n\nCan be used to manipulate invoice's payment status (when custominvoicing app is being used).",
})

export type CustomInvoicingUpdatePaymentStatusRequest = Schema.Schema.Type<
  typeof CustomInvoicingUpdatePaymentStatusRequestSchema
>

export const PlanPhaseSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A semi-unique identifier for the resource.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  duration: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ),
  ).annotate({ description: 'The duration of the phase.', jsonSchemaExamples: ['P1Y'] }),
  rateCards: Schema.Array(RateCardSchema).annotate({ description: 'The rate cards of the plan.' }),
}).annotate({
  description:
    "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.",
})

export type PlanPhase = Schema.Schema.Type<typeof PlanPhaseSchema>

export const CustomPlanInputSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  alignment: Schema.optionalKey(
    AlignmentSchema.annotate({ description: 'Alignment configuration for the plan.' }),
  ),
  currency: CurrencyCodeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'The currency code of the plan.',
  }),
  billingCadence: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).annotate({
    description:
      'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    jsonSchemaExamples: ['P1M'],
  }),
  proRatingConfig: ProRatingConfigSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({ enabled: true, mode: 'prorate_prices' })),
  ).annotate({
    description: 'Default pro-rating configuration for subscriptions using this plan.',
  }),
  settlementMode: BillingSettlementModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('credit_then_invoice')),
  ).annotate({
    description:
      'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  }),
  phases: Schema.Array(PlanPhaseSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
})
  .annotate({ description: 'The template for omitting properties.' })
  .annotate({
    description: 'Plan input for custom subscription creation (without key and version).',
  })

export type CustomPlanInput = Schema.Schema.Type<typeof CustomPlanInputSchema>

export const SubscriptionTimingEnumSchema = Schema.Literals([
  'immediate',
  'next_billing_cycle',
]).annotate({
  description:
    'Subscription edit timing.\nWhen immediate, the requested changes take effect immediately.\nWhen nextBillingCycle, the requested changes take effect at the next billing cycle.',
})

export type SubscriptionTimingEnum = Schema.Schema.Type<typeof SubscriptionTimingEnumSchema>

export const SubscriptionTimingSchema = Schema.Union([
  SubscriptionTimingEnumSchema,
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
]).annotate({
  description:
    'Subscription edit timing defined when the changes should take effect.\nIf the provided configuration is not supported by the subscription, an error will be returned.',
})

export type SubscriptionTiming = Schema.Schema.Type<typeof SubscriptionTimingSchema>

export const CustomSubscriptionChangeSchema = Schema.Struct({
  timing: SubscriptionTimingSchema.annotate({
    description:
      'Timing configuration for the change, when the change should take effect.\nFor changing a subscription, the accepted values depend on the subscription configuration.',
  }),
  billingAnchor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  costBasisMode: SubscriptionCostBasisModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('dynamic')),
  ).annotate({
    description: 'Controls how custom-currency cost bases are selected for the new subscription.',
  }),
  customPlan: CustomPlanInputSchema.annotate({
    description: 'The custom plan description which defines the Subscription.',
  }),
}).annotate({ description: 'Change a custom subscription.' })

export type CustomSubscriptionChange = Schema.Schema.Type<typeof CustomSubscriptionChangeSchema>

export const CustomSubscriptionCreateSchema = Schema.Struct({
  costBasisMode: SubscriptionCostBasisModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('dynamic')),
  ).annotate({
    description: 'Controls how custom-currency cost bases are selected for the new subscription.',
  }),
  customPlan: CustomPlanInputSchema.annotate({
    description: 'The custom plan description which defines the Subscription.',
  }),
  timing: SubscriptionTimingSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('immediate')),
  ).annotate({
    description:
      'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
  }),
  customerId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  customerKey: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'The key of the customer. Provide either the key or ID.' }),
  ),
  billingAnchor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  billingStartsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
}).annotate({ description: 'Create a custom subscription.' })

export type CustomSubscriptionCreate = Schema.Schema.Type<typeof CustomSubscriptionCreateSchema>

export const EntitlementValueSchema = Schema.Struct({
  hasAccess: Schema.Boolean.annotate({
    description:
      'Whether the subject has access to the feature. Shared accross all entitlement types.',
    jsonSchemaExamples: [true],
    readOnly: true,
  }),
  balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
      jsonSchemaExamples: [100],
      readOnly: true,
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Only available for metered entitlements. Returns the total feature usage in the current period.',
      jsonSchemaExamples: [50],
      readOnly: true,
    }),
  ),
  overage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
      jsonSchemaExamples: [0],
      readOnly: true,
    }),
  ),
  totalAvailableGrantAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
      jsonSchemaExamples: [100],
      readOnly: true,
    }),
  ),
  config: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only available for static entitlements. The JSON parsable config of the entitlement.',
      jsonSchemaExamples: ['{ key: "value" }'],
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Entitlements are the core of OpenMeter access management. They define access to features for subjects. Entitlements can be metered, boolean, or static.',
})

export type EntitlementValue = Schema.Schema.Type<typeof EntitlementValueSchema>

export const CustomerAccessSchema = Schema.Struct({
  entitlements: Schema.Record(Schema.String, EntitlementValueSchema).annotate({
    description:
      'Map of entitlements the customer has access to.\nThe key is the feature key, the value is the entitlement value + the entitlement ID.',
    readOnly: true,
  }),
}).annotate({ description: 'CustomerAccess describes what features the customer has access to.' })

export type CustomerAccess = Schema.Schema.Type<typeof CustomerAccessSchema>

export const StripeCustomerAppDataSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'The app ID.\nIf not provided, it will use the global default for the app type.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  type: Schema.Literal('stripe').annotate({ description: 'The app name.' }),
  stripeCustomerId: Schema.String.annotate({ description: 'The Stripe customer ID.' }),
  stripeDefaultPaymentMethodId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Stripe default payment method ID.' }),
  ),
  app: Schema.optionalKey(
    StripeAppSchema.annotate({
      description: 'The installed stripe app this data belongs to.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Stripe Customer App Data.',
  jsonSchemaExamples: [{ type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' }],
})

export type StripeCustomerAppData = Schema.Schema.Type<typeof StripeCustomerAppDataSchema>

export const SandboxCustomerAppDataSchema = Schema.Struct({
  app: Schema.optionalKey(
    SandboxAppSchema.annotate({
      description: 'The installed sandbox app this data belongs to.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'The app ID.\nIf not provided, it will use the global default for the app type.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  type: Schema.Literal('sandbox').annotate({ description: 'The app name.' }),
}).annotate({ description: 'Sandbox Customer App Data.' })

export type SandboxCustomerAppData = Schema.Schema.Type<typeof SandboxCustomerAppDataSchema>

export const CustomerAppDataSchema = Schema.Union([
  (() => {
    const M0 = StripeCustomerAppDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('stripe') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = SandboxCustomerAppDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sandbox') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = CustomInvoicingCustomerAppDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('custom_invoicing') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
})

export type CustomerAppData = Schema.Schema.Type<typeof CustomerAppDataSchema>

export const StripeCustomerAppDataCreateOrUpdateItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'The app ID.\nIf not provided, it will use the global default for the app type.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  type: Schema.Literal('stripe').annotate({ description: 'The app name.' }),
  stripeCustomerId: Schema.String.annotate({ description: 'The Stripe customer ID.' }),
  stripeDefaultPaymentMethodId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Stripe default payment method ID.' }),
  ),
}).annotate({
  description: 'Stripe Customer App Data.',
  jsonSchemaExamples: [{ type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' }],
})

export type StripeCustomerAppDataCreateOrUpdateItem = Schema.Schema.Type<
  typeof StripeCustomerAppDataCreateOrUpdateItemSchema
>

export const CustomerAppDataCreateOrUpdateItemSchema = Schema.Union([
  (() => {
    const M0 = StripeCustomerAppDataCreateOrUpdateItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('stripe') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = SandboxCustomerAppDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sandbox') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = CustomInvoicingCustomerAppDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('custom_invoicing') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
})

export type CustomerAppDataCreateOrUpdateItem = Schema.Schema.Type<
  typeof CustomerAppDataCreateOrUpdateItemSchema
>

export const CustomerAppDataPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(CustomerAppDataSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type CustomerAppDataPaginatedResponse = Schema.Schema.Type<
  typeof CustomerAppDataPaginatedResponseSchema
>

export const CustomerExpandSchema = Schema.Literal('subscriptions').annotate({
  description: 'CustomerExpand specifies the parts of the customer to expand in the list output.',
})

export type CustomerExpand = Schema.Schema.Type<typeof CustomerExpandSchema>

export const CustomerOrderBySchema = Schema.Literals(['id', 'name', 'createdAt']).annotate({
  description: 'Order by options for customers.',
})

export type CustomerOrderBy = Schema.Schema.Type<typeof CustomerOrderBySchema>

export const CustomerPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(CustomerSchema).annotate({ description: 'The items in the current page.' }),
}).annotate({ description: 'Paginated response' })

export type CustomerPaginatedResponse = Schema.Schema.Type<typeof CustomerPaginatedResponseSchema>

export const CustomerReplaceUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
    }),
  ),
  usageAttribution: Schema.optionalKey(
    CustomerUsageAttributionSchema.annotate({
      description:
        'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
    }),
  ),
  primaryEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary email address of the customer.' }),
  ),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({
      description: 'Currency of the customer.\nUsed for billing, tax and invoicing.',
    }),
  ),
  billingAddress: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'The billing address of the customer.\nUsed for tax and invoicing.',
    }),
  ),
}).annotate({ description: 'Resource update operation model.' })

export type CustomerReplaceUpdate = Schema.Schema.Type<typeof CustomerReplaceUpdateSchema>

export const CustomerSubscriptionOrderBySchema = Schema.Literals([
  'activeFrom',
  'activeTo',
]).annotate({ description: 'Order by options for customer subscriptions.' })

export type CustomerSubscriptionOrderBy = Schema.Schema.Type<
  typeof CustomerSubscriptionOrderBySchema
>

export const DiscountReasonTypeSchema = Schema.Literals([
  'maximum_spend',
  'ratecard_percentage',
  'ratecard_usage',
]).annotate({ description: 'The type of the discount reason.' })

export type DiscountReasonType = Schema.Schema.Type<typeof DiscountReasonTypeSchema>

export const DynamicPriceSchema = Schema.Struct({
  type: Schema.Literal('dynamic').annotate({ description: 'The type of the price.' }),
  multiplier: NumericSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      'The multiplier to apply to the base price to get the dynamic price.\n\nExamples:\n- 0.0: the price is zero\n- 0.5: the price is 50% of the base price\n- 1.0: the price is the same as the base price\n- 1.5: the price is 150% of the base price',
  }),
}).annotate({
  description:
    "Dynamic price.\n\nThe underlying meter's value is considered the base price in the\ncustomer's currency.\n\nThe rate specifies the markup over the price.",
})

export type DynamicPrice = Schema.Schema.Type<typeof DynamicPriceSchema>

export const EditOpSchema = Schema.Literals([
  'add_item',
  'remove_item',
  'unschedule_edit',
  'add_phase',
  'remove_phase',
  'stretch_phase',
]).annotate({ description: 'Enum listing the different operation types.' })

export type EditOp = Schema.Schema.Type<typeof EditOpSchema>

export const EditSubscriptionAddItemSchema = Schema.Struct({
  op: Schema.Literal('add_item'),
  phaseKey: Schema.String,
  rateCard: RateCardSchema,
}).annotate({ description: 'Add a new item to a phase.' })

export type EditSubscriptionAddItem = Schema.Schema.Type<typeof EditSubscriptionAddItemSchema>

export const SubscriptionPhaseCreateSchema = Schema.Struct({
  startAfter: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ),
  ).annotate({
    description:
      'Interval after the subscription starts to transition to the phase.\nWhen null, the phase starts immediately after the subscription starts.',
    jsonSchemaExamples: ['P1Y'],
  }),
  duration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ).annotate({
      description:
        'The intended duration of the new phase.\nDuration is required when the phase will not be the last phase.',
      jsonSchemaExamples: ['P1M'],
    }),
  ),
  discounts: Schema.optionalKey(
    DiscountsSchema.annotate({ description: 'The discounts on the plan.' }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A locally unique identifier for the phase.' }),
  name: Schema.String.annotate({ description: 'The name of the phase.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the phase.' }),
  ),
}).annotate({ description: 'Subscription phase create input.' })

export type SubscriptionPhaseCreate = Schema.Schema.Type<typeof SubscriptionPhaseCreateSchema>

export const EditSubscriptionAddPhaseSchema = Schema.Struct({
  op: Schema.Literal('add_phase'),
  phase: SubscriptionPhaseCreateSchema,
}).annotate({ description: 'Add a new phase' })

export type EditSubscriptionAddPhase = Schema.Schema.Type<typeof EditSubscriptionAddPhaseSchema>

export const EditSubscriptionRemoveItemSchema = Schema.Struct({
  op: Schema.Literal('remove_item'),
  phaseKey: Schema.String,
  itemKey: Schema.String,
}).annotate({ description: 'Remove an item from a phase.' })

export type EditSubscriptionRemoveItem = Schema.Schema.Type<typeof EditSubscriptionRemoveItemSchema>

export const RemovePhaseShiftingSchema = Schema.Literals(['next', 'prev']).annotate({
  description: 'The direction of the phase shift when a phase is removed.',
})

export type RemovePhaseShifting = Schema.Schema.Type<typeof RemovePhaseShiftingSchema>

export const EditSubscriptionRemovePhaseSchema = Schema.Struct({
  op: Schema.Literal('remove_phase'),
  phaseKey: Schema.String,
  shift: RemovePhaseShiftingSchema,
}).annotate({ description: 'Remove a phase' })

export type EditSubscriptionRemovePhase = Schema.Schema.Type<
  typeof EditSubscriptionRemovePhaseSchema
>

export const EditSubscriptionStretchPhaseSchema = Schema.Struct({
  op: Schema.Literal('stretch_phase'),
  phaseKey: Schema.String,
  extendBy: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ),
}).annotate({ description: 'Stretch a phase' })

export type EditSubscriptionStretchPhase = Schema.Schema.Type<
  typeof EditSubscriptionStretchPhaseSchema
>

export const EditSubscriptionUnscheduleEditSchema = Schema.Struct({
  op: Schema.Literal('unschedule_edit'),
}).annotate({ description: 'Unschedules any edits from the current phase.' })

export type EditSubscriptionUnscheduleEdit = Schema.Schema.Type<
  typeof EditSubscriptionUnscheduleEditSchema
>

export const RecurringPeriodSchema = Schema.Struct({
  interval: RecurringPeriodIntervalSchema.annotate({
    description:
      'The unit of time for the interval. Heuristically maps ISO duraitons to enum values or returns the ISO duration.',
  }),
  anchor: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'A date-time anchor to base the recurring period on.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  intervalISO: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).annotate({ description: 'The unit of time for the interval in ISO8601 format.' }),
}).annotate({
  description: 'Recurring period with an interval and an anchor.',
  jsonSchemaExamples: [{ interval: 'DAY', intervalISO: 'P1D', anchor: '2023-01-01T01:01:01.001Z' }],
  jsonSchemaDeprecated: true,
})

export type RecurringPeriod = Schema.Schema.Type<typeof RecurringPeriodSchema>

export const EntitlementMeteredSchema = Schema.Struct({
  type: Schema.Literal('metered'),
  isSoftLimit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  }),
  isUnlimited: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
    jsonSchemaDeprecated: true,
  }),
  issueAfterReset: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
    }),
  ),
  issueAfterResetPriority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Defines the grant priority for the default grant.' }),
  preserveOverageAtReset: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'The annotations of the entitlement.',
      jsonSchemaExamples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  subjectKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    jsonSchemaExamples: ['customer-1'],
  }),
  featureKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['example-feature-key'],
  }),
  featureId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
  lastReset: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time the last reset happened.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  currentUsagePeriod: PeriodSchema.annotate({
    description: 'The current usage period.',
    readOnly: true,
  }),
  measureUsageFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  usagePeriod: RecurringPeriodSchema.annotate({
    description: 'THe usage period of the entitlement.',
    readOnly: true,
  }),
}).annotate({
  description:
    'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
  jsonSchemaDeprecated: true,
})

export type EntitlementMetered = Schema.Schema.Type<typeof EntitlementMeteredSchema>

export const EntitlementStaticSchema = Schema.Struct({
  type: Schema.Literal('static'),
  config: Schema.String.annotate({
    description:
      'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
    jsonSchemaExamples: ['{ "integrations": ["github"] }'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'The annotations of the entitlement.',
      jsonSchemaExamples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  subjectKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    jsonSchemaExamples: ['customer-1'],
  }),
  featureKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['example-feature-key'],
  }),
  featureId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
  currentUsagePeriod: Schema.optionalKey(
    PeriodSchema.annotate({ description: 'The current usage period.' }),
  ),
  usagePeriod: Schema.optionalKey(
    RecurringPeriodSchema.annotate({ description: 'The defined usage period of the entitlement' }),
  ),
}).annotate({ description: 'A static entitlement.', jsonSchemaDeprecated: true })

export type EntitlementStatic = Schema.Schema.Type<typeof EntitlementStaticSchema>

export const EntitlementBooleanSchema = Schema.Struct({
  type: Schema.Literal('boolean'),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'The annotations of the entitlement.',
      jsonSchemaExamples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  subjectKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    jsonSchemaExamples: ['customer-1'],
  }),
  featureKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['example-feature-key'],
  }),
  featureId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
  currentUsagePeriod: Schema.optionalKey(
    PeriodSchema.annotate({ description: 'The current usage period.' }),
  ),
  usagePeriod: Schema.optionalKey(
    RecurringPeriodSchema.annotate({ description: 'The defined usage period of the entitlement' }),
  ),
}).annotate({
  description: 'Entitlement template of a boolean entitlement.',
  jsonSchemaDeprecated: true,
})

export type EntitlementBoolean = Schema.Schema.Type<typeof EntitlementBooleanSchema>

export const EntitlementSchema = Schema.Union([
  (() => {
    const M0 = EntitlementMeteredSchema
    const M1 = Schema.Struct({ type: Schema.Literal('metered') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EntitlementStaticSchema
    const M1 = Schema.Struct({ type: Schema.Literal('static') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EntitlementBooleanSchema
    const M1 = Schema.Struct({ type: Schema.Literal('boolean') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  jsonSchemaDeprecated: true,
})

export type Entitlement = Schema.Schema.Type<typeof EntitlementSchema>

export const EntitlementTypeSchema = Schema.Literals(['metered', 'boolean', 'static']).annotate({
  description: 'Type of the entitlement.',
  jsonSchemaDeprecated: true,
})

export type EntitlementType = Schema.Schema.Type<typeof EntitlementTypeSchema>

export const EntitlementBaseTemplateSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'The annotations of the entitlement.',
      jsonSchemaExamples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  type: EntitlementTypeSchema.annotate({ description: 'The type of the entitlement.' }),
  subjectKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    jsonSchemaExamples: ['customer-1'],
  }),
  featureKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['example-feature-key'],
  }),
  featureId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
  currentUsagePeriod: Schema.optionalKey(
    PeriodSchema.annotate({ description: 'The current usage period.' }),
  ),
  usagePeriod: Schema.optionalKey(
    RecurringPeriodSchema.annotate({ description: 'The defined usage period of the entitlement' }),
  ),
}).annotate({ description: 'Shared fields of the entitlement templates.' })

export type EntitlementBaseTemplate = Schema.Schema.Type<typeof EntitlementBaseTemplateSchema>

export const RecurringPeriodCreateInputSchema = Schema.Struct({
  interval: RecurringPeriodIntervalSchema.annotate({
    description: 'The unit of time for the interval.',
  }),
  anchor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A date-time anchor to base the recurring period on.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
}).annotate({
  description: 'Recurring period with an interval and an anchor.',
  jsonSchemaExamples: [{ interval: 'DAY', anchor: '2023-01-01T01:01:01.001Z' }],
})

export type RecurringPeriodCreateInput = Schema.Schema.Type<typeof RecurringPeriodCreateInputSchema>

export const EntitlementBooleanCreateInputsSchema = Schema.Struct({
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['example-feature-key'],
    }),
  ),
  featureId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  usagePeriod: Schema.optionalKey(
    RecurringPeriodCreateInputSchema.annotate({
      description: 'The usage period associated with the entitlement.',
    }),
  ),
  type: Schema.Literal('boolean'),
}).annotate({ description: 'Create inputs for boolean entitlement', jsonSchemaDeprecated: true })

export type EntitlementBooleanCreateInputs = Schema.Schema.Type<
  typeof EntitlementBooleanCreateInputsSchema
>

export const EntitlementBooleanV2Schema = Schema.Struct({
  type: Schema.Literal('boolean'),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'The annotations of the entitlement.',
      jsonSchemaExamples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  featureKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['example-feature-key'],
  }),
  featureId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
  currentUsagePeriod: Schema.optionalKey(
    PeriodSchema.annotate({ description: 'The current usage period.' }),
  ),
  usagePeriod: Schema.optionalKey(
    RecurringPeriodSchema.annotate({ description: 'The defined usage period of the entitlement' }),
  ),
  customerKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier key unique to the customer',
      jsonSchemaExamples: ['customer-1'],
    }),
  ),
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The identifier unique to the customer',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
}).annotate({ description: 'Entitlement template of a boolean entitlement.' })

export type EntitlementBooleanV2 = Schema.Schema.Type<typeof EntitlementBooleanV2Schema>

export const MeasureUsageFromPresetSchema = Schema.Literals([
  'CURRENT_PERIOD_START',
  'NOW',
]).annotate({ description: 'Start of measurement options' })

export type MeasureUsageFromPreset = Schema.Schema.Type<typeof MeasureUsageFromPresetSchema>

export const MeasureUsageFromTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
  jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
})

export type MeasureUsageFromTime = Schema.Schema.Type<typeof MeasureUsageFromTimeSchema>

export const MeasureUsageFromSchema = Schema.Union([
  MeasureUsageFromPresetSchema,
  MeasureUsageFromTimeSchema,
]).annotate({ description: 'Measure usage from' })

export type MeasureUsageFrom = Schema.Schema.Type<typeof MeasureUsageFromSchema>

export const EntitlementMeteredCreateInputsSchema = Schema.Struct({
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['example-feature-key'],
    }),
  ),
  featureId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  type: Schema.Literal('metered'),
  isSoftLimit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  }),
  isUnlimited: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
    jsonSchemaDeprecated: true,
  }),
  usagePeriod: RecurringPeriodCreateInputSchema.annotate({
    description: 'The usage period associated with the entitlement.',
  }),
  measureUsageFrom: Schema.optionalKey(
    MeasureUsageFromSchema.annotate({
      description:
        'Defines the time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
    }),
  ),
  issueAfterReset: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
    }),
  ),
  issueAfterResetPriority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Defines the grant priority for the default grant.' }),
  preserveOverageAtReset: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  }),
}).annotate({ description: 'Create inpurs for metered entitlement', jsonSchemaDeprecated: true })

export type EntitlementMeteredCreateInputs = Schema.Schema.Type<
  typeof EntitlementMeteredCreateInputsSchema
>

export const EntitlementStaticCreateInputsSchema = Schema.Struct({
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['example-feature-key'],
    }),
  ),
  featureId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  usagePeriod: Schema.optionalKey(
    RecurringPeriodCreateInputSchema.annotate({
      description: 'The usage period associated with the entitlement.',
    }),
  ),
  type: Schema.Literal('static'),
  config: Schema.String.annotate({
    description:
      'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
    jsonSchemaExamples: ['{ "integrations": ["github"] }'],
  }),
}).annotate({ description: 'Create inputs for static entitlement', jsonSchemaDeprecated: true })

export type EntitlementStaticCreateInputs = Schema.Schema.Type<
  typeof EntitlementStaticCreateInputsSchema
>

export const EntitlementCreateInputsSchema = Schema.Union([
  (() => {
    const M0 = EntitlementMeteredCreateInputsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('metered') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EntitlementStaticCreateInputsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('static') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EntitlementBooleanCreateInputsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('boolean') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'Create inputs for entitlement' })

export type EntitlementCreateInputs = Schema.Schema.Type<typeof EntitlementCreateInputsSchema>

export const EntitlementCreateSharedFieldsSchema = Schema.Struct({
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['example-feature-key'],
    }),
  ),
  featureId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  usagePeriod: Schema.optionalKey(
    RecurringPeriodCreateInputSchema.annotate({
      description: 'The usage period associated with the entitlement.',
    }),
  ),
}).annotate({ description: 'Shared fields for entitlement creation' })

export type EntitlementCreateSharedFields = Schema.Schema.Type<
  typeof EntitlementCreateSharedFieldsSchema
>

export const EntitlementCustomerFieldsSchema = Schema.Struct({
  customerKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier key unique to the customer',
      jsonSchemaExamples: ['customer-1'],
    }),
  ),
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The identifier unique to the customer',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
}).annotate({ description: 'Customer fields for entitlements' })

export type EntitlementCustomerFields = Schema.Schema.Type<typeof EntitlementCustomerFieldsSchema>

export const ExpirationDurationSchema = Schema.Literals([
  'HOUR',
  'DAY',
  'WEEK',
  'MONTH',
  'YEAR',
]).annotate({ description: 'The expiration duration enum' })

export type ExpirationDuration = Schema.Schema.Type<typeof ExpirationDurationSchema>

export const ExpirationPeriodSchema = Schema.Struct({
  duration: ExpirationDurationSchema.annotate({
    description: 'The unit of time for the expiration period.',
  }),
  count: Schema.Number.check(
    Schema.isUint32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ).annotate({
    description: 'The number of time units in the expiration period.',
    jsonSchemaExamples: [12],
  }),
}).annotate({ description: 'The grant expiration definition' })

export type ExpirationPeriod = Schema.Schema.Type<typeof ExpirationPeriodSchema>

export const EntitlementGrantSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  amount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The amount to grant. Should be a positive number.',
    jsonSchemaExamples: [100],
  }),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(255),
    ).annotate({
      description:
        'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
      jsonSchemaExamples: [1],
    }),
  ),
  effectiveAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  expiration: ExpirationPeriodSchema.annotate({ description: 'The grant expiration definition' }),
  maxRolloverAmount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
    jsonSchemaExamples: [100],
  }),
  minRolloverAmount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
    jsonSchemaExamples: [100],
  }),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'The grant metadata.',
      jsonSchemaExamples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  entitlementId: Schema.String.annotate({
    description: 'The unique entitlement ULID that the grant is associated with.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  nextRecurrence: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The next time the grant will recurr.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the grant expires.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  voidedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the grant was voided.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  recurrence: Schema.optionalKey(
    RecurringPeriodSchema.annotate({ description: 'The recurrence period of the grant.' }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Grant annotations',
      jsonSchemaExamples: [{ issueAfterReset: true }],
    }),
  ),
}).annotate({ description: 'The grant.', jsonSchemaDeprecated: true })

export type EntitlementGrant = Schema.Schema.Type<typeof EntitlementGrantSchema>

export const EntitlementGrantCreateInputSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The amount to grant. Should be a positive number.',
    jsonSchemaExamples: [100],
  }),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(255),
    ).annotate({
      description:
        'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
      jsonSchemaExamples: [1],
    }),
  ),
  effectiveAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  expiration: ExpirationPeriodSchema.annotate({ description: 'The grant expiration definition' }),
  maxRolloverAmount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
    jsonSchemaExamples: [100],
  }),
  minRolloverAmount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
    jsonSchemaExamples: [100],
  }),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'The grant metadata.',
      jsonSchemaExamples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
    }),
  ),
  recurrence: Schema.optionalKey(
    RecurringPeriodCreateInputSchema.annotate({ description: 'The subject of the grant.' }),
  ),
}).annotate({ description: 'The grant creation input.', jsonSchemaDeprecated: true })

export type EntitlementGrantCreateInput = Schema.Schema.Type<
  typeof EntitlementGrantCreateInputSchema
>

export const EntitlementGrantCreateInputV2Schema = Schema.Struct({
  amount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The amount to grant. Should be a positive number.',
    jsonSchemaExamples: [100],
  }),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(255),
    ).annotate({
      description:
        'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
      jsonSchemaExamples: [1],
    }),
  ),
  effectiveAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  minRolloverAmount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
    jsonSchemaExamples: [100],
  }),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'The grant metadata.',
      jsonSchemaExamples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
    }),
  ),
  recurrence: Schema.optionalKey(
    RecurringPeriodCreateInputSchema.annotate({ description: 'The subject of the grant.' }),
  ),
  maxRolloverAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      jsonSchemaExamples: [100],
    }),
  ),
  expiration: Schema.optionalKey(
    ExpirationPeriodSchema.annotate({
      description:
        'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Grant annotations',
      jsonSchemaExamples: [{ internal_reference: 'internal_reference' }],
    }),
  ),
}).annotate({ description: 'The grant creation input.' })

export type EntitlementGrantCreateInputV2 = Schema.Schema.Type<
  typeof EntitlementGrantCreateInputV2Schema
>

export const EntitlementGrantV2Schema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  amount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The amount to grant. Should be a positive number.',
    jsonSchemaExamples: [100],
  }),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(255),
    ).annotate({
      description:
        'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
      jsonSchemaExamples: [1],
    }),
  ),
  effectiveAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  minRolloverAmount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
    jsonSchemaExamples: [100],
  }),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'The grant metadata.',
      jsonSchemaExamples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
    }),
  ),
  maxRolloverAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      jsonSchemaExamples: [100],
    }),
  ),
  expiration: Schema.optionalKey(
    ExpirationPeriodSchema.annotate({
      description:
        'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Grant annotations',
      jsonSchemaExamples: [{ internal_reference: 'internal_reference' }],
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  entitlementId: Schema.String.annotate({
    description: 'The unique entitlement ULID that the grant is associated with.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  nextRecurrence: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The next time the grant will recurr.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the grant expires.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  voidedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the grant was voided.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  recurrence: Schema.optionalKey(
    RecurringPeriodSchema.annotate({ description: 'The recurrence period of the grant.' }),
  ),
}).annotate({ description: 'The grant.' })

export type EntitlementGrantV2 = Schema.Schema.Type<typeof EntitlementGrantV2Schema>

export const EntitlementMeteredCalculatedFieldsSchema = Schema.Struct({
  lastReset: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time the last reset happened.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  currentUsagePeriod: PeriodSchema.annotate({
    description: 'The current usage period.',
    readOnly: true,
  }),
  measureUsageFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  usagePeriod: RecurringPeriodSchema.annotate({
    description: 'THe usage period of the entitlement.',
    readOnly: true,
  }),
}).annotate({ description: 'Calculated fields for metered entitlements.' })

export type EntitlementMeteredCalculatedFields = Schema.Schema.Type<
  typeof EntitlementMeteredCalculatedFieldsSchema
>

export const IssueAfterResetSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The initial grant amount',
  }),
  priority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'The priority of the issue after reset' }),
}).annotate({ description: 'Issue after reset' })

export type IssueAfterReset = Schema.Schema.Type<typeof IssueAfterResetSchema>

export const EntitlementMeteredV2Schema = Schema.Struct({
  type: Schema.Literal('metered'),
  isSoftLimit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  }),
  preserveOverageAtReset: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  }),
  issueAfterReset: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      jsonSchemaDeprecated: true,
    }),
  ),
  issueAfterResetPriority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Defines the grant priority for the default grant.',
      jsonSchemaDeprecated: true,
    }),
  issue: Schema.optionalKey(IssueAfterResetSchema.annotate({ description: 'Issue after reset' })),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'The annotations of the entitlement.',
      jsonSchemaExamples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  featureKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['example-feature-key'],
  }),
  featureId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
  lastReset: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time the last reset happened.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  currentUsagePeriod: PeriodSchema.annotate({
    description: 'The current usage period.',
    readOnly: true,
  }),
  measureUsageFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  usagePeriod: RecurringPeriodSchema.annotate({
    description: 'THe usage period of the entitlement.',
    readOnly: true,
  }),
  customerKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier key unique to the customer',
      jsonSchemaExamples: ['customer-1'],
    }),
  ),
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The identifier unique to the customer',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
}).annotate({
  description:
    'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
})

export type EntitlementMeteredV2 = Schema.Schema.Type<typeof EntitlementMeteredV2Schema>

export const EntitlementMeteredV2CreateInputsSchema = Schema.Struct({
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['example-feature-key'],
    }),
  ),
  featureId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  type: Schema.Literal('metered'),
  isSoftLimit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
  }),
  usagePeriod: RecurringPeriodCreateInputSchema.annotate({
    description: 'The usage period associated with the entitlement.',
  }),
  measureUsageFrom: Schema.optionalKey(
    MeasureUsageFromSchema.annotate({
      description:
        'Defines the time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
    }),
  ),
  preserveOverageAtReset: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
  }),
  issueAfterReset: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      jsonSchemaDeprecated: true,
    }),
  ),
  issueAfterResetPriority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Defines the grant priority for the default grant.',
      jsonSchemaDeprecated: true,
    }),
  issue: Schema.optionalKey(IssueAfterResetSchema.annotate({ description: 'Issue after reset' })),
  grants: Schema.optionalKey(
    Schema.Array(EntitlementGrantCreateInputV2Schema).annotate({ description: 'Grants' }),
  ),
}).annotate({ description: 'Create inputs for metered entitlement' })

export type EntitlementMeteredV2CreateInputs = Schema.Schema.Type<
  typeof EntitlementMeteredV2CreateInputsSchema
>

export const EntitlementOrderBySchema = Schema.Literals(['createdAt', 'updatedAt']).annotate({
  description: 'Order by options for entitlements.',
})

export type EntitlementOrderBy = Schema.Schema.Type<typeof EntitlementOrderBySchema>

export const EntitlementPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(EntitlementSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type EntitlementPaginatedResponse = Schema.Schema.Type<
  typeof EntitlementPaginatedResponseSchema
>

export const EntitlementStaticV2Schema = Schema.Struct({
  type: Schema.Literal('static'),
  config: Schema.String.annotate({
    description:
      'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
    jsonSchemaExamples: ['{ "integrations": ["github"] }'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the feature.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'The annotations of the entitlement.',
      jsonSchemaExamples: [{ 'subscription.id': 'sub_123' }],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  featureKey: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['example-feature-key'],
  }),
  featureId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The feature the subject is entitled to use.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
  currentUsagePeriod: Schema.optionalKey(
    PeriodSchema.annotate({ description: 'The current usage period.' }),
  ),
  usagePeriod: Schema.optionalKey(
    RecurringPeriodSchema.annotate({ description: 'The defined usage period of the entitlement' }),
  ),
  customerKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier key unique to the customer',
      jsonSchemaExamples: ['customer-1'],
    }),
  ),
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The identifier unique to the customer',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
}).annotate({ description: 'A static entitlement.' })

export type EntitlementStaticV2 = Schema.Schema.Type<typeof EntitlementStaticV2Schema>

export const EntitlementV2Schema = Schema.Union([
  (() => {
    const M0 = EntitlementMeteredV2Schema
    const M1 = Schema.Struct({ type: Schema.Literal('metered') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EntitlementStaticV2Schema
    const M1 = Schema.Struct({ type: Schema.Literal('static') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EntitlementBooleanV2Schema
    const M1 = Schema.Struct({ type: Schema.Literal('boolean') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
})

export type EntitlementV2 = Schema.Schema.Type<typeof EntitlementV2Schema>

export const EntitlementV2CreateInputsSchema = Schema.Union([
  (() => {
    const M0 = EntitlementMeteredV2CreateInputsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('metered') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EntitlementStaticCreateInputsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('static') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EntitlementBooleanCreateInputsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('boolean') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'Create inputs for entitlement' })

export type EntitlementV2CreateInputs = Schema.Schema.Type<typeof EntitlementV2CreateInputsSchema>

export const EntitlementV2PaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(EntitlementV2Schema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type EntitlementV2PaginatedResponse = Schema.Schema.Type<
  typeof EntitlementV2PaginatedResponseSchema
>

export const EntitlementValueV2Schema = Schema.Struct({
  hasAccess: Schema.Boolean.annotate({
    description:
      'Whether the subject has access to the feature. Shared accross all entitlement types.',
    jsonSchemaExamples: [true],
    readOnly: true,
  }),
  balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
      jsonSchemaExamples: [100],
      readOnly: true,
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Only available for metered entitlements. Returns the total feature usage in the current period.',
      jsonSchemaExamples: [50],
      readOnly: true,
    }),
  ),
  overage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
      jsonSchemaExamples: [0],
      readOnly: true,
    }),
  ),
  totalAvailableGrantAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
      jsonSchemaExamples: [100],
      readOnly: true,
    }),
  ),
  config: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only available for static entitlements. The JSON parsable config of the entitlement.',
      jsonSchemaExamples: ['{ key: "value" }'],
      readOnly: true,
    }),
  ),
  grantBalances: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'Only available for metered entitlements. The closing balance of each active grant at query time.\nThe key is the grant ID and the value is the remaining balance.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'EntitlementValueV2 returns entitlement access state and value fields for customer-scoped V2 APIs.',
})

export type EntitlementValueV2 = Schema.Schema.Type<typeof EntitlementValueV2Schema>

export const ErrorExtensionSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'The path to the field.',
      jsonSchemaExamples: ['addons/pro/ratecards/token/featureKey'],
      readOnly: true,
    }),
    code: Schema.String.annotate({
      description: 'The machine readable description of the error.',
      jsonSchemaExamples: ['invalid_feature_key'],
      readOnly: true,
    }),
    message: Schema.String.annotate({
      description: 'The human readable description of the error.',
      jsonSchemaExamples: ['not found feature by key'],
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['field', 'code', 'message'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description: 'Generic ErrorExtension as part of HTTPProblem.Extensions.[StatusCode]',
  })

export type ErrorExtension = Schema.Schema.Type<typeof ErrorExtensionSchema>

export const EventSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Identifies the event.',
    jsonSchemaExamples: ['5c10fade-1c9e-4d6c-8275-c52c36731d3c'],
  }),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Identifies the context in which an event happened.',
    jsonSchemaExamples: ['service-name'],
  }),
  specversion: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('1.0')))
    .annotate({
      description: 'The version of the CloudEvents specification which the event uses.',
      jsonSchemaExamples: ['1.0'],
    }),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Contains a value describing the type of event related to the originating occurrence.',
    jsonSchemaExamples: ['com.example.someevent'],
  }),
  datacontenttype: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('application/json')).annotate({
      description:
        'Content type of the CloudEvents data value. Only the value "application/json" is allowed over HTTP.',
      jsonSchemaExamples: ['application/json'],
    }),
  ),
  dataschema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({ description: 'Identifies the schema that data adheres to.' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Describes the subject of the event in the context of the event producer (identified by source).',
    jsonSchemaExamples: ['customer-id'],
  }),
  time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Timestamp of when the occurrence happened. Must adhere to RFC 3339.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'The event payload.\nOptional, if present it must be a JSON object.',
    }),
  ),
}).annotate({
  description:
    'CloudEvents Specification JSON Schema\n\nOptional properties are nullable according to the CloudEvents specification:\nOPTIONAL not omitted attributes MAY be represented as a null JSON value.',
  jsonSchemaExamples: [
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

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventDeliveryAttemptResponseSchema = Schema.Struct({
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Status code of the response if available.',
      readOnly: true,
    }),
  ),
  body: Schema.String.annotate({ description: 'The body of the response.', readOnly: true }),
  durationMs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The duration of the response in milliseconds.',
    readOnly: true,
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL where the event was sent in case of notification channel with webhook type.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The response of the event delivery attempt.' })

export type EventDeliveryAttemptResponse = Schema.Schema.Type<
  typeof EventDeliveryAttemptResponseSchema
>

type FilterStringType = {
  $eq?: string | null
  $ne?: string | null
  $in?: readonly string[] | null
  $nin?: readonly string[] | null
  $like?: string | null
  $nlike?: string | null
  $ilike?: string | null
  $nilike?: string | null
  $gt?: string | null
  $gte?: string | null
  $lt?: string | null
  $lte?: string | null
  $and?: readonly FilterStringType[] | null
  $or?: readonly FilterStringType[] | null
}

export const FilterStringSchema: Schema.Codec<FilterStringType, unknown> = Schema.Struct({
  $eq: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must be equal to the provided value.',
    }),
  ),
  $ne: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must not be equal to the provided value.',
    }),
  ),
  $in: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'The field must be in the provided list of values.',
    }),
  ),
  $nin: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'The field must not be in the provided list of values.',
    }),
  ),
  $like: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must match the provided value.',
    }),
  ),
  $nlike: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must not match the provided value.',
    }),
  ),
  $ilike: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must match the provided value, ignoring case.',
    }),
  ),
  $nilike: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must not match the provided value, ignoring case.',
    }),
  ),
  $gt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must be greater than the provided value.',
    }),
  ),
  $gte: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must be greater than or equal to the provided value.',
    }),
  ),
  $lt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must be less than the provided value.',
    }),
  ),
  $lte: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The field must be less than or equal to the provided value.',
    }),
  ),
  $and: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => FilterStringSchema))).annotate({
      description: 'Provide a list of filters to be combined with a logical AND.',
    }),
  ),
  $or: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => FilterStringSchema))).annotate({
      description: 'Provide a list of filters to be combined with a logical OR.',
    }),
  ),
}).annotate({ description: 'A filter for a string field.' })

export type FilterString = Schema.Schema.Type<typeof FilterStringSchema>

export const FeatureManualUnitCostSchema = Schema.Struct({
  type: Schema.Literal('manual'),
  amount: NumericSchema.annotate({ description: 'Fixed per-unit cost amount in USD.' }),
}).annotate({ description: 'A fixed per-unit cost amount.' })

export type FeatureManualUnitCost = Schema.Schema.Type<typeof FeatureManualUnitCostSchema>

export const FeatureLLMUnitCostPricingSchema = Schema.Struct({
  inputPerToken: NumericSchema.annotate({ description: 'Cost per input token in USD.' }),
  outputPerToken: NumericSchema.annotate({ description: 'Cost per output token in USD.' }),
  cacheReadPerToken: Schema.optionalKey(
    NumericSchema.annotate({ description: 'Cost per cache read token in USD.' }),
  ),
  reasoningPerToken: Schema.optionalKey(
    NumericSchema.annotate({ description: 'Cost per reasoning token in USD.' }),
  ),
  cacheWritePerToken: Schema.optionalKey(
    NumericSchema.annotate({ description: 'Cost per cache write token in USD.' }),
  ),
}).annotate({ description: 'Resolved per-token pricing from the LLM cost database.' })

export type FeatureLLMUnitCostPricing = Schema.Schema.Type<typeof FeatureLLMUnitCostPricingSchema>

export const FeatureLLMUnitCostSchema = Schema.Struct({
  type: Schema.Literal('llm'),
  providerProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Meter group-by property that holds the LLM provider.\nUse this when the meter has a group-by dimension for provider.\nMutually exclusive with `provider`.',
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Static LLM provider value (e.g., "openai", "anthropic").\nUse this when the feature tracks a single provider.\nMutually exclusive with `providerProperty`.',
    }),
  ),
  modelProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Meter group-by property that holds the model ID.\nUse this when the meter has a group-by dimension for model.\nMutually exclusive with `model`.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Static model ID value (e.g., "gpt-4", "claude-3-5-sonnet").\nUse this when the feature tracks a single model.\nMutually exclusive with `modelProperty`.',
    }),
  ),
  tokenTypeProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Meter group-by property that holds the token type.\nUse this when the meter has a group-by dimension for token type.\nMutually exclusive with `tokenType`.',
    }),
  ),
  tokenType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Static token type value.\nUse this when the feature tracks a single token type (e.g., only input tokens).\nExpected values: input, output, cache_read, reasoning, cache_write, request, response.\n`request` is an alias for `input`, `response` is an alias for `output`.\nMutually exclusive with `tokenTypeProperty`.',
    }),
  ),
  pricing: Schema.optionalKey(
    FeatureLLMUnitCostPricingSchema.annotate({
      description:
        "Resolved per-token pricing from the LLM cost database.\nOnly populated in responses when the feature's meter group-by filters\nspecify exact provider and model values.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'LLM cost lookup configuration.\nMaps meter group-by dimensions to LLM cost database fields.',
})

export type FeatureLLMUnitCost = Schema.Schema.Type<typeof FeatureLLMUnitCostSchema>

export const FeatureUnitCostSchema = Schema.Union([
  (() => {
    const M0 = FeatureManualUnitCostSchema
    const M1 = Schema.Struct({ type: Schema.Literal('manual') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = FeatureLLMUnitCostSchema
    const M1 = Schema.Struct({ type: Schema.Literal('llm') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'Per-unit cost configuration for a feature.\nEither a fixed manual amount or a dynamic LLM cost lookup.',
})

export type FeatureUnitCost = Schema.Schema.Type<typeof FeatureUnitCostSchema>

export const FeatureSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was archived.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A key is a unique string that is used to identify a resource.' }),
  name: Schema.String,
  metadata: Schema.optionalKey(MetadataSchema.annotate({ jsonSchemaExamples: [{ key: 'value' }] })),
  meterSlug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'A key is a unique string that is used to identify a resource.',
      jsonSchemaExamples: ['tokens_total'],
    }),
  ),
  meterGroupByFilters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
      jsonSchemaExamples: [{ model: 'gpt-4', type: 'input' }],
      jsonSchemaDeprecated: true,
    }),
  ),
  advancedMeterGroupByFilters: Schema.optionalKey(
    Schema.Record(Schema.String, FilterStringSchema).annotate({
      description:
        'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
      jsonSchemaExamples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
    }),
  ),
  unitCost: Schema.optionalKey(
    FeatureUnitCostSchema.annotate({
      description:
        'Optional per-unit cost configuration.\nUse "manual" for a fixed per-unit cost, or "llm" to look up cost\nfrom the LLM cost database based on meter group-by properties.',
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Readonly unique ULID identifier.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
}).annotate({
  description:
    'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
})

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const FeatureCreateInputsSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A key is a unique string that is used to identify a resource.' }),
  name: Schema.String,
  metadata: Schema.optionalKey(MetadataSchema.annotate({ jsonSchemaExamples: [{ key: 'value' }] })),
  meterSlug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'A key is a unique string that is used to identify a resource.',
      jsonSchemaExamples: ['tokens_total'],
    }),
  ),
  meterGroupByFilters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
      jsonSchemaExamples: [{ model: 'gpt-4', type: 'input' }],
      jsonSchemaDeprecated: true,
    }),
  ),
  advancedMeterGroupByFilters: Schema.optionalKey(
    Schema.Record(Schema.String, FilterStringSchema).annotate({
      description:
        'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
      jsonSchemaExamples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
    }),
  ),
  unitCost: Schema.optionalKey(
    FeatureUnitCostSchema.annotate({
      description:
        'Optional per-unit cost configuration.\nUse "manual" for a fixed per-unit cost, or "llm" to look up cost\nfrom the LLM cost database based on meter group-by properties.',
    }),
  ),
}).annotate({
  description:
    'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
})

export type FeatureCreateInputs = Schema.Schema.Type<typeof FeatureCreateInputsSchema>

export const FeatureMetaSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Unique identifier of a feature.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
  }),
  key: Schema.String.annotate({
    description:
      "The key is an immutable unique identifier of the feature used throughout the API,\nfor example when interacting with a subject's entitlements.",
    jsonSchemaExamples: ['gpt4_tokens'],
  }),
}).annotate({
  description:
    'Limited representation of a feature resource which includes only its unique identifiers (id, key).',
})

export type FeatureMeta = Schema.Schema.Type<typeof FeatureMetaSchema>

export const FeatureOrderBySchema = Schema.Literals([
  'id',
  'key',
  'name',
  'createdAt',
  'updatedAt',
]).annotate({ description: 'Order by options for features.' })

export type FeatureOrderBy = Schema.Schema.Type<typeof FeatureOrderBySchema>

export const FeaturePaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(FeatureSchema).annotate({ description: 'The items in the current page.' }),
}).annotate({ description: 'Paginated response' })

export type FeaturePaginatedResponse = Schema.Schema.Type<typeof FeaturePaginatedResponseSchema>

export const FeatureUnitCostTypeSchema = Schema.Literals(['llm', 'manual']).annotate({
  description: 'The type of unit cost.',
})

export type FeatureUnitCostType = Schema.Schema.Type<typeof FeatureUnitCostTypeSchema>

export const FilterBooleanSchema = Schema.Struct({
  $eq: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'The field must be equal to the provided value.',
    }),
  ),
}).annotate({ description: 'A filter for a boolean field.' })

export type FilterBoolean = Schema.Schema.Type<typeof FilterBooleanSchema>

type FilterFloatType = {
  $eq?: number | null
  $ne?: number | null
  $gt?: number | null
  $gte?: number | null
  $lt?: number | null
  $lte?: number | null
  $and?: readonly FilterFloatType[] | null
  $or?: readonly FilterFloatType[] | null
}

export const FilterFloatSchema: Schema.Codec<FilterFloatType, unknown> = Schema.Struct({
  $eq: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The field must be equal to the provided value.',
    }),
  ),
  $ne: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The field must not be equal to the provided value.',
    }),
  ),
  $gt: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The field must be greater than the provided value.',
    }),
  ),
  $gte: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The field must be greater than or equal to the provided value.',
    }),
  ),
  $lt: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The field must be less than the provided value.',
    }),
  ),
  $lte: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The field must be less than or equal to the provided value.',
    }),
  ),
  $and: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => FilterFloatSchema))).annotate({
      description: 'Provide a list of filters to be combined with a logical AND.',
    }),
  ),
  $or: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => FilterFloatSchema))).annotate({
      description: 'Provide a list of filters to be combined with a logical OR.',
    }),
  ),
}).annotate({ description: 'A filter for a float field.' })

export type FilterFloat = Schema.Schema.Type<typeof FilterFloatSchema>

export const FilterIDExactSchema = Schema.Struct({
  $in: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        ).annotate({
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
          jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      ),
    ).annotate({ description: 'The field must be in the provided list of values.' }),
  ),
}).annotate({ description: 'A filter for a ID (ULID) field allowing only equality or inclusion.' })

export type FilterIDExact = Schema.Schema.Type<typeof FilterIDExactSchema>

type FilterIntegerType = {
  $eq?: number | null
  $ne?: number | null
  $gt?: number | null
  $gte?: number | null
  $lt?: number | null
  $lte?: number | null
  $and?: readonly FilterIntegerType[] | null
  $or?: readonly FilterIntegerType[] | null
}

export const FilterIntegerSchema: Schema.Codec<FilterIntegerType, unknown> = Schema.Struct({
  $eq: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The field must be equal to the provided value.',
    }),
  ),
  $ne: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The field must not be equal to the provided value.',
    }),
  ),
  $gt: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The field must be greater than the provided value.',
    }),
  ),
  $gte: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The field must be greater than or equal to the provided value.',
    }),
  ),
  $lt: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The field must be less than the provided value.',
    }),
  ),
  $lte: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The field must be less than or equal to the provided value.',
    }),
  ),
  $and: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => FilterIntegerSchema))).annotate({
      description: 'Provide a list of filters to be combined with a logical AND.',
    }),
  ),
  $or: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => FilterIntegerSchema))).annotate({
      description: 'Provide a list of filters to be combined with a logical OR.',
    }),
  ),
}).annotate({ description: 'A filter for an integer field.' })

export type FilterInteger = Schema.Schema.Type<typeof FilterIntegerSchema>

type FilterTimeType = {
  $gt?: string | null
  $gte?: string | null
  $lt?: string | null
  $lte?: string | null
  $and?: readonly FilterTimeType[] | null
  $or?: readonly FilterTimeType[] | null
}

export const FilterTimeSchema: Schema.Codec<FilterTimeType, unknown> = Schema.Struct({
  $gt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The field must be greater than the provided value.' }),
  ),
  $gte: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The field must be greater than or equal to the provided value.' }),
  ),
  $lt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The field must be less than the provided value.' }),
  ),
  $lte: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The field must be less than or equal to the provided value.' }),
  ),
  $and: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => FilterTimeSchema))).annotate({
      description: 'Provide a list of filters to be combined with a logical AND.',
    }),
  ),
  $or: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => FilterTimeSchema))).annotate({
      description: 'Provide a list of filters to be combined with a logical OR.',
    }),
  ),
}).annotate({ description: 'A filter for a time field.' })

export type FilterTime = Schema.Schema.Type<typeof FilterTimeSchema>

export const ForbiddenProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description: 'The server understood the request but refuses to authorize it.',
})

export type ForbiddenProblemResponse = Schema.Schema.Type<typeof ForbiddenProblemResponseSchema>

export const GatewayTimeoutProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description:
    'The server, while acting as a gateway or proxy, did not receive a timely response from an upstream server it needed to access in order to complete the request.',
})

export type GatewayTimeoutProblemResponse = Schema.Schema.Type<
  typeof GatewayTimeoutProblemResponseSchema
>

export const GrantUsageRecordSchema = Schema.Struct({
  grantId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The id of the grant',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  usage: Schema.Number.annotate({
    description: 'The usage in the period',
    jsonSchemaExamples: [100],
  }),
}).annotate({ description: 'Usage Record' })

export type GrantUsageRecord = Schema.Schema.Type<typeof GrantUsageRecordSchema>

export const GrantBurnDownHistorySegmentSchema = Schema.Struct({
  period: PeriodSchema.annotate({ description: 'The period of the segment.' }),
  usage: Schema.Number.annotate({
    description: 'The total usage of the grant in the period.',
    jsonSchemaExamples: [100],
    readOnly: true,
  }),
  overage: Schema.Number.annotate({
    description: "Overuse that wasn't covered by grants.",
    jsonSchemaExamples: [100],
    readOnly: true,
  }),
  balanceAtStart: Schema.Number.annotate({
    description: 'entitlement balance at the start of the period.',
    jsonSchemaExamples: [100],
    readOnly: true,
  }),
  grantBalancesAtStart: Schema.Record(Schema.String, Schema.Number).annotate({
    description:
      'The balance breakdown of each active grant at the start of the period: GrantID: Balance',
    jsonSchemaExamples: [{ '01G65Z755AFWAKHE12NY0CQ9FH': 100 }],
    readOnly: true,
  }),
  balanceAtEnd: Schema.Number.annotate({
    description: 'The entitlement balance at the end of the period.',
    jsonSchemaExamples: [100],
    readOnly: true,
  }),
  grantBalancesAtEnd: Schema.Record(Schema.String, Schema.Number).annotate({
    description:
      'The balance breakdown of each active grant at the end of the period: GrantID: Balance',
    jsonSchemaExamples: [{ '01G65Z755AFWAKHE12NY0CQ9FH': 100 }],
    readOnly: true,
  }),
  grantUsages: Schema.Array(GrantUsageRecordSchema).annotate({
    description: 'Which grants were actually burnt down in the period and by what amount.',
    readOnly: true,
  }),
}).annotate({
  description:
    'A segment of the grant burn down history.\n\nA given segment represents the usage of a grant between events that changed either the grant burn down priority order or the usag period.',
})

export type GrantBurnDownHistorySegment = Schema.Schema.Type<
  typeof GrantBurnDownHistorySegmentSchema
>

export const GrantOrderBySchema = Schema.Literals(['id', 'createdAt', 'updatedAt']).annotate({
  description: 'Order by options for grants.',
})

export type GrantOrderBy = Schema.Schema.Type<typeof GrantOrderBySchema>

export const GrantPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(EntitlementGrantSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type GrantPaginatedResponse = Schema.Schema.Type<typeof GrantPaginatedResponseSchema>

export const GrantV2PaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(EntitlementGrantV2Schema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type GrantV2PaginatedResponse = Schema.Schema.Type<typeof GrantV2PaginatedResponseSchema>

export const IDResourceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
}).annotate({ description: 'IDResource is a resouce with an ID.' })

export type IDResource = Schema.Schema.Type<typeof IDResourceSchema>

export const IngestEventsBodySchema = Schema.Union([
  EventSchema,
  Schema.Array(EventSchema),
]).annotate({
  description: 'The body of the events request.\nEither a single event or a batch of events.',
})

export type IngestEventsBody = Schema.Schema.Type<typeof IngestEventsBodySchema>

export const IngestedEventSchema = Schema.Struct({
  event: EventSchema.annotate({ description: 'The original event ingested.' }),
  customerId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'The customer ID if the event is associated with a customer.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  validationError: Schema.optionalKey(
    Schema.String.annotate({ description: 'The validation error if the event failed validation.' }),
  ),
  ingestedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time the event was ingested.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  storedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time the event was stored.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
}).annotate({
  description: 'An ingested event with optional validation error.',
  jsonSchemaExamples: [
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

export type IngestedEvent = Schema.Schema.Type<typeof IngestedEventSchema>

export const IngestedEventCursorPaginatedResponseSchema = Schema.Struct({
  items: Schema.Array(IngestedEventSchema)
    .check(Schema.isMaxLength(100))
    .annotate({ description: 'The items in the response.' }),
  nextCursor: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cursor of the last item in the list.' }),
  ),
}).annotate({ description: 'A response for cursor pagination.' })

export type IngestedEventCursorPaginatedResponse = Schema.Schema.Type<
  typeof IngestedEventCursorPaginatedResponseSchema
>

export const InternalServerErrorProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description:
    'The server encountered an unexpected condition that prevented it from fulfilling the request.',
})

export type InternalServerErrorProblemResponse = Schema.Schema.Type<
  typeof InternalServerErrorProblemResponseSchema
>

export const InvoiceTypeSchema = Schema.Literals(['standard', 'credit_note']).annotate({
  description:
    'InvoiceType represents the type of invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.',
})

export type InvoiceType = Schema.Schema.Type<typeof InvoiceTypeSchema>

export const InvoiceDocumentRefSchema = CreditNoteOriginalInvoiceRefSchema.annotate({
  description:
    'InvoiceDocumentRef is used to describe a reference to an existing document (invoice).',
})

export type InvoiceDocumentRef = Schema.Schema.Type<typeof InvoiceDocumentRefSchema>

export const InvoiceTotalsSchema = Schema.Struct({
  amount: NumericSchema.annotate({
    description: 'The total value of the line before taxes, discounts and commitments.',
    readOnly: true,
  }),
  chargesTotal: NumericSchema.annotate({
    description: 'The amount of value of the line that are due to additional charges.',
    readOnly: true,
  }),
  discountsTotal: NumericSchema.annotate({
    description: 'The amount of value of the line that are due to discounts.',
    readOnly: true,
  }),
  creditsTotal: NumericSchema.annotate({
    description: 'The amount of value of the line that are due to credits.',
    readOnly: true,
  }),
  taxesInclusiveTotal: NumericSchema.annotate({
    description: 'The total amount of taxes that are included in the line.',
    readOnly: true,
  }),
  taxesExclusiveTotal: NumericSchema.annotate({
    description: 'The total amount of taxes that are added on top of amount from the line.',
    readOnly: true,
  }),
  taxesTotal: NumericSchema.annotate({
    description: 'The total amount of taxes for this line.',
    readOnly: true,
  }),
  total: NumericSchema.annotate({
    description: 'The total amount value of the line after taxes, discounts and commitments.',
    readOnly: true,
  }),
}).annotate({ description: 'Totals contains the summaries of all calculations for the invoice.' })

export type InvoiceTotals = Schema.Schema.Type<typeof InvoiceTotalsSchema>

export const InvoiceStatusSchema = Schema.Literals([
  'gathering',
  'draft',
  'issuing',
  'issued',
  'payment_processing',
  'overdue',
  'paid',
  'uncollectible',
  'voided',
]).annotate({ description: 'InvoiceStatus describes the status of an invoice.' })

export type InvoiceStatus = Schema.Schema.Type<typeof InvoiceStatusSchema>

export const InvoiceAvailableActionDetailsSchema = Schema.Struct({
  resultingState: Schema.String.annotate({
    description:
      'The state the invoice will reach if the action is activated and\nall intermediate steps are successful.\n\nFor example advancing a draft_created invoice will result in a draft_manual_approval_needed invoice.',
    readOnly: true,
  }),
}).annotate({
  description:
    'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\nnon-gathering invoices.',
})

export type InvoiceAvailableActionDetails = Schema.Schema.Type<
  typeof InvoiceAvailableActionDetailsSchema
>

export const InvoiceAvailableActionInvoiceDetailsSchema = Schema.Struct({}).annotate({
  description:
    'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\ngathering invoices.',
})

export type InvoiceAvailableActionInvoiceDetails = Schema.Schema.Type<
  typeof InvoiceAvailableActionInvoiceDetailsSchema
>

export const InvoiceAvailableActionsSchema = Schema.Struct({
  advance: Schema.optionalKey(
    InvoiceAvailableActionDetailsSchema.annotate({
      description: 'Advance the invoice to the next status.',
      readOnly: true,
    }),
  ),
  approve: Schema.optionalKey(
    InvoiceAvailableActionDetailsSchema.annotate({
      description: 'Approve an invoice that requires manual approval.',
      readOnly: true,
    }),
  ),
  delete: Schema.optionalKey(
    InvoiceAvailableActionDetailsSchema.annotate({
      description: 'Delete the invoice (only non-issued invoices can be deleted).',
      readOnly: true,
    }),
  ),
  retry: Schema.optionalKey(
    InvoiceAvailableActionDetailsSchema.annotate({
      description: 'Retry an invoice issuing step that failed.',
      readOnly: true,
    }),
  ),
  snapshotQuantities: Schema.optionalKey(
    InvoiceAvailableActionDetailsSchema.annotate({
      description: 'Snapshot quantities for usage based line items.',
      readOnly: true,
    }),
  ),
  void: Schema.optionalKey(
    InvoiceAvailableActionDetailsSchema.annotate({
      description: 'Void an already issued invoice.',
      readOnly: true,
    }),
  ),
  invoice: Schema.optionalKey(
    InvoiceAvailableActionInvoiceDetailsSchema.annotate({
      description: 'Invoice a gathering invoice',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceAvailableActions represents the actions that can be performed on the invoice.',
})

export type InvoiceAvailableActions = Schema.Schema.Type<typeof InvoiceAvailableActionsSchema>

export const InvoiceStatusDetailsSchema = Schema.Struct({
  immutable: Schema.Boolean.annotate({ description: 'Is the invoice editable?', readOnly: true }),
  failed: Schema.Boolean.annotate({
    description: 'Is the invoice in a failed state?',
    readOnly: true,
  }),
  extendedStatus: Schema.String.annotate({
    description: 'Extended status information for the invoice.',
    readOnly: true,
  }),
  availableActions: InvoiceAvailableActionsSchema.annotate({
    description: 'The actions that can be performed on the invoice.',
  }),
}).annotate({
  description:
    'InvoiceStatusDetails represents the details of the invoice status.\n\nAPI users are encouraged to rely on the immutable/failed/avaliableActions fields to determine\nthe next steps of the invoice instead of the extendedStatus field.',
})

export type InvoiceStatusDetails = Schema.Schema.Type<typeof InvoiceStatusDetailsSchema>

export const InvoiceWorkflowSettingsSchema = Schema.Struct({
  apps: Schema.optionalKey(
    BillingProfileAppsOrReferenceSchema.annotate({
      description: "The apps that will be used to orchestrate the invoice's workflow.",
      readOnly: true,
    }),
  ),
  sourceBillingProfileId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description:
      'sourceBillingProfileID is the billing profile on which the workflow was based on.\n\nThe profile is snapshotted on invoice creation, after which it can be altered independently\nof the profile itself.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  workflow: BillingWorkflowSchema.annotate({
    description: 'The workflow details used by this invoice.',
  }),
}).annotate({
  description:
    "InvoiceWorkflowSettings represents the workflow settings used by the invoice.\n\nThis is a clone of the billing profile's workflow settings at the time of invoice creation\nwith customer overrides considered.",
})

export type InvoiceWorkflowSettings = Schema.Schema.Type<typeof InvoiceWorkflowSettingsSchema>

export const InvoiceLineManagedBySchema = Schema.Literals([
  'subscription',
  'system',
  'manual',
]).annotate({ description: 'InvoiceLineManagedBy specifies who manages the line.' })

export type InvoiceLineManagedBy = Schema.Schema.Type<typeof InvoiceLineManagedBySchema>

export const InvoiceLineStatusSchema = Schema.Literals(['valid', 'detailed', 'split']).annotate({
  description: 'Line status specifies the status of the line.',
})

export type InvoiceLineStatus = Schema.Schema.Type<typeof InvoiceLineStatusSchema>

export const InvoiceLineAppExternalIdsSchema = Schema.Struct({
  invoicing: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external ID of the invoice in the invoicing app if available.',
      readOnly: true,
    }),
  ),
  tax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external ID of the invoice in the tax app if available.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceLineAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
})

export type InvoiceLineAppExternalIds = Schema.Schema.Type<typeof InvoiceLineAppExternalIdsSchema>

export const InvoiceLineAmountDiscountSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ID of the charge or discount.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  reason: BillingDiscountReasonSchema.annotate({ description: 'Reason code.', readOnly: true }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text description as to why the discount was applied.',
      readOnly: true,
    }),
  ),
  externalIds: Schema.optionalKey(
    InvoiceLineAppExternalIdsSchema.annotate({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }),
  ),
  amount: NumericSchema.annotate({
    description: 'Fixed discount amount to apply (calculated if percent present).',
    readOnly: true,
  }),
}).annotate({
  description:
    'InvoiceLineAmountDiscount represents an amount deducted from the line, and will be applied before taxes.',
})

export type InvoiceLineAmountDiscount = Schema.Schema.Type<typeof InvoiceLineAmountDiscountSchema>

export const InvoiceLineUsageDiscountSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ID of the charge or discount.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  reason: BillingDiscountReasonSchema.annotate({ description: 'Reason code.', readOnly: true }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text description as to why the discount was applied.',
      readOnly: true,
    }),
  ),
  externalIds: Schema.optionalKey(
    InvoiceLineAppExternalIdsSchema.annotate({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }),
  ),
  quantity: NumericSchema.annotate({ description: 'The usage to apply.', readOnly: true }),
  preLinePeriodQuantity: Schema.optionalKey(
    NumericSchema.annotate({
      description:
        'The usage discount already applied to the previous split lines.\n\nOnly set if progressive billing is enabled and the line is a split line.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceLineUsageDiscount represents an usage-based discount applied to the line.\n\nThe deduction is done before the pricing algorithm is applied.',
})

export type InvoiceLineUsageDiscount = Schema.Schema.Type<typeof InvoiceLineUsageDiscountSchema>

export const InvoiceLineDiscountsSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Array(InvoiceLineAmountDiscountSchema).annotate({
      description:
        'Amount based discounts applied to the line.\n\nAmount based discounts are deduced from the total price of the line.',
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Array(InvoiceLineUsageDiscountSchema).annotate({
      description:
        'Usage based discounts applied to the line.\n\nUsage based discounts are deduced from the usage of the line before price calculations are applied.',
    }),
  ),
}).annotate({
  description: 'InvoiceLineDiscounts represents the discounts applied to the invoice line by type.',
})

export type InvoiceLineDiscounts = Schema.Schema.Type<typeof InvoiceLineDiscountsSchema>

export const InvoiceLineCreditAllocationSchema = Schema.Struct({
  amount: NumericSchema.annotate({ description: 'Amount allocated from credits.', readOnly: true }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text description as to why the credit was allocated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceLineCreditAllocation represents a credit amount allocated to the line before taxes are applied.',
})

export type InvoiceLineCreditAllocation = Schema.Schema.Type<
  typeof InvoiceLineCreditAllocationSchema
>

export const InvoiceReferenceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'The ID of the invoice.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  number: Schema.optionalKey(
    InvoiceNumberSchema.annotate({ description: 'The number of the invoice.', readOnly: true }),
  ),
}).annotate({ description: 'Reference to an invoice.' })

export type InvoiceReference = Schema.Schema.Type<typeof InvoiceReferenceSchema>

export const InvoiceLineTaxBehaviorSchema = Schema.Literals(['inclusive', 'exclusive']).annotate({
  description:
    'InvoiceLineTaxBehavior details how the tax item is applied to the base amount.\n\nInclusive means the tax is included in the base amount.\nExclusive means the tax is added to the base amount.',
})

export type InvoiceLineTaxBehavior = Schema.Schema.Type<typeof InvoiceLineTaxBehaviorSchema>

export const InvoiceLineTaxItemSchema = Schema.Struct({
  config: Schema.optionalKey(
    TaxConfigSchema.annotate({ description: 'Tax provider configuration.', readOnly: true }),
  ),
  percent: Schema.optionalKey(
    PercentageSchema.annotate({
      description:
        'Percent defines the percentage set manually or determined from\nthe rate key (calculated if rate present). A nil percent implies that\nthis tax combo is **exempt** from tax.")',
      readOnly: true,
    }),
  ),
  surcharge: Schema.optionalKey(
    NumericSchema.annotate({
      description: 'Some countries require an additional surcharge (calculated if rate present).',
      readOnly: true,
    }),
  ),
  behavior: Schema.optionalKey(
    InvoiceLineTaxBehaviorSchema.annotate({
      description: 'Is the tax item inclusive or exclusive of the base amount.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'TaxConfig stores the configuration for a tax line relative to an invoice line.',
})

export type InvoiceLineTaxItem = Schema.Schema.Type<typeof InvoiceLineTaxItemSchema>

export const InvoiceLineSubscriptionReferenceSchema = Schema.Struct({
  subscription: IDResourceSchema.annotate({ description: 'The subscription.', readOnly: true }),
  phase: IDResourceSchema.annotate({
    description: 'The phase of the subscription.',
    readOnly: true,
  }),
  item: IDResourceSchema.annotate({
    description: 'The item this line is related to.',
    readOnly: true,
  }),
  billingPeriod: PeriodSchema.annotate({
    description:
      "The billing period of the subscription. In case the subscription item's billing period is different\nfrom the subscription's billing period, this field will contain the billing period of the subscription itself.\n\nFor example, in case of:\n- A monthly billed subscription anchored to 2025-01-01\n- A subscription item billed daily\n\nAn example line would have the period of 2025-01-02 to 2025-01-03 as the item is billed daily, but the subscription's billing period\nwill be 2025-01-01 to 2025-01-31.",
    readOnly: true,
  }),
}).annotate({
  description:
    'InvoiceLineSubscriptionReference contains the references to the subscription that this line is related to.',
})

export type InvoiceLineSubscriptionReference = Schema.Schema.Type<
  typeof InvoiceLineSubscriptionReferenceSchema
>

export const InvoiceDetailedLineRateCardSchema = Schema.Struct({
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description:
        'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }),
  ),
  price: Schema.NullOr(FlatPriceWithPaymentTermSchema).annotate({
    description: 'The price of the rate card.\nWhen null, the feature or service is free.',
    jsonSchemaExamples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }],
  }),
  quantity: Schema.optionalKey(
    NumericSchema.annotate({ description: 'Quantity of the item being sold.\n\nDefault: 1' }),
  ),
  discounts: Schema.optionalKey(
    BillingDiscountsSchema.annotate({ description: 'The discounts that are applied to the line.' }),
  ),
}).annotate({
  description: 'InvoiceDetailedLineRateCard represents the rate card (intent) for a flat fee line.',
})

export type InvoiceDetailedLineRateCard = Schema.Schema.Type<
  typeof InvoiceDetailedLineRateCardSchema
>

export const InvoiceDetailedLineCostCategorySchema = Schema.Literals([
  'regular',
  'commitment',
]).annotate({
  description:
    'InvoiceDetailedLineCostCategory determines if the flat fee is a regular fee due to use due to a\ncommitment.',
})

export type InvoiceDetailedLineCostCategory = Schema.Schema.Type<
  typeof InvoiceDetailedLineCostCategorySchema
>

export const InvoiceDetailedLineSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ID of the line.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  managedBy: InvoiceLineManagedBySchema.annotate({
    description:
      'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
    readOnly: true,
  }),
  status: InvoiceLineStatusSchema.annotate({
    description:
      'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
    readOnly: true,
  }),
  discounts: Schema.optionalKey(
    InvoiceLineDiscountsSchema.annotate({
      description:
        "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
      readOnly: true,
    }),
  ),
  creditAllocations: Schema.optionalKey(
    Schema.Array(InvoiceLineCreditAllocationSchema).annotate({
      description:
        'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
      readOnly: true,
    }),
  ),
  invoice: Schema.optionalKey(
    InvoiceReferenceSchema.annotate({ description: 'The invoice this item belongs to.' }),
  ),
  currency: CurrencyCodeSchema.annotate({ description: 'The currency of this line.' }),
  taxes: Schema.optionalKey(
    Schema.Array(InvoiceLineTaxItemSchema).annotate({
      description: 'Taxes applied to the invoice totals.',
      readOnly: true,
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description: 'Tax config specify the tax configuration for this line.',
      jsonSchemaDeprecated: true,
    }),
  ),
  totals: InvoiceTotalsSchema.annotate({ description: 'Totals for this line.', readOnly: true }),
  period: PeriodSchema.annotate({
    description:
      'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  }),
  externalIds: Schema.optionalKey(
    InvoiceLineAppExternalIdsSchema.annotate({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }),
  ),
  subscription: Schema.optionalKey(
    InvoiceLineSubscriptionReferenceSchema.annotate({
      description:
        'Subscription are the references to the subscritpions that this line is related to.',
      readOnly: true,
    }),
  ),
  invoiceAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time this line item should be invoiced.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    jsonSchemaDeprecated: true,
  }),
  type: Schema.Literal('flat_fee').annotate({
    description: 'Type of the line.',
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
  perUnitAmount: Schema.optionalKey(
    NumericSchema.annotate({
      description: 'Price of the item being sold.',
      jsonSchemaDeprecated: true,
    }),
  ),
  paymentTerm: PricePaymentTermSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('in_advance')),
  ).annotate({ description: 'Payment term of the line.', jsonSchemaDeprecated: true }),
  quantity: Schema.optionalKey(
    NumericSchema.annotate({
      description: 'Quantity of the item being sold.',
      jsonSchemaDeprecated: true,
    }),
  ),
  rateCard: Schema.optionalKey(
    InvoiceDetailedLineRateCardSchema.annotate({
      description: 'The rate card that is used for this line.',
    }),
  ),
  category: InvoiceDetailedLineCostCategorySchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('regular')),
  ).annotate({ description: 'Category of the flat fee.', readOnly: true }),
}).annotate({
  description:
    'InvoiceDetailedLine represents a line item that is sold to the customer as a manually added fee.',
})

export type InvoiceDetailedLine = Schema.Schema.Type<typeof InvoiceDetailedLineSchema>

export const InvoiceUsageBasedRateCardSchema = Schema.Struct({
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The feature the customer is entitled to use.' }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description:
        'The tax config of the rate card.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }),
  ),
  price: Schema.NullOr(RateCardUsageBasedPriceSchema).annotate({
    description: 'The price of the rate card.\nWhen null, the feature or service is free.',
  }),
  discounts: Schema.optionalKey(
    BillingDiscountsSchema.annotate({
      description: 'The discounts that are applied to the line.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceUsageBasedRateCard represents the rate card (intent) for an usage-based line.',
})

export type InvoiceUsageBasedRateCard = Schema.Schema.Type<typeof InvoiceUsageBasedRateCardSchema>

export const InvoiceLineSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ID of the line.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  managedBy: InvoiceLineManagedBySchema.annotate({
    description:
      'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
    readOnly: true,
  }),
  status: InvoiceLineStatusSchema.annotate({
    description:
      'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
    readOnly: true,
  }),
  discounts: Schema.optionalKey(
    InvoiceLineDiscountsSchema.annotate({
      description:
        "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
      readOnly: true,
    }),
  ),
  creditAllocations: Schema.optionalKey(
    Schema.Array(InvoiceLineCreditAllocationSchema).annotate({
      description:
        'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
      readOnly: true,
    }),
  ),
  invoice: Schema.optionalKey(
    InvoiceReferenceSchema.annotate({ description: 'The invoice this item belongs to.' }),
  ),
  currency: CurrencyCodeSchema.annotate({ description: 'The currency of this line.' }),
  taxes: Schema.optionalKey(
    Schema.Array(InvoiceLineTaxItemSchema).annotate({
      description: 'Taxes applied to the invoice totals.',
      readOnly: true,
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description: 'Tax config specify the tax configuration for this line.',
      jsonSchemaDeprecated: true,
    }),
  ),
  totals: InvoiceTotalsSchema.annotate({ description: 'Totals for this line.', readOnly: true }),
  period: PeriodSchema.annotate({
    description:
      'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  }),
  invoiceAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time this line item should be invoiced.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  externalIds: Schema.optionalKey(
    InvoiceLineAppExternalIdsSchema.annotate({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }),
  ),
  subscription: Schema.optionalKey(
    InvoiceLineSubscriptionReferenceSchema.annotate({
      description:
        'Subscription are the references to the subscritpions that this line is related to.',
      readOnly: true,
    }),
  ),
  type: Schema.Literal('usage_based').annotate({
    description: 'Type of the line.',
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
  price: Schema.optionalKey(
    RateCardUsageBasedPriceSchema.annotate({
      description: 'Price of the usage-based item being sold.',
      jsonSchemaDeprecated: true,
    }),
  ),
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The feature that the usage is based on.',
      jsonSchemaDeprecated: true,
    }),
  ),
  children: Schema.optionalKey(
    Schema.Array(InvoiceDetailedLineSchema).annotate({
      description: 'The lines detailing the item or service sold.',
      readOnly: true,
    }),
  ),
  rateCard: Schema.optionalKey(
    InvoiceUsageBasedRateCardSchema.annotate({
      description:
        'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
    }),
  ),
  quantity: Schema.optionalKey(
    NumericSchema.annotate({
      description:
        'The quantity of the item being sold.\n\nAny usage discounts applied previously are deducted from this quantity.',
      readOnly: true,
    }),
  ),
  meteredQuantity: Schema.optionalKey(
    NumericSchema.annotate({
      description:
        'The quantity of the item that has been metered for the period before any discounts were applied.',
      readOnly: true,
    }),
  ),
  preLinePeriodQuantity: Schema.optionalKey(
    NumericSchema.annotate({
      description:
        "The quantity of the item used before this line's period.\n\nIt is non-zero in case of progressive billing, when this shows how much of the usage was already billed.\n\nAny usage discounts applied previously are deducted from this quantity.",
      readOnly: true,
    }),
  ),
  meteredPreLinePeriodQuantity: Schema.optionalKey(
    NumericSchema.annotate({
      description:
        "The metered quantity of the item used in before this line's period without any discounts applied.\n\nIt is non-zero in case of progressive billing, when this shows how much of the usage was already billed.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceUsageBasedLine represents a line item that is sold to the customer based on usage.',
})

export type InvoiceLine = Schema.Schema.Type<typeof InvoiceLineSchema>

export const PaymentTermInstantSchema = Schema.Struct({
  type: Schema.Literal('instant').annotate({ description: 'Type of terms to be applied.' }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text detail of the chosen payment terms.',
      readOnly: true,
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the conditions for payment.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'PaymentTermInstant defines the terms for payment on receipt of invoice.',
})

export type PaymentTermInstant = Schema.Schema.Type<typeof PaymentTermInstantSchema>

export const PaymentDueDateSchema = Schema.Struct({
  dueAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the payment is due.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Other details to take into account for the due date.',
      readOnly: true,
    }),
  ),
  amount: NumericSchema.annotate({
    description: 'How much needs to be paid by the date.',
    readOnly: true,
  }),
  percent: Schema.optionalKey(
    PercentageSchema.annotate({
      description: 'Percentage of the total that should be paid by the date.',
      readOnly: true,
    }),
  ),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({
      description: "If different from the parent document's base currency.",
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'PaymentDueDate contains an amount that should be paid by the given date.',
})

export type PaymentDueDate = Schema.Schema.Type<typeof PaymentDueDateSchema>

export const PaymentTermDueDateSchema = Schema.Struct({
  type: Schema.Literal('due_date').annotate({ description: 'Type of terms to be applied.' }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text detail of the chosen payment terms.',
      readOnly: true,
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the conditions for payment.',
      readOnly: true,
    }),
  ),
  dueAt: Schema.Array(PaymentDueDateSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'When the payment is due.', readOnly: true }),
}).annotate({ description: 'PaymentTermDueDate defines the terms for payment on a specific date.' })

export type PaymentTermDueDate = Schema.Schema.Type<typeof PaymentTermDueDateSchema>

export const PaymentTermsSchema = Schema.Union([
  PaymentTermInstantSchema,
  PaymentTermDueDateSchema,
]).annotate({ description: 'PaymentTerms defines the terms for payment.' })

export type PaymentTerms = Schema.Schema.Type<typeof PaymentTermsSchema>

export const InvoicePaymentTermsSchema = Schema.Struct({
  terms: Schema.optionalKey(
    PaymentTermsSchema.annotate({ description: 'The terms of payment for the invoice.' }),
  ),
}).annotate({ description: 'Payment contains details as to how the invoice should be paid.' })

export type InvoicePaymentTerms = Schema.Schema.Type<typeof InvoicePaymentTermsSchema>

export const ValidationIssueSeveritySchema = Schema.Literals(['critical', 'warning']).annotate({
  description:
    'ValidationIssueSeverity describes the severity of a validation issue.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
})

export type ValidationIssueSeverity = Schema.Schema.Type<typeof ValidationIssueSeveritySchema>

export const ValidationIssueSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ID of the charge or discount.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  severity: ValidationIssueSeveritySchema.annotate({
    description: 'The severity of the issue.',
    readOnly: true,
  }),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The field that the issue is related to, if available in JSON path format.',
      readOnly: true,
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Machine indentifiable code for the issue, if available.',
      readOnly: true,
    }),
  ),
  component: Schema.String.annotate({
    description: 'Component reporting the issue.',
    readOnly: true,
  }),
  message: Schema.String.annotate({
    description: 'A human-readable description of the issue.',
    readOnly: true,
  }),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional context for the issue.', readOnly: true }),
  ),
}).annotate({
  description:
    'ValidationIssue captures any validation issues related to the invoice.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
})

export type ValidationIssue = Schema.Schema.Type<typeof ValidationIssueSchema>

export const InvoiceAppExternalIdsSchema = Schema.Struct({
  invoicing: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external ID of the invoice in the invoicing app if available.',
      readOnly: true,
    }),
  ),
  tax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external ID of the invoice in the tax app if available.',
      readOnly: true,
    }),
  ),
  payment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external ID of the invoice in the payment app if available.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
})

export type InvoiceAppExternalIds = Schema.Schema.Type<typeof InvoiceAppExternalIdsSchema>

export const InvoiceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  type: InvoiceTypeSchema.annotate({
    description:
      'Type of the invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.\n\nSupported types:\n- standard: A regular commercial invoice document between a supplier and customer.\n- credit_note: Reflects a refund either partial or complete of the preceding document. A credit note effectively *extends* the previous document.',
    readOnly: true,
  }),
  supplier: BillingPartySchema.annotate({
    description: 'The taxable entity supplying the goods or services.',
  }),
  customer: BillingInvoiceCustomerExtendedDetailsSchema.annotate({
    description: 'Legal entity receiving the goods or services.',
  }),
  number: InvoiceNumberSchema.annotate({
    description:
      "Number specifies the human readable key used to reference this Invoice.\n\nThe invoice number can change in the draft phases, as we are allocating temporary draft\ninvoice numbers, but it's final as soon as the invoice gets finalized (issued state).\n\nPlease note that the number is (depending on the upstream settings) either unique for the\nwhole organization or unique for the customer, or in multi (stripe) account setups unique for the\naccount.",
    readOnly: true,
  }),
  currency: CurrencyCodeSchema.annotate({
    description:
      'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
  }),
  preceding: Schema.optionalKey(
    Schema.Array(InvoiceDocumentRefSchema).annotate({
      description:
        'Key information regarding previous invoices and potentially details as to why they were corrected.',
      readOnly: true,
    }),
  ),
  totals: InvoiceTotalsSchema.annotate({
    description: 'Summary of all the invoice totals, including taxes (calculated).',
    readOnly: true,
  }),
  status: InvoiceStatusSchema.annotate({
    description:
      'The status of the invoice.\n\nThis field only conatins a simplified status, for more detailed information use the statusDetails field.',
    readOnly: true,
  }),
  statusDetails: InvoiceStatusDetailsSchema.annotate({
    description: 'The details of the current invoice status.',
    readOnly: true,
  }),
  issuedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time the invoice was issued.\n\nDepending on the status of the invoice this can mean multiple things:\n- draft, gathering: The time the invoice will be issued based on the workflow settings.\n- issued: The time the invoice was issued.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  draftUntil: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time until the invoice is in draft status.\n\nOn draft invoice creation it is calculated from the workflow settings.\n\nIf manual approval is required, the draftUntil time is set.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  quantitySnapshotedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time when the quantity snapshots on the invoice lines were taken.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  collectionAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time when the invoice will be/has been collected.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  dueAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Due time of the fulfillment of the invoice (if available).',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  period: Schema.optionalKey(
    PeriodSchema.annotate({
      description: "The period the invoice covers. If the invoice has no line items, it's not set.",
    }),
  ),
  voidedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time the invoice was voided.\n\nIf the invoice was voided, this field will be set to the time the invoice was voided.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  sentToCustomerAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the invoice was sent to customer.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  workflow: InvoiceWorkflowSettingsSchema.annotate({
    description:
      'The workflow associated with the invoice.\n\nIt is always a snapshot of the workflow settings at the time of invoice creation. The\nfield is optional as it should be explicitly requested with expand options.',
  }),
  lines: Schema.optionalKey(
    Schema.Array(InvoiceLineSchema).annotate({
      description: 'List of invoice lines representing each of the items sold to the customer.',
    }),
  ),
  payment: Schema.optionalKey(
    InvoicePaymentTermsSchema.annotate({
      description: 'Information on when, how, and to whom the invoice should be paid.',
      readOnly: true,
    }),
  ),
  validationIssues: Schema.optionalKey(
    Schema.Array(ValidationIssueSchema).annotate({
      description: 'Validation issues reported by the invoice workflow.',
      readOnly: true,
    }),
  ),
  externalIds: Schema.optionalKey(
    InvoiceAppExternalIdsSchema.annotate({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Invoice represents an invoice in the system.' })

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const InvoiceDiscountBaseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ID of the charge or discount.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  reason: BillingDiscountReasonSchema.annotate({ description: 'Reason code.', readOnly: true }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text description as to why the discount was applied.',
      readOnly: true,
    }),
  ),
  externalIds: Schema.optionalKey(
    InvoiceLineAppExternalIdsSchema.annotate({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceDiscountBase represents a charge or discount that can be applied to a line or the entire invoice.',
})

export type InvoiceDiscountBase = Schema.Schema.Type<typeof InvoiceDiscountBaseSchema>

export const InvoiceExpandSchema = Schema.Literals([
  'lines',
  'preceding',
  'workflow.apps',
]).annotate({
  description: 'InvoiceExpand specifies the parts of the invoice to expand in the list output.',
})

export type InvoiceExpand = Schema.Schema.Type<typeof InvoiceExpandSchema>

export const InvoiceLineTypesSchema = Schema.Literals(['flat_fee', 'usage_based']).annotate({
  description: 'LineTypes represents the different types of lines that can be used in an invoice.',
  jsonSchemaDeprecated: true,
})

export type InvoiceLineTypes = Schema.Schema.Type<typeof InvoiceLineTypesSchema>

export const InvoiceLineBaseSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ID of the line.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  type: InvoiceLineTypesSchema.annotate({
    description: "Type of the line.\n\nA line's type cannot be changed after creation.",
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
  managedBy: InvoiceLineManagedBySchema.annotate({
    description:
      'managedBy specifies if the line is manually added via the api or managed by OpenMeter.',
    readOnly: true,
  }),
  status: InvoiceLineStatusSchema.annotate({
    description:
      'Status of the line.\n\nExternal calls always create valid lines, other line types are managed by the\nbilling engine of OpenMeter.',
    readOnly: true,
  }),
  discounts: Schema.optionalKey(
    InvoiceLineDiscountsSchema.annotate({
      description:
        "Discounts detailes applied to this line.\n\nNew discounts can be added via the invoice's discounts API, to facilitate\ndiscounts that are affecting multiple lines.",
      readOnly: true,
    }),
  ),
  creditAllocations: Schema.optionalKey(
    Schema.Array(InvoiceLineCreditAllocationSchema).annotate({
      description:
        'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
      readOnly: true,
    }),
  ),
  invoice: Schema.optionalKey(
    InvoiceReferenceSchema.annotate({ description: 'The invoice this item belongs to.' }),
  ),
  currency: CurrencyCodeSchema.annotate({ description: 'The currency of this line.' }),
  taxes: Schema.optionalKey(
    Schema.Array(InvoiceLineTaxItemSchema).annotate({
      description: 'Taxes applied to the invoice totals.',
      readOnly: true,
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description: 'Tax config specify the tax configuration for this line.',
      jsonSchemaDeprecated: true,
    }),
  ),
  totals: InvoiceTotalsSchema.annotate({ description: 'Totals for this line.', readOnly: true }),
  period: PeriodSchema.annotate({
    description:
      'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  }),
  invoiceAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time this line item should be invoiced.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  externalIds: Schema.optionalKey(
    InvoiceLineAppExternalIdsSchema.annotate({
      description: 'External IDs of the invoice in other apps such as Stripe.',
      readOnly: true,
    }),
  ),
  subscription: Schema.optionalKey(
    InvoiceLineSubscriptionReferenceSchema.annotate({
      description:
        'Subscription are the references to the subscritpions that this line is related to.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'InvoiceLine represents a single item or service sold to the customer.\n\nThis is a base class for all line types, and should not be used directly.',
})

export type InvoiceLineBase = Schema.Schema.Type<typeof InvoiceLineBaseSchema>

export const InvoiceLineReplaceUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description: 'Tax config specify the tax configuration for this line.',
      jsonSchemaDeprecated: true,
    }),
  ),
  period: PeriodSchema.annotate({
    description:
      'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  }),
  invoiceAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time this line item should be invoiced.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  price: Schema.optionalKey(
    RateCardUsageBasedPriceSchema.annotate({
      description: 'Price of the usage-based item being sold.',
      jsonSchemaDeprecated: true,
    }),
  ),
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The feature that the usage is based on.',
      jsonSchemaDeprecated: true,
    }),
  ),
  rateCard: Schema.optionalKey(
    InvoiceUsageBasedRateCardSchema.annotate({
      description:
        'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'The ID of the line.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({
  description:
    'InvoiceLineReplaceUpdate represents the update model for an UBP invoice line.\n\nThis type makes ID optional to allow for creating new lines as part of the update.',
})

export type InvoiceLineReplaceUpdate = Schema.Schema.Type<typeof InvoiceLineReplaceUpdateSchema>

export const InvoiceOrderBySchema = Schema.Literals([
  'customer.name',
  'issuedAt',
  'status',
  'createdAt',
  'updatedAt',
  'periodStart',
]).annotate({ description: 'InvoiceOrderBy specifies the ordering options for invoice listing.' })

export type InvoiceOrderBy = Schema.Schema.Type<typeof InvoiceOrderBySchema>

export const InvoicePaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(InvoiceSchema).annotate({ description: 'The items in the current page.' }),
}).annotate({ description: 'Paginated response' })

export type InvoicePaginatedResponse = Schema.Schema.Type<typeof InvoicePaginatedResponseSchema>

export const InvoicePendingLineCreateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description: 'Tax config specify the tax configuration for this line.',
      jsonSchemaDeprecated: true,
    }),
  ),
  period: PeriodSchema.annotate({
    description:
      'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  }),
  invoiceAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time this line item should be invoiced.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  price: Schema.optionalKey(
    RateCardUsageBasedPriceSchema.annotate({
      description: 'Price of the usage-based item being sold.',
      jsonSchemaDeprecated: true,
    }),
  ),
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The feature that the usage is based on.',
      jsonSchemaDeprecated: true,
    }),
  ),
  rateCard: Schema.optionalKey(
    InvoiceUsageBasedRateCardSchema.annotate({
      description:
        'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
    }),
  ),
}).annotate({
  description:
    'InvoicePendingLineCreate represents the create model for an invoice line that is sold to the customer based on usage.',
})

export type InvoicePendingLineCreate = Schema.Schema.Type<typeof InvoicePendingLineCreateSchema>

export const InvoicePendingLineCreateInputSchema = Schema.Struct({
  currency: CurrencyCodeSchema.annotate({
    description: 'The currency of the lines to be created.',
  }),
  lines: Schema.Array(InvoicePendingLineCreateSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The lines to be created.' }),
}).annotate({
  description: 'InvoicePendingLineCreate represents the create model for a pending invoice line.',
})

export type InvoicePendingLineCreateInput = Schema.Schema.Type<
  typeof InvoicePendingLineCreateInputSchema
>

export const InvoicePendingLineCreateResponseSchema = Schema.Struct({
  lines: Schema.Array(InvoiceLineSchema).annotate({
    description: 'The lines that were created.',
    readOnly: true,
  }),
  invoice: InvoiceSchema.annotate({
    description: 'The invoice containing the created lines.',
    readOnly: true,
  }),
  isInvoiceNew: Schema.Boolean.annotate({
    description: 'Whether the invoice was newly created.',
    readOnly: true,
  }),
}).annotate({
  description:
    'InvoicePendingLineCreateResponse represents the response from the create pending line endpoint.',
})

export type InvoicePendingLineCreateResponse = Schema.Schema.Type<
  typeof InvoicePendingLineCreateResponseSchema
>

export const InvoicePendingLinesActionFiltersInputSchema = Schema.Struct({
  lineIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ).annotate({
      description:
        'The pending line items to include in the invoice, if not provided:\n- all line items that have invoice_at < asOf will be included\n- [progressive billing only] all usage based line items will be included up to asOf, new\nusage-based line items will be staged for the rest of the billing cycle\n\nAll lineIDs present in the list, must exists and must be invoicable as of asOf, or the action will fail.',
    }),
  ),
}).annotate({
  description:
    'InvoicePendingLinesActionFiltersInput specifies which lines to include in the invoice.',
})

export type InvoicePendingLinesActionFiltersInput = Schema.Schema.Type<
  typeof InvoicePendingLinesActionFiltersInputSchema
>

export const InvoicePendingLinesActionInputSchema = Schema.Struct({
  filters: Schema.optionalKey(
    InvoicePendingLinesActionFiltersInputSchema.annotate({
      description: 'Filters to apply when creating the invoice.',
    }),
  ),
  asOf: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time as of which the invoice is created.\n\nIf not provided, the current time is used.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The customer ID for which to create the invoice.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  progressiveBillingOverride: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Override the progressive billing setting of the customer.\n\nCan be used to disable/enable progressive billing in case the business logic\nrequires it, if not provided the billing profile's progressive billing setting will be used.",
    }),
  ),
}).annotate({
  description:
    'BillingInvoiceActionInput is the input for creating an invoice.\n\nInvoice creation is always based on already pending line items created by the billingCreateLineByCustomer\noperation. Empty invoices are not allowed.',
})

export type InvoicePendingLinesActionInput = Schema.Schema.Type<
  typeof InvoicePendingLinesActionInputSchema
>

export const InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema = Schema.Struct({
  autoAdvance: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether to automatically issue the invoice after the draftPeriod has passed.',
  }),
  draftPeriod: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('P0D'))).annotate({
    description: 'The period for the invoice to be kept in draft status for manual reviews.',
    jsonSchemaExamples: ['P1D'],
  }),
  dueAfter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('P30D'))).annotate({
    description:
      "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
    jsonSchemaExamples: ['P30D'],
  }),
  subscriptionEndProrationMode: BillingWorkflowInvoicingSubscriptionEndProrationModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('bill_actual_period')),
  ).annotate({
    description: 'Controls how subscription-ending shortened service periods are billed.',
  }),
  defaultTaxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description:
        "Default tax configuration to apply to the invoices.\n\nSetting a tax code (`stripe.code` / `taxCodeId`) on a profile's default tax config is\ndeprecated and can no longer be added or changed: the organization default tax code is\nused instead. Existing tax-code values may still be removed, and `behavior` remains\nfully supported.",
    }),
  ),
}).annotate({
  description:
    'InvoiceWorkflowInvoicingSettingsReplaceUpdate represents the update model for the invoicing settings of an invoice workflow.',
})

export type InvoiceWorkflowInvoicingSettingsReplaceUpdate = Schema.Schema.Type<
  typeof InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema
>

export const InvoiceWorkflowSettingsReplaceUpdateSchema = Schema.Struct({
  invoicing: InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema.annotate({
    description: 'The invoicing settings for this workflow',
  }),
  payment: BillingWorkflowPaymentSettingsSchema.annotate({
    description: 'The payment settings for this workflow',
  }),
}).annotate({
  description:
    "Mutable workflow settings for an invoice.\n\nOther fields on the invoice's workflow are not mutable, they serve as a history of the invoice's workflow\nat creation time.",
})

export type InvoiceWorkflowSettingsReplaceUpdate = Schema.Schema.Type<
  typeof InvoiceWorkflowSettingsReplaceUpdateSchema
>

export const InvoiceWorkflowReplaceUpdateSchema = Schema.Struct({
  workflow: InvoiceWorkflowSettingsReplaceUpdateSchema.annotate({
    description: 'The workflow used for this invoice.',
  }),
}).annotate({
  description:
    'InvoiceWorkflowReplaceUpdate represents the update model for an invoice workflow.\n\nFields that are immutable a re removed from the model. This is based on InvoiceWorkflowSettings.',
})

export type InvoiceWorkflowReplaceUpdate = Schema.Schema.Type<
  typeof InvoiceWorkflowReplaceUpdateSchema
>

export const InvoiceReplaceUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  supplier: BillingPartyReplaceUpdateSchema.annotate({
    description: 'The supplier of the lines included in the invoice.',
  }),
  customer: BillingPartyReplaceUpdateSchema.annotate({
    description: 'The customer the invoice is sent to.',
  }),
  lines: Schema.Array(InvoiceLineReplaceUpdateSchema).annotate({
    description: 'The lines included in the invoice.',
  }),
  workflow: InvoiceWorkflowReplaceUpdateSchema.annotate({
    description: 'The workflow settings for the invoice.',
  }),
}).annotate({ description: 'InvoiceReplaceUpdate represents the update model for an invoice.' })

export type InvoiceReplaceUpdate = Schema.Schema.Type<typeof InvoiceReplaceUpdateSchema>

export const InvoiceSimulationLineSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description: 'Tax config specify the tax configuration for this line.',
      jsonSchemaDeprecated: true,
    }),
  ),
  period: PeriodSchema.annotate({
    description:
      'Period of the line item applies to for revenue recognition pruposes.\n\nBilling always treats periods as start being inclusive and end being exclusive.',
  }),
  invoiceAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time this line item should be invoiced.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  price: Schema.optionalKey(
    RateCardUsageBasedPriceSchema.annotate({
      description: 'Price of the usage-based item being sold.',
      jsonSchemaDeprecated: true,
    }),
  ),
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The feature that the usage is based on.',
      jsonSchemaDeprecated: true,
    }),
  ),
  rateCard: Schema.optionalKey(
    InvoiceUsageBasedRateCardSchema.annotate({
      description:
        'The rate card that is used for this line.\n\nThe rate card captures the intent of the price and discounts for the usage-based item.',
    }),
  ),
  quantity: NumericSchema.annotate({ description: 'The quantity of the item being sold.' }),
  preLinePeriodQuantity: Schema.optionalKey(
    NumericSchema.annotate({
      description:
        "The quantity of the item used before this line's period, if the line is billed progressively.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'ID of the line. If not specified it will be auto-generated.\n\nWhen discounts are specified, this must be provided, so that the discount can reference it.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
}).annotate({
  description:
    'InvoiceSimulationLine represents a usage-based line item that can be input to the simulation endpoint.',
})

export type InvoiceSimulationLine = Schema.Schema.Type<typeof InvoiceSimulationLineSchema>

export const InvoiceSimulationInputSchema = Schema.Struct({
  number: Schema.optionalKey(
    InvoiceNumberSchema.annotate({ description: 'The number of the invoice.' }),
  ),
  currency: CurrencyCodeSchema.annotate({
    description:
      'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
  }),
  lines: Schema.Array(InvoiceSimulationLineSchema).annotate({
    description: 'Lines to be included in the generated invoice.',
  }),
}).annotate({ description: 'InvoiceSimulationInput is the input for simulating an invoice.' })

export type InvoiceSimulationInput = Schema.Schema.Type<typeof InvoiceSimulationInputSchema>

export const ListAppsRequestSchema = Schema.Struct({
  page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Page index.\n\nDefault is 1.', jsonSchemaExamples: [1] }),
  pageSize: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({
      description: 'The maximum number of items per page.\n\nDefault is 100.',
      jsonSchemaExamples: [100],
    }),
}).annotate({ description: 'Query params for listing installed apps' })

export type ListAppsRequest = Schema.Schema.Type<typeof ListAppsRequestSchema>

export const ListEntitlementsResultSchema = Schema.Union([
  Schema.Array(EntitlementSchema),
  EntitlementPaginatedResponseSchema,
]).annotate({ description: 'List entitlements result' })

export type ListEntitlementsResult = Schema.Schema.Type<typeof ListEntitlementsResultSchema>

export const ListFeaturesResultSchema = Schema.Union([
  Schema.Array(FeatureSchema),
  FeaturePaginatedResponseSchema,
]).annotate({ description: 'List features result' })

export type ListFeaturesResult = Schema.Schema.Type<typeof ListFeaturesResultSchema>

export const MarketplaceInstallRequestPayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
    }),
  ),
  createBillingProfile: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
  }),
}).annotate({ description: 'Marketplace install request payload.' })

export type MarketplaceInstallRequestPayload = Schema.Schema.Type<
  typeof MarketplaceInstallRequestPayloadSchema
>

export const MarketplaceInstallResponseSchema = Schema.Struct({
  app: AppSchema,
  defaultForCapabilityTypes: Schema.Array(AppCapabilityTypeSchema).annotate({
    description: 'Default for capabilities',
  }),
}).annotate({ description: 'Marketplace install response.' })

export type MarketplaceInstallResponse = Schema.Schema.Type<typeof MarketplaceInstallResponseSchema>

export const MarketplaceListingPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(MarketplaceListingSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type MarketplaceListingPaginatedResponse = Schema.Schema.Type<
  typeof MarketplaceListingPaginatedResponseSchema
>

export const MeterAggregationSchema = Schema.Literals([
  'SUM',
  'COUNT',
  'UNIQUE_COUNT',
  'AVG',
  'MIN',
  'MAX',
  'LATEST',
]).annotate({ description: 'The aggregation type to use for the meter.' })

export type MeterAggregation = Schema.Schema.Type<typeof MeterAggregationSchema>

export const MeterSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
    jsonSchemaExamples: ['tokens_total'],
  }),
  aggregation: MeterAggregationSchema.annotate({
    description: 'The aggregation type to use for the meter.',
    jsonSchemaExamples: ['SUM'],
  }),
  eventType: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The event type to aggregate.', jsonSchemaExamples: ['prompt'] }),
  eventFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  valueProperty: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
      jsonSchemaExamples: ['$.tokens'],
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
      jsonSchemaExamples: [{ type: '$.type' }],
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.NullOr(AnnotationsSchema).annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A meter is a configuration that defines how to match and aggregate events.',
  jsonSchemaExamples: [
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

export type Meter = Schema.Schema.Type<typeof MeterSchema>

export const MeterCreateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
    jsonSchemaExamples: ['tokens_total'],
  }),
  aggregation: MeterAggregationSchema.annotate({
    description: 'The aggregation type to use for the meter.',
    jsonSchemaExamples: ['SUM'],
  }),
  eventType: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The event type to aggregate.', jsonSchemaExamples: ['prompt'] }),
  eventFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  valueProperty: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
      jsonSchemaExamples: ['$.tokens'],
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
      jsonSchemaExamples: [{ type: '$.type' }],
    }),
  ),
}).annotate({
  description: 'A meter create model.',
  jsonSchemaExamples: [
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

export type MeterCreate = Schema.Schema.Type<typeof MeterCreateSchema>

export const MeterOrderBySchema = Schema.Literals([
  'key',
  'name',
  'aggregation',
  'createdAt',
  'updatedAt',
]).annotate({ description: 'Order by options for meters.' })

export type MeterOrderBy = Schema.Schema.Type<typeof MeterOrderBySchema>

export const WindowSizeSchema = Schema.Literals(['MINUTE', 'HOUR', 'DAY', 'MONTH']).annotate({
  description: 'Aggregation window size.',
})

export type WindowSize = Schema.Schema.Type<typeof WindowSizeSchema>

export const MeterQueryRequestSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description: 'Client ID\nUseful to track progress of a query.',
      jsonSchemaExamples: ['f74e58ed-94ce-4041-ae06-cf45420451a3'],
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Start date-time in RFC 3339 format.\n\nInclusive.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'End date-time in RFC 3339 format.\n\nInclusive.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  windowSize: Schema.optionalKey(
    WindowSizeSchema.annotate({
      description:
        'If not specified, a single usage aggregate will be returned for the entirety of the specified period for each subject and group.',
      jsonSchemaExamples: ['DAY'],
    }),
  ),
  windowTimeZone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))).annotate({
    description:
      'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
    jsonSchemaExamples: ['UTC'],
  }),
  subject: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(100))
      .annotate({
        description: 'Filtering by multiple subjects.',
        jsonSchemaExamples: [['subject-1', 'subject-2']],
      }),
  ),
  filterCustomerId: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(100))
      .annotate({
        description: 'Filtering by multiple customers.',
        jsonSchemaExamples: [['id-1', 'id-2']],
      }),
  ),
  filterGroupBy: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'Simple filter for group bys with exact match.',
      jsonSchemaExamples: [{ model: ['gpt-4-turbo', 'gpt-4o'], type: ['prompt'] }],
    }),
  ),
  advancedMeterGroupByFilters: Schema.optionalKey(
    Schema.Record(Schema.String, FilterStringSchema).annotate({
      description:
        'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
      jsonSchemaExamples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(100))
      .annotate({
        description:
          'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
        jsonSchemaExamples: [['model', 'type']],
      }),
  ),
}).annotate({ description: 'A meter query request.' })

export type MeterQueryRequest = Schema.Schema.Type<typeof MeterQueryRequestSchema>

export const MeterQueryRowSchema = Schema.Struct({
  value: Schema.Number.annotate({ description: 'The aggregated value.' }),
  windowStart: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start of the window the value is aggregated over.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  windowEnd: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The end of the window the value is aggregated over.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  subject: Schema.NullOr(Schema.String).annotate({
    description:
      'The subject the value is aggregated over.\nIf not specified, the value is aggregated over all subjects.',
  }),
  customerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The customer ID the value is aggregated over.' }),
  ),
  groupBy: Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
    description: 'The group by values the value is aggregated over.',
  }),
}).annotate({
  description: 'A row in the result of a meter query.',
  jsonSchemaExamples: [
    {
      value: 12,
      windowStart: '2023-01-01T00:00:00Z',
      windowEnd: '2023-01-02T00:00:00Z',
      subject: 'customer-1',
      groupBy: { model: 'gpt-4-turbo', type: 'prompt' },
    },
  ],
})

export type MeterQueryRow = Schema.Schema.Type<typeof MeterQueryRowSchema>

export const MeterQueryResultSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The start of the period the usage is queried from.\nIf not specified, the usage is queried from the beginning of time.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The end of the period the usage is queried to.\nIf not specified, the usage is queried up to the current time.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  windowSize: Schema.optionalKey(
    WindowSizeSchema.annotate({
      description:
        'The window size that the usage is aggregated.\nIf not specified, the usage is aggregated over the entire period.',
    }),
  ),
  data: Schema.Array(MeterQueryRowSchema).annotate({
    description: 'The usage data.\nIf no data is available, an empty array is returned.',
  }),
}).annotate({
  description: 'The result of a meter query.',
  jsonSchemaExamples: [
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

export type MeterQueryResult = Schema.Schema.Type<typeof MeterQueryResultSchema>

export const MeterUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
      jsonSchemaExamples: [{ type: '$.type' }],
    }),
  ),
}).annotate({
  description:
    'A meter update model.\n\nOnly the properties that can be updated are included.\nFor example, the slug and aggregation cannot be updated.',
  jsonSchemaExamples: [
    {
      name: 'Tokens Total',
      description: 'AI Token Usage',
      groupBy: { model: '$.model', type: '$.type' },
    },
  ],
})

export type MeterUpdate = Schema.Schema.Type<typeof MeterUpdateSchema>

export const NotFoundProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description:
    'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
})

export type NotFoundProblemResponse = Schema.Schema.Type<typeof NotFoundProblemResponseSchema>

export const NotImplementedProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description: 'The server does not support the functionality required to fulfill the request.',
})

export type NotImplementedProblemResponse = Schema.Schema.Type<
  typeof NotImplementedProblemResponseSchema
>

export const NotificationEventTypeSchema = Schema.Literals([
  'entitlements.balance.threshold',
  'entitlements.reset',
  'invoice.created',
  'invoice.updated',
]).annotate({ description: 'Type of the notification event.' })

export type NotificationEventType = Schema.Schema.Type<typeof NotificationEventTypeSchema>

export const NotificationChannelWebhookSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Identifies the notification channel.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  type: Schema.Literal('WEBHOOK').annotate({ description: 'Notification channel type.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'User friendly name of the channel.',
    jsonSchemaExamples: ['customer-webhook'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the channel is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  eventTypeFilter: Schema.optionalKey(
    Schema.Array(NotificationEventTypeSchema).annotate({
      description:
        'Event types subscribed to by this channel, using legacy names.\nAn empty list means no events are forwarded.',
      readOnly: true,
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  url: Schema.String.annotate({
    description: 'Webhook URL where the notification is sent.',
    jsonSchemaExamples: ['https://example.com/webhook'],
  }),
  customHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Custom HTTP headers sent as part of the webhook request.',
    }),
  ),
  signingSecret: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)).annotate({
      description:
        'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
      jsonSchemaExamples: ['whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8'],
    }),
  ),
}).annotate({ description: 'Notification channel with webhook type.' })

export type NotificationChannelWebhook = Schema.Schema.Type<typeof NotificationChannelWebhookSchema>

export const NotificationChannelSchema = NotificationChannelWebhookSchema.annotate({
  description: 'Notification channel.',
})

export type NotificationChannel = Schema.Schema.Type<typeof NotificationChannelSchema>

export const NotificationChannelWebhookCreateRequestSchema = Schema.Struct({
  type: Schema.Literal('WEBHOOK').annotate({ description: 'Notification channel type.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'User friendly name of the channel.',
    jsonSchemaExamples: ['customer-webhook'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the channel is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  url: Schema.String.annotate({
    description: 'Webhook URL where the notification is sent.',
    jsonSchemaExamples: ['https://example.com/webhook'],
  }),
  customHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Custom HTTP headers sent as part of the webhook request.',
    }),
  ),
  signingSecret: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)).annotate({
      description:
        'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
      jsonSchemaExamples: ['whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8'],
    }),
  ),
}).annotate({
  description:
    'Request with input parameters for creating new notification channel with webhook type.',
})

export type NotificationChannelWebhookCreateRequest = Schema.Schema.Type<
  typeof NotificationChannelWebhookCreateRequestSchema
>

export const NotificationChannelCreateRequestSchema =
  NotificationChannelWebhookCreateRequestSchema.annotate({
    description: 'Union type for requests creating new notification channel with certain type.',
  })

export type NotificationChannelCreateRequest = Schema.Schema.Type<
  typeof NotificationChannelCreateRequestSchema
>

export const NotificationChannelTypeSchema = Schema.Literal('WEBHOOK').annotate({
  description: 'Type of the notification channel.',
})

export type NotificationChannelType = Schema.Schema.Type<typeof NotificationChannelTypeSchema>

export const NotificationChannelMetaSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Identifies the notification channel.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  type: NotificationChannelTypeSchema.annotate({ description: 'Notification channel type.' }),
}).annotate({ description: 'Metadata only fields of a notification channel.' })

export type NotificationChannelMeta = Schema.Schema.Type<typeof NotificationChannelMetaSchema>

export const NotificationChannelOrderBySchema = Schema.Literals([
  'id',
  'type',
  'createdAt',
  'updatedAt',
]).annotate({ description: 'Order by options for notification channels.' })

export type NotificationChannelOrderBy = Schema.Schema.Type<typeof NotificationChannelOrderBySchema>

export const NotificationChannelPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(NotificationChannelSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type NotificationChannelPaginatedResponse = Schema.Schema.Type<
  typeof NotificationChannelPaginatedResponseSchema
>

export const NotificationRuleBalanceThresholdValueTypeSchema = Schema.Literals([
  'PERCENT',
  'NUMBER',
  'balance_value',
  'usage_percentage',
  'usage_value',
]).annotate({
  description:
    'Type of the rule in the balance threshold specification:\n* `balance_value`: threshold defined by the remaining balance value based on usage and the total of grants in the current usage period\n* `usage_percentage`: threshold defined by the usage percentage compared to the total of grants in the current usage period\n* `usage_value`: threshold defined by the usage value in the current usage period\n* `NUMBER` (**deprecated**): see `usage_value`\n* `PERCENT` (**deprecated**): see `usage_percentage`',
})

export type NotificationRuleBalanceThresholdValueType = Schema.Schema.Type<
  typeof NotificationRuleBalanceThresholdValueTypeSchema
>

export const NotificationRuleBalanceThresholdValueSchema = Schema.Struct({
  value: Schema.Number.annotate({
    description: 'Value of the threshold.',
    jsonSchemaExamples: [100],
  }),
  type: NotificationRuleBalanceThresholdValueTypeSchema.annotate({
    description: 'Type of the threshold.',
    jsonSchemaExamples: ['usage_value'],
  }),
}).annotate({ description: 'Threshold value with multiple supported types.' })

export type NotificationRuleBalanceThresholdValue = Schema.Schema.Type<
  typeof NotificationRuleBalanceThresholdValueSchema
>

export const NotificationRuleBalanceThresholdSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Identifies the notification rule.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  type: Schema.Literal('entitlements.balance.threshold').annotate({
    description: 'Notification rule type.',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The user friendly name of the notification rule.',
    jsonSchemaExamples: ['Balance threshold reached'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the rule is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  channels: Schema.Array(NotificationChannelMetaSchema).annotate({
    description: 'List of notification channels the rule applies to.',
  }),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  thresholds: Schema.Array(NotificationRuleBalanceThresholdValueSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
    .annotate({ description: 'List of thresholds the rule suppose to be triggered.' }),
  features: Schema.optionalKey(
    Schema.Array(FeatureMetaSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Optional field containing list of features the rule applies to.' }),
  ),
}).annotate({ description: 'Notification rule with entitlements.balance.threshold type.' })

export type NotificationRuleBalanceThreshold = Schema.Schema.Type<
  typeof NotificationRuleBalanceThresholdSchema
>

export const NotificationRuleEntitlementResetSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Identifies the notification rule.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  type: Schema.Literal('entitlements.reset').annotate({ description: 'Notification rule type.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The user friendly name of the notification rule.',
    jsonSchemaExamples: ['Balance threshold reached'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the rule is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  channels: Schema.Array(NotificationChannelMetaSchema).annotate({
    description: 'List of notification channels the rule applies to.',
  }),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(FeatureMetaSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Optional field containing list of features the rule applies to.' }),
  ),
}).annotate({ description: 'Notification rule with entitlements.reset type.' })

export type NotificationRuleEntitlementReset = Schema.Schema.Type<
  typeof NotificationRuleEntitlementResetSchema
>

export const NotificationRuleInvoiceCreatedSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Identifies the notification rule.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  type: Schema.Literal('invoice.created').annotate({ description: 'Notification rule type.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The user friendly name of the notification rule.',
    jsonSchemaExamples: ['Balance threshold reached'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the rule is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  channels: Schema.Array(NotificationChannelMetaSchema).annotate({
    description: 'List of notification channels the rule applies to.',
  }),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
}).annotate({ description: 'Notification rule with invoice.created type.' })

export type NotificationRuleInvoiceCreated = Schema.Schema.Type<
  typeof NotificationRuleInvoiceCreatedSchema
>

export const NotificationRuleInvoiceUpdatedSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Identifies the notification rule.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  type: Schema.Literal('invoice.updated').annotate({ description: 'Notification rule type.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The user friendly name of the notification rule.',
    jsonSchemaExamples: ['Balance threshold reached'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the rule is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  channels: Schema.Array(NotificationChannelMetaSchema).annotate({
    description: 'List of notification channels the rule applies to.',
  }),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
}).annotate({ description: 'Notification rule with invoice.updated type.' })

export type NotificationRuleInvoiceUpdated = Schema.Schema.Type<
  typeof NotificationRuleInvoiceUpdatedSchema
>

export const NotificationRuleSchema = Schema.Union([
  (() => {
    const M0 = NotificationRuleBalanceThresholdSchema
    const M1 = Schema.Struct({ type: Schema.Literal('entitlements.balance.threshold') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationRuleEntitlementResetSchema
    const M1 = Schema.Struct({ type: Schema.Literal('entitlements.reset') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationRuleInvoiceCreatedSchema
    const M1 = Schema.Struct({ type: Schema.Literal('invoice.created') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationRuleInvoiceUpdatedSchema
    const M1 = Schema.Struct({ type: Schema.Literal('invoice.updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'Notification Rule.' })

export type NotificationRule = Schema.Schema.Type<typeof NotificationRuleSchema>

export const NotificationEventDeliveryStatusStateSchema = Schema.Literals([
  'SUCCESS',
  'FAILED',
  'SENDING',
  'PENDING',
  'RESENDING',
]).annotate({ description: 'The delivery state of the notification event to the channel.' })

export type NotificationEventDeliveryStatusState = Schema.Schema.Type<
  typeof NotificationEventDeliveryStatusStateSchema
>

export const NotificationEventDeliveryAttemptSchema = Schema.Struct({
  state: NotificationEventDeliveryStatusStateSchema.annotate({
    description: 'State of teh delivery attempt.',
    jsonSchemaExamples: ['SUCCESS'],
    readOnly: true,
  }),
  response: EventDeliveryAttemptResponseSchema.annotate({
    description: 'Response returned by the notification event recipient.',
    readOnly: true,
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of the delivery attempt.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
}).annotate({ description: 'The delivery attempt of the notification event.' })

export type NotificationEventDeliveryAttempt = Schema.Schema.Type<
  typeof NotificationEventDeliveryAttemptSchema
>

export const NotificationEventDeliveryStatusSchema = Schema.Struct({
  state: NotificationEventDeliveryStatusStateSchema.annotate({
    description: 'Delivery state of the notification event to the channel.',
    jsonSchemaExamples: ['SUCCESS'],
    readOnly: true,
  }),
  reason: Schema.String.annotate({
    description: 'The reason of the last deliverry state update.',
    jsonSchemaExamples: ['Failed to dispatch event due to provider error.'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the status was last updated in RFC 3339 format.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  channel: NotificationChannelMetaSchema.annotate({
    description: 'Notification channel the delivery status associated with.',
    readOnly: true,
  }),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  nextAttempt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp of the next delivery attempt. If null it means there will be no more delivery attempts.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  attempts: Schema.Array(NotificationEventDeliveryAttemptSchema).annotate({
    description: 'List of delivery attempts.',
    readOnly: true,
  }),
}).annotate({ description: 'The delivery status of the notification event.' })

export type NotificationEventDeliveryStatus = Schema.Schema.Type<
  typeof NotificationEventDeliveryStatusSchema
>

export const SubjectSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the subject.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  key: Schema.String.annotate({
    description:
      'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
    jsonSchemaExamples: ['customer-db-id-123'],
  }),
  displayName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A human-readable display name for the subject.',
      jsonSchemaExamples: ['Customer Name'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'Metadata for the subject.',
      jsonSchemaExamples: [{ hubspotId: '123456' }],
    }),
  ),
  currentPeriodStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start of the current period for the subject.',
      jsonSchemaExamples: ['2023-01-01T00:00:00Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  currentPeriodEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end of the current period for the subject.',
      jsonSchemaExamples: ['2023-02-01T00:00:00Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  stripeCustomerId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The Stripe customer ID for the subject.',
      jsonSchemaExamples: ['cus_JMOlctsKV8'],
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'A subject is a unique identifier for a usage attribution by its key.\nSubjects only exist in the concept of metering.\nSubjects are optional to create and work as an enrichment for the subject key like displayName, metadata, etc.\nSubjects are useful when you are reporting usage events with your own database ID but want to enrich the subject with a human-readable name or metadata.\nFor most use cases, a subject is equivalent to a customer.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
  jsonSchemaExamples: [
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
  jsonSchemaDeprecated: true,
})

export type Subject = Schema.Schema.Type<typeof SubjectSchema>

export const NotificationEventEntitlementValuePayloadBaseSchema = Schema.Struct({
  entitlement: EntitlementMeteredSchema.annotate({ readOnly: true }),
  feature: FeatureSchema.annotate({ readOnly: true }),
  subject: SubjectSchema.annotate({ readOnly: true }),
  value: EntitlementValueSchema.annotate({ readOnly: true }),
  customer: Schema.optionalKey(CustomerSchema.annotate({ readOnly: true })),
}).annotate({ description: 'Base data for any payload with entitlement entitlement value.' })

export type NotificationEventEntitlementValuePayloadBase = Schema.Schema.Type<
  typeof NotificationEventEntitlementValuePayloadBaseSchema
>

export const NotificationEventResetPayloadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the notification event the payload belongs to.',
    jsonSchemaExamples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
    readOnly: true,
  }),
  type: Schema.Literal('entitlements.reset').annotate({
    description: 'Type of the notification event.',
    readOnly: true,
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the notification event was created in RFC 3339 format.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  data: NotificationEventEntitlementValuePayloadBaseSchema.annotate({
    description: 'The data of the payload.',
    readOnly: true,
  }),
}).annotate({ description: 'Payload for notification event with `entitlements.reset` type.' })

export type NotificationEventResetPayload = Schema.Schema.Type<
  typeof NotificationEventResetPayloadSchema
>

export const NotificationEventBalanceThresholdPayloadDataSchema = Schema.Struct({
  entitlement: EntitlementMeteredSchema.annotate({ readOnly: true }),
  feature: FeatureSchema.annotate({ readOnly: true }),
  subject: SubjectSchema.annotate({ readOnly: true }),
  value: EntitlementValueSchema.annotate({ readOnly: true }),
  customer: Schema.optionalKey(CustomerSchema.annotate({ readOnly: true })),
  threshold: NotificationRuleBalanceThresholdValueSchema.annotate({ readOnly: true }),
}).annotate({
  description:
    'Data of the payload for notification event with `entitlements.balance.threshold` type.',
})

export type NotificationEventBalanceThresholdPayloadData = Schema.Schema.Type<
  typeof NotificationEventBalanceThresholdPayloadDataSchema
>

export const NotificationEventBalanceThresholdPayloadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the notification event the payload belongs to.',
    jsonSchemaExamples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
    readOnly: true,
  }),
  type: Schema.Literal('entitlements.balance.threshold').annotate({
    description: 'Type of the notification event.',
    readOnly: true,
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the notification event was created in RFC 3339 format.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  data: NotificationEventBalanceThresholdPayloadDataSchema.annotate({
    description: 'The data of the payload.',
    readOnly: true,
  }),
}).annotate({
  description: 'Payload for notification event with `entitlements.balance.threshold` type.',
})

export type NotificationEventBalanceThresholdPayload = Schema.Schema.Type<
  typeof NotificationEventBalanceThresholdPayloadSchema
>

export const NotificationEventInvoiceCreatedPayloadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the notification event the payload belongs to.',
    jsonSchemaExamples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
    readOnly: true,
  }),
  type: Schema.Literal('invoice.created').annotate({
    description: 'Type of the notification event.',
    readOnly: true,
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the notification event was created in RFC 3339 format.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  data: InvoiceSchema.annotate({ description: 'The data of the payload.', readOnly: true }),
}).annotate({ description: 'Payload for notification event with `invoice.created` type.' })

export type NotificationEventInvoiceCreatedPayload = Schema.Schema.Type<
  typeof NotificationEventInvoiceCreatedPayloadSchema
>

export const NotificationEventInvoiceUpdatedPayloadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the notification event the payload belongs to.',
    jsonSchemaExamples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
    readOnly: true,
  }),
  type: Schema.Literal('invoice.updated').annotate({
    description: 'Type of the notification event.',
    readOnly: true,
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the notification event was created in RFC 3339 format.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  data: InvoiceSchema.annotate({ description: 'The data of the payload.', readOnly: true }),
}).annotate({ description: 'Payload for notification event with `invoice.updated` type.' })

export type NotificationEventInvoiceUpdatedPayload = Schema.Schema.Type<
  typeof NotificationEventInvoiceUpdatedPayloadSchema
>

export const NotificationEventPayloadSchema = Schema.Union([
  (() => {
    const M0 = NotificationEventResetPayloadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('entitlements.reset') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationEventBalanceThresholdPayloadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('entitlements.balance.threshold') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationEventInvoiceCreatedPayloadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('invoice.created') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationEventInvoiceUpdatedPayloadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('invoice.updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'The delivery status of the notification event.' })

export type NotificationEventPayload = Schema.Schema.Type<typeof NotificationEventPayloadSchema>

export const NotificationEventSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier of the notification event.',
    jsonSchemaExamples: ['01J2KNP1YTXQRXHTDJ4KPR7PZ0'],
    readOnly: true,
  }),
  type: NotificationEventTypeSchema.annotate({
    description: 'Type of the notification event.',
    readOnly: true,
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the notification event was created in RFC 3339 format.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  rule: NotificationRuleSchema.annotate({
    description: 'The nnotification rule which generated this event.',
    readOnly: true,
  }),
  deliveryStatus: Schema.Array(NotificationEventDeliveryStatusSchema).annotate({
    description: 'The delivery status of the notification event.',
    readOnly: true,
  }),
  payload: NotificationEventPayloadSchema.annotate({
    description: 'Timestamp when the notification event was created in RFC 3339 format.',
    readOnly: true,
  }),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Type of the notification event.' })

export type NotificationEvent = Schema.Schema.Type<typeof NotificationEventSchema>

export const NotificationEventOrderBySchema = Schema.Literals(['id', 'createdAt']).annotate({
  description: 'Order by options for notification channels.',
})

export type NotificationEventOrderBy = Schema.Schema.Type<typeof NotificationEventOrderBySchema>

export const NotificationEventPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(NotificationEventSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type NotificationEventPaginatedResponse = Schema.Schema.Type<
  typeof NotificationEventPaginatedResponseSchema
>

export const NotificationEventResendRequestSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ).annotate({ description: 'Notification channels to which the event should be re-sent.' }),
  ),
}).annotate({ description: 'A notification event that will be re-sent.' })

export type NotificationEventResendRequest = Schema.Schema.Type<
  typeof NotificationEventResendRequestSchema
>

export const NotificationRuleBalanceThresholdCreateRequestSchema = Schema.Struct({
  type: Schema.Literal('entitlements.balance.threshold').annotate({
    description: 'Notification rule type.',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The user friendly name of the notification rule.',
    jsonSchemaExamples: ['Balance threshold reached'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the rule is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  thresholds: Schema.Array(NotificationRuleBalanceThresholdValueSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
    .annotate({ description: 'List of thresholds the rule suppose to be triggered.' }),
  channels: Schema.Array(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of notification channels the rule is applied to.' }),
  features: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
      }),
  ),
}).annotate({
  description:
    'Request with input parameters for creating new notification rule with entitlements.balance.threshold type.',
})

export type NotificationRuleBalanceThresholdCreateRequest = Schema.Schema.Type<
  typeof NotificationRuleBalanceThresholdCreateRequestSchema
>

export const NotificationRuleEntitlementResetCreateRequestSchema = Schema.Struct({
  type: Schema.Literal('entitlements.reset').annotate({ description: 'Notification rule type.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The user friendly name of the notification rule.',
    jsonSchemaExamples: ['Balance threshold reached'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the rule is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  channels: Schema.Array(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of notification channels the rule is applied to.' }),
  features: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
      }),
  ),
}).annotate({
  description:
    'Request with input parameters for creating new notification rule with entitlements.reset type.',
})

export type NotificationRuleEntitlementResetCreateRequest = Schema.Schema.Type<
  typeof NotificationRuleEntitlementResetCreateRequestSchema
>

export const NotificationRuleInvoiceCreatedCreateRequestSchema = Schema.Struct({
  type: Schema.Literal('invoice.created').annotate({ description: 'Notification rule type.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The user friendly name of the notification rule.',
    jsonSchemaExamples: ['Balance threshold reached'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the rule is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  channels: Schema.Array(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of notification channels the rule is applied to.' }),
}).annotate({
  description:
    'Request with input parameters for creating new notification rule with invoice.created type.',
})

export type NotificationRuleInvoiceCreatedCreateRequest = Schema.Schema.Type<
  typeof NotificationRuleInvoiceCreatedCreateRequestSchema
>

export const NotificationRuleInvoiceUpdatedCreateRequestSchema = Schema.Struct({
  type: Schema.Literal('invoice.updated').annotate({ description: 'Notification rule type.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The user friendly name of the notification rule.',
    jsonSchemaExamples: ['Balance threshold reached'],
  }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the rule is disabled or not.',
    jsonSchemaExamples: [true],
  }),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  channels: Schema.Array(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of notification channels the rule is applied to.' }),
}).annotate({
  description:
    'Request with input parameters for creating new notification rule with invoice.updated  type.',
})

export type NotificationRuleInvoiceUpdatedCreateRequest = Schema.Schema.Type<
  typeof NotificationRuleInvoiceUpdatedCreateRequestSchema
>

export const NotificationRuleCreateRequestSchema = Schema.Union([
  (() => {
    const M0 = NotificationRuleBalanceThresholdCreateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('entitlements.balance.threshold') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationRuleEntitlementResetCreateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('entitlements.reset') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationRuleInvoiceCreatedCreateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('invoice.created') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = NotificationRuleInvoiceUpdatedCreateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('invoice.updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description: 'Union type for requests creating new notification rule with certain type.',
})

export type NotificationRuleCreateRequest = Schema.Schema.Type<
  typeof NotificationRuleCreateRequestSchema
>

export const NotificationRuleMetaSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'Identifies the notification rule.',
    jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    readOnly: true,
  }),
  type: NotificationEventTypeSchema.annotate({
    description: 'Notification rule type.',
    readOnly: true,
  }),
}).annotate({ description: 'Metadata only fields of a notification channel.' })

export type NotificationRuleMeta = Schema.Schema.Type<typeof NotificationRuleMetaSchema>

export const NotificationRuleOrderBySchema = Schema.Literals([
  'id',
  'type',
  'createdAt',
  'updatedAt',
]).annotate({ description: 'Order by options for notification channels.' })

export type NotificationRuleOrderBy = Schema.Schema.Type<typeof NotificationRuleOrderBySchema>

export const NotificationRulePaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(NotificationRuleSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type NotificationRulePaginatedResponse = Schema.Schema.Type<
  typeof NotificationRulePaginatedResponseSchema
>

export const OAuth2AuthorizationCodeGrantErrorTypeSchema = Schema.Literals([
  'invalid_request',
  'unauthorized_client',
  'access_denied',
  'unsupported_response_type',
  'invalid_scope',
  'server_error',
  'temporarily_unavailable',
]).annotate({ description: 'OAuth2 authorization code grant error types.' })

export type OAuth2AuthorizationCodeGrantErrorType = Schema.Schema.Type<
  typeof OAuth2AuthorizationCodeGrantErrorTypeSchema
>

export const PackagePriceSchema = Schema.Struct({
  type: Schema.Literal('package').annotate({ description: 'The type of the price.' }),
  amount: NumericSchema.annotate({ description: 'The price of one package.' }),
  quantityPerPackage: NumericSchema.annotate({ description: 'The quantity per package.' }),
}).annotate({
  description:
    'Package price.\n\nThe item is sold in packages. Each package contains quantityPerPackage items, the price of the\npackage is set in amount.\n\nThe total price of the usage will be enough packages that can accomodate all the usage.\n\nExamples (given a package size of 20, and an amount of $10):\n- if the quantity is 98, the price will be 5*$10=$50.\n- if the quantity is zero, the price will be 0*$10=$0, as even the first package is not purchased.\n- if the quantity is 20, the price will be 1*$10=$10, as the usage fits into the first package.\n- if the quantity is 20.1, the price will be 2*$10=$20, as the additional 0.1 usage (compared to the\nprevious example) requires a new package.',
})

export type PackagePrice = Schema.Schema.Type<typeof PackagePriceSchema>

export const PaymentTermTypeSchema = Schema.Literals(['due_date', 'instant']).annotate({
  description: 'PaymentTermType defines the type of terms to be applied.',
})

export type PaymentTermType = Schema.Schema.Type<typeof PaymentTermTypeSchema>

export const PlanStatusSchema = Schema.Literals([
  'draft',
  'active',
  'archived',
  'scheduled',
]).annotate({ description: 'The status of a plan.' })

export type PlanStatus = Schema.Schema.Type<typeof PlanStatusSchema>

export const PlanSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A semi-unique identifier for the resource.' }),
  alignment: Schema.optionalKey(
    AlignmentSchema.annotate({ description: 'Alignment configuration for the plan.' }),
  ),
  version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Version of the plan. Incremented when the plan is updated.',
      readOnly: true,
    }),
  currency: CurrencyCodeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'The currency code of the plan.',
  }),
  billingCadence: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).annotate({
    description:
      'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    jsonSchemaExamples: ['P1M'],
  }),
  proRatingConfig: ProRatingConfigSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({ enabled: true, mode: 'prorate_prices' })),
  ).annotate({
    description: 'Default pro-rating configuration for subscriptions using this plan.',
  }),
  effectiveFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the plan becomes effective. When not specified, the plan is a draft.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  effectiveTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the plan is no longer effective. When not specified, the plan is effective indefinitely.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  status: PlanStatusSchema.annotate({
    description:
      'The status of the plan.\nComputed based on the effective start and end dates:\n- draft = no effectiveFrom\n- active = effectiveFrom <= now < effectiveTo\n- archived / inactive = effectiveTo <= now\n- scheduled = now < effectiveFrom < effectiveTo',
    readOnly: true,
  }),
  settlementMode: BillingSettlementModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('credit_then_invoice')),
  ).annotate({
    description:
      'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  }),
  phases: Schema.Array(PlanPhaseSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
  validationErrors: Schema.NullOr(Schema.Array(ValidationErrorSchema)).annotate({
    description: 'List of validation errors.',
    readOnly: true,
  }),
}).annotate({ description: 'Plans provide a template for subscriptions.' })

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PlanAddonSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the resource.' }),
  ),
  addon: AddonSchema.annotate({ description: 'Add-on object.', readOnly: true }),
  fromPlanPhase: Schema.String.annotate({
    description: 'The key of the plan phase from the add-on becomes available for purchase.',
  }),
  maxQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
    }),
  ),
  validationErrors: Schema.NullOr(Schema.Array(ValidationErrorSchema)).annotate({
    description: 'List of validation errors.',
    readOnly: true,
  }),
}).annotate({ description: 'The PlanAddon describes the association between a plan and add-on.' })

export type PlanAddon = Schema.Schema.Type<typeof PlanAddonSchema>

export const PlanAddonCreateSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the resource.' }),
  ),
  fromPlanPhase: Schema.String.annotate({
    description: 'The key of the plan phase from the add-on becomes available for purchase.',
  }),
  maxQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
    }),
  ),
  addonId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The add-on unique identifier in ULID format.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
}).annotate({ description: 'A plan add-on assignment create request.' })

export type PlanAddonCreate = Schema.Schema.Type<typeof PlanAddonCreateSchema>

export const PlanAddonOrderBySchema = Schema.Literals([
  'id',
  'key',
  'version',
  'created_at',
  'updated_at',
]).annotate({ description: 'Order by options for plan add-on assignments.' })

export type PlanAddonOrderBy = Schema.Schema.Type<typeof PlanAddonOrderBySchema>

export const PlanAddonPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(PlanAddonSchema).annotate({ description: 'The items in the current page.' }),
}).annotate({ description: 'Paginated response' })

export type PlanAddonPaginatedResponse = Schema.Schema.Type<typeof PlanAddonPaginatedResponseSchema>

export const PlanAddonReplaceUpdateSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({ description: 'Additional metadata for the resource.' }),
  ),
  fromPlanPhase: Schema.String.annotate({
    description: 'The key of the plan phase from the add-on becomes available for purchase.',
  }),
  maxQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
    }),
  ),
}).annotate({ description: 'Resource update operation model.' })

export type PlanAddonReplaceUpdate = Schema.Schema.Type<typeof PlanAddonReplaceUpdateSchema>

export const PlanCreateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A semi-unique identifier for the resource.' }),
  alignment: Schema.optionalKey(
    AlignmentSchema.annotate({ description: 'Alignment configuration for the plan.' }),
  ),
  currency: CurrencyCodeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'The currency code of the plan.',
  }),
  billingCadence: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).annotate({
    description:
      'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    jsonSchemaExamples: ['P1M'],
  }),
  proRatingConfig: ProRatingConfigSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({ enabled: true, mode: 'prorate_prices' })),
  ).annotate({
    description: 'Default pro-rating configuration for subscriptions using this plan.',
  }),
  settlementMode: BillingSettlementModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('credit_then_invoice')),
  ).annotate({
    description:
      'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  }),
  phases: Schema.Array(PlanPhaseSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
}).annotate({ description: 'Resource create operation model.' })

export type PlanCreate = Schema.Schema.Type<typeof PlanCreateSchema>

export const PlanOrderBySchema = Schema.Literals([
  'id',
  'key',
  'version',
  'created_at',
  'updated_at',
]).annotate({ description: 'Order by options for plans.' })

export type PlanOrderBy = Schema.Schema.Type<typeof PlanOrderBySchema>

export const PlanPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(PlanSchema).annotate({ description: 'The items in the current page.' }),
}).annotate({ description: 'Paginated response' })

export type PlanPaginatedResponse = Schema.Schema.Type<typeof PlanPaginatedResponseSchema>

export const PlanReferenceInputSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'The plan key.' }),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The plan version.' }),
  ),
}).annotate({ description: 'References an exact plan defaulting to the current active version.' })

export type PlanReferenceInput = Schema.Schema.Type<typeof PlanReferenceInputSchema>

export const PlanReplaceUpdateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  alignment: Schema.optionalKey(
    AlignmentSchema.annotate({ description: 'Alignment configuration for the plan.' }),
  ),
  billingCadence: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).annotate({
    description:
      'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    jsonSchemaExamples: ['P1M'],
  }),
  proRatingConfig: ProRatingConfigSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({ enabled: true, mode: 'prorate_prices' })),
  ).annotate({
    description: 'Default pro-rating configuration for subscriptions using this plan.',
  }),
  settlementMode: BillingSettlementModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('credit_then_invoice')),
  ).annotate({
    description:
      'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
  }),
  phases: Schema.Array(PlanPhaseSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
}).annotate({ description: 'Resource update operation model.' })

export type PlanReplaceUpdate = Schema.Schema.Type<typeof PlanReplaceUpdateSchema>

export const PlanSubscriptionChangeSchema = Schema.Struct({
  timing: SubscriptionTimingSchema.annotate({
    description:
      'Timing configuration for the change, when the change should take effect.\nFor changing a subscription, the accepted values depend on the subscription configuration.',
  }),
  alignment: Schema.optionalKey(
    AlignmentSchema.annotate({
      description: 'What alignment settings the subscription should have.',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'Arbitrary metadata associated with the subscription.',
    }),
  ),
  plan: PlanReferenceInputSchema.annotate({ description: 'The plan reference to change to.' }),
  startingPhase: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Subscription. If not provided the plan name is used.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the Subscription.' }),
  ),
  billingAnchor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  settlementMode: Schema.optionalKey(
    BillingSettlementModeSchema.annotate({
      description: 'The settlement mode of the subscription.',
    }),
  ),
  costBasisMode: SubscriptionCostBasisModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('dynamic')),
  ).annotate({
    description: 'Controls how custom-currency cost bases are selected for the new subscription.',
  }),
}).annotate({ description: 'Change subscription based on plan.' })

export type PlanSubscriptionChange = Schema.Schema.Type<typeof PlanSubscriptionChangeSchema>

export const PlanSubscriptionCreateSchema = Schema.Struct({
  alignment: Schema.optionalKey(
    AlignmentSchema.annotate({
      description: 'What alignment settings the subscription should have.',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'Arbitrary metadata associated with the subscription.',
    }),
  ),
  plan: PlanReferenceInputSchema.annotate({ description: 'The plan reference to change to.' }),
  startingPhase: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Subscription. If not provided the plan name is used.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the Subscription.' }),
  ),
  settlementMode: Schema.optionalKey(
    BillingSettlementModeSchema.annotate({
      description: 'The settlement mode of the subscription.',
    }),
  ),
  costBasisMode: SubscriptionCostBasisModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('dynamic')),
  ).annotate({
    description: 'Controls how custom-currency cost bases are selected for the new subscription.',
  }),
  timing: SubscriptionTimingSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('immediate')),
  ).annotate({
    description:
      'Timing configuration for the change, when the change should take effect.\nThe default is immediate.',
  }),
  customerId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description:
        'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  customerKey: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'The key of the customer. Provide either the key or ID.' }),
  ),
  billingAnchor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  billingStartsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
}).annotate({ description: 'Create subscription based on plan.' })

export type PlanSubscriptionCreate = Schema.Schema.Type<typeof PlanSubscriptionCreateSchema>

export const PortalTokenSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      readOnly: true,
    }),
  ),
  subject: Schema.String.annotate({ jsonSchemaExamples: ['customer-1'] }),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  expired: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token is only returned at creation.',
      jsonSchemaExamples: [
        'om_portal_IAnD3PpWW2A2Wr8m9jfzeHlGX8xmCXwG.y5q4S-AWqFu6qjfaFz0zQq4Ez28RsnyVwJffX5qxMvo',
      ],
      readOnly: true,
    }),
  ),
  allowedMeterSlugs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional, if defined only the specified meters will be allowed.',
      jsonSchemaExamples: [['tokens_total']],
    }),
  ),
}).annotate({
  description:
    "A consumer portal token.\n\nValidator doesn't obey required for readOnly properties\nSee: https://github.com/stoplightio/spectral/issues/1274",
})

export type PortalToken = Schema.Schema.Type<typeof PortalTokenSchema>

export const PreconditionFailedProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description:
    'One or more conditions given in the request header fields evaluated to false when tested on the server.',
})

export type PreconditionFailedProblemResponse = Schema.Schema.Type<
  typeof PreconditionFailedProblemResponseSchema
>

export const TieredPriceSchema = Schema.Struct({
  type: Schema.Literal('tiered').annotate({
    description: 'The type of the price.\n\nOne of: flat, unit, or tiered.',
  }),
  mode: TieredPriceModeSchema.annotate({
    description:
      'Defines if the tiering mode is volume-based or graduated:\n- In `volume`-based tiering, the maximum quantity within a period determines the per unit price.\n- In `graduated` tiering, pricing can change as the quantity grows.',
  }),
  tiers: Schema.Array(PriceTierSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The tiers of the tiered price.\nAt least one price component is required in each tier.',
    }),
}).annotate({ description: 'Tiered price.' })

export type TieredPrice = Schema.Schema.Type<typeof TieredPriceSchema>

export const PriceSchema = Schema.Union([
  (() => {
    const M0 = FlatPriceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('flat') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = UnitPriceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('unit') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = TieredPriceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('tiered') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = DynamicPriceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('dynamic') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = PackagePriceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('package') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'Price.\nOne of: flat, unit, or tiered.' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const PriceTypeSchema = Schema.Literals([
  'flat',
  'unit',
  'tiered',
  'dynamic',
  'package',
]).annotate({ description: 'The type of the price.' })

export type PriceType = Schema.Schema.Type<typeof PriceTypeSchema>

export const ProgressSchema = Schema.Struct({
  success: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Success is the number of items that succeeded' }),
  failed: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Failed is the number of items that failed' }),
  total: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'The total number of items to process' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time the progress was last updated',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
}).annotate({ description: 'Progress describes a progress of a task.' })

export type Progress = Schema.Schema.Type<typeof ProgressSchema>

export const RateCardTypeSchema = Schema.Literals(['flat_fee', 'usage_based']).annotate({
  description: 'The type of the rate card.',
})

export type RateCardType = Schema.Schema.Type<typeof RateCardTypeSchema>

export const ResetEntitlementUsageInputSchema = Schema.Struct({
  effectiveAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  retainAnchor: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
    }),
  ),
  preserveOverage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
    }),
  ),
}).annotate({ description: 'Reset parameters' })

export type ResetEntitlementUsageInput = Schema.Schema.Type<typeof ResetEntitlementUsageInputSchema>

export const ServiceUnavailableProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description:
    'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
})

export type ServiceUnavailableProblemResponse = Schema.Schema.Type<
  typeof ServiceUnavailableProblemResponseSchema
>

export const SortOrderSchema = Schema.Literals(['ASC', 'DESC']).annotate({
  description: 'The order direction.',
})

export type SortOrder = Schema.Schema.Type<typeof SortOrderSchema>

export const SpendCommitmentsSchema = Schema.Struct({
  minimumAmount: Schema.optionalKey(
    NumericSchema.annotate({
      description: 'The customer is committed to spend at least the amount.',
    }),
  ),
  maximumAmount: Schema.optionalKey(
    NumericSchema.annotate({ description: 'The customer is limited to spend at most the amount.' }),
  ),
}).annotate({
  description:
    'Spending commitments.\nThe customer is committed to spend at least the minimum amount and at most the maximum amount.',
})

export type SpendCommitments = Schema.Schema.Type<typeof SpendCommitmentsSchema>

export const StripeAPIKeyInputSchema = Schema.Struct({ secretAPIKey: Schema.String }).annotate({
  description: 'The Stripe API key input.\nUsed to authenticate with the Stripe API.',
})

export type StripeAPIKeyInput = Schema.Schema.Type<typeof StripeAPIKeyInputSchema>

export const StripeCustomerAppDataBaseSchema = Schema.Struct({
  stripeCustomerId: Schema.String.annotate({ description: 'The Stripe customer ID.' }),
  stripeDefaultPaymentMethodId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Stripe default payment method ID.' }),
  ),
}).annotate({ description: 'Stripe Customer App Data Base.' })

export type StripeCustomerAppDataBase = Schema.Schema.Type<typeof StripeCustomerAppDataBaseSchema>

export const StripeCustomerPortalSessionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The ID of the customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-id',
  }),
  stripeCustomerId: Schema.String.annotate({ description: 'The ID of the stripe customer.' }),
  configurationId: Schema.String.annotate({
    description:
      'Configuration used to customize the customer portal.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-configuration',
  }),
  livemode: Schema.Boolean.annotate({
    description:
      'Livemode.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-livemode',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Created at.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-created',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  returnUrl: Schema.String.annotate({
    description:
      'Return URL.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-return_url',
  }),
  locale: Schema.String.annotate({
    description:
      'Status.\n  /**\nThe IETF language tag of the locale customer portal is displayed in.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-locale',
  }),
  url: Schema.String.annotate({
    description:
      '/**\nThe ID of the customer.The URL to redirect the customer to after they have completed\ntheir requested actions.',
  }),
}).annotate({
  description:
    'Stripe customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object',
})

export type StripeCustomerPortalSession = Schema.Schema.Type<
  typeof StripeCustomerPortalSessionSchema
>

export const StripeWebhookEventSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The event ID.' }),
  type: Schema.String.annotate({ description: 'The event type.' }),
  livemode: Schema.Boolean.annotate({ description: 'Live mode.' }),
  created: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The event created timestamp.',
  }),
  data: Schema.Struct({ object: Schema.Unknown }).annotate({ description: 'The event data.' }),
}).annotate({ description: 'Stripe webhook event.' })

export type StripeWebhookEvent = Schema.Schema.Type<typeof StripeWebhookEventSchema>

export const StripeWebhookResponseSchema = Schema.Struct({
  namespaceId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  appId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  customerId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ),
  message: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Stripe webhook response.' })

export type StripeWebhookResponse = Schema.Schema.Type<typeof StripeWebhookResponseSchema>

export const SubjectUpsertSchema = Schema.Struct({
  key: Schema.String.annotate({
    description:
      'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
    jsonSchemaExamples: ['customer-db-id-123'],
  }),
  displayName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A human-readable display name for the subject.',
      jsonSchemaExamples: ['Customer Name'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'Metadata for the subject.',
      jsonSchemaExamples: [{ hubspotId: '123456' }],
    }),
  ),
  currentPeriodStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start of the current period for the subject.',
      jsonSchemaExamples: ['2023-01-01T00:00:00Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  currentPeriodEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end of the current period for the subject.',
      jsonSchemaExamples: ['2023-02-01T00:00:00Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  stripeCustomerId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The Stripe customer ID for the subject.',
      jsonSchemaExamples: ['cus_JMOlctsKV8'],
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'A subject is a unique identifier for a user or entity.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
  jsonSchemaExamples: [
    {
      key: 'customer-id',
      displayName: 'Customer Name',
      metadata: { hubspotId: '123456' },
      stripeCustomerId: 'cus_JMOlctsKV8',
    },
  ],
  jsonSchemaDeprecated: true,
})

export type SubjectUpsert = Schema.Schema.Type<typeof SubjectUpsertSchema>

export const SubscriptionAddonTimelineSegmentSchema = Schema.Struct({
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The quantity of the add-on for the given period.',
    jsonSchemaExamples: [1],
    readOnly: true,
  }),
}).annotate({ description: 'A subscription add-on event.' })

export type SubscriptionAddonTimelineSegment = Schema.Schema.Type<
  typeof SubscriptionAddonTimelineSegmentSchema
>

export const SubscriptionAddonRateCardSchema = Schema.Struct({
  rateCard: RateCardSchema.annotate({ description: 'The rate card.' }),
  affectedSubscriptionItemIds: Schema.Array(
    Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  ).annotate({
    description: 'The IDs of the subscription items that this rate card belongs to.',
    readOnly: true,
  }),
}).annotate({ description: 'A rate card for a subscription add-on.' })

export type SubscriptionAddonRateCard = Schema.Schema.Type<typeof SubscriptionAddonRateCardSchema>

export const SubscriptionAddonSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  addon: Schema.Struct({
    id: Schema.String.check(
      Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    ).annotate({
      description: 'The ID of the add-on.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
    key: Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'A semi-unique identifier for the resource.', readOnly: true }),
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description: 'The version of the Add-on which templates this instance.',
        readOnly: true,
      }),
    instanceType: AddonInstanceTypeSchema.annotate({
      description: 'The instance type of the add-on.',
      readOnly: true,
    }),
  }).annotate({ description: 'Partially populated add-on properties.' }),
  quantityAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'For which point in time the quantity was resolved to.',
    jsonSchemaExamples: ['2025-01-05T00:00:00Z'],
    readOnly: true,
  }),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
    jsonSchemaExamples: [1],
  }),
  timeline: Schema.Array(SubscriptionAddonTimelineSegmentSchema).annotate({
    description: 'The timeline of the add-on. The returned periods are sorted and continuous.',
    jsonSchemaExamples: [
      [
        { quantity: 1, activeFrom: '2025-01-01T00:00:00Z', activeTo: '2025-01-02T00:00:00Z' },
        { quantity: 0, activeFrom: '2025-01-02T00:00:00Z', activeTo: '2025-01-03T00:00:00Z' },
        { quantity: 1, activeFrom: '2025-01-03T00:00:00Z' },
      ],
    ],
    readOnly: true,
  }),
  subscriptionId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The ID of the subscription.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  rateCards: Schema.Array(SubscriptionAddonRateCardSchema).annotate({
    description: 'The rate cards of the add-on.',
    readOnly: true,
  }),
}).annotate({
  description:
    'A subscription add-on, represents concrete instances of an add-on for a given subscription.',
})

export type SubscriptionAddon = Schema.Schema.Type<typeof SubscriptionAddonSchema>

export const SubscriptionAddonCreateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
    jsonSchemaExamples: [1],
  }),
  timing: SubscriptionTimingSchema.annotate({
    description:
      'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
  }),
  addon: Schema.Struct({
    id: Schema.String.check(
      Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    ).annotate({
      description: 'The ID of the add-on.',
      jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    }),
  }).annotate({ description: 'The add-on to create.' }),
}).annotate({ description: 'A subscription add-on create body.' })

export type SubscriptionAddonCreate = Schema.Schema.Type<typeof SubscriptionAddonCreateSchema>

export const SubscriptionAddonUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
      jsonSchemaExamples: [1],
    }),
  ),
  timing: Schema.optionalKey(
    SubscriptionTimingSchema.annotate({
      description:
        'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
    }),
  ),
}).annotate({ description: 'Resource create or update operation model.' })

export type SubscriptionAddonUpdate = Schema.Schema.Type<typeof SubscriptionAddonUpdateSchema>

export const SubscriptionAlignmentSchema = Schema.Struct({
  billablesMustAlign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
      jsonSchemaDeprecated: true,
    }),
  ),
  currentAlignedBillingPeriod: Schema.optionalKey(
    PeriodSchema.annotate({
      description:
        'The current billing period. Only has value if the subscription is aligned and active.',
    }),
  ),
}).annotate({ description: 'Alignment details enriched with the current billing period.' })

export type SubscriptionAlignment = Schema.Schema.Type<typeof SubscriptionAlignmentSchema>

export const SubscriptionErrorExtensionsSchema = Schema.Struct({
  validationErrors: Schema.Array(ErrorExtensionSchema),
}).annotate({ description: 'Error extensions for the Subscription Errors.' })

export type SubscriptionErrorExtensions = Schema.Schema.Type<
  typeof SubscriptionErrorExtensionsSchema
>

export const SubscriptionBadRequestErrorResponseSchema = Schema.Struct({
  type: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
    .pipe(Schema.withDecodingDefault(Effect.succeed('about:blank')))
    .annotate({
      description: 'Type contains a URI that identifies the problem type.',
      jsonSchemaExamples: ['about:blank'],
    }),
  title: Schema.String.annotate({
    description: 'A a short, human-readable summary of the problem type.',
    jsonSchemaExamples: ['Bad Request'],
  }),
  status: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(400),
      Schema.isLessThanOrEqualTo(599),
    ).annotate({
      description:
        'The HTTP status code generated by the origin server for this occurrence of the problem.',
      jsonSchemaExamples: [400],
    }),
  ),
  detail: Schema.String.annotate({
    description: 'A human-readable explanation specific to this occurrence of the problem.',
    jsonSchemaExamples: ['The request body must be a JSON object.'],
  }),
  instance: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'A URI reference that identifies the specific occurrence of the problem.',
    jsonSchemaExamples: ['urn:request:local/JMOlctsKV8-000001'],
  }),
  extensions: Schema.optionalKey(
    SubscriptionErrorExtensionsSchema.annotate({
      description: 'Additional properties specific to the problem type may be present.',
    }),
  ),
}).annotate({
  description:
    'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
})

export type SubscriptionBadRequestErrorResponse = Schema.Schema.Type<
  typeof SubscriptionBadRequestErrorResponseSchema
>

export const SubscriptionChangeSchema = Schema.Union([
  PlanSubscriptionChangeSchema,
  CustomSubscriptionChangeSchema,
]).annotate({ description: 'Change a subscription.' })

export type SubscriptionChange = Schema.Schema.Type<typeof SubscriptionChangeSchema>

export const SubscriptionItemIncludedSchema = Schema.Struct({
  feature: FeatureSchema.annotate({ description: 'The feature the customer is entitled to use.' }),
  entitlement: Schema.optionalKey(
    EntitlementSchema.annotate({ description: 'The entitlement of the Subscription Item.' }),
  ),
}).annotate({ description: 'Included contents like Entitlement, or the Feature.' })

export type SubscriptionItemIncluded = Schema.Schema.Type<typeof SubscriptionItemIncludedSchema>

export const SubscriptionItemSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The identifier of the RateCard.\nSubscriptionItem/RateCard can be identified, it has a reference:\n\n1. If a Feature is associated with the SubscriptionItem, it is identified by the Feature\n1.1 It can be an ID reference, for an exact version of the Feature (Features can change across versions)\n1.2 It can be a Key reference, which always refers to the latest (active or inactive) version of a Feature\n\n2. If a Feature is not associated with the SubscriptionItem, it is referenced by the Price\n\nWe say "referenced by the Price" regardless of how a price itself is referenced, it colloquially makes sense to say "paying the same price for the same thing". In practice this should be derived from what\'s printed on the invoice line-item.',
  }),
  currency: Schema.optionalKey(
    CurrencyCodeOrCustomSchema.annotate({
      description: "The materialized currency of the item's rate card. Present for priced items.",
      readOnly: true,
    }),
  ),
  featureKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "The feature's key (if present)." }),
  ),
  billingCadence: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ),
  ).annotate({
    description:
      'The billing cadence of the rate card.\nWhen null, the rate card is a one-time purchase.',
  }),
  price: Schema.NullOr(RateCardUsageBasedPriceSchema).annotate({
    description: 'The price of the rate card.\nWhen null, the feature or service is free.',
    jsonSchemaExamples: [{ type: 'flat', amount: '100', paymentTerm: 'in_arrears' }],
  }),
  discounts: Schema.optionalKey(
    DiscountsSchema.annotate({ description: 'The discounts applied to the rate card.' }),
  ),
  included: Schema.optionalKey(
    SubscriptionItemIncludedSchema.annotate({
      description: 'Describes what access is gained via the SubscriptionItem',
    }),
  ),
  taxConfig: Schema.optionalKey(
    TaxConfigSchema.annotate({
      description:
        'The tax config of the Subscription Item.\nWhen undefined, the tax config of the feature or the default tax config of the plan is used.',
    }),
  ),
}).annotate({
  description: 'The actual contents of the Subscription, what the user gets, what they pay, etc...',
})

export type SubscriptionItem = Schema.Schema.Type<typeof SubscriptionItemSchema>

export const SubscriptionPhaseExpandedSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A locally unique identifier for the resource.' }),
  discounts: Schema.optionalKey(
    DiscountsSchema.annotate({ description: 'The discounts on the plan.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time from which the phase is active.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The until which the Phase is active.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  items: Schema.Array(SubscriptionItemSchema).annotate({
    description:
      'The items of the phase. The structure is flattened to better conform to the Plan API.\nThe timelines are flattened according to the following rules:\n- for the current phase, the `items` contains only the active item for each key\n- for past phases, the `items` contains only the last item for each key\n- for future phases, the `items` contains only the first version of the item for each key',
  }),
  itemTimelines: Schema.Record(Schema.String, Schema.Array(SubscriptionItemSchema)).annotate({
    description:
      'Includes all versions of the items on each key, including all edits, scheduled changes, etc...',
  }),
}).annotate({ description: 'Expanded subscription phase' })

export type SubscriptionPhaseExpanded = Schema.Schema.Type<typeof SubscriptionPhaseExpandedSchema>

export const SubscriptionExpandedSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The cadence start of the resource.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The cadence end of the resource.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
  annotations: Schema.optionalKey(
    AnnotationsSchema.annotate({
      description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
      readOnly: true,
    }),
  ),
  status: SubscriptionStatusSchema.annotate({
    description: 'The status of the subscription.',
    readOnly: true,
  }),
  customerId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The customer ID of the subscription.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  plan: Schema.optionalKey(
    PlanReferenceSchema.annotate({ description: 'The plan of the subscription.' }),
  ),
  currency: CurrencyCodeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'The fiat currency in which the subscription is invoiced.',
  }),
  costBasisMode: SubscriptionCostBasisModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('dynamic')),
  ).annotate({
    description:
      'Controls whether custom-currency cost bases are resolved dynamically or pinned\nwhen their currency pair is introduced to the subscription.',
    readOnly: true,
  }),
  costBasisPins: Schema.Array(SubscriptionCostBasisPinSchema).annotate({
    description: 'Cost bases pinned to custom-currency pairs for this subscription.',
    readOnly: true,
  }),
  billingCadence: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).annotate({
    description:
      'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    jsonSchemaExamples: ['P1M'],
    readOnly: true,
  }),
  proRatingConfig: ProRatingConfigSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({ enabled: true, mode: 'prorate_prices' })),
  ).annotate({
    description: 'The pro-rating configuration for the subscriptions.',
    readOnly: true,
  }),
  billingAnchor: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The normalizedbilling anchor of the subscription.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  billingStartsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  settlementMode: BillingSettlementModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('credit_then_invoice')),
  ).annotate({
    description:
      'The settlement mode of the subscription.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
    readOnly: true,
  }),
  alignment: Schema.optionalKey(
    SubscriptionAlignmentSchema.annotate({
      description: 'Alignment details enriched with the current billing period.',
    }),
  ),
  phases: Schema.Array(SubscriptionPhaseExpandedSchema).annotate({
    description: 'The phases of the subscription.',
  }),
}).annotate({ description: 'Expanded subscription' })

export type SubscriptionExpanded = Schema.Schema.Type<typeof SubscriptionExpandedSchema>

export const SubscriptionChangeResponseBodySchema = Schema.Struct({
  current: SubscriptionSchema.annotate({
    description: 'The current subscription before the change.',
  }),
  next: SubscriptionExpandedSchema.annotate({
    description: 'The new state of the subscription after the change.',
  }),
}).annotate({ description: 'Response body for subscription change.' })

export type SubscriptionChangeResponseBody = Schema.Schema.Type<
  typeof SubscriptionChangeResponseBodySchema
>

export const SubscriptionConflictErrorResponseSchema = Schema.Struct({
  type: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
    .pipe(Schema.withDecodingDefault(Effect.succeed('about:blank')))
    .annotate({
      description: 'Type contains a URI that identifies the problem type.',
      jsonSchemaExamples: ['about:blank'],
    }),
  title: Schema.String.annotate({
    description: 'A a short, human-readable summary of the problem type.',
    jsonSchemaExamples: ['Bad Request'],
  }),
  status: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(400),
      Schema.isLessThanOrEqualTo(599),
    ).annotate({
      description:
        'The HTTP status code generated by the origin server for this occurrence of the problem.',
      jsonSchemaExamples: [400],
    }),
  ),
  detail: Schema.String.annotate({
    description: 'A human-readable explanation specific to this occurrence of the problem.',
    jsonSchemaExamples: ['The request body must be a JSON object.'],
  }),
  instance: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'A URI reference that identifies the specific occurrence of the problem.',
    jsonSchemaExamples: ['urn:request:local/JMOlctsKV8-000001'],
  }),
  extensions: Schema.optionalKey(
    SubscriptionErrorExtensionsSchema.annotate({
      description: 'Additional properties specific to the problem type may be present.',
    }),
  ),
}).annotate({
  description:
    'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
})

export type SubscriptionConflictErrorResponse = Schema.Schema.Type<
  typeof SubscriptionConflictErrorResponseSchema
>

export const SubscriptionCreateSchema = Schema.Union([
  PlanSubscriptionCreateSchema,
  CustomSubscriptionCreateSchema,
]).annotate({ description: 'Create a subscription.' })

export type SubscriptionCreate = Schema.Schema.Type<typeof SubscriptionCreateSchema>

export const SubscriptionEditOperationSchema = Schema.Union([
  (() => {
    const M0 = EditSubscriptionAddItemSchema
    const M1 = Schema.Struct({ op: Schema.Literal('add_item') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EditSubscriptionRemoveItemSchema
    const M1 = Schema.Struct({ op: Schema.Literal('remove_item') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EditSubscriptionAddPhaseSchema
    const M1 = Schema.Struct({ op: Schema.Literal('add_phase') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EditSubscriptionRemovePhaseSchema
    const M1 = Schema.Struct({ op: Schema.Literal('remove_phase') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EditSubscriptionStretchPhaseSchema
    const M1 = Schema.Struct({ op: Schema.Literal('stretch_phase') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = EditSubscriptionUnscheduleEditSchema
    const M1 = Schema.Struct({ op: Schema.Literal('unschedule_edit') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({ description: 'The operation to be performed on the subscription.' })

export type SubscriptionEditOperation = Schema.Schema.Type<typeof SubscriptionEditOperationSchema>

export const SubscriptionEditSchema = Schema.Struct({
  customizations: Schema.Array(SubscriptionEditOperationSchema)
    .check(Schema.isMaxLength(100))
    .annotate({
      description:
        'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
    }),
  timing: Schema.optionalKey(
    SubscriptionTimingSchema.annotate({
      description:
        'Whether the billing period should be restarted.Timing configuration to allow for the changes to take effect at different times.',
    }),
  ),
}).annotate({ description: 'Subscription edit input.' })

export type SubscriptionEdit = Schema.Schema.Type<typeof SubscriptionEditSchema>

export const SubscriptionPaginatedResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of items.',
    jsonSchemaExamples: [500],
  }),
  page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The page index.',
    jsonSchemaExamples: [1],
  }),
  pageSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of items per page.',
    jsonSchemaExamples: [100],
  }),
  items: Schema.Array(SubscriptionSchema).annotate({
    description: 'The items in the current page.',
  }),
}).annotate({ description: 'Paginated response' })

export type SubscriptionPaginatedResponse = Schema.Schema.Type<
  typeof SubscriptionPaginatedResponseSchema
>

export const SubscriptionPhaseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'A unique identifier for the resource.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the resource. Between 1 and 256 characters.',
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional description of the resource. Maximum 1024 characters.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(MetadataSchema).annotate({
      description: 'Additional metadata for the resource.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was created.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the resource was last updated.',
    jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
    readOnly: true,
  }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of when the resource was permanently deleted.',
      jsonSchemaExamples: ['2024-01-01T01:01:01.001Z'],
      readOnly: true,
    }),
  ),
  key: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'A locally unique identifier for the resource.' }),
  discounts: Schema.optionalKey(
    DiscountsSchema.annotate({ description: 'The discounts on the plan.' }),
  ),
  activeFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time from which the phase is active.',
    jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
  }),
  activeTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The until which the Phase is active.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
}).annotate({ description: 'Subscription phase, analogous to plan phases.' })

export type SubscriptionPhase = Schema.Schema.Type<typeof SubscriptionPhaseSchema>

export const ULIDOrExternalKeySchema = Schema.Union([
  Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ description: 'ExternalKey is a looser version of key.' }),
]).annotate({
  description:
    'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
})

export type ULIDOrExternalKey = Schema.Schema.Type<typeof ULIDOrExternalKeySchema>

export const UnauthorizedProblemResponseSchema = UnexpectedProblemResponseSchema.annotate({
  description:
    'The request has not been applied because it lacks valid authentication credentials for the target resource.',
})

export type UnauthorizedProblemResponse = Schema.Schema.Type<
  typeof UnauthorizedProblemResponseSchema
>

export const ValidationErrorProblemResponseSchema = Schema.Struct({
  type: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
    .pipe(Schema.withDecodingDefault(Effect.succeed('about:blank')))
    .annotate({
      description: 'Type contains a URI that identifies the problem type.',
      jsonSchemaExamples: ['about:blank'],
    }),
  title: Schema.String.annotate({
    description: 'A a short, human-readable summary of the problem type.',
    jsonSchemaExamples: ['Bad Request'],
  }),
  status: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(400),
      Schema.isLessThanOrEqualTo(599),
    ).annotate({
      description:
        'The HTTP status code generated by the origin server for this occurrence of the problem.',
      jsonSchemaExamples: [400],
    }),
  ),
  detail: Schema.String.annotate({
    description: 'A human-readable explanation specific to this occurrence of the problem.',
    jsonSchemaExamples: ['The request body must be a JSON object.'],
  }),
  instance: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'A URI reference that identifies the specific occurrence of the problem.',
    jsonSchemaExamples: ['urn:request:local/JMOlctsKV8-000001'],
  }),
  extensions: Schema.optionalKey(
    Schema.Struct({
      validationErrors: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
    }).annotate({ description: 'Validation issues.', readOnly: true }),
  ),
}).annotate({ description: 'A BadRequestError with a validationErrors extension.' })

export type ValidationErrorProblemResponse = Schema.Schema.Type<
  typeof ValidationErrorProblemResponseSchema
>

export const VoidInvoiceLineDiscardActionSchema = Schema.Struct({
  type: Schema.Literal('discard').annotate({ description: 'The action to take on the line item.' }),
}).annotate({
  description:
    'VoidInvoiceLineDiscardAction describes how to handle the voidied line item in the invoice.',
})

export type VoidInvoiceLineDiscardAction = Schema.Schema.Type<
  typeof VoidInvoiceLineDiscardActionSchema
>

export const VoidInvoiceLinePendingActionCreateSchema = Schema.Struct({
  type: Schema.Literal('pending').annotate({ description: 'The action to take on the line item.' }),
  nextInvoiceAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
}).annotate({
  description:
    'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
})

export type VoidInvoiceLinePendingActionCreate = Schema.Schema.Type<
  typeof VoidInvoiceLinePendingActionCreateSchema
>

export const VoidInvoiceLineActionCreateSchema = Schema.Union([
  (() => {
    const M0 = VoidInvoiceLineDiscardActionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('discard') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = VoidInvoiceLinePendingActionCreateSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pending') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
})

export type VoidInvoiceLineActionCreate = Schema.Schema.Type<
  typeof VoidInvoiceLineActionCreateSchema
>

export const VoidInvoiceActionCreateSchema = Schema.Struct({
  percentage: PercentageSchema.annotate({
    description:
      'How much of the total line items to be voided? (e.g. 100% means all charges are voided)',
  }),
  action: VoidInvoiceLineActionCreateSchema.annotate({
    description: 'The action to take on the line items.',
  }),
}).annotate({ description: 'InvoiceVoidAction describes how to handle the voided line items.' })

export type VoidInvoiceActionCreate = Schema.Schema.Type<typeof VoidInvoiceActionCreateSchema>

export const VoidInvoiceLinePendingActionCreateItemSchema = Schema.Struct({
  type: Schema.Literal('pending').annotate({ description: 'The action to take on the line item.' }),
  nextInvoiceAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
      jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
    }),
  ),
}).annotate({
  description:
    'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
})

export type VoidInvoiceLinePendingActionCreateItem = Schema.Schema.Type<
  typeof VoidInvoiceLinePendingActionCreateItemSchema
>

export const VoidInvoiceLineActionCreateItemSchema = Schema.Union([
  (() => {
    const M0 = VoidInvoiceLineDiscardActionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('discard') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
  (() => {
    const M0 = VoidInvoiceLinePendingActionCreateItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pending') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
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
  })(),
]).annotate({
  description:
    'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
})

export type VoidInvoiceLineActionCreateItem = Schema.Schema.Type<
  typeof VoidInvoiceLineActionCreateItemSchema
>

export const VoidInvoiceActionCreateItemSchema = Schema.Struct({
  percentage: PercentageSchema.annotate({
    description:
      'How much of the total line items to be voided? (e.g. 100% means all charges are voided)',
  }),
  action: VoidInvoiceLineActionCreateItemSchema.annotate({
    description: 'The action to take on the line items.',
  }),
}).annotate({ description: 'InvoiceVoidAction describes how to handle the voided line items.' })

export type VoidInvoiceActionCreateItem = Schema.Schema.Type<
  typeof VoidInvoiceActionCreateItemSchema
>

export const VoidInvoiceActionLineOverrideSchema = Schema.Struct({
  lineId: Schema.String.check(
    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  ).annotate({
    description: 'The line item ID to override.',
    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
  }),
  action: VoidInvoiceActionCreateItemSchema.annotate({
    description: 'The action to take on the line item.',
  }),
}).annotate({
  description:
    'VoidInvoiceLineOverride describes how to handle a specific line item in the invoice when voiding.',
})

export type VoidInvoiceActionLineOverride = Schema.Schema.Type<
  typeof VoidInvoiceActionLineOverrideSchema
>

export const VoidInvoiceActionInputSchema = Schema.Struct({
  action: VoidInvoiceActionCreateSchema.annotate({
    description: 'The action to take on the voided line items.',
  }),
  reason: Schema.String.annotate({ description: 'The reason for voiding the invoice.' }),
  overrides: Schema.optionalKey(
    Schema.NullOr(Schema.Array(VoidInvoiceActionLineOverrideSchema)).annotate({
      description:
        'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
    }),
  ),
}).annotate({ description: 'Request to void an invoice' })

export type VoidInvoiceActionInput = Schema.Schema.Type<typeof VoidInvoiceActionInputSchema>

export const VoidInvoiceLineActionTypeSchema = Schema.Literals(['discard', 'pending']).annotate({
  description:
    'VoidInvoiceLineActionType describes how to handle the voidied line item in the invoice.',
})

export type VoidInvoiceLineActionType = Schema.Schema.Type<typeof VoidInvoiceLineActionTypeSchema>

export const WindowedBalanceHistorySchema = Schema.Struct({
  windowedHistory: Schema.Array(BalanceHistoryWindowSchema).annotate({
    description:
      'The windowed balance history.\n- It only returns rows for windows where there was usage.\n- The windows are inclusive at their start and exclusive at their end.\n- The last window may be smaller than the window size and is inclusive at both ends.',
  }),
  burndownHistory: Schema.Array(GrantBurnDownHistorySegmentSchema).annotate({
    description: 'Grant burndown history.',
  }),
}).annotate({ description: 'The windowed balance history.' })

export type WindowedBalanceHistory = Schema.Schema.Type<typeof WindowedBalanceHistorySchema>

export const AddonOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const AddonOrderByOrderingOrderByParamsSchema = AddonOrderBySchema
export const BillingProfileCustomerOverrideOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const BillingProfileCustomerOverrideOrderByOrderingOrderByParamsSchema =
  BillingProfileCustomerOverrideOrderBySchema
export const BillingProfileListCustomerOverridesParamsBillingProfileParamsSchema =
  Schema.Unknown.pipe(
    Schema.decodeTo(
      Schema.Unknown,
      SchemaTransformation.transform<unknown, unknown>({
        decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
        encode: (output) => output,
      }),
    ),
    Schema.decodeTo(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        ).annotate({
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
          jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      ),
    ),
  )
export const BillingProfileListCustomerOverridesParamsCustomerIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  ),
)
export const BillingProfileListCustomerOverridesParamsCustomerKeyParamsSchema = Schema.String
export const BillingProfileListCustomerOverridesParamsCustomerNameParamsSchema = Schema.String
export const BillingProfileListCustomerOverridesParamsCustomerPrimaryEmailParamsSchema =
  Schema.String
export const BillingProfileListCustomerOverridesParamsCustomersWithoutPinnedProfileParamsSchema =
  Schema.String.check(
    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  ).pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
export const BillingProfileListCustomerOverridesParamsExpandParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(BillingProfileCustomerOverrideExpandSchema)),
)
export const BillingProfileListCustomerOverridesParamsIncludeAllCustomersParamsSchema =
  Schema.String.check(Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i))
    .pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    )
    .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const BillingProfileOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const BillingProfileOrderByOrderingOrderByParamsSchema = BillingProfileOrderBySchema
export const CursorPaginationCursorParamsSchema = Schema.String
export const CursorPaginationLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const CustomerOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const CustomerOrderByOrderingOrderByParamsSchema = CustomerOrderBySchema
export const CustomerSubscriptionOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const CustomerSubscriptionOrderByOrderingOrderByParamsSchema =
  CustomerSubscriptionOrderBySchema
export const EntitlementOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const EntitlementOrderByOrderingOrderByParamsSchema = EntitlementOrderBySchema
export const FeatureOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const FeatureOrderByOrderingOrderByParamsSchema = FeatureOrderBySchema
export const GrantOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const GrantOrderByOrderingOrderByParamsSchema = GrantOrderBySchema
export const InvoiceListParamsCreatedAfterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsCreatedBeforeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsCustomersParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)).annotate({
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
      }),
    ),
  ),
)
export const InvoiceListParamsExpandParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(InvoiceExpandSchema)),
)
export const InvoiceListParamsExtendedStatusesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const InvoiceListParamsIncludeDeletedParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const InvoiceListParamsIssuedAfterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsIssuedBeforeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsPeriodStartAfterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsPeriodStartBeforeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] })
export const InvoiceListParamsStatusesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(InvoiceStatusSchema)),
)
export const InvoiceOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const InvoiceOrderByOrderingOrderByParamsSchema = InvoiceOrderBySchema
export const LimitOffsetLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const LimitOffsetOffsetParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const MarketplaceApiKeyInstallRequestTypeParamsSchema = AppTypeSchema
export const MarketplaceInstallRequestTypeParamsSchema = AppTypeSchema
export const MarketplaceOAuth2InstallAuthorizeRequestTypeParamsSchema = AppTypeSchema
export const MeterOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const MeterOrderByOrderingOrderByParamsSchema = MeterOrderBySchema
export const MeterQueryClientIdParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 36, {
    expected: 'a string of at most 36 characters',
  }),
)
export const MeterQueryFilterCustomerIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
)
export const MeterQueryFilterGroupByParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
        const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : input
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Record(Schema.String, Schema.String)),
)
export const MeterQueryFromParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] })
export const MeterQueryGroupByParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const MeterQuerySubjectParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const MeterQueryToParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] })
export const MeterQueryWindowSizeParamsSchema = WindowSizeSchema
export const MeterQueryWindowTimeZoneParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('UTC')),
)
export const NotificationChannelOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const NotificationChannelOrderByOrderingOrderByParamsSchema =
  NotificationChannelOrderBySchema
export const NotificationEventOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const NotificationEventOrderByOrderingOrderByParamsSchema = NotificationEventOrderBySchema
export const NotificationRuleOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const NotificationRuleOrderByOrderingOrderByParamsSchema = NotificationRuleOrderBySchema
export const OAuth2AuthorizationCodeGrantErrorParamsErrorParamsSchema =
  OAuth2AuthorizationCodeGrantErrorTypeSchema
export const OAuth2AuthorizationCodeGrantErrorParamsErrorDescriptionParamsSchema = Schema.String
export const OAuth2AuthorizationCodeGrantErrorParamsErrorUriParamsSchema = Schema.String
export const OAuth2AuthorizationCodeGrantSuccessParamsCodeParamsSchema = Schema.String
export const OAuth2AuthorizationCodeGrantSuccessParamsStateParamsSchema = Schema.String
export const PaginationPageParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const PaginationPageSizeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const PlanAddonOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const PlanAddonOrderByOrderingOrderByParamsSchema = PlanAddonOrderBySchema
export const PlanOrderByOrderingOrderParamsSchema = SortOrderSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ASC')),
)
export const PlanOrderByOrderingOrderByParamsSchema = PlanOrderBySchema
export const ListCustomerAppDataParamsTypeParamsSchema = AppTypeSchema
export const QueryCustomerGetParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(CustomerExpandSchema)),
)
export const QueryCustomerListExpandParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(CustomerExpandSchema)),
)
export const QueryCustomerListIncludeDeletedParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const QueryCustomerListKeyParamsSchema = Schema.String
export const QueryCustomerListNameParamsSchema = Schema.String
export const QueryCustomerListPlanKeyParamsSchema = Schema.String
export const QueryCustomerListPrimaryEmailParamsSchema = Schema.String
export const QueryCustomerListSubjectParamsSchema = Schema.String
export const QueryMeterListIncludeDeletedParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))

export const PortalTokenAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description: 'Consumer portal token.',
}

export const getApiV1AddonsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDeleted: Schema.String.check(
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
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      key: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
        ),
      ),
      keyVersion: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt()),
              ),
            ),
          ),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AddonStatusSchema)),
        ),
      ),
      currency: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CurrencyCodeSchema)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(AddonOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddonPaginatedResponseSchema),
})

export const postApiV1AddonsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddonCreateSchema),
  response: Schema.toStandardSchemaV1(AddonSchema),
})

export const getApiV1AddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      addonId: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeLatest: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(AddonSchema),
})

export const putApiV1AddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      addonId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddonReplaceUpdateSchema),
  response: Schema.toStandardSchemaV1(AddonSchema),
})

export const deleteApiV1AddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      addonId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const postApiV1AddonsAddonIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      addonId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddonSchema),
})

export const postApiV1AddonsAddonIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      addonId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddonSchema),
})

export const getApiV1AppsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPaginatedResponseSchema),
})

export const postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomInvoicingDraftSynchronizedRequestSchema),
})

export const postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomInvoicingFinalizedRequestSchema),
})

export const postApiV1AppsCustomInvoicingInvoiceIdPaymentStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomInvoicingUpdatePaymentStatusRequestSchema),
})

export const getApiV1AppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppSchema),
})

export const putApiV1AppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AppReplaceUpdateSchema),
  response: Schema.toStandardSchemaV1(AppSchema),
})

export const deleteApiV1AppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const putApiV1AppsIdStripeApiKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(StripeAPIKeyInputSchema),
})

export const postApiV1AppsIdStripeWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(StripeWebhookEventSchema),
  response: Schema.toStandardSchemaV1(StripeWebhookResponseSchema),
})

export const getApiV1BillingCustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      billingProfile: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      customersWithoutPinnedProfile: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeAllCustomers: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      customerId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      customerName: Schema.optionalKey(Schema.String),
      customerKey: Schema.optionalKey(Schema.String),
      customerPrimaryEmail: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BillingProfileCustomerOverrideExpandSchema)),
        ),
      ),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(BillingProfileCustomerOverrideOrderBySchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema,
  ),
})

export const getApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BillingProfileCustomerOverrideExpandSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingProfileCustomerOverrideWithDetailsSchema),
})

export const putApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BillingProfileCustomerOverrideCreateSchema),
  response: Schema.toStandardSchemaV1(BillingProfileCustomerOverrideWithDetailsSchema),
})

export const deleteApiV1BillingCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const postApiV1BillingCustomersCustomerIdInvoicesPendingLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoicePendingLineCreateInputSchema),
  response: Schema.toStandardSchemaV1(InvoicePendingLineCreateResponseSchema),
})

export const postApiV1BillingCustomersCustomerIdInvoicesSimulateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceSimulationInputSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getApiV1BillingInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(InvoiceStatusSchema)),
        ),
      ),
      extendedStatuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      issuedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      issuedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      periodStartAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      periodStartBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(InvoiceExpandSchema)),
        ),
      ),
      customers: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      includeDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(InvoiceOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoicePaginatedResponseSchema),
})

export const postApiV1BillingInvoicesInvoiceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InvoicePendingLinesActionInputSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)),
})

export const getApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(InvoiceExpandSchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['lines']))),
      includeDeletedLines: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const putApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceReplaceUpdateSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const deleteApiV1BillingInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const postApiV1BillingInvoicesInvoiceIdAdvanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postApiV1BillingInvoicesInvoiceIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postApiV1BillingInvoicesInvoiceIdRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postApiV1BillingInvoicesInvoiceIdTaxesRecalculateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postApiV1BillingInvoicesInvoiceIdVoidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoiceId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(VoidInvoiceActionInputSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getApiV1BillingProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeArchived: Schema.String.check(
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
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BillingProfileExpandSchema)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(BillingProfileOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingProfilePaginatedResponseSchema),
})

export const postApiV1BillingProfilesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BillingProfileCreateSchema),
  response: Schema.toStandardSchemaV1(BillingProfileSchema),
})

export const getApiV1BillingProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BillingProfileExpandSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingProfileSchema),
})

export const putApiV1BillingProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BillingProfileReplaceUpdateWithWorkflowSchema),
  response: Schema.toStandardSchemaV1(BillingProfileSchema),
})

export const deleteApiV1BillingProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const getApiV1CustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(CustomerOrderBySchema),
      includeDeleted: Schema.String.check(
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
      key: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      primaryEmail: Schema.optionalKey(Schema.String),
      subject: Schema.optionalKey(Schema.String),
      planKey: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CustomerExpandSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerPaginatedResponseSchema),
})

export const postApiV1CustomersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomerCreateSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const getApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CustomerExpandSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const putApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  json: Schema.toStandardSchemaV1(CustomerReplaceUpdateSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const deleteApiV1CustomersCustomerIdOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
})

export const getApiV1CustomersCustomerIdOrKeyAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  response: Schema.toStandardSchemaV1(CustomerAccessSchema),
})

export const getApiV1CustomersCustomerIdOrKeyAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      type: Schema.optionalKey(AppTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerAppDataPaginatedResponseSchema),
})

export const putApiV1CustomersCustomerIdOrKeyAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  json: Schema.toStandardSchemaV1(Schema.Array(CustomerAppDataCreateOrUpdateItemSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerAppDataSchema)),
})

export const deleteApiV1CustomersCustomerIdOrKeyAppsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerIdOrKey: ULIDOrExternalKeySchema,
      appId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerIdOrKey: ULIDOrExternalKeySchema,
      featureKey: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitlementValueSchema),
})

export const getApiV1CustomersCustomerIdOrKeyStripeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  response: Schema.toStandardSchemaV1(StripeCustomerAppDataSchema),
})

export const putApiV1CustomersCustomerIdOrKeyStripeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  json: Schema.toStandardSchemaV1(StripeCustomerAppDataBaseSchema),
  response: Schema.toStandardSchemaV1(StripeCustomerAppDataSchema),
})

export const postApiV1CustomersCustomerIdOrKeyStripePortalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  json: Schema.toStandardSchemaV1(CreateStripeCustomerPortalSessionParamsSchema),
  response: Schema.toStandardSchemaV1(StripeCustomerPortalSessionSchema),
})

export const getApiV1CustomersCustomerIdOrKeySubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubscriptionStatusSchema)),
        ),
      ),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(CustomerSubscriptionOrderBySchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionPaginatedResponseSchema),
})

export const getApiV1DebugMetricsHandler = defineHandler({})

export const getApiV1EntitlementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feature: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      entitlementType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(EntitlementTypeSchema)),
        ),
      ),
      excludeInactive: Schema.String.check(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(EntitlementOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEntitlementsResultSchema),
})

export const getApiV1EntitlementsEntitlementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      entitlementId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitlementSchema),
})

export const getApiV1EventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ),
      ),
      ingestedAtFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ingestedAtTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: Schema.optionalKey(Schema.String),
      subject: Schema.optionalKey(Schema.String),
      customerId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IngestedEventSchema)),
})

export const postApiV1EventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IngestEventsBodySchema),
})

export const getApiV1FeaturesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterSlug: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      includeArchived: Schema.String.check(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(FeatureOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFeaturesResultSchema),
})

export const postApiV1FeaturesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FeatureCreateInputsSchema),
  response: Schema.toStandardSchemaV1(FeatureSchema),
})

export const getApiV1FeaturesFeatureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String })),
  response: Schema.toStandardSchemaV1(FeatureSchema),
})

export const deleteApiV1FeaturesFeatureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String })),
})

export const getApiV1GrantsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feature: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      includeDeleted: Schema.String.check(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(GrantOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(EntitlementGrantSchema), GrantPaginatedResponseSchema]),
  ),
})

export const deleteApiV1GrantsGrantIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
})

export const getApiV1InfoCurrenciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CurrencySchema)),
})

export const getApiV1InfoProgressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ProgressSchema),
})

export const getApiV1MarketplaceListingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MarketplaceListingPaginatedResponseSchema),
})

export const getApiV1MarketplaceListingsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema })),
  response: Schema.toStandardSchemaV1(MarketplaceListingSchema),
})

export const postApiV1MarketplaceListingsTypeInstallHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema })),
  json: Schema.toStandardSchemaV1(MarketplaceInstallRequestPayloadSchema),
  response: Schema.toStandardSchemaV1(MarketplaceInstallResponseSchema),
})

export const postApiV1MarketplaceListingsTypeInstallApikeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
        }),
      ),
      createBillingProfile: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({
        description:
          'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
      }),
      apiKey: Schema.String.annotate({
        description: 'The API key for the provider.\nFor example, the Stripe API key.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MarketplaceInstallResponseSchema),
})

export const getApiV1MarketplaceListingsTypeInstallOauth2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema })),
  response: Schema.toStandardSchemaV1(ClientAppStartResponseSchema),
})

export const getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(OAuth2AuthorizationCodeGrantErrorTypeSchema),
      error_description: Schema.optionalKey(Schema.String),
      error_uri: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1MetersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(MeterOrderBySchema),
      includeDeleted: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MeterSchema)),
})

export const postApiV1MetersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MeterCreateSchema),
  response: Schema.toStandardSchemaV1(MeterSchema),
})

export const getApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterIdOrSlug: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MeterSchema),
})

export const putApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterIdOrSlug: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MeterUpdateSchema),
  response: Schema.toStandardSchemaV1(MeterSchema),
})

export const deleteApiV1MetersMeterIdOrSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterIdOrSlug: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
})

export const getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterIdOrSlug: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
      groupByKey: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1MetersMeterIdOrSlugQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterIdOrSlug: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ),
      ),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      windowSize: Schema.optionalKey(WindowSizeSchema),
      windowTimeZone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
      subject: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      filterCustomerId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
        ),
      ),
      filterGroupBy: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      groupBy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MeterQueryResultSchema),
})

export const postApiV1MetersMeterIdOrSlugQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterIdOrSlug: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MeterQueryRequestSchema),
  response: Schema.toStandardSchemaV1(MeterQueryResultSchema),
})

export const getApiV1MetersMeterIdOrSlugSubjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterIdOrSlug: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1NotificationChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDeleted: Schema.String.check(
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
      includeDisabled: Schema.String.check(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(NotificationChannelOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationChannelPaginatedResponseSchema),
})

export const postApiV1NotificationChannelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationChannelCreateRequestSchema),
  response: Schema.toStandardSchemaV1(NotificationChannelSchema),
})

export const getApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationChannelSchema),
})

export const putApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationChannelCreateRequestSchema),
  response: Schema.toStandardSchemaV1(NotificationChannelSchema),
})

export const deleteApiV1NotificationChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const getApiV1NotificationEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      feature: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      rule: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      channel: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(NotificationEventOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationEventPaginatedResponseSchema),
})

export const getApiV1NotificationEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })),
  response: Schema.toStandardSchemaV1(NotificationEventSchema),
})

export const postApiV1NotificationEventsEventIdResendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationEventResendRequestSchema),
})

export const getApiV1NotificationRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDeleted: Schema.String.check(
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
      includeDisabled: Schema.String.check(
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
      feature: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
                ),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({
                description:
                  'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              }),
            ),
          ),
        ),
      ),
      channel: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(NotificationRuleOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationRulePaginatedResponseSchema),
})

export const postApiV1NotificationRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationRuleCreateRequestSchema),
  response: Schema.toStandardSchemaV1(NotificationRuleSchema),
})

export const getApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationRuleSchema),
})

export const putApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationRuleCreateRequestSchema),
  response: Schema.toStandardSchemaV1(NotificationRuleSchema),
})

export const deleteApiV1NotificationRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const postApiV1NotificationRulesRuleIdTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationEventSchema),
})

export const getApiV1PlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDeleted: Schema.String.check(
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
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      key: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
        ),
      ),
      keyVersion: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt()),
              ),
            ),
          ),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(PlanStatusSchema)),
        ),
      ),
      currency: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CurrencyCodeSchema)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(PlanOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanPaginatedResponseSchema),
})

export const postApiV1PlansHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PlanCreateSchema),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const postApiV1PlansPlanIdOrKeyNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planIdOrKey: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const getApiV1PlansPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeLatest: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const putApiV1PlansPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlanReplaceUpdateSchema),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const deleteApiV1PlansPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const getApiV1PlansPlanIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDeleted: Schema.String.check(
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
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
        ),
      ),
      key: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
        ),
      ),
      keyVersion: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(Schema.isInt()),
              ),
            ),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(PlanAddonOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanAddonPaginatedResponseSchema),
})

export const postApiV1PlansPlanIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlanAddonCreateSchema),
  response: Schema.toStandardSchemaV1(PlanAddonSchema),
})

export const getApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
      planAddonId: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanAddonSchema),
})

export const putApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      planAddonId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PlanAddonReplaceUpdateSchema),
  response: Schema.toStandardSchemaV1(PlanAddonSchema),
})

export const deleteApiV1PlansPlanIdAddonsPlanAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      planAddonId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const postApiV1PlansPlanIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const postApiV1PlansPlanIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const getApiV1PortalMetersMeterSlugQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      meterSlug: Schema.String.check(
        Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ),
      ),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      windowSize: Schema.optionalKey(WindowSizeSchema),
      windowTimeZone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
      filterCustomerId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
        ),
      ),
      filterGroupBy: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      groupBy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MeterQueryResultSchema),
})

export const getApiV1PortalTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortalTokenSchema)),
})

export const postApiV1PortalTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PortalTokenSchema),
  response: Schema.toStandardSchemaV1(PortalTokenSchema),
})

export const postApiV1PortalTokensInvalidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Invalidate a portal token by ID.' }),
      ),
      subject: Schema.optionalKey(
        Schema.String.annotate({ description: 'Invalidate all portal tokens for a subject.' }),
      ),
    }),
  ),
})

export const postApiV1StripeCheckoutSessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateStripeCheckoutSessionRequestSchema),
  response: Schema.toStandardSchemaV1(CreateStripeCheckoutSessionResultSchema),
})

export const getApiV1SubjectsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SubjectSchema)),
})

export const postApiV1SubjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(SubjectUpsertSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(SubjectSchema)),
})

export const getApiV1SubjectsSubjectIdOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })),
  response: Schema.toStandardSchemaV1(SubjectSchema),
})

export const deleteApiV1SubjectsSubjectIdOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })),
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDeleted: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EntitlementSchema)),
})

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })),
  json: Schema.toStandardSchemaV1(EntitlementCreateInputsSchema),
  response: Schema.toStandardSchemaV1(EntitlementSchema),
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subjectIdOrKey: Schema.String, entitlementIdOrFeatureKey: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        includeDeleted: Schema.String.check(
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
        orderBy: GrantOrderBySchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('updatedAt')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(EntitlementGrantSchema)),
  })

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subjectIdOrKey: Schema.String, entitlementIdOrFeatureKey: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(EntitlementGrantCreateInputSchema),
    response: Schema.toStandardSchemaV1(EntitlementGrantSchema),
  })

export const putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subjectIdOrKey: Schema.String, entitlementIdOrFeatureKey: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(EntitlementCreateInputsSchema),
    response: Schema.toStandardSchemaV1(EntitlementSchema),
  })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subjectIdOrKey: Schema.String, entitlementIdOrFeatureKey: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EntitlementValueSchema),
  })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EntitlementSchema),
})

export const deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
  ),
})

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
      windowSize: WindowSizeSchema,
      windowTimeZone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(WindowedBalanceHistorySchema),
})

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ResetEntitlementUsageInputSchema),
})

export const postApiV1SubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriptionCreateSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const getApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionExpandedSchema),
})

export const deleteApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
})

export const patchApiV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionEditSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const getApiV1SubscriptionsSubscriptionIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionAddonSchema)),
})

export const postApiV1SubscriptionsSubscriptionIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionAddonCreateSchema),
  response: Schema.toStandardSchemaV1(SubscriptionAddonSchema),
})

export const getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      subscriptionAddonId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionAddonSchema),
})

export const patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      subscriptionAddonId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionAddonUpdateSchema),
  response: Schema.toStandardSchemaV1(SubscriptionAddonSchema),
})

export const postApiV1SubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      timing: Schema.optionalKey(
        SubscriptionTimingSchema.annotate({
          description: 'If not provided the subscription is canceled immediately.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const postApiV1SubscriptionsSubscriptionIdChangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionChangeSchema),
  response: Schema.toStandardSchemaV1(SubscriptionChangeResponseBodySchema),
})

export const postApiV1SubscriptionsSubscriptionIdMigrateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      timing: SubscriptionTimingSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed('immediate')),
      ).annotate({
        description:
          'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
      }),
      targetVersion: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description:
            'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
        }),
      ),
      startingPhase: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
        }),
      ),
      billingAnchor: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
          jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionChangeResponseBodySchema),
})

export const postApiV1SubscriptionsSubscriptionIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const postApiV1SubscriptionsSubscriptionIdUnscheduleCancelationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const getApiV2CustomersCustomerIdOrKeyEntitlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDeleted: Schema.String.check(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(EntitlementOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitlementV2PaginatedResponseSchema),
})

export const postApiV2CustomersCustomerIdOrKeyEntitlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
  json: Schema.toStandardSchemaV1(EntitlementV2CreateInputsSchema),
  response: Schema.toStandardSchemaV1(EntitlementV2Schema),
})

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Schema.String.check(
          Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EntitlementV2Schema),
  })

export const deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Schema.String.check(
          Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      }),
    ),
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Schema.String.check(
          Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        includeDeleted: Schema.String.check(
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
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
        orderBy: Schema.optionalKey(GrantOrderBySchema),
      }),
    ),
    response: Schema.toStandardSchemaV1(GrantV2PaginatedResponseSchema),
  })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Schema.String.check(
          Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(EntitlementGrantCreateInputV2Schema),
    response: Schema.toStandardSchemaV1(EntitlementGrantV2Schema),
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Schema.String.check(
          Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        from: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        to: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        windowSize: WindowSizeSchema,
        windowTimeZone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
      }),
    ),
    response: Schema.toStandardSchemaV1(WindowedBalanceHistorySchema),
  })

export const putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
      }),
    ),
    json: Schema.toStandardSchemaV1(EntitlementV2CreateInputsSchema),
    response: Schema.toStandardSchemaV1(EntitlementV2Schema),
  })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Schema.String.check(
          Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(ResetEntitlementUsageInputSchema),
  })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Schema.String.check(
          Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EntitlementValueV2Schema),
  })

export const getApiV2EntitlementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feature: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      customerKeys: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      customerIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      entitlementType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(EntitlementTypeSchema)),
        ),
      ),
      excludeInactive: Schema.String.check(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(EntitlementOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitlementV2PaginatedResponseSchema),
})

export const getApiV2EntitlementsEntitlementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      entitlementId: Schema.String.check(
        Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitlementV2Schema),
})

export const getApiV2EventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      clientId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IngestedEventCursorPaginatedResponseSchema),
})

export const getApiV2GrantsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feature: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      customer: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ULIDOrExternalKeySchema)),
        ),
      ),
      includeDeleted: Schema.String.check(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
      orderBy: Schema.optionalKey(GrantOrderBySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(GrantV2PaginatedResponseSchema),
})
