import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const CustomerIdentifierSchema = Type.String({
  ref: 'CustomerIdentifier',
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 255,
})

export type CustomerIdentifier = Static<typeof CustomerIdentifierSchema>

export const UsageDimensionSchema = Type.String({
  ref: 'UsageDimension',
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 255,
})

export type UsageDimension = Static<typeof UsageDimensionSchema>

export const UsageQuantitySchema = Type.Integer({
  ref: 'UsageQuantity',
  minimum: 0,
  maximum: 2147483647,
})

export type UsageQuantity = Static<typeof UsageQuantitySchema>

export const AllocatedUsageQuantitySchema = Type.Integer({
  ref: 'AllocatedUsageQuantity',
  minimum: 0,
  maximum: 2147483647,
})

export type AllocatedUsageQuantity = Static<typeof AllocatedUsageQuantitySchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^[a-zA-Z0-9+ -=._:\\/@]+$',
  minLength: 1,
  maxLength: 100,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[a-zA-Z0-9+ -=._:\\/@]+$',
  minLength: 1,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that makes up a <code>tag</code>. A <code>key</code> is a label that acts like a category for the specific tag values.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'One part of a key-value pair that makes up a <code>tag</code>. A <code>value</code> acts as a descriptor within a tag category (key). The value can be empty or null.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'Metadata assigned to an allocation. Each tag is made up of a <code>key</code> and a <code>value</code>.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 5 })

export type TagList = Static<typeof TagListSchema>

