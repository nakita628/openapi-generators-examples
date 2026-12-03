import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const CustomerIdentifierSchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(1)
  .max(255)

export type CustomerIdentifier = z.infer<typeof CustomerIdentifierSchema>

export const UsageDimensionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(1)
  .max(255)

export type UsageDimension = z.infer<typeof UsageDimensionSchema>

export const UsageQuantitySchema = z.int().min(0).max(2147483647)

export type UsageQuantity = z.infer<typeof UsageQuantitySchema>

export const AllocatedUsageQuantitySchema = z.int().min(0).max(2147483647)

export type AllocatedUsageQuantity = z.infer<typeof AllocatedUsageQuantitySchema>

export const TagKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9+ -=._:\/@]+$/)
  .min(1)
  .max(100)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9+ -=._:\/@]+$/)
  .min(1)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that makes up a <code>tag</code>. A <code>key</code> is a label that acts like a category for the specific tag values.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that makes up a <code>tag</code>. A <code>value</code> acts as a descriptor within a tag category (key). The value can be empty or null.',
        }),
    ),
  })
  .meta({
    description:
      'Metadata assigned to an allocation. Each tag is made up of a <code>key</code> and a <code>value</code>.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(5)

export type TagList = z.infer<typeof TagListSchema>

export const UsageAllocationSchema = z
  .object({
    AllocatedUsageQuantity: z.intersection(
      AllocatedUsageQuantitySchema,
      z.any().meta({ description: 'The total quantity allocated to this bucket of usage.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The set of tags that define the bucket of usage. For the bucket of items with no tags, this parameter can be left out.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Usage allocations allow you to split usage into buckets by tags.</p> <p>Each <code>UsageAllocation</code> indicates the usage quantity for a specific set of tags.</p>',
  })

export type UsageAllocation = z.infer<typeof UsageAllocationSchema>

export const UsageAllocationsSchema = z.array(UsageAllocationSchema).min(1).max(2500)

export type UsageAllocations = z.infer<typeof UsageAllocationsSchema>

export const UsageRecordSchema = z
  .object({
    Timestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>Timestamp, in UTC, for which the usage is being reported.</p> <p>Your application can meter usage for up to one hour in the past. Make sure the <code>timestamp</code> value is not before the start of the software usage.</p>',
        }),
    ),
    CustomerIdentifier: z.intersection(
      CustomerIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The <code>CustomerIdentifier</code> is obtained through the <code>ResolveCustomer</code> operation and represents an individual buyer in your application.',
        }),
    ),
    Dimension: z.intersection(
      UsageDimensionSchema,
      z
        .any()
        .meta({
          description:
            'During the process of registering a product on AWS Marketplace, dimensions are specified. These represent different units of value in your application.',
        }),
    ),
    Quantity: z
      .intersection(
        UsageQuantitySchema,
        z
          .any()
          .meta({
            description:
              'The quantity of usage consumed by the customer for the given dimension and time. Defaults to <code>0</code> if not specified.',
          }),
      )
      .exactOptional(),
    UsageAllocations: z
      .intersection(
        UsageAllocationsSchema,
        z
          .any()
          .meta({
            description:
              'The set of <code>UsageAllocations</code> to submit. The sum of all <code>UsageAllocation</code> quantities must equal the Quantity of the <code>UsageRecord</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A <code>UsageRecord</code> indicates a quantity of usage for a given product, customer, dimension and time.</p> <p>Multiple requests with the same <code>UsageRecords</code> as input will be de-duplicated to prevent double charges.</p>',
  })

export type UsageRecord = z.infer<typeof UsageRecordSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const UsageRecordResultStatusSchema = z.enum([
  'Success',
  'CustomerNotSubscribed',
  'DuplicateRecord',
])

export type UsageRecordResultStatus = z.infer<typeof UsageRecordResultStatusSchema>

export const UsageRecordResultSchema = z
  .object({
    UsageRecord: z
      .intersection(
        UsageRecordSchema,
        z
          .any()
          .meta({
            description:
              'The <code>UsageRecord</code> that was part of the <code>BatchMeterUsage</code> request.',
          }),
      )
      .exactOptional(),
    MeteringRecordId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>MeteringRecordId</code> is a unique identifier for this metering event.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        UsageRecordResultStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The <code>UsageRecordResult</code> <code>Status</code> indicates the status of an individual <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.</p> <ul> <li> <p> <i>Success</i>- The <code>UsageRecord</code> was accepted and honored by <code>BatchMeterUsage</code>.</p> </li> <li> <p> <i>CustomerNotSubscribed</i>- The <code>CustomerIdentifier</code> specified is not able to use your product. The <code>UsageRecord</code> was not honored. There are three causes for this result:</p> <ul> <li> <p>The customer identifier is invalid.</p> </li> <li> <p>The customer identifier provided in the metering record does not have an active agreement or subscription with this product. Future <code>UsageRecords</code> for this customer will fail until the customer subscribes to your product.</p> </li> <li> <p>The customer's AWS account was suspended.</p> </li> </ul> </li> <li> <p> <i>DuplicateRecord</i>- Indicates that the <code>UsageRecord</code> was invalid and not honored. A previously metered <code>UsageRecord</code> had the same customer, dimension, and time, but a different quantity.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <code>UsageRecordResult</code> indicates the status of a given <code>UsageRecord</code> processed by <code>BatchMeterUsage</code>.',
  })

export type UsageRecordResult = z.infer<typeof UsageRecordResultSchema>

export const UsageRecordResultListSchema = z.array(UsageRecordResultSchema)

export type UsageRecordResultList = z.infer<typeof UsageRecordResultListSchema>

export const UsageRecordListSchema = z.array(UsageRecordSchema).min(0).max(25)

export type UsageRecordList = z.infer<typeof UsageRecordListSchema>

export const BatchMeterUsageResultSchema = z
  .object({
    Results: z
      .intersection(
        UsageRecordResultListSchema,
        z
          .any()
          .meta({
            description:
              'Contains all <code>UsageRecords</code> processed by <code>BatchMeterUsage</code>. These records were either honored by AWS Marketplace Metering Service or were invalid. Invalid records should be fixed before being resubmitted.',
          }),
      )
      .exactOptional(),
    UnprocessedRecords: z
      .intersection(
        UsageRecordListSchema,
        z
          .any()
          .meta({
            description:
              'Contains all <code>UsageRecords</code> that were not processed by <code>BatchMeterUsage</code>. This is a list of <code>UsageRecords</code>. You can retry the failed request by making another <code>BatchMeterUsage</code> call with this list as input in the <code>BatchMeterUsageRequest</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the <code>UsageRecords</code> processed by <code>BatchMeterUsage</code> and any records that have failed due to transient error.',
  })

export type BatchMeterUsageResult = z.infer<typeof BatchMeterUsageResultSchema>

export const ProductCodeSchema = z
  .string()
  .regex(/^[-a-zA-Z0-9\/=:_.@]*$/)
  .min(1)
  .max(255)

export type ProductCode = z.infer<typeof ProductCodeSchema>

export const BatchMeterUsageRequestSchema = z
  .object({
    UsageRecords: z.intersection(
      UsageRecordListSchema,
      z
        .any()
        .meta({
          description:
            'The set of <code>UsageRecords</code> to submit. <code>BatchMeterUsage</code> accepts up to 25 <code>UsageRecords</code> at a time.',
        }),
    ),
    ProductCode: z.intersection(
      ProductCodeSchema,
      z
        .any()
        .meta({
          description:
            'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
        }),
    ),
  })
  .meta({
    description:
      'A <code>BatchMeterUsageRequest</code> contains <code>UsageRecords</code>, which indicate quantities of usage within your application.',
  })

export type BatchMeterUsageRequest = z.infer<typeof BatchMeterUsageRequestSchema>

export const InternalServiceErrorExceptionSchema = z.any()

export type InternalServiceErrorException = z.infer<typeof InternalServiceErrorExceptionSchema>

export const InvalidProductCodeExceptionSchema = z.any()

export type InvalidProductCodeException = z.infer<typeof InvalidProductCodeExceptionSchema>

export const InvalidUsageDimensionExceptionSchema = z.any()

export type InvalidUsageDimensionException = z.infer<typeof InvalidUsageDimensionExceptionSchema>

export const InvalidTagExceptionSchema = z.any()

export type InvalidTagException = z.infer<typeof InvalidTagExceptionSchema>

export const InvalidUsageAllocationsExceptionSchema = z.any()

export type InvalidUsageAllocationsException = z.infer<
  typeof InvalidUsageAllocationsExceptionSchema
>

export const InvalidCustomerIdentifierExceptionSchema = z.any()

export type InvalidCustomerIdentifierException = z.infer<
  typeof InvalidCustomerIdentifierExceptionSchema
>

export const TimestampOutOfBoundsExceptionSchema = z.any()

export type TimestampOutOfBoundsException = z.infer<typeof TimestampOutOfBoundsExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const DisabledApiExceptionSchema = z.any()

export type DisabledApiException = z.infer<typeof DisabledApiExceptionSchema>

export const MeterUsageResultSchema = z.object({
  MeteringRecordId: z
    .intersection(StringSchema, z.any().meta({ description: 'Metering record id.' }))
    .exactOptional(),
})

export type MeterUsageResult = z.infer<typeof MeterUsageResultSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const MeterUsageRequestSchema = z.object({
  ProductCode: z.intersection(
    ProductCodeSchema,
    z
      .any()
      .meta({
        description:
          'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
      }),
  ),
  Timestamp: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'Timestamp, in UTC, for which the usage is being reported. Your application can meter usage for up to one hour in the past. Make sure the <code>timestamp</code> value is not before the start of the software usage.',
      }),
  ),
  UsageDimension: z.intersection(
    UsageDimensionSchema,
    z
      .any()
      .meta({
        description:
          'It will be one of the fcp dimension name provided during the publishing of the product.',
      }),
  ),
  UsageQuantity: z
    .intersection(
      UsageQuantitySchema,
      z
        .any()
        .meta({
          description:
            'Consumption value for the hour. Defaults to <code>0</code> if not specified.',
        }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Checks whether you have the permissions required for the action, but does not make the request. If you have the permissions, the request returns <code>DryRunOperation</code>; otherwise, it returns <code>UnauthorizedException</code>. Defaults to <code>false</code> if not specified.',
        }),
    )
    .exactOptional(),
  UsageAllocations: z
    .intersection(
      UsageAllocationsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The set of <code>UsageAllocations</code> to submit.</p> <p>The sum of all <code>UsageAllocation</code> quantities must equal the <code>UsageQuantity</code> of the <code>MeterUsage</code> request, and each <code>UsageAllocation</code> must have a unique set of tags (include no tags).</p>',
        }),
    )
    .exactOptional(),
})

