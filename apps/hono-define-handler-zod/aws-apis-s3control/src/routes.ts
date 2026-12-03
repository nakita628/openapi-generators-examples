import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const S3AccessPointArnSchema = z.string().min(4).max(128)

export type S3AccessPointArn = z.infer<typeof S3AccessPointArnSchema>

export const AliasSchema = z
  .string()
  .regex(/^[0-9a-z\\-]{63}/)
  .max(63)

export type Alias = z.infer<typeof AliasSchema>

export const CreateAccessPointResultSchema = z.object({
  AccessPointArn: z
    .intersection(
      S3AccessPointArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the access point.</p> <note> <p>This is only supported by Amazon S3 on Outposts.</p> </note>',
        }),
    )
    .exactOptional(),
  Alias: z
    .intersection(
      AliasSchema,
      z.any().meta({ description: 'The name or alias of the access point.' }),
    )
    .exactOptional(),
})

export type CreateAccessPointResult = z.infer<typeof CreateAccessPointResultSchema>

export const VpcIdSchema = z.string().min(1).max(1024)

export type VpcId = z.infer<typeof VpcIdSchema>

export const SettingSchema = z.boolean()

export type Setting = z.infer<typeof SettingSchema>

export const ObjectLambdaAccessPointArnSchema = z
  .string()
  .regex(/arn:[^:]+:s3-object-lambda:[^:]*:\d{12}:accesspoint\/.*/)
  .min(1)
  .max(2048)

export type ObjectLambdaAccessPointArn = z.infer<typeof ObjectLambdaAccessPointArnSchema>

export const ObjectLambdaAccessPointAliasValueSchema = z
  .string()
  .regex(/^[0-9a-z\\-]{3,63}/)
  .min(3)
  .max(63)

export type ObjectLambdaAccessPointAliasValue = z.infer<
  typeof ObjectLambdaAccessPointAliasValueSchema
>

export const ObjectLambdaAccessPointAliasStatusSchema = z.enum(['PROVISIONING', 'READY'])

export type ObjectLambdaAccessPointAliasStatus = z.infer<
  typeof ObjectLambdaAccessPointAliasStatusSchema
>