export const UsageAllocationSchema = Type.Object(
  {
    AllocatedUsageQuantity: Type.Intersect([
      AllocatedUsageQuantitySchema,
      Type.Any({ description: 'The total quantity allocated to this bucket of usage.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The set of tags that define the bucket of usage. For the bucket of items with no tags, this parameter can be left out.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsageAllocation',
    description:
      '<p>Usage allocations allow you to split usage into buckets by tags.</p> <p>Each <code>UsageAllocation</code> indicates the usage quantity for a specific set of tags.</p>',
  },
)

export type UsageAllocation = Static<typeof UsageAllocationSchema>

export const UsageAllocationsSchema = Type.Array(UsageAllocationSchema, {
  ref: 'UsageAllocations',
  minItems: 1,
  maxItems: 2500,
})

export type UsageAllocations = Static<typeof UsageAllocationsSchema>

export const UsageRecordSchema = Type.Object(
  {
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>Timestamp, in UTC, for which the usage is being reported.</p> <p>Your application can meter usage for up to one hour in the past. Make sure the <code>timestamp</code> value is not before the start of the software usage.</p>',
      }),
    ]),
    CustomerIdentifier: Type.Intersect([
      CustomerIdentifierSchema,
      Type.Any({
        description:
          'The <code>CustomerIdentifier</code> is obtained through the <code>ResolveCustomer</code> operation and represents an individual buyer in your application.',
      }),
    ]),
    Dimension: Type.Intersect([
      UsageDimensionSchema,
      Type.Any({
        description:
          'During the process of registering a product on AWS Marketplace, dimensions are specified. These represent different units of value in your application.',
      }),
    ]),
    Quantity: Type.Optional(
      Type.Intersect([
        UsageQuantitySchema,
        Type.Any({
          description:
            'The quantity of usage consumed by the customer for the given dimension and time. Defaults to <code>0</code> if not specified.',
        }),
      ]),
    ),
    UsageAllocations: Type.Optional(
      Type.Intersect([
        UsageAllocationsSchema,
        Type.Any({
          description:
            'The set of <code>UsageAllocations</code> to submit. The sum of all <code>UsageAllocation</code> quantities must equal the Quantity of the <code>UsageRecord</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsageRecord',
    description:
      '<p>A <code>UsageRecord</code> indicates a quantity of usage for a given product, customer, dimension and time.</p> <p>Multiple requests with the same <code>UsageRecords</code> as input will be de-duplicated to prevent double charges.</p>',
  },
)

export type UsageRecord = Static<typeof UsageRecordSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const UsageRecordResultStatusSchema = Type.Union(
  [Type.Literal('Success'), Type.Literal('CustomerNotSubscribed'), Type.Literal('DuplicateRecord')],
  { ref: 'UsageRecordResultStatus' },
)

export type UsageRecordResultStatus = Static<typeof UsageRecordResultStatusSchema>

export const UsageRecordResultSchema = Type.Object(
  {
    UsageRecord: Type.Optional(
      Type.Intersect([
        UsageRecordSchema,
        Type.Any({
          description:
            'The <code>UsageRecord</code> that was part of the <code>BatchMeterUsage</code> request.',
        }),
      ]),
    ),
    MeteringRecordId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>MeteringRecordId</code> is a unique identifier for this metering event.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        UsageRecordResultStatusSchema,
        Type.Any({
          description:
            "<p>The <code>UsageRecordResult</code> <code>Status</code> indicates the status of an individual <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.</p> <ul> <li> <p> <i>Success</i>- The <code>UsageRecord</code> was accepted and honored by <code>BatchMeterUsage</code>.</p> </li> <li> <p> <i>CustomerNotSubscribed</i>- The <code>CustomerIdentifier</code> specified is not able to use your product. The <code>UsageRecord</code> was not honored. There are three causes for this result:</p> <ul> <li> <p>The customer identifier is invalid.</p> </li> <li> <p>The customer identifier provided in the metering record does not have an active agreement or subscription with this product. Future <code>UsageRecords</code> for this customer will fail until the customer subscribes to your product.</p> </li> <li> <p>The customer's AWS account was suspended.</p> </li> </ul> </li> <li> <p> <i>DuplicateRecord</i>- Indicates that the <code>UsageRecord</code> was invalid and not honored. A previously metered <code>UsageRecord</code> had the same customer, dimension, and time, but a different quantity.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'UsageRecordResult',
    description:
      'A <code>UsageRecordResult</code> indicates the status of a given <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.',
  },
)

export type UsageRecordResult = Static<typeof UsageRecordResultSchema>

export const UsageRecordResultListSchema = Type.Array(UsageRecordResultSchema, {
  ref: 'UsageRecordResultList',
})

export type UsageRecordResultList = Static<typeof UsageRecordResultListSchema>

export const UsageRecordListSchema = Type.Array(UsageRecordSchema, {
  ref: 'UsageRecordList',
  minItems: 0,
  maxItems: 25,
})

export type UsageRecordList = Static<typeof UsageRecordListSchema>

export const BatchMeterUsageResultSchema = Type.Object(
  {
    Results: Type.Optional(
      Type.Intersect([
        UsageRecordResultListSchema,
        Type.Any({
          description:
            'Contains all <code>UsageRecords</code> processed by <code>BatchMeterUsage</code>. These records were either honored by AWS Marketplace Metering Service or were invalid. Invalid records should be fixed before being resubmitted.',
        }),
      ]),
    ),
    UnprocessedRecords: Type.Optional(
      Type.Intersect([
        UsageRecordListSchema,
        Type.Any({
          description:
            'Contains all <code>UsageRecords</code> that were not processed by <code>BatchMeterUsage</code>. This is a list of <code>UsageRecords</code>. You can retry the failed request by making another <code>BatchMeterUsage</code> call with this list as input in the <code>BatchMeterUsageRequest</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchMeterUsageResult',
    description:
      'Contains the <code>UsageRecords</code> processed by <code>BatchMeterUsage</code> and any records that have failed due to transient error.',
  },
)

export type BatchMeterUsageResult = Static<typeof BatchMeterUsageResultSchema>

export const ProductCodeSchema = Type.String({
  ref: 'ProductCode',
  pattern: '^[-a-zA-Z0-9/=:_.@]*$',
  minLength: 1,
  maxLength: 255,
})

export type ProductCode = Static<typeof ProductCodeSchema>

export const BatchMeterUsageRequestSchema = Type.Object(
  {
    UsageRecords: Type.Intersect([
      UsageRecordListSchema,
      Type.Any({
        description:
          'The set of <code>UsageRecords</code> to submit. <code>BatchMeterUsage</code> accepts up to 25 <code>UsageRecords</code> at a time.',
      }),
    ]),
    ProductCode: Type.Intersect([
      ProductCodeSchema,
      Type.Any({
        description:
          'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
      }),
    ]),
  },
  {
    ref: 'BatchMeterUsageRequest',
    description:
      'A <code>BatchMeterUsageRequest</code> contains <code>UsageRecords</code>, which indicate quantities of usage within your application.',
  },
)

export type BatchMeterUsageRequest = Static<typeof BatchMeterUsageRequestSchema>

export const InternalServiceErrorExceptionSchema = Type.Any({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const InvalidProductCodeExceptionSchema = Type.Any({ ref: 'InvalidProductCodeException' })

export type InvalidProductCodeException = Static<typeof InvalidProductCodeExceptionSchema>

export const InvalidUsageDimensionExceptionSchema = Type.Any({
  ref: 'InvalidUsageDimensionException',
})

export type InvalidUsageDimensionException = Static<typeof InvalidUsageDimensionExceptionSchema>

export const InvalidTagExceptionSchema = Type.Any({ ref: 'InvalidTagException' })

export type InvalidTagException = Static<typeof InvalidTagExceptionSchema>

export const InvalidUsageAllocationsExceptionSchema = Type.Any({
  ref: 'InvalidUsageAllocationsException',
})

export type InvalidUsageAllocationsException = Static<typeof InvalidUsageAllocationsExceptionSchema>

export const InvalidCustomerIdentifierExceptionSchema = Type.Any({
  ref: 'InvalidCustomerIdentifierException',
})

export type InvalidCustomerIdentifierException = Static<
  typeof InvalidCustomerIdentifierExceptionSchema
>

export const TimestampOutOfBoundsExceptionSchema = Type.Any({
  ref: 'TimestampOutOfBoundsException',
})

export type TimestampOutOfBoundsException = Static<typeof TimestampOutOfBoundsExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const DisabledApiExceptionSchema = Type.Any({ ref: 'DisabledApiException' })

export type DisabledApiException = Static<typeof DisabledApiExceptionSchema>

export const MeterUsageResultSchema = Type.Object(
  {
    MeteringRecordId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Metering record id.' })]),
    ),
  },
  { ref: 'MeterUsageResult' },
)

export type MeterUsageResult = Static<typeof MeterUsageResultSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const MeterUsageRequestSchema = Type.Object(
  {
    ProductCode: Type.Intersect([
      ProductCodeSchema,
      Type.Any({
        description:
          'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
      }),
    ]),
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'Timestamp, in UTC, for which the usage is being reported. Your application can meter usage for up to one hour in the past. Make sure the <code>timestamp</code> value is not before the start of the software usage.',
      }),
    ]),
    UsageDimension: Type.Intersect([
      UsageDimensionSchema,
      Type.Any({
        description:
          'It will be one of the fcp dimension name provided during the publishing of the product.',
      }),
    ]),
    UsageQuantity: Type.Optional(
      Type.Intersect([
        UsageQuantitySchema,
        Type.Any({
          description:
            'Consumption value for the hour. Defaults to <code>0</code> if not specified.',
        }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Checks whether you have the permissions required for the action, but does not make the request. If you have the permissions, the request returns <code>DryRunOperation</code>; otherwise, it returns <code>UnauthorizedException</code>. Defaults to <code>false</code> if not specified.',
        }),
      ]),
    ),
    UsageAllocations: Type.Optional(
      Type.Intersect([
        UsageAllocationsSchema,
        Type.Any({
          description:
            '<p>The set of <code>UsageAllocations</code> to submit.</p> <p>The sum of all <code>UsageAllocation</code> quantities must equal the <code>UsageQuantity</code> of the <code>MeterUsage</code> request, and each <code>UsageAllocation</code> must have a unique set of tags (include no tags).</p>',
        }),
      ]),
    ),
  },
  { ref: 'MeterUsageRequest' },
)

export type MeterUsageRequest = Static<typeof MeterUsageRequestSchema>

export const InvalidEndpointRegionExceptionSchema = Type.Any({
  ref: 'InvalidEndpointRegionException',
})

export type InvalidEndpointRegionException = Static<typeof InvalidEndpointRegionExceptionSchema>

export const DuplicateRequestExceptionSchema = Type.Any({ ref: 'DuplicateRequestException' })

export type DuplicateRequestException = Static<typeof DuplicateRequestExceptionSchema>

export const CustomerNotEntitledExceptionSchema = Type.Any({ ref: 'CustomerNotEntitledException' })

export type CustomerNotEntitledException = Static<typeof CustomerNotEntitledExceptionSchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', pattern: '[\\s\\S]+' })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const RegisterUsageResultSchema = Type.Object(
  {
    PublicKeyRotationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: '(Optional) Only included when public key version has expired' }),
      ]),
    ),
    Signature: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'JWT Token' })]),
    ),
  },
  { ref: 'RegisterUsageResult' },
)