export type MeterUsageRequest = z.infer<typeof MeterUsageRequestSchema>

export const InvalidEndpointRegionExceptionSchema = z.any()

export type InvalidEndpointRegionException = z.infer<typeof InvalidEndpointRegionExceptionSchema>

export const DuplicateRequestExceptionSchema = z.any()

export type DuplicateRequestException = z.infer<typeof DuplicateRequestExceptionSchema>

export const CustomerNotEntitledExceptionSchema = z.any()

export type CustomerNotEntitledException = z.infer<typeof CustomerNotEntitledExceptionSchema>

export const NonEmptyStringSchema = z.string().regex(/[\s\S]+/)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const RegisterUsageResultSchema = z.object({
  PublicKeyRotationTimestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: '(Optional) Only included when public key version has expired' }),
    )
    .exactOptional(),
  Signature: z
    .intersection(NonEmptyStringSchema, z.any().meta({ description: 'JWT Token' }))
    .exactOptional(),
})

export type RegisterUsageResult = z.infer<typeof RegisterUsageResultSchema>

export const VersionIntegerSchema = z.int().min(1)

export type VersionInteger = z.infer<typeof VersionIntegerSchema>

export const NonceSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(255)

export type Nonce = z.infer<typeof NonceSchema>

export const RegisterUsageRequestSchema = z.object({
  ProductCode: z.intersection(
    ProductCodeSchema,
    z
      .any()
      .meta({
        description:
          'Product code is used to uniquely identify a product in AWS Marketplace. The product code should be the same as the one used during the publishing of a new product.',
      }),
  ),
  PublicKeyVersion: z.intersection(
    VersionIntegerSchema,
    z.any().meta({ description: 'Public Key Version provided by AWS Marketplace' }),
  ),
  Nonce: z
    .intersection(
      NonceSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) To scope down the registration to a specific running software instance and guard against replay attacks.',
        }),
    )
    .exactOptional(),
})

