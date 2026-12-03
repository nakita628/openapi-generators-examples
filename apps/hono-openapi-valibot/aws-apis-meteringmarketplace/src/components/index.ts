import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CustomerIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'CustomerIdentifier' }),
)

export type CustomerIdentifier = v.InferOutput<typeof CustomerIdentifierSchema>

export const UsageDimensionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'UsageDimension' }),
)

export type UsageDimension = v.InferOutput<typeof UsageDimensionSchema>

export const UsageQuantitySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'UsageQuantity' }),
)

export type UsageQuantity = v.InferOutput<typeof UsageQuantitySchema>

export const AllocatedUsageQuantitySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'AllocatedUsageQuantity' }),
)

export type AllocatedUsageQuantity = v.InferOutput<typeof AllocatedUsageQuantitySchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9+ -=._:\/@]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9+ -=._:\/@]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'One part of a key-value pair that makes up a <code>tag</code>. A <code>key</code> is a label that acts like a category for the specific tag values.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'One part of a key-value pair that makes up a <code>tag</code>. A <code>value</code> acts as a descriptor within a tag category (key). The value can be empty or null.',
          ),
        ),
      ]),
    }),
    v.description(
      'Metadata assigned to an allocation. Each tag is made up of a <code>key</code> and a <code>value</code>.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const UsageAllocationSchema = v.pipe(
  v.pipe(
    v.object({
      AllocatedUsageQuantity: v.intersect([
        AllocatedUsageQuantitySchema,
        v.pipe(v.any(), v.description('The total quantity allocated to this bucket of usage.')),
      ]),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The set of tags that define the bucket of usage. For the bucket of items with no tags, this parameter can be left out.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Usage allocations allow you to split usage into buckets by tags.</p> <p>Each <code>UsageAllocation</code> indicates the usage quantity for a specific set of tags.</p>',
    ),
  ),
  v.metadata({ ref: 'UsageAllocation' }),
)

export type UsageAllocation = v.InferOutput<typeof UsageAllocationSchema>

export const UsageAllocationsSchema = v.pipe(
  v.pipe(v.array(UsageAllocationSchema), v.minLength(1), v.maxLength(2500)),
  v.metadata({ ref: 'UsageAllocations' }),
)

export type UsageAllocations = v.InferOutput<typeof UsageAllocationsSchema>

export const UsageRecordSchema = v.pipe(
  v.pipe(
    v.object({
      Timestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Timestamp, in UTC, for which the usage is being reported.</p> <p>Your application can meter usage for up to one hour in the past. Make sure the <code>timestamp</code> value is not before the start of the software usage.</p>',
          ),
        ),
      ]),
      CustomerIdentifier: v.intersect([
        CustomerIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>CustomerIdentifier</code> is obtained through the <code>ResolveCustomer</code> operation and represents an individual buyer in your application.',
          ),
        ),
      ]),
      Dimension: v.intersect([
        UsageDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            'During the process of registering a product on AWS Marketplace, dimensions are specified. These represent different units of value in your application.',
          ),
        ),
      ]),
      Quantity: v.optional(
        v.intersect([
          UsageQuantitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The quantity of usage consumed by the customer for the given dimension and time. Defaults to <code>0</code> if not specified.',
            ),
          ),
        ]),
      ),
      UsageAllocations: v.optional(
        v.intersect([
          UsageAllocationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The set of <code>UsageAllocations</code> to submit. The sum of all <code>UsageAllocation</code> quantities must equal the Quantity of the <code>UsageRecord</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A <code>UsageRecord</code> indicates a quantity of usage for a given product, customer, dimension and time.</p> <p>Multiple requests with the same <code>UsageRecords</code> as input will be de-duplicated to prevent double charges.</p>',
    ),
  ),
  v.metadata({ ref: 'UsageRecord' }),
)

