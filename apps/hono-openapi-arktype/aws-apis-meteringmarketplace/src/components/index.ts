import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const CustomerIdentifierSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'CustomerIdentifier' })

export type CustomerIdentifier = typeof CustomerIdentifierSchema.infer

export const UsageDimensionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'UsageDimension' })

export type UsageDimension = typeof UsageDimensionSchema.infer

export const UsageQuantitySchema = type(
  'number.integer >= 0 & number.integer <= 2147483647',
).configure({ ref: 'UsageQuantity' })

export type UsageQuantity = typeof UsageQuantitySchema.infer

export const AllocatedUsageQuantitySchema = type(
  'number.integer >= 0 & number.integer <= 2147483647',
).configure({ ref: 'AllocatedUsageQuantity' })

export type AllocatedUsageQuantity = typeof AllocatedUsageQuantitySchema.infer

export const TagKeySchema = type('string')
  .and(/^[a-zA-Z0-9+ -=._:\/@]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^[a-zA-Z0-9+ -=._:\/@]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that makes up a <code>tag</code>. A <code>key</code> is a label that acts like a category for the specific tag values.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'One part of a key-value pair that makes up a <code>tag</code>. A <code>value</code> acts as a descriptor within a tag category (key). The value can be empty or null.',
    ),
  ),
})
  .describe(
    'Metadata assigned to an allocation. Each tag is made up of a <code>key</code> and a <code>value</code>.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const UsageAllocationSchema = type({
  AllocatedUsageQuantity: type(AllocatedUsageQuantitySchema).and(
    type('unknown').describe('The total quantity allocated to this bucket of usage.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The set of tags that define the bucket of usage. For the bucket of items with no tags, this parameter can be left out.',
    ),
  ),
})
  .describe(
    '<p>Usage allocations allow you to split usage into buckets by tags.</p> <p>Each <code>UsageAllocation</code> indicates the usage quantity for a specific set of tags.</p>',
  )
  .configure({ ref: 'UsageAllocation' })

export type UsageAllocation = typeof UsageAllocationSchema.infer

export const UsageAllocationsSchema = type(type(UsageAllocationSchema).array())
  .and(type('1 <= unknown[] <= 2500'))
  .configure({ ref: 'UsageAllocations' })

export type UsageAllocations = typeof UsageAllocationsSchema.infer

export const UsageRecordSchema = type({
  Timestamp: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>Timestamp, in UTC, for which the usage is being reported.</p> <p>Your application can meter usage for up to one hour in the past. Make sure the <code>timestamp</code> value is not before the start of the software usage.</p>',
    ),
  ),
  CustomerIdentifier: type(CustomerIdentifierSchema).and(
    type('unknown').describe(
      'The <code>CustomerIdentifier</code> is obtained through the <code>ResolveCustomer</code> operation and represents an individual buyer in your application.',
    ),
  ),
  Dimension: type(UsageDimensionSchema).and(
    type('unknown').describe(
      'During the process of registering a product on AWS Marketplace, dimensions are specified. These represent different units of value in your application.',
    ),
  ),
  'Quantity?': type(UsageQuantitySchema).and(
    type('unknown').describe(
      'The quantity of usage consumed by the customer for the given dimension and time. Defaults to <code>0</code> if not specified.',
    ),
  ),
  'UsageAllocations?': type(UsageAllocationsSchema).and(
    type('unknown').describe(
      'The set of <code>UsageAllocations</code> to submit. The sum of all <code>UsageAllocation</code> quantities must equal the Quantity of the <code>UsageRecord</code>.',
    ),
  ),
})
  .describe(
    '<p>A <code>UsageRecord</code> indicates a quantity of usage for a given product, customer, dimension and time.</p> <p>Multiple requests with the same <code>UsageRecords</code> as input will be de-duplicated to prevent double charges.</p>',
  )
  .configure({ ref: 'UsageRecord' })

export type UsageRecord = typeof UsageRecordSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const UsageRecordResultStatusSchema = type(
  "'Success' | 'CustomerNotSubscribed' | 'DuplicateRecord'",
).configure({ ref: 'UsageRecordResultStatus' })

export type UsageRecordResultStatus = typeof UsageRecordResultStatusSchema.infer

