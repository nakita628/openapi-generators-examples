import { t } from 'elysia'

export const MetadataSchema = t.Record(t.String(), t.String(), {
  example: { externalId: '019142cc-a016-796a-8113-1a942fecd26d' },
  description:
    'Set of key-value pairs.\nMetadata can be used to store additional information about a resource.',
})

export const AnnotationsSchema = t.Record(t.String(), t.Unknown(), {
  example: { externalId: '019142cc-a016-796a-8113-1a942fecd26d' },
  description: 'Set of key-value pairs managed by the system. Cannot be modified by user.',
})

export const AddonInstanceTypeSchema = t.UnionEnum(['single', 'multiple'], {
  description:
    'The instanceType of the add-on.\nSingle instance add-ons can be added to subscription only once while add-ons with multiple type can be added more then once.',
  default: undefined,
})

export const CurrencyCodeSchema = t.String({
  pattern: '^[A-Z]{3}$',
  minLength: 3,
  maxLength: 3,
  example: 'USD',
  description:
    'Three-letter [ISO4217](https://www.iso.org/iso-4217-currency-codes.html) currency code.\nCustom three-letter currency codes are also supported for convenience.',
})

export const AddonStatusSchema = t.UnionEnum(['draft', 'active', 'archived'], {
  description: 'The status of the add-on defined by the effectiveFrom and effectiveTo properties.',
  default: undefined,
})

export const RateCardMeteredEntitlementSchema = t.Object(
  {
    metadata: t.Optional(MetadataSchema),
    type: t.Literal('metered'),
    isSoftLimit: t.Optional(
      t.Boolean({
        title: 'Soft limit',
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    issueAfterReset: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        title: 'Initial grant amount',
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      }),
    ),
    issueAfterResetPriority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        title: 'Issue grant after reset priority',
        description: 'Defines the grant priority for the default grant.',
        default: 1,
      }),
    ),
    preserveOverageAtReset: t.Optional(
      t.Boolean({
        title: 'Preserve overage at reset',
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
    usagePeriod: t.Optional(
      t.String({
        format: 'duration',
        title: 'Usage Period',
        description:
          'The interval of the metered entitlement.\nDefaults to the billing cadence of the rate card.',
      }),
    ),
  },
  { description: 'The entitlement template with a metered entitlement.' },
)

export const RateCardStaticEntitlementSchema = t.Object(
  {
    metadata: t.Optional(MetadataSchema),
    type: t.Literal('static'),
    config: t.String({
      example: '{ "integrations": ["github"] }',
      description:
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
    }),
  },
  { description: 'Entitlement template of a static entitlement.' },
)

export const RateCardBooleanEntitlementSchema = t.Object(
  { metadata: t.Optional(MetadataSchema), type: t.Literal('boolean') },
  { description: 'Entitlement template of a boolean entitlement.' },
)

export const RateCardEntitlementSchema = t.Union(
  [
    RateCardMeteredEntitlementSchema,
    RateCardStaticEntitlementSchema,
    RateCardBooleanEntitlementSchema,
  ],
  {
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  },
)

export const TaxBehaviorSchema = t.UnionEnum(['inclusive', 'exclusive'], {
  description:
    'Tax behavior.\n\nThis enum is used to specify whether tax is included in the price or excluded from the price.',
  default: undefined,
})

export const StripeTaxConfigSchema = t.Object(
  {
    code: t.String({
      pattern: '^txcd_\\d{8}$',
      example: 'txcd_10000000',
      title: 'Tax code',
      description: 'Product tax code.\n\nSee: https://docs.stripe.com/tax/tax-codes',
    }),
  },
  { description: 'The tax config for Stripe.' },
)

export const CustomInvoicingTaxConfigSchema = t.Object(
  {
    code: t.String({
      title: 'Tax code',
      description:
        'Tax code.\n\nThe tax code should be interpreted by the custom invoicing provider.',
    }),
  },
  { description: 'Custom invoicing tax config.' },
)

export const TaxConfigSchema = t.Object(
  {
    behavior: t.Optional(TaxBehaviorSchema),
    stripe: t.Optional(StripeTaxConfigSchema),
    customInvoicing: t.Optional(CustomInvoicingTaxConfigSchema),
    taxCodeId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'Tax code ID',
        description:
          'Tax code reference.\n\nWhen both `taxCodeId` and `stripe.code` are provided, `taxCodeId` takes precedence:\nthe referenced tax code entity is used and `stripe.code` is ignored.',
      }),
    ),
  },
  { description: 'Set of provider specific tax configs.' },
)

export const NumericSchema = t.String({
  pattern: '^\\-?[0-9]+(\\.[0-9]+)?$',
  description: 'Numeric represents an arbitrary precision number.',
})

export const PricePaymentTermSchema = t.UnionEnum(['in_advance', 'in_arrears'], {
  description: 'The payment term of a flat price.\nOne of: in_advance or in_arrears.',
  default: undefined,
})

export const FlatPriceWithPaymentTermSchema = t.Object(
  {
    type: t.Literal('flat', { description: 'The type of the price.' }),
    amount: NumericSchema,
    paymentTerm: t.Optional(PricePaymentTermSchema),
  },
  { description: 'Flat price with payment term.' },
)

export const PercentageSchema = t.Number({
  format: 'double',
  example: 50,
  description: 'Numeric representation of a percentage\n\n50% is represented as 50',
})

export const DiscountPercentageSchema = t.Object(
  { percentage: PercentageSchema },
  { description: 'Percentage discount.' },
)

export const DiscountUsageSchema = t.Object(
  { quantity: NumericSchema },
  {
    description:
      'Usage discount.\n\nUsage discount means that the first N items are free. From billing perspective\nthis means that any usage on a specific feature is considered 0 until this discount\nis exhausted.',
  },
)

export const DiscountsSchema = t.Object(
  { percentage: t.Optional(DiscountPercentageSchema), usage: t.Optional(DiscountUsageSchema) },
  { description: 'Discount by type on a price' },
)

export const RateCardFlatFeeSchema = t.Object(
  {
    type: t.Literal('flat_fee', {
      title: 'RateCard type',
      description: 'The type of the RateCard.',
    }),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'Key',
      description: 'A semi-unique identifier for the resource.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        title: 'Feature key',
        description: 'The feature the customer is entitled to use.',
      }),
    ),
    entitlementTemplate: t.Optional(RateCardEntitlementSchema),
    taxConfig: t.Optional(TaxConfigSchema),
    billingCadence: t.Union([
      t.String({
        format: 'duration',
        title: 'Billing cadence',
        description:
          'The billing cadence of the rate card.\nWhen null it means it is a one time fee.',
      }),
      t.Null(),
    ]),
    price: t.Union([FlatPriceWithPaymentTermSchema, t.Null()]),
    discounts: t.Optional(DiscountsSchema),
  },
  { description: 'A flat fee rate card defines a one-time purchase or a recurring fee.' },
)

export const UnitPriceWithCommitmentsSchema = t.Object(
  {
    type: t.Literal('unit', { description: 'The type of the price.' }),
    amount: NumericSchema,
    minimumAmount: t.Optional(NumericSchema),
    maximumAmount: t.Optional(NumericSchema),
  },
  { description: 'Unit price with spend commitments.' },
)

export const TieredPriceModeSchema = t.UnionEnum(['volume', 'graduated'], {
  description: 'The mode of the tiered price.',
  default: undefined,
})

export const FlatPriceSchema = t.Object(
  { type: t.Literal('flat', { description: 'The type of the price.' }), amount: NumericSchema },
  { description: 'Flat price.' },
)

export const UnitPriceSchema = t.Object(
  { type: t.Literal('unit', { description: 'The type of the price.' }), amount: NumericSchema },
  { description: 'Unit price.' },
)

export const PriceTierSchema = t.Object(
  {
    upToAmount: t.Optional(NumericSchema),
    flatPrice: t.Union([FlatPriceSchema, t.Null()]),
    unitPrice: t.Union([UnitPriceSchema, t.Null()]),
  },
  { description: 'A price tier.\nAt least one price component is required in each tier.' },
)

export const TieredPriceWithCommitmentsSchema = t.Object(
  {
    type: t.Literal('tiered', {
      description: 'The type of the price.\n\nOne of: flat, unit, or tiered.',
    }),
    mode: TieredPriceModeSchema,
    tiers: t.Array(PriceTierSchema, {
      minItems: 1,
      title: 'Tiers',
      description:
        'The tiers of the tiered price.\nAt least one price component is required in each tier.',
    }),
    minimumAmount: t.Optional(NumericSchema),
    maximumAmount: t.Optional(NumericSchema),
  },
  { description: 'Tiered price with spend commitments.' },
)

export const DynamicPriceWithCommitmentsSchema = t.Object(
  {
    type: t.Literal('dynamic', { description: 'The type of the price.' }),
    multiplier: t.Optional(NumericSchema),
    minimumAmount: t.Optional(NumericSchema),
    maximumAmount: t.Optional(NumericSchema),
  },
  { description: 'Dynamic price with spend commitments.' },
)

export const PackagePriceWithCommitmentsSchema = t.Object(
  {
    type: t.Literal('package', { description: 'The type of the price.' }),
    amount: NumericSchema,
    quantityPerPackage: NumericSchema,
    minimumAmount: t.Optional(NumericSchema),
    maximumAmount: t.Optional(NumericSchema),
  },
  { description: 'Package price with spend commitments.' },
)

export const RateCardUsageBasedPriceSchema = t.Union(
  [
    FlatPriceWithPaymentTermSchema,
    UnitPriceWithCommitmentsSchema,
    TieredPriceWithCommitmentsSchema,
    DynamicPriceWithCommitmentsSchema,
    PackagePriceWithCommitmentsSchema,
  ],
  { description: 'The price of the usage based rate card.' },
)

export const RateCardUsageBasedSchema = t.Object(
  {
    type: t.Literal('usage_based', {
      title: 'RateCard type',
      description: 'The type of the RateCard.',
    }),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'Key',
      description: 'A semi-unique identifier for the resource.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        title: 'Feature key',
        description: 'The feature the customer is entitled to use.',
      }),
    ),
    entitlementTemplate: t.Optional(RateCardEntitlementSchema),
    taxConfig: t.Optional(TaxConfigSchema),
    billingCadence: t.String({
      format: 'duration',
      title: 'Billing cadence',
      description: 'The billing cadence of the rate card.',
    }),
    price: t.Union([RateCardUsageBasedPriceSchema, t.Null()]),
    discounts: t.Optional(DiscountsSchema),
  },
  { description: 'A usage-based rate card defines a price based on usage.' },
)

export const RateCardSchema = t.Union([RateCardFlatFeeSchema, RateCardUsageBasedSchema], {
  description: 'A rate card defines the pricing and entitlement of a feature or service.',
})

export const ValidationErrorSchema = t.Object(
  {
    field: t.Readonly(
      t.String({
        example: 'addons/pro/ratecards/token/featureKey',
        description: 'The path to the field.',
        readOnly: true,
      }),
    ),
    code: t.Readonly(
      t.String({
        example: 'invalid_feature_key',
        description: 'The machine readable description of the error.',
        readOnly: true,
      }),
    ),
    message: t.Readonly(
      t.String({
        example: 'not found feature by key',
        description: 'The human readable description of the error.',
        readOnly: true,
      }),
    ),
    attributes: t.ReadonlyOptional(AnnotationsSchema),
  },
  { description: 'Validation errors providing detailed description of the issue.' },
)

export const AddonSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'Key',
      description: 'A semi-unique identifier for the resource.',
    }),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    version: t.Readonly(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        title: 'Version',
        description: 'Version of the add-on. Incremented when the add-on is updated.',
        default: 1,
        readOnly: true,
      }),
    ),
    instanceType: AddonInstanceTypeSchema,
    currency: CurrencyCodeSchema,
    effectiveFrom: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Effective start date',
        description:
          'The date and time when the add-on becomes effective. When not specified, the add-on is a draft.',
        readOnly: true,
      }),
    ),
    effectiveTo: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Effective end date',
        description:
          'The date and time when the add-on is no longer effective. When not specified, the add-on is effective indefinitely.',
        readOnly: true,
      }),
    ),
    status: t.Readonly(AddonStatusSchema),
    rateCards: t.Array(RateCardSchema, {
      title: 'Rate cards',
      description: 'The rate cards of the add-on.',
    }),
    validationErrors: t.Readonly(
      t.Union([
        t.Array(ValidationErrorSchema, {
          title: 'Validation errors',
          description: 'List of validation errors.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Add-on allows extending subscriptions with compatible plans with additional ratecards.',
  },
)

export const AddonCreateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'Key',
      description: 'A semi-unique identifier for the resource.',
    }),
    instanceType: AddonInstanceTypeSchema,
    currency: CurrencyCodeSchema,
    rateCards: t.Array(RateCardSchema, {
      title: 'Rate cards',
      description: 'The rate cards of the add-on.',
    }),
  },
  { description: 'Resource create operation model.' },
)

export const AddonOrderBySchema = t.UnionEnum(
  ['id', 'key', 'version', 'created_at', 'updated_at'],
  { description: 'Order by options for add-ons.', default: undefined },
)

export const AddonPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(AddonSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const AddonReplaceUpdateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    instanceType: AddonInstanceTypeSchema,
    rateCards: t.Array(RateCardSchema, {
      title: 'Rate cards',
      description: 'The rate cards of the add-on.',
    }),
  },
  { description: 'Resource update operation model.' },
)

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2}$',
  minLength: 2,
  maxLength: 2,
  example: 'US',
  description:
    '[ISO 3166-1](https://www.iso.org/iso-3166-country-codes.html) alpha-2 country code.\nCustom two-letter country codes are also supported for convenience.',
})

export const AddressSchema = t.Object(
  {
    country: t.Optional(CountryCodeSchema),
    postalCode: t.Optional(t.String({ description: 'Postal code.' })),
    state: t.Optional(t.String({ description: 'State or province.' })),
    city: t.Optional(t.String({ description: 'City.' })),
    line1: t.Optional(t.String({ description: 'First line of the address.' })),
    line2: t.Optional(t.String({ description: 'Second line of the address.' })),
    phoneNumber: t.Optional(t.String({ description: 'Phone number.' })),
  },
  { description: 'Address' },
)

export const AlignmentSchema = t.Object(
  {
    billablesMustAlign: t.Optional(
      t.Boolean({
        description:
          "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
        deprecated: true,
      }),
    ),
  },
  { description: 'Alignment configuration for a plan or subscription.', deprecated: true },
)

export const AppTypeSchema = t.UnionEnum(['stripe', 'sandbox', 'custom_invoicing'], {
  description: 'Type of the app.',
  default: undefined,
})

export const AppCapabilityTypeSchema = t.UnionEnum(
  ['reportUsage', 'reportEvents', 'calculateTax', 'invoiceCustomers', 'collectPayments'],
  { description: 'App capability type.', default: undefined },
)

export const AppCapabilitySchema = t.Object(
  {
    type: AppCapabilityTypeSchema,
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'Key',
    }),
    name: t.String({ description: 'The capability name.' }),
    description: t.String({ description: 'The capability description.' }),
  },
  {
    example: {
      type: 'collectPayments',
      key: 'stripe_collect_payment',
      name: 'Collect Payments',
      description:
        "Stripe payments collects outstanding revenue with Stripe customer's default payment method.",
    },
    description:
      "App capability.\n\nCapabilities only exist in config so they don't extend the Resource model.",
  },
)

export const InstallMethodSchema = t.UnionEnum(
  ['with_oauth2', 'with_api_key', 'no_credentials_required'],
  { description: 'Install method of the application.', default: undefined },
)

export const MarketplaceListingSchema = t.Object(
  {
    type: AppTypeSchema,
    name: t.String({ description: "The app's name." }),
    description: t.String({ description: "The app's description." }),
    capabilities: t.Array(AppCapabilitySchema, { description: "The app's capabilities." }),
    installMethods: t.Array(InstallMethodSchema, {
      description: 'Install methods.\n\nList of methods to install the app.',
    }),
  },
  {
    example: {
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
    description:
      "A marketplace listing.\nRepresent an available app in the app marketplace that can be installed to the organization.\n\nMarketplace apps only exist in config so they don't extend the Resource model.",
  },
)

export const AppStatusSchema = t.UnionEnum(['ready', 'unauthorized'], {
  description: 'App installed status.',
  default: undefined,
})

export const StripeAppSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    listing: t.Readonly(MarketplaceListingSchema),
    status: t.Readonly(AppStatusSchema),
    type: t.Literal('stripe', { description: "The app's type is Stripe." }),
    stripeAccountId: t.Readonly(
      t.String({ description: 'The Stripe account ID.', readOnly: true }),
    ),
    livemode: t.Readonly(
      t.Boolean({
        description: 'Livemode, true if the app is in production mode.',
        readOnly: true,
      }),
    ),
    maskedAPIKey: t.Readonly(
      t.String({
        description: 'The masked API key.\nOnly shows the first 8 and last 3 characters.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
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
    description: 'A installed Stripe app object.',
  },
)

export const SandboxAppSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    listing: t.Readonly(MarketplaceListingSchema),
    status: t.Readonly(AppStatusSchema),
    type: t.Literal('sandbox', { description: "The app's type is Sandbox." }),
  },
  {
    description:
      'Sandbox app can be used for testing OpenMeter features.\n\nThe app is not creating anything in external systems, thus it is safe to use for\nverifying OpenMeter features.',
  },
)

export const CustomInvoicingAppSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    listing: t.Readonly(MarketplaceListingSchema),
    status: t.Readonly(AppStatusSchema),
    type: t.Literal('custom_invoicing', { description: "The app's type is CustomInvoicing." }),
    enableDraftSyncHook: t.Boolean({
      description:
        'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
    }),
    enableIssuingSyncHook: t.Boolean({
      description:
        'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
    }),
  },
  {
    description:
      'Custom Invoicing app can be used for interface with any invoicing or payment system.\n\nThis app provides ways to manipulate invoices and payments, however the integration\nmust rely on Notifications API to get notified about invoice changes.',
  },
)

export const AppSchema = t.Union([StripeAppSchema, SandboxAppSchema, CustomInvoicingAppSchema], {
  description: 'App.\nOne of: stripe',
})

export const AppBaseSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    listing: t.Readonly(MarketplaceListingSchema),
    status: t.Readonly(AppStatusSchema),
  },
  {
    description:
      'Abstract base model for installed apps.\n\nRepresent an app installed to the organization.\nThis is an actual instance, with its own configuration and credentials.',
  },
)

export const AppPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(AppSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    listing: t.Readonly(MarketplaceListingSchema),
    status: t.Readonly(AppStatusSchema),
    type: t.Literal('stripe', { description: "The app's type is Stripe." }),
    stripeAccountId: t.Readonly(
      t.String({ description: 'The Stripe account ID.', readOnly: true }),
    ),
    livemode: t.Readonly(
      t.Boolean({
        description: 'Livemode, true if the app is in production mode.',
        readOnly: true,
      }),
    ),
    maskedAPIKey: t.Readonly(
      t.String({
        description: 'The masked API key.\nOnly shows the first 8 and last 3 characters.',
        readOnly: true,
      }),
    ),
    secretAPIKey: t.Optional(t.String({ description: 'The Stripe API key.' })),
  },
  {
    example: {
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
    description: 'A installed Stripe app object.',
  },
)

export const AppReadOrCreateOrUpdateOrDeleteOrQuerySchema = t.Union(
  [StripeAppReadOrCreateOrUpdateOrDeleteOrQuerySchema, SandboxAppSchema, CustomInvoicingAppSchema],
  { description: 'App.\nOne of: stripe' },
)

export const AppReferenceSchema = t.Object(
  {
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The ID of the app.',
    }),
  },
  {
    description:
      'App reference\n\nCan be used as a short reference to an app if the full app object is not needed.',
  },
)

export const StripeAppReplaceUpdateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    type: t.Literal('stripe', { description: "The app's type is Stripe." }),
    secretAPIKey: t.Optional(t.String({ description: 'The Stripe API key.' })),
  },
  { description: 'Resource update operation model.' },
)

export const SandboxAppReplaceUpdateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    type: t.Literal('sandbox', { description: "The app's type is Sandbox." }),
  },
  { description: 'Resource update operation model.' },
)

export const CustomInvoicingAppReplaceUpdateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    type: t.Literal('custom_invoicing', { description: "The app's type is CustomInvoicing." }),
    enableDraftSyncHook: t.Boolean({
      description:
        'Enable draft.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
    }),
    enableIssuingSyncHook: t.Boolean({
      description:
        'Enable issuing.sync hook.\n\nIf the hook is not enabled, the invoice will be progressed to the next state automatically.',
    }),
  },
  { description: 'Resource update operation model.' },
)

export const AppReplaceUpdateSchema = t.Union(
  [
    StripeAppReplaceUpdateSchema,
    SandboxAppReplaceUpdateSchema,
    CustomInvoicingAppReplaceUpdateSchema,
  ],
  { description: 'App ReplaceUpdate Model' },
)

export const UnexpectedProblemResponseSchema = t.Object(
  {
    type: t.String({
      format: 'uri',
      example: 'about:blank',
      description: 'Type contains a URI that identifies the problem type.',
      default: 'about:blank',
    }),
    title: t.String({
      example: 'Bad Request',
      description: 'A a short, human-readable summary of the problem type.',
    }),
    status: t.Optional(
      t.Integer({
        format: 'int16',
        minimum: 400,
        maximum: 599,
        example: 400,
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
      }),
    ),
    detail: t.String({
      example: 'The request body must be a JSON object.',
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    instance: t.String({
      format: 'uri',
      example: 'urn:request:local/JMOlctsKV8-000001',
      description: 'A URI reference that identifies the specific occurrence of the problem.',
    }),
    extensions: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: {
          validationErrors: [{ code: 'validation_error', message: 'Validation error' }],
          otherAttribute: 'otherValue',
        },
        description: 'Additional properties specific to the problem type may be present.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    description:
      'A Problem Details object (RFC 7807).\nAdditional properties specific to the problem type may be present.',
  },
)

export const BadRequestProblemResponseSchema = UnexpectedProblemResponseSchema

export const PeriodSchema = t.Object(
  {
    from: t.Date({ example: '2023-01-01T01:01:01.001Z', description: 'Period start time.' }),
    to: t.Date({ example: '2023-02-01T01:01:01.001Z', description: 'Period end time.' }),
  },
  { description: 'A period with a start and end time.' },
)

export const BalanceHistoryWindowSchema = t.Object(
  {
    period: PeriodSchema,
    usage: t.Readonly(
      t.Number({
        format: 'double',
        example: 100,
        description: 'The total usage of the feature in the period.',
        readOnly: true,
      }),
    ),
    balanceAtStart: t.Readonly(
      t.Number({
        format: 'double',
        example: 100,
        description: 'The entitlement balance at the start of the period.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The balance history window.' },
)

export const BillingCollectionAlignmentSchema = t.UnionEnum(['subscription', 'anchored'], {
  title: 'Collection alignment',
  description:
    'BillingCollectionAlignment specifies when the pending line items should be collected into\nan invoice.',
  default: undefined,
})

export const BillingTaxIdentificationCodeSchema = t.String({
  minLength: 1,
  maxLength: 32,
  description:
    'TaxIdentificationCode is a normalized tax code shown on the original identity document.',
})

export const BillingPartyTaxIdentitySchema = t.Object(
  { code: t.Optional(BillingTaxIdentificationCodeSchema) },
  {
    description:
      'Identity stores the details required to identify an entity for tax purposes in a specific country.',
  },
)

export const BillingPartySchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'Unique identifier for the party (if available)', readOnly: true }),
    ),
    key: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Key',
        description: 'An optional unique key of the party (if available)',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Legal name or representation of the organization.' }),
    ),
    taxId: t.Optional(BillingPartyTaxIdentitySchema),
    addresses: t.Optional(
      t.Array(AddressSchema, {
        maxItems: 1,
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
    ),
  },
  { description: 'Party represents a person or business entity.' },
)

export const BillingWorkflowCollectionAlignmentSubscriptionSchema = t.Object(
  { type: t.Literal('subscription', { description: 'The type of alignment.' }) },
  {
    description:
      'BillingWorkflowCollectionAlignmentSubscription specifies the alignment for collecting the pending line items\ninto an invoice.',
  },
)

export const RecurringPeriodIntervalEnumSchema = t.UnionEnum(['DAY', 'WEEK', 'MONTH', 'YEAR'], {
  description: 'The unit of time for the interval.\nOne of: `day`, `week`, `month`, or `year`.',
  default: undefined,
})

export const RecurringPeriodIntervalSchema = t.Union(
  [
    t.String({
      pattern:
        '^P(?:\\d+(?:\\.\\d+)?Y)?(?:\\d+(?:\\.\\d+)?M)?(?:\\d+(?:\\.\\d+)?W)?(?:\\d+(?:\\.\\d+)?D)?(?:T(?:\\d+(?:\\.\\d+)?H)?(?:\\d+(?:\\.\\d+)?M)?(?:\\d+(?:\\.\\d+)?S)?)?$',
    }),
    RecurringPeriodIntervalEnumSchema,
  ],
  { description: 'Period duration for the recurrence' },
)

export const RecurringPeriodV2Schema = t.Object(
  {
    interval: RecurringPeriodIntervalSchema,
    anchor: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      title: 'Anchor time',
      description: 'A date-time anchor to base the recurring period on.',
    }),
  },
  { description: 'Recurring period with an interval and an anchor.' },
)