export const ObjectLambdaAccessPointAliasSchema = z
  .object({
    Value: z
      .intersection(
        ObjectLambdaAccessPointAliasValueSchema,
        z.any().meta({ description: 'The alias value of the Object Lambda Access Point.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ObjectLambdaAccessPointAliasStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the Object Lambda Access Point alias. If the status is <code>PROVISIONING</code>, the Object Lambda Access Point is provisioning the alias and the alias is not ready for use yet. If the status is <code>READY</code>, the Object Lambda Access Point alias is successfully provisioned and ready for use.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The alias of an Object Lambda Access Point. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/olap-use.html#ol-access-points-alias">How to use a bucket-style alias for your S3 bucket Object Lambda Access Point</a>.',
  })

export type ObjectLambdaAccessPointAlias = z.infer<typeof ObjectLambdaAccessPointAliasSchema>

export const CreateAccessPointForObjectLambdaResultSchema = z.object({
  ObjectLambdaAccessPointArn: z
    .intersection(
      ObjectLambdaAccessPointArnSchema,
      z.any().meta({ description: 'Specifies the ARN for the Object Lambda Access Point.' }),
    )
    .exactOptional(),
  Alias: z
    .intersection(
      ObjectLambdaAccessPointAliasSchema,
      z.any().meta({ description: 'The alias of the Object Lambda Access Point.' }),
    )
    .exactOptional(),
})

export type CreateAccessPointForObjectLambdaResult = z.infer<
  typeof CreateAccessPointForObjectLambdaResultSchema
>

export const ObjectLambdaSupportingAccessPointArnSchema = z
  .string()
  .regex(/arn:[^:]+:s3:[^:]*:\d{12}:accesspoint\/.*/)
  .min(1)
  .max(2048)

export type ObjectLambdaSupportingAccessPointArn = z.infer<
  typeof ObjectLambdaSupportingAccessPointArnSchema
>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ObjectLambdaAllowedFeatureSchema = z.enum([
  'GetObject-Range',
  'GetObject-PartNumber',
  'HeadObject-Range',
  'HeadObject-PartNumber',
])

export type ObjectLambdaAllowedFeature = z.infer<typeof ObjectLambdaAllowedFeatureSchema>

export const ObjectLambdaAllowedFeaturesListSchema = z.array(
  z.intersection(ObjectLambdaAllowedFeatureSchema, z.any()),
)

export type ObjectLambdaAllowedFeaturesList = z.infer<typeof ObjectLambdaAllowedFeaturesListSchema>

export const ObjectLambdaTransformationConfigurationActionSchema = z.enum([
  'GetObject',
  'HeadObject',
  'ListObjects',
  'ListObjectsV2',
])

export type ObjectLambdaTransformationConfigurationAction = z.infer<
  typeof ObjectLambdaTransformationConfigurationActionSchema
>

export const ObjectLambdaTransformationConfigurationActionsListSchema = z.array(
  z.intersection(ObjectLambdaTransformationConfigurationActionSchema, z.any()),
)

export type ObjectLambdaTransformationConfigurationActionsList = z.infer<
  typeof ObjectLambdaTransformationConfigurationActionsListSchema
>

export const FunctionArnStringSchema = z
  .string()
  .regex(
    /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .min(1)
  .max(1024)

export type FunctionArnString = z.infer<typeof FunctionArnStringSchema>

export const AwsLambdaTransformationPayloadSchema = z.string()

export type AwsLambdaTransformationPayload = z.infer<typeof AwsLambdaTransformationPayloadSchema>

export const AwsLambdaTransformationSchema = z
  .object({
    FunctionArn: z.intersection(
      FunctionArnStringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Lambda function.' }),
    ),
    FunctionPayload: z
      .intersection(
        AwsLambdaTransformationPayloadSchema,
        z
          .any()
          .meta({
            description:
              'Additional JSON that provides supplemental data to the Lambda function used to transform objects.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Lambda function used to transform objects through an Object Lambda Access Point.',
  })

export type AwsLambdaTransformation = z.infer<typeof AwsLambdaTransformationSchema>

export const ObjectLambdaContentTransformationSchema = z
  .object({
    AwsLambda: z
      .intersection(
        AwsLambdaTransformationSchema,
        z.any().meta({ description: 'A container for an Lambda function.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for AwsLambdaTransformation.' })

export type ObjectLambdaContentTransformation = z.infer<
  typeof ObjectLambdaContentTransformationSchema
>

export const ObjectLambdaTransformationConfigurationSchema = z
  .object({
    Actions: z.intersection(
      ObjectLambdaTransformationConfigurationActionsListSchema,
      z
        .any()
        .meta({
          description:
            'A container for the action of an Object Lambda Access Point configuration. Valid inputs are <code>GetObject</code>, <code>ListObjects</code>, <code>HeadObject</code>, and <code>ListObjectsV2</code>.',
        }),
    ),
    ContentTransformation: z.intersection(
      ObjectLambdaContentTransformationSchema,
      z
        .any()
        .meta({
          description:
            'A container for the content transformation of an Object Lambda Access Point configuration.',
        }),
    ),
  })
  .meta({
    description: 'A configuration used when creating an Object Lambda Access Point transformation.',
  })

export type ObjectLambdaTransformationConfiguration = z.infer<
  typeof ObjectLambdaTransformationConfigurationSchema
>

export const ObjectLambdaTransformationConfigurationsListSchema = z.array(
  z.intersection(ObjectLambdaTransformationConfigurationSchema, z.any()),
)

export type ObjectLambdaTransformationConfigurationsList = z.infer<
  typeof ObjectLambdaTransformationConfigurationsListSchema
>

export const S3RegionalBucketArnSchema = z.string().min(4).max(128)

export type S3RegionalBucketArn = z.infer<typeof S3RegionalBucketArnSchema>

export const CreateBucketResultSchema = z.object({
  BucketArn: z
    .intersection(
      S3RegionalBucketArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the bucket.</p> <p>For using this parameter with Amazon S3 on Outposts with the REST API, you must specify the name and the x-amz-outpost-id as well.</p> <p>For using this parameter with S3 on Outposts with the Amazon Web Services SDK and CLI, you must specify the ARN of the bucket accessed in the format <code>arn:aws:s3-outposts:&lt;Region&gt;:&lt;account-id&gt;:outpost/&lt;outpost-id&gt;/bucket/&lt;my-bucket-name&gt;</code>. For example, to access the bucket <code>reports</code> through Outpost <code>my-outpost</code> owned by account <code>123456789012</code> in Region <code>us-west-2</code>, use the URL encoding of <code>arn:aws:s3-outposts:us-west-2:123456789012:outpost/my-outpost/bucket/reports</code>. The value must be URL encoded. </p>',
        }),
    )
    .exactOptional(),
})

export type CreateBucketResult = z.infer<typeof CreateBucketResultSchema>

export const BucketLocationConstraintSchema = z.enum([
  'EU',
  'eu-west-1',
  'us-west-1',
  'us-west-2',
  'ap-south-1',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-northeast-1',
  'sa-east-1',
  'cn-north-1',
  'eu-central-1',
])

export type BucketLocationConstraint = z.infer<typeof BucketLocationConstraintSchema>

export const BucketAlreadyExistsSchema = z.any()

export type BucketAlreadyExists = z.infer<typeof BucketAlreadyExistsSchema>

export const BucketAlreadyOwnedByYouSchema = z.any()

export type BucketAlreadyOwnedByYou = z.infer<typeof BucketAlreadyOwnedByYouSchema>

export const JobIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-\_]+/)
  .min(5)
  .max(36)

export type JobId = z.infer<typeof JobIdSchema>

export const CreateJobResultSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID for this job. Amazon S3 generates this ID automatically and returns it after a successful <code>Create Job</code> request.',
        }),
    )
    .exactOptional(),
})

export type CreateJobResult = z.infer<typeof CreateJobResultSchema>

export const LambdaInvokeOperationSchema = z
  .object({
    FunctionArn: z
      .intersection(
        FunctionArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the Lambda function that the specified job will invoke on every object in the manifest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the configuration parameters for a <code>Lambda Invoke</code> operation.',
  })

export type LambdaInvokeOperation = z.infer<typeof LambdaInvokeOperationSchema>

export const S3BucketArnStringSchema = z
  .string()
  .regex(/arn:[^:]+:s3:.*/)
  .min(1)
  .max(128)

export type S3BucketArnString = z.infer<typeof S3BucketArnStringSchema>

export const S3CannedAccessControlListSchema = z.enum([
  'private',
  'public-read',
  'public-read-write',
  'aws-exec-read',
  'authenticated-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
])

export type S3CannedAccessControlList = z.infer<typeof S3CannedAccessControlListSchema>

export const S3GranteeTypeIdentifierSchema = z.enum(['id', 'emailAddress', 'uri'])

export type S3GranteeTypeIdentifier = z.infer<typeof S3GranteeTypeIdentifierSchema>

export const NonEmptyMaxLength1024StringSchema = z.string().min(1).max(1024)

export type NonEmptyMaxLength1024String = z.infer<typeof NonEmptyMaxLength1024StringSchema>

export const S3GranteeSchema = z
  .object({
    TypeIdentifier: z
      .intersection(S3GranteeTypeIdentifierSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    Identifier: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    DisplayName: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type S3Grantee = z.infer<typeof S3GranteeSchema>

export const S3PermissionSchema = z.enum(['FULL_CONTROL', 'READ', 'WRITE', 'READ_ACP', 'WRITE_ACP'])

export type S3Permission = z.infer<typeof S3PermissionSchema>

export const S3GrantSchema = z
  .object({
    Grantee: z.intersection(S3GranteeSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
    Permission: z
      .intersection(S3PermissionSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type S3Grant = z.infer<typeof S3GrantSchema>

export const S3GrantListSchema = z.array(S3GrantSchema)

export type S3GrantList = z.infer<typeof S3GrantListSchema>

export const S3MetadataDirectiveSchema = z.enum(['COPY', 'REPLACE'])

export type S3MetadataDirective = z.infer<typeof S3MetadataDirectiveSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const MaxLength1024StringSchema = z.string().max(1024)

export type MaxLength1024String = z.infer<typeof MaxLength1024StringSchema>

export const S3UserMetadataSchema = z.record(z.string(), MaxLength1024StringSchema)

export type S3UserMetadata = z.infer<typeof S3UserMetadataSchema>

export const S3ContentLengthSchema = z.int().min(0)

export type S3ContentLength = z.infer<typeof S3ContentLengthSchema>

export const S3SSEAlgorithmSchema = z.enum(['AES256', 'KMS'])

export type S3SSEAlgorithm = z.infer<typeof S3SSEAlgorithmSchema>

export const S3ObjectMetadataSchema = z
  .object({
    CacheControl: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ContentDisposition: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ContentEncoding: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ContentLanguage: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    UserMetadata: z
      .intersection(S3UserMetadataSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ContentLength: z
      .intersection(S3ContentLengthSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ContentMD5: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ContentType: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    HttpExpiresDate: z
      .intersection(TimeStampSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    RequesterCharged: z
      .intersection(BooleanSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    SSEAlgorithm: z
      .intersection(S3SSEAlgorithmSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type S3ObjectMetadata = z.infer<typeof S3ObjectMetadataSchema>

export const TagKeyStringSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(1024)

export type TagKeyString = z.infer<typeof TagKeyStringSchema>

export const TagValueStringSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(1024)

export type TagValueString = z.infer<typeof TagValueStringSchema>

export const S3TagSchema = z
  .object({
    Key: z.intersection(TagKeyStringSchema, z.any().meta({ description: 'Key of the tag' })),
    Value: z.intersection(TagValueStringSchema, z.any().meta({ description: 'Value of the tag' })),
  })
  .meta({ description: 'A container for a key-value name pair.' })

export type S3Tag = z.infer<typeof S3TagSchema>

export const S3TagSetSchema = z.array(S3TagSchema)

export type S3TagSet = z.infer<typeof S3TagSetSchema>

export const NonEmptyMaxLength2048StringSchema = z.string().min(1).max(2048)

export type NonEmptyMaxLength2048String = z.infer<typeof NonEmptyMaxLength2048StringSchema>

export const S3StorageClassSchema = z.enum([
  'STANDARD',
  'STANDARD_IA',
  'ONEZONE_IA',
  'GLACIER',
  'INTELLIGENT_TIERING',
  'DEEP_ARCHIVE',
  'GLACIER_IR',
])

export type S3StorageClass = z.infer<typeof S3StorageClassSchema>

export const KmsKeyArnStringSchema = z.string().min(1).max(2000)

export type KmsKeyArnString = z.infer<typeof KmsKeyArnStringSchema>

export const S3ObjectLockLegalHoldStatusSchema = z.enum(['OFF', 'ON'])

export type S3ObjectLockLegalHoldStatus = z.infer<typeof S3ObjectLockLegalHoldStatusSchema>

export const S3ObjectLockModeSchema = z.enum(['COMPLIANCE', 'GOVERNANCE'])

export type S3ObjectLockMode = z.infer<typeof S3ObjectLockModeSchema>

export const S3ChecksumAlgorithmSchema = z.enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])

export type S3ChecksumAlgorithm = z.infer<typeof S3ChecksumAlgorithmSchema>

export const S3CopyObjectOperationSchema = z
  .object({
    TargetResource: z
      .intersection(
        S3BucketArnStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the destination bucket Amazon Resource Name (ARN) for the batch copy operation. For example, to copy objects to a bucket named <code>destinationBucket</code>, set the <code>TargetResource</code> property to <code>arn:aws:s3:::destinationBucket</code>.',
          }),
      )
      .exactOptional(),
    CannedAccessControlList: z
      .intersection(S3CannedAccessControlListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    AccessControlGrants: z
      .intersection(S3GrantListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    MetadataDirective: z
      .intersection(S3MetadataDirectiveSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ModifiedSinceConstraint: z
      .intersection(TimeStampSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    NewObjectMetadata: z
      .intersection(
        S3ObjectMetadataSchema,
        z
          .any()
          .meta({
            description:
              "If you don't provide this parameter, Amazon S3 copies all the metadata from the original objects. If you specify an empty set, the new objects will have no tags. Otherwise, Amazon S3 assigns the supplied tags to the new objects.",
          }),
      )
      .exactOptional(),
    NewObjectTagging: z
      .intersection(S3TagSetSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    RedirectLocation: z
      .intersection(
        NonEmptyMaxLength2048StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an optional metadata property for website redirects, <code>x-amz-website-redirect-location</code>. Allows webpage redirects if the object is accessed through a website endpoint.',
          }),
      )
      .exactOptional(),
    RequesterPays: z
      .intersection(BooleanSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    StorageClass: z
      .intersection(S3StorageClassSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    UnModifiedSinceConstraint: z
      .intersection(TimeStampSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    SSEAwsKmsKeyId: z
      .intersection(KmsKeyArnStringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    TargetKeyPrefix: z
      .intersection(
        NonEmptyMaxLength1024StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the folder prefix that you want the objects to be copied into. For example, to copy objects into a folder named <code>Folder1</code> in the destination bucket, set the <code>TargetKeyPrefix</code> property to <code>Folder1</code>.',
          }),
      )
      .exactOptional(),
    ObjectLockLegalHoldStatus: z
      .intersection(
        S3ObjectLockLegalHoldStatusSchema,
        z
          .any()
          .meta({
            description:
              'The legal hold status to be applied to all objects in the Batch Operations job.',
          }),
      )
      .exactOptional(),
    ObjectLockMode: z
      .intersection(
        S3ObjectLockModeSchema,
        z
          .any()
          .meta({
            description:
              'The retention mode to be applied to all objects in the Batch Operations job.',
          }),
      )
      .exactOptional(),
    ObjectLockRetainUntilDate: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The date when the applied object retention configuration expires on all objects in the Batch Operations job.',
          }),
      )
      .exactOptional(),
    BucketKeyEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether Amazon S3 should use an S3 Bucket Key for object encryption with server-side encryption using Amazon Web Services KMS (SSE-KMS). Setting this header to <code>true</code> causes Amazon S3 to use an S3 Bucket Key for object encryption with SSE-KMS.</p> <p>Specifying this header with an <i>object</i> action doesn’t affect <i>bucket-level</i> settings for S3 Bucket Key.</p>',
          }),
      )
      .exactOptional(),
    ChecksumAlgorithm: z
      .intersection(
        S3ChecksumAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the algorithm that you want Amazon S3 to use to create the checksum. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/CheckingObjectIntegrity.xml"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the configuration parameters for a PUT Copy object operation. S3 Batch Operations passes every object to the underlying <code>CopyObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectCOPY.html">CopyObject</a>.',
  })

export type S3CopyObjectOperation = z.infer<typeof S3CopyObjectOperationSchema>

export const S3ObjectOwnerSchema = z
  .object({
    ID: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    DisplayName: z
      .intersection(NonEmptyMaxLength1024StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type S3ObjectOwner = z.infer<typeof S3ObjectOwnerSchema>

export const S3AccessControlListSchema = z
  .object({
    Owner: z.intersection(S3ObjectOwnerSchema, z.any().meta({ description: '<p/>' })),
    Grants: z
      .intersection(S3GrantListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type S3AccessControlList = z.infer<typeof S3AccessControlListSchema>

export const S3AccessControlPolicySchema = z
  .object({
    AccessControlList: z
      .intersection(S3AccessControlListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    CannedAccessControlList: z
      .intersection(S3CannedAccessControlListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type S3AccessControlPolicy = z.infer<typeof S3AccessControlPolicySchema>

export const S3SetObjectAclOperationSchema = z
  .object({
    AccessControlPolicy: z
      .intersection(S3AccessControlPolicySchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the configuration parameters for a PUT Object ACL operation. S3 Batch Operations passes every object to the underlying <code>PutObjectAcl</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTacl.html">PutObjectAcl</a>.',
  })

export type S3SetObjectAclOperation = z.infer<typeof S3SetObjectAclOperationSchema>

export const S3SetObjectTaggingOperationSchema = z
  .object({
    TagSet: z.intersection(S3TagSetSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({
    description:
      'Contains the configuration parameters for a PUT Object Tagging operation. S3 Batch Operations passes every object to the underlying <code>PutObjectTagging</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTtagging.html">PutObjectTagging</a>.',
  })

export type S3SetObjectTaggingOperation = z.infer<typeof S3SetObjectTaggingOperationSchema>

export const S3DeleteObjectTaggingOperationSchema = z
  .object({})
  .meta({
    description:
      "Contains no configuration parameters because the DELETE Object tagging (<code>DeleteObjectTagging</code>) API operation accepts only the bucket name and key name as parameters, which are defined in the job's manifest.",
  })

export type S3DeleteObjectTaggingOperation = z.infer<typeof S3DeleteObjectTaggingOperationSchema>

export const S3ExpirationInDaysSchema = z.int().min(0)

export type S3ExpirationInDays = z.infer<typeof S3ExpirationInDaysSchema>

export const S3GlacierJobTierSchema = z.enum(['BULK', 'STANDARD'])

export type S3GlacierJobTier = z.infer<typeof S3GlacierJobTierSchema>

export const S3InitiateRestoreObjectOperationSchema = z
  .object({
    ExpirationInDays: z
      .intersection(
        S3ExpirationInDaysSchema,
        z
          .any()
          .meta({
            description:
              '<p>This argument specifies how long the S3 Glacier or S3 Glacier Deep Archive object remains available in Amazon S3. S3 Initiate Restore Object jobs that target S3 Glacier and S3 Glacier Deep Archive objects require <code>ExpirationInDays</code> set to 1 or greater.</p> <p>Conversely, do <i>not</i> set <code>ExpirationInDays</code> when creating S3 Initiate Restore Object jobs that target S3 Intelligent-Tiering Archive Access and Deep Archive Access tier objects. Objects in S3 Intelligent-Tiering archive access tiers are not subject to restore expiry, so specifying <code>ExpirationInDays</code> results in restore request failure.</p> <p>S3 Batch Operations jobs can operate either on S3 Glacier and S3 Glacier Deep Archive storage class objects or on S3 Intelligent-Tiering Archive Access and Deep Archive Access storage tier objects, but not both types in the same job. If you need to restore objects of both types you <i>must</i> create separate Batch Operations jobs. </p>',
          }),
      )
      .exactOptional(),
    GlacierJobTier: z
      .intersection(
        S3GlacierJobTierSchema,
        z
          .any()
          .meta({
            description:
              'S3 Batch Operations supports <code>STANDARD</code> and <code>BULK</code> retrieval tiers, but not the <code>EXPEDITED</code> retrieval tier.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the configuration parameters for a POST Object restore job. S3 Batch Operations passes every object to the underlying <code>RestoreObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPOSTrestore.html#RESTObjectPOSTrestore-restore-request">RestoreObject</a>.',
  })

export type S3InitiateRestoreObjectOperation = z.infer<
  typeof S3InitiateRestoreObjectOperationSchema
>

export const S3ObjectLockLegalHoldSchema = z
  .object({
    Status: z.intersection(
      S3ObjectLockLegalHoldStatusSchema,
      z
        .any()
        .meta({
          description:
            'The Object Lock legal hold status to be applied to all objects in the Batch Operations job.',
        }),
    ),
  })
  .meta({
    description:
      'Whether S3 Object Lock legal hold will be applied to objects in an S3 Batch Operations job.',
  })

export type S3ObjectLockLegalHold = z.infer<typeof S3ObjectLockLegalHoldSchema>

export const S3SetObjectLegalHoldOperationSchema = z
  .object({
    LegalHold: z.intersection(
      S3ObjectLockLegalHoldSchema,
      z
        .any()
        .meta({
          description:
            'Contains the Object Lock legal hold status to be applied to all objects in the Batch Operations job.',
        }),
    ),
  })
  .meta({
    description:
      'Contains the configuration for an S3 Object Lock legal hold operation that an S3 Batch Operations job passes to every object to the underlying <code>PutObjectLegalHold</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-legal-hold.html">Using S3 Object Lock legal hold with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type S3SetObjectLegalHoldOperation = z.infer<typeof S3SetObjectLegalHoldOperationSchema>

export const S3ObjectLockRetentionModeSchema = z.enum(['COMPLIANCE', 'GOVERNANCE'])

export type S3ObjectLockRetentionMode = z.infer<typeof S3ObjectLockRetentionModeSchema>

export const S3RetentionSchema = z
  .object({
    RetainUntilDate: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The date when the applied Object Lock retention will expire on all objects set by the Batch Operations job.',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        S3ObjectLockRetentionModeSchema,
        z
          .any()
          .meta({
            description:
              'The Object Lock retention mode to be applied to all objects in the Batch Operations job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the S3 Object Lock retention mode to be applied to all objects in the S3 Batch Operations job. If you don\'t provide <code>Mode</code> and <code>RetainUntilDate</code> data types in your operation, you will remove the retention from your objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type S3Retention = z.infer<typeof S3RetentionSchema>

export const S3SetObjectRetentionOperationSchema = z
  .object({
    BypassGovernanceRetention: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if the action should be applied to objects in the Batch Operations job even if they have Object Lock <code> GOVERNANCE</code> type in place.',
          }),
      )
      .exactOptional(),
    Retention: z.intersection(
      S3RetentionSchema,
      z
        .any()
        .meta({
          description:
            'Contains the Object Lock retention mode to be applied to all objects in the Batch Operations job. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Contains the configuration parameters for the Object Lock retention action for an S3 Batch Operations job. Batch Operations passes every object to the underlying <code>PutObjectRetention</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type S3SetObjectRetentionOperation = z.infer<typeof S3SetObjectRetentionOperationSchema>

export const S3ReplicateObjectOperationSchema = z
  .object({})
  .meta({
    description:
      "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
  })

export type S3ReplicateObjectOperation = z.infer<typeof S3ReplicateObjectOperationSchema>

export const JobReportFormatSchema = z.literal('Report_CSV_20180820')

export type JobReportFormat = z.infer<typeof JobReportFormatSchema>

export const ReportPrefixStringSchema = z.string().min(1).max(512)

export type ReportPrefixString = z.infer<typeof ReportPrefixStringSchema>

export const JobReportScopeSchema = z.enum(['AllTasks', 'FailedTasksOnly'])

export type JobReportScope = z.infer<typeof JobReportScopeSchema>

export const JobManifestFormatSchema = z.enum([
  'S3BatchOperations_CSV_20180820',
  'S3InventoryReport_CSV_20161130',
])

export type JobManifestFormat = z.infer<typeof JobManifestFormatSchema>

export const JobManifestFieldNameSchema = z.enum(['Ignore', 'Bucket', 'Key', 'VersionId'])

export type JobManifestFieldName = z.infer<typeof JobManifestFieldNameSchema>

export const JobManifestFieldListSchema = z.array(JobManifestFieldNameSchema)

export type JobManifestFieldList = z.infer<typeof JobManifestFieldListSchema>

export const JobManifestSpecSchema = z
  .object({
    Format: z.intersection(
      JobManifestFormatSchema,
      z
        .any()
        .meta({
          description: 'Indicates which of the available formats the specified manifest uses.',
        }),
    ),
    Fields: z
      .intersection(
        JobManifestFieldListSchema,
        z
          .any()
          .meta({
            description:
              'If the specified manifest object is in the <code>S3BatchOperations_CSV_20180820</code> format, this element describes which columns contain the required data.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the format of a manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.',
  })

export type JobManifestSpec = z.infer<typeof JobManifestSpecSchema>

export const S3KeyArnStringSchema = z
  .string()
  .regex(/arn:[^:]+:s3:.*/)
  .min(1)
  .max(2000)

export type S3KeyArnString = z.infer<typeof S3KeyArnStringSchema>

export const S3ObjectVersionIdSchema = z.string().min(1).max(2000)

export type S3ObjectVersionId = z.infer<typeof S3ObjectVersionIdSchema>

export const JobManifestLocationSchema = z
  .object({
    ObjectArn: z.intersection(
      S3KeyArnStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) for a manifest object.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
        }),
    ),
    ObjectVersionId: z
      .intersection(
        S3ObjectVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The optional version ID to identify a specific version of the manifest object.',
          }),
      )
      .exactOptional(),
    ETag: z.intersection(
      NonEmptyMaxLength1024StringSchema,
      z.any().meta({ description: 'The ETag for the specified manifest object.' }),
    ),
  })
  .meta({ description: 'Contains the information required to locate a manifest object.' })

export type JobManifestLocation = z.infer<typeof JobManifestLocationSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^\d{12}$/)
  .max(64)

export type AccountId = z.infer<typeof AccountIdSchema>

export const ManifestPrefixStringSchema = z.string().min(1).max(512)

export type ManifestPrefixString = z.infer<typeof ManifestPrefixStringSchema>

export const SSES3EncryptionSchema = z
  .object({})
  .meta({
    description: 'Configuration for the use of SSE-S3 to encrypt generated manifest objects.',
  })

export type SSES3Encryption = z.infer<typeof SSES3EncryptionSchema>

export const SSEKMSEncryptionSchema = z
  .object({
    KeyId: z.intersection(
      KmsKeyArnStringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the ID of the Amazon Web Services Key Management Service (Amazon Web Services KMS) symmetric encryption customer managed key to use for encrypting generated manifest objects.',
        }),
    ),
  })
  .meta({
    description: 'Configuration for the use of SSE-KMS to encrypt generated manifest objects.',
  })

export type SSEKMSEncryption = z.infer<typeof SSEKMSEncryptionSchema>

export const GeneratedManifestEncryptionSchema = z
  .object({
    SSES3: z
      .intersection(
        SSES3EncryptionSchema,
        z
          .any()
          .meta({
            description: 'Specifies the use of SSE-S3 to encrypt generated manifest objects.',
          }),
      )
      .exactOptional(),
    SSEKMS: z
      .intersection(
        SSEKMSEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'Configuration details on how SSE-KMS is used to encrypt generated manifest objects.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The encryption configuration to use when storing the generated manifest.' })

export type GeneratedManifestEncryption = z.infer<typeof GeneratedManifestEncryptionSchema>

export const GeneratedManifestFormatSchema = z.literal('S3InventoryReport_CSV_20211130')

export type GeneratedManifestFormat = z.infer<typeof GeneratedManifestFormatSchema>

export const S3ManifestOutputLocationSchema = z
  .object({
    ExpectedManifestBucketOwner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Account ID that owns the bucket the generated manifest is written to.',
          }),
      )
      .exactOptional(),
    Bucket: z.intersection(
      S3BucketArnStringSchema,
      z.any().meta({ description: 'The bucket ARN the generated manifest should be written to.' }),
    ),
    ManifestPrefix: z
      .intersection(
        ManifestPrefixStringSchema,
        z
          .any()
          .meta({
            description: 'Prefix identifying one or more objects to which the manifest applies.',
          }),
      )
      .exactOptional(),
    ManifestEncryption: z
      .intersection(
        GeneratedManifestEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies what encryption should be used when the generated manifest objects are written.',
          }),
      )
      .exactOptional(),
    ManifestFormat: z.intersection(
      GeneratedManifestFormatSchema,
      z.any().meta({ description: 'The format of the generated manifest.' }),
    ),
  })
  .meta({ description: 'Location details for where the generated manifest should be written.' })

export type S3ManifestOutputLocation = z.infer<typeof S3ManifestOutputLocationSchema>

export const ObjectCreationTimeSchema = z.iso.datetime({ offset: true })

export type ObjectCreationTime = z.infer<typeof ObjectCreationTimeSchema>

export const ReplicationStatusSchema = z.enum(['COMPLETED', 'FAILED', 'REPLICA', 'NONE'])

export type ReplicationStatus = z.infer<typeof ReplicationStatusSchema>

export const ReplicationStatusFilterListSchema = z.array(ReplicationStatusSchema)

export type ReplicationStatusFilterList = z.infer<typeof ReplicationStatusFilterListSchema>

export const JobManifestGeneratorFilterSchema = z
  .object({
    EligibleForReplication: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Include objects in the generated manifest only if they are eligible for replication according to the Replication configuration on the source bucket.',
          }),
      )
      .exactOptional(),
    CreatedAfter: z
      .intersection(
        ObjectCreationTimeSchema,
        z
          .any()
          .meta({
            description:
              'If provided, the generated manifest should include only source bucket objects that were created after this time.',
          }),
      )
      .exactOptional(),
    CreatedBefore: z
      .intersection(
        ObjectCreationTimeSchema,
        z
          .any()
          .meta({
            description:
              'If provided, the generated manifest should include only source bucket objects that were created before this time.',
          }),
      )
      .exactOptional(),
    ObjectReplicationStatuses: z
      .intersection(
        ReplicationStatusFilterListSchema,
        z
          .any()
          .meta({
            description:
              'If provided, the generated manifest should include only source bucket objects that have one of the specified Replication statuses.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "The filter used to describe a set of objects for the job's manifest." })

export type JobManifestGeneratorFilter = z.infer<typeof JobManifestGeneratorFilterSchema>

export const S3JobManifestGeneratorSchema = z
  .object({
    ExpectedBucketOwner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that owns the bucket the generated manifest is written to. If provided the generated manifest bucket's owner Amazon Web Services account ID must match this value, else the job fails.",
          }),
      )
      .exactOptional(),
    SourceBucket: z.intersection(
      S3BucketArnStringSchema,
      z.any().meta({ description: 'The source bucket used by the ManifestGenerator.' }),
    ),
    ManifestOutputLocation: z
      .intersection(
        S3ManifestOutputLocationSchema,
        z
          .any()
          .meta({
            description: 'Specifies the location the generated manifest will be written to.',
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        JobManifestGeneratorFilterSchema,
        z
          .any()
          .meta({
            description:
              'Specifies rules the S3JobManifestGenerator should use to use to decide whether an object in the source bucket should or should not be included in the generated job manifest.',
          }),
      )
      .exactOptional(),
    EnableManifestOutput: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Determines whether or not to write the job's generated manifest to a bucket.",
        }),
    ),
  })
  .meta({ description: 'The container for the service that will create the S3 manifest.' })

export type S3JobManifestGenerator = z.infer<typeof S3JobManifestGeneratorSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const IdempotencyExceptionSchema = z.any()

export type IdempotencyException = z.infer<typeof IdempotencyExceptionSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const AsyncRequestTokenARNSchema = z
  .string()
  .regex(/arn:.+/)
  .min(1)
  .max(1024)

export type AsyncRequestTokenARN = z.infer<typeof AsyncRequestTokenARNSchema>

export const CreateMultiRegionAccessPointResultSchema = z.object({
  RequestTokenARN: z
    .intersection(
      AsyncRequestTokenARNSchema,
      z
        .any()
        .meta({
          description:
            'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        }),
    )
    .exactOptional(),
})

export type CreateMultiRegionAccessPointResult = z.infer<
  typeof CreateMultiRegionAccessPointResultSchema
>

export const MultiRegionAccessPointNameSchema = z
  .string()
  .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
  .max(50)

export type MultiRegionAccessPointName = z.infer<typeof MultiRegionAccessPointNameSchema>

export const PublicAccessBlockConfigurationSchema = z
  .object({
    BlockPublicAcls: z
      .intersection(
        SettingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether Amazon S3 should block public access control lists (ACLs) for buckets in this account. Setting this element to <code>TRUE</code> causes the following behavior:</p> <ul> <li> <p> <code>PutBucketAcl</code> and <code>PutObjectAcl</code> calls fail if the specified ACL is public.</p> </li> <li> <p>PUT Object calls fail if the request includes a public ACL.</p> </li> <li> <p>PUT Bucket calls fail if the request includes a public ACL.</p> </li> </ul> <p>Enabling this setting doesn't affect existing policies or ACLs.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
          }),
      )
      .exactOptional(),
    IgnorePublicAcls: z
      .intersection(
        SettingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether Amazon S3 should ignore public ACLs for buckets in this account. Setting this element to <code>TRUE</code> causes Amazon S3 to ignore all public ACLs on buckets in this account and any objects that they contain. </p> <p>Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
          }),
      )
      .exactOptional(),
    BlockPublicPolicy: z
      .intersection(
        SettingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether Amazon S3 should block public bucket policies for buckets in this account. Setting this element to <code>TRUE</code> causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. </p> <p>Enabling this setting doesn't affect existing bucket policies.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
          }),
      )
      .exactOptional(),
    RestrictPublicBuckets: z
      .intersection(
        SettingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether Amazon S3 should restrict public bucket policies for buckets in this account. Setting this element to <code>TRUE</code> restricts access to buckets with public policies to only Amazon Web Service principals and authorized users within this account.</p> <p>Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 account. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.</p> <p>This data type is not supported for Amazon S3 on Outposts.</p>',
  })

export type PublicAccessBlockConfiguration = z.infer<typeof PublicAccessBlockConfigurationSchema>

export const BucketNameSchema = z.string().min(3).max(255)

export type BucketName = z.infer<typeof BucketNameSchema>

export const RegionSchema = z
  .object({
    Bucket: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: 'The name of the associated bucket for the Region.' }),
    ),
    BucketAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that owns the Amazon S3 bucket that's associated with this Multi-Region Access Point.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A Region that supports a Multi-Region Access Point as well as the associated bucket for the Region.',
  })

export type Region = z.infer<typeof RegionSchema>

export const RegionCreationListSchema = z.array(z.intersection(RegionSchema, z.any()))

export type RegionCreationList = z.infer<typeof RegionCreationListSchema>

export const DeleteJobTaggingResultSchema = z.object({})

export type DeleteJobTaggingResult = z.infer<typeof DeleteJobTaggingResultSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const DeleteMultiRegionAccessPointResultSchema = z.object({
  RequestTokenARN: z
    .intersection(
      AsyncRequestTokenARNSchema,
      z
        .any()
        .meta({
          description:
            'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        }),
    )
    .exactOptional(),
})

export type DeleteMultiRegionAccessPointResult = z.infer<
  typeof DeleteMultiRegionAccessPointResultSchema
>

export const DeleteStorageLensConfigurationTaggingResultSchema = z.object({})

export type DeleteStorageLensConfigurationTaggingResult = z.infer<
  typeof DeleteStorageLensConfigurationTaggingResultSchema
>

export const ConfirmationRequiredSchema = z.boolean()

export type ConfirmationRequired = z.infer<typeof ConfirmationRequiredSchema>

export const NonEmptyMaxLength256StringSchema = z.string().min(1).max(256)

export type NonEmptyMaxLength256String = z.infer<typeof NonEmptyMaxLength256StringSchema>

export const JobArnSchema = z
  .string()
  .regex(/arn:[^:]+:s3:[a-zA-Z0-9\-]+:\d{12}:job\/.*/)
  .min(1)
  .max(1024)

export type JobArn = z.infer<typeof JobArnSchema>

export const JobStatusSchema = z.enum([
  'Active',
  'Cancelled',
  'Cancelling',
  'Complete',
  'Completing',
  'Failed',
  'Failing',
  'New',
  'Paused',
  'Pausing',
  'Preparing',
  'Ready',
  'Suspended',
])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobManifestSchema = z
  .object({
    Spec: z.intersection(
      JobManifestSpecSchema,
      z
        .any()
        .meta({
          description:
            "Describes the format of the specified job's manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.",
        }),
    ),
    Location: z.intersection(
      JobManifestLocationSchema,
      z
        .any()
        .meta({
          description: "Contains the information required to locate the specified job's manifest.",
        }),
    ),
  })
  .meta({ description: "Contains the configuration information for a job's manifest." })

export type JobManifest = z.infer<typeof JobManifestSchema>

export const JobOperationSchema = z
  .object({
    LambdaInvoke: z
      .intersection(
        LambdaInvokeOperationSchema,
        z
          .any()
          .meta({
            description:
              'Directs the specified job to invoke an Lambda function on every object in the manifest.',
          }),
      )
      .exactOptional(),
    S3PutObjectCopy: z
      .intersection(
        S3CopyObjectOperationSchema,
        z
          .any()
          .meta({
            description:
              'Directs the specified job to run a PUT Copy object call on every object in the manifest.',
          }),
      )
      .exactOptional(),
    S3PutObjectAcl: z
      .intersection(
        S3SetObjectAclOperationSchema,
        z
          .any()
          .meta({
            description:
              'Directs the specified job to run a <code>PutObjectAcl</code> call on every object in the manifest.',
          }),
      )
      .exactOptional(),
    S3PutObjectTagging: z
      .intersection(
        S3SetObjectTaggingOperationSchema,
        z
          .any()
          .meta({
            description:
              'Directs the specified job to run a PUT Object tagging call on every object in the manifest.',
          }),
      )
      .exactOptional(),
    S3DeleteObjectTagging: z
      .intersection(
        S3DeleteObjectTaggingOperationSchema,
        z
          .any()
          .meta({
            description:
              'Directs the specified job to execute a DELETE Object tagging call on every object in the manifest.',
          }),
      )
      .exactOptional(),
    S3InitiateRestoreObject: z
      .intersection(
        S3InitiateRestoreObjectOperationSchema,
        z
          .any()
          .meta({
            description:
              'Directs the specified job to initiate restore requests for every archived object in the manifest.',
          }),
      )
      .exactOptional(),
    S3PutObjectLegalHold: S3SetObjectLegalHoldOperationSchema.exactOptional(),
    S3PutObjectRetention: S3SetObjectRetentionOperationSchema.exactOptional(),
    S3ReplicateObject: z
      .intersection(
        S3ReplicateObjectOperationSchema,
        z
          .any()
          .meta({
            description:
              "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The operation that you want this job to perform on every object listed in the manifest. For more information about the available operations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-operations.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type JobOperation = z.infer<typeof JobOperationSchema>

export const JobPrioritySchema = z.int().min(0).max(2147483647)

export type JobPriority = z.infer<typeof JobPrioritySchema>

export const JobTotalNumberOfTasksSchema = z.int().min(0)

export type JobTotalNumberOfTasks = z.infer<typeof JobTotalNumberOfTasksSchema>

export const JobNumberOfTasksSucceededSchema = z.int().min(0)

export type JobNumberOfTasksSucceeded = z.infer<typeof JobNumberOfTasksSucceededSchema>

export const JobNumberOfTasksFailedSchema = z.int().min(0)

export type JobNumberOfTasksFailed = z.infer<typeof JobNumberOfTasksFailedSchema>

export const JobTimeInStateSecondsSchema = z.int().min(0)

export type JobTimeInStateSeconds = z.infer<typeof JobTimeInStateSecondsSchema>

export const JobTimersSchema = z
  .object({
    ElapsedTimeInActiveSeconds: z
      .intersection(
        JobTimeInStateSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the elapsed time in seconds the job has been in the Active job state.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides timing details for the job.' })

export type JobTimers = z.infer<typeof JobTimersSchema>

export const JobProgressSummarySchema = z
  .object({
    TotalNumberOfTasks: z
      .intersection(JobTotalNumberOfTasksSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    NumberOfTasksSucceeded: z
      .intersection(JobNumberOfTasksSucceededSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    NumberOfTasksFailed: z
      .intersection(JobNumberOfTasksFailedSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    Timers: z
      .intersection(
        JobTimersSchema,
        z.any().meta({ description: "The JobTimers attribute of a job's progress summary." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the total number of tasks that the specified job has started, the number of tasks that succeeded, and the number of tasks that failed.',
  })

export type JobProgressSummary = z.infer<typeof JobProgressSummarySchema>

export const JobStatusUpdateReasonSchema = z.string().min(1).max(256)

export type JobStatusUpdateReason = z.infer<typeof JobStatusUpdateReasonSchema>

export const JobFailureCodeSchema = z.string().min(1).max(64)

export type JobFailureCode = z.infer<typeof JobFailureCodeSchema>

export const JobFailureReasonSchema = z.string().min(1).max(256)

export type JobFailureReason = z.infer<typeof JobFailureReasonSchema>

export const JobFailureSchema = z
  .object({
    FailureCode: z
      .intersection(
        JobFailureCodeSchema,
        z.any().meta({ description: 'The failure code, if any, for the specified job.' }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        JobFailureReasonSchema,
        z.any().meta({ description: 'The failure reason, if any, for the specified job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'If this job failed, this element indicates why the job failed.' })

export type JobFailure = z.infer<typeof JobFailureSchema>

export const JobFailureListSchema = z.array(JobFailureSchema)

export type JobFailureList = z.infer<typeof JobFailureListSchema>

export const JobReportSchema = z
  .object({
    Bucket: z
      .intersection(
        S3BucketArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the bucket where specified job-completion report will be stored.',
          }),
      )
      .exactOptional(),
    Format: z
      .intersection(
        JobReportFormatSchema,
        z.any().meta({ description: 'The format of the specified job-completion report.' }),
      )
      .exactOptional(),
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Indicates whether the specified job will generate a job-completion report.',
        }),
    ),
    Prefix: z
      .intersection(
        ReportPrefixStringSchema,
        z
          .any()
          .meta({
            description:
              'An optional prefix to describe where in the specified bucket the job-completion report will be stored. Amazon S3 stores the job-completion report at <code>&lt;prefix&gt;/job-&lt;job-id&gt;/report.json</code>.',
          }),
      )
      .exactOptional(),
    ReportScope: z
      .intersection(
        JobReportScopeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the job-completion report will include details of all tasks or only failed tasks.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration parameters for a job-completion report.' })

export type JobReport = z.infer<typeof JobReportSchema>

export const JobCreationTimeSchema = z.iso.datetime({ offset: true })

export type JobCreationTime = z.infer<typeof JobCreationTimeSchema>

export const JobTerminationDateSchema = z.iso.datetime({ offset: true })

export type JobTerminationDate = z.infer<typeof JobTerminationDateSchema>

export const IAMRoleArnSchema = z
  .string()
  .regex(/arn:[^:]+:iam::\d{12}:role\/.*/)
  .min(1)
  .max(2048)

export type IAMRoleArn = z.infer<typeof IAMRoleArnSchema>

export const SuspendedDateSchema = z.iso.datetime({ offset: true })

export type SuspendedDate = z.infer<typeof SuspendedDateSchema>

export const SuspendedCauseSchema = z.string().min(1).max(1024)

export type SuspendedCause = z.infer<typeof SuspendedCauseSchema>

export const JobManifestGeneratorSchema = z
  .object({
    S3JobManifestGenerator: z
      .intersection(
        S3JobManifestGeneratorSchema,
        z.any().meta({ description: "The S3 job ManifestGenerator's configuration details." }),
      )
      .exactOptional(),
  })
  .meta({ description: "Configures the type of the job's ManifestGenerator." })

export type JobManifestGenerator = z.infer<typeof JobManifestGeneratorSchema>

export const S3GeneratedManifestDescriptorSchema = z
  .object({
    Format: z
      .intersection(
        GeneratedManifestFormatSchema,
        z.any().meta({ description: 'The format of the generated manifest.' }),
      )
      .exactOptional(),
    Location: JobManifestLocationSchema.exactOptional(),
  })
  .meta({
    description:
      "Describes the specified job's generated manifest. Batch Operations jobs created with a ManifestGenerator populate details of this descriptor after execution of the ManifestGenerator.",
  })

export type S3GeneratedManifestDescriptor = z.infer<typeof S3GeneratedManifestDescriptorSchema>

export const JobDescriptorSchema = z
  .object({
    JobId: z
      .intersection(JobIdSchema, z.any().meta({ description: 'The ID for the specified job.' }))
      .exactOptional(),
    ConfirmationRequired: z
      .intersection(
        ConfirmationRequiredSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether confirmation is required before Amazon S3 begins running the specified job. Confirmation is required only for jobs created through the Amazon S3 console.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        NonEmptyMaxLength256StringSchema,
        z
          .any()
          .meta({
            description:
              "The description for this job, if one was provided in this job's <code>Create Job</code> request.",
          }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        JobArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for this job.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        JobStatusSchema,
        z.any().meta({ description: 'The current status of the specified job.' }),
      )
      .exactOptional(),
    Manifest: z
      .intersection(
        JobManifestSchema,
        z
          .any()
          .meta({
            description: "The configuration information for the specified job's manifest object.",
          }),
      )
      .exactOptional(),
    Operation: z
      .intersection(
        JobOperationSchema,
        z
          .any()
          .meta({
            description:
              'The operation that the specified job is configured to run on the objects listed in the manifest.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        JobPrioritySchema,
        z.any().meta({ description: 'The priority of the specified job.' }),
      )
      .exactOptional(),
    ProgressSummary: z
      .intersection(
        JobProgressSummarySchema,
        z
          .any()
          .meta({
            description:
              'Describes the total number of tasks that the specified job has run, the number of tasks that succeeded, and the number of tasks that failed.',
          }),
      )
      .exactOptional(),
    StatusUpdateReason: z
      .intersection(
        JobStatusUpdateReasonSchema,
        z.any().meta({ description: 'The reason for updating the job.' }),
      )
      .exactOptional(),
    FailureReasons: z
      .intersection(
        JobFailureListSchema,
        z
          .any()
          .meta({
            description:
              'If the specified job failed, this field contains information describing the failure.',
          }),
      )
      .exactOptional(),
    Report: z
      .intersection(
        JobReportSchema,
        z
          .any()
          .meta({
            description:
              'Contains the configuration information for the job-completion report if you requested one in the <code>Create Job</code> request.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        JobCreationTimeSchema,
        z.any().meta({ description: 'A timestamp indicating when this job was created.' }),
      )
      .exactOptional(),
    TerminationDate: z
      .intersection(
        JobTerminationDateSchema,
        z
          .any()
          .meta({
            description:
              "A timestamp indicating when this job terminated. A job's termination date is the date and time when it succeeded, failed, or was canceled.",
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the Identity and Access Management (IAM) role assigned to run the tasks for this job.',
          }),
      )
      .exactOptional(),
    SuspendedDate: z
      .intersection(
        SuspendedDateSchema,
        z
          .any()
          .meta({
            description: 'The timestamp when this job was suspended, if it has been suspended.',
          }),
      )
      .exactOptional(),
    SuspendedCause: z
      .intersection(
        SuspendedCauseSchema,
        z
          .any()
          .meta({
            description:
              'The reason why the specified job was suspended. A job is only suspended if you create it through the Amazon S3 console. When you create the job, it enters the <code>Suspended</code> state to await confirmation before running. After you confirm the job, it automatically exits the <code>Suspended</code> state.',
          }),
      )
      .exactOptional(),
    ManifestGenerator: z
      .intersection(
        JobManifestGeneratorSchema,
        z
          .any()
          .meta({
            description:
              'The manifest generator that was used to generate a job manifest for this job.',
          }),
      )
      .exactOptional(),
    GeneratedManifestDescriptor: z
      .intersection(
        S3GeneratedManifestDescriptorSchema,
        z
          .any()
          .meta({
            description:
              "The attribute of the JobDescriptor containing details about the job's generated manifest.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container element for the job configuration and status information returned by a <code>Describe Job</code> request.',
  })

export type JobDescriptor = z.infer<typeof JobDescriptorSchema>

export const DescribeJobResultSchema = z.object({
  Job: z
    .intersection(
      JobDescriptorSchema,
      z
        .any()
        .meta({
          description:
            'Contains the configuration parameters and status for the job specified in the <code>Describe Job</code> request.',
        }),
    )
    .exactOptional(),
})

export type DescribeJobResult = z.infer<typeof DescribeJobResultSchema>

export const AsyncCreationTimestampSchema = z.iso.datetime({ offset: true })

export type AsyncCreationTimestamp = z.infer<typeof AsyncCreationTimestampSchema>

export const AsyncOperationNameSchema = z.enum([
  'CreateMultiRegionAccessPoint',
  'DeleteMultiRegionAccessPoint',
  'PutMultiRegionAccessPointPolicy',
])

export type AsyncOperationName = z.infer<typeof AsyncOperationNameSchema>

export const CreateMultiRegionAccessPointInputSchema = z
  .object({
    Name: z.intersection(
      MultiRegionAccessPointNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the Multi-Region Access Point associated with this request.',
        }),
    ),
    PublicAccessBlock: PublicAccessBlockConfigurationSchema.exactOptional(),
    Regions: z.intersection(
      RegionCreationListSchema,
      z
        .any()
        .meta({
          description:
            'The buckets in different Regions that are associated with the Multi-Region Access Point.',
        }),
    ),
  })
  .meta({
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request. ',
  })

export type CreateMultiRegionAccessPointInput = z.infer<
  typeof CreateMultiRegionAccessPointInputSchema
>

export const DeleteMultiRegionAccessPointInputSchema = z
  .object({
    Name: z.intersection(
      MultiRegionAccessPointNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the Multi-Region Access Point associated with this request.',
        }),
    ),
  })
  .meta({
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
  })

export type DeleteMultiRegionAccessPointInput = z.infer<
  typeof DeleteMultiRegionAccessPointInputSchema
>

export const PolicySchema = z.string()

export type Policy = z.infer<typeof PolicySchema>

export const PutMultiRegionAccessPointPolicyInputSchema = z
  .object({
    Name: z.intersection(
      MultiRegionAccessPointNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the Multi-Region Access Point associated with the request.',
        }),
    ),
    Policy: z.intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description: 'The policy details for the <code>PutMultiRegionAccessPoint</code> request.',
        }),
    ),
  })
  .meta({
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
  })

export type PutMultiRegionAccessPointPolicyInput = z.infer<
  typeof PutMultiRegionAccessPointPolicyInputSchema
>

export const AsyncRequestParametersSchema = z
  .object({
    CreateMultiRegionAccessPointRequest: z
      .intersection(
        CreateMultiRegionAccessPointInputSchema,
        z
          .any()
          .meta({
            description:
              'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request.',
          }),
      )
      .exactOptional(),
    DeleteMultiRegionAccessPointRequest: z
      .intersection(
        DeleteMultiRegionAccessPointInputSchema,
        z
          .any()
          .meta({
            description:
              'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
          }),
      )
      .exactOptional(),
    PutMultiRegionAccessPointPolicyRequest: z
      .intersection(
        PutMultiRegionAccessPointPolicyInputSchema,
        z
          .any()
          .meta({
            description:
              'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A container for the request parameters associated with an asynchronous request.',
  })

export type AsyncRequestParameters = z.infer<typeof AsyncRequestParametersSchema>

export const AsyncRequestStatusSchema = z.string()

export type AsyncRequestStatus = z.infer<typeof AsyncRequestStatusSchema>

export const RegionNameSchema = z.string().min(1).max(64)

export type RegionName = z.infer<typeof RegionNameSchema>

export const MultiRegionAccessPointRegionalResponseSchema = z
  .object({
    Name: z
      .intersection(
        RegionNameSchema,
        z.any().meta({ description: 'The name of the Region in the Multi-Region Access Point.' }),
      )
      .exactOptional(),
    RequestStatus: z
      .intersection(
        AsyncRequestStatusSchema,
        z
          .any()
          .meta({
            description: 'The current status of the Multi-Region Access Point in this Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Status information for a single Multi-Region Access Point Region.' })

export type MultiRegionAccessPointRegionalResponse = z.infer<
  typeof MultiRegionAccessPointRegionalResponseSchema
>

export const MultiRegionAccessPointRegionalResponseListSchema = z.array(
  z.intersection(MultiRegionAccessPointRegionalResponseSchema, z.any()),
)

export type MultiRegionAccessPointRegionalResponseList = z.infer<
  typeof MultiRegionAccessPointRegionalResponseListSchema
>

export const MultiRegionAccessPointsAsyncResponseSchema = z
  .object({
    Regions: z
      .intersection(
        MultiRegionAccessPointRegionalResponseListSchema,
        z
          .any()
          .meta({
            description:
              'A collection of status information for the different Regions that a Multi-Region Access Point supports.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Multi-Region Access Point details that are returned when querying about an asynchronous request.',
  })

export type MultiRegionAccessPointsAsyncResponse = z.infer<
  typeof MultiRegionAccessPointsAsyncResponseSchema
>

export const AsyncErrorDetailsSchema = z
  .object({
    Code: z
      .intersection(
        MaxLength1024StringSchema,
        z.any().meta({ description: 'A string that uniquely identifies the error condition.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MaxLength1024StringSchema,
        z.any().meta({ description: 'A generic description of the error condition in English.' }),
      )
      .exactOptional(),
    Resource: z
      .intersection(
        MaxLength1024StringSchema,
        z.any().meta({ description: 'The identifier of the resource associated with the error.' }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        MaxLength1024StringSchema,
        z.any().meta({ description: 'The ID of the request associated with the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Error details for the failed asynchronous operation.' })

export type AsyncErrorDetails = z.infer<typeof AsyncErrorDetailsSchema>

export const AsyncResponseDetailsSchema = z
  .object({
    MultiRegionAccessPointDetails: z
      .intersection(
        MultiRegionAccessPointsAsyncResponseSchema,
        z.any().meta({ description: 'The details for the Multi-Region Access Point.' }),
      )
      .exactOptional(),
    ErrorDetails: z
      .intersection(
        AsyncErrorDetailsSchema,
        z.any().meta({ description: 'Error details for an asynchronous request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container for the response details that are returned when querying about an asynchronous request.',
  })

export type AsyncResponseDetails = z.infer<typeof AsyncResponseDetailsSchema>

export const AsyncOperationSchema = z
  .object({
    CreationTime: z
      .intersection(
        AsyncCreationTimestampSchema,
        z.any().meta({ description: 'The time that the request was sent to the service.' }),
      )
      .exactOptional(),
    Operation: z
      .intersection(
        AsyncOperationNameSchema,
        z.any().meta({ description: 'The specific operation for the asynchronous request.' }),
      )
      .exactOptional(),
    RequestTokenARN: z
      .intersection(
        AsyncRequestTokenARNSchema,
        z.any().meta({ description: 'The request token associated with the request.' }),
      )
      .exactOptional(),
    RequestParameters: z
      .intersection(
        AsyncRequestParametersSchema,
        z.any().meta({ description: 'The parameters associated with the request.' }),
      )
      .exactOptional(),
    RequestStatus: z
      .intersection(
        AsyncRequestStatusSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
    ResponseDetails: z
      .intersection(
        AsyncResponseDetailsSchema,
        z.any().meta({ description: 'The details of the response.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for the information about an asynchronous operation.' })

export type AsyncOperation = z.infer<typeof AsyncOperationSchema>

export const DescribeMultiRegionAccessPointOperationResultSchema = z.object({
  AsyncOperation: z
    .intersection(
      AsyncOperationSchema,
      z
        .any()
        .meta({
          description: 'A container element containing the details of the asynchronous operation.',
        }),
    )
    .exactOptional(),
})

export type DescribeMultiRegionAccessPointOperationResult = z.infer<
  typeof DescribeMultiRegionAccessPointOperationResultSchema
>

export const AccessPointNameSchema = z.string().min(3).max(255)

export type AccessPointName = z.infer<typeof AccessPointNameSchema>

export const NetworkOriginSchema = z.enum(['Internet', 'VPC'])

export type NetworkOrigin = z.infer<typeof NetworkOriginSchema>

export const VpcConfigurationSchema = z
  .object({
    VpcId: z.intersection(
      VpcIdSchema,
      z
        .any()
        .meta({
          description:
            'If this field is specified, this access point will only allow connections from the specified VPC ID.',
        }),
    ),
  })
  .meta({ description: 'The virtual private cloud (VPC) configuration for an access point.' })

export type VpcConfiguration = z.infer<typeof VpcConfigurationSchema>

export const CreationDateSchema = z.iso.datetime({ offset: true })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const EndpointsSchema = z.record(z.string(), NonEmptyMaxLength1024StringSchema)

export type Endpoints = z.infer<typeof EndpointsSchema>

export const GetAccessPointResultSchema = z.object({
  Name: z
    .intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the specified access point.' }),
    )
    .exactOptional(),
  Bucket: z
    .intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the bucket associated with the specified access point.',
        }),
    )
    .exactOptional(),
  NetworkOrigin: z
    .intersection(
      NetworkOriginSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether this access point allows access from the public internet. If <code>VpcConfiguration</code> is specified for this access point, then <code>NetworkOrigin</code> is <code>VPC</code>, and the access point doesn't allow access from the public internet. Otherwise, <code>NetworkOrigin</code> is <code>Internet</code>, and the access point allows access from the public internet, subject to the access point and bucket access policies.</p> <p>This will always be true for an Amazon S3 on Outposts access point</p>",
        }),
    )
    .exactOptional(),
  VpcConfiguration: z
    .intersection(
      VpcConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains the virtual private cloud (VPC) configuration for the specified access point.</p> <note> <p>This element is empty if this access point is an Amazon S3 on Outposts access point that is used by other Amazon Web Services.</p> </note>',
        }),
    )
    .exactOptional(),
  PublicAccessBlockConfiguration: PublicAccessBlockConfigurationSchema.exactOptional(),
  CreationDate: z
    .intersection(
      CreationDateSchema,
      z
        .any()
        .meta({ description: 'The date and time when the specified access point was created.' }),
    )
    .exactOptional(),
  Alias: z
    .intersection(
      AliasSchema,
      z.any().meta({ description: 'The name or alias of the access point.' }),
    )
    .exactOptional(),
  AccessPointArn: z
    .intersection(
      S3AccessPointArnSchema,
      z.any().meta({ description: 'The ARN of the access point.' }),
    )
    .exactOptional(),
  Endpoints: z
    .intersection(
      EndpointsSchema,
      z.any().meta({ description: 'The VPC endpoint for the access point.' }),
    )
    .exactOptional(),
  BucketAccountId: z
    .intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
        }),
    )
    .exactOptional(),
})

export type GetAccessPointResult = z.infer<typeof GetAccessPointResultSchema>

export const ObjectLambdaConfigurationSchema = z
  .object({
    SupportingAccessPoint: z.intersection(
      ObjectLambdaSupportingAccessPointArnSchema,
      z
        .any()
        .meta({
          description: 'Standard access point associated with the Object Lambda Access Point.',
        }),
    ),
    CloudWatchMetricsEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A container for whether the CloudWatch metrics configuration is enabled.',
          }),
      )
      .exactOptional(),
    AllowedFeatures: z
      .intersection(
        ObjectLambdaAllowedFeaturesListSchema,
        z
          .any()
          .meta({
            description:
              'A container for allowed features. Valid inputs are <code>GetObject-Range</code>, <code>GetObject-PartNumber</code>, <code>HeadObject-Range</code>, and <code>HeadObject-PartNumber</code>.',
          }),
      )
      .exactOptional(),
    TransformationConfigurations: z.intersection(
      ObjectLambdaTransformationConfigurationsListSchema,
      z
        .any()
        .meta({
          description:
            'A container for transformation configurations for an Object Lambda Access Point.',
        }),
    ),
  })
  .meta({ description: 'A configuration used when creating an Object Lambda Access Point.' })

export type ObjectLambdaConfiguration = z.infer<typeof ObjectLambdaConfigurationSchema>

export const GetAccessPointConfigurationForObjectLambdaResultSchema = z.object({
  Configuration: z
    .intersection(
      ObjectLambdaConfigurationSchema,
      z.any().meta({ description: 'Object Lambda Access Point configuration document.' }),
    )
    .exactOptional(),
})

export type GetAccessPointConfigurationForObjectLambdaResult = z.infer<
  typeof GetAccessPointConfigurationForObjectLambdaResultSchema
>

export const ObjectLambdaAccessPointNameSchema = z
  .string()
  .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
  .min(3)
  .max(45)

export type ObjectLambdaAccessPointName = z.infer<typeof ObjectLambdaAccessPointNameSchema>

export const GetAccessPointForObjectLambdaResultSchema = z.object({
  Name: z
    .intersection(
      ObjectLambdaAccessPointNameSchema,
      z.any().meta({ description: 'The name of the Object Lambda Access Point.' }),
    )
    .exactOptional(),
  PublicAccessBlockConfiguration: z
    .intersection(
      PublicAccessBlockConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration to block all public access. This setting is turned on and can not be edited. ',
        }),
    )
    .exactOptional(),
  CreationDate: z
    .intersection(
      CreationDateSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when the specified Object Lambda Access Point was created.',
        }),
    )
    .exactOptional(),
  Alias: z
    .intersection(
      ObjectLambdaAccessPointAliasSchema,
      z.any().meta({ description: 'The alias of the Object Lambda Access Point.' }),
    )
    .exactOptional(),
})

export type GetAccessPointForObjectLambdaResult = z.infer<
  typeof GetAccessPointForObjectLambdaResultSchema
>

export const GetAccessPointPolicyResultSchema = z.object({
  Policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description: 'The access point policy associated with the specified access point.',
        }),
    )
    .exactOptional(),
})

export type GetAccessPointPolicyResult = z.infer<typeof GetAccessPointPolicyResultSchema>

export const ObjectLambdaPolicySchema = z.string()

export type ObjectLambdaPolicy = z.infer<typeof ObjectLambdaPolicySchema>

export const GetAccessPointPolicyForObjectLambdaResultSchema = z.object({
  Policy: z
    .intersection(
      ObjectLambdaPolicySchema,
      z.any().meta({ description: 'Object Lambda Access Point resource policy document.' }),
    )
    .exactOptional(),
})

export type GetAccessPointPolicyForObjectLambdaResult = z.infer<
  typeof GetAccessPointPolicyForObjectLambdaResultSchema
>

export const IsPublicSchema = z.boolean()

export type IsPublic = z.infer<typeof IsPublicSchema>

export const PolicyStatusSchema = z
  .object({
    IsPublic: z.intersection(IsPublicSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({
    description:
      'Indicates whether this access point policy is public. For more information about how Amazon S3 evaluates policies to determine whether they are public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  })

export type PolicyStatus = z.infer<typeof PolicyStatusSchema>

export const GetAccessPointPolicyStatusResultSchema = z.object({
  PolicyStatus: z
    .intersection(
      PolicyStatusSchema,
      z
        .any()
        .meta({
          description: 'Indicates the current policy status of the specified access point.',
        }),
    )
    .exactOptional(),
})

export type GetAccessPointPolicyStatusResult = z.infer<
  typeof GetAccessPointPolicyStatusResultSchema
>

export const GetAccessPointPolicyStatusForObjectLambdaResultSchema = z.object({
  PolicyStatus: PolicyStatusSchema.exactOptional(),
})

export type GetAccessPointPolicyStatusForObjectLambdaResult = z.infer<
  typeof GetAccessPointPolicyStatusForObjectLambdaResultSchema
>

export const PublicAccessBlockEnabledSchema = z.boolean()

export type PublicAccessBlockEnabled = z.infer<typeof PublicAccessBlockEnabledSchema>

export const GetBucketResultSchema = z.object({
  Bucket: z
    .intersection(BucketNameSchema, z.any().meta({ description: 'The Outposts bucket requested.' }))
    .exactOptional(),
  PublicAccessBlockEnabled: z
    .intersection(PublicAccessBlockEnabledSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  CreationDate: z
    .intersection(
      CreationDateSchema,
      z.any().meta({ description: 'The creation date of the Outposts bucket.' }),
    )
    .exactOptional(),
})

export type GetBucketResult = z.infer<typeof GetBucketResultSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const DaysSchema = z.int()

export type Days = z.infer<typeof DaysSchema>

export const ExpiredObjectDeleteMarkerSchema = z.boolean()

export type ExpiredObjectDeleteMarker = z.infer<typeof ExpiredObjectDeleteMarkerSchema>

export const LifecycleExpirationSchema = z
  .object({
    Date: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Indicates at what date the object is to be deleted. Should be in GMT ISO 8601 format.',
          }),
      )
      .exactOptional(),
    Days: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the lifetime, in days, of the objects that are subject to the rule. The value must be a non-zero positive integer.',
          }),
      )
      .exactOptional(),
    ExpiredObjectDeleteMarker: z
      .intersection(
        ExpiredObjectDeleteMarkerSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether Amazon S3 will remove a delete marker with no noncurrent versions. If set to true, the delete marker will be expired. If set to false, the policy takes no action. This cannot be specified with Days or Date in a Lifecycle Expiration Policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container of the Outposts bucket lifecycle expiration.' })

export type LifecycleExpiration = z.infer<typeof LifecycleExpirationSchema>

export const IDSchema = z.string()

export type ID = z.infer<typeof IDSchema>

export const PrefixSchema = z.string()

export type Prefix = z.infer<typeof PrefixSchema>

export const ObjectSizeGreaterThanBytesSchema = z.int()

export type ObjectSizeGreaterThanBytes = z.infer<typeof ObjectSizeGreaterThanBytesSchema>

export const ObjectSizeLessThanBytesSchema = z.int()

export type ObjectSizeLessThanBytes = z.infer<typeof ObjectSizeLessThanBytesSchema>

export const LifecycleRuleAndOperatorSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description: 'Prefix identifying one or more objects to which the rule applies.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        S3TagSetSchema,
        z
          .any()
          .meta({
            description:
              "All of these tags must exist in the object's tag set in order for the rule to apply.",
          }),
      )
      .exactOptional(),
    ObjectSizeGreaterThan: z
      .intersection(
        ObjectSizeGreaterThanBytesSchema,
        z.any().meta({ description: 'Minimum object size to which the rule applies.' }),
      )
      .exactOptional(),
    ObjectSizeLessThan: z
      .intersection(
        ObjectSizeLessThanBytesSchema,
        z.any().meta({ description: 'Maximum object size to which the rule applies.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the Outposts bucket lifecycle rule and operator.' })

export type LifecycleRuleAndOperator = z.infer<typeof LifecycleRuleAndOperatorSchema>

export const LifecycleRuleFilterSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>Prefix identifying one or more objects to which the rule applies.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
          }),
      )
      .exactOptional(),
    Tag: S3TagSchema.exactOptional(),
    And: z
      .intersection(
        LifecycleRuleAndOperatorSchema,
        z
          .any()
          .meta({
            description: 'The container for the <code>AND</code> condition for the lifecycle rule.',
          }),
      )
      .exactOptional(),
    ObjectSizeGreaterThan: z
      .intersection(
        ObjectSizeGreaterThanBytesSchema,
        z.any().meta({ description: 'Minimum object size to which the rule applies.' }),
      )
      .exactOptional(),
    ObjectSizeLessThan: z
      .intersection(
        ObjectSizeLessThanBytesSchema,
        z.any().meta({ description: 'Maximum object size to which the rule applies.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the filter of the lifecycle rule.' })

export type LifecycleRuleFilter = z.infer<typeof LifecycleRuleFilterSchema>

export const ExpirationStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ExpirationStatus = z.infer<typeof ExpirationStatusSchema>

export const TransitionStorageClassSchema = z.enum([
  'GLACIER',
  'STANDARD_IA',
  'ONEZONE_IA',
  'INTELLIGENT_TIERING',
  'DEEP_ARCHIVE',
])

export type TransitionStorageClass = z.infer<typeof TransitionStorageClassSchema>

export const TransitionSchema = z
  .object({
    Date: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC.',
          }),
      )
      .exactOptional(),
    Days: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.',
          }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        TransitionStorageClassSchema,
        z
          .any()
          .meta({ description: 'The storage class to which you want the object to transition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 Lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html"> Transitioning objects using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type Transition = z.infer<typeof TransitionSchema>

export const TransitionListSchema = z.array(z.intersection(TransitionSchema, z.any()))

export type TransitionList = z.infer<typeof TransitionListSchema>

export const NoncurrentVersionTransitionSchema = z
  .object({
    NoncurrentDays: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations"> How Amazon S3 Calculates How Long an Object Has Been Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        TransitionStorageClassSchema,
        z.any().meta({ description: 'The class of storage used to store the object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the noncurrent version transition.' })

export type NoncurrentVersionTransition = z.infer<typeof NoncurrentVersionTransitionSchema>

export const NoncurrentVersionTransitionListSchema = z.array(
  z.intersection(NoncurrentVersionTransitionSchema, z.any()),
)

export type NoncurrentVersionTransitionList = z.infer<typeof NoncurrentVersionTransitionListSchema>

export const NoncurrentVersionCountSchema = z.int()

export type NoncurrentVersionCount = z.infer<typeof NoncurrentVersionCountSchema>

export const NoncurrentVersionExpirationSchema = z
  .object({
    NoncurrentDays: z
      .intersection(
        DaysSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates When an Object Became Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
    NewerNoncurrentVersions: z
      .intersection(
        NoncurrentVersionCountSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how many noncurrent versions S3 on Outposts will retain. If there are this many more recent noncurrent versions, S3 on Outposts will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container of the noncurrent version expiration.' })

export type NoncurrentVersionExpiration = z.infer<typeof NoncurrentVersionExpirationSchema>

export const DaysAfterInitiationSchema = z.int()

export type DaysAfterInitiation = z.infer<typeof DaysAfterInitiationSchema>

export const AbortIncompleteMultipartUploadSchema = z
  .object({
    DaysAfterInitiation: z
      .intersection(
        DaysAfterInitiationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload to the Outposts bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for abort incomplete multipart upload' })

export type AbortIncompleteMultipartUpload = z.infer<typeof AbortIncompleteMultipartUploadSchema>

export const LifecycleRuleSchema = z
  .object({
    Expiration: z
      .intersection(
        LifecycleExpirationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the expiration for the lifecycle of the object in the form of date, days and, whether the object has a delete marker.',
          }),
      )
      .exactOptional(),
    ID: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier for the rule. The value cannot be longer than 255 characters.',
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        LifecycleRuleFilterSchema,
        z.any().meta({ description: 'The container for the filter of lifecycle rule.' }),
      )
      .exactOptional(),
    Status: z.intersection(
      ExpirationStatusSchema,
      z
        .any()
        .meta({
          description:
            "If 'Enabled', the rule is currently being applied. If 'Disabled', the rule is not currently being applied.",
        }),
    ),
    Transitions: z
      .intersection(
        TransitionListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies when an Amazon S3 object transitions to a specified storage class.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          }),
      )
      .exactOptional(),
    NoncurrentVersionTransitions: z
      .intersection(
        NoncurrentVersionTransitionListSchema,
        z
          .any()
          .meta({
            description:
              "<p> Specifies the transition rule for the lifecycle rule that describes when noncurrent objects transition to a specific storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to a specific storage class at a set period in the object's lifetime. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>",
          }),
      )
      .exactOptional(),
    NoncurrentVersionExpiration: z
      .intersection(
        NoncurrentVersionExpirationSchema,
        z.any().meta({ description: 'The noncurrent version expiration of the lifecycle rule.' }),
      )
      .exactOptional(),
    AbortIncompleteMultipartUpload: z
      .intersection(
        AbortIncompleteMultipartUploadSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 waits before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the Outposts bucket lifecycle rule.' })

export type LifecycleRule = z.infer<typeof LifecycleRuleSchema>

export const LifecycleRulesSchema = z.array(z.intersection(LifecycleRuleSchema, z.any()))

export type LifecycleRules = z.infer<typeof LifecycleRulesSchema>

export const GetBucketLifecycleConfigurationResultSchema = z.object({
  Rules: z
    .intersection(
      LifecycleRulesSchema,
      z.any().meta({ description: 'Container for the lifecycle rule of the Outposts bucket.' }),
    )
    .exactOptional(),
})

export type GetBucketLifecycleConfigurationResult = z.infer<
  typeof GetBucketLifecycleConfigurationResultSchema
>

export const GetBucketPolicyResultSchema = z.object({
  Policy: z
    .intersection(PolicySchema, z.any().meta({ description: 'The policy of the Outposts bucket.' }))
    .exactOptional(),
})

export type GetBucketPolicyResult = z.infer<typeof GetBucketPolicyResultSchema>

export const RoleSchema = z.string()

export type Role = z.infer<typeof RoleSchema>

export const PrioritySchema = z.int()

export type Priority = z.infer<typeof PrioritySchema>

export const ReplicationRuleAndOperatorSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'An object key name prefix that identifies the subset of objects that the rule applies to.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        S3TagSetSchema,
        z.any().meta({ description: 'An array of tags that contain key and value pairs.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
  })

export type ReplicationRuleAndOperator = z.infer<typeof ReplicationRuleAndOperatorSchema>

export const ReplicationRuleFilterSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object key name prefix that identifies the subset of objects that the rule applies to.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
          }),
      )
      .exactOptional(),
    Tag: S3TagSchema.exactOptional(),
    And: z
      .intersection(
        ReplicationRuleAndOperatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>A container for specifying rule filters. The filters determine the subset of objects that the rule applies to. This element is required only if you specify more than one filter. For example: </p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element.</p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
  })

export type ReplicationRuleFilter = z.infer<typeof ReplicationRuleFilterSchema>

export const ReplicationRuleStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ReplicationRuleStatus = z.infer<typeof ReplicationRuleStatusSchema>

export const SseKmsEncryptedObjectsStatusSchema = z.enum(['Enabled', 'Disabled'])

export type SseKmsEncryptedObjectsStatus = z.infer<typeof SseKmsEncryptedObjectsStatusSchema>

export const SseKmsEncryptedObjectsSchema = z
  .object({
    Status: z.intersection(
      SseKmsEncryptedObjectsStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether Amazon S3 replicates objects that are created with server-side encryption by using an KMS key stored in Key Management Service.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A container for filter information that you can use to select S3 objects that are encrypted with Key Management Service (KMS).</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  })

export type SseKmsEncryptedObjects = z.infer<typeof SseKmsEncryptedObjectsSchema>

export const ReplicaModificationsStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ReplicaModificationsStatus = z.infer<typeof ReplicaModificationsStatusSchema>

export const ReplicaModificationsSchema = z
  .object({
    Status: z.intersection(
      ReplicaModificationsStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether S3 on Outposts replicates modifications to object metadata on replicas.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
  })

export type ReplicaModifications = z.infer<typeof ReplicaModificationsSchema>

export const SourceSelectionCriteriaSchema = z
  .object({
    SseKmsEncryptedObjects: z
      .intersection(
        SseKmsEncryptedObjectsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A filter that you can use to select Amazon S3 objects that are encrypted with server-side encryption by using Key Management Service (KMS) keys. If you include <code>SourceSelectionCriteria</code> in the replication configuration, this element is required. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          }),
      )
      .exactOptional(),
    ReplicaModifications: z
      .intersection(
        ReplicaModificationsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
  })

export type SourceSelectionCriteria = z.infer<typeof SourceSelectionCriteriaSchema>

export const ExistingObjectReplicationStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ExistingObjectReplicationStatus = z.infer<typeof ExistingObjectReplicationStatusSchema>

export const ExistingObjectReplicationSchema = z
  .object({
    Status: z.intersection(
      ExistingObjectReplicationStatusSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether Amazon S3 replicates existing source bucket objects. ',
        }),
    ),
  })
  .meta({
    description:
      '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  })

export type ExistingObjectReplication = z.infer<typeof ExistingObjectReplicationSchema>

export const BucketIdentifierStringSchema = z.string()

export type BucketIdentifierString = z.infer<typeof BucketIdentifierStringSchema>

export const ReplicationTimeStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ReplicationTimeStatus = z.infer<typeof ReplicationTimeStatusSchema>

export const MinutesSchema = z.int()

export type Minutes = z.infer<typeof MinutesSchema>

export const ReplicationTimeValueSchema = z
  .object({
    Minutes: z
      .intersection(
        MinutesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains an integer that specifies the time period in minutes. </p> <p>Valid value: 15</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A container that specifies the time value for S3 Replication Time Control (S3 RTC). This value is also used for the replication metrics <code>EventThreshold</code> element. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  })

export type ReplicationTimeValue = z.infer<typeof ReplicationTimeValueSchema>

export const ReplicationTimeSchema = z
  .object({
    Status: z.intersection(
      ReplicationTimeStatusSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether S3 Replication Time Control (S3 RTC) is enabled. ',
        }),
    ),
    Time: z.intersection(
      ReplicationTimeValueSchema,
      z
        .any()
        .meta({
          description:
            'A container that specifies the time by which replication should be complete for all objects and operations on objects. ',
        }),
    ),
  })
  .meta({
    description:
      '<p>A container that specifies S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  })

export type ReplicationTime = z.infer<typeof ReplicationTimeSchema>

export const OwnerOverrideSchema = z.literal('Destination')

export type OwnerOverride = z.infer<typeof OwnerOverrideSchema>

export const AccessControlTranslationSchema = z
  .object({
    Owner: z.intersection(
      OwnerOverrideSchema,
      z.any().meta({ description: 'Specifies the replica ownership.' }),
    ),
  })
  .meta({
    description:
      '<p>A container for information about access control for replicas.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  })

export type AccessControlTranslation = z.infer<typeof AccessControlTranslationSchema>

export const ReplicaKmsKeyIDSchema = z.string()

export type ReplicaKmsKeyID = z.infer<typeof ReplicaKmsKeyIDSchema>

export const EncryptionConfigurationSchema = z
  .object({
    ReplicaKmsKeyID: z
      .intersection(
        ReplicaKmsKeyIDSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the ID of the customer managed KMS key that\'s stored in Key Management Service (KMS) for the destination bucket. This ID is either the Amazon Resource Name (ARN) for the KMS key or the alias ARN for the KMS key. Amazon S3 uses this KMS key to encrypt replica objects. Amazon S3 supports only symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#symmetric-cmks">Symmetric encryption KMS keys</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const MetricsStatusSchema = z.enum(['Enabled', 'Disabled'])

export type MetricsStatus = z.infer<typeof MetricsStatusSchema>

export const MetricsSchema = z
  .object({
    Status: z.intersection(
      MetricsStatusSchema,
      z.any().meta({ description: 'Specifies whether replication metrics are enabled. ' }),
    ),
    EventThreshold: z
      .intersection(
        ReplicationTimeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>A container that specifies the time threshold for emitting the <code>s3:Replication:OperationMissedThreshold</code> event. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container that specifies replication metrics-related settings.' })

export type Metrics = z.infer<typeof MetricsSchema>

export const ReplicationStorageClassSchema = z.enum([
  'STANDARD',
  'REDUCED_REDUNDANCY',
  'STANDARD_IA',
  'ONEZONE_IA',
  'INTELLIGENT_TIERING',
  'GLACIER',
  'DEEP_ARCHIVE',
  'OUTPOSTS',
  'GLACIER_IR',
])

export type ReplicationStorageClass = z.infer<typeof ReplicationStorageClassSchema>

export const DestinationSchema = z
  .object({
    Account: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: "The destination bucket owner's account ID. " }),
      )
      .exactOptional(),
    Bucket: z.intersection(
      BucketIdentifierStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the access point for the destination bucket where you want S3 on Outposts to store the replication results.',
        }),
    ),
    ReplicationTime: z
      .intersection(
        ReplicationTimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A container that specifies S3 Replication Time Control (S3 RTC) settings, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          }),
      )
      .exactOptional(),
    AccessControlTranslation: z
      .intersection(
        AccessControlTranslationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify this property only in a cross-account scenario (where the source and destination bucket owners are not the same), and you want to change replica ownership to the Amazon Web Services account that owns the destination bucket. If this property is not specified in the replication configuration, the replicas are owned by same Amazon Web Services account that owns the source object.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>A container that provides information about encryption. If <code>SourceSelectionCriteria</code> is specified, you must specify this element.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MetricsSchema,
        z
          .any()
          .meta({
            description: ' A container that specifies replication metrics-related settings. ',
          }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        ReplicationStorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p> The storage class to use when replicating objects. All objects stored on S3 on Outposts are stored in the <code>OUTPOSTS</code> storage class. S3 on Outposts uses the <code>OUTPOSTS</code> storage class to create the object replicas. </p> <note> <p>Values other than <code>OUTPOSTS</code> are not supported by Amazon S3 on Outposts. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies information about the replication destination bucket and its settings for an S3 on Outposts replication configuration.',
  })

export type Destination = z.infer<typeof DestinationSchema>

export const DeleteMarkerReplicationStatusSchema = z.enum(['Enabled', 'Disabled'])

export type DeleteMarkerReplicationStatus = z.infer<typeof DeleteMarkerReplicationStatusSchema>

export const DeleteMarkerReplicationSchema = z
  .object({
    Status: z.intersection(
      DeleteMarkerReplicationStatusSchema,
      z.any().meta({ description: 'Indicates whether to replicate delete markers.' }),
    ),
  })
  .meta({
    description:
      '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts does not support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
  })

export type DeleteMarkerReplication = z.infer<typeof DeleteMarkerReplicationSchema>

export const ReplicationRuleSchema = z
  .object({
    ID: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the rule. The maximum value is 255 characters.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        PrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p>The priority indicates which rule has precedence whenever two or more replication rules conflict. S3 on Outposts attempts to replicate objects according to all replication rules. However, if there are two or more rules with the same destination Outposts bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-between-outposts.html">Creating replication rules on Outposts</a> in the <i>Amazon S3 User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in an Outposts bucket, specify an empty string.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>Prefix has been deprecated',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        ReplicationRuleFilterSchema,
        z
          .any()
          .meta({
            description:
              'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
          }),
      )
      .exactOptional(),
    Status: z.intersection(
      ReplicationRuleStatusSchema,
      z.any().meta({ description: 'Specifies whether the rule is enabled.' }),
    ),
    SourceSelectionCriteria: z
      .intersection(
        SourceSelectionCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'A container that describes additional filters for identifying the source Outposts objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
          }),
      )
      .exactOptional(),
    ExistingObjectReplication: z
      .intersection(
        ExistingObjectReplicationSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          }),
      )
      .exactOptional(),
    Destination: z.intersection(
      DestinationSchema,
      z
        .any()
        .meta({
          description:
            'A container for information about the replication destination and its configurations.',
        }),
    ),
    DeleteMarkerReplication: z
      .intersection(
        DeleteMarkerReplicationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts doesn\'t support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    Bucket: z.intersection(
      BucketIdentifierStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the access point for the source Outposts bucket that you want S3 on Outposts to replicate the objects from.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies which S3 on Outposts objects to replicate and where to store the replicas.',
  })

export type ReplicationRule = z.infer<typeof ReplicationRuleSchema>

export const ReplicationRulesSchema = z.array(z.intersection(ReplicationRuleSchema, z.any()))

export type ReplicationRules = z.infer<typeof ReplicationRulesSchema>

export const ReplicationConfigurationSchema = z
  .object({
    Role: z.intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that S3 on Outposts assumes when replicating objects. For information about S3 replication on Outposts configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/outposts-replication-how-setup.html">Setting up replication</a> in the <i>Amazon S3 User Guide</i>.',
        }),
    ),
    Rules: z.intersection(
      ReplicationRulesSchema,
      z
        .any()
        .meta({
          description:
            'A container for one or more replication rules. A replication configuration must have at least one rule and can contain an array of 100 rules at the most. ',
        }),
    ),
  })
  .meta({
    description:
      'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
  })

export type ReplicationConfiguration = z.infer<typeof ReplicationConfigurationSchema>

export const GetBucketReplicationResultSchema = z.object({
  ReplicationConfiguration: z
    .intersection(
      ReplicationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
        }),
    )
    .exactOptional(),
})

export type GetBucketReplicationResult = z.infer<typeof GetBucketReplicationResultSchema>

export const GetBucketTaggingResultSchema = z.object({
  TagSet: z.intersection(
    S3TagSetSchema,
    z.any().meta({ description: 'The tags set of the Outposts bucket.' }),
  ),
})

export type GetBucketTaggingResult = z.infer<typeof GetBucketTaggingResultSchema>

export const BucketVersioningStatusSchema = z.enum(['Enabled', 'Suspended'])

export type BucketVersioningStatus = z.infer<typeof BucketVersioningStatusSchema>

export const MFADeleteStatusSchema = z.enum(['Enabled', 'Disabled'])

export type MFADeleteStatus = z.infer<typeof MFADeleteStatusSchema>

export const GetBucketVersioningResultSchema = z.object({
  Status: z
    .intersection(
      BucketVersioningStatusSchema,
      z.any().meta({ description: 'The versioning state of the S3 on Outposts bucket.' }),
    )
    .exactOptional(),
  MFADelete: z
    .intersection(
      MFADeleteStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is returned only if the bucket has been configured with MFA delete. If MFA delete has never been configured for the bucket, this element is not returned.',
        }),
    )
    .exactOptional(),
})

export type GetBucketVersioningResult = z.infer<typeof GetBucketVersioningResultSchema>

export const GetJobTaggingResultSchema = z.object({
  Tags: z
    .intersection(
      S3TagSetSchema,
      z.any().meta({ description: 'The set of tags associated with the S3 Batch Operations job.' }),
    )
    .exactOptional(),
})

export type GetJobTaggingResult = z.infer<typeof GetJobTaggingResultSchema>

export const MultiRegionAccessPointAliasSchema = z
  .string()
  .regex(/^[a-z][a-z0-9]*[.]mrap$/)
  .max(63)

export type MultiRegionAccessPointAlias = z.infer<typeof MultiRegionAccessPointAliasSchema>

export const CreationTimestampSchema = z.iso.datetime({ offset: true })

export type CreationTimestamp = z.infer<typeof CreationTimestampSchema>

export const MultiRegionAccessPointStatusSchema = z.enum([
  'READY',
  'INCONSISTENT_ACROSS_REGIONS',
  'CREATING',
  'PARTIALLY_CREATED',
  'PARTIALLY_DELETED',
  'DELETING',
])

export type MultiRegionAccessPointStatus = z.infer<typeof MultiRegionAccessPointStatusSchema>

export const RegionReportSchema = z
  .object({
    Bucket: z
      .intersection(BucketNameSchema, z.any().meta({ description: 'The name of the bucket.' }))
      .exactOptional(),
    Region: z
      .intersection(RegionNameSchema, z.any().meta({ description: 'The name of the Region.' }))
      .exactOptional(),
    BucketAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that owns the Amazon S3 bucket that's associated with this Multi-Region Access Point.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "A combination of a bucket and Region that's part of a Multi-Region Access Point.",
  })

export type RegionReport = z.infer<typeof RegionReportSchema>

export const RegionReportListSchema = z.array(z.intersection(RegionReportSchema, z.any()))

export type RegionReportList = z.infer<typeof RegionReportListSchema>

export const MultiRegionAccessPointReportSchema = z
  .object({
    Name: z
      .intersection(
        MultiRegionAccessPointNameSchema,
        z.any().meta({ description: 'The name of the Multi-Region Access Point.' }),
      )
      .exactOptional(),
    Alias: z
      .intersection(
        MultiRegionAccessPointAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias for the Multi-Region Access Point. For more information about the distinction between the name and the alias of an Multi-Region Access Point, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/CreatingMultiRegionAccessPoints.html#multi-region-access-point-naming">Managing Multi-Region Access Points</a>.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        CreationTimestampSchema,
        z
          .any()
          .meta({ description: 'When the Multi-Region Access Point create request was received.' }),
      )
      .exactOptional(),
    PublicAccessBlock: PublicAccessBlockConfigurationSchema.exactOptional(),
    Status: z
      .intersection(
        MultiRegionAccessPointStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the Multi-Region Access Point.</p> <p> <code>CREATING</code> and <code>DELETING</code> are temporary states that exist while the request is propagating and being completed. If a Multi-Region Access Point has a status of <code>PARTIALLY_CREATED</code>, you can retry creation or send a request to delete the Multi-Region Access Point. If a Multi-Region Access Point has a status of <code>PARTIALLY_DELETED</code>, you can retry a delete request to finish the deletion of the Multi-Region Access Point.</p>',
          }),
      )
      .exactOptional(),
    Regions: z
      .intersection(
        RegionReportListSchema,
        z
          .any()
          .meta({
            description:
              'A collection of the Regions and buckets associated with the Multi-Region Access Point.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of statuses for a Multi-Region Access Point in the various Regions it supports.',
  })

export type MultiRegionAccessPointReport = z.infer<typeof MultiRegionAccessPointReportSchema>

export const GetMultiRegionAccessPointResultSchema = z.object({
  AccessPoint: z
    .intersection(
      MultiRegionAccessPointReportSchema,
      z
        .any()
        .meta({
          description:
            'A container element containing the details of the requested Multi-Region Access Point.',
        }),
    )
    .exactOptional(),
})

export type GetMultiRegionAccessPointResult = z.infer<typeof GetMultiRegionAccessPointResultSchema>

export const EstablishedMultiRegionAccessPointPolicySchema = z
  .object({
    Policy: z
      .intersection(
        PolicySchema,
        z.any().meta({ description: 'The details of the last established policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The last established access control policy for a Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  })

export type EstablishedMultiRegionAccessPointPolicy = z.infer<
  typeof EstablishedMultiRegionAccessPointPolicySchema
>

export const ProposedMultiRegionAccessPointPolicySchema = z
  .object({
    Policy: z
      .intersection(
        PolicySchema,
        z.any().meta({ description: 'The details of the proposed policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The proposed access control policy for the Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  })

export type ProposedMultiRegionAccessPointPolicy = z.infer<
  typeof ProposedMultiRegionAccessPointPolicySchema
>

export const MultiRegionAccessPointPolicyDocumentSchema = z
  .object({
    Established: z
      .intersection(
        EstablishedMultiRegionAccessPointPolicySchema,
        z
          .any()
          .meta({ description: 'The last established policy for the Multi-Region Access Point.' }),
      )
      .exactOptional(),
    Proposed: z
      .intersection(
        ProposedMultiRegionAccessPointPolicySchema,
        z.any().meta({ description: 'The proposed policy for the Multi-Region Access Point.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The Multi-Region Access Point access control policy.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  })

export type MultiRegionAccessPointPolicyDocument = z.infer<
  typeof MultiRegionAccessPointPolicyDocumentSchema
>

export const GetMultiRegionAccessPointPolicyResultSchema = z.object({
  Policy: z
    .intersection(
      MultiRegionAccessPointPolicyDocumentSchema,
      z
        .any()
        .meta({
          description: 'The policy associated with the specified Multi-Region Access Point.',
        }),
    )
    .exactOptional(),
})

export type GetMultiRegionAccessPointPolicyResult = z.infer<
  typeof GetMultiRegionAccessPointPolicyResultSchema
>

export const GetMultiRegionAccessPointPolicyStatusResultSchema = z.object({
  Established: PolicyStatusSchema.exactOptional(),
})

export type GetMultiRegionAccessPointPolicyStatusResult = z.infer<
  typeof GetMultiRegionAccessPointPolicyStatusResultSchema
>

export const MultiRegionAccessPointIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\:.-]{3,200}$/)
  .max(200)

export type MultiRegionAccessPointId = z.infer<typeof MultiRegionAccessPointIdSchema>

export const TrafficDialPercentageSchema = z.int().min(0).max(100)

export type TrafficDialPercentage = z.infer<typeof TrafficDialPercentageSchema>

export const MultiRegionAccessPointRouteSchema = z
  .object({
    Bucket: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the Amazon S3 bucket for which you'll submit a routing configuration change. Either the <code>Bucket</code> or the <code>Region</code> value must be provided. If both are provided, the bucket must be in the specified Region.",
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        RegionNameSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services Region to which you'll be submitting a routing configuration change. Either the <code>Bucket</code> or the <code>Region</code> value must be provided. If both are provided, the bucket must be in the specified Region.",
          }),
      )
      .exactOptional(),
    TrafficDialPercentage: z.intersection(
      TrafficDialPercentageSchema,
      z
        .any()
        .meta({
          description:
            "<p>The traffic state for the specified bucket or Amazon Web Services Region. </p> <p>A value of <code>0</code> indicates a passive state, which means that no new traffic will be routed to the Region. </p> <p>A value of <code>100</code> indicates an active state, which means that traffic will be routed to the specified Region. </p> <p>When the routing configuration for a Region is changed from active to passive, any in-progress operations (uploads, copies, deletes, and so on) to the formerly active Region will continue to run to until a final success or failure status is reached.</p> <p>If all Regions in the routing configuration are designated as passive, you'll receive an <code>InvalidRequest</code> error.</p>",
        }),
    ),
  })
  .meta({
    description:
      '<p>A structure for a Multi-Region Access Point that indicates where Amazon S3 traffic can be routed. Routes can be either active or passive. Active routes can process Amazon S3 requests through the Multi-Region Access Point, but passive routes are not eligible to process Amazon S3 requests. </p> <p>Each route contains the Amazon S3 bucket name and the Amazon Web Services Region that the bucket is located in. The route also includes the <code>TrafficDialPercentage</code> value, which shows whether the bucket and Region are active (indicated by a value of <code>100</code>) or passive (indicated by a value of <code>0</code>).</p>',
  })

export type MultiRegionAccessPointRoute = z.infer<typeof MultiRegionAccessPointRouteSchema>

export const RouteListSchema = z.array(z.intersection(MultiRegionAccessPointRouteSchema, z.any()))

export type RouteList = z.infer<typeof RouteListSchema>

export const GetMultiRegionAccessPointRoutesResultSchema = z.object({
  Mrap: z
    .intersection(
      MultiRegionAccessPointIdSchema,
      z.any().meta({ description: 'The Multi-Region Access Point ARN.' }),
    )
    .exactOptional(),
  Routes: z
    .intersection(
      RouteListSchema,
      z
        .any()
        .meta({
          description:
            'The different routes that make up the route configuration. Active routes return a value of <code>100</code>, and passive routes return a value of <code>0</code>.',
        }),
    )
    .exactOptional(),
})

export type GetMultiRegionAccessPointRoutesResult = z.infer<
  typeof GetMultiRegionAccessPointRoutesResultSchema
>

export const GetPublicAccessBlockOutputSchema = z.object({
  PublicAccessBlockConfiguration: z
    .intersection(
      PublicAccessBlockConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The <code>PublicAccessBlock</code> configuration currently in effect for this Amazon Web Services account.',
        }),
    )
    .exactOptional(),
})

export type GetPublicAccessBlockOutput = z.infer<typeof GetPublicAccessBlockOutputSchema>

export const NoSuchPublicAccessBlockConfigurationSchema = z.any()

export type NoSuchPublicAccessBlockConfiguration = z.infer<
  typeof NoSuchPublicAccessBlockConfigurationSchema
>

export const ConfigIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-\_\.]+/)
  .min(1)
  .max(64)

export type ConfigId = z.infer<typeof ConfigIdSchema>

export const IsEnabledSchema = z.boolean()

export type IsEnabled = z.infer<typeof IsEnabledSchema>

export const ActivityMetricsSchema = z
  .object({
    IsEnabled: z
      .intersection(
        IsEnabledSchema,
        z
          .any()
          .meta({
            description: 'A container that indicates whether activity metrics are enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The container element for Amazon S3 Storage Lens activity metrics. Activity metrics show details about how your storage is requested, such as requests (for example, All requests, Get requests, Put requests), bytes uploaded or downloaded, and errors.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type ActivityMetrics = z.infer<typeof ActivityMetricsSchema>

export const StorageLensPrefixLevelDelimiterSchema = z.string().max(1)

export type StorageLensPrefixLevelDelimiter = z.infer<typeof StorageLensPrefixLevelDelimiterSchema>

export const StorageLensPrefixLevelMaxDepthSchema = z.int().min(1).max(10)

export type StorageLensPrefixLevelMaxDepth = z.infer<typeof StorageLensPrefixLevelMaxDepthSchema>

export const MinStorageBytesPercentageSchema = z.number().min(0.1).max(100)

export type MinStorageBytesPercentage = z.infer<typeof MinStorageBytesPercentageSchema>

export const SelectionCriteriaSchema = z
  .object({
    Delimiter: z
      .intersection(
        StorageLensPrefixLevelDelimiterSchema,
        z
          .any()
          .meta({
            description: 'A container for the delimiter of the selection criteria being used.',
          }),
      )
      .exactOptional(),
    MaxDepth: z
      .intersection(
        StorageLensPrefixLevelMaxDepthSchema,
        z.any().meta({ description: 'The max depth of the selection criteria' }),
      )
      .exactOptional(),
    MinStorageBytesPercentage: z
      .intersection(
        MinStorageBytesPercentageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum number of storage bytes percentage whose metrics will be selected.</p> <note> <p>You must choose a value greater than or equal to <code>1.0</code>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type SelectionCriteria = z.infer<typeof SelectionCriteriaSchema>

export const PrefixLevelStorageMetricsSchema = z
  .object({
    IsEnabled: z
      .intersection(
        IsEnabledSchema,
        z
          .any()
          .meta({
            description: 'A container for whether prefix-level storage metrics are enabled.',
          }),
      )
      .exactOptional(),
    SelectionCriteria: SelectionCriteriaSchema.exactOptional(),
  })
  .meta({ description: 'A container for the prefix-level storage metrics for S3 Storage Lens.' })

export type PrefixLevelStorageMetrics = z.infer<typeof PrefixLevelStorageMetricsSchema>

export const PrefixLevelSchema = z
  .object({
    StorageMetrics: z.intersection(
      PrefixLevelStorageMetricsSchema,
      z
        .any()
        .meta({
          description: 'A container for the prefix-level storage metrics for S3 Storage Lens.',
        }),
    ),
  })
  .meta({ description: 'A container for the prefix-level configuration.' })

export type PrefixLevel = z.infer<typeof PrefixLevelSchema>

export const AdvancedCostOptimizationMetricsSchema = z
  .object({
    IsEnabled: z
      .intersection(
        IsEnabledSchema,
        z
          .any()
          .meta({
            description:
              'A container that indicates whether advanced cost-optimization metrics are enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The container element for Amazon S3 Storage Lens advanced cost-optimization metrics. Advanced cost-optimization metrics provide insights that you can use to manage and optimize your storage costs, for example, lifecycle rule counts for transitions, expirations, and incomplete multipart uploads.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type AdvancedCostOptimizationMetrics = z.infer<typeof AdvancedCostOptimizationMetricsSchema>

export const AdvancedDataProtectionMetricsSchema = z
  .object({
    IsEnabled: z
      .intersection(
        IsEnabledSchema,
        z
          .any()
          .meta({
            description:
              'A container that indicates whether advanced data-protection metrics are enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The container element for Amazon S3 Storage Lens advanced data-protection metrics. Advanced data-protection metrics provide insights that you can use to perform audits and protect your data, for example replication rule counts within and across Regions.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type AdvancedDataProtectionMetrics = z.infer<typeof AdvancedDataProtectionMetricsSchema>

export const DetailedStatusCodesMetricsSchema = z
  .object({
    IsEnabled: z
      .intersection(
        IsEnabledSchema,
        z
          .any()
          .meta({
            description:
              'A container that indicates whether detailed status code metrics are enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The container element for Amazon S3 Storage Lens detailed status code metrics. Detailed status code metrics generate metrics for HTTP status codes, such as <code>200 OK</code>, <code>403 Forbidden</code>, <code>503 Service Unavailable</code> and others. </p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type DetailedStatusCodesMetrics = z.infer<typeof DetailedStatusCodesMetricsSchema>

export const BucketLevelSchema = z
  .object({
    ActivityMetrics: z
      .intersection(
        ActivityMetricsSchema,
        z
          .any()
          .meta({
            description: 'A container for the bucket-level activity metrics for S3 Storage Lens.',
          }),
      )
      .exactOptional(),
    PrefixLevel: z
      .intersection(
        PrefixLevelSchema,
        z
          .any()
          .meta({ description: 'A container for the prefix-level metrics for S3 Storage Lens. ' }),
      )
      .exactOptional(),
    AdvancedCostOptimizationMetrics: z
      .intersection(
        AdvancedCostOptimizationMetricsSchema,
        z
          .any()
          .meta({
            description:
              'A container for bucket-level advanced cost-optimization metrics for S3 Storage Lens.',
          }),
      )
      .exactOptional(),
    AdvancedDataProtectionMetrics: z
      .intersection(
        AdvancedDataProtectionMetricsSchema,
        z
          .any()
          .meta({
            description:
              'A container for bucket-level advanced data-protection metrics for S3 Storage Lens.',
          }),
      )
      .exactOptional(),
    DetailedStatusCodesMetrics: z
      .intersection(
        DetailedStatusCodesMetricsSchema,
        z
          .any()
          .meta({
            description:
              'A container for bucket-level detailed status code metrics for S3 Storage Lens.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A container for the bucket-level configuration for Amazon S3 Storage Lens.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type BucketLevel = z.infer<typeof BucketLevelSchema>

export const AccountLevelSchema = z
  .object({
    ActivityMetrics: z
      .intersection(
        ActivityMetricsSchema,
        z.any().meta({ description: 'A container for S3 Storage Lens activity metrics.' }),
      )
      .exactOptional(),
    BucketLevel: z.intersection(
      BucketLevelSchema,
      z
        .any()
        .meta({ description: 'A container for the S3 Storage Lens bucket-level configuration.' }),
    ),
    AdvancedCostOptimizationMetrics: z
      .intersection(
        AdvancedCostOptimizationMetricsSchema,
        z
          .any()
          .meta({
            description: 'A container for S3 Storage Lens advanced cost-optimization metrics.',
          }),
      )
      .exactOptional(),
    AdvancedDataProtectionMetrics: z
      .intersection(
        AdvancedDataProtectionMetricsSchema,
        z
          .any()
          .meta({
            description: 'A container for S3 Storage Lens advanced data-protection metrics.',
          }),
      )
      .exactOptional(),
    DetailedStatusCodesMetrics: z
      .intersection(
        DetailedStatusCodesMetricsSchema,
        z.any().meta({ description: 'A container for detailed status code metrics. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A container for the account-level Amazon S3 Storage Lens configuration.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type AccountLevel = z.infer<typeof AccountLevelSchema>

export const BucketsSchema = z.array(z.intersection(S3BucketArnStringSchema, z.any()))

export type Buckets = z.infer<typeof BucketsSchema>

export const S3AWSRegionSchema = z
  .string()
  .regex(/[a-z0-9\-]+/)
  .min(5)
  .max(30)

export type S3AWSRegion = z.infer<typeof S3AWSRegionSchema>

export const RegionsSchema = z.array(z.intersection(S3AWSRegionSchema, z.any()))

export type Regions = z.infer<typeof RegionsSchema>

export const IncludeSchema = z
  .object({
    Buckets: z
      .intersection(
        BucketsSchema,
        z.any().meta({ description: 'A container for the S3 Storage Lens bucket includes.' }),
      )
      .exactOptional(),
    Regions: z
      .intersection(
        RegionsSchema,
        z.any().meta({ description: 'A container for the S3 Storage Lens Region includes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for what Amazon S3 Storage Lens configuration includes.' })

export type Include = z.infer<typeof IncludeSchema>

export const ExcludeSchema = z
  .object({
    Buckets: z
      .intersection(
        BucketsSchema,
        z.any().meta({ description: 'A container for the S3 Storage Lens bucket excludes.' }),
      )
      .exactOptional(),
    Regions: z
      .intersection(
        RegionsSchema,
        z.any().meta({ description: 'A container for the S3 Storage Lens Region excludes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for what Amazon S3 Storage Lens will exclude.' })

export type Exclude = z.infer<typeof ExcludeSchema>

export const FormatSchema = z.enum(['CSV', 'Parquet'])

export type Format = z.infer<typeof FormatSchema>

export const OutputSchemaVersionSchema = z.literal('V_1')

export type OutputSchemaVersion = z.infer<typeof OutputSchemaVersionSchema>

export const SSES3Schema = z.object({}).meta({ description: '<p/>' })

export type SSES3 = z.infer<typeof SSES3Schema>

export const SSEKMSKeyIdSchema = z.string()

export type SSEKMSKeyId = z.infer<typeof SSEKMSKeyIdSchema>

export const SSEKMSSchema = z
  .object({
    KeyId: z.intersection(
      SSEKMSKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'A container for the ARN of the SSE-KMS encryption. This property is read-only and follows the following format: <code> arn:aws:kms:<i>us-east-1</i>:<i>example-account-id</i>:key/<i>example-9a73-4afc-8d29-8f5900cef44e</i> </code> ',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type SSEKMS = z.infer<typeof SSEKMSSchema>

export const StorageLensDataExportEncryptionSchema = z
  .object({
    SSES3: z.intersection(SSES3Schema, z.any().meta({ description: '<p/>' })).exactOptional(),
    SSEKMS: z.intersection(SSEKMSSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({ description: 'A container for the encryption of the S3 Storage Lens metrics exports.' })

export type StorageLensDataExportEncryption = z.infer<typeof StorageLensDataExportEncryptionSchema>

export const S3BucketDestinationSchema = z
  .object({
    Format: z.intersection(FormatSchema, z.any().meta({ description: '<p/>' })),
    OutputSchemaVersion: z.intersection(
      OutputSchemaVersionSchema,
      z.any().meta({ description: 'The schema version of the export file.' }),
    ),
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description: 'The account ID of the owner of the S3 Storage Lens metrics export bucket.',
        }),
    ),
    Arn: z.intersection(
      S3BucketArnStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the bucket. This property is read-only and follows the following format: <code> arn:aws:s3:<i>us-east-1</i>:<i>example-account-id</i>:bucket/<i>your-destination-bucket-name</i> </code> ',
        }),
    ),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The prefix of the destination bucket where the metrics export will be delivered.',
          }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        StorageLensDataExportEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The container for the type encryption of the metrics exports in this bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container for the bucket where the Amazon S3 Storage Lens metrics export files are located.',
  })

export type S3BucketDestination = z.infer<typeof S3BucketDestinationSchema>

export const CloudWatchMetricsSchema = z
  .object({
    IsEnabled: z.intersection(
      IsEnabledSchema,
      z
        .any()
        .meta({
          description:
            'A container that indicates whether CloudWatch publishing for S3 Storage Lens metrics is enabled. A value of <code>true</code> indicates that CloudWatch publishing for S3 Storage Lens metrics is enabled.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.</p> <p>For more information about publishing S3 Storage Lens metrics to CloudWatch, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_view_metrics_cloudwatch.html">Monitor S3 Storage Lens metrics in CloudWatch</a> in the <i>Amazon S3 User Guide</i>.</p>',
  })

export type CloudWatchMetrics = z.infer<typeof CloudWatchMetricsSchema>

export const StorageLensDataExportSchema = z
  .object({
    S3BucketDestination: z
      .intersection(
        S3BucketDestinationSchema,
        z
          .any()
          .meta({
            description:
              '<p>A container for the bucket where the S3 Storage Lens metrics export will be located.</p> <note> <p>This bucket must be located in the same Region as the storage lens configuration. </p> </note>',
          }),
      )
      .exactOptional(),
    CloudWatchMetrics: z
      .intersection(
        CloudWatchMetricsSchema,
        z
          .any()
          .meta({
            description:
              'A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A container to specify the properties of your S3 Storage Lens metrics export, including the destination, schema, and format.',
  })

export type StorageLensDataExport = z.infer<typeof StorageLensDataExportSchema>

export const AwsOrgArnSchema = z
  .string()
  .regex(/arn:[a-z\-]+:organizations::\d{12}:organization\/o-[a-z0-9]{10,32}/)
  .min(1)
  .max(1024)

export type AwsOrgArn = z.infer<typeof AwsOrgArnSchema>

export const StorageLensAwsOrgSchema = z
  .object({
    Arn: z.intersection(
      AwsOrgArnSchema,
      z
        .any()
        .meta({
          description:
            'A container for the Amazon Resource Name (ARN) of the Amazon Web Services organization. This property is read-only and follows the following format: <code> arn:aws:organizations:<i>us-east-1</i>:<i>example-account-id</i>:organization/<i>o-ex2l495dck</i> </code> ',
        }),
    ),
  })
  .meta({ description: 'The Amazon Web Services organization for your S3 Storage Lens.' })

export type StorageLensAwsOrg = z.infer<typeof StorageLensAwsOrgSchema>

export const StorageLensArnSchema = z
  .string()
  .regex(/arn:[a-z\-]+:s3:[a-z0-9\-]+:\d{12}:storage\-lens\/.*/)
  .min(1)
  .max(1024)

export type StorageLensArn = z.infer<typeof StorageLensArnSchema>

export const StorageLensConfigurationSchema = z
  .object({
    Id: z.intersection(
      ConfigIdSchema,
      z.any().meta({ description: 'A container for the Amazon S3 Storage Lens configuration ID.' }),
    ),
    AccountLevel: z.intersection(
      AccountLevelSchema,
      z
        .any()
        .meta({
          description:
            'A container for all the account-level configurations of your S3 Storage Lens configuration.',
        }),
    ),
    Include: z
      .intersection(
        IncludeSchema,
        z
          .any()
          .meta({
            description:
              "A container for what is included in this configuration. This container can only be valid if there is no <code>Exclude</code> container submitted, and it's not empty. ",
          }),
      )
      .exactOptional(),
    Exclude: z
      .intersection(
        ExcludeSchema,
        z
          .any()
          .meta({
            description:
              "A container for what is excluded in this configuration. This container can only be valid if there is no <code>Include</code> container submitted, and it's not empty. ",
          }),
      )
      .exactOptional(),
    DataExport: z
      .intersection(
        StorageLensDataExportSchema,
        z
          .any()
          .meta({
            description:
              'A container to specify the properties of your S3 Storage Lens metrics export including, the destination, schema and format.',
          }),
      )
      .exactOptional(),
    IsEnabled: z.intersection(
      IsEnabledSchema,
      z
        .any()
        .meta({
          description: 'A container for whether the S3 Storage Lens configuration is enabled.',
        }),
    ),
    AwsOrg: z
      .intersection(
        StorageLensAwsOrgSchema,
        z
          .any()
          .meta({
            description:
              'A container for the Amazon Web Services organization for this S3 Storage Lens configuration.',
          }),
      )
      .exactOptional(),
    StorageLensArn: z
      .intersection(
        StorageLensArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the S3 Storage Lens configuration. This property is read-only and follows the following format: <code> arn:aws:s3:<i>us-east-1</i>:<i>example-account-id</i>:storage-lens/<i>your-dashboard-name</i> </code> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for the Amazon S3 Storage Lens configuration.' })

export type StorageLensConfiguration = z.infer<typeof StorageLensConfigurationSchema>

export const GetStorageLensConfigurationResultSchema = z.object({
  StorageLensConfiguration: z
    .intersection(
      StorageLensConfigurationSchema,
      z.any().meta({ description: 'The S3 Storage Lens configuration requested.' }),
    )
    .exactOptional(),
})

export type GetStorageLensConfigurationResult = z.infer<
  typeof GetStorageLensConfigurationResultSchema
>

export const StorageLensTagSchema = z
  .object({
    Key: z.intersection(TagKeyStringSchema, z.any().meta({ description: '<p/>' })),
    Value: z.intersection(TagValueStringSchema, z.any().meta({ description: '<p/>' })),
  })
  .meta({ description: '<p/>' })

export type StorageLensTag = z.infer<typeof StorageLensTagSchema>

export const StorageLensTagsSchema = z.array(z.intersection(StorageLensTagSchema, z.any()))

export type StorageLensTags = z.infer<typeof StorageLensTagsSchema>

export const GetStorageLensConfigurationTaggingResultSchema = z.object({
  Tags: z
    .intersection(
      StorageLensTagsSchema,
      z.any().meta({ description: 'The tags of S3 Storage Lens configuration requested.' }),
    )
    .exactOptional(),
})

export type GetStorageLensConfigurationTaggingResult = z.infer<
  typeof GetStorageLensConfigurationTaggingResultSchema
>

export const AccessPointSchema = z
  .object({
    Name: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of this access point.' }),
    ),
    NetworkOrigin: z.intersection(
      NetworkOriginSchema,
      z
        .any()
        .meta({
          description:
            "Indicates whether this access point allows access from the public internet. If <code>VpcConfiguration</code> is specified for this access point, then <code>NetworkOrigin</code> is <code>VPC</code>, and the access point doesn't allow access from the public internet. Otherwise, <code>NetworkOrigin</code> is <code>Internet</code>, and the access point allows access from the public internet, subject to the access point and bucket access policies.",
        }),
    ),
    VpcConfiguration: z
      .intersection(
        VpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The virtual private cloud (VPC) configuration for this access point, if one exists.</p> <note> <p>This element is empty if this access point is an Amazon S3 on Outposts access point that is used by other Amazon Web Services.</p> </note>',
          }),
      )
      .exactOptional(),
    Bucket: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: 'The name of the bucket associated with this access point.' }),
    ),
    AccessPointArn: z
      .intersection(
        S3AccessPointArnSchema,
        z.any().meta({ description: 'The ARN for the access point.' }),
      )
      .exactOptional(),
    Alias: z
      .intersection(
        AliasSchema,
        z.any().meta({ description: 'The name or alias of the access point.' }),
      )
      .exactOptional(),
    BucketAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An access point used to access a bucket.' })

export type AccessPoint = z.infer<typeof AccessPointSchema>

export const AccessPointListSchema = z.array(z.intersection(AccessPointSchema, z.any()))

export type AccessPointList = z.infer<typeof AccessPointListSchema>

export const ListAccessPointsResultSchema = z.object({
  AccessPointList: z
    .intersection(
      AccessPointListSchema,
      z
        .any()
        .meta({
          description:
            'Contains identification and configuration information for one or more access points associated with the specified bucket.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyMaxLength1024StringSchema,
      z
        .any()
        .meta({
          description:
            'If the specified bucket has more access points than can be returned in one call to this API, this field contains a continuation token that you can provide in subsequent calls to this API to retrieve additional access points.',
        }),
    )
    .exactOptional(),
})

export type ListAccessPointsResult = z.infer<typeof ListAccessPointsResultSchema>

export const ObjectLambdaAccessPointSchema = z
  .object({
    Name: z.intersection(
      ObjectLambdaAccessPointNameSchema,
      z.any().meta({ description: 'The name of the Object Lambda Access Point.' }),
    ),
    ObjectLambdaAccessPointArn: z
      .intersection(
        ObjectLambdaAccessPointArnSchema,
        z.any().meta({ description: 'Specifies the ARN for the Object Lambda Access Point.' }),
      )
      .exactOptional(),
    Alias: z
      .intersection(
        ObjectLambdaAccessPointAliasSchema,
        z.any().meta({ description: 'The alias of the Object Lambda Access Point.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An access point with an attached Lambda function used to access transformed data from an Amazon S3 bucket.',
  })

export type ObjectLambdaAccessPoint = z.infer<typeof ObjectLambdaAccessPointSchema>

export const ObjectLambdaAccessPointListSchema = z.array(
  z.intersection(ObjectLambdaAccessPointSchema, z.any()),
)

export type ObjectLambdaAccessPointList = z.infer<typeof ObjectLambdaAccessPointListSchema>

export const ListAccessPointsForObjectLambdaResultSchema = z.object({
  ObjectLambdaAccessPointList: z
    .intersection(
      ObjectLambdaAccessPointListSchema,
      z.any().meta({ description: 'Returns list of Object Lambda Access Points.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyMaxLength1024StringSchema,
      z
        .any()
        .meta({
          description:
            'If the list has more access points than can be returned in one call to this API, this field contains a continuation token that you can provide in subsequent calls to this API to retrieve additional access points.',
        }),
    )
    .exactOptional(),
})

export type ListAccessPointsForObjectLambdaResult = z.infer<
  typeof ListAccessPointsForObjectLambdaResultSchema
>

export const StringForNextTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
  .min(1)
  .max(1024)

export type StringForNextToken = z.infer<typeof StringForNextTokenSchema>

export const OperationNameSchema = z.enum([
  'LambdaInvoke',
  'S3PutObjectCopy',
  'S3PutObjectAcl',
  'S3PutObjectTagging',
  'S3DeleteObjectTagging',
  'S3InitiateRestoreObject',
  'S3PutObjectLegalHold',
  'S3PutObjectRetention',
  'S3ReplicateObject',
])

export type OperationName = z.infer<typeof OperationNameSchema>

export const JobListDescriptorSchema = z
  .object({
    JobId: z
      .intersection(JobIdSchema, z.any().meta({ description: 'The ID for the specified job.' }))
      .exactOptional(),
    Description: z
      .intersection(
        NonEmptyMaxLength256StringSchema,
        z
          .any()
          .meta({
            description:
              "The user-specified description that was included in the specified job's <code>Create Job</code> request.",
          }),
      )
      .exactOptional(),
    Operation: z
      .intersection(
        OperationNameSchema,
        z
          .any()
          .meta({
            description:
              'The operation that the specified job is configured to run on every object listed in the manifest.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        JobPrioritySchema,
        z.any().meta({ description: 'The current priority for the specified job.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        JobStatusSchema,
        z.any().meta({ description: "The specified job's current status." }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        JobCreationTimeSchema,
        z.any().meta({ description: 'A timestamp indicating when the specified job was created.' }),
      )
      .exactOptional(),
    TerminationDate: z
      .intersection(
        JobTerminationDateSchema,
        z
          .any()
          .meta({
            description:
              "A timestamp indicating when the specified job terminated. A job's termination date is the date and time when it succeeded, failed, or was canceled.",
          }),
      )
      .exactOptional(),
    ProgressSummary: z
      .intersection(
        JobProgressSummarySchema,
        z
          .any()
          .meta({
            description:
              'Describes the total number of tasks that the specified job has run, the number of tasks that succeeded, and the number of tasks that failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the configuration and status information for a single job retrieved as part of a job list.',
  })

export type JobListDescriptor = z.infer<typeof JobListDescriptorSchema>

export const JobListDescriptorListSchema = z.array(JobListDescriptorSchema)

export type JobListDescriptorList = z.infer<typeof JobListDescriptorListSchema>

export const ListJobsResultSchema = z.object({
  NextToken: z
    .intersection(
      StringForNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the <code>List Jobs</code> request produced more than the maximum number of results, you can pass this value into a subsequent <code>List Jobs</code> request in order to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
  Jobs: z
    .intersection(
      JobListDescriptorListSchema,
      z
        .any()
        .meta({
          description: 'The list of current jobs and jobs that have ended within the last 30 days.',
        }),
    )
    .exactOptional(),
})

export type ListJobsResult = z.infer<typeof ListJobsResultSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const MultiRegionAccessPointReportListSchema = z.array(
  z.intersection(MultiRegionAccessPointReportSchema, z.any()),
)

export type MultiRegionAccessPointReportList = z.infer<
  typeof MultiRegionAccessPointReportListSchema
>

export const ListMultiRegionAccessPointsResultSchema = z.object({
  AccessPoints: z
    .intersection(
      MultiRegionAccessPointReportListSchema,
      z
        .any()
        .meta({ description: 'The list of Multi-Region Access Points associated with the user.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyMaxLength1024StringSchema,
      z
        .any()
        .meta({
          description:
            'If the specified bucket has more Multi-Region Access Points than can be returned in one call to this action, this field contains a continuation token. You can use this token tin subsequent calls to this action to retrieve additional Multi-Region Access Points.',
        }),
    )
    .exactOptional(),
})

export type ListMultiRegionAccessPointsResult = z.infer<
  typeof ListMultiRegionAccessPointsResultSchema
>

export const NonEmptyMaxLength64StringSchema = z.string().min(1).max(64)

export type NonEmptyMaxLength64String = z.infer<typeof NonEmptyMaxLength64StringSchema>

export const RegionalBucketSchema = z
  .object({
    Bucket: z.intersection(BucketNameSchema, z.any().meta({ description: '<p/>' })),
    BucketArn: z
      .intersection(
        S3RegionalBucketArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the regional bucket.' }),
      )
      .exactOptional(),
    PublicAccessBlockEnabled: z.intersection(
      PublicAccessBlockEnabledSchema,
      z.any().meta({ description: '<p/>' }),
    ),
    CreationDate: z.intersection(
      CreationDateSchema,
      z.any().meta({ description: 'The creation date of the regional bucket' }),
    ),
    OutpostId: z
      .intersection(
        NonEmptyMaxLength64StringSchema,
        z.any().meta({ description: 'The Outposts ID of the regional bucket.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the regional bucket.' })

export type RegionalBucket = z.infer<typeof RegionalBucketSchema>

export const RegionalBucketListSchema = z.array(z.intersection(RegionalBucketSchema, z.any()))

export type RegionalBucketList = z.infer<typeof RegionalBucketListSchema>

export const ListRegionalBucketsResultSchema = z.object({
  RegionalBucketList: z
    .intersection(RegionalBucketListSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyMaxLength1024StringSchema,
      z
        .any()
        .meta({
          description:
            ' <code>NextToken</code> is sent when <code>isTruncated</code> is true, which means there are more buckets that can be listed. The next list requests to Amazon S3 can be continued with this <code>NextToken</code>. <code>NextToken</code> is obfuscated and is not a real key.',
        }),
    )
    .exactOptional(),
})

export type ListRegionalBucketsResult = z.infer<typeof ListRegionalBucketsResultSchema>

export const ContinuationTokenSchema = z.string()

export type ContinuationToken = z.infer<typeof ContinuationTokenSchema>

export const ListStorageLensConfigurationEntrySchema = z
  .object({
    Id: z.intersection(
      ConfigIdSchema,
      z.any().meta({ description: 'A container for the S3 Storage Lens configuration ID.' }),
    ),
    StorageLensArn: z.intersection(
      StorageLensArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the S3 Storage Lens configuration. This property is read-only.',
        }),
    ),
    HomeRegion: z.intersection(
      S3AWSRegionSchema,
      z
        .any()
        .meta({
          description:
            'A container for the S3 Storage Lens home Region. Your metrics data is stored and retained in your designated S3 Storage Lens home Region.',
        }),
    ),
    IsEnabled: z
      .intersection(
        IsEnabledSchema,
        z
          .any()
          .meta({
            description:
              'A container for whether the S3 Storage Lens configuration is enabled. This property is required.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Part of <code>ListStorageLensConfigurationResult</code>. Each entry includes the description of the S3 Storage Lens configuration, its home Region, whether it is enabled, its Amazon Resource Name (ARN), and config ID.',
  })

export type ListStorageLensConfigurationEntry = z.infer<
  typeof ListStorageLensConfigurationEntrySchema
>

export const StorageLensConfigurationListSchema = z.array(
  z.intersection(ListStorageLensConfigurationEntrySchema, z.any()),
)

export type StorageLensConfigurationList = z.infer<typeof StorageLensConfigurationListSchema>

export const ListStorageLensConfigurationsResultSchema = z.object({
  NextToken: z
    .intersection(
      ContinuationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the request produced more than the maximum number of S3 Storage Lens configuration results, you can pass this value into a subsequent request to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
  StorageLensConfigurationList: z
    .intersection(
      StorageLensConfigurationListSchema,
      z.any().meta({ description: 'A list of S3 Storage Lens configurations.' }),
    )
    .exactOptional(),
})

export type ListStorageLensConfigurationsResult = z.infer<
  typeof ListStorageLensConfigurationsResultSchema
>

export const MFADeleteSchema = z.enum(['Enabled', 'Disabled'])

export type MFADelete = z.infer<typeof MFADeleteSchema>

export const PutJobTaggingResultSchema = z.object({})

export type PutJobTaggingResult = z.infer<typeof PutJobTaggingResultSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const PutMultiRegionAccessPointPolicyResultSchema = z.object({
  RequestTokenARN: z
    .intersection(
      AsyncRequestTokenARNSchema,
      z
        .any()
        .meta({
          description:
            'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        }),
    )
    .exactOptional(),
})

export type PutMultiRegionAccessPointPolicyResult = z.infer<
  typeof PutMultiRegionAccessPointPolicyResultSchema
>

export const PutStorageLensConfigurationTaggingResultSchema = z.object({})

export type PutStorageLensConfigurationTaggingResult = z.infer<
  typeof PutStorageLensConfigurationTaggingResultSchema
>

export const SubmitMultiRegionAccessPointRoutesResultSchema = z.object({})

export type SubmitMultiRegionAccessPointRoutesResult = z.infer<
  typeof SubmitMultiRegionAccessPointRoutesResultSchema
>

export const UpdateJobPriorityResultSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The ID for the job whose priority Amazon S3 updated.' }),
  ),
  Priority: z.intersection(
    JobPrioritySchema,
    z.any().meta({ description: 'The new priority assigned to the specified job.' }),
  ),
})

export type UpdateJobPriorityResult = z.infer<typeof UpdateJobPriorityResultSchema>

export const UpdateJobStatusResultSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The ID for the job whose status was updated.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The current status for the specified job.' }),
    )
    .exactOptional(),
  StatusUpdateReason: z
    .intersection(
      JobStatusUpdateReasonSchema,
      z.any().meta({ description: "The reason that the specified job's status was updated." }),
    )
    .exactOptional(),
})

export type UpdateJobStatusResult = z.infer<typeof UpdateJobStatusResultSchema>

export const JobStatusExceptionSchema = z.any()

export type JobStatusException = z.infer<typeof JobStatusExceptionSchema>

export const BucketCannedACLSchema = z.enum([
  'private',
  'public-read',
  'public-read-write',
  'authenticated-read',
])

export type BucketCannedACL = z.infer<typeof BucketCannedACLSchema>

export const ConfirmRemoveSelfBucketAccessSchema = z.boolean()

export type ConfirmRemoveSelfBucketAccess = z.infer<typeof ConfirmRemoveSelfBucketAccessSchema>

export const CreateAccessPointForObjectLambdaRequestSchema = z.object({
  Configuration: z.intersection(
    ObjectLambdaConfigurationSchema,
    z.any().meta({ description: 'Object Lambda Access Point configuration as a JSON document.' }),
  ),
})

export type CreateAccessPointForObjectLambdaRequest = z.infer<
  typeof CreateAccessPointForObjectLambdaRequestSchema
>

export const CreateAccessPointRequestSchema = z.object({
  Bucket: z.intersection(
    BucketNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the bucket that you want to associate this access point with.</p> <p>For using this parameter with Amazon S3 on Outposts with the REST API, you must specify the name and the x-amz-outpost-id as well.</p> <p>For using this parameter with S3 on Outposts with the Amazon Web Services SDK and CLI, you must specify the ARN of the bucket accessed in the format <code>arn:aws:s3-outposts:&lt;Region&gt;:&lt;account-id&gt;:outpost/&lt;outpost-id&gt;/bucket/&lt;my-bucket-name&gt;</code>. For example, to access the bucket <code>reports</code> through Outpost <code>my-outpost</code> owned by account <code>123456789012</code> in Region <code>us-west-2</code>, use the URL encoding of <code>arn:aws:s3-outposts:us-west-2:123456789012:outpost/my-outpost/bucket/reports</code>. The value must be URL encoded. </p>',
      }),
  ),
  VpcConfiguration: z
    .intersection(
      VpcConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you include this field, Amazon S3 restricts access to this access point to requests from the specified virtual private cloud (VPC).</p> <note> <p>This is required for creating an access point for Amazon S3 on Outposts buckets.</p> </note>',
        }),
    )
    .exactOptional(),
  PublicAccessBlockConfiguration: z
    .intersection(
      PublicAccessBlockConfigurationSchema,
      z
        .any()
        .meta({
          description:
            ' The <code>PublicAccessBlock</code> configuration that you want to apply to the access point. ',
        }),
    )
    .exactOptional(),
  BucketAccountId: z
    .intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
        }),
    )
    .exactOptional(),
})

export type CreateAccessPointRequest = z.infer<typeof CreateAccessPointRequestSchema>

export const CreateBucketConfigurationSchema = z
  .object({
    LocationConstraint: z
      .intersection(
        BucketLocationConstraintSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Region where the bucket will be created. If you are creating a bucket on the US East (N. Virginia) Region (us-east-1), you do not need to specify the location. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The container for the bucket configuration.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  })

export type CreateBucketConfiguration = z.infer<typeof CreateBucketConfigurationSchema>

export const GrantFullControlSchema = z.string()

export type GrantFullControl = z.infer<typeof GrantFullControlSchema>

export const GrantReadSchema = z.string()

export type GrantRead = z.infer<typeof GrantReadSchema>

export const GrantReadACPSchema = z.string()

export type GrantReadACP = z.infer<typeof GrantReadACPSchema>

export const GrantWriteSchema = z.string()

export type GrantWrite = z.infer<typeof GrantWriteSchema>

export const GrantWriteACPSchema = z.string()

export type GrantWriteACP = z.infer<typeof GrantWriteACPSchema>

export const ObjectLockEnabledForBucketSchema = z.boolean()

export type ObjectLockEnabledForBucket = z.infer<typeof ObjectLockEnabledForBucketSchema>

export const CreateBucketRequestSchema = z.object({
  CreateBucketConfiguration: z
    .intersection(
      CreateBucketConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The configuration information for the bucket.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateBucketRequest = z.infer<typeof CreateBucketRequestSchema>

export const LocationSchema = z.string()

export type Location = z.infer<typeof LocationSchema>

export const CreateJobRequestSchema = z.object({
  ConfirmationRequired: z
    .intersection(
      ConfirmationRequiredSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether confirmation is required before Amazon S3 runs the job. Confirmation is only required for jobs created through the Amazon S3 console.',
        }),
    )
    .exactOptional(),
  Operation: z.intersection(
    JobOperationSchema,
    z
      .any()
      .meta({
        description:
          'The action that you want this job to perform on every object listed in the manifest. For more information about the available actions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-actions.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
      }),
  ),
  Report: z.intersection(
    JobReportSchema,
    z
      .any()
      .meta({ description: 'Configuration parameters for the optional job-completion report.' }),
  ),
  ClientRequestToken: z.intersection(
    NonEmptyMaxLength64StringSchema,
    z
      .any()
      .meta({
        description:
          "An idempotency token to ensure that you don't accidentally submit the same request twice. You can use any string up to the maximum length.",
      }),
  ),
  Manifest: z
    .intersection(
      JobManifestSchema,
      z.any().meta({ description: 'Configuration parameters for the manifest.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      NonEmptyMaxLength256StringSchema,
      z
        .any()
        .meta({
          description:
            "A description for this job. You can use any string within the permitted length. Descriptions don't need to be unique and can be used for multiple jobs.",
        }),
    )
    .exactOptional(),
  Priority: z.intersection(
    JobPrioritySchema,
    z
      .any()
      .meta({
        description:
          'The numerical priority for this job. Higher numbers indicate higher priority.',
      }),
  ),
  RoleArn: z.intersection(
    IAMRoleArnSchema,
    z
      .any()
      .meta({
        description:
          "The Amazon Resource Name (ARN) for the Identity and Access Management (IAM) role that Batch Operations will use to run this job's action on every object in the manifest.",
      }),
  ),
  Tags: z
    .intersection(
      S3TagSetSchema,
      z
        .any()
        .meta({
          description:
            'A set of tags to associate with the S3 Batch Operations job. This is an optional parameter. ',
        }),
    )
    .exactOptional(),
  ManifestGenerator: z
    .intersection(
      JobManifestGeneratorSchema,
      z
        .any()
        .meta({
          description:
            'The attribute container for the ManifestGenerator details. Jobs must be created with either a manifest file or a ManifestGenerator, but not both.',
        }),
    )
    .exactOptional(),
})

export type CreateJobRequest = z.infer<typeof CreateJobRequestSchema>

export const MultiRegionAccessPointClientTokenSchema = z.string().regex(/\S+/).max(64)

export type MultiRegionAccessPointClientToken = z.infer<
  typeof MultiRegionAccessPointClientTokenSchema
>

export const CreateMultiRegionAccessPointRequestSchema = z.object({
  ClientToken: z.intersection(
    MultiRegionAccessPointClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'An idempotency token used to identify the request and guarantee that requests are unique.',
      }),
  ),
  Details: z.intersection(
    CreateMultiRegionAccessPointInputSchema,
    z
      .any()
      .meta({
        description: 'A container element containing details about the Multi-Region Access Point.',
      }),
  ),
})

export type CreateMultiRegionAccessPointRequest = z.infer<
  typeof CreateMultiRegionAccessPointRequestSchema
>

export const DeleteAccessPointForObjectLambdaRequestSchema = z.object({})

export type DeleteAccessPointForObjectLambdaRequest = z.infer<
  typeof DeleteAccessPointForObjectLambdaRequestSchema
>

export const DeleteAccessPointPolicyForObjectLambdaRequestSchema = z.object({})

export type DeleteAccessPointPolicyForObjectLambdaRequest = z.infer<
  typeof DeleteAccessPointPolicyForObjectLambdaRequestSchema
>

export const DeleteAccessPointPolicyRequestSchema = z.object({})

export type DeleteAccessPointPolicyRequest = z.infer<typeof DeleteAccessPointPolicyRequestSchema>

export const DeleteAccessPointRequestSchema = z.object({})

export type DeleteAccessPointRequest = z.infer<typeof DeleteAccessPointRequestSchema>

export const DeleteBucketLifecycleConfigurationRequestSchema = z.object({})

export type DeleteBucketLifecycleConfigurationRequest = z.infer<
  typeof DeleteBucketLifecycleConfigurationRequestSchema
>

export const DeleteBucketPolicyRequestSchema = z.object({})

export type DeleteBucketPolicyRequest = z.infer<typeof DeleteBucketPolicyRequestSchema>

export const DeleteBucketReplicationRequestSchema = z.object({})

export type DeleteBucketReplicationRequest = z.infer<typeof DeleteBucketReplicationRequestSchema>

export const DeleteBucketRequestSchema = z.object({})

export type DeleteBucketRequest = z.infer<typeof DeleteBucketRequestSchema>

export const DeleteBucketTaggingRequestSchema = z.object({})

export type DeleteBucketTaggingRequest = z.infer<typeof DeleteBucketTaggingRequestSchema>

export const DeleteJobTaggingRequestSchema = z.object({})

export type DeleteJobTaggingRequest = z.infer<typeof DeleteJobTaggingRequestSchema>

export const DeleteMultiRegionAccessPointRequestSchema = z.object({
  ClientToken: z.intersection(
    MultiRegionAccessPointClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'An idempotency token used to identify the request and guarantee that requests are unique.',
      }),
  ),
  Details: z.intersection(
    DeleteMultiRegionAccessPointInputSchema,
    z
      .any()
      .meta({
        description: 'A container element containing details about the Multi-Region Access Point.',
      }),
  ),
})

export type DeleteMultiRegionAccessPointRequest = z.infer<
  typeof DeleteMultiRegionAccessPointRequestSchema
>

export const DeletePublicAccessBlockRequestSchema = z.object({})

export type DeletePublicAccessBlockRequest = z.infer<typeof DeletePublicAccessBlockRequestSchema>

export const DeleteStorageLensConfigurationRequestSchema = z.object({})

export type DeleteStorageLensConfigurationRequest = z.infer<
  typeof DeleteStorageLensConfigurationRequestSchema
>

export const DeleteStorageLensConfigurationTaggingRequestSchema = z.object({})

export type DeleteStorageLensConfigurationTaggingRequest = z.infer<
  typeof DeleteStorageLensConfigurationTaggingRequestSchema
>

export const DescribeJobRequestSchema = z.object({})

export type DescribeJobRequest = z.infer<typeof DescribeJobRequestSchema>

export const DescribeMultiRegionAccessPointOperationRequestSchema = z.object({})

export type DescribeMultiRegionAccessPointOperationRequest = z.infer<
  typeof DescribeMultiRegionAccessPointOperationRequestSchema
>

export const GetAccessPointConfigurationForObjectLambdaRequestSchema = z.object({})

export type GetAccessPointConfigurationForObjectLambdaRequest = z.infer<
  typeof GetAccessPointConfigurationForObjectLambdaRequestSchema
>

export const GetAccessPointForObjectLambdaRequestSchema = z.object({})

export type GetAccessPointForObjectLambdaRequest = z.infer<
  typeof GetAccessPointForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyForObjectLambdaRequestSchema = z.object({})

export type GetAccessPointPolicyForObjectLambdaRequest = z.infer<
  typeof GetAccessPointPolicyForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyRequestSchema = z.object({})

export type GetAccessPointPolicyRequest = z.infer<typeof GetAccessPointPolicyRequestSchema>

export const GetAccessPointPolicyStatusForObjectLambdaRequestSchema = z.object({})

export type GetAccessPointPolicyStatusForObjectLambdaRequest = z.infer<
  typeof GetAccessPointPolicyStatusForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyStatusRequestSchema = z.object({})

export type GetAccessPointPolicyStatusRequest = z.infer<
  typeof GetAccessPointPolicyStatusRequestSchema
>

export const GetAccessPointRequestSchema = z.object({})

export type GetAccessPointRequest = z.infer<typeof GetAccessPointRequestSchema>

export const GetBucketLifecycleConfigurationRequestSchema = z.object({})

export type GetBucketLifecycleConfigurationRequest = z.infer<
  typeof GetBucketLifecycleConfigurationRequestSchema
>

export const GetBucketPolicyRequestSchema = z.object({})

export type GetBucketPolicyRequest = z.infer<typeof GetBucketPolicyRequestSchema>

export const GetBucketReplicationRequestSchema = z.object({})

export type GetBucketReplicationRequest = z.infer<typeof GetBucketReplicationRequestSchema>

export const GetBucketRequestSchema = z.object({})

export type GetBucketRequest = z.infer<typeof GetBucketRequestSchema>

export const GetBucketTaggingRequestSchema = z.object({})

export type GetBucketTaggingRequest = z.infer<typeof GetBucketTaggingRequestSchema>

export const GetBucketVersioningRequestSchema = z.object({})

export type GetBucketVersioningRequest = z.infer<typeof GetBucketVersioningRequestSchema>

export const GetJobTaggingRequestSchema = z.object({})

export type GetJobTaggingRequest = z.infer<typeof GetJobTaggingRequestSchema>

export const GetMultiRegionAccessPointPolicyRequestSchema = z.object({})

export type GetMultiRegionAccessPointPolicyRequest = z.infer<
  typeof GetMultiRegionAccessPointPolicyRequestSchema
>

export const GetMultiRegionAccessPointPolicyStatusRequestSchema = z.object({})

export type GetMultiRegionAccessPointPolicyStatusRequest = z.infer<
  typeof GetMultiRegionAccessPointPolicyStatusRequestSchema
>

export const GetMultiRegionAccessPointRequestSchema = z.object({})

export type GetMultiRegionAccessPointRequest = z.infer<
  typeof GetMultiRegionAccessPointRequestSchema
>

export const GetMultiRegionAccessPointRoutesRequestSchema = z.object({})

export type GetMultiRegionAccessPointRoutesRequest = z.infer<
  typeof GetMultiRegionAccessPointRoutesRequestSchema
>

export const GetPublicAccessBlockRequestSchema = z.object({})

export type GetPublicAccessBlockRequest = z.infer<typeof GetPublicAccessBlockRequestSchema>

export const GetStorageLensConfigurationRequestSchema = z.object({})

export type GetStorageLensConfigurationRequest = z.infer<
  typeof GetStorageLensConfigurationRequestSchema
>

export const GetStorageLensConfigurationTaggingRequestSchema = z.object({})

export type GetStorageLensConfigurationTaggingRequest = z.infer<
  typeof GetStorageLensConfigurationTaggingRequestSchema
>

export const JobStatusListSchema = z.array(JobStatusSchema)

export type JobStatusList = z.infer<typeof JobStatusListSchema>

export const LifecycleConfigurationSchema = z
  .object({
    Rules: z
      .intersection(
        LifecycleRulesSchema,
        z
          .any()
          .meta({ description: 'A lifecycle rule for individual objects in an Outposts bucket. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the Outposts bucket lifecycle configuration.' })

export type LifecycleConfiguration = z.infer<typeof LifecycleConfigurationSchema>

export const MaxResultsSchema = z.int().min(0).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAccessPointsForObjectLambdaRequestSchema = z.object({})

export type ListAccessPointsForObjectLambdaRequest = z.infer<
  typeof ListAccessPointsForObjectLambdaRequestSchema
>

export const ListAccessPointsRequestSchema = z.object({})

export type ListAccessPointsRequest = z.infer<typeof ListAccessPointsRequestSchema>

export const ListJobsRequestSchema = z.object({})

export type ListJobsRequest = z.infer<typeof ListJobsRequestSchema>

export const ListMultiRegionAccessPointsRequestSchema = z.object({})

export type ListMultiRegionAccessPointsRequest = z.infer<
  typeof ListMultiRegionAccessPointsRequestSchema
>

export const ListRegionalBucketsRequestSchema = z.object({})

export type ListRegionalBucketsRequest = z.infer<typeof ListRegionalBucketsRequestSchema>

export const ListStorageLensConfigurationsRequestSchema = z.object({})

export type ListStorageLensConfigurationsRequest = z.infer<
  typeof ListStorageLensConfigurationsRequestSchema
>

export const MFASchema = z.string()

export type MFA = z.infer<typeof MFASchema>

export const PutAccessPointConfigurationForObjectLambdaRequestSchema = z.object({
  Configuration: z.intersection(
    ObjectLambdaConfigurationSchema,
    z.any().meta({ description: 'Object Lambda Access Point configuration document.' }),
  ),
})

export type PutAccessPointConfigurationForObjectLambdaRequest = z.infer<
  typeof PutAccessPointConfigurationForObjectLambdaRequestSchema
>

export const PutAccessPointPolicyForObjectLambdaRequestSchema = z.object({
  Policy: z.intersection(
    ObjectLambdaPolicySchema,
    z.any().meta({ description: 'Object Lambda Access Point resource policy document.' }),
  ),
})

export type PutAccessPointPolicyForObjectLambdaRequest = z.infer<
  typeof PutAccessPointPolicyForObjectLambdaRequestSchema
>

export const PutAccessPointPolicyRequestSchema = z.object({
  Policy: z.intersection(
    PolicySchema,
    z
      .any()
      .meta({
        description:
          'The policy that you want to apply to the specified access point. For more information about access point policies, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html">Managing data access with Amazon S3 access points</a> in the <i>Amazon S3 User Guide</i>.',
      }),
  ),
})

export type PutAccessPointPolicyRequest = z.infer<typeof PutAccessPointPolicyRequestSchema>

export const PutBucketLifecycleConfigurationRequestSchema = z.object({
  LifecycleConfiguration: z
    .intersection(
      LifecycleConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Container for lifecycle rules. You can add as many as 1,000 rules.',
        }),
    )
    .exactOptional(),
})

export type PutBucketLifecycleConfigurationRequest = z.infer<
  typeof PutBucketLifecycleConfigurationRequestSchema
>

export const PutBucketPolicyRequestSchema = z.object({
  Policy: z.intersection(
    PolicySchema,
    z.any().meta({ description: 'The bucket policy as a JSON document.' }),
  ),
})

export type PutBucketPolicyRequest = z.infer<typeof PutBucketPolicyRequestSchema>

export const PutBucketReplicationRequestSchema = z.object({
  ReplicationConfiguration: z.intersection(
    ReplicationConfigurationSchema,
    z.any().meta({ description: '<p/>' }),
  ),
})

export type PutBucketReplicationRequest = z.infer<typeof PutBucketReplicationRequestSchema>

export const TaggingSchema = z
  .object({
    TagSet: z.intersection(
      S3TagSetSchema,
      z.any().meta({ description: 'A collection for a set of tags.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type Tagging = z.infer<typeof TaggingSchema>

export const PutBucketTaggingRequestSchema = z.object({
  Tagging: z.intersection(TaggingSchema, z.any().meta({ description: '<p/>' })),
})

export type PutBucketTaggingRequest = z.infer<typeof PutBucketTaggingRequestSchema>

export const VersioningConfigurationSchema = z
  .object({
    MFADelete: z
      .intersection(
        MFADeleteSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether MFA delete is enabled or disabled in the bucket versioning configuration for the S3 on Outposts bucket.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        BucketVersioningStatusSchema,
        z.any().meta({ description: 'Sets the versioning state of the S3 on Outposts bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the versioning state of an Amazon S3 on Outposts bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutBucketVersioning.html">PutBucketVersioning</a>.',
  })

export type VersioningConfiguration = z.infer<typeof VersioningConfigurationSchema>

export const PutBucketVersioningRequestSchema = z.object({
  VersioningConfiguration: z.intersection(
    VersioningConfigurationSchema,
    z
      .any()
      .meta({
        description: 'The root-level tag for the <code>VersioningConfiguration</code> parameters.',
      }),
  ),
})

export type PutBucketVersioningRequest = z.infer<typeof PutBucketVersioningRequestSchema>

export const PutJobTaggingRequestSchema = z.object({
  Tags: z.intersection(
    S3TagSetSchema,
    z.any().meta({ description: 'The set of tags to associate with the S3 Batch Operations job.' }),
  ),
})

export type PutJobTaggingRequest = z.infer<typeof PutJobTaggingRequestSchema>

export const PutMultiRegionAccessPointPolicyRequestSchema = z.object({
  ClientToken: z.intersection(
    MultiRegionAccessPointClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'An idempotency token used to identify the request and guarantee that requests are unique.',
      }),
  ),
  Details: z.intersection(
    PutMultiRegionAccessPointPolicyInputSchema,
    z
      .any()
      .meta({
        description:
          'A container element containing the details of the policy for the Multi-Region Access Point.',
      }),
  ),
})

export type PutMultiRegionAccessPointPolicyRequest = z.infer<
  typeof PutMultiRegionAccessPointPolicyRequestSchema
>

export const PutPublicAccessBlockRequestSchema = z.object({
  PublicAccessBlockConfiguration: z.intersection(
    PublicAccessBlockConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The <code>PublicAccessBlock</code> configuration that you want to apply to the specified Amazon Web Services account.',
      }),
  ),
})

export type PutPublicAccessBlockRequest = z.infer<typeof PutPublicAccessBlockRequestSchema>

export const PutStorageLensConfigurationRequestSchema = z.object({
  StorageLensConfiguration: z.intersection(
    StorageLensConfigurationSchema,
    z.any().meta({ description: 'The S3 Storage Lens configuration.' }),
  ),
  Tags: z
    .intersection(
      StorageLensTagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The tag set of the S3 Storage Lens configuration.</p> <note> <p>You can set up to a maximum of 50 tags.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type PutStorageLensConfigurationRequest = z.infer<
  typeof PutStorageLensConfigurationRequestSchema
>

export const PutStorageLensConfigurationTaggingRequestSchema = z.object({
  Tags: z.intersection(
    StorageLensTagsSchema,
    z
      .any()
      .meta({
        description:
          '<p>The tag set of the S3 Storage Lens configuration.</p> <note> <p>You can set up to a maximum of 50 tags.</p> </note>',
      }),
  ),
})

export type PutStorageLensConfigurationTaggingRequest = z.infer<
  typeof PutStorageLensConfigurationTaggingRequestSchema
>

export const RequestedJobStatusSchema = z.enum(['Cancelled', 'Ready'])

export type RequestedJobStatus = z.infer<typeof RequestedJobStatusSchema>

export const SubmitMultiRegionAccessPointRoutesRequestSchema = z.object({
  RouteUpdates: z.intersection(
    RouteListSchema,
    z
      .any()
      .meta({
        description:
          'The different routes that make up the new route configuration. Active routes return a value of <code>100</code>, and passive routes return a value of <code>0</code>.',
      }),
  ),
})

export type SubmitMultiRegionAccessPointRoutesRequest = z.infer<
  typeof SubmitMultiRegionAccessPointRoutesRequestSchema
>

export const UpdateJobPriorityRequestSchema = z.object({})

export type UpdateJobPriorityRequest = z.infer<typeof UpdateJobPriorityRequestSchema>

export const UpdateJobStatusRequestSchema = z.object({})

export type UpdateJobStatusRequest = z.infer<typeof UpdateJobStatusRequestSchema>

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

export const getV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
      .min(3)
      .max(45),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
      .min(3)
      .max(45),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
      .min(3)
      .max(45),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820BucketNameHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-acl': z
      .enum(['private', 'public-read', 'public-read-write', 'authenticated-read'])
      .exactOptional(),
    'x-amz-grant-full-control': z.string().exactOptional(),
    'x-amz-grant-read': z.string().exactOptional(),
    'x-amz-grant-read-acp': z.string().exactOptional(),
    'x-amz-grant-write': z.string().exactOptional(),
    'x-amz-grant-write-acp': z.string().exactOptional(),
    'x-amz-bucket-object-lock-enabled': z.stringbool().exactOptional(),
    'x-amz-outpost-id': z.string().min(1).max(64).exactOptional(),
  }),
})

export const getV20180820JobsXAmzAccountIdHandler = defineHandler({
  query: z.object({
    jobStatuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(JobStatusSchema),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
      .min(1)
      .max(1024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const postV20180820JobsXAmzAccountIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const postV20180820AsyncRequestsMrapCreateXAmzAccountIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
      .min(3)
      .max(45),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
      .min(3)
      .max(45),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler =
  defineHandler({
    param: z.object({
      name: z
        .string()
        .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .min(3)
        .max(45),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-account-id': z
        .string()
        .regex(/^\d{12}$/)
        .max(64),
    }),
  })

export const getV20180820BucketNameXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820BucketNameXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
    'x-amz-confirm-remove-self-bucket-access': z.stringbool().exactOptional(),
  }),
})

export const deleteV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/[a-zA-Z0-9\-\_]+/)
      .min(5)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/[a-zA-Z0-9\-\_]+/)
      .min(5)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/[a-zA-Z0-9\-\_]+/)
      .min(5)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const postV20180820AsyncRequestsMrapDeleteXAmzAccountIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: z.object({
    storagelensid: z
      .string()
      .regex(/[a-zA-Z0-9\-\_\.]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: z.object({
    storagelensid: z
      .string()
      .regex(/[a-zA-Z0-9\-\_\.]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: z.object({
    storagelensid: z
      .string()
      .regex(/[a-zA-Z0-9\-\_\.]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({
    storagelensid: z
      .string()
      .regex(/[a-zA-Z0-9\-\_\.]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({
    storagelensid: z
      .string()
      .regex(/[a-zA-Z0-9\-\_\.]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const deleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: z.object({
    storagelensid: z
      .string()
      .regex(/[a-zA-Z0-9\-\_\.]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820JobsIdXAmzAccountIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/[a-zA-Z0-9\-\_]+/)
      .min(5)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820AsyncRequestsMrapRequestTokenXAmzAccountIdHandler = defineHandler({
  param: z.object({
    request_token: z
      .string()
      .regex(/arn:.+/)
      .min(1)
      .max(1024),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler =
  defineHandler({
    param: z.object({
      name: z
        .string()
        .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .min(3)
        .max(45),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-account-id': z
        .string()
        .regex(/^\d{12}$/)
        .max(64),
    }),
  })

export const putV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler =
  defineHandler({
    param: z.object({
      name: z
        .string()
        .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .min(3)
        .max(45),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-account-id': z
        .string()
        .regex(/^\d{12}$/)
        .max(64),
    }),
  })

export const getV20180820AccesspointNamePolicyStatusXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdHandler =
  defineHandler({
    param: z.object({
      name: z
        .string()
        .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .min(3)
        .max(45),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-account-id': z
        .string()
        .regex(/^\d{12}$/)
        .max(64),
    }),
  })

export const getV20180820BucketNameVersioningXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const putV20180820BucketNameVersioningXAmzAccountIdHandler = defineHandler({
  param: z.object({ name: z.string().min(3).max(255) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
    'x-amz-mfa': z.string().exactOptional(),
  }),
})

export const getV20180820MrapInstancesNameXAmzAccountIdHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820MrapInstancesNamePolicyXAmzAccountIdHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820MrapInstancesNamePolicystatusXAmzAccountIdHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
      .max(50),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler = defineHandler({
  param: z.object({
    mrap: z
      .string()
      .regex(/^[a-zA-Z0-9\:.-]{3,200}$/)
      .max(200),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const patchV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler = defineHandler({
  param: z.object({
    mrap: z
      .string()
      .regex(/^[a-zA-Z0-9\:.-]{3,200}$/)
      .max(200),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820AccesspointXAmzAccountIdHandler = defineHandler({
  query: z.object({
    bucket: z.string().min(3).max(255).exactOptional(),
    nextToken: z.string().min(1).max(1024).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820AccesspointforobjectlambdaXAmzAccountIdHandler = defineHandler({
  query: z.object({
    nextToken: z.string().min(1).max(1024).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820MrapInstancesXAmzAccountIdHandler = defineHandler({
  query: z.object({
    nextToken: z.string().min(1).max(1024).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const getV20180820BucketXAmzAccountIdHandler = defineHandler({
  query: z.object({
    nextToken: z.string().min(1).max(1024).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
    'x-amz-outpost-id': z.string().min(1).max(64).exactOptional(),
  }),
})

export const getV20180820StoragelensXAmzAccountIdHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const postV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const postV20180820JobsIdPriorityXAmzAccountIdPriorityHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/[a-zA-Z0-9\-\_]+/)
      .min(5)
      .max(36),
  }),
  query: z.object({
    priority: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(2147483647),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})

export const postV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/[a-zA-Z0-9\-\_]+/)
      .min(5)
      .max(36),
  }),
  query: z.object({
    requestedJobStatus: z.enum(['Cancelled', 'Ready']),
    statusUpdateReason: z.string().min(1).max(256).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-account-id': z
      .string()
      .regex(/^\d{12}$/)
      .max(64),
  }),
})