export const UsageRecordResultSchema = type({
  'UsageRecord?': type(UsageRecordSchema).and(
    type('unknown').describe(
      'The <code>UsageRecord</code> that was part of the <code>BatchMeterUsage</code> request.',
    ),
  ),
  'MeteringRecordId?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>MeteringRecordId</code> is a unique identifier for this metering event.',
    ),
  ),
  'Status?': type(UsageRecordResultStatusSchema).and(
    type('unknown').describe(
      "<p>The <code>UsageRecordResult</code> <code>Status</code> indicates the status of an individual <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.</p> <ul> <li> <p> <i>Success</i>- The <code>UsageRecord</code> was accepted and honored by <code>BatchMeterUsage</code>.</p> </li> <li> <p> <i>CustomerNotSubscribed</i>- The <code>CustomerIdentifier</code> specified is not able to use your product. The <code>UsageRecord</code> was not honored. There are three causes for this result:</p> <ul> <li> <p>The customer identifier is invalid.</p> </li> <li> <p>The customer identifier provided in the metering record does not have an active agreement or subscription with this product. Future <code>UsageRecords</code> for this customer will fail until the customer subscribes to your product.</p> </li> <li> <p>The customer's AWS account was suspended.</p> </li> </ul> </li> <li> <p> <i>DuplicateRecord</i>- Indicates that the <code>UsageRecord</code> was invalid and not honored. A previously metered <code>UsageRecord</code> had the same customer, dimension, and time, but a different quantity.</p> </li> </ul>",
    ),
  ),
})
  .describe(
    'A <code>UsageRecordResult</code> indicates the status of a given <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.',
  )
  .configure({ ref: 'UsageRecordResult' })

export type UsageRecordResult = typeof UsageRecordResultSchema.infer

export const UsageRecordResultListSchema = type(UsageRecordResultSchema)
  .array()
  .configure({ ref: 'UsageRecordResultList' })

export type UsageRecordResultList = typeof UsageRecordResultListSchema.infer

export const UsageRecordListSchema = type(type(UsageRecordSchema).array())
  .and(type('0 <= unknown[] <= 25'))
  .configure({ ref: 'UsageRecordList' })

export type UsageRecordList = typeof UsageRecordListSchema.infer

export const BatchMeterUsageResultSchema = type({
  'Results?': type(UsageRecordResultListSchema).and(
    type('unknown').describe(
      'Contains all <code>UsageRecords</code> processed by <code>BatchMeterUsage</code>. These records were either honored by AWS Marketplace Metering Service or were invalid. Invalid records should be fixed before being resubmitted.',
    ),
  ),
  'UnprocessedRecords?': type(UsageRecordListSchema).and(
    type('unknown').describe(
      'Contains all <code>UsageRecords</code> that were not processed by <code>BatchMeterUsage</code>. This is a list of <code>UsageRecords</code>. You can retry the failed request by making another <code>BatchMeterUsage</code> call with this list as input in the <code>BatchMeterUsageRequest</code>.',
    ),
  ),
})
  .describe(
    'Contains the <code>UsageRecords</code> processed by <code>BatchMeterUsage</code> and any records that have failed due to transient error.',
  )
  .configure({ ref: 'BatchMeterUsageResult' })

export type BatchMeterUsageResult = typeof BatchMeterUsageResultSchema.infer