export type UsageRecord = v.InferOutput<typeof UsageRecordSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const UsageRecordResultStatusSchema = v.pipe(
  v.picklist(['Success', 'CustomerNotSubscribed', 'DuplicateRecord']),
  v.metadata({ ref: 'UsageRecordResultStatus' }),
)

export type UsageRecordResultStatus = v.InferOutput<typeof UsageRecordResultStatusSchema>

export const UsageRecordResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UsageRecord: v.intersect([
          UsageRecordSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>UsageRecord</code> that was part of the <code>BatchMeterUsage</code> request.',
            ),
          ),
        ]),
        MeteringRecordId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>MeteringRecordId</code> is a unique identifier for this metering event.',
            ),
          ),
        ]),
        Status: v.intersect([
          UsageRecordResultStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The <code>UsageRecordResult</code> <code>Status</code> indicates the status of an individual <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.</p> <ul> <li> <p> <i>Success</i>- The <code>UsageRecord</code> was accepted and honored by <code>BatchMeterUsage</code>.</p> </li> <li> <p> <i>CustomerNotSubscribed</i>- The <code>CustomerIdentifier</code> specified is not able to use your product. The <code>UsageRecord</code> was not honored. There are three causes for this result:</p> <ul> <li> <p>The customer identifier is invalid.</p> </li> <li> <p>The customer identifier provided in the metering record does not have an active agreement or subscription with this product. Future <code>UsageRecords</code> for this customer will fail until the customer subscribes to your product.</p> </li> <li> <p>The customer's AWS account was suspended.</p> </li> </ul> </li> <li> <p> <i>DuplicateRecord</i>- Indicates that the <code>UsageRecord</code> was invalid and not honored. A previously metered <code>UsageRecord</code> had the same customer, dimension, and time, but a different quantity.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A <code>UsageRecordResult</code> indicates the status of a given <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.',
    ),
  ),
  v.metadata({ ref: 'UsageRecordResult' }),
)

export type UsageRecordResult = v.InferOutput<typeof UsageRecordResultSchema>

export const UsageRecordResultListSchema = v.pipe(
  v.array(UsageRecordResultSchema),
  v.metadata({ ref: 'UsageRecordResultList' }),
)

export type UsageRecordResultList = v.InferOutput<typeof UsageRecordResultListSchema>

export const UsageRecordListSchema = v.pipe(
  v.pipe(v.array(UsageRecordSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'UsageRecordList' }),
)

export type UsageRecordList = v.InferOutput<typeof UsageRecordListSchema>

export const BatchMeterUsageResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Results: v.intersect([
          UsageRecordResultListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains all <code>UsageRecords</code> processed by <code>BatchMeterUsage</code>. These records were either honored by AWS Marketplace Metering Service or were invalid. Invalid records should be fixed before being resubmitted.',
            ),
          ),
        ]),
        UnprocessedRecords: v.intersect([
          UsageRecordListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains all <code>UsageRecords</code> that were not processed by <code>BatchMeterUsage</code>. This is a list of <code>UsageRecords</code>. You can retry the failed request by making another <code>BatchMeterUsage</code> call with this list as input in the <code>BatchMeterUsageRequest</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the <code>UsageRecords</code> processed by <code>BatchMeterUsage</code> and any records that have failed due to transient error.',
    ),
  ),
  v.metadata({ ref: 'BatchMeterUsageResult' }),
)

export type BatchMeterUsageResult = v.InferOutput<typeof BatchMeterUsageResultSchema>

export const ProductCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9\/=:_.@]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ProductCode' }),
)

export type ProductCode = v.InferOutput<typeof ProductCodeSchema>

export const BatchMeterUsageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      UsageRecords: v.intersect([
        UsageRecordListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The set of <code>UsageRecords</code> to submit. <code>BatchMeterUsage</code> accepts up to 25 <code>UsageRecords</code> at a time.',
          ),
        ),
      ]),
      ProductCode: v.intersect([
        ProductCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
          ),
        ),
      ]),
    }),
    v.description(
      'A <code>BatchMeterUsageRequest</code> contains <code>UsageRecords</code>, which indicate quantities of usage within your application.',
    ),
  ),
  v.metadata({ ref: 'BatchMeterUsageRequest' }),
)

