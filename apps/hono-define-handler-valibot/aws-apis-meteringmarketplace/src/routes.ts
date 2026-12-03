import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CustomerIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type CustomerIdentifier = v.InferOutput<typeof CustomerIdentifierSchema>

export const UsageDimensionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type UsageDimension = v.InferOutput<typeof UsageDimensionSchema>

export const UsageQuantitySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(2147483647),
)

export type UsageQuantity = v.InferOutput<typeof UsageQuantitySchema>

export const AllocatedUsageQuantitySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(2147483647),
)

export type AllocatedUsageQuantity = v.InferOutput<typeof AllocatedUsageQuantitySchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9+ -=._:\/@]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9+ -=._:\/@]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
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
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(5))

export type TagList = v.InferOutput<typeof TagListSchema>

export const UsageAllocationSchema = v.pipe(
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
)

export type UsageAllocation = v.InferOutput<typeof UsageAllocationSchema>

export const UsageAllocationsSchema = v.pipe(
  v.array(UsageAllocationSchema),
  v.minLength(1),
  v.maxLength(2500),
)

export type UsageAllocations = v.InferOutput<typeof UsageAllocationsSchema>

export const UsageRecordSchema = v.pipe(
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
)

export type UsageRecord = v.InferOutput<typeof UsageRecordSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const UsageRecordResultStatusSchema = v.picklist([
  'Success',
  'CustomerNotSubscribed',
  'DuplicateRecord',
])

export type UsageRecordResultStatus = v.InferOutput<typeof UsageRecordResultStatusSchema>

export const UsageRecordResultSchema = v.pipe(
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
)

export type UsageRecordResult = v.InferOutput<typeof UsageRecordResultSchema>

export const UsageRecordResultListSchema = v.array(UsageRecordResultSchema)

export type UsageRecordResultList = v.InferOutput<typeof UsageRecordResultListSchema>

export const UsageRecordListSchema = v.pipe(
  v.array(UsageRecordSchema),
  v.minLength(0),
  v.maxLength(25),
)

export type UsageRecordList = v.InferOutput<typeof UsageRecordListSchema>

export const BatchMeterUsageResultSchema = v.pipe(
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
)

export type BatchMeterUsageResult = v.InferOutput<typeof BatchMeterUsageResultSchema>

export const ProductCodeSchema = v.pipe(
  v.string(),
  v.regex(/^[-a-zA-Z0-9\/=:_.@]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ProductCode = v.InferOutput<typeof ProductCodeSchema>

export const BatchMeterUsageRequestSchema = v.pipe(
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
)

export type BatchMeterUsageRequest = v.InferOutput<typeof BatchMeterUsageRequestSchema>

export const InternalServiceErrorExceptionSchema = v.any()

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const InvalidProductCodeExceptionSchema = v.any()

export type InvalidProductCodeException = v.InferOutput<typeof InvalidProductCodeExceptionSchema>

export const InvalidUsageDimensionExceptionSchema = v.any()

export type InvalidUsageDimensionException = v.InferOutput<
  typeof InvalidUsageDimensionExceptionSchema
>

export const InvalidTagExceptionSchema = v.any()

export type InvalidTagException = v.InferOutput<typeof InvalidTagExceptionSchema>

export const InvalidUsageAllocationsExceptionSchema = v.any()

export type InvalidUsageAllocationsException = v.InferOutput<
  typeof InvalidUsageAllocationsExceptionSchema
>

export const InvalidCustomerIdentifierExceptionSchema = v.any()

export type InvalidCustomerIdentifierException = v.InferOutput<
  typeof InvalidCustomerIdentifierExceptionSchema
>

export const TimestampOutOfBoundsExceptionSchema = v.any()

export type TimestampOutOfBoundsException = v.InferOutput<
  typeof TimestampOutOfBoundsExceptionSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const DisabledApiExceptionSchema = v.any()

export type DisabledApiException = v.InferOutput<typeof DisabledApiExceptionSchema>

export const MeterUsageResultSchema = v.partial(
  v.object({
    MeteringRecordId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Metering record id.')),
    ]),
  }),
)

export type MeterUsageResult = v.InferOutput<typeof MeterUsageResultSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const MeterUsageRequestSchema = v.object({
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
})

export type MeterUsageRequest = v.InferOutput<typeof MeterUsageRequestSchema>

export const InvalidEndpointRegionExceptionSchema = v.any()

export type InvalidEndpointRegionException = v.InferOutput<
  typeof InvalidEndpointRegionExceptionSchema
>

export const DuplicateRequestExceptionSchema = v.any()

export type DuplicateRequestException = v.InferOutput<typeof DuplicateRequestExceptionSchema>

export const CustomerNotEntitledExceptionSchema = v.any()

export type CustomerNotEntitledException = v.InferOutput<typeof CustomerNotEntitledExceptionSchema>

export const NonEmptyStringSchema = v.pipe(v.string(), v.regex(/[\s\S]+/))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const RegisterUsageResultSchema = v.partial(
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
)

export type RegisterUsageResult = v.InferOutput<typeof RegisterUsageResultSchema>

export const VersionIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type VersionInteger = v.InferOutput<typeof VersionIntegerSchema>

export const NonceSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(255))

export type Nonce = v.InferOutput<typeof NonceSchema>

export const RegisterUsageRequestSchema = v.object({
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
})

export type RegisterUsageRequest = v.InferOutput<typeof RegisterUsageRequestSchema>

export const InvalidRegionExceptionSchema = v.any()

export type InvalidRegionException = v.InferOutput<typeof InvalidRegionExceptionSchema>

export const InvalidPublicKeyVersionExceptionSchema = v.any()

export type InvalidPublicKeyVersionException = v.InferOutput<
  typeof InvalidPublicKeyVersionExceptionSchema
>

export const PlatformNotSupportedExceptionSchema = v.any()

export type PlatformNotSupportedException = v.InferOutput<
  typeof PlatformNotSupportedExceptionSchema
>

export const CustomerAWSAccountIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type CustomerAWSAccountId = v.InferOutput<typeof CustomerAWSAccountIdSchema>

export const ResolveCustomerResultSchema = v.pipe(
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
)

export type ResolveCustomerResult = v.InferOutput<typeof ResolveCustomerResultSchema>

export const ResolveCustomerRequestSchema = v.pipe(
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
)

export type ResolveCustomerRequest = v.InferOutput<typeof ResolveCustomerRequestSchema>

export const InvalidTokenExceptionSchema = v.any()

export type InvalidTokenException = v.InferOutput<typeof InvalidTokenExceptionSchema>

export const ExpiredTokenExceptionSchema = v.any()

export type ExpiredTokenException = v.InferOutput<typeof ExpiredTokenExceptionSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSMPMeteringServiceBatchMeterUsageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMPMeteringService.BatchMeterUsage'),
  }),
  json: BatchMeterUsageRequestSchema,
  response: BatchMeterUsageResultSchema,
})

export const postXAmzTargetAWSMPMeteringServiceMeterUsageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMPMeteringService.MeterUsage'),
  }),
  json: MeterUsageRequestSchema,
  response: MeterUsageResultSchema,
})

export const postXAmzTargetAWSMPMeteringServiceRegisterUsageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMPMeteringService.RegisterUsage'),
  }),
  json: RegisterUsageRequestSchema,
  response: RegisterUsageResultSchema,
})

export const postXAmzTargetAWSMPMeteringServiceResolveCustomerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMPMeteringService.ResolveCustomer'),
  }),
  json: ResolveCustomerRequestSchema,
  response: ResolveCustomerResultSchema,
})