export const ProductCodeSchema = type('string')
  .and(/^[-a-zA-Z0-9\/=:_.@]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ProductCode' })

export type ProductCode = typeof ProductCodeSchema.infer

export const BatchMeterUsageRequestSchema = type({
  UsageRecords: type(UsageRecordListSchema).and(
    type('unknown').describe(
      'The set of <code>UsageRecords</code> to submit. <code>BatchMeterUsage</code> accepts up to 25 <code>UsageRecords</code> at a time.',
    ),
  ),
  ProductCode: type(ProductCodeSchema).and(
    type('unknown').describe(
      'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
    ),
  ),
})
  .describe(
    'A <code>BatchMeterUsageRequest</code> contains <code>UsageRecords</code>, which indicate quantities of usage within your application.',
  )
  .configure({ ref: 'BatchMeterUsageRequest' })

export type BatchMeterUsageRequest = typeof BatchMeterUsageRequestSchema.infer

export const InternalServiceErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const InvalidProductCodeExceptionSchema = type('unknown').configure({
  ref: 'InvalidProductCodeException',
})

export type InvalidProductCodeException = typeof InvalidProductCodeExceptionSchema.infer

export const InvalidUsageDimensionExceptionSchema = type('unknown').configure({
  ref: 'InvalidUsageDimensionException',
})

export type InvalidUsageDimensionException = typeof InvalidUsageDimensionExceptionSchema.infer

export const InvalidTagExceptionSchema = type('unknown').configure({ ref: 'InvalidTagException' })

export type InvalidTagException = typeof InvalidTagExceptionSchema.infer

export const InvalidUsageAllocationsExceptionSchema = type('unknown').configure({
  ref: 'InvalidUsageAllocationsException',
})

export type InvalidUsageAllocationsException = typeof InvalidUsageAllocationsExceptionSchema.infer

export const InvalidCustomerIdentifierExceptionSchema = type('unknown').configure({
  ref: 'InvalidCustomerIdentifierException',
})

export type InvalidCustomerIdentifierException =
  typeof InvalidCustomerIdentifierExceptionSchema.infer

export const TimestampOutOfBoundsExceptionSchema = type('unknown').configure({
  ref: 'TimestampOutOfBoundsException',
})

export type TimestampOutOfBoundsException = typeof TimestampOutOfBoundsExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const DisabledApiExceptionSchema = type('unknown').configure({ ref: 'DisabledApiException' })

export type DisabledApiException = typeof DisabledApiExceptionSchema.infer

export const MeterUsageResultSchema = type({
  'MeteringRecordId?': type(StringSchema).and(type('unknown').describe('Metering record id.')),
}).configure({ ref: 'MeterUsageResult' })

export type MeterUsageResult = typeof MeterUsageResultSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const MeterUsageRequestSchema = type({
  ProductCode: type(ProductCodeSchema).and(
    type('unknown').describe(
      'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
    ),
  ),
  Timestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp, in UTC, for which the usage is being reported. Your application can meter usage for up to one hour in the past. Make sure the <code>timestamp</code> value is not before the start of the software usage.',
    ),
  ),
  UsageDimension: type(UsageDimensionSchema).and(
    type('unknown').describe(
      'It will be one of the fcp dimension name provided during the publishing of the product.',
    ),
  ),
  'UsageQuantity?': type(UsageQuantitySchema).and(
    type('unknown').describe(
      'Consumption value for the hour. Defaults to <code>0</code> if not specified.',
    ),
  ),
  'DryRun?': type(BooleanSchema).and(
    type('unknown').describe(
      'Checks whether you have the permissions required for the action, but does not make the request. If you have the permissions, the request returns <code>DryRunOperation</code>; otherwise, it returns <code>UnauthorizedException</code>. Defaults to <code>false</code> if not specified.',
    ),
  ),
  'UsageAllocations?': type(UsageAllocationsSchema).and(
    type('unknown').describe(
      '<p>The set of <code>UsageAllocations</code> to submit.</p> <p>The sum of all <code>UsageAllocation</code> quantities must equal the <code>UsageQuantity</code> of the <code>MeterUsage</code> request, and each <code>UsageAllocation</code> must have a unique set of tags (include no tags).</p>',
    ),
  ),
}).configure({ ref: 'MeterUsageRequest' })

export type MeterUsageRequest = typeof MeterUsageRequestSchema.infer

export const InvalidEndpointRegionExceptionSchema = type('unknown').configure({
  ref: 'InvalidEndpointRegionException',
})

export type InvalidEndpointRegionException = typeof InvalidEndpointRegionExceptionSchema.infer

export const DuplicateRequestExceptionSchema = type('unknown').configure({
  ref: 'DuplicateRequestException',
})

export type DuplicateRequestException = typeof DuplicateRequestExceptionSchema.infer

export const CustomerNotEntitledExceptionSchema = type('unknown').configure({
  ref: 'CustomerNotEntitledException',
})

export type CustomerNotEntitledException = typeof CustomerNotEntitledExceptionSchema.infer