export type RegisterUsageRequest = z.infer<typeof RegisterUsageRequestSchema>

export const InvalidRegionExceptionSchema = z.any()

export type InvalidRegionException = z.infer<typeof InvalidRegionExceptionSchema>

export const InvalidPublicKeyVersionExceptionSchema = z.any()

export type InvalidPublicKeyVersionException = z.infer<
  typeof InvalidPublicKeyVersionExceptionSchema
>

export const PlatformNotSupportedExceptionSchema = z.any()

export type PlatformNotSupportedException = z.infer<typeof PlatformNotSupportedExceptionSchema>

export const CustomerAWSAccountIdSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .min(1)
  .max(255)

export type CustomerAWSAccountId = z.infer<typeof CustomerAWSAccountIdSchema>

export const ResolveCustomerResultSchema = z
  .object({
    CustomerIdentifier: z
      .intersection(
        CustomerIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The <code>CustomerIdentifier</code> is used to identify an individual customer in your application. Calls to <code>BatchMeterUsage</code> require <code>CustomerIdentifiers</code> for each <code>UsageRecord</code>.',
          }),
      )
      .exactOptional(),
    ProductCode: z
      .intersection(
        ProductCodeSchema,
        z
          .any()
          .meta({
            description:
              'The product code is returned to confirm that the buyer is registering for your product. Subsequent <code>BatchMeterUsage</code> calls should be made using this product code.',
          }),
      )
      .exactOptional(),
    CustomerAWSAccountId: z
      .intersection(
        CustomerAWSAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>CustomerAWSAccountId</code> provides the AWS account ID associated with the <code>CustomerIdentifier</code> for the individual customer.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of the <code>ResolveCustomer</code> operation. Contains the <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
  })