export const BillingWorkflowCollectionAlignmentAnchoredSchema = t.Object(
  {
    type: t.Literal('anchored', { description: 'The type of alignment.' }),
    recurringPeriod: RecurringPeriodV2Schema,
  },
  {
    description:
      'BillingWorkflowCollectionAlignmentAnchored specifies the alignment for collecting the pending line items\ninto an invoice.',
  },
)

export const BillingWorkflowCollectionAlignmentSchema = t.Union(
  [
    BillingWorkflowCollectionAlignmentSubscriptionSchema,
    BillingWorkflowCollectionAlignmentAnchoredSchema,
  ],
  {
    description:
      'The alignment for collecting the pending line items into an invoice.\n\nDefaults to subscription, which means that we are to create a new invoice every time the\na subscription period starts (for in advance items) or ends (for in arrears items).',
  },
)

export const BillingWorkflowCollectionSettingsSchema = t.Object(
  {
    alignment: t.Optional(BillingWorkflowCollectionAlignmentSchema),
    interval: t.Optional(
      t.String({
        example: 'P1D',
        description:
          'This grace period can be used to delay the collection of the pending line items specified in\nalignment.\n\nThis is useful, in case of multiple subscriptions having slightly different billing periods.',
        default: 'PT1H',
      }),
    ),
  },
  {
    description:
      'Workflow collection specifies how to collect the pending line items for an invoice',
  },
)

export const BillingWorkflowInvoicingSubscriptionEndProrationModeSchema = t.UnionEnum(
  ['bill_full_period', 'bill_actual_period'],
  { description: 'Billing workflow subscription end proration mode.', default: undefined },
)

export const BillingWorkflowInvoicingSettingsSchema = t.Object(
  {
    autoAdvance: t.Optional(
      t.Boolean({
        description: 'Whether to automatically issue the invoice after the draftPeriod has passed.',
        default: true,
      }),
    ),
    draftPeriod: t.Optional(
      t.String({
        example: 'P1D',
        description: 'The period for the invoice to be kept in draft status for manual reviews.',
        default: 'P0D',
      }),
    ),
    dueAfter: t.Optional(
      t.String({
        example: 'P30D',
        description:
          "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
        default: 'P30D',
      }),
    ),
    progressiveBilling: t.Optional(
      t.Boolean({
        description: 'Should progressive billing be allowed for this workflow?',
        default: true,
      }),
    ),
    subscriptionEndProrationMode: t.Optional(
      BillingWorkflowInvoicingSubscriptionEndProrationModeSchema,
    ),
    defaultTaxConfig: t.Optional(TaxConfigSchema),
  },
  {
    title: 'Workflow invoice settings',
    description:
      'BillingWorkflowInvoicingSettings represents the invoice settings for a billing workflow',
  },
)

export const CollectionMethodSchema = t.UnionEnum(['charge_automatically', 'send_invoice'], {
  title: 'Collection method',
  description:
    'CollectionMethod specifies how the invoice should be collected (automatic vs manual)',
  default: undefined,
})

export const BillingWorkflowPaymentSettingsSchema = t.Object(
  { collectionMethod: t.Optional(CollectionMethodSchema) },
  {
    title: 'Workflow payment settings',
    description:
      'BillingWorkflowPaymentSettings represents the payment settings for a billing workflow',
  },
)

export const BillingWorkflowTaxSettingsSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Enable automatic tax calculation when tax is supported by the app.\nFor example, with Stripe Invoicing when enabled, tax is calculated via Stripe Tax.',
        default: true,
      }),
    ),
    enforced: t.Optional(
      t.Boolean({
        description:
          'Enforce tax calculation when tax is supported by the app.\nWhen enabled, OpenMeter will not allow to create an invoice without tax calculation.\nEnforcement is different per apps, for example, Stripe app requires customer\nto have a tax location when starting a paid subscription.',
        default: false,
      }),
    ),
  },
  {
    title: 'Workflow tax settings',
    description: 'BillingWorkflowTaxSettings represents the tax settings for a billing workflow',
  },
)

export const BillingWorkflowSchema = t.Object(
  {
    collection: t.Optional(BillingWorkflowCollectionSettingsSchema),
    invoicing: t.Optional(BillingWorkflowInvoicingSettingsSchema),
    payment: t.Optional(BillingWorkflowPaymentSettingsSchema),
    tax: t.Optional(BillingWorkflowTaxSettingsSchema),
  },
  { description: 'BillingWorkflow represents the settings for a billing workflow.' },
)

export const BillingProfileAppsSchema = t.Object(
  { tax: t.Readonly(AppSchema), invoicing: t.Readonly(AppSchema), payment: t.Readonly(AppSchema) },
  { description: 'BillingProfileApps represents the applications used by a billing profile' },
)

export const BillingProfileAppReferencesSchema = t.Object(
  {
    tax: t.Readonly(AppReferenceSchema),
    invoicing: t.Readonly(AppReferenceSchema),
    payment: t.Readonly(AppReferenceSchema),
  },
  {
    description:
      'BillingProfileAppReferences represents the references (id, type) to the apps used by a billing profile',
  },
)

export const BillingProfileAppsOrReferenceSchema = t.Union(
  [BillingProfileAppsSchema, BillingProfileAppReferencesSchema],
  {
    description:
      'ProfileAppsOrReference represents the union of ProfileApps and ProfileAppReferences\nfor a billing profile.',
  },
)

export const BillingCustomerProfileSchema = t.Object(
  {
    supplier: t.Readonly(BillingPartySchema),
    workflow: t.Readonly(BillingWorkflowSchema),
    apps: t.Readonly(BillingProfileAppsOrReferenceSchema),
  },
  {
    description:
      'Customer specific merged profile.\n\nThis profile is calculated from the customer override and the billing profile it references or the default.\n\nThus this does not have any kind of resource fields, only the calculated values.',
  },
)

export const BillingDiscountMetadataSchema = t.Object(
  {
    correlationId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      }),
    ),
  },
  { description: 'Billing specific fields for product catalog discounts.' },
)

export const BillingDiscountPercentageSchema = t.Object(
  {
    percentage: PercentageSchema,
    correlationId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      }),
    ),
  },
  { description: 'A percentage discount.' },
)

export const DiscountReasonMaximumSpendSchema = t.Object(
  { type: t.Literal('maximum_spend') },
  { description: 'The reason for the discount is a maximum spend.' },
)

export const DiscountReasonRatecardPercentageSchema = t.Object(
  {
    type: t.Literal('ratecard_percentage'),
    percentage: PercentageSchema,
    correlationId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      }),
    ),
  },
  { description: 'The reason for the discount is a ratecard percentage.' },
)

export const DiscountReasonRatecardUsageSchema = t.Object(
  {
    type: t.Literal('ratecard_usage'),
    quantity: NumericSchema,
    correlationId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      }),
    ),
  },
  { description: 'The reason for the discount is a ratecard usage.' },
)

export const BillingDiscountReasonSchema = t.Union(
  [
    DiscountReasonMaximumSpendSchema,
    DiscountReasonRatecardPercentageSchema,
    DiscountReasonRatecardUsageSchema,
  ],
  { description: 'The reason for the discount.' },
)

export const BillingDiscountUsageSchema = t.Object(
  {
    quantity: NumericSchema,
    correlationId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'Correlation ID for the discount.\n\nThis is used to link discounts across different invoices (progressive billing use case).\n\nIf not provided, the invoicing engine will auto-generate one. When editing an invoice line,\nplease make sure to keep the same correlation ID of the discount or in progressive billing\nsetups the discount amounts might be incorrect.',
      }),
    ),
  },
  { description: 'A usage discount.' },
)

export const BillingDiscountsSchema = t.Object(
  {
    percentage: t.Optional(BillingDiscountPercentageSchema),
    usage: t.Optional(BillingDiscountUsageSchema),
  },
  { description: 'A discount by type.' },
)

export const CustomerUsageAttributionSchema = t.Object(
  {
    subjectKeys: t.Array(
      t.String({
        minLength: 1,
        description: 'SubjectKey is a key that is used to identify a subject.',
      }),
      {
        minItems: 0,
        title: 'SubjectKeys',
        description:
          'The subjects that are attributed to the customer.\nCan be empty when no subjects are associated with the customer.',
      },
    ),
  },
  {
    description:
      'Mapping to attribute metered usage to the customer.\nOne customer can have zero or more subjects,\nbut one subject can only belong to one customer.',
  },
)

export const BillingInvoiceCustomerExtendedDetailsSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'Unique identifier for the party (if available)', readOnly: true }),
    ),
    key: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Key',
        description: 'An optional unique key of the party (if available)',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Legal name or representation of the organization.' }),
    ),
    taxId: t.Optional(BillingPartyTaxIdentitySchema),
    addresses: t.Optional(
      t.Array(AddressSchema, {
        maxItems: 1,
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
    ),
    usageAttribution: CustomerUsageAttributionSchema,
  },
  {
    description:
      'BillingInvoiceCustomerExtendedDetails is a collection of fields that are used to extend the billing party details for invoices.\n\nThese fields contain the OpenMeter specific details for the customer, that are not strictly required for the invoice itself.',
  },
)

export const BillingPartyReplaceUpdateSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Key',
        description: 'An optional unique key of the party (if available)',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Legal name or representation of the organization.' }),
    ),
    taxId: t.Optional(BillingPartyTaxIdentitySchema),
    addresses: t.Optional(
      t.Array(AddressSchema, {
        maxItems: 1,
        description: 'Regular post addresses for where information should be sent if needed.',
      }),
    ),
  },
  { description: 'Resource update operation model.' },
)

export const BillingProfileSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    supplier: BillingPartySchema,
    workflow: t.Readonly(BillingWorkflowSchema),
    apps: t.Readonly(BillingProfileAppsOrReferenceSchema),
    default: t.Boolean({ description: 'Is this the default profile?' }),
  },
  { description: 'BillingProfile represents a billing profile' },
)

export const BillingProfileAppsCreateSchema = t.Object(
  {
    tax: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The tax app used for this workflow',
    }),
    invoicing: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The invoicing app used for this workflow',
    }),
    payment: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The payment app used for this workflow',
    }),
  },
  {
    description:
      "BillingProfileAppsCreate represents the input for creating a billing profile's apps",
  },
)

export const BillingWorkflowCreateSchema = t.Object(
  {
    collection: t.Optional(BillingWorkflowCollectionSettingsSchema),
    invoicing: t.Optional(BillingWorkflowInvoicingSettingsSchema),
    payment: t.Optional(BillingWorkflowPaymentSettingsSchema),
    tax: t.Optional(BillingWorkflowTaxSettingsSchema),
  },
  { description: 'Resource create operation model.' },
)

export const BillingProfileCreateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    supplier: BillingPartySchema,
    default: t.Boolean({ description: 'Is this the default profile?' }),
    workflow: BillingWorkflowCreateSchema,
    apps: BillingProfileAppsCreateSchema,
  },
  { description: 'BillingProfileCreate represents the input for creating a billing profile' },
)

export const BillingProfileCustomerOverrideSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    billingProfileId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'The billing profile this override is associated with.\n\nIf empty the default profile is looked up dynamically.',
      }),
    ),
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The customer id this override is associated with.',
    }),
  },
  { description: 'Customer override values.' },
)

export const BillingProfileCustomerOverrideCreateSchema = t.Object(
  {
    billingProfileId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
      }),
    ),
  },
  { description: 'Payload for creating a new or updating an existing customer override.' },
)

export const BillingProfileCustomerOverrideExpandSchema = t.UnionEnum(['apps', 'customer'], {
  description: 'CustomerOverrideExpand specifies the parts of the profile to expand.',
  default: undefined,
})

export const BillingProfileCustomerOverrideOrderBySchema = t.UnionEnum(
  ['customerId', 'customerName', 'customerKey', 'customerPrimaryEmail', 'customerCreatedAt'],
  { description: 'Order by options for customers.', default: undefined },
)

export const SubscriptionStatusSchema = t.UnionEnum(
  ['active', 'inactive', 'canceled', 'scheduled'],
  { description: 'Subscription status.', default: undefined },
)

export const PlanReferenceSchema = t.Object(
  {
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The plan ID.',
    }),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The plan key.',
    }),
    version: t.Integer({ maximum: 9007199254740991, description: 'The plan version.' }),
  },
  { description: 'References an exact plan.' },
)

export const SubscriptionCostBasisModeSchema = t.UnionEnum(['dynamic', 'pinned'], {
  description: 'Controls how custom-currency cost bases are selected for the subscription.',
  default: undefined,
})

export const SubscriptionCostBasisPinSchema = t.Object(
  {
    customCurrencyId: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'The managed custom currency ID.',
        readOnly: true,
      }),
    ),
    invoiceCurrency: t.Readonly(CurrencyCodeSchema),
    costBasisId: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'The pinned cost basis resource ID.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A cost basis pinned to a custom-currency pair for the subscription.' },
)

export const ProRatingModeSchema = t.Literal('prorate_prices', {
  description: 'Pro-rating mode options for handling billing period changes.',
})

export const ProRatingConfigSchema = t.Object(
  {
    enabled: t.Boolean({
      title: 'Enable pro-rating',
      description: 'Whether pro-rating is enabled for this plan.',
      default: true,
    }),
    mode: ProRatingModeSchema,
  },
  { description: 'Configuration for pro-rating behavior.' },
)

export const BillingSettlementModeSchema = t.UnionEnum(['credit_then_invoice', 'credit_only'], {
  description:
    'The settlement mode of a plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced. This is the default and most common settlement mode.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.',
  default: undefined,
})

export const SubscriptionSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    alignment: t.Optional(AlignmentSchema),
    status: t.Readonly(SubscriptionStatusSchema),
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The customer ID of the subscription.',
    }),
    plan: t.Optional(PlanReferenceSchema),
    currency: CurrencyCodeSchema,
    costBasisMode: t.Readonly(SubscriptionCostBasisModeSchema),
    costBasisPins: t.Readonly(
      t.Array(SubscriptionCostBasisPinSchema, {
        title: 'Pinned cost bases',
        description: 'Cost bases pinned to custom-currency pairs for this subscription.',
        readOnly: true,
      }),
    ),
    billingCadence: t.Readonly(
      t.String({
        format: 'duration',
        example: 'P1M',
        title: 'Billing cadence',
        description:
          'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        readOnly: true,
      }),
    ),
    proRatingConfig: t.ReadonlyOptional(ProRatingConfigSchema),
    billingAnchor: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Billing anchor',
        description: 'The normalizedbilling anchor of the subscription.',
        readOnly: true,
      }),
    ),
    billingStartsAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Billing starts at',
        description:
          'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
        readOnly: true,
      }),
    ),
    settlementMode: t.Readonly(BillingSettlementModeSchema),
  },
  { description: 'Subscription is an exact subscription instance.' },
)

export const CustomerSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    key: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Key',
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      }),
    ),
    usageAttribution: t.Optional(CustomerUsageAttributionSchema),
    primaryEmail: t.Optional(
      t.String({
        title: 'Primary Email',
        description: 'The primary email address of the customer.',
      }),
    ),
    currency: t.Optional(CurrencyCodeSchema),
    billingAddress: t.Optional(AddressSchema),
    currentSubscriptionId: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'Current Subscription ID',
        description: 'The ID of the Subscription if the customer has one.',
        readOnly: true,
      }),
    ),
    subscriptions: t.ReadonlyOptional(
      t.Array(SubscriptionSchema, {
        title: 'Subscriptions',
        description:
          'The subscriptions of the customer.\nOnly with the `subscriptions` expand option.',
        readOnly: true,
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
  },
  {
    example: {
      id: '01G65Z755AFWAKHE12NY0CQ9FH',
      name: 'ACME Inc.',
      usageAttribution: { subjectKeys: ['my_subject_key'] },
      createdAt: '2024-01-01T01:01:01.001Z',
      updatedAt: '2024-01-01T01:01:01.001Z',
    },
    description: 'A customer object.',
  },
)

export const BillingProfileCustomerOverrideWithDetailsSchema = t.Object(
  {
    customerOverride: t.Optional(BillingProfileCustomerOverrideSchema),
    baseBillingProfileId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description:
        'The billing profile the customerProfile is associated with at the time of query.\n\ncustomerOverride contains the explicit mapping set in the customer override object. If that is\nempty, then the baseBillingProfileId is the default profile.',
    }),
    customerProfile: t.Optional(BillingCustomerProfileSchema),
    customer: t.Optional(CustomerSchema),
  },
  { description: 'Customer specific workflow overrides.' },
)

export const BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(BillingProfileCustomerOverrideWithDetailsSchema, {
      description: 'The items in the current page.',
    }),
  },
  { description: 'Paginated response' },
)

export const BillingProfileCustomerWorkflowOverrideSchema = t.Object(
  {
    collection: t.Optional(BillingWorkflowCollectionSettingsSchema),
    invoicing: t.Optional(BillingWorkflowInvoicingSettingsSchema),
    payment: t.Optional(BillingWorkflowPaymentSettingsSchema),
    tax: t.Optional(BillingWorkflowTaxSettingsSchema),
    taxApp: t.Readonly(AppReadOrCreateOrUpdateOrDeleteOrQuerySchema),
    invoicingApp: t.Readonly(AppReadOrCreateOrUpdateOrDeleteOrQuerySchema),
    paymentApp: t.Readonly(AppReadOrCreateOrUpdateOrDeleteOrQuerySchema),
  },
  { description: 'Customer specific workflow overrides.' },
)

export const BillingProfileExpandSchema = t.Literal('apps', {
  description: 'BillingProfileExpand details what profile fields to expand',
})

export const BillingProfileOrderBySchema = t.UnionEnum(
  ['createdAt', 'updatedAt', 'default', 'name'],
  {
    description: 'BillingProfileOrderBy specifies the ordering options for profiles',
    default: undefined,
  },
)

export const BillingProfilePaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(BillingProfileSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const BillingProfileReplaceUpdateWithWorkflowSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    supplier: BillingPartySchema,
    default: t.Boolean({ description: 'Is this the default profile?' }),
    workflow: BillingWorkflowSchema,
  },
  {
    description:
      'BillingProfileReplaceUpdate represents the input for updating a billing profile\n\nThe apps field cannot be updated directly, if an app change is desired a new\nprofile should be created.',
  },
)

export const BillingWorkflowAppReferenceTypeSchema = t.UnionEnum(['app_id', 'app_type'], {
  description: 'App reference type specifies the type of reference inside an app reference',
  default: undefined,
})

export const BillingWorkflowLineResolutionSchema = t.UnionEnum(['day', 'period'], {
  title: 'Item resolution',
  description:
    'BillingWorkflowLineResolution specifies how the line items should be resolved in the invoice',
  default: undefined,
})

export const CheckoutSessionCustomTextAfterSubmitParamsSchema = t.Object(
  {
    afterSubmit: t.Optional(
      t.Object(
        { message: t.Optional(t.String({ maxLength: 1200 })) },
        {
          description:
            'Custom text that should be displayed after the payment confirmation button.',
        },
      ),
    ),
    shippingAddress: t.Optional(
      t.Object(
        { message: t.Optional(t.String({ maxLength: 1200 })) },
        {
          description:
            'Custom text that should be displayed alongside shipping address collection.',
        },
      ),
    ),
    submit: t.Optional(
      t.Object(
        { message: t.Optional(t.String({ maxLength: 1200 })) },
        {
          description:
            'Custom text that should be displayed alongside the payment confirmation button.',
        },
      ),
    ),
    termsOfServiceAcceptance: t.Optional(
      t.Object(
        { message: t.Optional(t.String({ maxLength: 1200 })) },
        {
          description:
            'Custom text that should be displayed in place of the default terms of service agreement text.',
        },
      ),
    ),
  },
  { description: 'Stripe CheckoutSession.custom_text' },
)

export const CheckoutSessionUIModeSchema = t.UnionEnum(['embedded', 'hosted'], {
  description: 'Stripe CheckoutSession.ui_mode',
  default: undefined,
})

export const ClientAppStartResponseSchema = t.Object(
  { url: t.String({ description: 'The URL to start the OAuth2 authorization code grant flow.' }) },
  { description: 'Response from the client app (OpenMeter backend) to start the OAuth2 flow.' },
)

export const ConflictProblemResponseSchema = UnexpectedProblemResponseSchema

export const CreateCheckoutSessionTaxIdCollectionRequiredSchema = t.UnionEnum(
  ['if_supported', 'never'],
  { description: 'Create Stripe checkout session tax ID collection required.', default: undefined },
)

export const CreateCheckoutSessionTaxIdCollectionSchema = t.Object(
  {
    enabled: t.Boolean({
      description: 'Enable tax ID collection during checkout. Defaults to false.',
    }),
    required: t.Optional(CreateCheckoutSessionTaxIdCollectionRequiredSchema),
  },
  { description: 'Create Stripe checkout session tax ID collection.' },
)

export const CreateStripeCheckoutSessionBillingAddressCollectionSchema = t.UnionEnum(
  ['auto', 'required'],
  {
    description: 'Specify whether Checkout should collect the customer’s billing address.',
    default: undefined,
  },
)

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema =
  t.UnionEnum(['auto', 'hidden'], {
    description: 'Create Stripe checkout session consent collection agreement position.',
    default: undefined,
  })

export const CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema =
  t.Object(
    {
      position: t.Optional(
        CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementPositionSchema,
      ),
    },
    { description: 'Create Stripe checkout session payment method reuse agreement.' },
  )

export const CreateStripeCheckoutSessionConsentCollectionPromotionsSchema = t.UnionEnum(
  ['auto', 'none'],
  {
    description: 'Create Stripe checkout session consent collection promotions.',
    default: undefined,
  },
)

export const CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema = t.UnionEnum(
  ['none', 'required'],
  {
    description: 'Create Stripe checkout session consent collection terms of service.',
    default: undefined,
  },
)

export const CreateStripeCheckoutSessionConsentCollectionSchema = t.Object(
  {
    paymentMethodReuseAgreement: t.Optional(
      CreateStripeCheckoutSessionConsentCollectionPaymentMethodReuseAgreementSchema,
    ),
    promotions: t.Optional(CreateStripeCheckoutSessionConsentCollectionPromotionsSchema),
    termsOfService: t.Optional(CreateStripeCheckoutSessionConsentCollectionTermsOfServiceSchema),
  },
  {
    description:
      'Configure fields for the Checkout Session to gather active consent from customers.',
  },
)

export const CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema = t.UnionEnum(
  ['auto', 'never'],
  { description: 'Create Stripe checkout session customer update behavior.', default: undefined },
)

export const CreateStripeCheckoutSessionCustomerUpdateSchema = t.Object(
  {
    address: t.Optional(CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema),
    name: t.Optional(CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema),
    shipping: t.Optional(CreateStripeCheckoutSessionCustomerUpdateBehaviorSchema),
  },
  { description: 'Controls what fields on Customer can be updated by the Checkout Session.' },
)

export const CreateStripeCheckoutSessionRedirectOnCompletionSchema = t.UnionEnum(
  ['always', 'if_required', 'never'],
  { description: 'Create Stripe checkout session redirect on completion.', default: undefined },
)

export const CustomerIdSchema = t.Object(
  {
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
    }),
  },
  { description: 'Create Stripe checkout session with customer ID.' },
)

export const CustomerKeySchema = t.Object(
  { key: t.String() },
  { description: 'Create Stripe checkout session with customer key.' },
)

export const CustomerCreateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    key: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Key',
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      }),
    ),
    usageAttribution: t.Optional(CustomerUsageAttributionSchema),
    primaryEmail: t.Optional(
      t.String({
        title: 'Primary Email',
        description: 'The primary email address of the customer.',
      }),
    ),
    currency: t.Optional(CurrencyCodeSchema),
    billingAddress: t.Optional(AddressSchema),
  },
  { description: 'Resource create operation model.' },
)