export type BatchMeterUsageRequest = v.InferOutput<typeof BatchMeterUsageRequestSchema>

export const InternalServiceErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceErrorException' }),
)

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const InvalidProductCodeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidProductCodeException' }),
)

export type InvalidProductCodeException = v.InferOutput<typeof InvalidProductCodeExceptionSchema>

export const InvalidUsageDimensionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidUsageDimensionException' }),
)

export type InvalidUsageDimensionException = v.InferOutput<
  typeof InvalidUsageDimensionExceptionSchema
>

export const InvalidTagExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidTagException' }))

export type InvalidTagException = v.InferOutput<typeof InvalidTagExceptionSchema>

export const InvalidUsageAllocationsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidUsageAllocationsException' }),
)

export type InvalidUsageAllocationsException = v.InferOutput<
  typeof InvalidUsageAllocationsExceptionSchema
>

export const InvalidCustomerIdentifierExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCustomerIdentifierException' }),
)

export type InvalidCustomerIdentifierException = v.InferOutput<
  typeof InvalidCustomerIdentifierExceptionSchema
>

export const TimestampOutOfBoundsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TimestampOutOfBoundsException' }),
)

export type TimestampOutOfBoundsException = v.InferOutput<
  typeof TimestampOutOfBoundsExceptionSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const DisabledApiExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DisabledApiException' }),
)

export type DisabledApiException = v.InferOutput<typeof DisabledApiExceptionSchema>

export const MeterUsageResultSchema = v.pipe(
  v.partial(
    v.object({
      MeteringRecordId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Metering record id.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'MeterUsageResult' }),
)

export type MeterUsageResult = v.InferOutput<typeof MeterUsageResultSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const MeterUsageRequestSchema = v.pipe(
  v.object({
    ProductCode: v.intersect([
      ProductCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
        ),
      ),
    ]),
    Timestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Timestamp, in UTC, for which the usage is being reported. Your application can meter usage for up to one hour in the past. Make sure the <code>timestamp</code> value is not before the start of the software usage.',
        ),
      ),
    ]),
    UsageDimension: v.intersect([
      UsageDimensionSchema,
      v.pipe(
        v.any(),
        v.description(
          'It will be one of the fcp dimension name provided during the publishing of the product.',
        ),
      ),
    ]),
    UsageQuantity: v.optional(
      v.intersect([
        UsageQuantitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Consumption value for the hour. Defaults to <code>0</code> if not specified.',
          ),
        ),
      ]),
    ),
    DryRun: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Checks whether you have the permissions required for the action, but does not make the request. If you have the permissions, the request returns <code>DryRunOperation</code>; otherwise, it returns <code>UnauthorizedException</code>. Defaults to <code>false</code> if not specified.',
          ),
        ),
      ]),
    ),
    UsageAllocations: v.optional(
      v.intersect([
        UsageAllocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The set of <code>UsageAllocations</code> to submit.</p> <p>The sum of all <code>UsageAllocation</code> quantities must equal the <code>UsageQuantity</code> of the <code>MeterUsage</code> request, and each <code>UsageAllocation</code> must have a unique set of tags (include no tags).</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'MeterUsageRequest' }),
)

export type MeterUsageRequest = v.InferOutput<typeof MeterUsageRequestSchema>

export const InvalidEndpointRegionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEndpointRegionException' }),
)

export type InvalidEndpointRegionException = v.InferOutput<
  typeof InvalidEndpointRegionExceptionSchema
>

export const DuplicateRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateRequestException' }),
)

export type DuplicateRequestException = v.InferOutput<typeof DuplicateRequestExceptionSchema>

export const CustomerNotEntitledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CustomerNotEntitledException' }),
)