export type ResolveCustomerResult = z.infer<typeof ResolveCustomerResultSchema>

export const ResolveCustomerRequestSchema = z
  .object({
    RegistrationToken: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'When a buyer visits your website during the registration process, the buyer submits a registration token through the browser. The registration token is resolved to obtain a <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.',
        }),
    ),
  })
  .meta({ description: 'Contains input to the <code>ResolveCustomer</code> operation.' })

export type ResolveCustomerRequest = z.infer<typeof ResolveCustomerRequestSchema>

export const InvalidTokenExceptionSchema = z.any()

export type InvalidTokenException = z.infer<typeof InvalidTokenExceptionSchema>

export const ExpiredTokenExceptionSchema = z.any()

export type ExpiredTokenException = z.infer<typeof ExpiredTokenExceptionSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSMPMeteringServiceBatchMeterUsageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMPMeteringService.BatchMeterUsage'),
  }),
  json: BatchMeterUsageRequestSchema,
  response: BatchMeterUsageResultSchema,
})

export const postXAmzTargetAWSMPMeteringServiceMeterUsageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMPMeteringService.MeterUsage'),
  }),
  json: MeterUsageRequestSchema,
  response: MeterUsageResultSchema,
})

export const postXAmzTargetAWSMPMeteringServiceRegisterUsageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMPMeteringService.RegisterUsage'),
  }),
  json: RegisterUsageRequestSchema,
  response: RegisterUsageResultSchema,
})

export const postXAmzTargetAWSMPMeteringServiceResolveCustomerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMPMeteringService.ResolveCustomer'),
  }),
  json: ResolveCustomerRequestSchema,
  response: ResolveCustomerResultSchema,
})