export const CreateStripeCheckoutSessionRequestOptionsSchema = t.Object(
  {
    billingAddressCollection: t.Optional(CreateStripeCheckoutSessionBillingAddressCollectionSchema),
    cancelURL: t.Optional(
      t.String({
        description:
          'If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website.\nThis parameter is not allowed if ui_mode is embedded.',
      }),
    ),
    clientReferenceID: t.Optional(
      t.String({
        description:
          'A unique string to reference the Checkout Session. This can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
      }),
    ),
    customerUpdate: t.Optional(CreateStripeCheckoutSessionCustomerUpdateSchema),
    consentCollection: t.Optional(CreateStripeCheckoutSessionConsentCollectionSchema),
    currency: t.Optional(CurrencyCodeSchema),
    customText: t.Optional(CheckoutSessionCustomTextAfterSubmitParamsSchema),
    expiresAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The Epoch time in seconds at which the Checkout Session will expire.\nIt can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.',
      }),
    ),
    locale: t.Optional(t.String()),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Set of key-value pairs that you can attach to an object.\nThis can be useful for storing additional information about the object in a structured format.\nIndividual keys can be unset by posting an empty value to them.\nAll keys can be unset by posting an empty value to metadata.',
      }),
    ),
    returnURL: t.Optional(
      t.String({
        description:
          'The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method’s app or site.\nThis parameter is required if ui_mode is embedded and redirect-based payment methods are enabled on the session.',
      }),
    ),
    successURL: t.Optional(
      t.String({
        description:
          'The URL to which Stripe should send customers when payment or setup is complete.\nThis parameter is not allowed if ui_mode is embedded.\nIf you’d like to use information from the successful Checkout Session on your page, read the guide on customizing your success page:\nhttps://docs.stripe.com/payments/checkout/custom-success-page',
      }),
    ),
    uiMode: t.Optional(CheckoutSessionUIModeSchema),
    paymentMethodTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of the types of payment methods (e.g., card) this Checkout Session can accept.',
      }),
    ),
    redirectOnCompletion: t.Optional(CreateStripeCheckoutSessionRedirectOnCompletionSchema),
    taxIdCollection: t.Optional(CreateCheckoutSessionTaxIdCollectionSchema),
  },
  {
    description:
      'Create Stripe checkout session options\nSee https://docs.stripe.com/api/checkout/sessions/create',
  },
)

export const CreateStripeCheckoutSessionRequestSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'If not provided, the default Stripe app is used if any.',
      }),
    ),
    customer: t.Union([CustomerIdSchema, CustomerKeySchema, CustomerCreateSchema], {
      description:
        'Provide a customer ID or key to use an existing OpenMeter customer.\nor provide a customer object to create a new customer.',
    }),
    stripeCustomerId: t.Optional(
      t.String({
        description:
          "Stripe customer ID.\nIf not provided OpenMeter creates a new Stripe customer or\nuses the OpenMeter customer's default Stripe customer ID.",
      }),
    ),
    options: CreateStripeCheckoutSessionRequestOptionsSchema,
  },
  {
    example: {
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
    description: 'Create Stripe checkout session request.',
  },
)

export const StripeCheckoutSessionModeSchema = t.Literal('setup', {
  description: 'Stripe CheckoutSession.mode',
})

export const CreateStripeCheckoutSessionResultSchema = t.Object(
  {
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The OpenMeter customer ID.',
    }),
    stripeCustomerId: t.String({ description: 'The Stripe customer ID.' }),
    sessionId: t.String({ description: 'The checkout session ID.' }),
    setupIntentId: t.String({ description: 'The checkout session setup intent ID.' }),
    clientSecret: t.Optional(
      t.String({
        description:
          'The client secret of the checkout session.\nThis can be used to initialize Stripe.js for your client-side implementation.',
      }),
    ),
    clientReferenceId: t.Optional(
      t.String({
        description:
          'A unique string to reference the Checkout Session.\nThis can be a customer ID, a cart ID, or similar, and can be used to reconcile the session with your internal systems.',
      }),
    ),
    customerEmail: t.Optional(
      t.String({ description: "Customer's email address provided to Stripe." }),
    ),
    currency: t.Optional(CurrencyCodeSchema),
    createdAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'Timestamp at which the checkout session was created.',
    }),
    expiresAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'Timestamp at which the checkout session will expire.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of key-value pairs attached to the checkout session.',
      }),
    ),
    status: t.Optional(t.String({ description: 'The status of the checkout session.' })),
    url: t.Optional(t.String({ description: 'URL to show the checkout session.' })),
    mode: StripeCheckoutSessionModeSchema,
    cancelURL: t.Optional(t.String({ description: 'Cancel URL.' })),
    successURL: t.Optional(t.String({ description: 'Success URL.' })),
    returnURL: t.Optional(t.String({ description: 'Return URL.' })),
  },
  { description: 'Create Stripe Checkout Session response.' },
)

export const CreateStripeCustomerPortalSessionParamsSchema = t.Object(
  {
    configurationId: t.Optional(
      t.String({
        title: 'Configuration',
        description:
          'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
      }),
    ),
    locale: t.Optional(
      t.String({
        title: 'Locale',
        description:
          'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
      }),
    ),
    returnUrl: t.Optional(
      t.String({
        title: 'ReturnUrl',
        description:
          'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
      }),
    ),
  },
  { description: 'Stripe customer portal request params.' },
)

export const InvoiceNumberSchema = t.String({
  minLength: 1,
  maxLength: 256,
  example: 'INV-2024-01-01-01',
  description:
    'InvoiceNumber is a unique identifier for the invoice, generated by the\ninvoicing app.\n\nThe uniqueness depends on a lot of factors:\n- app setting (unique per app or unique per customer)\n- multiple app scenarios (multiple apps generating invoices with the same prefix)',
})

export const InvoiceDocumentRefTypeSchema = t.Literal('credit_note_original_invoice', {
  description: 'InvoiceDocumentRefType defines the type of document that is being referenced.',
})

export const InvoiceGenericDocumentRefSchema = t.Object(
  {
    type: t.Readonly(InvoiceDocumentRefTypeSchema),
    reason: t.ReadonlyOptional(
      t.String({
        description:
          'Human readable description on why this reference is here or needs to be used.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'Additional details about the document.', readOnly: true }),
    ),
  },
  {
    title:
      "InvoiceGenericDocumentRef is used to describe an existing document or a specific part of it's contents.",
    description:
      'Omitted fields:\nperiod: Tax period in which the referred document had an effect required by some tax regimes and formats.\nstamps: Seals of approval from other organisations that may need to be listed.\next: \tExtensions for additional codes that may be required.',
  },
)

export const CreditNoteOriginalInvoiceRefSchema = InvoiceGenericDocumentRefSchema

export const CurrencySchema = t.Object(
  {
    code: CurrencyCodeSchema,
    name: t.String({ description: 'The currency name.' }),
    symbol: t.String({ description: 'The currency symbol.' }),
    subunits: t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Subunit of the currency.',
    }),
  },
  { description: 'Currency describes a currency supported by OpenMeter.' },
)

export const CurrencyCodeOrCustomSchema = t.String({
  minLength: 3,
  maxLength: 24,
  description: 'Fiat or managed custom currency code.',
})

export const CustomInvoicingCustomerAppDataSchema = t.Object(
  {
    app: t.ReadonlyOptional(CustomInvoicingAppSchema),
    id: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'App ID',
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
      }),
    ),
    type: t.Literal('custom_invoicing', { title: 'App Type', description: 'The app name.' }),
    metadata: t.Optional(MetadataSchema),
  },
  { description: 'Custom Invoicing Customer App Data.' },
)

export const CustomInvoicingLineExternalIdMappingSchema = t.Object(
  {
    lineId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The line ID.',
    }),
    externalId: t.String({ description: "The external ID (e.g. custom invoicing system's ID)." }),
  },
  { description: 'Mapping between lines and external IDs.' },
)

export const CustomInvoicingLineDiscountExternalIdMappingSchema = t.Object(
  {
    lineDiscountId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The line discount ID.',
    }),
    externalId: t.String({ description: "The external ID (e.g. custom invoicing system's ID)." }),
  },
  { description: 'Mapping between line discounts and external IDs.' },
)

export const CustomInvoicingSyncResultSchema = t.Object(
  {
    invoiceNumber: t.Optional(InvoiceNumberSchema),
    externalId: t.Optional(
      t.String({
        description: "If set the invoice's invoicing external ID will be set to this value.",
      }),
    ),
    lineExternalIds: t.Optional(
      t.Array(CustomInvoicingLineExternalIdMappingSchema, {
        description:
          "If set the invoice's line external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
      }),
    ),
    lineDiscountExternalIds: t.Optional(
      t.Array(CustomInvoicingLineDiscountExternalIdMappingSchema, {
        description:
          "If set the invoice's line discount external IDs will be set to this value.\n\nThis can be used to reference the external system's entities in the\ninvoice.",
      }),
    ),
  },
  {
    description:
      "Information to synchronize the invoice.\n\nCan be used to store external app's IDs on the invoice or lines.",
  },
)

export const CustomInvoicingDraftSynchronizedRequestSchema = t.Object(
  { invoicing: t.Optional(CustomInvoicingSyncResultSchema) },
  { description: 'Information to finalize the draft details of an invoice.' },
)

export const CustomInvoicingFinalizedInvoicingRequestSchema = t.Object(
  {
    invoiceNumber: t.Optional(InvoiceNumberSchema),
    sentToCustomerAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: "If set the invoice's sent to customer at will be set to this value.",
      }),
    ),
  },
  { description: 'Information to finalize the invoicing details of an invoice.' },
)

export const CustomInvoicingFinalizedPaymentRequestSchema = t.Object(
  {
    externalId: t.Optional(
      t.String({
        description: "If set the invoice's payment external ID will be set to this value.",
      }),
    ),
  },
  { description: 'Information to finalize the payment details of an invoice.' },
)

export const CustomInvoicingFinalizedRequestSchema = t.Object(
  {
    invoicing: t.Optional(CustomInvoicingFinalizedInvoicingRequestSchema),
    payment: t.Optional(CustomInvoicingFinalizedPaymentRequestSchema),
  },
  {
    description:
      'Information to finalize the invoice.\n\nIf invoicing.invoiceNumber is not set, then a new invoice number will be generated (INV- prefix).',
  },
)

export const CustomInvoicingPaymentTriggerSchema = t.UnionEnum(
  ['paid', 'payment_failed', 'payment_uncollectible', 'payment_overdue', 'action_required', 'void'],
  { description: 'Payment trigger to execute on a finalized invoice.', default: undefined },
)

export const CustomInvoicingUpdatePaymentStatusRequestSchema = t.Object(
  { trigger: CustomInvoicingPaymentTriggerSchema },
  {
    description:
      "Update payment status request.\n\nCan be used to manipulate invoice's payment status (when custominvoicing app is being used).",
  },
)

export const PlanPhaseSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'Key',
      description: 'A semi-unique identifier for the resource.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    duration: t.Union([
      t.String({
        format: 'duration',
        example: 'P1Y',
        title: 'Duration',
        description: 'The duration of the phase.',
      }),
      t.Null(),
    ]),
    rateCards: t.Array(RateCardSchema, {
      title: 'Rate cards',
      description: 'The rate cards of the plan.',
    }),
  },
  {
    description:
      "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.",
  },
)

export const CustomPlanInputSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    alignment: t.Optional(AlignmentSchema),
    currency: CurrencyCodeSchema,
    billingCadence: t.String({
      format: 'duration',
      example: 'P1M',
      title: 'Billing cadence',
      description:
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    }),
    proRatingConfig: t.Optional(ProRatingConfigSchema),
    settlementMode: t.Optional(BillingSettlementModeSchema),
    phases: t.Array(PlanPhaseSchema, {
      minItems: 1,
      title: 'Plan phases',
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
  },
  { description: 'The template for omitting properties.' },
)

export const SubscriptionTimingEnumSchema = t.UnionEnum(['immediate', 'next_billing_cycle'], {
  description:
    'Subscription edit timing.\nWhen immediate, the requested changes take effect immediately.\nWhen nextBillingCycle, the requested changes take effect at the next billing cycle.',
  default: undefined,
})

export const SubscriptionTimingSchema = t.Union(
  [
    SubscriptionTimingEnumSchema,
    t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description:
        '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
    }),
  ],
  {
    description:
      'Subscription edit timing defined when the changes should take effect.\nIf the provided configuration is not supported by the subscription, an error will be returned.',
  },
)

export const CustomSubscriptionChangeSchema = t.Object(
  {
    timing: SubscriptionTimingSchema,
    billingAnchor: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
      }),
    ),
    costBasisMode: t.Optional(SubscriptionCostBasisModeSchema),
    customPlan: CustomPlanInputSchema,
  },
  { description: 'Change a custom subscription.' },
)

export const CustomSubscriptionCreateSchema = t.Object(
  {
    costBasisMode: t.Optional(SubscriptionCostBasisModeSchema),
    customPlan: CustomPlanInputSchema,
    timing: t.Optional(SubscriptionTimingSchema),
    customerId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
      }),
    ),
    customerKey: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description: 'The key of the customer. Provide either the key or ID.',
      }),
    ),
    billingAnchor: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
      }),
    ),
    billingStartsAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
      }),
    ),
  },
  { title: 'Create custom', description: 'Create a custom subscription.' },
)

export const EntitlementValueSchema = t.Object(
  {
    hasAccess: t.Readonly(
      t.Boolean({
        example: true,
        description:
          'Whether the subject has access to the feature. Shared accross all entitlement types.',
        readOnly: true,
      }),
    ),
    balance: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
        readOnly: true,
      }),
    ),
    usage: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 50,
        description:
          'Only available for metered entitlements. Returns the total feature usage in the current period.',
        readOnly: true,
      }),
    ),
    overage: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 0,
        description:
          "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
        readOnly: true,
      }),
    ),
    totalAvailableGrantAmount: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
        readOnly: true,
      }),
    ),
    config: t.ReadonlyOptional(
      t.String({
        example: '{ key: "value" }',
        description:
          'Only available for static entitlements. The JSON parsable config of the entitlement.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Entitlements are the core of OpenMeter access management. They define access to features for subjects. Entitlements can be metered, boolean, or static.',
  },
)

export const CustomerAccessSchema = t.Object(
  {
    entitlements: t.Readonly(
      t.Record(t.String(), EntitlementValueSchema, {
        description:
          'Map of entitlements the customer has access to.\nThe key is the feature key, the value is the entitlement value + the entitlement ID.',
        readOnly: true,
      }),
    ),
  },
  { description: 'CustomerAccess describes what features the customer has access to.' },
)

export const StripeCustomerAppDataSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'App ID',
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
      }),
    ),
    type: t.Literal('stripe', { title: 'App Type', description: 'The app name.' }),
    stripeCustomerId: t.String({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: t.Optional(
      t.String({ description: 'The Stripe default payment method ID.' }),
    ),
    app: t.ReadonlyOptional(StripeAppSchema),
  },
  {
    example: { type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' },
    description: 'Stripe Customer App Data.',
  },
)

export const SandboxCustomerAppDataSchema = t.Object(
  {
    app: t.ReadonlyOptional(SandboxAppSchema),
    id: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'App ID',
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
      }),
    ),
    type: t.Literal('sandbox', { title: 'App Type', description: 'The app name.' }),
  },
  { description: 'Sandbox Customer App Data.' },
)

export const CustomerAppDataSchema = t.Union(
  [StripeCustomerAppDataSchema, SandboxCustomerAppDataSchema, CustomInvoicingCustomerAppDataSchema],
  {
    description:
      'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  },
)

export const StripeCustomerAppDataCreateOrUpdateItemSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'App ID',
        description:
          'The app ID.\nIf not provided, it will use the global default for the app type.',
      }),
    ),
    type: t.Literal('stripe', { title: 'App Type', description: 'The app name.' }),
    stripeCustomerId: t.String({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: t.Optional(
      t.String({ description: 'The Stripe default payment method ID.' }),
    ),
  },
  {
    example: { type: 'stripe', stripeCustomerId: 'cus_xxxxxxxxxxxxxx' },
    description: 'Stripe Customer App Data.',
  },
)

export const CustomerAppDataCreateOrUpdateItemSchema = t.Union(
  [
    StripeCustomerAppDataCreateOrUpdateItemSchema,
    SandboxCustomerAppDataSchema,
    CustomInvoicingCustomerAppDataSchema,
  ],
  {
    description:
      'CustomerAppData\nStores the app specific data for the customer.\nOne of: stripe, sandbox, custom_invoicing',
  },
)

export const CustomerAppDataPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(CustomerAppDataSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const CustomerExpandSchema = t.Literal('subscriptions', {
  description: 'CustomerExpand specifies the parts of the customer to expand in the list output.',
})

export const CustomerOrderBySchema = t.UnionEnum(['id', 'name', 'createdAt'], {
  description: 'Order by options for customers.',
  default: undefined,
})

export const CustomerPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(CustomerSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const CustomerReplaceUpdateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    key: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Key',
        description:
          'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
      }),
    ),
    usageAttribution: t.Optional(CustomerUsageAttributionSchema),
    primaryEmail: t.Optional(
      t.String({
        title: 'Primary Email',
        description: 'The primary email address of the customer.',
      }),
    ),
    currency: t.Optional(CurrencyCodeSchema),
    billingAddress: t.Optional(AddressSchema),
  },
  { description: 'Resource update operation model.' },
)

export const CustomerSubscriptionOrderBySchema = t.UnionEnum(['activeFrom', 'activeTo'], {
  description: 'Order by options for customer subscriptions.',
  default: undefined,
})

export const DiscountReasonTypeSchema = t.UnionEnum(
  ['maximum_spend', 'ratecard_percentage', 'ratecard_usage'],
  { description: 'The type of the discount reason.', default: undefined },
)

export const DynamicPriceSchema = t.Object(
  {
    type: t.Literal('dynamic', { description: 'The type of the price.' }),
    multiplier: t.Optional(NumericSchema),
  },
  {
    description:
      "Dynamic price.\n\nThe underlying meter's value is considered the base price in the\ncustomer's currency.\n\nThe rate specifies the markup over the price.",
  },
)

export const EditOpSchema = t.UnionEnum(
  ['add_item', 'remove_item', 'unschedule_edit', 'add_phase', 'remove_phase', 'stretch_phase'],
  { description: 'Enum listing the different operation types.', default: undefined },
)

export const EditSubscriptionAddItemSchema = t.Object(
  { op: t.Literal('add_item'), phaseKey: t.String(), rateCard: RateCardSchema },
  { description: 'Add a new item to a phase.' },
)

export const SubscriptionPhaseCreateSchema = t.Object(
  {
    startAfter: t.Union([
      t.String({
        format: 'duration',
        example: 'P1Y',
        title: 'Start after',
        description:
          'Interval after the subscription starts to transition to the phase.\nWhen null, the phase starts immediately after the subscription starts.',
      }),
      t.Null(),
    ]),
    duration: t.Optional(
      t.String({
        format: 'duration',
        example: 'P1M',
        title: 'Duration',
        description:
          'The intended duration of the new phase.\nDuration is required when the phase will not be the last phase.',
      }),
    ),
    discounts: t.Optional(DiscountsSchema),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A locally unique identifier for the phase.',
    }),
    name: t.String({ description: 'The name of the phase.' }),
    description: t.Optional(t.String({ description: 'The description of the phase.' })),
  },
  { description: 'Subscription phase create input.' },
)

export const EditSubscriptionAddPhaseSchema = t.Object(
  { op: t.Literal('add_phase'), phase: SubscriptionPhaseCreateSchema },
  { description: 'Add a new phase' },
)

export const EditSubscriptionRemoveItemSchema = t.Object(
  { op: t.Literal('remove_item'), phaseKey: t.String(), itemKey: t.String() },
  { description: 'Remove an item from a phase.' },
)

export const RemovePhaseShiftingSchema = t.UnionEnum(['next', 'prev'], {
  description: 'The direction of the phase shift when a phase is removed.',
  default: undefined,
})

export const EditSubscriptionRemovePhaseSchema = t.Object(
  { op: t.Literal('remove_phase'), phaseKey: t.String(), shift: RemovePhaseShiftingSchema },
  { description: 'Remove a phase' },
)

export const EditSubscriptionStretchPhaseSchema = t.Object(
  {
    op: t.Literal('stretch_phase'),
    phaseKey: t.String(),
    extendBy: t.String({ format: 'duration' }),
  },
  { description: 'Stretch a phase' },
)

export const EditSubscriptionUnscheduleEditSchema = t.Object(
  { op: t.Literal('unschedule_edit') },
  { description: 'Unschedules any edits from the current phase.' },
)

export const RecurringPeriodSchema = t.Object(
  {
    interval: RecurringPeriodIntervalSchema,
    anchor: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      title: 'Anchor time',
      description: 'A date-time anchor to base the recurring period on.',
    }),
    intervalISO: t.String({
      format: 'duration',
      description: 'The unit of time for the interval in ISO8601 format.',
    }),
  },
  {
    example: { interval: 'DAY', intervalISO: 'P1D', anchor: '2023-01-01T01:01:01.001Z' },
    description: 'Recurring period with an interval and an anchor.',
    deprecated: true,
  },
)

export const EntitlementMeteredSchema = t.Object(
  {
    type: t.Literal('metered'),
    isSoftLimit: t.Optional(
      t.Boolean({
        title: 'Soft limit',
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    isUnlimited: t.Optional(
      t.Boolean({
        description:
          'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
        default: false,
        deprecated: true,
      }),
    ),
    issueAfterReset: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        title: 'Initial grant amount',
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      }),
    ),
    issueAfterResetPriority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        title: 'Issue grant after reset priority',
        description: 'Defines the grant priority for the default grant.',
        default: 1,
      }),
    ),
    preserveOverageAtReset: t.Optional(
      t.Boolean({
        title: 'Preserve overage at reset',
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    subjectKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'customer-1',
      description:
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    }),
    featureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'example-feature-key',
      description: 'The feature the subject is entitled to use.',
    }),
    featureId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The feature the subject is entitled to use.',
    }),
    lastReset: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time the last reset happened.',
        readOnly: true,
      }),
    ),
    currentUsagePeriod: t.Readonly(PeriodSchema),
    measureUsageFrom: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
        readOnly: true,
      }),
    ),
    usagePeriod: t.Readonly(RecurringPeriodSchema),
  },
  {
    description:
      'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
    deprecated: true,
  },
)

export const EntitlementStaticSchema = t.Object(
  {
    type: t.Literal('static'),
    config: t.String({
      example: '{ "integrations": ["github"] }',
      description:
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
    }),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    subjectKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'customer-1',
      description:
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    }),
    featureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'example-feature-key',
      description: 'The feature the subject is entitled to use.',
    }),
    featureId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The feature the subject is entitled to use.',
    }),
    currentUsagePeriod: t.Optional(PeriodSchema),
    usagePeriod: t.Optional(RecurringPeriodSchema),
  },
  { description: 'A static entitlement.', deprecated: true },
)

export const EntitlementBooleanSchema = t.Object(
  {
    type: t.Literal('boolean'),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    subjectKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'customer-1',
      description:
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    }),
    featureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'example-feature-key',
      description: 'The feature the subject is entitled to use.',
    }),
    featureId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The feature the subject is entitled to use.',
    }),
    currentUsagePeriod: t.Optional(PeriodSchema),
    usagePeriod: t.Optional(RecurringPeriodSchema),
  },
  { description: 'Entitlement template of a boolean entitlement.', deprecated: true },
)

export const EntitlementSchema = t.Union(
  [EntitlementMeteredSchema, EntitlementStaticSchema, EntitlementBooleanSchema],
  {
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
    deprecated: true,
  },
)

export const EntitlementTypeSchema = t.UnionEnum(['metered', 'boolean', 'static'], {
  description: 'Type of the entitlement.',
  deprecated: true,
  default: undefined,
})

export const EntitlementBaseTemplateSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    type: EntitlementTypeSchema,
    subjectKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'customer-1',
      description:
        'The identifier key unique to the subject.\nNOTE: Subjects are being deprecated, please use the new customer APIs.',
    }),
    featureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'example-feature-key',
      description: 'The feature the subject is entitled to use.',
    }),
    featureId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The feature the subject is entitled to use.',
    }),
    currentUsagePeriod: t.Optional(PeriodSchema),
    usagePeriod: t.Optional(RecurringPeriodSchema),
  },
  { description: 'Shared fields of the entitlement templates.' },
)

export const RecurringPeriodCreateInputSchema = t.Object(
  {
    interval: RecurringPeriodIntervalSchema,
    anchor: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Anchor time',
        description: 'A date-time anchor to base the recurring period on.',
      }),
    ),
  },
  {
    example: { interval: 'DAY', anchor: '2023-01-01T01:01:01.001Z' },
    description: 'Recurring period with an interval and an anchor.',
  },
)