export type CustomerNotEntitledException = v.InferOutput<typeof CustomerNotEntitledExceptionSchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const RegisterUsageResultSchema = v.pipe(
  v.partial(
    v.object({
      PublicKeyRotationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('(Optional) Only included when public key version has expired'),
        ),
      ]),
      Signature: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('JWT Token'))]),
    }),
  ),
  v.metadata({ ref: 'RegisterUsageResult' }),
)

export type RegisterUsageResult = v.InferOutput<typeof RegisterUsageResultSchema>

export const VersionIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'VersionInteger' }),
)

export type VersionInteger = v.InferOutput<typeof VersionIntegerSchema>

export const NonceSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'Nonce' }),
)

export type Nonce = v.InferOutput<typeof NonceSchema>

export const RegisterUsageRequestSchema = v.pipe(
  v.object({
    ProductCode: v.intersect([
      ProductCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
        ),
      ),
    ]),
    PublicKeyVersion: v.intersect([
      VersionIntegerSchema,
      v.pipe(v.any(), v.description('Public Key Version provided by AWS Marketplace')),
    ]),
    Nonce: v.optional(
      v.intersect([
        NonceSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) To scope down the registration to a specific running software instance and guard against replay attacks.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RegisterUsageRequest' }),
)

export type RegisterUsageRequest = v.InferOutput<typeof RegisterUsageRequestSchema>

export const InvalidRegionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRegionException' }),
)

export type InvalidRegionException = v.InferOutput<typeof InvalidRegionExceptionSchema>

export const InvalidPublicKeyVersionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPublicKeyVersionException' }),
)

export type InvalidPublicKeyVersionException = v.InferOutput<
  typeof InvalidPublicKeyVersionExceptionSchema
>

export const PlatformNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PlatformNotSupportedException' }),
)

export type PlatformNotSupportedException = v.InferOutput<
  typeof PlatformNotSupportedExceptionSchema
>

export const CustomerAWSAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'CustomerAWSAccountId' }),
)

export type CustomerAWSAccountId = v.InferOutput<typeof CustomerAWSAccountIdSchema>

export const ResolveCustomerResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomerIdentifier: v.intersect([
          CustomerIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>CustomerIdentifier</code> is used to identify an individual customer in your application. Calls to <code>BatchMeterUsage</code> require <code>CustomerIdentifiers</code> for each <code>UsageRecord</code>.',
            ),
          ),
        ]),
        ProductCode: v.intersect([
          ProductCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The product code is returned to confirm that the buyer is registering for your product. Subsequent <code>BatchMeterUsage</code> calls should be made using this product code.',
            ),
          ),
        ]),
        CustomerAWSAccountId: v.intersect([
          CustomerAWSAccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>CustomerAWSAccountId</code> provides the AWS account ID associated with the <code>CustomerIdentifier</code> for the individual customer.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The result of the <code>ResolveCustomer</code> operation. Contains the <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
    ),
  ),
  v.metadata({ ref: 'ResolveCustomerResult' }),
)

export type ResolveCustomerResult = v.InferOutput<typeof ResolveCustomerResultSchema>

export const ResolveCustomerRequestSchema = v.pipe(
  v.pipe(
    v.object({
      RegistrationToken: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a buyer visits your website during the registration process, the buyer submits a registration token through the browser. The registration token is resolved to obtain a <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
          ),
        ),
      ]),
    }),
    v.description('Contains input to the <code>ResolveCustomer</code> operation.'),
  ),
  v.metadata({ ref: 'ResolveCustomerRequest' }),
)

export type ResolveCustomerRequest = v.InferOutput<typeof ResolveCustomerRequestSchema>

export const InvalidTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTokenException' }),
)

export type InvalidTokenException = v.InferOutput<typeof InvalidTokenExceptionSchema>

export const ExpiredTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ExpiredTokenException' }),
)

export type ExpiredTokenException = v.InferOutput<typeof ExpiredTokenExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