export const NonEmptyStringSchema = type('string')
  .and(/[\s\S]+/)
  .configure({ ref: 'NonEmptyString' })

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const RegisterUsageResultSchema = type({
  'PublicKeyRotationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('(Optional) Only included when public key version has expired'),
  ),
  'Signature?': type(NonEmptyStringSchema).and(type('unknown').describe('JWT Token')),
}).configure({ ref: 'RegisterUsageResult' })

export type RegisterUsageResult = typeof RegisterUsageResultSchema.infer

export const VersionIntegerSchema = type('number.integer >= 1').configure({ ref: 'VersionInteger' })

export type VersionInteger = typeof VersionIntegerSchema.infer

export const NonceSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Nonce' })

export type Nonce = typeof NonceSchema.infer

export const RegisterUsageRequestSchema = type({
  ProductCode: type(ProductCodeSchema).and(
    type('unknown').describe(
      'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
    ),
  ),
  PublicKeyVersion: type(VersionIntegerSchema).and(
    type('unknown').describe('Public Key Version provided by AWS Marketplace'),
  ),
  'Nonce?': type(NonceSchema).and(
    type('unknown').describe(
      '(Optional) To scope down the registration to a specific running software instance and guard against replay attacks.',
    ),
  ),
}).configure({ ref: 'RegisterUsageRequest' })

export type RegisterUsageRequest = typeof RegisterUsageRequestSchema.infer

export const InvalidRegionExceptionSchema = type('unknown').configure({
  ref: 'InvalidRegionException',
})

export type InvalidRegionException = typeof InvalidRegionExceptionSchema.infer

export const InvalidPublicKeyVersionExceptionSchema = type('unknown').configure({
  ref: 'InvalidPublicKeyVersionException',
})

export type InvalidPublicKeyVersionException = typeof InvalidPublicKeyVersionExceptionSchema.infer

export const PlatformNotSupportedExceptionSchema = type('unknown').configure({
  ref: 'PlatformNotSupportedException',
})

export type PlatformNotSupportedException = typeof PlatformNotSupportedExceptionSchema.infer

export const CustomerAWSAccountIdSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'CustomerAWSAccountId' })

export type CustomerAWSAccountId = typeof CustomerAWSAccountIdSchema.infer

export const ResolveCustomerResultSchema = type({
  'CustomerIdentifier?': type(CustomerIdentifierSchema).and(
    type('unknown').describe(
      'The <code>CustomerIdentifier</code> is used to identify an individual customer in your application. Calls to <code>BatchMeterUsage</code> require <code>CustomerIdentifiers</code> for each <code>UsageRecord</code>.',
    ),
  ),
  'ProductCode?': type(ProductCodeSchema).and(
    type('unknown').describe(
      'The product code is returned to confirm that the buyer is registering for your product. Subsequent <code>BatchMeterUsage</code> calls should be made using this product code.',
    ),
  ),
  'CustomerAWSAccountId?': type(CustomerAWSAccountIdSchema).and(
    type('unknown').describe(
      'The <code>CustomerAWSAccountId</code> provides the AWS account ID associated with the <code>CustomerIdentifier</code> for the individual customer.',
    ),
  ),
})
  .describe(
    'The result of the <code>ResolveCustomer</code> operation. Contains the <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
  )
  .configure({ ref: 'ResolveCustomerResult' })

export type ResolveCustomerResult = typeof ResolveCustomerResultSchema.infer

export const ResolveCustomerRequestSchema = type({
  RegistrationToken: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'When a buyer visits your website during the registration process, the buyer submits a registration token through the browser. The registration token is resolved to obtain a <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
    ),
  ),
})
  .describe('Contains input to the <code>ResolveCustomer</code> operation.')
  .configure({ ref: 'ResolveCustomerRequest' })

export type ResolveCustomerRequest = typeof ResolveCustomerRequestSchema.infer

export const InvalidTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidTokenException',
})

export type InvalidTokenException = typeof InvalidTokenExceptionSchema.infer

export const ExpiredTokenExceptionSchema = type('unknown').configure({
  ref: 'ExpiredTokenException',
})

export type ExpiredTokenException = typeof ExpiredTokenExceptionSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