export const EntitlementBooleanCreateInputsSchema = t.Object(
  {
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        example: 'example-feature-key',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    featureId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    usagePeriod: t.Optional(RecurringPeriodCreateInputSchema),
    type: t.Literal('boolean'),
  },
  { description: 'Create inputs for boolean entitlement', deprecated: true },
)

export const EntitlementBooleanV2Schema = t.Object(
  {
    type: t.Literal('boolean'),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    featureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'example-feature-key',
      description: 'The feature the subject is entitled to use.',
    }),
    featureId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The feature the subject is entitled to use.',
    }),
    currentUsagePeriod: t.Optional(PeriodSchema),
    usagePeriod: t.Optional(RecurringPeriodSchema),
    customerKey: t.Optional(
      t.String({ example: 'customer-1', description: 'The identifier key unique to the customer' }),
    ),
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The identifier unique to the customer',
    }),
  },
  { description: 'Entitlement template of a boolean entitlement.' },
)

export const MeasureUsageFromPresetSchema = t.UnionEnum(['CURRENT_PERIOD_START', 'NOW'], {
  description: 'Start of measurement options',
  default: undefined,
})

export const MeasureUsageFromTimeSchema = t.Date({
  example: '2023-01-01T01:01:01.001Z',
  description: '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
})

export const MeasureUsageFromSchema = t.Union(
  [MeasureUsageFromPresetSchema, MeasureUsageFromTimeSchema],
  { description: 'Measure usage from' },
)

export const EntitlementMeteredCreateInputsSchema = t.Object(
  {
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        example: 'example-feature-key',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    featureId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    type: t.Literal('metered'),
    isSoftLimit: t.Optional(
      t.Boolean({
        title: 'Soft limit',
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    isUnlimited: t.Optional(
      t.Boolean({
        description:
          'Deprecated, ignored by the backend. Please use isSoftLimit instead; this field will be removed in the future.',
        default: false,
        deprecated: true,
      }),
    ),
    usagePeriod: RecurringPeriodCreateInputSchema,
    measureUsageFrom: t.Optional(MeasureUsageFromSchema),
    issueAfterReset: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        title: 'Initial grant amount',
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
      }),
    ),
    issueAfterResetPriority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        title: 'Issue grant after reset priority',
        description: 'Defines the grant priority for the default grant.',
        default: 1,
      }),
    ),
    preserveOverageAtReset: t.Optional(
      t.Boolean({
        title: 'Preserve overage at reset',
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
  },
  { description: 'Create inpurs for metered entitlement', deprecated: true },
)

export const EntitlementStaticCreateInputsSchema = t.Object(
  {
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        example: 'example-feature-key',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    featureId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    usagePeriod: t.Optional(RecurringPeriodCreateInputSchema),
    type: t.Literal('static'),
    config: t.String({
      example: '{ "integrations": ["github"] }',
      description:
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
    }),
  },
  { description: 'Create inputs for static entitlement', deprecated: true },
)

export const EntitlementCreateInputsSchema = t.Union(
  [
    EntitlementMeteredCreateInputsSchema,
    EntitlementStaticCreateInputsSchema,
    EntitlementBooleanCreateInputsSchema,
  ],
  { description: 'Create inputs for entitlement' },
)

export const EntitlementCreateSharedFieldsSchema = t.Object(
  {
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        example: 'example-feature-key',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    featureId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    usagePeriod: t.Optional(RecurringPeriodCreateInputSchema),
  },
  { description: 'Shared fields for entitlement creation' },
)

export const EntitlementCustomerFieldsSchema = t.Object(
  {
    customerKey: t.Optional(
      t.String({ example: 'customer-1', description: 'The identifier key unique to the customer' }),
    ),
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The identifier unique to the customer',
    }),
  },
  { description: 'Customer fields for entitlements' },
)

export const ExpirationDurationSchema = t.UnionEnum(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR'], {
  description: 'The expiration duration enum',
  default: undefined,
})

export const ExpirationPeriodSchema = t.Object(
  {
    duration: ExpirationDurationSchema,
    count: t.Integer({
      format: 'uint32',
      minimum: 1,
      maximum: 1000,
      example: 12,
      description: 'The number of time units in the expiration period.',
    }),
  },
  { description: 'The grant expiration definition' },
)

export const EntitlementGrantSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    amount: t.Number({
      format: 'double',
      minimum: 0,
      example: 100,
      description: 'The amount to grant. Should be a positive number.',
    }),
    priority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        example: 1,
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
      }),
    ),
    effectiveAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description:
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
    }),
    expiration: ExpirationPeriodSchema,
    maxRolloverAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        default: 0,
      }),
    ),
    minRolloverAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        default: 0,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    entitlementId: t.Readonly(
      t.String({
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'The unique entitlement ULID that the grant is associated with.',
        readOnly: true,
      }),
    ),
    nextRecurrence: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The next time the grant will recurr.',
      }),
    ),
    expiresAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time the grant expires.',
        readOnly: true,
      }),
    ),
    voidedAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time the grant was voided.',
      }),
    ),
    recurrence: t.Optional(RecurringPeriodSchema),
    annotations: t.Optional(AnnotationsSchema),
  },
  { description: 'The grant.', deprecated: true },
)

export const EntitlementGrantCreateInputSchema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      minimum: 0,
      example: 100,
      description: 'The amount to grant. Should be a positive number.',
    }),
    priority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        example: 1,
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
      }),
    ),
    effectiveAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description:
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
    }),
    expiration: ExpirationPeriodSchema,
    maxRolloverAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        default: 0,
      }),
    ),
    minRolloverAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        default: 0,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    recurrence: t.Optional(RecurringPeriodCreateInputSchema),
  },
  { description: 'The grant creation input.', deprecated: true },
)

export const EntitlementGrantCreateInputV2Schema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      minimum: 0,
      example: 100,
      description: 'The amount to grant. Should be a positive number.',
    }),
    priority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        example: 1,
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
      }),
    ),
    effectiveAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description:
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
    }),
    minRolloverAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        default: 0,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    recurrence: t.Optional(RecurringPeriodCreateInputSchema),
    maxRolloverAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      }),
    ),
    expiration: t.Optional(ExpirationPeriodSchema),
    annotations: t.Optional(AnnotationsSchema),
  },
  { description: 'The grant creation input.' },
)

export const EntitlementGrantV2Schema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    amount: t.Number({
      format: 'double',
      minimum: 0,
      example: 100,
      description: 'The amount to grant. Should be a positive number.',
    }),
    priority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        example: 1,
        description:
          'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
      }),
    ),
    effectiveAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description:
        'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
    }),
    minRolloverAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
        default: 0,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    maxRolloverAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
      }),
    ),
    expiration: t.Optional(ExpirationPeriodSchema),
    annotations: t.Optional(AnnotationsSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    entitlementId: t.Readonly(
      t.String({
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'The unique entitlement ULID that the grant is associated with.',
        readOnly: true,
      }),
    ),
    nextRecurrence: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The next time the grant will recurr.',
      }),
    ),
    expiresAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time the grant expires.',
        readOnly: true,
      }),
    ),
    voidedAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time the grant was voided.',
      }),
    ),
    recurrence: t.Optional(RecurringPeriodSchema),
  },
  { description: 'The grant.' },
)

export const EntitlementMeteredCalculatedFieldsSchema = t.Object(
  {
    lastReset: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time the last reset happened.',
        readOnly: true,
      }),
    ),
    currentUsagePeriod: t.Readonly(PeriodSchema),
    measureUsageFrom: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
        readOnly: true,
      }),
    ),
    usagePeriod: t.Readonly(RecurringPeriodSchema),
  },
  { description: 'Calculated fields for metered entitlements.' },
)

export const IssueAfterResetSchema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      minimum: 0,
      title: 'Initial grant amount',
      description: 'The initial grant amount',
    }),
    priority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        title: 'Issue grant after reset priority',
        description: 'The priority of the issue after reset',
        default: 1,
      }),
    ),
  },
  { description: 'Issue after reset' },
)

export const EntitlementMeteredV2Schema = t.Object(
  {
    type: t.Literal('metered'),
    isSoftLimit: t.Optional(
      t.Boolean({
        title: 'Soft limit',
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    preserveOverageAtReset: t.Optional(
      t.Boolean({
        title: 'Preserve overage at reset',
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
    issueAfterReset: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        title: 'Initial grant amount',
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        deprecated: true,
      }),
    ),
    issueAfterResetPriority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        title: 'Issue grant after reset priority',
        description: 'Defines the grant priority for the default grant.',
        default: 1,
        deprecated: true,
      }),
    ),
    issue: t.Optional(IssueAfterResetSchema),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    featureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'example-feature-key',
      description: 'The feature the subject is entitled to use.',
    }),
    featureId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The feature the subject is entitled to use.',
    }),
    lastReset: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time the last reset happened.',
        readOnly: true,
      }),
    ),
    currentUsagePeriod: t.Readonly(PeriodSchema),
    measureUsageFrom: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time from which usage is measured. If not specified on creation, defaults to entitlement creation time.',
        readOnly: true,
      }),
    ),
    usagePeriod: t.Readonly(RecurringPeriodSchema),
    customerKey: t.Optional(
      t.String({ example: 'customer-1', description: 'The identifier key unique to the customer' }),
    ),
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The identifier unique to the customer',
    }),
  },
  {
    description:
      'Metered entitlements are useful for many different use cases, from setting up usage based access to implementing complex credit systems.\nAccess is determined based on feature usage using a balance calculation (the "usage allowance" provided by the issued grants is "burnt down" by the usage).',
  },
)

export const EntitlementMeteredV2CreateInputsSchema = t.Object(
  {
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        example: 'example-feature-key',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    featureId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description:
          'The feature the subject is entitled to use.\nEither featureKey or featureId is required.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    type: t.Literal('metered'),
    isSoftLimit: t.Optional(
      t.Boolean({
        title: 'Soft limit',
        description:
          'If softLimit=true the subject can use the feature even if the entitlement is exhausted, hasAccess will always be true.',
        default: false,
      }),
    ),
    usagePeriod: RecurringPeriodCreateInputSchema,
    measureUsageFrom: t.Optional(MeasureUsageFromSchema),
    preserveOverageAtReset: t.Optional(
      t.Boolean({
        title: 'Preserve overage at reset',
        description:
          'If true, the overage is preserved at reset. If false, the usage is reset to 0.',
        default: false,
      }),
    ),
    issueAfterReset: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        title: 'Initial grant amount',
        description:
          'You can grant usage automatically alongside the entitlement, the example scenario would be creating a starting balance.\nIf an amount is specified here, a grant will be created alongside the entitlement with the specified amount.\nThat grant will have it\'s rollover settings configured in a way that after each reset operation, the balance will return the original amount specified here.\nManually creating such a grant would mean having the "amount", "minRolloverAmount", and "maxRolloverAmount" fields all be the same.',
        deprecated: true,
      }),
    ),
    issueAfterResetPriority: t.Optional(
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 255,
        title: 'Issue grant after reset priority',
        description: 'Defines the grant priority for the default grant.',
        default: 1,
        deprecated: true,
      }),
    ),
    issue: t.Optional(IssueAfterResetSchema),
    grants: t.Optional(
      t.Array(EntitlementGrantCreateInputV2Schema, { title: 'Grants', description: 'Grants' }),
    ),
  },
  { description: 'Create inputs for metered entitlement' },
)

export const EntitlementOrderBySchema = t.UnionEnum(['createdAt', 'updatedAt'], {
  description: 'Order by options for entitlements.',
  default: undefined,
})

export const EntitlementPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(EntitlementSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const EntitlementStaticV2Schema = t.Object(
  {
    type: t.Literal('static'),
    config: t.String({
      example: '{ "integrations": ["github"] }',
      description:
        'The JSON parsable config of the entitlement. This value is also returned when checking entitlement access and it is useful for configuring fine-grained access settings to the feature, implemented in your own system. Has to be an object.',
    }),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
    featureKey: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'example-feature-key',
      description: 'The feature the subject is entitled to use.',
    }),
    featureId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The feature the subject is entitled to use.',
    }),
    currentUsagePeriod: t.Optional(PeriodSchema),
    usagePeriod: t.Optional(RecurringPeriodSchema),
    customerKey: t.Optional(
      t.String({ example: 'customer-1', description: 'The identifier key unique to the customer' }),
    ),
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The identifier unique to the customer',
    }),
  },
  { description: 'A static entitlement.' },
)

export const EntitlementV2Schema = t.Union(
  [EntitlementMeteredV2Schema, EntitlementStaticV2Schema, EntitlementBooleanV2Schema],
  {
    description:
      'Entitlement templates are used to define the entitlements of a plan.\nFeatures are omitted from the entitlement template, as they are defined in the rate card.',
  },
)

export const EntitlementV2CreateInputsSchema = t.Union(
  [
    EntitlementMeteredV2CreateInputsSchema,
    EntitlementStaticCreateInputsSchema,
    EntitlementBooleanCreateInputsSchema,
  ],
  { description: 'Create inputs for entitlement' },
)

export const EntitlementV2PaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(EntitlementV2Schema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const EntitlementValueV2Schema = t.Object(
  {
    hasAccess: t.Readonly(
      t.Boolean({
        example: true,
        description:
          'Whether the subject has access to the feature. Shared accross all entitlement types.',
        readOnly: true,
      }),
    ),
    balance: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          "Only available for metered entitlements. Metered entitlements are built around a balance calculation where feature usage is deducted from the issued grants. Balance represents the remaining balance of the entitlement, it's value never turns negative.",
        readOnly: true,
      }),
    ),
    usage: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 50,
        description:
          'Only available for metered entitlements. Returns the total feature usage in the current period.',
        readOnly: true,
      }),
    ),
    overage: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 0,
        description:
          "Only available for metered entitlements. Overage represents the usage that wasn't covered by grants, e.g. if the subject had a total feature usage of 100 in the period but they were only granted 80, there would be 20 overage.",
        readOnly: true,
      }),
    ),
    totalAvailableGrantAmount: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 100,
        description:
          'Only available for metered entitlements. The summed amount of all grant active at query time PLUS the used amount of since inactive grants.',
        readOnly: true,
      }),
    ),
    config: t.ReadonlyOptional(
      t.String({
        example: '{ key: "value" }',
        description:
          'Only available for static entitlements. The JSON parsable config of the entitlement.',
        readOnly: true,
      }),
    ),
    grantBalances: t.ReadonlyOptional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description:
          'Only available for metered entitlements. The closing balance of each active grant at query time.\nThe key is the grant ID and the value is the remaining balance.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'EntitlementValueV2 returns entitlement access state and value fields for customer-scoped V2 APIs.',
  },
)

export const ErrorExtensionSchema = t.Object(
  {
    field: t.Readonly(
      t.String({
        example: 'addons/pro/ratecards/token/featureKey',
        description: 'The path to the field.',
        readOnly: true,
      }),
    ),
    code: t.Readonly(
      t.String({
        example: 'invalid_feature_key',
        description: 'The machine readable description of the error.',
        readOnly: true,
      }),
    ),
    message: t.Readonly(
      t.String({
        example: 'not found feature by key',
        description: 'The human readable description of the error.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    description: 'Generic ErrorExtension as part of HTTPProblem.Extensions.[StatusCode]',
  },
)

export const EventSchema = t.Object(
  {
    id: t.String({
      minLength: 1,
      example: '5c10fade-1c9e-4d6c-8275-c52c36731d3c',
      description: 'Identifies the event.',
    }),
    source: t.String({
      format: 'uri-reference',
      minLength: 1,
      example: 'service-name',
      description: 'Identifies the context in which an event happened.',
    }),
    specversion: t.String({
      minLength: 1,
      example: '1.0',
      description: 'The version of the CloudEvents specification which the event uses.',
      default: '1.0',
    }),
    type: t.String({
      minLength: 1,
      example: 'com.example.someevent',
      description:
        'Contains a value describing the type of event related to the originating occurrence.',
    }),
    datacontenttype: t.Optional(
      t.Union([
        t.Literal('application/json', {
          example: 'application/json',
          description:
            'Content type of the CloudEvents data value. Only the value "application/json" is allowed over HTTP.',
        }),
        t.Null(),
      ]),
    ),
    dataschema: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          minLength: 1,
          description: 'Identifies the schema that data adheres to.',
        }),
        t.Null(),
      ]),
    ),
    subject: t.String({
      minLength: 1,
      example: 'customer-id',
      description:
        'Describes the subject of the event in the context of the event producer (identified by source).',
    }),
    time: t.Optional(
      t.Union([
        t.Date({
          example: '2023-01-01T01:01:01.001Z',
          description: 'Timestamp of when the occurrence happened. Must adhere to RFC 3339.',
        }),
        t.Null(),
      ]),
    ),
    data: t.Optional(
      t.Union([
        t.Record(t.String(), t.Unknown(), {
          description: 'The event payload.\nOptional, if present it must be a JSON object.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      id: '5c10fade-1c9e-4d6c-8275-c52c36731d3c',
      source: 'service-name',
      specversion: '1.0',
      type: 'prompt',
      subject: 'customer-id',
      time: '2023-01-01T01:01:01.001Z',
    },
    description:
      'CloudEvents Specification JSON Schema\n\nOptional properties are nullable according to the CloudEvents specification:\nOPTIONAL not omitted attributes MAY be represented as a null JSON value.',
  },
)

export const EventDeliveryAttemptResponseSchema = t.Object(
  {
    statusCode: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Status Code',
        description: 'Status code of the response if available.',
        readOnly: true,
      }),
    ),
    body: t.Readonly(
      t.String({
        title: 'Response Body',
        description: 'The body of the response.',
        readOnly: true,
      }),
    ),
    durationMs: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Response Duration',
        description: 'The duration of the response in milliseconds.',
        readOnly: true,
      }),
    ),
    url: t.ReadonlyOptional(
      t.String({
        title: 'URL',
        description:
          'URL where the event was sent in case of notification channel with webhook type.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The response of the event delivery attempt.' },
)

export const FilterStringSchema = t.Recursive((Self) =>
  t.Object(
    {
      $eq: t.Optional(
        t.Union([
          t.String({ description: 'The field must be equal to the provided value.' }),
          t.Null(),
        ]),
      ),
      $ne: t.Optional(
        t.Union([
          t.String({ description: 'The field must not be equal to the provided value.' }),
          t.Null(),
        ]),
      ),
      $in: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'The field must be in the provided list of values.' }),
          t.Null(),
        ]),
      ),
      $nin: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description: 'The field must not be in the provided list of values.',
          }),
          t.Null(),
        ]),
      ),
      $like: t.Optional(
        t.Union([t.String({ description: 'The field must match the provided value.' }), t.Null()]),
      ),
      $nlike: t.Optional(
        t.Union([
          t.String({ description: 'The field must not match the provided value.' }),
          t.Null(),
        ]),
      ),
      $ilike: t.Optional(
        t.Union([
          t.String({ description: 'The field must match the provided value, ignoring case.' }),
          t.Null(),
        ]),
      ),
      $nilike: t.Optional(
        t.Union([
          t.String({ description: 'The field must not match the provided value, ignoring case.' }),
          t.Null(),
        ]),
      ),
      $gt: t.Optional(
        t.Union([
          t.String({ description: 'The field must be greater than the provided value.' }),
          t.Null(),
        ]),
      ),
      $gte: t.Optional(
        t.Union([
          t.String({
            description: 'The field must be greater than or equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $lt: t.Optional(
        t.Union([
          t.String({ description: 'The field must be less than the provided value.' }),
          t.Null(),
        ]),
      ),
      $lte: t.Optional(
        t.Union([
          t.String({ description: 'The field must be less than or equal to the provided value.' }),
          t.Null(),
        ]),
      ),
      $and: t.Optional(
        t.Union([
          t.Array(Self, {
            description: 'Provide a list of filters to be combined with a logical AND.',
          }),
          t.Null(),
        ]),
      ),
      $or: t.Optional(
        t.Union([
          t.Array(Self, {
            description: 'Provide a list of filters to be combined with a logical OR.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'A filter for a string field.' },
  ),
)

export const FeatureManualUnitCostSchema = t.Object(
  { type: t.Literal('manual'), amount: NumericSchema },
  { description: 'A fixed per-unit cost amount.' },
)

export const FeatureLLMUnitCostPricingSchema = t.Object(
  {
    inputPerToken: NumericSchema,
    outputPerToken: NumericSchema,
    cacheReadPerToken: t.Optional(NumericSchema),
    reasoningPerToken: t.Optional(NumericSchema),
    cacheWritePerToken: t.Optional(NumericSchema),
  },
  { description: 'Resolved per-token pricing from the LLM cost database.' },
)

export const FeatureLLMUnitCostSchema = t.Object(
  {
    type: t.Literal('llm'),
    providerProperty: t.Optional(
      t.String({
        title: 'Provider property',
        description:
          'Meter group-by property that holds the LLM provider.\nUse this when the meter has a group-by dimension for provider.\nMutually exclusive with `provider`.',
      }),
    ),
    provider: t.Optional(
      t.String({
        title: 'Provider',
        description:
          'Static LLM provider value (e.g., "openai", "anthropic").\nUse this when the feature tracks a single provider.\nMutually exclusive with `providerProperty`.',
      }),
    ),
    modelProperty: t.Optional(
      t.String({
        title: 'Model property',
        description:
          'Meter group-by property that holds the model ID.\nUse this when the meter has a group-by dimension for model.\nMutually exclusive with `model`.',
      }),
    ),
    model: t.Optional(
      t.String({
        title: 'Model',
        description:
          'Static model ID value (e.g., "gpt-4", "claude-3-5-sonnet").\nUse this when the feature tracks a single model.\nMutually exclusive with `modelProperty`.',
      }),
    ),
    tokenTypeProperty: t.Optional(
      t.String({
        title: 'Token type property',
        description:
          'Meter group-by property that holds the token type.\nUse this when the meter has a group-by dimension for token type.\nMutually exclusive with `tokenType`.',
      }),
    ),
    tokenType: t.Optional(
      t.String({
        title: 'Token type',
        description:
          'Static token type value.\nUse this when the feature tracks a single token type (e.g., only input tokens).\nExpected values: input, output, cache_read, reasoning, cache_write, request, response.\n`request` is an alias for `input`, `response` is an alias for `output`.\nMutually exclusive with `tokenTypeProperty`.',
      }),
    ),
    pricing: t.ReadonlyOptional(FeatureLLMUnitCostPricingSchema),
  },
  {
    description:
      'LLM cost lookup configuration.\nMaps meter group-by dimensions to LLM cost database fields.',
  },
)

export const FeatureUnitCostSchema = t.Union(
  [FeatureManualUnitCostSchema, FeatureLLMUnitCostSchema],
  {
    description:
      'Per-unit cost configuration for a feature.\nEither a fixed manual amount or a dynamic LLM cost lookup.',
  },
)

export const FeatureSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    archivedAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Archival Time',
        description: 'Timestamp of when the resource was archived.',
        readOnly: true,
      }),
    ),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'The unique key of the feature',
      description: 'A key is a unique string that is used to identify a resource.',
    }),
    name: t.String({ title: 'The human-readable name of the feature' }),
    metadata: t.Optional(MetadataSchema),
    meterSlug: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        example: 'tokens_total',
        title: 'Meter slug',
        description: 'A key is a unique string that is used to identify a resource.',
      }),
    ),
    meterGroupByFilters: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { model: 'gpt-4', type: 'input' },
        title: 'Meter group by filters',
        description:
          'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
        deprecated: true,
      }),
    ),
    advancedMeterGroupByFilters: t.Optional(
      t.Record(t.String(), FilterStringSchema, {
        example: { model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } },
        title: 'Advanced meter group by filters',
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
      }),
    ),
    unitCost: t.Optional(FeatureUnitCostSchema),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description: 'Readonly unique ULID identifier.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
  },
)

export const FeatureCreateInputsSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'The unique key of the feature',
      description: 'A key is a unique string that is used to identify a resource.',
    }),
    name: t.String({ title: 'The human-readable name of the feature' }),
    metadata: t.Optional(MetadataSchema),
    meterSlug: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        example: 'tokens_total',
        title: 'Meter slug',
        description: 'A key is a unique string that is used to identify a resource.',
      }),
    ),
    meterGroupByFilters: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { model: 'gpt-4', type: 'input' },
        title: 'Meter group by filters',
        description:
          'Optional meter group by filters.\nUseful if the meter scope is broader than what feature tracks.\nExample scenario would be a meter tracking all token use with groupBy fields for the model,\nthen the feature could filter for model=gpt-4.\n\n⚠️ __Deprecated__: Use advancedMeterGroupByFilters instead',
        deprecated: true,
      }),
    ),
    advancedMeterGroupByFilters: t.Optional(
      t.Record(t.String(), FilterStringSchema, {
        example: { model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } },
        title: 'Advanced meter group by filters',
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
      }),
    ),
    unitCost: t.Optional(FeatureUnitCostSchema),
  },
  {
    description:
      'Represents a feature that can be enabled or disabled for a plan.\nUsed both for product catalog and entitlements.',
  },
)