export type RegisterUsageResult = Static<typeof RegisterUsageResultSchema>

export const VersionIntegerSchema = Type.Integer({ ref: 'VersionInteger', minimum: 1 })

export type VersionInteger = Static<typeof VersionIntegerSchema>

export const NonceSchema = Type.String({ ref: 'Nonce', pattern: '[\\s\\S]*', maxLength: 255 })

export type Nonce = Static<typeof NonceSchema>

export const RegisterUsageRequestSchema = Type.Object(
  {
    ProductCode: Type.Intersect([
      ProductCodeSchema,
      Type.Any({
        description:
          'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
      }),
    ]),
    PublicKeyVersion: Type.Intersect([
      VersionIntegerSchema,
      Type.Any({ description: 'Public Key Version provided by AWS Marketplace' }),
    ]),
    Nonce: Type.Optional(
      Type.Intersect([
        NonceSchema,
        Type.Any({
          description:
            '(Optional) To scope down the registration to a specific running software instance and guard against replay attacks.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterUsageRequest' },
)

export type RegisterUsageRequest = Static<typeof RegisterUsageRequestSchema>

export const InvalidRegionExceptionSchema = Type.Any({ ref: 'InvalidRegionException' })

export type InvalidRegionException = Static<typeof InvalidRegionExceptionSchema>

export const InvalidPublicKeyVersionExceptionSchema = Type.Any({
  ref: 'InvalidPublicKeyVersionException',
})

export type InvalidPublicKeyVersionException = Static<typeof InvalidPublicKeyVersionExceptionSchema>

export const PlatformNotSupportedExceptionSchema = Type.Any({
  ref: 'PlatformNotSupportedException',
})

export type PlatformNotSupportedException = Static<typeof PlatformNotSupportedExceptionSchema>

export const CustomerAWSAccountIdSchema = Type.String({
  ref: 'CustomerAWSAccountId',
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 255,
})

export type CustomerAWSAccountId = Static<typeof CustomerAWSAccountIdSchema>

export const ResolveCustomerResultSchema = Type.Object(
  {
    CustomerIdentifier: Type.Optional(
      Type.Intersect([
        CustomerIdentifierSchema,
        Type.Any({
          description:
            'The <code>CustomerIdentifier</code> is used to identify an individual customer in your application. Calls to <code>BatchMeterUsage</code> require <code>CustomerIdentifiers</code> for each <code>UsageRecord</code>.',
        }),
      ]),
    ),
    ProductCode: Type.Optional(
      Type.Intersect([
        ProductCodeSchema,
        Type.Any({
          description:
            'The product code is returned to confirm that the buyer is registering for your product. Subsequent <code>BatchMeterUsage</code> calls should be made using this product code.',
        }),
      ]),
    ),
    CustomerAWSAccountId: Type.Optional(
      Type.Intersect([
        CustomerAWSAccountIdSchema,
        Type.Any({
          description:
            'The <code>CustomerAWSAccountId</code> provides the AWS account ID associated with the <code>CustomerIdentifier</code> for the individual customer.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolveCustomerResult',
    description:
      'The result of the <code>ResolveCustomer</code> operation. Contains the <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
  },
)

export type ResolveCustomerResult = Static<typeof ResolveCustomerResultSchema>

export const ResolveCustomerRequestSchema = Type.Object(
  {
    RegistrationToken: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'When a buyer visits your website during the registration process, the buyer submits a registration token through the browser. The registration token is resolved to obtain a <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
      }),
    ]),
  },
  {
    ref: 'ResolveCustomerRequest',
    description: 'Contains input to the <code>ResolveCustomer</code> operation.',
  },
)

export type ResolveCustomerRequest = Static<typeof ResolveCustomerRequestSchema>

export const InvalidTokenExceptionSchema = Type.Any({ ref: 'InvalidTokenException' })

export type InvalidTokenException = Static<typeof InvalidTokenExceptionSchema>

export const ExpiredTokenExceptionSchema = Type.Any({ ref: 'ExpiredTokenException' })

export type ExpiredTokenException = Static<typeof ExpiredTokenExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
