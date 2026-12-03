import { t } from 'elysia'

export const TimestampSchema = t.Date()

export const CustomerIdentifierSchema = t.String({
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 255,
})

export const UsageDimensionSchema = t.String({ pattern: '[\\s\\S]+', minLength: 1, maxLength: 255 })

export const UsageQuantitySchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const AllocatedUsageQuantitySchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const TagKeySchema = t.String({
  pattern: '^[a-zA-Z0-9+ -=._:\\/@]+$',
  minLength: 1,
  maxLength: 100,
})

export const TagValueSchema = t.String({
  pattern: '^[a-zA-Z0-9+ -=._:\\/@]+$',
  minLength: 1,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Metadata assigned to an allocation. Each tag is made up of a <code>key</code> and a <code>value</code>.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 5 })

export const UsageAllocationSchema = t.Object(
  {
    AllocatedUsageQuantity: t.Intersect([AllocatedUsageQuantitySchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Usage allocations allow you to split usage into buckets by tags.</p> <p>Each <code>UsageAllocation</code> indicates the usage quantity for a specific set of tags.</p>',
  },
)

export const UsageAllocationsSchema = t.Array(UsageAllocationSchema, {
  minItems: 1,
  maxItems: 2500,
})

export const UsageRecordSchema = t.Object(
  {
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    CustomerIdentifier: t.Intersect([CustomerIdentifierSchema, t.Unknown()]),
    Dimension: t.Intersect([UsageDimensionSchema, t.Unknown()]),
    Quantity: t.Optional(t.Intersect([UsageQuantitySchema, t.Unknown()])),
    UsageAllocations: t.Optional(t.Intersect([UsageAllocationsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A <code>UsageRecord</code> indicates a quantity of usage for a given product, customer, dimension and time.</p> <p>Multiple requests with the same <code>UsageRecords</code> as input will be de-duplicated to prevent double charges.</p>',
  },
)

export const StringSchema = t.String()

export const UsageRecordResultStatusSchema = t.UnionEnum(
  ['Success', 'CustomerNotSubscribed', 'DuplicateRecord'],
  { default: undefined },
)

export const UsageRecordResultSchema = t.Object(
  {
    UsageRecord: t.Optional(t.Intersect([UsageRecordSchema, t.Unknown()])),
    MeteringRecordId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([UsageRecordResultStatusSchema, t.Unknown()])),
  },
  {
    description:
      'A <code>UsageRecordResult</code> indicates the status of a given <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.',
  },
)

export const UsageRecordResultListSchema = t.Array(UsageRecordResultSchema)

export const UsageRecordListSchema = t.Array(UsageRecordSchema, { minItems: 0, maxItems: 25 })

export const BatchMeterUsageResultSchema = t.Object(
  {
    Results: t.Optional(t.Intersect([UsageRecordResultListSchema, t.Unknown()])),
    UnprocessedRecords: t.Optional(t.Intersect([UsageRecordListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the <code>UsageRecords</code> processed by <code>BatchMeterUsage</code> and any records that have failed due to transient error.',
  },
)

export const ProductCodeSchema = t.String({
  pattern: '^[-a-zA-Z0-9/=:_.@]*$',
  minLength: 1,
  maxLength: 255,
})

export const BatchMeterUsageRequestSchema = t.Object(
  {
    UsageRecords: t.Intersect([UsageRecordListSchema, t.Unknown()]),
    ProductCode: t.Intersect([ProductCodeSchema, t.Unknown()]),
  },
  {
    title: 'BatchMeterUsageRequest',
    description:
      'A <code>BatchMeterUsageRequest</code> contains <code>UsageRecords</code>, which indicate quantities of usage within your application.',
  },
)

export const InternalServiceErrorExceptionSchema = t.Unknown()

export const InvalidProductCodeExceptionSchema = t.Unknown()

export const InvalidUsageDimensionExceptionSchema = t.Unknown()

export const InvalidTagExceptionSchema = t.Unknown()

export const InvalidUsageAllocationsExceptionSchema = t.Unknown()

export const InvalidCustomerIdentifierExceptionSchema = t.Unknown()

export const TimestampOutOfBoundsExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const DisabledApiExceptionSchema = t.Unknown()

export const MeterUsageResultSchema = t.Object({
  MeteringRecordId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BooleanSchema = t.Boolean()

export const MeterUsageRequestSchema = t.Object(
  {
    ProductCode: t.Intersect([ProductCodeSchema, t.Unknown()]),
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    UsageDimension: t.Intersect([UsageDimensionSchema, t.Unknown()]),
    UsageQuantity: t.Optional(t.Intersect([UsageQuantitySchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UsageAllocations: t.Optional(t.Intersect([UsageAllocationsSchema, t.Unknown()])),
  },
  { title: 'MeterUsageRequest' },
)

export const InvalidEndpointRegionExceptionSchema = t.Unknown()

export const DuplicateRequestExceptionSchema = t.Unknown()

export const CustomerNotEntitledExceptionSchema = t.Unknown()

export const NonEmptyStringSchema = t.String({ pattern: '[\\s\\S]+' })

export const RegisterUsageResultSchema = t.Object({
  PublicKeyRotationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Signature: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const VersionIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const NonceSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 255 })

export const RegisterUsageRequestSchema = t.Object(
  {
    ProductCode: t.Intersect([ProductCodeSchema, t.Unknown()]),
    PublicKeyVersion: t.Intersect([VersionIntegerSchema, t.Unknown()]),
    Nonce: t.Optional(t.Intersect([NonceSchema, t.Unknown()])),
  },
  { title: 'RegisterUsageRequest' },
)

export const InvalidRegionExceptionSchema = t.Unknown()

export const InvalidPublicKeyVersionExceptionSchema = t.Unknown()

export const PlatformNotSupportedExceptionSchema = t.Unknown()

export const CustomerAWSAccountIdSchema = t.String({
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 255,
})

export const ResolveCustomerResultSchema = t.Object(
  {
    CustomerIdentifier: t.Optional(t.Intersect([CustomerIdentifierSchema, t.Unknown()])),
    ProductCode: t.Optional(t.Intersect([ProductCodeSchema, t.Unknown()])),
    CustomerAWSAccountId: t.Optional(t.Intersect([CustomerAWSAccountIdSchema, t.Unknown()])),
  },
  {
    description:
      'The result of the <code>ResolveCustomer</code> operation. Contains the <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
  },
)

export const ResolveCustomerRequestSchema = t.Object(
  { RegistrationToken: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  {
    title: 'ResolveCustomerRequest',
    description: 'Contains input to the <code>ResolveCustomer</code> operation.',
  },
)

export const InvalidTokenExceptionSchema = t.Unknown()

export const ExpiredTokenExceptionSchema = t.Unknown()