export const FeatureMetaSchema = t.Object(
  {
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      title: 'Feature Unique Identifier',
      description: 'Unique identifier of a feature.',
    }),
    key: t.String({
      example: 'gpt4_tokens',
      title: 'Feature Key',
      description:
        "The key is an immutable unique identifier of the feature used throughout the API,\nfor example when interacting with a subject's entitlements.",
    }),
  },
  {
    description:
      'Limited representation of a feature resource which includes only its unique identifiers (id, key).',
  },
)

export const FeatureOrderBySchema = t.UnionEnum(['id', 'key', 'name', 'createdAt', 'updatedAt'], {
  description: 'Order by options for features.',
  default: undefined,
})

export const FeaturePaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(FeatureSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const FeatureUnitCostTypeSchema = t.UnionEnum(['llm', 'manual'], {
  description: 'The type of unit cost.',
  default: undefined,
})

export const FilterBooleanSchema = t.Object(
  {
    $eq: t.Optional(
      t.Union([
        t.Boolean({ description: 'The field must be equal to the provided value.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A filter for a boolean field.' },
)

export const FilterFloatSchema = t.Recursive((Self) =>
  t.Object(
    {
      $eq: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            description: 'The field must be equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $ne: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            description: 'The field must not be equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $gt: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            description: 'The field must be greater than the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $gte: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            description: 'The field must be greater than or equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $lt: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            description: 'The field must be less than the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $lte: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            description: 'The field must be less than or equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $and: t.Optional(
        t.Union([
          t.Array(Self, {
            description: 'Provide a list of filters to be combined with a logical AND.',
          }),
          t.Null(),
        ]),
      ),
      $or: t.Optional(
        t.Union([
          t.Array(Self, {
            description: 'Provide a list of filters to be combined with a logical OR.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'A filter for a float field.' },
  ),
)

export const FilterIDExactSchema = t.Object(
  {
    $in: t.Optional(
      t.Union([
        t.Array(
          t.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            example: '01G65Z755AFWAKHE12NY0CQ9FH',
            description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
          }),
          { description: 'The field must be in the provided list of values.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'A filter for a ID (ULID) field allowing only equality or inclusion.' },
)

export const FilterIntegerSchema = t.Recursive((Self) =>
  t.Object(
    {
      $eq: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The field must be equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $ne: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The field must not be equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $gt: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The field must be greater than the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $gte: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The field must be greater than or equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $lt: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The field must be less than the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $lte: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The field must be less than or equal to the provided value.',
          }),
          t.Null(),
        ]),
      ),
      $and: t.Optional(
        t.Union([
          t.Array(Self, {
            description: 'Provide a list of filters to be combined with a logical AND.',
          }),
          t.Null(),
        ]),
      ),
      $or: t.Optional(
        t.Union([
          t.Array(Self, {
            description: 'Provide a list of filters to be combined with a logical OR.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'A filter for an integer field.' },
  ),
)

export const FilterTimeSchema = t.Recursive((Self) =>
  t.Object(
    {
      $gt: t.Optional(
        t.Union([
          t.Date({ description: 'The field must be greater than the provided value.' }),
          t.Null(),
        ]),
      ),
      $gte: t.Optional(
        t.Union([
          t.Date({ description: 'The field must be greater than or equal to the provided value.' }),
          t.Null(),
        ]),
      ),
      $lt: t.Optional(
        t.Union([
          t.Date({ description: 'The field must be less than the provided value.' }),
          t.Null(),
        ]),
      ),
      $lte: t.Optional(
        t.Union([
          t.Date({ description: 'The field must be less than or equal to the provided value.' }),
          t.Null(),
        ]),
      ),
      $and: t.Optional(
        t.Union([
          t.Array(Self, {
            description: 'Provide a list of filters to be combined with a logical AND.',
          }),
          t.Null(),
        ]),
      ),
      $or: t.Optional(
        t.Union([
          t.Array(Self, {
            description: 'Provide a list of filters to be combined with a logical OR.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'A filter for a time field.' },
  ),
)

export const ForbiddenProblemResponseSchema = UnexpectedProblemResponseSchema

export const GatewayTimeoutProblemResponseSchema = UnexpectedProblemResponseSchema

export const GrantUsageRecordSchema = t.Object(
  {
    grantId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The id of the grant',
    }),
    usage: t.Number({ format: 'double', example: 100, description: 'The usage in the period' }),
  },
  { description: 'Usage Record' },
)

export const GrantBurnDownHistorySegmentSchema = t.Object(
  {
    period: PeriodSchema,
    usage: t.Readonly(
      t.Number({
        format: 'double',
        example: 100,
        description: 'The total usage of the grant in the period.',
        readOnly: true,
      }),
    ),
    overage: t.Readonly(
      t.Number({
        format: 'double',
        example: 100,
        description: "Overuse that wasn't covered by grants.",
        readOnly: true,
      }),
    ),
    balanceAtStart: t.Readonly(
      t.Number({
        format: 'double',
        example: 100,
        description: 'entitlement balance at the start of the period.',
        readOnly: true,
      }),
    ),
    grantBalancesAtStart: t.Readonly(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        example: { '01G65Z755AFWAKHE12NY0CQ9FH': 100 },
        description:
          'The balance breakdown of each active grant at the start of the period: GrantID: Balance',
        readOnly: true,
      }),
    ),
    balanceAtEnd: t.Readonly(
      t.Number({
        format: 'double',
        example: 100,
        description: 'The entitlement balance at the end of the period.',
        readOnly: true,
      }),
    ),
    grantBalancesAtEnd: t.Readonly(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        example: { '01G65Z755AFWAKHE12NY0CQ9FH': 100 },
        description:
          'The balance breakdown of each active grant at the end of the period: GrantID: Balance',
        readOnly: true,
      }),
    ),
    grantUsages: t.Readonly(
      t.Array(GrantUsageRecordSchema, {
        description: 'Which grants were actually burnt down in the period and by what amount.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A segment of the grant burn down history.\n\nA given segment represents the usage of a grant between events that changed either the grant burn down priority order or the usag period.',
  },
)

export const GrantOrderBySchema = t.UnionEnum(['id', 'createdAt', 'updatedAt'], {
  description: 'Order by options for grants.',
  default: undefined,
})

export const GrantPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(EntitlementGrantSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const GrantV2PaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(EntitlementGrantV2Schema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const IDResourceSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
  },
  { description: 'IDResource is a resouce with an ID.' },
)

export const IngestEventsBodySchema = t.Union([EventSchema, t.Array(EventSchema)], {
  description: 'The body of the events request.\nEither a single event or a batch of events.',
})

export const IngestedEventSchema = t.Object(
  {
    event: EventSchema,
    customerId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'The customer ID if the event is associated with a customer.',
      }),
    ),
    validationError: t.Optional(
      t.String({ description: 'The validation error if the event failed validation.' }),
    ),
    ingestedAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The date and time the event was ingested.',
    }),
    storedAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The date and time the event was stored.',
    }),
  },
  {
    example: {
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
    description: 'An ingested event with optional validation error.',
  },
)

export const IngestedEventCursorPaginatedResponseSchema = t.Object(
  {
    items: t.Array(IngestedEventSchema, {
      maxItems: 100,
      description: 'The items in the response.',
    }),
    nextCursor: t.Optional(t.String({ description: 'The cursor of the last item in the list.' })),
  },
  { description: 'A response for cursor pagination.' },
)

export const InternalServerErrorProblemResponseSchema = UnexpectedProblemResponseSchema

export const InvoiceTypeSchema = t.UnionEnum(['standard', 'credit_note'], {
  description:
    'InvoiceType represents the type of invoice.\n\nThe type of invoice determines the purpose of the invoice and how it should be handled.',
  default: undefined,
})

export const InvoiceDocumentRefSchema = CreditNoteOriginalInvoiceRefSchema

export const InvoiceTotalsSchema = t.Object(
  {
    amount: t.Readonly(NumericSchema),
    chargesTotal: t.Readonly(NumericSchema),
    discountsTotal: t.Readonly(NumericSchema),
    creditsTotal: t.Readonly(NumericSchema),
    taxesInclusiveTotal: t.Readonly(NumericSchema),
    taxesExclusiveTotal: t.Readonly(NumericSchema),
    taxesTotal: t.Readonly(NumericSchema),
    total: t.Readonly(NumericSchema),
  },
  { description: 'Totals contains the summaries of all calculations for the invoice.' },
)

export const InvoiceStatusSchema = t.UnionEnum(
  [
    'gathering',
    'draft',
    'issuing',
    'issued',
    'payment_processing',
    'overdue',
    'paid',
    'uncollectible',
    'voided',
  ],
  { description: 'InvoiceStatus describes the status of an invoice.', default: undefined },
)

export const InvoiceAvailableActionDetailsSchema = t.Object(
  {
    resultingState: t.Readonly(
      t.String({
        description:
          'The state the invoice will reach if the action is activated and\nall intermediate steps are successful.\n\nFor example advancing a draft_created invoice will result in a draft_manual_approval_needed invoice.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\nnon-gathering invoices.',
  },
)

export const InvoiceAvailableActionInvoiceDetailsSchema = t.Object(
  {},
  {
    description:
      'InvoiceAvailableActionInvoiceDetails represents the details of the invoice action for\ngathering invoices.',
  },
)

export const InvoiceAvailableActionsSchema = t.Object(
  {
    advance: t.ReadonlyOptional(InvoiceAvailableActionDetailsSchema),
    approve: t.ReadonlyOptional(InvoiceAvailableActionDetailsSchema),
    delete: t.ReadonlyOptional(InvoiceAvailableActionDetailsSchema),
    retry: t.ReadonlyOptional(InvoiceAvailableActionDetailsSchema),
    snapshotQuantities: t.ReadonlyOptional(InvoiceAvailableActionDetailsSchema),
    void: t.ReadonlyOptional(InvoiceAvailableActionDetailsSchema),
    invoice: t.ReadonlyOptional(InvoiceAvailableActionInvoiceDetailsSchema),
  },
  {
    description:
      'InvoiceAvailableActions represents the actions that can be performed on the invoice.',
  },
)

export const InvoiceStatusDetailsSchema = t.Object(
  {
    immutable: t.Readonly(t.Boolean({ description: 'Is the invoice editable?', readOnly: true })),
    failed: t.Readonly(
      t.Boolean({ description: 'Is the invoice in a failed state?', readOnly: true }),
    ),
    extendedStatus: t.Readonly(
      t.String({ description: 'Extended status information for the invoice.', readOnly: true }),
    ),
    availableActions: InvoiceAvailableActionsSchema,
  },
  {
    description:
      'InvoiceStatusDetails represents the details of the invoice status.\n\nAPI users are encouraged to rely on the immutable/failed/avaliableActions fields to determine\nthe next steps of the invoice instead of the extendedStatus field.',
  },
)

export const InvoiceWorkflowSettingsSchema = t.Object(
  {
    apps: t.ReadonlyOptional(BillingProfileAppsOrReferenceSchema),
    sourceBillingProfileId: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'sourceBillingProfileID is the billing profile on which the workflow was based on.\n\nThe profile is snapshotted on invoice creation, after which it can be altered independently\nof the profile itself.',
        readOnly: true,
      }),
    ),
    workflow: BillingWorkflowSchema,
  },
  {
    description:
      "InvoiceWorkflowSettings represents the workflow settings used by the invoice.\n\nThis is a clone of the billing profile's workflow settings at the time of invoice creation\nwith customer overrides considered.",
  },
)

export const InvoiceLineManagedBySchema = t.UnionEnum(['subscription', 'system', 'manual'], {
  description: 'InvoiceLineManagedBy specifies who manages the line.',
  default: undefined,
})

export const InvoiceLineStatusSchema = t.UnionEnum(['valid', 'detailed', 'split'], {
  description: 'Line status specifies the status of the line.',
  default: undefined,
})

export const InvoiceLineAppExternalIdsSchema = t.Object(
  {
    invoicing: t.ReadonlyOptional(
      t.String({
        description: 'The external ID of the invoice in the invoicing app if available.',
        readOnly: true,
      }),
    ),
    tax: t.ReadonlyOptional(
      t.String({
        description: 'The external ID of the invoice in the tax app if available.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'InvoiceLineAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
  },
)

export const InvoiceLineAmountDiscountSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ID of the charge or discount.',
        readOnly: true,
      }),
    ),
    reason: t.Readonly(BillingDiscountReasonSchema),
    description: t.ReadonlyOptional(
      t.String({
        description: 'Text description as to why the discount was applied.',
        readOnly: true,
      }),
    ),
    externalIds: t.ReadonlyOptional(InvoiceLineAppExternalIdsSchema),
    amount: t.Readonly(NumericSchema),
  },
  {
    description:
      'InvoiceLineAmountDiscount represents an amount deducted from the line, and will be applied before taxes.',
  },
)

export const InvoiceLineUsageDiscountSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ID of the charge or discount.',
        readOnly: true,
      }),
    ),
    reason: t.Readonly(BillingDiscountReasonSchema),
    description: t.ReadonlyOptional(
      t.String({
        description: 'Text description as to why the discount was applied.',
        readOnly: true,
      }),
    ),
    externalIds: t.ReadonlyOptional(InvoiceLineAppExternalIdsSchema),
    quantity: t.Readonly(NumericSchema),
    preLinePeriodQuantity: t.ReadonlyOptional(NumericSchema),
  },
  {
    description:
      'InvoiceLineUsageDiscount represents an usage-based discount applied to the line.\n\nThe deduction is done before the pricing algorithm is applied.',
  },
)

export const InvoiceLineDiscountsSchema = t.Object(
  {
    amount: t.Optional(
      t.Array(InvoiceLineAmountDiscountSchema, {
        description:
          'Amount based discounts applied to the line.\n\nAmount based discounts are deduced from the total price of the line.',
      }),
    ),
    usage: t.Optional(
      t.Array(InvoiceLineUsageDiscountSchema, {
        description:
          'Usage based discounts applied to the line.\n\nUsage based discounts are deduced from the usage of the line before price calculations are applied.',
      }),
    ),
  },
  {
    description:
      'InvoiceLineDiscounts represents the discounts applied to the invoice line by type.',
  },
)

export const InvoiceLineCreditAllocationSchema = t.Object(
  {
    amount: t.Readonly(NumericSchema),
    description: t.ReadonlyOptional(
      t.String({
        description: 'Text description as to why the credit was allocated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'InvoiceLineCreditAllocation represents a credit amount allocated to the line before taxes are applied.',
  },
)

export const InvoiceReferenceSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'The ID of the invoice.',
        readOnly: true,
      }),
    ),
    number: t.ReadonlyOptional(InvoiceNumberSchema),
  },
  { description: 'Reference to an invoice.' },
)

export const InvoiceLineTaxBehaviorSchema = t.UnionEnum(['inclusive', 'exclusive'], {
  description:
    'InvoiceLineTaxBehavior details how the tax item is applied to the base amount.\n\nInclusive means the tax is included in the base amount.\nExclusive means the tax is added to the base amount.',
  default: undefined,
})

export const InvoiceLineTaxItemSchema = t.Object(
  {
    config: t.ReadonlyOptional(TaxConfigSchema),
    percent: t.ReadonlyOptional(PercentageSchema),
    surcharge: t.ReadonlyOptional(NumericSchema),
    behavior: t.ReadonlyOptional(InvoiceLineTaxBehaviorSchema),
  },
  { description: 'TaxConfig stores the configuration for a tax line relative to an invoice line.' },
)

export const InvoiceLineSubscriptionReferenceSchema = t.Object(
  {
    subscription: t.Readonly(IDResourceSchema),
    phase: t.Readonly(IDResourceSchema),
    item: t.Readonly(IDResourceSchema),
    billingPeriod: t.Readonly(PeriodSchema),
  },
  {
    description:
      'InvoiceLineSubscriptionReference contains the references to the subscription that this line is related to.',
  },
)

export const InvoiceDetailedLineRateCardSchema = t.Object(
  {
    taxConfig: t.Optional(TaxConfigSchema),
    price: t.Union([FlatPriceWithPaymentTermSchema, t.Null()]),
    quantity: t.Optional(NumericSchema),
    discounts: t.Optional(BillingDiscountsSchema),
  },
  {
    description:
      'InvoiceDetailedLineRateCard represents the rate card (intent) for a flat fee line.',
  },
)

export const InvoiceDetailedLineCostCategorySchema = t.UnionEnum(['regular', 'commitment'], {
  description:
    'InvoiceDetailedLineCostCategory determines if the flat fee is a regular fee due to use due to a\ncommitment.',
  default: undefined,
})

export const InvoiceDetailedLineSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'ID of the line.',
    }),
    managedBy: t.Readonly(InvoiceLineManagedBySchema),
    status: t.Readonly(InvoiceLineStatusSchema),
    discounts: t.ReadonlyOptional(InvoiceLineDiscountsSchema),
    creditAllocations: t.ReadonlyOptional(
      t.Array(InvoiceLineCreditAllocationSchema, {
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      }),
    ),
    invoice: t.Optional(InvoiceReferenceSchema),
    currency: CurrencyCodeSchema,
    taxes: t.ReadonlyOptional(
      t.Array(InvoiceLineTaxItemSchema, {
        description: 'Taxes applied to the invoice totals.',
        readOnly: true,
      }),
    ),
    taxConfig: t.Optional(TaxConfigSchema),
    totals: t.Readonly(InvoiceTotalsSchema),
    period: PeriodSchema,
    externalIds: t.ReadonlyOptional(InvoiceLineAppExternalIdsSchema),
    subscription: t.ReadonlyOptional(InvoiceLineSubscriptionReferenceSchema),
    invoiceAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time this line item should be invoiced.',
      deprecated: true,
    }),
    type: t.Readonly(
      t.Literal('flat_fee', { description: 'Type of the line.', readOnly: true, deprecated: true }),
    ),
    perUnitAmount: t.Optional(NumericSchema),
    paymentTerm: t.Optional(PricePaymentTermSchema),
    quantity: t.Optional(NumericSchema),
    rateCard: t.Optional(InvoiceDetailedLineRateCardSchema),
    category: t.ReadonlyOptional(InvoiceDetailedLineCostCategorySchema),
  },
  {
    description:
      'InvoiceDetailedLine represents a line item that is sold to the customer as a manually added fee.',
  },
)

export const InvoiceUsageBasedRateCardSchema = t.Object(
  {
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        title: 'Feature key',
        description: 'The feature the customer is entitled to use.',
      }),
    ),
    taxConfig: t.Optional(TaxConfigSchema),
    price: t.Union([RateCardUsageBasedPriceSchema, t.Null()]),
    discounts: t.Optional(BillingDiscountsSchema),
  },
  {
    description:
      'InvoiceUsageBasedRateCard represents the rate card (intent) for an usage-based line.',
  },
)

export const InvoiceLineSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'ID of the line.',
    }),
    managedBy: t.Readonly(InvoiceLineManagedBySchema),
    status: t.Readonly(InvoiceLineStatusSchema),
    discounts: t.ReadonlyOptional(InvoiceLineDiscountsSchema),
    creditAllocations: t.ReadonlyOptional(
      t.Array(InvoiceLineCreditAllocationSchema, {
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      }),
    ),
    invoice: t.Optional(InvoiceReferenceSchema),
    currency: CurrencyCodeSchema,
    taxes: t.ReadonlyOptional(
      t.Array(InvoiceLineTaxItemSchema, {
        description: 'Taxes applied to the invoice totals.',
        readOnly: true,
      }),
    ),
    taxConfig: t.Optional(TaxConfigSchema),
    totals: t.Readonly(InvoiceTotalsSchema),
    period: PeriodSchema,
    invoiceAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time this line item should be invoiced.',
    }),
    externalIds: t.ReadonlyOptional(InvoiceLineAppExternalIdsSchema),
    subscription: t.ReadonlyOptional(InvoiceLineSubscriptionReferenceSchema),
    type: t.Readonly(
      t.Literal('usage_based', {
        description: 'Type of the line.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    price: t.Optional(RateCardUsageBasedPriceSchema),
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature that the usage is based on.',
        deprecated: true,
      }),
    ),
    children: t.ReadonlyOptional(
      t.Array(InvoiceDetailedLineSchema, {
        description: 'The lines detailing the item or service sold.',
        readOnly: true,
      }),
    ),
    rateCard: t.Optional(InvoiceUsageBasedRateCardSchema),
    quantity: t.ReadonlyOptional(NumericSchema),
    meteredQuantity: t.ReadonlyOptional(NumericSchema),
    preLinePeriodQuantity: t.ReadonlyOptional(NumericSchema),
    meteredPreLinePeriodQuantity: t.ReadonlyOptional(NumericSchema),
  },
  {
    description:
      'InvoiceUsageBasedLine represents a line item that is sold to the customer based on usage.',
  },
)

export const PaymentTermInstantSchema = t.Object(
  {
    type: t.Literal('instant', { description: 'Type of terms to be applied.' }),
    detail: t.ReadonlyOptional(
      t.String({ description: 'Text detail of the chosen payment terms.', readOnly: true }),
    ),
    notes: t.ReadonlyOptional(
      t.String({ description: 'Description of the conditions for payment.', readOnly: true }),
    ),
  },
  { description: 'PaymentTermInstant defines the terms for payment on receipt of invoice.' },
)

export const PaymentDueDateSchema = t.Object(
  {
    dueAt: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'When the payment is due.',
        readOnly: true,
      }),
    ),
    notes: t.ReadonlyOptional(
      t.String({
        description: 'Other details to take into account for the due date.',
        readOnly: true,
      }),
    ),
    amount: t.Readonly(NumericSchema),
    percent: t.ReadonlyOptional(PercentageSchema),
    currency: t.ReadonlyOptional(CurrencyCodeSchema),
  },
  { description: 'PaymentDueDate contains an amount that should be paid by the given date.' },
)

export const PaymentTermDueDateSchema = t.Object(
  {
    type: t.Literal('due_date', { description: 'Type of terms to be applied.' }),
    detail: t.ReadonlyOptional(
      t.String({ description: 'Text detail of the chosen payment terms.', readOnly: true }),
    ),
    notes: t.ReadonlyOptional(
      t.String({ description: 'Description of the conditions for payment.', readOnly: true }),
    ),
    dueAt: t.Readonly(
      t.Array(PaymentDueDateSchema, {
        minItems: 1,
        description: 'When the payment is due.',
        readOnly: true,
      }),
    ),
  },
  { description: 'PaymentTermDueDate defines the terms for payment on a specific date.' },
)

export const PaymentTermsSchema = t.Union([PaymentTermInstantSchema, PaymentTermDueDateSchema], {
  description: 'PaymentTerms defines the terms for payment.',
})

export const InvoicePaymentTermsSchema = t.Object(
  { terms: t.Optional(PaymentTermsSchema) },
  { description: 'Payment contains details as to how the invoice should be paid.' },
)

export const ValidationIssueSeveritySchema = t.UnionEnum(['critical', 'warning'], {
  description:
    'ValidationIssueSeverity describes the severity of a validation issue.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
  default: undefined,
})

export const ValidationIssueSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ID of the charge or discount.',
        readOnly: true,
      }),
    ),
    severity: t.Readonly(ValidationIssueSeveritySchema),
    field: t.ReadonlyOptional(
      t.String({
        description: 'The field that the issue is related to, if available in JSON path format.',
        readOnly: true,
      }),
    ),
    code: t.ReadonlyOptional(
      t.String({
        description: 'Machine indentifiable code for the issue, if available.',
        readOnly: true,
      }),
    ),
    component: t.Readonly(
      t.String({ description: 'Component reporting the issue.', readOnly: true }),
    ),
    message: t.Readonly(
      t.String({ description: 'A human-readable description of the issue.', readOnly: true }),
    ),
    metadata: t.ReadonlyOptional(MetadataSchema),
  },
  {
    description:
      'ValidationIssue captures any validation issues related to the invoice.\n\nIssues with severity "critical" will prevent the invoice from being issued.',
  },
)

export const InvoiceAppExternalIdsSchema = t.Object(
  {
    invoicing: t.ReadonlyOptional(
      t.String({
        description: 'The external ID of the invoice in the invoicing app if available.',
        readOnly: true,
      }),
    ),
    tax: t.ReadonlyOptional(
      t.String({
        description: 'The external ID of the invoice in the tax app if available.',
        readOnly: true,
      }),
    ),
    payment: t.ReadonlyOptional(
      t.String({
        description: 'The external ID of the invoice in the payment app if available.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'InvoiceAppExternalIds contains the external IDs of the invoice in other apps such as Stripe.',
  },
)

export const InvoiceSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(InvoiceTypeSchema),
    supplier: BillingPartySchema,
    customer: BillingInvoiceCustomerExtendedDetailsSchema,
    number: t.Readonly(InvoiceNumberSchema),
    currency: CurrencyCodeSchema,
    preceding: t.ReadonlyOptional(
      t.Array(InvoiceDocumentRefSchema, {
        description:
          'Key information regarding previous invoices and potentially details as to why they were corrected.',
        readOnly: true,
      }),
    ),
    totals: t.Readonly(InvoiceTotalsSchema),
    status: t.Readonly(InvoiceStatusSchema),
    statusDetails: t.Readonly(InvoiceStatusDetailsSchema),
    issuedAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time the invoice was issued.\n\nDepending on the status of the invoice this can mean multiple things:\n- draft, gathering: The time the invoice will be issued based on the workflow settings.\n- issued: The time the invoice was issued.',
        readOnly: true,
      }),
    ),
    draftUntil: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time until the invoice is in draft status.\n\nOn draft invoice creation it is calculated from the workflow settings.\n\nIf manual approval is required, the draftUntil time is set.',
      }),
    ),
    quantitySnapshotedAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time when the quantity snapshots on the invoice lines were taken.',
        readOnly: true,
      }),
    ),
    collectionAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time when the invoice will be/has been collected.',
        readOnly: true,
      }),
    ),
    dueAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'Due time of the fulfillment of the invoice (if available).',
        readOnly: true,
      }),
    ),
    period: t.Optional(PeriodSchema),
    voidedAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time the invoice was voided.\n\nIf the invoice was voided, this field will be set to the time the invoice was voided.',
        readOnly: true,
      }),
    ),
    sentToCustomerAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The time the invoice was sent to customer.',
        readOnly: true,
      }),
    ),
    workflow: InvoiceWorkflowSettingsSchema,
    lines: t.Optional(
      t.Array(InvoiceLineSchema, {
        description: 'List of invoice lines representing each of the items sold to the customer.',
      }),
    ),
    payment: t.ReadonlyOptional(InvoicePaymentTermsSchema),
    validationIssues: t.ReadonlyOptional(
      t.Array(ValidationIssueSchema, {
        description: 'Validation issues reported by the invoice workflow.',
        readOnly: true,
      }),
    ),
    externalIds: t.ReadonlyOptional(InvoiceAppExternalIdsSchema),
  },
  { description: 'Invoice represents an invoice in the system.' },
)

export const InvoiceDiscountBaseSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ID of the charge or discount.',
        readOnly: true,
      }),
    ),
    reason: t.Readonly(BillingDiscountReasonSchema),
    description: t.ReadonlyOptional(
      t.String({
        description: 'Text description as to why the discount was applied.',
        readOnly: true,
      }),
    ),
    externalIds: t.ReadonlyOptional(InvoiceLineAppExternalIdsSchema),
  },
  {
    description:
      'InvoiceDiscountBase represents a charge or discount that can be applied to a line or the entire invoice.',
  },
)

export const InvoiceExpandSchema = t.UnionEnum(['lines', 'preceding', 'workflow.apps'], {
  description: 'InvoiceExpand specifies the parts of the invoice to expand in the list output.',
  default: undefined,
})

export const InvoiceLineTypesSchema = t.UnionEnum(['flat_fee', 'usage_based'], {
  description: 'LineTypes represents the different types of lines that can be used in an invoice.',
  deprecated: true,
  default: undefined,
})

export const InvoiceLineBaseSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'ID of the line.',
    }),
    type: t.Readonly(InvoiceLineTypesSchema),
    managedBy: t.Readonly(InvoiceLineManagedBySchema),
    status: t.Readonly(InvoiceLineStatusSchema),
    discounts: t.ReadonlyOptional(InvoiceLineDiscountsSchema),
    creditAllocations: t.ReadonlyOptional(
      t.Array(InvoiceLineCreditAllocationSchema, {
        description:
          'Credit allocations applied to this line.\n\nCredits are deducted from the line total before taxes are applied.',
        readOnly: true,
      }),
    ),
    invoice: t.Optional(InvoiceReferenceSchema),
    currency: CurrencyCodeSchema,
    taxes: t.ReadonlyOptional(
      t.Array(InvoiceLineTaxItemSchema, {
        description: 'Taxes applied to the invoice totals.',
        readOnly: true,
      }),
    ),
    taxConfig: t.Optional(TaxConfigSchema),
    totals: t.Readonly(InvoiceTotalsSchema),
    period: PeriodSchema,
    invoiceAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time this line item should be invoiced.',
    }),
    externalIds: t.ReadonlyOptional(InvoiceLineAppExternalIdsSchema),
    subscription: t.ReadonlyOptional(InvoiceLineSubscriptionReferenceSchema),
  },
  {
    description:
      'InvoiceLine represents a single item or service sold to the customer.\n\nThis is a base class for all line types, and should not be used directly.',
  },
)

export const InvoiceLineReplaceUpdateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    taxConfig: t.Optional(TaxConfigSchema),
    period: PeriodSchema,
    invoiceAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time this line item should be invoiced.',
    }),
    price: t.Optional(RateCardUsageBasedPriceSchema),
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature that the usage is based on.',
        deprecated: true,
      }),
    ),
    rateCard: t.Optional(InvoiceUsageBasedRateCardSchema),
    id: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'The ID of the line.',
      }),
    ),
  },
  {
    description:
      'InvoiceLineReplaceUpdate represents the update model for an UBP invoice line.\n\nThis type makes ID optional to allow for creating new lines as part of the update.',
  },
)

export const InvoiceOrderBySchema = t.UnionEnum(
  ['customer.name', 'issuedAt', 'status', 'createdAt', 'updatedAt', 'periodStart'],
  {
    description: 'InvoiceOrderBy specifies the ordering options for invoice listing.',
    default: undefined,
  },
)

export const InvoicePaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(InvoiceSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const InvoicePendingLineCreateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    taxConfig: t.Optional(TaxConfigSchema),
    period: PeriodSchema,
    invoiceAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time this line item should be invoiced.',
    }),
    price: t.Optional(RateCardUsageBasedPriceSchema),
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature that the usage is based on.',
        deprecated: true,
      }),
    ),
    rateCard: t.Optional(InvoiceUsageBasedRateCardSchema),
  },
  {
    description:
      'InvoicePendingLineCreate represents the create model for an invoice line that is sold to the customer based on usage.',
  },
)

export const InvoicePendingLineCreateInputSchema = t.Object(
  {
    currency: CurrencyCodeSchema,
    lines: t.Array(InvoicePendingLineCreateSchema, {
      minItems: 1,
      description: 'The lines to be created.',
    }),
  },
  {
    description: 'InvoicePendingLineCreate represents the create model for a pending invoice line.',
  },
)

export const InvoicePendingLineCreateResponseSchema = t.Object(
  {
    lines: t.Readonly(
      t.Array(InvoiceLineSchema, { description: 'The lines that were created.', readOnly: true }),
    ),
    invoice: t.Readonly(InvoiceSchema),
    isInvoiceNew: t.Readonly(
      t.Boolean({ description: 'Whether the invoice was newly created.', readOnly: true }),
    ),
  },
  {
    description:
      'InvoicePendingLineCreateResponse represents the response from the create pending line endpoint.',
  },
)

export const InvoicePendingLinesActionFiltersInputSchema = t.Object(
  {
    lineIds: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        {
          description:
            'The pending line items to include in the invoice, if not provided:\n- all line items that have invoice_at < asOf will be included\n- [progressive billing only] all usage based line items will be included up to asOf, new\nusage-based line items will be staged for the rest of the billing cycle\n\nAll lineIDs present in the list, must exists and must be invoicable as of asOf, or the action will fail.',
        },
      ),
    ),
  },
  {
    description:
      'InvoicePendingLinesActionFiltersInput specifies which lines to include in the invoice.',
  },
)

export const InvoicePendingLinesActionInputSchema = t.Object(
  {
    filters: t.Optional(InvoicePendingLinesActionFiltersInputSchema),
    asOf: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time as of which the invoice is created.\n\nIf not provided, the current time is used.',
      }),
    ),
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The customer ID for which to create the invoice.',
    }),
    progressiveBillingOverride: t.Optional(
      t.Boolean({
        description:
          "Override the progressive billing setting of the customer.\n\nCan be used to disable/enable progressive billing in case the business logic\nrequires it, if not provided the billing profile's progressive billing setting will be used.",
      }),
    ),
  },
  {
    description:
      'BillingInvoiceActionInput is the input for creating an invoice.\n\nInvoice creation is always based on already pending line items created by the billingCreateLineByCustomer\noperation. Empty invoices are not allowed.',
  },
)

export const InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema = t.Object(
  {
    autoAdvance: t.Optional(
      t.Boolean({
        description: 'Whether to automatically issue the invoice after the draftPeriod has passed.',
        default: true,
      }),
    ),
    draftPeriod: t.Optional(
      t.String({
        example: 'P1D',
        description: 'The period for the invoice to be kept in draft status for manual reviews.',
        default: 'P0D',
      }),
    ),
    dueAfter: t.Optional(
      t.String({
        example: 'P30D',
        description:
          "The period after which the invoice is due.\nWith some payment solutions it's only applicable for manual collection method.",
        default: 'P30D',
      }),
    ),
    subscriptionEndProrationMode: t.Optional(
      BillingWorkflowInvoicingSubscriptionEndProrationModeSchema,
    ),
    defaultTaxConfig: t.Optional(TaxConfigSchema),
  },
  {
    description:
      'InvoiceWorkflowInvoicingSettingsReplaceUpdate represents the update model for the invoicing settings of an invoice workflow.',
  },
)

export const InvoiceWorkflowSettingsReplaceUpdateSchema = t.Object(
  {
    invoicing: InvoiceWorkflowInvoicingSettingsReplaceUpdateSchema,
    payment: BillingWorkflowPaymentSettingsSchema,
  },
  {
    description:
      "Mutable workflow settings for an invoice.\n\nOther fields on the invoice's workflow are not mutable, they serve as a history of the invoice's workflow\nat creation time.",
  },
)

export const InvoiceWorkflowReplaceUpdateSchema = t.Object(
  { workflow: InvoiceWorkflowSettingsReplaceUpdateSchema },
  {
    description:
      'InvoiceWorkflowReplaceUpdate represents the update model for an invoice workflow.\n\nFields that are immutable a re removed from the model. This is based on InvoiceWorkflowSettings.',
  },
)

export const InvoiceReplaceUpdateSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    supplier: BillingPartyReplaceUpdateSchema,
    customer: BillingPartyReplaceUpdateSchema,
    lines: t.Array(InvoiceLineReplaceUpdateSchema, {
      description: 'The lines included in the invoice.',
    }),
    workflow: InvoiceWorkflowReplaceUpdateSchema,
  },
  { description: 'InvoiceReplaceUpdate represents the update model for an invoice.' },
)

export const InvoiceSimulationLineSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    taxConfig: t.Optional(TaxConfigSchema),
    period: PeriodSchema,
    invoiceAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time this line item should be invoiced.',
    }),
    price: t.Optional(RateCardUsageBasedPriceSchema),
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: 'The feature that the usage is based on.',
        deprecated: true,
      }),
    ),
    rateCard: t.Optional(InvoiceUsageBasedRateCardSchema),
    quantity: NumericSchema,
    preLinePeriodQuantity: t.Optional(NumericSchema),
    id: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'ID of the line. If not specified it will be auto-generated.\n\nWhen discounts are specified, this must be provided, so that the discount can reference it.',
      }),
    ),
  },
  {
    description:
      'InvoiceSimulationLine represents a usage-based line item that can be input to the simulation endpoint.',
  },
)

export const InvoiceSimulationInputSchema = t.Object(
  {
    number: t.Optional(InvoiceNumberSchema),
    currency: CurrencyCodeSchema,
    lines: t.Array(InvoiceSimulationLineSchema, {
      description: 'Lines to be included in the generated invoice.',
    }),
  },
  { description: 'InvoiceSimulationInput is the input for simulating an invoice.' },
)

export const ListAppsRequestSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: 'Page index.\n\nDefault is 1.',
        default: 1,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        example: 100,
        description: 'The maximum number of items per page.\n\nDefault is 100.',
        default: 100,
      }),
    ),
  },
  { description: 'Query params for listing installed apps' },
)

export const ListEntitlementsResultSchema = t.Union(
  [t.Array(EntitlementSchema), EntitlementPaginatedResponseSchema],
  { description: 'List entitlements result' },
)

export const ListFeaturesResultSchema = t.Union(
  [t.Array(FeatureSchema), FeaturePaginatedResponseSchema],
  { description: 'List features result' },
)

export const MarketplaceInstallRequestPayloadSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
      }),
    ),
    createBillingProfile: t.Optional(
      t.Boolean({
        description:
          'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
        default: true,
      }),
    ),
  },
  { description: 'Marketplace install request payload.' },
)

export const MarketplaceInstallResponseSchema = t.Object(
  {
    app: AppSchema,
    defaultForCapabilityTypes: t.Array(AppCapabilityTypeSchema, {
      description: 'Default for capabilities',
    }),
  },
  { description: 'Marketplace install response.' },
)

export const MarketplaceListingPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(MarketplaceListingSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const MeterAggregationSchema = t.UnionEnum(
  ['SUM', 'COUNT', 'UNIQUE_COUNT', 'AVG', 'MIN', 'MAX', 'LATEST'],
  { description: 'The aggregation type to use for the meter.', default: undefined },
)

export const MeterSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Display name',
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      }),
    ),
    slug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'tokens_total',
      description:
        'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
    }),
    aggregation: MeterAggregationSchema,
    eventType: t.String({
      minLength: 1,
      example: 'prompt',
      description: 'The event type to aggregate.',
    }),
    eventFrom: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
      }),
    ),
    valueProperty: t.Optional(
      t.String({
        minLength: 1,
        example: '$.tokens',
        description:
          "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
      }),
    ),
    groupBy: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { type: '$.type' },
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
      }),
    ),
    annotations: t.ReadonlyOptional(t.Union([AnnotationsSchema, t.Null()])),
  },
  {
    example: {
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
    description: 'A meter is a configuration that defines how to match and aggregate events.',
  },
)

export const MeterCreateSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Display name',
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      }),
    ),
    slug: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      example: 'tokens_total',
      description:
        'A unique, human-readable identifier for the meter.\nMust consist only alphanumeric and underscore characters.',
    }),
    aggregation: MeterAggregationSchema,
    eventType: t.String({
      minLength: 1,
      example: 'prompt',
      description: 'The event type to aggregate.',
    }),
    eventFrom: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The date since the meter should include events.\nUseful to skip old events.\nIf not specified, all historical events are included.',
      }),
    ),
    valueProperty: t.Optional(
      t.String({
        minLength: 1,
        example: '$.tokens',
        description:
          "JSONPath expression to extract the value from the ingested event's data property.\n\nThe ingested value for SUM, AVG, MIN, and MAX aggregations is a number or a string that can be parsed to a number.\n\nFor UNIQUE_COUNT aggregation, the ingested value must be a string. For COUNT aggregation the valueProperty is ignored.",
      }),
    ),
    groupBy: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { type: '$.type' },
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
      }),
    ),
  },
  {
    example: {
      slug: 'tokens_total',
      name: 'Tokens Total',
      description: 'AI Token Usage',
      aggregation: 'SUM',
      eventType: 'prompt',
      valueProperty: '$.tokens',
      groupBy: { model: '$.model', type: '$.type' },
    },
    description: 'A meter create model.',
  },
)

export const MeterOrderBySchema = t.UnionEnum(
  ['key', 'name', 'aggregation', 'createdAt', 'updatedAt'],
  { description: 'Order by options for meters.', default: undefined },
)

export const WindowSizeSchema = t.UnionEnum(['MINUTE', 'HOUR', 'DAY', 'MONTH'], {
  description: 'Aggregation window size.',
  default: undefined,
})

export const MeterQueryRequestSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 36,
        example: 'f74e58ed-94ce-4041-ae06-cf45420451a3',
        description: 'Client ID\nUseful to track progress of a query.',
      }),
    ),
    from: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'Start date-time in RFC 3339 format.\n\nInclusive.',
      }),
    ),
    to: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'End date-time in RFC 3339 format.\n\nInclusive.',
      }),
    ),
    windowSize: t.Optional(WindowSizeSchema),
    windowTimeZone: t.Optional(
      t.String({
        example: 'UTC',
        description:
          'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
        default: 'UTC',
      }),
    ),
    subject: t.Optional(
      t.Array(t.String(), {
        maxItems: 100,
        example: ['subject-1', 'subject-2'],
        description: 'Filtering by multiple subjects.',
      }),
    ),
    filterCustomerId: t.Optional(
      t.Array(t.String(), {
        maxItems: 100,
        example: ['id-1', 'id-2'],
        description: 'Filtering by multiple customers.',
      }),
    ),
    filterGroupBy: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        example: { model: ['gpt-4-turbo', 'gpt-4o'], type: ['prompt'] },
        description: 'Simple filter for group bys with exact match.',
      }),
    ),
    advancedMeterGroupByFilters: t.Optional(
      t.Record(t.String(), FilterStringSchema, {
        example: { model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } },
        description:
          'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
      }),
    ),
    groupBy: t.Optional(
      t.Array(t.String(), {
        maxItems: 100,
        example: ['model', 'type'],
        description:
          'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
      }),
    ),
  },
  { description: 'A meter query request.' },
)

export const MeterQueryRowSchema = t.Object(
  {
    value: t.Number({ format: 'double', description: 'The aggregated value.' }),
    windowStart: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The start of the window the value is aggregated over.',
    }),
    windowEnd: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The end of the window the value is aggregated over.',
    }),
    subject: t.Union([
      t.String({
        description:
          'The subject the value is aggregated over.\nIf not specified, the value is aggregated over all subjects.',
      }),
      t.Null(),
    ]),
    customerId: t.Optional(
      t.String({ description: 'The customer ID the value is aggregated over.' }),
    ),
    groupBy: t.Record(t.String(), t.Union([t.String(), t.Null()]), {
      description: 'The group by values the value is aggregated over.',
    }),
  },
  {
    example: {
      value: 12,
      windowStart: '2023-01-01T00:00:00Z',
      windowEnd: '2023-01-02T00:00:00Z',
      subject: 'customer-1',
      groupBy: { model: 'gpt-4-turbo', type: 'prompt' },
    },
    description: 'A row in the result of a meter query.',
  },
)

export const MeterQueryResultSchema = t.Object(
  {
    from: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The start of the period the usage is queried from.\nIf not specified, the usage is queried from the beginning of time.',
      }),
    ),
    to: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The end of the period the usage is queried to.\nIf not specified, the usage is queried up to the current time.',
      }),
    ),
    windowSize: t.Optional(WindowSizeSchema),
    data: t.Array(MeterQueryRowSchema, {
      description: 'The usage data.\nIf no data is available, an empty array is returned.',
    }),
  },
  {
    example: {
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
    description: 'The result of a meter query.',
  },
)

export const MeterUpdateSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Display name',
        description:
          'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
      }),
    ),
    groupBy: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { type: '$.type' },
        description:
          'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
      }),
    ),
  },
  {
    example: {
      name: 'Tokens Total',
      description: 'AI Token Usage',
      groupBy: { model: '$.model', type: '$.type' },
    },
    description:
      'A meter update model.\n\nOnly the properties that can be updated are included.\nFor example, the slug and aggregation cannot be updated.',
  },
)

export const NotFoundProblemResponseSchema = UnexpectedProblemResponseSchema

export const NotImplementedProblemResponseSchema = UnexpectedProblemResponseSchema

export const NotificationEventTypeSchema = t.UnionEnum(
  ['entitlements.balance.threshold', 'entitlements.reset', 'invoice.created', 'invoice.updated'],
  { description: 'Type of the notification event.', default: undefined },
)

export const NotificationChannelWebhookSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        title: 'Channel Unique Identifier',
        description: 'Identifies the notification channel.',
        readOnly: true,
      }),
    ),
    type: t.Literal('WEBHOOK', {
      title: 'Channel Type',
      description: 'Notification channel type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'customer-webhook',
      title: 'Channel Name',
      description: 'User friendly name of the channel.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Channel Disabled',
        description: 'Whether the channel is disabled or not.',
        default: false,
      }),
    ),
    eventTypeFilter: t.ReadonlyOptional(
      t.Array(NotificationEventTypeSchema, {
        description:
          'Event types subscribed to by this channel, using legacy names.\nAn empty list means no events are forwarded.',
        readOnly: true,
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    url: t.String({
      example: 'https://example.com/webhook',
      title: 'Webhook URL',
      description: 'Webhook URL where the notification is sent.',
    }),
    customHeaders: t.Optional(
      t.Record(t.String(), t.String(), {
        title: 'Custom HTTP Headers',
        description: 'Custom HTTP headers sent as part of the webhook request.',
      }),
    ),
    signingSecret: t.Optional(
      t.String({
        pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
        example: 'whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8',
        title: 'Signing Secret',
        description:
          'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
      }),
    ),
  },
  { description: 'Notification channel with webhook type.' },
)

export const NotificationChannelSchema = NotificationChannelWebhookSchema

export const NotificationChannelWebhookCreateRequestSchema = t.Object(
  {
    type: t.Literal('WEBHOOK', {
      title: 'Channel Type',
      description: 'Notification channel type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'customer-webhook',
      title: 'Channel Name',
      description: 'User friendly name of the channel.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Channel Disabled',
        description: 'Whether the channel is disabled or not.',
        default: false,
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    url: t.String({
      example: 'https://example.com/webhook',
      title: 'Webhook URL',
      description: 'Webhook URL where the notification is sent.',
    }),
    customHeaders: t.Optional(
      t.Record(t.String(), t.String(), {
        title: 'Custom HTTP Headers',
        description: 'Custom HTTP headers sent as part of the webhook request.',
      }),
    ),
    signingSecret: t.Optional(
      t.String({
        pattern: '^(whsec_)?[a-zA-Z0-9+/=]{32,100}$',
        example: 'whsec_S6g2HLnTwd9AhHwUIMFggVS9OfoPafN8',
        title: 'Signing Secret',
        description:
          'Signing secret used for webhook request validation on the receiving end.\n\nFormat: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24',
      }),
    ),
  },
  {
    description:
      'Request with input parameters for creating new notification channel with webhook type.',
  },
)

export const NotificationChannelCreateRequestSchema = NotificationChannelWebhookCreateRequestSchema

export const NotificationChannelTypeSchema = t.Literal('WEBHOOK', {
  description: 'Type of the notification channel.',
})

export const NotificationChannelMetaSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        title: 'Channel Unique Identifier',
        description: 'Identifies the notification channel.',
        readOnly: true,
      }),
    ),
    type: NotificationChannelTypeSchema,
  },
  { description: 'Metadata only fields of a notification channel.' },
)

export const NotificationChannelOrderBySchema = t.UnionEnum(
  ['id', 'type', 'createdAt', 'updatedAt'],
  { description: 'Order by options for notification channels.', default: undefined },
)

export const NotificationChannelPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(NotificationChannelSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const NotificationRuleBalanceThresholdValueTypeSchema = t.UnionEnum(
  ['PERCENT', 'NUMBER', 'balance_value', 'usage_percentage', 'usage_value'],
  {
    title: 'Notification balance threshold type',
    description:
      'Type of the rule in the balance threshold specification:\n* `balance_value`: threshold defined by the remaining balance value based on usage and the total of grants in the current usage period\n* `usage_percentage`: threshold defined by the usage percentage compared to the total of grants in the current usage period\n* `usage_value`: threshold defined by the usage value in the current usage period\n* `NUMBER` (**deprecated**): see `usage_value`\n* `PERCENT` (**deprecated**): see `usage_percentage`',
    default: undefined,
  },
)

export const NotificationRuleBalanceThresholdValueSchema = t.Object(
  {
    value: t.Number({
      format: 'double',
      example: 100,
      title: 'Threshold Value',
      description: 'Value of the threshold.',
    }),
    type: NotificationRuleBalanceThresholdValueTypeSchema,
  },
  { description: 'Threshold value with multiple supported types.' },
)

export const NotificationRuleBalanceThresholdSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        title: 'Rule Unique Identifier',
        description: 'Identifies the notification rule.',
        readOnly: true,
      }),
    ),
    type: t.Literal('entitlements.balance.threshold', {
      title: 'Rule Type',
      description: 'Notification rule type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Balance threshold reached',
      title: 'Rule Name',
      description: 'The user friendly name of the notification rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Rule Disabled',
        description: 'Whether the rule is disabled or not.',
        default: false,
      }),
    ),
    channels: t.Array(NotificationChannelMetaSchema, {
      title: 'Channels assigned to Rule',
      description: 'List of notification channels the rule applies to.',
    }),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    thresholds: t.Array(NotificationRuleBalanceThresholdValueSchema, {
      minItems: 1,
      maxItems: 10,
      title: 'Entitlement Balance Thresholds',
      description: 'List of thresholds the rule suppose to be triggered.',
    }),
    features: t.Optional(
      t.Array(FeatureMetaSchema, {
        minItems: 1,
        title: 'Features',
        description: 'Optional field containing list of features the rule applies to.',
      }),
    ),
  },
  { description: 'Notification rule with entitlements.balance.threshold type.' },
)

export const NotificationRuleEntitlementResetSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        title: 'Rule Unique Identifier',
        description: 'Identifies the notification rule.',
        readOnly: true,
      }),
    ),
    type: t.Literal('entitlements.reset', {
      title: 'Rule Type',
      description: 'Notification rule type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Balance threshold reached',
      title: 'Rule Name',
      description: 'The user friendly name of the notification rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Rule Disabled',
        description: 'Whether the rule is disabled or not.',
        default: false,
      }),
    ),
    channels: t.Array(NotificationChannelMetaSchema, {
      title: 'Channels assigned to Rule',
      description: 'List of notification channels the rule applies to.',
    }),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    features: t.Optional(
      t.Array(FeatureMetaSchema, {
        minItems: 1,
        title: 'Features',
        description: 'Optional field containing list of features the rule applies to.',
      }),
    ),
  },
  { description: 'Notification rule with entitlements.reset type.' },
)

export const NotificationRuleInvoiceCreatedSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        title: 'Rule Unique Identifier',
        description: 'Identifies the notification rule.',
        readOnly: true,
      }),
    ),
    type: t.Literal('invoice.created', {
      title: 'Rule Type',
      description: 'Notification rule type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Balance threshold reached',
      title: 'Rule Name',
      description: 'The user friendly name of the notification rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Rule Disabled',
        description: 'Whether the rule is disabled or not.',
        default: false,
      }),
    ),
    channels: t.Array(NotificationChannelMetaSchema, {
      title: 'Channels assigned to Rule',
      description: 'List of notification channels the rule applies to.',
    }),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
  },
  { description: 'Notification rule with invoice.created type.' },
)

export const NotificationRuleInvoiceUpdatedSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        title: 'Rule Unique Identifier',
        description: 'Identifies the notification rule.',
        readOnly: true,
      }),
    ),
    type: t.Literal('invoice.updated', {
      title: 'Rule Type',
      description: 'Notification rule type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Balance threshold reached',
      title: 'Rule Name',
      description: 'The user friendly name of the notification rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Rule Disabled',
        description: 'Whether the rule is disabled or not.',
        default: false,
      }),
    ),
    channels: t.Array(NotificationChannelMetaSchema, {
      title: 'Channels assigned to Rule',
      description: 'List of notification channels the rule applies to.',
    }),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
  },
  { description: 'Notification rule with invoice.updated type.' },
)

export const NotificationRuleSchema = t.Union(
  [
    NotificationRuleBalanceThresholdSchema,
    NotificationRuleEntitlementResetSchema,
    NotificationRuleInvoiceCreatedSchema,
    NotificationRuleInvoiceUpdatedSchema,
  ],
  { description: 'Notification Rule.' },
)

export const NotificationEventDeliveryStatusStateSchema = t.UnionEnum(
  ['SUCCESS', 'FAILED', 'SENDING', 'PENDING', 'RESENDING'],
  {
    title: 'Delivery State',
    description: 'The delivery state of the notification event to the channel.',
    default: undefined,
  },
)

export const NotificationEventDeliveryAttemptSchema = t.Object(
  {
    state: t.Readonly(NotificationEventDeliveryStatusStateSchema),
    response: t.Readonly(EventDeliveryAttemptResponseSchema),
    timestamp: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Timestamp of the delivery attempt',
        description: 'Timestamp of the delivery attempt.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The delivery attempt of the notification event.' },
)

export const NotificationEventDeliveryStatusSchema = t.Object(
  {
    state: t.Readonly(NotificationEventDeliveryStatusStateSchema),
    reason: t.Readonly(
      t.String({
        example: 'Failed to dispatch event due to provider error.',
        title: 'State Reason',
        description: 'The reason of the last deliverry state update.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the status was last updated in RFC 3339 format.',
        readOnly: true,
      }),
    ),
    channel: t.Readonly(NotificationChannelMetaSchema),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    nextAttempt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Timestamp of the next delivery attempt',
        description:
          'Timestamp of the next delivery attempt. If null it means there will be no more delivery attempts.',
        readOnly: true,
      }),
    ),
    attempts: t.Readonly(
      t.Array(NotificationEventDeliveryAttemptSchema, {
        title: 'Delivery Attempts',
        description: 'List of delivery attempts.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The delivery status of the notification event.' },
)

export const SubjectSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'A unique identifier for the subject.',
        readOnly: true,
      }),
    ),
    key: t.String({
      example: 'customer-db-id-123',
      description:
        'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
    }),
    displayName: t.Optional(
      t.Union([
        t.String({
          example: 'Customer Name',
          description: 'A human-readable display name for the subject.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Union([
        t.Record(t.String(), t.Unknown(), {
          example: { hubspotId: '123456' },
          description: 'Metadata for the subject.',
        }),
        t.Null(),
      ]),
    ),
    currentPeriodStart: t.Optional(
      t.Date({
        example: '2023-01-01T00:00:00Z',
        description: 'The start of the current period for the subject.',
        deprecated: true,
      }),
    ),
    currentPeriodEnd: t.Optional(
      t.Date({
        example: '2023-02-01T00:00:00Z',
        description: 'The end of the current period for the subject.',
        deprecated: true,
      }),
    ),
    stripeCustomerId: t.Optional(
      t.Union([
        t.String({
          example: 'cus_JMOlctsKV8',
          description: 'The Stripe customer ID for the subject.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      createdAt: '2025-01-01T01:01:01.001Z',
      updatedAt: '2025-02-01T01:01:01.001Z',
      deletedAt: '2025-03-01T01:01:01.001Z',
      id: '01G65Z755AFWAKHE12NY0CQ9FH',
      key: 'customer-id',
      displayName: 'Customer Name',
      metadata: { hubspotId: '123456' },
      stripeCustomerId: 'cus_JMOlctsKV8',
    },
    description:
      'A subject is a unique identifier for a usage attribution by its key.\nSubjects only exist in the concept of metering.\nSubjects are optional to create and work as an enrichment for the subject key like displayName, metadata, etc.\nSubjects are useful when you are reporting usage events with your own database ID but want to enrich the subject with a human-readable name or metadata.\nFor most use cases, a subject is equivalent to a customer.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
    deprecated: true,
  },
)

export const NotificationEventEntitlementValuePayloadBaseSchema = t.Object(
  {
    entitlement: t.Readonly(EntitlementMeteredSchema),
    feature: t.Readonly(FeatureSchema),
    subject: t.Readonly(SubjectSchema),
    value: t.Readonly(EntitlementValueSchema),
    customer: t.ReadonlyOptional(CustomerSchema),
  },
  { description: 'Base data for any payload with entitlement entitlement value.' },
)

export const NotificationEventResetPayloadSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01J2KNP1YTXQRXHTDJ4KPR7PZ0',
        title: 'Notification Event Identifier',
        description: 'A unique identifier for the notification event the payload belongs to.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(
      t.Literal('entitlements.reset', {
        title: 'Notification Event Type',
        description: 'Type of the notification event.',
        readOnly: true,
      }),
    ),
    timestamp: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        readOnly: true,
      }),
    ),
    data: t.Readonly(NotificationEventEntitlementValuePayloadBaseSchema),
  },
  { description: 'Payload for notification event with `entitlements.reset` type.' },
)

export const NotificationEventBalanceThresholdPayloadDataSchema = t.Object(
  {
    entitlement: t.Readonly(EntitlementMeteredSchema),
    feature: t.Readonly(FeatureSchema),
    subject: t.Readonly(SubjectSchema),
    value: t.Readonly(EntitlementValueSchema),
    customer: t.ReadonlyOptional(CustomerSchema),
    threshold: t.Readonly(NotificationRuleBalanceThresholdValueSchema),
  },
  {
    description:
      'Data of the payload for notification event with `entitlements.balance.threshold` type.',
  },
)

export const NotificationEventBalanceThresholdPayloadSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01J2KNP1YTXQRXHTDJ4KPR7PZ0',
        title: 'Notification Event Identifier',
        description: 'A unique identifier for the notification event the payload belongs to.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(
      t.Literal('entitlements.balance.threshold', {
        title: 'Notification Event Type',
        description: 'Type of the notification event.',
        readOnly: true,
      }),
    ),
    timestamp: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        readOnly: true,
      }),
    ),
    data: t.Readonly(NotificationEventBalanceThresholdPayloadDataSchema),
  },
  { description: 'Payload for notification event with `entitlements.balance.threshold` type.' },
)

export const NotificationEventInvoiceCreatedPayloadSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01J2KNP1YTXQRXHTDJ4KPR7PZ0',
        title: 'Notification Event Identifier',
        description: 'A unique identifier for the notification event the payload belongs to.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(
      t.Literal('invoice.created', {
        title: 'Notification Event Type',
        description: 'Type of the notification event.',
        readOnly: true,
      }),
    ),
    timestamp: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        readOnly: true,
      }),
    ),
    data: t.Readonly(InvoiceSchema),
  },
  { description: 'Payload for notification event with `invoice.created` type.' },
)

export const NotificationEventInvoiceUpdatedPayloadSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01J2KNP1YTXQRXHTDJ4KPR7PZ0',
        title: 'Notification Event Identifier',
        description: 'A unique identifier for the notification event the payload belongs to.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(
      t.Literal('invoice.updated', {
        title: 'Notification Event Type',
        description: 'Type of the notification event.',
        readOnly: true,
      }),
    ),
    timestamp: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        readOnly: true,
      }),
    ),
    data: t.Readonly(InvoiceSchema),
  },
  { description: 'Payload for notification event with `invoice.updated` type.' },
)

export const NotificationEventPayloadSchema = t.Union(
  [
    NotificationEventResetPayloadSchema,
    NotificationEventBalanceThresholdPayloadSchema,
    NotificationEventInvoiceCreatedPayloadSchema,
    NotificationEventInvoiceUpdatedPayloadSchema,
  ],
  { description: 'The delivery status of the notification event.' },
)

export const NotificationEventSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01J2KNP1YTXQRXHTDJ4KPR7PZ0',
        title: 'Event Identifier',
        description: 'A unique identifier of the notification event.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(NotificationEventTypeSchema),
    createdAt: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp when the notification event was created in RFC 3339 format.',
        readOnly: true,
      }),
    ),
    rule: t.Readonly(NotificationRuleSchema),
    deliveryStatus: t.Readonly(
      t.Array(NotificationEventDeliveryStatusSchema, {
        title: 'Delivery Status',
        description: 'The delivery status of the notification event.',
        readOnly: true,
      }),
    ),
    payload: t.Readonly(NotificationEventPayloadSchema),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
  },
  { description: 'Type of the notification event.' },
)

export const NotificationEventOrderBySchema = t.UnionEnum(['id', 'createdAt'], {
  description: 'Order by options for notification channels.',
  default: undefined,
})

export const NotificationEventPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(NotificationEventSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const NotificationEventResendRequestSchema = t.Object(
  {
    channels: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        {
          title: 'Channels',
          description: 'Notification channels to which the event should be re-sent.',
        },
      ),
    ),
  },
  { description: 'A notification event that will be re-sent.' },
)

export const NotificationRuleBalanceThresholdCreateRequestSchema = t.Object(
  {
    type: t.Literal('entitlements.balance.threshold', {
      title: 'Rule Type',
      description: 'Notification rule type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Balance threshold reached',
      title: 'Rule Name',
      description: 'The user friendly name of the notification rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Rule Disabled',
        description: 'Whether the rule is disabled or not.',
        default: false,
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    thresholds: t.Array(NotificationRuleBalanceThresholdValueSchema, {
      minItems: 1,
      maxItems: 10,
      title: 'Entitlement Balance Thresholds',
      description: 'List of thresholds the rule suppose to be triggered.',
    }),
    channels: t.Array(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      }),
      {
        minItems: 1,
        title: 'Channels',
        description: 'List of notification channels the rule is applied to.',
      },
    ),
    features: t.Optional(
      t.Array(
        t.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
          description:
            'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
        }),
        {
          minItems: 1,
          title: 'Features',
          description:
            'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
        },
      ),
    ),
  },
  {
    description:
      'Request with input parameters for creating new notification rule with entitlements.balance.threshold type.',
  },
)

export const NotificationRuleEntitlementResetCreateRequestSchema = t.Object(
  {
    type: t.Literal('entitlements.reset', {
      title: 'Rule Type',
      description: 'Notification rule type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Balance threshold reached',
      title: 'Rule Name',
      description: 'The user friendly name of the notification rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Rule Disabled',
        description: 'Whether the rule is disabled or not.',
        default: false,
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    channels: t.Array(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      }),
      {
        minItems: 1,
        title: 'Channels',
        description: 'List of notification channels the rule is applied to.',
      },
    ),
    features: t.Optional(
      t.Array(
        t.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
          description:
            'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
        }),
        {
          minItems: 1,
          title: 'Features',
          description:
            'Optional field for defining the scope of notification by feature. It may contain features by id or key.',
        },
      ),
    ),
  },
  {
    description:
      'Request with input parameters for creating new notification rule with entitlements.reset type.',
  },
)

export const NotificationRuleInvoiceCreatedCreateRequestSchema = t.Object(
  {
    type: t.Literal('invoice.created', {
      title: 'Rule Type',
      description: 'Notification rule type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Balance threshold reached',
      title: 'Rule Name',
      description: 'The user friendly name of the notification rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Rule Disabled',
        description: 'Whether the rule is disabled or not.',
        default: false,
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    channels: t.Array(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      }),
      {
        minItems: 1,
        title: 'Channels',
        description: 'List of notification channels the rule is applied to.',
      },
    ),
  },
  {
    description:
      'Request with input parameters for creating new notification rule with invoice.created type.',
  },
)

export const NotificationRuleInvoiceUpdatedCreateRequestSchema = t.Object(
  {
    type: t.Literal('invoice.updated', {
      title: 'Rule Type',
      description: 'Notification rule type.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Balance threshold reached',
      title: 'Rule Name',
      description: 'The user friendly name of the notification rule.',
    }),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Rule Disabled',
        description: 'Whether the rule is disabled or not.',
        default: false,
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    channels: t.Array(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      }),
      {
        minItems: 1,
        title: 'Channels',
        description: 'List of notification channels the rule is applied to.',
      },
    ),
  },
  {
    description:
      'Request with input parameters for creating new notification rule with invoice.updated  type.',
  },
)

export const NotificationRuleCreateRequestSchema = t.Union(
  [
    NotificationRuleBalanceThresholdCreateRequestSchema,
    NotificationRuleEntitlementResetCreateRequestSchema,
    NotificationRuleInvoiceCreatedCreateRequestSchema,
    NotificationRuleInvoiceUpdatedCreateRequestSchema,
  ],
  { description: 'Union type for requests creating new notification rule with certain type.' },
)

export const NotificationRuleMetaSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        title: 'Rule Unique Identifier',
        description: 'Identifies the notification rule.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(NotificationEventTypeSchema),
  },
  { description: 'Metadata only fields of a notification channel.' },
)

export const NotificationRuleOrderBySchema = t.UnionEnum(['id', 'type', 'createdAt', 'updatedAt'], {
  description: 'Order by options for notification channels.',
  default: undefined,
})

export const NotificationRulePaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(NotificationRuleSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const OAuth2AuthorizationCodeGrantErrorTypeSchema = t.UnionEnum(
  [
    'invalid_request',
    'unauthorized_client',
    'access_denied',
    'unsupported_response_type',
    'invalid_scope',
    'server_error',
    'temporarily_unavailable',
  ],
  { description: 'OAuth2 authorization code grant error types.', default: undefined },
)

export const PackagePriceSchema = t.Object(
  {
    type: t.Literal('package', { description: 'The type of the price.' }),
    amount: NumericSchema,
    quantityPerPackage: NumericSchema,
  },
  {
    description:
      'Package price.\n\nThe item is sold in packages. Each package contains quantityPerPackage items, the price of the\npackage is set in amount.\n\nThe total price of the usage will be enough packages that can accomodate all the usage.\n\nExamples (given a package size of 20, and an amount of $10):\n- if the quantity is 98, the price will be 5*$10=$50.\n- if the quantity is zero, the price will be 0*$10=$0, as even the first package is not purchased.\n- if the quantity is 20, the price will be 1*$10=$10, as the usage fits into the first package.\n- if the quantity is 20.1, the price will be 2*$10=$20, as the additional 0.1 usage (compared to the\nprevious example) requires a new package.',
  },
)

export const PaymentTermTypeSchema = t.UnionEnum(['due_date', 'instant'], {
  description: 'PaymentTermType defines the type of terms to be applied.',
  default: undefined,
})

export const PlanStatusSchema = t.UnionEnum(['draft', 'active', 'archived', 'scheduled'], {
  description: 'The status of a plan.',
  default: undefined,
})

export const PlanSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'Key',
      description: 'A semi-unique identifier for the resource.',
    }),
    alignment: t.Optional(AlignmentSchema),
    version: t.Readonly(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        title: 'Version',
        description: 'Version of the plan. Incremented when the plan is updated.',
        default: 1,
        readOnly: true,
      }),
    ),
    currency: CurrencyCodeSchema,
    billingCadence: t.String({
      format: 'duration',
      example: 'P1M',
      title: 'Billing cadence',
      description:
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    }),
    proRatingConfig: t.Optional(ProRatingConfigSchema),
    effectiveFrom: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Effective start date',
        description:
          'The date and time when the plan becomes effective. When not specified, the plan is a draft.',
        readOnly: true,
      }),
    ),
    effectiveTo: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Effective end date',
        description:
          'The date and time when the plan is no longer effective. When not specified, the plan is effective indefinitely.',
        readOnly: true,
      }),
    ),
    status: t.Readonly(PlanStatusSchema),
    settlementMode: t.Optional(BillingSettlementModeSchema),
    phases: t.Array(PlanPhaseSchema, {
      minItems: 1,
      title: 'Plan phases',
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
    validationErrors: t.Readonly(
      t.Union([
        t.Array(ValidationErrorSchema, {
          title: 'Validation errors',
          description: 'List of validation errors.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Plans provide a template for subscriptions.' },
)

export const PlanAddonSchema = t.Object(
  {
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    metadata: t.Optional(MetadataSchema),
    addon: t.Readonly(AddonSchema),
    fromPlanPhase: t.String({
      title: 'The plan phase from the add-on becomes purchasable',
      description: 'The key of the plan phase from the add-on becomes available for purchase.',
    }),
    maxQuantity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Max quantity of the add-on',
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      }),
    ),
    validationErrors: t.Readonly(
      t.Union([
        t.Array(ValidationErrorSchema, {
          title: 'Validation errors',
          description: 'List of validation errors.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The PlanAddon describes the association between a plan and add-on.' },
)

export const PlanAddonCreateSchema = t.Object(
  {
    metadata: t.Optional(MetadataSchema),
    fromPlanPhase: t.String({
      title: 'The plan phase from the add-on becomes purchasable',
      description: 'The key of the plan phase from the add-on becomes available for purchase.',
    }),
    maxQuantity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Max quantity of the add-on',
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      }),
    ),
    addonId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      title: 'Add-on unique identifier',
      description: 'The add-on unique identifier in ULID format.',
    }),
  },
  { description: 'A plan add-on assignment create request.' },
)

export const PlanAddonOrderBySchema = t.UnionEnum(
  ['id', 'key', 'version', 'created_at', 'updated_at'],
  { description: 'Order by options for plan add-on assignments.', default: undefined },
)

export const PlanAddonPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(PlanAddonSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const PlanAddonReplaceUpdateSchema = t.Object(
  {
    metadata: t.Optional(MetadataSchema),
    fromPlanPhase: t.String({
      title: 'The plan phase from the add-on becomes purchasable',
      description: 'The key of the plan phase from the add-on becomes available for purchase.',
    }),
    maxQuantity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Max quantity of the add-on',
        description:
          'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
      }),
    ),
  },
  { description: 'Resource update operation model.' },
)

export const PlanCreateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      title: 'Key',
      description: 'A semi-unique identifier for the resource.',
    }),
    alignment: t.Optional(AlignmentSchema),
    currency: CurrencyCodeSchema,
    billingCadence: t.String({
      format: 'duration',
      example: 'P1M',
      title: 'Billing cadence',
      description:
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    }),
    proRatingConfig: t.Optional(ProRatingConfigSchema),
    settlementMode: t.Optional(BillingSettlementModeSchema),
    phases: t.Array(PlanPhaseSchema, {
      minItems: 1,
      title: 'Plan phases',
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
  },
  { description: 'Resource create operation model.' },
)

export const PlanOrderBySchema = t.UnionEnum(['id', 'key', 'version', 'created_at', 'updated_at'], {
  description: 'Order by options for plans.',
  default: undefined,
})

export const PlanPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(PlanSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const PlanReferenceInputSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'The plan key.',
    }),
    version: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The plan version.' })),
  },
  { description: 'References an exact plan defaulting to the current active version.' },
)

export const PlanReplaceUpdateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    alignment: t.Optional(AlignmentSchema),
    billingCadence: t.String({
      format: 'duration',
      example: 'P1M',
      title: 'Billing cadence',
      description:
        'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
    }),
    proRatingConfig: t.Optional(ProRatingConfigSchema),
    settlementMode: t.Optional(BillingSettlementModeSchema),
    phases: t.Array(PlanPhaseSchema, {
      minItems: 1,
      title: 'Plan phases',
      description:
        "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
    }),
  },
  { description: 'Resource update operation model.' },
)

export const PlanSubscriptionChangeSchema = t.Object(
  {
    timing: SubscriptionTimingSchema,
    alignment: t.Optional(AlignmentSchema),
    metadata: t.Optional(MetadataSchema),
    plan: PlanReferenceInputSchema,
    startingPhase: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of the Subscription. If not provided the plan name is used.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description for the Subscription.' })),
    billingAnchor: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the previous subscription billing anchor will be used.',
      }),
    ),
    settlementMode: t.Optional(BillingSettlementModeSchema),
    costBasisMode: t.Optional(SubscriptionCostBasisModeSchema),
  },
  { description: 'Change subscription based on plan.' },
)

export const PlanSubscriptionCreateSchema = t.Object(
  {
    alignment: t.Optional(AlignmentSchema),
    metadata: t.Optional(MetadataSchema),
    plan: PlanReferenceInputSchema,
    startingPhase: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The key of the phase to start the subscription in.\nIf not provided, the subscription will start in the first phase of the plan.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of the Subscription. If not provided the plan name is used.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description for the Subscription.' })),
    settlementMode: t.Optional(BillingSettlementModeSchema),
    costBasisMode: t.Optional(SubscriptionCostBasisModeSchema),
    timing: t.Optional(SubscriptionTimingSchema),
    customerId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description:
          'The ID of the customer. Provide either the key or ID. Has presedence over the key.',
      }),
    ),
    customerKey: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description: 'The key of the customer. Provide either the key or ID.',
      }),
    ),
    billingAnchor: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The billing anchor of the subscription. The provided date will be normalized according to the billing cadence to the nearest recurrence before start time. If not provided, the subscription start time will be used.',
      }),
    ),
    billingStartsAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          "When billing starts for the subscription. Nothing is billed for service before this time, while access,\nentitlements and metering start with the subscription. Use it when the time before was already billed elsewhere,\nfor example when importing a subscription from another billing system.\n\nIt cannot be before the start of the subscription and cannot be changed later. On subscriptions billed through\ninvoice lines it must be the start of a billing period. If not provided, billing starts with the subscription.\n\nWhen billing starts inside a billing period, we recommend enabling price pro-rating (`prorate_prices`) on the\nplan. Without it that billing period's flat fees are billed in full.",
      }),
    ),
  },
  { title: 'Create from plan', description: 'Create subscription based on plan.' },
)

export const PortalTokenSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        readOnly: true,
      }),
    ),
    subject: t.String({ example: 'customer-1' }),
    expiresAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        readOnly: true,
      }),
    ),
    expired: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    createdAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          '[RFC3339](https://tools.ietf.org/html/rfc3339) formatted date-time string in UTC.',
        readOnly: true,
      }),
    ),
    token: t.ReadonlyOptional(
      t.String({
        example:
          'om_portal_IAnD3PpWW2A2Wr8m9jfzeHlGX8xmCXwG.y5q4S-AWqFu6qjfaFz0zQq4Ez28RsnyVwJffX5qxMvo',
        description: 'The token is only returned at creation.',
        readOnly: true,
      }),
    ),
    allowedMeterSlugs: t.Optional(
      t.Array(t.String(), {
        example: ['tokens_total'],
        description: 'Optional, if defined only the specified meters will be allowed.',
      }),
    ),
  },
  {
    description:
      "A consumer portal token.\n\nValidator doesn't obey required for readOnly properties\nSee: https://github.com/stoplightio/spectral/issues/1274",
  },
)

export const PreconditionFailedProblemResponseSchema = UnexpectedProblemResponseSchema

export const TieredPriceSchema = t.Object(
  {
    type: t.Literal('tiered', {
      description: 'The type of the price.\n\nOne of: flat, unit, or tiered.',
    }),
    mode: TieredPriceModeSchema,
    tiers: t.Array(PriceTierSchema, {
      minItems: 1,
      title: 'Tiers',
      description:
        'The tiers of the tiered price.\nAt least one price component is required in each tier.',
    }),
  },
  { description: 'Tiered price.' },
)

export const PriceSchema = t.Union(
  [FlatPriceSchema, UnitPriceSchema, TieredPriceSchema, DynamicPriceSchema, PackagePriceSchema],
  { description: 'Price.\nOne of: flat, unit, or tiered.' },
)

export const PriceTypeSchema = t.UnionEnum(['flat', 'unit', 'tiered', 'dynamic', 'package'], {
  description: 'The type of the price.',
  default: undefined,
})

export const ProgressSchema = t.Object(
  {
    success: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Success is the number of items that succeeded',
    }),
    failed: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Failed is the number of items that failed',
    }),
    total: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'The total number of items to process',
    }),
    updatedAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time the progress was last updated',
    }),
  },
  { description: 'Progress describes a progress of a task.' },
)

export const RateCardTypeSchema = t.UnionEnum(['flat_fee', 'usage_based'], {
  description: 'The type of the rate card.',
  default: undefined,
})

export const ResetEntitlementUsageInputSchema = t.Object(
  {
    effectiveAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
      }),
    ),
    retainAnchor: t.Optional(
      t.Boolean({
        description:
          'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
      }),
    ),
    preserveOverage: t.Optional(
      t.Boolean({
        description:
          "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
      }),
    ),
  },
  { description: 'Reset parameters' },
)

export const ServiceUnavailableProblemResponseSchema = UnexpectedProblemResponseSchema

export const SortOrderSchema = t.UnionEnum(['ASC', 'DESC'], {
  description: 'The order direction.',
  default: undefined,
})

export const SpendCommitmentsSchema = t.Object(
  { minimumAmount: t.Optional(NumericSchema), maximumAmount: t.Optional(NumericSchema) },
  {
    description:
      'Spending commitments.\nThe customer is committed to spend at least the minimum amount and at most the maximum amount.',
  },
)

export const StripeAPIKeyInputSchema = t.Object(
  { secretAPIKey: t.String() },
  { description: 'The Stripe API key input.\nUsed to authenticate with the Stripe API.' },
)

export const StripeCustomerAppDataBaseSchema = t.Object(
  {
    stripeCustomerId: t.String({ description: 'The Stripe customer ID.' }),
    stripeDefaultPaymentMethodId: t.Optional(
      t.String({ description: 'The Stripe default payment method ID.' }),
    ),
  },
  { description: 'Stripe Customer App Data Base.' },
)

export const StripeCustomerPortalSessionSchema = t.Object(
  {
    id: t.String({
      description:
        'The ID of the customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-id',
    }),
    stripeCustomerId: t.String({ description: 'The ID of the stripe customer.' }),
    configurationId: t.String({
      description:
        'Configuration used to customize the customer portal.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-configuration',
    }),
    livemode: t.Boolean({
      description:
        'Livemode.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-livemode',
    }),
    createdAt: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description:
        'Created at.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-created',
    }),
    returnUrl: t.String({
      description:
        'Return URL.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-return_url',
    }),
    locale: t.String({
      description:
        'Status.\n  /**\nThe IETF language tag of the locale customer portal is displayed in.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object#portal_session_object-locale',
    }),
    url: t.String({
      description:
        '/**\nThe ID of the customer.The URL to redirect the customer to after they have completed\ntheir requested actions.',
    }),
  },
  {
    description:
      'Stripe customer portal session.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/object',
  },
)

export const StripeWebhookEventSchema = t.Object(
  {
    id: t.String({ description: 'The event ID.' }),
    type: t.String({ description: 'The event type.' }),
    livemode: t.Boolean({ description: 'Live mode.' }),
    created: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The event created timestamp.',
    }),
    data: t.Object({ object: t.Unknown() }, { description: 'The event data.' }),
  },
  { description: 'Stripe webhook event.' },
)

export const StripeWebhookResponseSchema = t.Object(
  {
    namespaceId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
    }),
    appId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
    }),
    customerId: t.Optional(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
      }),
    ),
    message: t.Optional(t.String()),
  },
  { description: 'Stripe webhook response.' },
)

export const SubjectUpsertSchema = t.Object(
  {
    key: t.String({
      example: 'customer-db-id-123',
      description:
        'A unique, human-readable identifier for the subject.\nThis is typically a database ID or a customer key.',
    }),
    displayName: t.Optional(
      t.Union([
        t.String({
          example: 'Customer Name',
          description: 'A human-readable display name for the subject.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Union([
        t.Record(t.String(), t.Unknown(), {
          example: { hubspotId: '123456' },
          description: 'Metadata for the subject.',
        }),
        t.Null(),
      ]),
    ),
    currentPeriodStart: t.Optional(
      t.Date({
        example: '2023-01-01T00:00:00Z',
        description: 'The start of the current period for the subject.',
        deprecated: true,
      }),
    ),
    currentPeriodEnd: t.Optional(
      t.Date({
        example: '2023-02-01T00:00:00Z',
        description: 'The end of the current period for the subject.',
        deprecated: true,
      }),
    ),
    stripeCustomerId: t.Optional(
      t.Union([
        t.String({
          example: 'cus_JMOlctsKV8',
          description: 'The Stripe customer ID for the subject.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      key: 'customer-id',
      displayName: 'Customer Name',
      metadata: { hubspotId: '123456' },
      stripeCustomerId: 'cus_JMOlctsKV8',
    },
    description:
      'A subject is a unique identifier for a user or entity.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
    deprecated: true,
  },
)

export const SubscriptionAddonTimelineSegmentSchema = t.Object(
  {
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    quantity: t.Readonly(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        title: 'Quantity',
        description: 'The quantity of the add-on for the given period.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A subscription add-on event.' },
)

export const SubscriptionAddonRateCardSchema = t.Object(
  {
    rateCard: RateCardSchema,
    affectedSubscriptionItemIds: t.Readonly(
      t.Array(
        t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
        }),
        {
          title: 'Affected subscription item IDs',
          description: 'The IDs of the subscription items that this rate card belongs to.',
          readOnly: true,
        },
      ),
    ),
  },
  { description: 'A rate card for a subscription add-on.' },
)

export const SubscriptionAddonSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    activeFrom: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence start of the resource.',
        readOnly: true,
      }),
    ),
    activeTo: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
        readOnly: true,
      }),
    ),
    addon: t.Object(
      {
        id: t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          title: 'ID',
          description: 'The ID of the add-on.',
        }),
        key: t.Readonly(
          t.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
            minLength: 1,
            maxLength: 64,
            title: 'Key',
            description: 'A semi-unique identifier for the resource.',
            readOnly: true,
          }),
        ),
        version: t.Readonly(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            title: 'Version',
            description: 'The version of the Add-on which templates this instance.',
            default: 1,
            readOnly: true,
          }),
        ),
        instanceType: t.Readonly(AddonInstanceTypeSchema),
      },
      { title: 'Addon', description: 'Partially populated add-on properties.' },
    ),
    quantityAt: t.Readonly(
      t.Date({
        example: '2025-01-05T00:00:00Z',
        title: 'QuantityAt',
        description: 'For which point in time the quantity was resolved to.',
        readOnly: true,
      }),
    ),
    quantity: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      title: 'Quantity',
      description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
    }),
    timeline: t.Readonly(
      t.Array(SubscriptionAddonTimelineSegmentSchema, {
        example: [
          { quantity: 1, activeFrom: '2025-01-01T00:00:00Z', activeTo: '2025-01-02T00:00:00Z' },
          { quantity: 0, activeFrom: '2025-01-02T00:00:00Z', activeTo: '2025-01-03T00:00:00Z' },
          { quantity: 1, activeFrom: '2025-01-03T00:00:00Z' },
        ],
        title: 'Timeline',
        description: 'The timeline of the add-on. The returned periods are sorted and continuous.',
        readOnly: true,
      }),
    ),
    subscriptionId: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'SubscriptionID',
        description: 'The ID of the subscription.',
        readOnly: true,
      }),
    ),
    rateCards: t.Readonly(
      t.Array(SubscriptionAddonRateCardSchema, {
        title: 'Rate cards',
        description: 'The rate cards of the add-on.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A subscription add-on, represents concrete instances of an add-on for a given subscription.',
  },
)

export const SubscriptionAddonCreateSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    quantity: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      title: 'Quantity',
      description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
    }),
    timing: SubscriptionTimingSchema,
    addon: t.Object(
      {
        id: t.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          example: '01G65Z755AFWAKHE12NY0CQ9FH',
          description: 'The ID of the add-on.',
        }),
      },
      { title: 'Addon', description: 'The add-on to create.' },
    ),
  },
  { description: 'A subscription add-on create body.' },
)

export const SubscriptionAddonUpdateSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'Display name',
        description: 'Human-readable name for the resource. Between 1 and 256 characters.',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    quantity: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        title: 'Quantity',
        description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
      }),
    ),
    timing: t.Optional(SubscriptionTimingSchema),
  },
  { description: 'Resource create or update operation model.' },
)

export const SubscriptionAlignmentSchema = t.Object(
  {
    billablesMustAlign: t.Optional(
      t.Boolean({
        description:
          "Whether all Billable items and RateCards must align.\nAlignment means the Price's BillingCadence must align for both duration and anchor time.",
        deprecated: true,
      }),
    ),
    currentAlignedBillingPeriod: t.Optional(PeriodSchema),
  },
  { description: 'Alignment details enriched with the current billing period.' },
)

export const SubscriptionErrorExtensionsSchema = t.Object(
  { validationErrors: t.Array(ErrorExtensionSchema) },
  { description: 'Error extensions for the Subscription Errors.' },
)

export const SubscriptionBadRequestErrorResponseSchema = t.Object(
  {
    type: t.String({
      format: 'uri',
      example: 'about:blank',
      description: 'Type contains a URI that identifies the problem type.',
      default: 'about:blank',
    }),
    title: t.String({
      example: 'Bad Request',
      description: 'A a short, human-readable summary of the problem type.',
    }),
    status: t.Optional(
      t.Integer({
        format: 'int16',
        minimum: 400,
        maximum: 599,
        example: 400,
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
      }),
    ),
    detail: t.String({
      example: 'The request body must be a JSON object.',
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    instance: t.String({
      format: 'uri',
      example: 'urn:request:local/JMOlctsKV8-000001',
      description: 'A URI reference that identifies the specific occurrence of the problem.',
    }),
    extensions: t.Optional(SubscriptionErrorExtensionsSchema),
  },
  {
    description:
      'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
  },
)

export const SubscriptionChangeSchema = t.Union(
  [PlanSubscriptionChangeSchema, CustomSubscriptionChangeSchema],
  { description: 'Change a subscription.' },
)

export const SubscriptionItemIncludedSchema = t.Object(
  { feature: FeatureSchema, entitlement: t.Optional(EntitlementSchema) },
  { description: 'Included contents like Entitlement, or the Feature.' },
)

export const SubscriptionItemSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description:
        'The identifier of the RateCard.\nSubscriptionItem/RateCard can be identified, it has a reference:\n\n1. If a Feature is associated with the SubscriptionItem, it is identified by the Feature\n1.1 It can be an ID reference, for an exact version of the Feature (Features can change across versions)\n1.2 It can be a Key reference, which always refers to the latest (active or inactive) version of a Feature\n\n2. If a Feature is not associated with the SubscriptionItem, it is referenced by the Price\n\nWe say "referenced by the Price" regardless of how a price itself is referenced, it colloquially makes sense to say "paying the same price for the same thing". In practice this should be derived from what\'s printed on the invoice line-item.',
    }),
    currency: t.ReadonlyOptional(CurrencyCodeOrCustomSchema),
    featureKey: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
        minLength: 1,
        maxLength: 64,
        description: "The feature's key (if present).",
      }),
    ),
    billingCadence: t.Union([
      t.String({
        format: 'duration',
        title: 'Billing cadence',
        description:
          'The billing cadence of the rate card.\nWhen null, the rate card is a one-time purchase.',
      }),
      t.Null(),
    ]),
    price: t.Union([RateCardUsageBasedPriceSchema, t.Null()]),
    discounts: t.Optional(DiscountsSchema),
    included: t.Optional(SubscriptionItemIncludedSchema),
    taxConfig: t.Optional(TaxConfigSchema),
  },
  {
    description:
      'The actual contents of the Subscription, what the user gets, what they pay, etc...',
  },
)

export const SubscriptionPhaseExpandedSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A locally unique identifier for the resource.',
    }),
    discounts: t.Optional(DiscountsSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time from which the phase is active.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The until which the Phase is active.',
      }),
    ),
    items: t.Array(SubscriptionItemSchema, {
      description:
        'The items of the phase. The structure is flattened to better conform to the Plan API.\nThe timelines are flattened according to the following rules:\n- for the current phase, the `items` contains only the active item for each key\n- for past phases, the `items` contains only the last item for each key\n- for future phases, the `items` contains only the first version of the item for each key',
    }),
    itemTimelines: t.Record(t.String(), t.Array(SubscriptionItemSchema), {
      description:
        'Includes all versions of the items on each key, including all edits, scheduled changes, etc...',
    }),
  },
  { description: 'Expanded subscription phase' },
)

export const SubscriptionExpandedSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The cadence start of the resource.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The cadence end of the resource.',
      }),
    ),
    annotations: t.ReadonlyOptional(AnnotationsSchema),
    status: t.Readonly(SubscriptionStatusSchema),
    customerId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The customer ID of the subscription.',
    }),
    plan: t.Optional(PlanReferenceSchema),
    currency: CurrencyCodeSchema,
    costBasisMode: t.Readonly(SubscriptionCostBasisModeSchema),
    costBasisPins: t.Readonly(
      t.Array(SubscriptionCostBasisPinSchema, {
        title: 'Pinned cost bases',
        description: 'Cost bases pinned to custom-currency pairs for this subscription.',
        readOnly: true,
      }),
    ),
    billingCadence: t.Readonly(
      t.String({
        format: 'duration',
        example: 'P1M',
        title: 'Billing cadence',
        description:
          'The billing cadence for the subscriptions.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
        readOnly: true,
      }),
    ),
    proRatingConfig: t.ReadonlyOptional(ProRatingConfigSchema),
    billingAnchor: t.Readonly(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Billing anchor',
        description: 'The normalizedbilling anchor of the subscription.',
        readOnly: true,
      }),
    ),
    billingStartsAt: t.ReadonlyOptional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        title: 'Billing starts at',
        description:
          'When billing starts for the subscription. Nothing is billed for service before this time.\nIf not set, billing starts with the subscription.',
        readOnly: true,
      }),
    ),
    settlementMode: t.Readonly(BillingSettlementModeSchema),
    alignment: t.Optional(SubscriptionAlignmentSchema),
    phases: t.Array(SubscriptionPhaseExpandedSchema, {
      description: 'The phases of the subscription.',
    }),
  },
  { description: 'Expanded subscription' },
)

export const SubscriptionChangeResponseBodySchema = t.Object(
  { current: SubscriptionSchema, next: SubscriptionExpandedSchema },
  { description: 'Response body for subscription change.' },
)

export const SubscriptionConflictErrorResponseSchema = t.Object(
  {
    type: t.String({
      format: 'uri',
      example: 'about:blank',
      description: 'Type contains a URI that identifies the problem type.',
      default: 'about:blank',
    }),
    title: t.String({
      example: 'Bad Request',
      description: 'A a short, human-readable summary of the problem type.',
    }),
    status: t.Optional(
      t.Integer({
        format: 'int16',
        minimum: 400,
        maximum: 599,
        example: 400,
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
      }),
    ),
    detail: t.String({
      example: 'The request body must be a JSON object.',
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    instance: t.String({
      format: 'uri',
      example: 'urn:request:local/JMOlctsKV8-000001',
      description: 'A URI reference that identifies the specific occurrence of the problem.',
    }),
    extensions: t.Optional(SubscriptionErrorExtensionsSchema),
  },
  {
    description:
      'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
  },
)

export const SubscriptionCreateSchema = t.Union(
  [PlanSubscriptionCreateSchema, CustomSubscriptionCreateSchema],
  { description: 'Create a subscription.' },
)

export const SubscriptionEditOperationSchema = t.Union(
  [
    EditSubscriptionAddItemSchema,
    EditSubscriptionRemoveItemSchema,
    EditSubscriptionAddPhaseSchema,
    EditSubscriptionRemovePhaseSchema,
    EditSubscriptionStretchPhaseSchema,
    EditSubscriptionUnscheduleEditSchema,
  ],
  { description: 'The operation to be performed on the subscription.' },
)

export const SubscriptionEditSchema = t.Object(
  {
    customizations: t.Array(SubscriptionEditOperationSchema, {
      maxItems: 100,
      description:
        'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
    }),
    timing: t.Optional(SubscriptionTimingSchema),
  },
  { description: 'Subscription edit input.' },
)

export const SubscriptionPaginatedResponseSchema = t.Object(
  {
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The total number of items.',
    }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The page index.' }),
    pageSize: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of items per page.',
    }),
    items: t.Array(SubscriptionSchema, { description: 'The items in the current page.' }),
  },
  { description: 'Paginated response' },
)

export const SubscriptionPhaseSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
        example: '01G65Z755AFWAKHE12NY0CQ9FH',
        title: 'ID',
        description: 'A unique identifier for the resource.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Display name',
      description: 'Human-readable name for the resource. Between 1 and 256 characters.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        title: 'Description',
        description: 'Optional description of the resource. Maximum 1024 characters.',
      }),
    ),
    metadata: t.Optional(t.Union([MetadataSchema, t.Null()])),
    createdAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Creation Time',
        description: 'Timestamp of when the resource was created.',
        readOnly: true,
      }),
    ),
    updatedAt: t.Readonly(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Last Update Time',
        description: 'Timestamp of when the resource was last updated.',
        readOnly: true,
      }),
    ),
    deletedAt: t.ReadonlyOptional(
      t.Date({
        example: '2024-01-01T01:01:01.001Z',
        title: 'Deletion Time',
        description: 'Timestamp of when the resource was permanently deleted.',
        readOnly: true,
      }),
    ),
    key: t.String({
      pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
      minLength: 1,
      maxLength: 64,
      description: 'A locally unique identifier for the resource.',
    }),
    discounts: t.Optional(DiscountsSchema),
    activeFrom: t.Date({
      example: '2023-01-01T01:01:01.001Z',
      description: 'The time from which the phase is active.',
    }),
    activeTo: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description: 'The until which the Phase is active.',
      }),
    ),
  },
  { description: 'Subscription phase, analogous to plan phases.' },
)

export const ULIDOrExternalKeySchema = t.Union(
  [
    t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
    }),
    t.String({
      minLength: 1,
      maxLength: 256,
      description: 'ExternalKey is a looser version of key.',
    }),
  ],
  {
    description:
      'ULID (Universally Unique Lexicographically Sortable Identifier) or external unique key.',
  },
)

export const UnauthorizedProblemResponseSchema = UnexpectedProblemResponseSchema

export const ValidationErrorProblemResponseSchema = t.Object(
  {
    type: t.String({
      format: 'uri',
      example: 'about:blank',
      description: 'Type contains a URI that identifies the problem type.',
      default: 'about:blank',
    }),
    title: t.String({
      example: 'Bad Request',
      description: 'A a short, human-readable summary of the problem type.',
    }),
    status: t.Optional(
      t.Integer({
        format: 'int16',
        minimum: 400,
        maximum: 599,
        example: 400,
        description:
          'The HTTP status code generated by the origin server for this occurrence of the problem.',
      }),
    ),
    detail: t.String({
      example: 'The request body must be a JSON object.',
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    instance: t.String({
      format: 'uri',
      example: 'urn:request:local/JMOlctsKV8-000001',
      description: 'A URI reference that identifies the specific occurrence of the problem.',
    }),
    extensions: t.ReadonlyOptional(
      t.Object(
        { validationErrors: t.Optional(t.Array(ValidationErrorSchema)) },
        { description: 'Validation issues.', readOnly: true },
      ),
    ),
  },
  { description: 'A BadRequestError with a validationErrors extension.' },
)

export const VoidInvoiceLineDiscardActionSchema = t.Object(
  { type: t.Literal('discard', { description: 'The action to take on the line item.' }) },
  {
    description:
      'VoidInvoiceLineDiscardAction describes how to handle the voidied line item in the invoice.',
  },
)

export const VoidInvoiceLinePendingActionCreateSchema = t.Object(
  {
    type: t.Literal('pending', { description: 'The action to take on the line item.' }),
    nextInvoiceAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
      }),
    ),
  },
  {
    description:
      'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
  },
)

export const VoidInvoiceLineActionCreateSchema = t.Union(
  [VoidInvoiceLineDiscardActionSchema, VoidInvoiceLinePendingActionCreateSchema],
  {
    description:
      'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  },
)

export const VoidInvoiceActionCreateSchema = t.Object(
  { percentage: PercentageSchema, action: VoidInvoiceLineActionCreateSchema },
  { description: 'InvoiceVoidAction describes how to handle the voided line items.' },
)

export const VoidInvoiceLinePendingActionCreateItemSchema = t.Object(
  {
    type: t.Literal('pending', { description: 'The action to take on the line item.' }),
    nextInvoiceAt: t.Optional(
      t.Date({
        example: '2023-01-01T01:01:01.001Z',
        description:
          'The time at which the line item should be invoiced again.\n\nIf not provided, the line item will be re-invoiced now.',
      }),
    ),
  },
  {
    description:
      'VoidInvoiceLinePendingAction describes how to handle the voidied line item in the invoice.',
  },
)

export const VoidInvoiceLineActionCreateItemSchema = t.Union(
  [VoidInvoiceLineDiscardActionSchema, VoidInvoiceLinePendingActionCreateItemSchema],
  {
    description:
      'VoidInvoiceLineAction describes how to handle a specific line item in the invoice when voiding.',
  },
)

export const VoidInvoiceActionCreateItemSchema = t.Object(
  { percentage: PercentageSchema, action: VoidInvoiceLineActionCreateItemSchema },
  { description: 'InvoiceVoidAction describes how to handle the voided line items.' },
)

export const VoidInvoiceActionLineOverrideSchema = t.Object(
  {
    lineId: t.String({
      pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
      example: '01G65Z755AFWAKHE12NY0CQ9FH',
      description: 'The line item ID to override.',
    }),
    action: VoidInvoiceActionCreateItemSchema,
  },
  {
    description:
      'VoidInvoiceLineOverride describes how to handle a specific line item in the invoice when voiding.',
  },
)

export const VoidInvoiceActionInputSchema = t.Object(
  {
    action: VoidInvoiceActionCreateSchema,
    reason: t.String({ description: 'The reason for voiding the invoice.' }),
    overrides: t.Optional(
      t.Union([
        t.Array(VoidInvoiceActionLineOverrideSchema, {
          description:
            'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Request to void an invoice' },
)

export const VoidInvoiceLineActionTypeSchema = t.UnionEnum(['discard', 'pending'], {
  description:
    'VoidInvoiceLineActionType describes how to handle the voidied line item in the invoice.',
  default: undefined,
})

export const WindowedBalanceHistorySchema = t.Object(
  {
    windowedHistory: t.Array(BalanceHistoryWindowSchema, {
      description:
        'The windowed balance history.\n- It only returns rows for windows where there was usage.\n- The windows are inclusive at their start and exclusive at their end.\n- The last window may be smaller than the window size and is inclusive at both ends.',
    }),
    burndownHistory: t.Array(GrantBurnDownHistorySegmentSchema, {
      description: 'Grant burndown history.',
    }),
  },
  { description: 'The windowed balance history.' },
)
