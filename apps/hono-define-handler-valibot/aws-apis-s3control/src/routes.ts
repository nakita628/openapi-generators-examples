import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const S3AccessPointArnSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(128))

export type S3AccessPointArn = v.InferOutput<typeof S3AccessPointArnSchema>

export const AliasSchema = v.pipe(v.string(), v.regex(/^[0-9a-z\\-]{63}/), v.maxCodePoints(63))

export type Alias = v.InferOutput<typeof AliasSchema>

export const CreateAccessPointResultSchema = v.partial(
  v.object({
    AccessPointArn: v.intersect([
      S3AccessPointArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the access point.</p> <note> <p>This is only supported by Amazon S3 on Outposts.</p> </note>',
        ),
      ),
    ]),
    Alias: v.intersect([
      AliasSchema,
      v.pipe(v.any(), v.description('The name or alias of the access point.')),
    ]),
  }),
)

export type CreateAccessPointResult = v.InferOutput<typeof CreateAccessPointResultSchema>

export const VpcIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SettingSchema = v.boolean()

export type Setting = v.InferOutput<typeof SettingSchema>

export const ObjectLambdaAccessPointArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]+:s3-object-lambda:[^:]*:\d{12}:accesspoint\/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ObjectLambdaAccessPointArn = v.InferOutput<typeof ObjectLambdaAccessPointArnSchema>

export const ObjectLambdaAccessPointAliasValueSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-z\\-]{3,63}/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type ObjectLambdaAccessPointAliasValue = v.InferOutput<
  typeof ObjectLambdaAccessPointAliasValueSchema
>

export const ObjectLambdaAccessPointAliasStatusSchema = v.picklist(['PROVISIONING', 'READY'])

export type ObjectLambdaAccessPointAliasStatus = v.InferOutput<
  typeof ObjectLambdaAccessPointAliasStatusSchema
>

export const ObjectLambdaAccessPointAliasSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        ObjectLambdaAccessPointAliasValueSchema,
        v.pipe(v.any(), v.description('The alias value of the Object Lambda Access Point.')),
      ]),
      Status: v.intersect([
        ObjectLambdaAccessPointAliasStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the Object Lambda Access Point alias. If the status is <code>PROVISIONING</code>, the Object Lambda Access Point is provisioning the alias and the alias is not ready for use yet. If the status is <code>READY</code>, the Object Lambda Access Point alias is successfully provisioned and ready for use.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The alias of an Object Lambda Access Point. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/olap-use.html#ol-access-points-alias">How to use a bucket-style alias for your S3 bucket Object Lambda Access Point</a>.',
  ),
)

export type ObjectLambdaAccessPointAlias = v.InferOutput<typeof ObjectLambdaAccessPointAliasSchema>

export const CreateAccessPointForObjectLambdaResultSchema = v.partial(
  v.object({
    ObjectLambdaAccessPointArn: v.intersect([
      ObjectLambdaAccessPointArnSchema,
      v.pipe(v.any(), v.description('Specifies the ARN for the Object Lambda Access Point.')),
    ]),
    Alias: v.intersect([
      ObjectLambdaAccessPointAliasSchema,
      v.pipe(v.any(), v.description('The alias of the Object Lambda Access Point.')),
    ]),
  }),
)

export type CreateAccessPointForObjectLambdaResult = v.InferOutput<
  typeof CreateAccessPointForObjectLambdaResultSchema
>

export const ObjectLambdaSupportingAccessPointArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]+:s3:[^:]*:\d{12}:accesspoint\/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ObjectLambdaSupportingAccessPointArn = v.InferOutput<
  typeof ObjectLambdaSupportingAccessPointArnSchema
>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ObjectLambdaAllowedFeatureSchema = v.picklist([
  'GetObject-Range',
  'GetObject-PartNumber',
  'HeadObject-Range',
  'HeadObject-PartNumber',
])

export type ObjectLambdaAllowedFeature = v.InferOutput<typeof ObjectLambdaAllowedFeatureSchema>

export const ObjectLambdaAllowedFeaturesListSchema = v.array(
  v.intersect([ObjectLambdaAllowedFeatureSchema, v.any()]),
)

export type ObjectLambdaAllowedFeaturesList = v.InferOutput<
  typeof ObjectLambdaAllowedFeaturesListSchema
>

export const ObjectLambdaTransformationConfigurationActionSchema = v.picklist([
  'GetObject',
  'HeadObject',
  'ListObjects',
  'ListObjectsV2',
])

export type ObjectLambdaTransformationConfigurationAction = v.InferOutput<
  typeof ObjectLambdaTransformationConfigurationActionSchema
>

export const ObjectLambdaTransformationConfigurationActionsListSchema = v.array(
  v.intersect([ObjectLambdaTransformationConfigurationActionSchema, v.any()]),
)

export type ObjectLambdaTransformationConfigurationActionsList = v.InferOutput<
  typeof ObjectLambdaTransformationConfigurationActionsListSchema
>

export const FunctionArnStringSchema = v.pipe(
  v.string(),
  v.regex(
    /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type FunctionArnString = v.InferOutput<typeof FunctionArnStringSchema>

export const AwsLambdaTransformationPayloadSchema = v.string()

export type AwsLambdaTransformationPayload = v.InferOutput<
  typeof AwsLambdaTransformationPayloadSchema
>

export const AwsLambdaTransformationSchema = v.pipe(
  v.object({
    FunctionArn: v.intersect([
      FunctionArnStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Lambda function.')),
    ]),
    FunctionPayload: v.optional(
      v.intersect([
        AwsLambdaTransformationPayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional JSON that provides supplemental data to the Lambda function used to transform objects.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Lambda function used to transform objects through an Object Lambda Access Point.'),
)

export type AwsLambdaTransformation = v.InferOutput<typeof AwsLambdaTransformationSchema>

export const ObjectLambdaContentTransformationSchema = v.pipe(
  v.partial(
    v.object({
      AwsLambda: v.intersect([
        AwsLambdaTransformationSchema,
        v.pipe(v.any(), v.description('A container for an Lambda function.')),
      ]),
    }),
  ),
  v.description('A container for AwsLambdaTransformation.'),
)

export type ObjectLambdaContentTransformation = v.InferOutput<
  typeof ObjectLambdaContentTransformationSchema
>

export const ObjectLambdaTransformationConfigurationSchema = v.pipe(
  v.object({
    Actions: v.intersect([
      ObjectLambdaTransformationConfigurationActionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for the action of an Object Lambda Access Point configuration. Valid inputs are <code>GetObject</code>, <code>ListObjects</code>, <code>HeadObject</code>, and <code>ListObjectsV2</code>.',
        ),
      ),
    ]),
    ContentTransformation: v.intersect([
      ObjectLambdaContentTransformationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for the content transformation of an Object Lambda Access Point configuration.',
        ),
      ),
    ]),
  }),
  v.description('A configuration used when creating an Object Lambda Access Point transformation.'),
)

export type ObjectLambdaTransformationConfiguration = v.InferOutput<
  typeof ObjectLambdaTransformationConfigurationSchema
>

export const ObjectLambdaTransformationConfigurationsListSchema = v.array(
  v.intersect([ObjectLambdaTransformationConfigurationSchema, v.any()]),
)

export type ObjectLambdaTransformationConfigurationsList = v.InferOutput<
  typeof ObjectLambdaTransformationConfigurationsListSchema
>

export const S3RegionalBucketArnSchema = v.pipe(
  v.string(),
  v.minCodePoints(4),
  v.maxCodePoints(128),
)

export type S3RegionalBucketArn = v.InferOutput<typeof S3RegionalBucketArnSchema>

export const CreateBucketResultSchema = v.partial(
  v.object({
    BucketArn: v.intersect([
      S3RegionalBucketArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the bucket.</p> <p>For using this parameter with Amazon S3 on Outposts with the REST API, you must specify the name and the x-amz-outpost-id as well.</p> <p>For using this parameter with S3 on Outposts with the Amazon Web Services SDK and CLI, you must specify the ARN of the bucket accessed in the format <code>arn:aws:s3-outposts:&lt;Region&gt;:&lt;account-id&gt;:outpost/&lt;outpost-id&gt;/bucket/&lt;my-bucket-name&gt;</code>. For example, to access the bucket <code>reports</code> through Outpost <code>my-outpost</code> owned by account <code>123456789012</code> in Region <code>us-west-2</code>, use the URL encoding of <code>arn:aws:s3-outposts:us-west-2:123456789012:outpost/my-outpost/bucket/reports</code>. The value must be URL encoded. </p>',
        ),
      ),
    ]),
  }),
)

export type CreateBucketResult = v.InferOutput<typeof CreateBucketResultSchema>

export const BucketLocationConstraintSchema = v.picklist([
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

export type BucketLocationConstraint = v.InferOutput<typeof BucketLocationConstraintSchema>

export const BucketAlreadyExistsSchema = v.any()

export type BucketAlreadyExists = v.InferOutput<typeof BucketAlreadyExistsSchema>

export const BucketAlreadyOwnedByYouSchema = v.any()

export type BucketAlreadyOwnedByYou = v.InferOutput<typeof BucketAlreadyOwnedByYouSchema>

export const JobIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-\_]+/),
  v.minCodePoints(5),
  v.maxCodePoints(36),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const CreateJobResultSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for this job. Amazon S3 generates this ID automatically and returns it after a successful <code>Create Job</code> request.',
        ),
      ),
    ]),
  }),
)

export type CreateJobResult = v.InferOutput<typeof CreateJobResultSchema>

export const LambdaInvokeOperationSchema = v.pipe(
  v.partial(
    v.object({
      FunctionArn: v.intersect([
        FunctionArnStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the Lambda function that the specified job will invoke on every object in the manifest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the configuration parameters for a <code>Lambda Invoke</code> operation.',
  ),
)

export type LambdaInvokeOperation = v.InferOutput<typeof LambdaInvokeOperationSchema>

export const S3BucketArnStringSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]+:s3:.*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type S3BucketArnString = v.InferOutput<typeof S3BucketArnStringSchema>

export const S3CannedAccessControlListSchema = v.picklist([
  'private',
  'public-read',
  'public-read-write',
  'aws-exec-read',
  'authenticated-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
])

export type S3CannedAccessControlList = v.InferOutput<typeof S3CannedAccessControlListSchema>

export const S3GranteeTypeIdentifierSchema = v.picklist(['id', 'emailAddress', 'uri'])

export type S3GranteeTypeIdentifier = v.InferOutput<typeof S3GranteeTypeIdentifierSchema>

export const NonEmptyMaxLength1024StringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type NonEmptyMaxLength1024String = v.InferOutput<typeof NonEmptyMaxLength1024StringSchema>

export const S3GranteeSchema = v.pipe(
  v.partial(
    v.object({
      TypeIdentifier: v.intersect([
        S3GranteeTypeIdentifierSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      Identifier: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      DisplayName: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type S3Grantee = v.InferOutput<typeof S3GranteeSchema>

export const S3PermissionSchema = v.picklist([
  'FULL_CONTROL',
  'READ',
  'WRITE',
  'READ_ACP',
  'WRITE_ACP',
])

export type S3Permission = v.InferOutput<typeof S3PermissionSchema>

export const S3GrantSchema = v.pipe(
  v.partial(
    v.object({
      Grantee: v.intersect([S3GranteeSchema, v.pipe(v.any(), v.description('<p/>'))]),
      Permission: v.intersect([S3PermissionSchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('<p/>'),
)

export type S3Grant = v.InferOutput<typeof S3GrantSchema>

export const S3GrantListSchema = v.array(S3GrantSchema)

export type S3GrantList = v.InferOutput<typeof S3GrantListSchema>

export const S3MetadataDirectiveSchema = v.picklist(['COPY', 'REPLACE'])

export type S3MetadataDirective = v.InferOutput<typeof S3MetadataDirectiveSchema>

export const TimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const MaxLength1024StringSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type MaxLength1024String = v.InferOutput<typeof MaxLength1024StringSchema>

export const S3UserMetadataSchema = v.record(v.string(), MaxLength1024StringSchema)

export type S3UserMetadata = v.InferOutput<typeof S3UserMetadataSchema>

export const S3ContentLengthSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type S3ContentLength = v.InferOutput<typeof S3ContentLengthSchema>

export const S3SSEAlgorithmSchema = v.picklist(['AES256', 'KMS'])

export type S3SSEAlgorithm = v.InferOutput<typeof S3SSEAlgorithmSchema>

export const S3ObjectMetadataSchema = v.pipe(
  v.partial(
    v.object({
      CacheControl: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      ContentDisposition: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      ContentEncoding: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      ContentLanguage: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      UserMetadata: v.intersect([S3UserMetadataSchema, v.pipe(v.any(), v.description('<p/>'))]),
      ContentLength: v.intersect([S3ContentLengthSchema, v.pipe(v.any(), v.description('<p/>'))]),
      ContentMD5: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      ContentType: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      HttpExpiresDate: v.intersect([TimeStampSchema, v.pipe(v.any(), v.description('<p/>'))]),
      RequesterCharged: v.intersect([BooleanSchema, v.pipe(v.any(), v.description('<p/>'))]),
      SSEAlgorithm: v.intersect([S3SSEAlgorithmSchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('<p/>'),
)

export type S3ObjectMetadata = v.InferOutput<typeof S3ObjectMetadataSchema>

export const TagKeyStringSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type TagKeyString = v.InferOutput<typeof TagKeyStringSchema>

export const TagValueStringSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.maxCodePoints(1024),
)

export type TagValueString = v.InferOutput<typeof TagValueStringSchema>

export const S3TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeyStringSchema, v.pipe(v.any(), v.description('Key of the tag'))]),
    Value: v.intersect([TagValueStringSchema, v.pipe(v.any(), v.description('Value of the tag'))]),
  }),
  v.description('A container for a key-value name pair.'),
)

export type S3Tag = v.InferOutput<typeof S3TagSchema>

export const S3TagSetSchema = v.array(S3TagSchema)

export type S3TagSet = v.InferOutput<typeof S3TagSetSchema>

export const NonEmptyMaxLength2048StringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type NonEmptyMaxLength2048String = v.InferOutput<typeof NonEmptyMaxLength2048StringSchema>

export const S3StorageClassSchema = v.picklist([
  'STANDARD',
  'STANDARD_IA',
  'ONEZONE_IA',
  'GLACIER',
  'INTELLIGENT_TIERING',
  'DEEP_ARCHIVE',
  'GLACIER_IR',
])

export type S3StorageClass = v.InferOutput<typeof S3StorageClassSchema>

export const KmsKeyArnStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))

export type KmsKeyArnString = v.InferOutput<typeof KmsKeyArnStringSchema>

export const S3ObjectLockLegalHoldStatusSchema = v.picklist(['OFF', 'ON'])

export type S3ObjectLockLegalHoldStatus = v.InferOutput<typeof S3ObjectLockLegalHoldStatusSchema>

export const S3ObjectLockModeSchema = v.picklist(['COMPLIANCE', 'GOVERNANCE'])

export type S3ObjectLockMode = v.InferOutput<typeof S3ObjectLockModeSchema>

export const S3ChecksumAlgorithmSchema = v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])

export type S3ChecksumAlgorithm = v.InferOutput<typeof S3ChecksumAlgorithmSchema>

export const S3CopyObjectOperationSchema = v.pipe(
  v.partial(
    v.object({
      TargetResource: v.intersect([
        S3BucketArnStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the destination bucket Amazon Resource Name (ARN) for the batch copy operation. For example, to copy objects to a bucket named <code>destinationBucket</code>, set the <code>TargetResource</code> property to <code>arn:aws:s3:::destinationBucket</code>.',
          ),
        ),
      ]),
      CannedAccessControlList: v.intersect([
        S3CannedAccessControlListSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      AccessControlGrants: v.intersect([S3GrantListSchema, v.pipe(v.any(), v.description('<p/>'))]),
      MetadataDirective: v.intersect([
        S3MetadataDirectiveSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      ModifiedSinceConstraint: v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      NewObjectMetadata: v.intersect([
        S3ObjectMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            "If you don't provide this parameter, Amazon S3 copies all the metadata from the original objects. If you specify an empty set, the new objects will have no tags. Otherwise, Amazon S3 assigns the supplied tags to the new objects.",
          ),
        ),
      ]),
      NewObjectTagging: v.intersect([S3TagSetSchema, v.pipe(v.any(), v.description('<p/>'))]),
      RedirectLocation: v.intersect([
        NonEmptyMaxLength2048StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an optional metadata property for website redirects, <code>x-amz-website-redirect-location</code>. Allows webpage redirects if the object is accessed through a website endpoint.',
          ),
        ),
      ]),
      RequesterPays: v.intersect([BooleanSchema, v.pipe(v.any(), v.description('<p/>'))]),
      StorageClass: v.intersect([S3StorageClassSchema, v.pipe(v.any(), v.description('<p/>'))]),
      UnModifiedSinceConstraint: v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      SSEAwsKmsKeyId: v.intersect([KmsKeyArnStringSchema, v.pipe(v.any(), v.description('<p/>'))]),
      TargetKeyPrefix: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the folder prefix that you want the objects to be copied into. For example, to copy objects into a folder named <code>Folder1</code> in the destination bucket, set the <code>TargetKeyPrefix</code> property to <code>Folder1</code>.',
          ),
        ),
      ]),
      ObjectLockLegalHoldStatus: v.intersect([
        S3ObjectLockLegalHoldStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The legal hold status to be applied to all objects in the Batch Operations job.',
          ),
        ),
      ]),
      ObjectLockMode: v.intersect([
        S3ObjectLockModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The retention mode to be applied to all objects in the Batch Operations job.',
          ),
        ),
      ]),
      ObjectLockRetainUntilDate: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the applied object retention configuration expires on all objects in the Batch Operations job.',
          ),
        ),
      ]),
      BucketKeyEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether Amazon S3 should use an S3 Bucket Key for object encryption with server-side encryption using Amazon Web Services KMS (SSE-KMS). Setting this header to <code>true</code> causes Amazon S3 to use an S3 Bucket Key for object encryption with SSE-KMS.</p> <p>Specifying this header with an <i>object</i> action doesn’t affect <i>bucket-level</i> settings for S3 Bucket Key.</p>',
          ),
        ),
      ]),
      ChecksumAlgorithm: v.intersect([
        S3ChecksumAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the algorithm that you want Amazon S3 to use to create the checksum. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/CheckingObjectIntegrity.xml"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the configuration parameters for a PUT Copy object operation. S3 Batch Operations passes every object to the underlying <code>CopyObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectCOPY.html">CopyObject</a>.',
  ),
)

export type S3CopyObjectOperation = v.InferOutput<typeof S3CopyObjectOperationSchema>

export const S3ObjectOwnerSchema = v.pipe(
  v.partial(
    v.object({
      ID: v.intersect([NonEmptyMaxLength1024StringSchema, v.pipe(v.any(), v.description('<p/>'))]),
      DisplayName: v.intersect([
        NonEmptyMaxLength1024StringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type S3ObjectOwner = v.InferOutput<typeof S3ObjectOwnerSchema>

export const S3AccessControlListSchema = v.pipe(
  v.object({
    Owner: v.intersect([S3ObjectOwnerSchema, v.pipe(v.any(), v.description('<p/>'))]),
    Grants: v.optional(v.intersect([S3GrantListSchema, v.pipe(v.any(), v.description('<p/>'))])),
  }),
  v.description('<p/>'),
)

export type S3AccessControlList = v.InferOutput<typeof S3AccessControlListSchema>

export const S3AccessControlPolicySchema = v.pipe(
  v.partial(
    v.object({
      AccessControlList: v.intersect([
        S3AccessControlListSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      CannedAccessControlList: v.intersect([
        S3CannedAccessControlListSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type S3AccessControlPolicy = v.InferOutput<typeof S3AccessControlPolicySchema>

export const S3SetObjectAclOperationSchema = v.pipe(
  v.partial(
    v.object({
      AccessControlPolicy: v.intersect([
        S3AccessControlPolicySchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description(
    'Contains the configuration parameters for a PUT Object ACL operation. S3 Batch Operations passes every object to the underlying <code>PutObjectAcl</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTacl.html">PutObjectAcl</a>.',
  ),
)

export type S3SetObjectAclOperation = v.InferOutput<typeof S3SetObjectAclOperationSchema>

export const S3SetObjectTaggingOperationSchema = v.pipe(
  v.partial(
    v.object({ TagSet: v.intersect([S3TagSetSchema, v.pipe(v.any(), v.description('<p/>'))]) }),
  ),
  v.description(
    'Contains the configuration parameters for a PUT Object Tagging operation. S3 Batch Operations passes every object to the underlying <code>PutObjectTagging</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTtagging.html">PutObjectTagging</a>.',
  ),
)

export type S3SetObjectTaggingOperation = v.InferOutput<typeof S3SetObjectTaggingOperationSchema>

export const S3DeleteObjectTaggingOperationSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "Contains no configuration parameters because the DELETE Object tagging (<code>DeleteObjectTagging</code>) API operation accepts only the bucket name and key name as parameters, which are defined in the job's manifest.",
  ),
)

export type S3DeleteObjectTaggingOperation = v.InferOutput<
  typeof S3DeleteObjectTaggingOperationSchema
>

export const S3ExpirationInDaysSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type S3ExpirationInDays = v.InferOutput<typeof S3ExpirationInDaysSchema>

export const S3GlacierJobTierSchema = v.picklist(['BULK', 'STANDARD'])

export type S3GlacierJobTier = v.InferOutput<typeof S3GlacierJobTierSchema>

export const S3InitiateRestoreObjectOperationSchema = v.pipe(
  v.partial(
    v.object({
      ExpirationInDays: v.intersect([
        S3ExpirationInDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This argument specifies how long the S3 Glacier or S3 Glacier Deep Archive object remains available in Amazon S3. S3 Initiate Restore Object jobs that target S3 Glacier and S3 Glacier Deep Archive objects require <code>ExpirationInDays</code> set to 1 or greater.</p> <p>Conversely, do <i>not</i> set <code>ExpirationInDays</code> when creating S3 Initiate Restore Object jobs that target S3 Intelligent-Tiering Archive Access and Deep Archive Access tier objects. Objects in S3 Intelligent-Tiering archive access tiers are not subject to restore expiry, so specifying <code>ExpirationInDays</code> results in restore request failure.</p> <p>S3 Batch Operations jobs can operate either on S3 Glacier and S3 Glacier Deep Archive storage class objects or on S3 Intelligent-Tiering Archive Access and Deep Archive Access storage tier objects, but not both types in the same job. If you need to restore objects of both types you <i>must</i> create separate Batch Operations jobs. </p>',
          ),
        ),
      ]),
      GlacierJobTier: v.intersect([
        S3GlacierJobTierSchema,
        v.pipe(
          v.any(),
          v.description(
            'S3 Batch Operations supports <code>STANDARD</code> and <code>BULK</code> retrieval tiers, but not the <code>EXPEDITED</code> retrieval tier.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the configuration parameters for a POST Object restore job. S3 Batch Operations passes every object to the underlying <code>RestoreObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPOSTrestore.html#RESTObjectPOSTrestore-restore-request">RestoreObject</a>.',
  ),
)

export type S3InitiateRestoreObjectOperation = v.InferOutput<
  typeof S3InitiateRestoreObjectOperationSchema
>

export const S3ObjectLockLegalHoldSchema = v.pipe(
  v.object({
    Status: v.intersect([
      S3ObjectLockLegalHoldStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Object Lock legal hold status to be applied to all objects in the Batch Operations job.',
        ),
      ),
    ]),
  }),
  v.description(
    'Whether S3 Object Lock legal hold will be applied to objects in an S3 Batch Operations job.',
  ),
)

export type S3ObjectLockLegalHold = v.InferOutput<typeof S3ObjectLockLegalHoldSchema>

export const S3SetObjectLegalHoldOperationSchema = v.pipe(
  v.object({
    LegalHold: v.intersect([
      S3ObjectLockLegalHoldSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the Object Lock legal hold status to be applied to all objects in the Batch Operations job.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains the configuration for an S3 Object Lock legal hold operation that an S3 Batch Operations job passes to every object to the underlying <code>PutObjectLegalHold</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-legal-hold.html">Using S3 Object Lock legal hold with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type S3SetObjectLegalHoldOperation = v.InferOutput<
  typeof S3SetObjectLegalHoldOperationSchema
>

export const S3ObjectLockRetentionModeSchema = v.picklist(['COMPLIANCE', 'GOVERNANCE'])

export type S3ObjectLockRetentionMode = v.InferOutput<typeof S3ObjectLockRetentionModeSchema>

export const S3RetentionSchema = v.pipe(
  v.partial(
    v.object({
      RetainUntilDate: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the applied Object Lock retention will expire on all objects set by the Batch Operations job.',
          ),
        ),
      ]),
      Mode: v.intersect([
        S3ObjectLockRetentionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Object Lock retention mode to be applied to all objects in the Batch Operations job.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the S3 Object Lock retention mode to be applied to all objects in the S3 Batch Operations job. If you don\'t provide <code>Mode</code> and <code>RetainUntilDate</code> data types in your operation, you will remove the retention from your objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type S3Retention = v.InferOutput<typeof S3RetentionSchema>

export const S3SetObjectRetentionOperationSchema = v.pipe(
  v.object({
    BypassGovernanceRetention: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if the action should be applied to objects in the Batch Operations job even if they have Object Lock <code> GOVERNANCE</code> type in place.',
          ),
        ),
      ]),
    ),
    Retention: v.intersect([
      S3RetentionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the Object Lock retention mode to be applied to all objects in the Batch Operations job. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains the configuration parameters for the Object Lock retention action for an S3 Batch Operations job. Batch Operations passes every object to the underlying <code>PutObjectRetention</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type S3SetObjectRetentionOperation = v.InferOutput<
  typeof S3SetObjectRetentionOperationSchema
>

export const S3ReplicateObjectOperationSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
  ),
)

export type S3ReplicateObjectOperation = v.InferOutput<typeof S3ReplicateObjectOperationSchema>

export const JobReportFormatSchema = v.literal('Report_CSV_20180820')

export type JobReportFormat = v.InferOutput<typeof JobReportFormatSchema>

export const ReportPrefixStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type ReportPrefixString = v.InferOutput<typeof ReportPrefixStringSchema>

export const JobReportScopeSchema = v.picklist(['AllTasks', 'FailedTasksOnly'])

export type JobReportScope = v.InferOutput<typeof JobReportScopeSchema>

export const JobManifestFormatSchema = v.picklist([
  'S3BatchOperations_CSV_20180820',
  'S3InventoryReport_CSV_20161130',
])

export type JobManifestFormat = v.InferOutput<typeof JobManifestFormatSchema>

export const JobManifestFieldNameSchema = v.picklist(['Ignore', 'Bucket', 'Key', 'VersionId'])

export type JobManifestFieldName = v.InferOutput<typeof JobManifestFieldNameSchema>

export const JobManifestFieldListSchema = v.array(JobManifestFieldNameSchema)

export type JobManifestFieldList = v.InferOutput<typeof JobManifestFieldListSchema>

export const JobManifestSpecSchema = v.pipe(
  v.object({
    Format: v.intersect([
      JobManifestFormatSchema,
      v.pipe(
        v.any(),
        v.description('Indicates which of the available formats the specified manifest uses.'),
      ),
    ]),
    Fields: v.optional(
      v.intersect([
        JobManifestFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the specified manifest object is in the <code>S3BatchOperations_CSV_20180820</code> format, this element describes which columns contain the required data.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the format of a manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.',
  ),
)

export type JobManifestSpec = v.InferOutput<typeof JobManifestSpecSchema>

export const S3KeyArnStringSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]+:s3:.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2000),
)

export type S3KeyArnString = v.InferOutput<typeof S3KeyArnStringSchema>

export const S3ObjectVersionIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))

export type S3ObjectVersionId = v.InferOutput<typeof S3ObjectVersionIdSchema>

export const JobManifestLocationSchema = v.pipe(
  v.object({
    ObjectArn: v.intersect([
      S3KeyArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) for a manifest object.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
        ),
      ),
    ]),
    ObjectVersionId: v.optional(
      v.intersect([
        S3ObjectVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The optional version ID to identify a specific version of the manifest object.',
          ),
        ),
      ]),
    ),
    ETag: v.intersect([
      NonEmptyMaxLength1024StringSchema,
      v.pipe(v.any(), v.description('The ETag for the specified manifest object.')),
    ]),
  }),
  v.description('Contains the information required to locate a manifest object.'),
)

export type JobManifestLocation = v.InferOutput<typeof JobManifestLocationSchema>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ManifestPrefixStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type ManifestPrefixString = v.InferOutput<typeof ManifestPrefixStringSchema>

export const SSES3EncryptionSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Configuration for the use of SSE-S3 to encrypt generated manifest objects.'),
)

export type SSES3Encryption = v.InferOutput<typeof SSES3EncryptionSchema>

export const SSEKMSEncryptionSchema = v.pipe(
  v.object({
    KeyId: v.intersect([
      KmsKeyArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the ID of the Amazon Web Services Key Management Service (Amazon Web Services KMS) symmetric encryption customer managed key to use for encrypting generated manifest objects.',
        ),
      ),
    ]),
  }),
  v.description('Configuration for the use of SSE-KMS to encrypt generated manifest objects.'),
)

export type SSEKMSEncryption = v.InferOutput<typeof SSEKMSEncryptionSchema>

export const GeneratedManifestEncryptionSchema = v.pipe(
  v.partial(
    v.object({
      SSES3: v.intersect([
        SSES3EncryptionSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the use of SSE-S3 to encrypt generated manifest objects.'),
        ),
      ]),
      SSEKMS: v.intersect([
        SSEKMSEncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration details on how SSE-KMS is used to encrypt generated manifest objects.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The encryption configuration to use when storing the generated manifest.'),
)

export type GeneratedManifestEncryption = v.InferOutput<typeof GeneratedManifestEncryptionSchema>

export const GeneratedManifestFormatSchema = v.literal('S3InventoryReport_CSV_20211130')

export type GeneratedManifestFormat = v.InferOutput<typeof GeneratedManifestFormatSchema>

export const S3ManifestOutputLocationSchema = v.pipe(
  v.object({
    ExpectedManifestBucketOwner: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Account ID that owns the bucket the generated manifest is written to.',
          ),
        ),
      ]),
    ),
    Bucket: v.intersect([
      S3BucketArnStringSchema,
      v.pipe(v.any(), v.description('The bucket ARN the generated manifest should be written to.')),
    ]),
    ManifestPrefix: v.optional(
      v.intersect([
        ManifestPrefixStringSchema,
        v.pipe(
          v.any(),
          v.description('Prefix identifying one or more objects to which the manifest applies.'),
        ),
      ]),
    ),
    ManifestEncryption: v.optional(
      v.intersect([
        GeneratedManifestEncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies what encryption should be used when the generated manifest objects are written.',
          ),
        ),
      ]),
    ),
    ManifestFormat: v.intersect([
      GeneratedManifestFormatSchema,
      v.pipe(v.any(), v.description('The format of the generated manifest.')),
    ]),
  }),
  v.description('Location details for where the generated manifest should be written.'),
)

export type S3ManifestOutputLocation = v.InferOutput<typeof S3ManifestOutputLocationSchema>

export const ObjectCreationTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ObjectCreationTime = v.InferOutput<typeof ObjectCreationTimeSchema>

export const ReplicationStatusSchema = v.picklist(['COMPLETED', 'FAILED', 'REPLICA', 'NONE'])

export type ReplicationStatus = v.InferOutput<typeof ReplicationStatusSchema>

export const ReplicationStatusFilterListSchema = v.array(ReplicationStatusSchema)

export type ReplicationStatusFilterList = v.InferOutput<typeof ReplicationStatusFilterListSchema>

export const JobManifestGeneratorFilterSchema = v.pipe(
  v.partial(
    v.object({
      EligibleForReplication: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Include objects in the generated manifest only if they are eligible for replication according to the Replication configuration on the source bucket.',
          ),
        ),
      ]),
      CreatedAfter: v.intersect([
        ObjectCreationTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If provided, the generated manifest should include only source bucket objects that were created after this time.',
          ),
        ),
      ]),
      CreatedBefore: v.intersect([
        ObjectCreationTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If provided, the generated manifest should include only source bucket objects that were created before this time.',
          ),
        ),
      ]),
      ObjectReplicationStatuses: v.intersect([
        ReplicationStatusFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If provided, the generated manifest should include only source bucket objects that have one of the specified Replication statuses.',
          ),
        ),
      ]),
    }),
  ),
  v.description("The filter used to describe a set of objects for the job's manifest."),
)

export type JobManifestGeneratorFilter = v.InferOutput<typeof JobManifestGeneratorFilterSchema>

export const S3JobManifestGeneratorSchema = v.pipe(
  v.object({
    ExpectedBucketOwner: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that owns the bucket the generated manifest is written to. If provided the generated manifest bucket's owner Amazon Web Services account ID must match this value, else the job fails.",
          ),
        ),
      ]),
    ),
    SourceBucket: v.intersect([
      S3BucketArnStringSchema,
      v.pipe(v.any(), v.description('The source bucket used by the ManifestGenerator.')),
    ]),
    ManifestOutputLocation: v.optional(
      v.intersect([
        S3ManifestOutputLocationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the location the generated manifest will be written to.'),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        JobManifestGeneratorFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies rules the S3JobManifestGenerator should use to use to decide whether an object in the source bucket should or should not be included in the generated job manifest.',
          ),
        ),
      ]),
    ),
    EnableManifestOutput: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Determines whether or not to write the job's generated manifest to a bucket.",
        ),
      ),
    ]),
  }),
  v.description('The container for the service that will create the S3 manifest.'),
)

export type S3JobManifestGenerator = v.InferOutput<typeof S3JobManifestGeneratorSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const IdempotencyExceptionSchema = v.any()

export type IdempotencyException = v.InferOutput<typeof IdempotencyExceptionSchema>

export const InternalServiceExceptionSchema = v.any()

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const AsyncRequestTokenARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:.+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type AsyncRequestTokenARN = v.InferOutput<typeof AsyncRequestTokenARNSchema>

export const CreateMultiRegionAccessPointResultSchema = v.partial(
  v.object({
    RequestTokenARN: v.intersect([
      AsyncRequestTokenARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        ),
      ),
    ]),
  }),
)

export type CreateMultiRegionAccessPointResult = v.InferOutput<
  typeof CreateMultiRegionAccessPointResultSchema
>

export const MultiRegionAccessPointNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/),
  v.maxCodePoints(50),
)

export type MultiRegionAccessPointName = v.InferOutput<typeof MultiRegionAccessPointNameSchema>

export const PublicAccessBlockConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BlockPublicAcls: v.intersect([
        SettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether Amazon S3 should block public access control lists (ACLs) for buckets in this account. Setting this element to <code>TRUE</code> causes the following behavior:</p> <ul> <li> <p> <code>PutBucketAcl</code> and <code>PutObjectAcl</code> calls fail if the specified ACL is public.</p> </li> <li> <p>PUT Object calls fail if the request includes a public ACL.</p> </li> <li> <p>PUT Bucket calls fail if the request includes a public ACL.</p> </li> </ul> <p>Enabling this setting doesn't affect existing policies or ACLs.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
          ),
        ),
      ]),
      IgnorePublicAcls: v.intersect([
        SettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether Amazon S3 should ignore public ACLs for buckets in this account. Setting this element to <code>TRUE</code> causes Amazon S3 to ignore all public ACLs on buckets in this account and any objects that they contain. </p> <p>Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
          ),
        ),
      ]),
      BlockPublicPolicy: v.intersect([
        SettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether Amazon S3 should block public bucket policies for buckets in this account. Setting this element to <code>TRUE</code> causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. </p> <p>Enabling this setting doesn't affect existing bucket policies.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
          ),
        ),
      ]),
      RestrictPublicBuckets: v.intersect([
        SettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether Amazon S3 should restrict public bucket policies for buckets in this account. Setting this element to <code>TRUE</code> restricts access to buckets with public policies to only Amazon Web Service principals and authorized users within this account.</p> <p>Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 account. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.</p> <p>This data type is not supported for Amazon S3 on Outposts.</p>',
  ),
)

export type PublicAccessBlockConfiguration = v.InferOutput<
  typeof PublicAccessBlockConfigurationSchema
>

export const BucketNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255))

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const RegionSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description('The name of the associated bucket for the Region.')),
    ]),
    BucketAccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that owns the Amazon S3 bucket that's associated with this Multi-Region Access Point.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A Region that supports a Multi-Region Access Point as well as the associated bucket for the Region.',
  ),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const RegionCreationListSchema = v.array(v.intersect([RegionSchema, v.any()]))

export type RegionCreationList = v.InferOutput<typeof RegionCreationListSchema>

export const DeleteJobTaggingResultSchema = v.partial(v.object({}))

export type DeleteJobTaggingResult = v.InferOutput<typeof DeleteJobTaggingResultSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const DeleteMultiRegionAccessPointResultSchema = v.partial(
  v.object({
    RequestTokenARN: v.intersect([
      AsyncRequestTokenARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        ),
      ),
    ]),
  }),
)

export type DeleteMultiRegionAccessPointResult = v.InferOutput<
  typeof DeleteMultiRegionAccessPointResultSchema
>

export const DeleteStorageLensConfigurationTaggingResultSchema = v.partial(v.object({}))

export type DeleteStorageLensConfigurationTaggingResult = v.InferOutput<
  typeof DeleteStorageLensConfigurationTaggingResultSchema
>

export const ConfirmationRequiredSchema = v.boolean()

export type ConfirmationRequired = v.InferOutput<typeof ConfirmationRequiredSchema>

export const NonEmptyMaxLength256StringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type NonEmptyMaxLength256String = v.InferOutput<typeof NonEmptyMaxLength256StringSchema>

export const JobArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]+:s3:[a-zA-Z0-9\-]+:\d{12}:job\/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type JobArn = v.InferOutput<typeof JobArnSchema>

export const JobStatusSchema = v.picklist([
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

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobManifestSchema = v.pipe(
  v.object({
    Spec: v.intersect([
      JobManifestSpecSchema,
      v.pipe(
        v.any(),
        v.description(
          "Describes the format of the specified job's manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.",
        ),
      ),
    ]),
    Location: v.intersect([
      JobManifestLocationSchema,
      v.pipe(
        v.any(),
        v.description("Contains the information required to locate the specified job's manifest."),
      ),
    ]),
  }),
  v.description("Contains the configuration information for a job's manifest."),
)

export type JobManifest = v.InferOutput<typeof JobManifestSchema>

export const JobOperationSchema = v.pipe(
  v.partial(
    v.object({
      LambdaInvoke: v.intersect([
        LambdaInvokeOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Directs the specified job to invoke an Lambda function on every object in the manifest.',
          ),
        ),
      ]),
      S3PutObjectCopy: v.intersect([
        S3CopyObjectOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Directs the specified job to run a PUT Copy object call on every object in the manifest.',
          ),
        ),
      ]),
      S3PutObjectAcl: v.intersect([
        S3SetObjectAclOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Directs the specified job to run a <code>PutObjectAcl</code> call on every object in the manifest.',
          ),
        ),
      ]),
      S3PutObjectTagging: v.intersect([
        S3SetObjectTaggingOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Directs the specified job to run a PUT Object tagging call on every object in the manifest.',
          ),
        ),
      ]),
      S3DeleteObjectTagging: v.intersect([
        S3DeleteObjectTaggingOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Directs the specified job to execute a DELETE Object tagging call on every object in the manifest.',
          ),
        ),
      ]),
      S3InitiateRestoreObject: v.intersect([
        S3InitiateRestoreObjectOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Directs the specified job to initiate restore requests for every archived object in the manifest.',
          ),
        ),
      ]),
      S3PutObjectLegalHold: S3SetObjectLegalHoldOperationSchema,
      S3PutObjectRetention: S3SetObjectRetentionOperationSchema,
      S3ReplicateObject: v.intersect([
        S3ReplicateObjectOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The operation that you want this job to perform on every object listed in the manifest. For more information about the available operations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-operations.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type JobOperation = v.InferOutput<typeof JobOperationSchema>

export const JobPrioritySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(2147483647),
)

export type JobPriority = v.InferOutput<typeof JobPrioritySchema>

export const JobTotalNumberOfTasksSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type JobTotalNumberOfTasks = v.InferOutput<typeof JobTotalNumberOfTasksSchema>

export const JobNumberOfTasksSucceededSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type JobNumberOfTasksSucceeded = v.InferOutput<typeof JobNumberOfTasksSucceededSchema>

export const JobNumberOfTasksFailedSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type JobNumberOfTasksFailed = v.InferOutput<typeof JobNumberOfTasksFailedSchema>

export const JobTimeInStateSecondsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type JobTimeInStateSeconds = v.InferOutput<typeof JobTimeInStateSecondsSchema>

export const JobTimersSchema = v.pipe(
  v.partial(
    v.object({
      ElapsedTimeInActiveSeconds: v.intersect([
        JobTimeInStateSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the elapsed time in seconds the job has been in the Active job state.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides timing details for the job.'),
)

export type JobTimers = v.InferOutput<typeof JobTimersSchema>

export const JobProgressSummarySchema = v.pipe(
  v.partial(
    v.object({
      TotalNumberOfTasks: v.intersect([
        JobTotalNumberOfTasksSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      NumberOfTasksSucceeded: v.intersect([
        JobNumberOfTasksSucceededSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      NumberOfTasksFailed: v.intersect([
        JobNumberOfTasksFailedSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      Timers: v.intersect([
        JobTimersSchema,
        v.pipe(v.any(), v.description("The JobTimers attribute of a job's progress summary.")),
      ]),
    }),
  ),
  v.description(
    'Describes the total number of tasks that the specified job has started, the number of tasks that succeeded, and the number of tasks that failed.',
  ),
)

export type JobProgressSummary = v.InferOutput<typeof JobProgressSummarySchema>

export const JobStatusUpdateReasonSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type JobStatusUpdateReason = v.InferOutput<typeof JobStatusUpdateReasonSchema>

export const JobFailureCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type JobFailureCode = v.InferOutput<typeof JobFailureCodeSchema>

export const JobFailureReasonSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type JobFailureReason = v.InferOutput<typeof JobFailureReasonSchema>

export const JobFailureSchema = v.pipe(
  v.partial(
    v.object({
      FailureCode: v.intersect([
        JobFailureCodeSchema,
        v.pipe(v.any(), v.description('The failure code, if any, for the specified job.')),
      ]),
      FailureReason: v.intersect([
        JobFailureReasonSchema,
        v.pipe(v.any(), v.description('The failure reason, if any, for the specified job.')),
      ]),
    }),
  ),
  v.description('If this job failed, this element indicates why the job failed.'),
)

export type JobFailure = v.InferOutput<typeof JobFailureSchema>

export const JobFailureListSchema = v.array(JobFailureSchema)

export type JobFailureList = v.InferOutput<typeof JobFailureListSchema>

export const JobReportSchema = v.pipe(
  v.object({
    Bucket: v.optional(
      v.intersect([
        S3BucketArnStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the bucket where specified job-completion report will be stored.',
          ),
        ),
      ]),
    ),
    Format: v.optional(
      v.intersect([
        JobReportFormatSchema,
        v.pipe(v.any(), v.description('The format of the specified job-completion report.')),
      ]),
    ),
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Indicates whether the specified job will generate a job-completion report.'),
      ),
    ]),
    Prefix: v.optional(
      v.intersect([
        ReportPrefixStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional prefix to describe where in the specified bucket the job-completion report will be stored. Amazon S3 stores the job-completion report at <code>&lt;prefix&gt;/job-&lt;job-id&gt;/report.json</code>.',
          ),
        ),
      ]),
    ),
    ReportScope: v.optional(
      v.intersect([
        JobReportScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the job-completion report will include details of all tasks or only failed tasks.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the configuration parameters for a job-completion report.'),
)

export type JobReport = v.InferOutput<typeof JobReportSchema>

export const JobCreationTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type JobCreationTime = v.InferOutput<typeof JobCreationTimeSchema>

export const JobTerminationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type JobTerminationDate = v.InferOutput<typeof JobTerminationDateSchema>

export const IAMRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]+:iam::\d{12}:role\/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type IAMRoleArn = v.InferOutput<typeof IAMRoleArnSchema>

export const SuspendedDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type SuspendedDate = v.InferOutput<typeof SuspendedDateSchema>

export const SuspendedCauseSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type SuspendedCause = v.InferOutput<typeof SuspendedCauseSchema>

export const JobManifestGeneratorSchema = v.pipe(
  v.partial(
    v.object({
      S3JobManifestGenerator: v.intersect([
        S3JobManifestGeneratorSchema,
        v.pipe(v.any(), v.description("The S3 job ManifestGenerator's configuration details.")),
      ]),
    }),
  ),
  v.description("Configures the type of the job's ManifestGenerator."),
)

export type JobManifestGenerator = v.InferOutput<typeof JobManifestGeneratorSchema>

export const S3GeneratedManifestDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      Format: v.intersect([
        GeneratedManifestFormatSchema,
        v.pipe(v.any(), v.description('The format of the generated manifest.')),
      ]),
      Location: JobManifestLocationSchema,
    }),
  ),
  v.description(
    "Describes the specified job's generated manifest. Batch Operations jobs created with a ManifestGenerator populate details of this descriptor after execution of the ManifestGenerator.",
  ),
)

export type S3GeneratedManifestDescriptor = v.InferOutput<
  typeof S3GeneratedManifestDescriptorSchema
>

export const JobDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The ID for the specified job.')),
      ]),
      ConfirmationRequired: v.intersect([
        ConfirmationRequiredSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether confirmation is required before Amazon S3 begins running the specified job. Confirmation is required only for jobs created through the Amazon S3 console.',
          ),
        ),
      ]),
      Description: v.intersect([
        NonEmptyMaxLength256StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The description for this job, if one was provided in this job's <code>Create Job</code> request.",
          ),
        ),
      ]),
      JobArn: v.intersect([
        JobArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for this job.')),
      ]),
      Status: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the specified job.')),
      ]),
      Manifest: v.intersect([
        JobManifestSchema,
        v.pipe(
          v.any(),
          v.description("The configuration information for the specified job's manifest object."),
        ),
      ]),
      Operation: v.intersect([
        JobOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operation that the specified job is configured to run on the objects listed in the manifest.',
          ),
        ),
      ]),
      Priority: v.intersect([
        JobPrioritySchema,
        v.pipe(v.any(), v.description('The priority of the specified job.')),
      ]),
      ProgressSummary: v.intersect([
        JobProgressSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the total number of tasks that the specified job has run, the number of tasks that succeeded, and the number of tasks that failed.',
          ),
        ),
      ]),
      StatusUpdateReason: v.intersect([
        JobStatusUpdateReasonSchema,
        v.pipe(v.any(), v.description('The reason for updating the job.')),
      ]),
      FailureReasons: v.intersect([
        JobFailureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the specified job failed, this field contains information describing the failure.',
          ),
        ),
      ]),
      Report: v.intersect([
        JobReportSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the configuration information for the job-completion report if you requested one in the <code>Create Job</code> request.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        JobCreationTimeSchema,
        v.pipe(v.any(), v.description('A timestamp indicating when this job was created.')),
      ]),
      TerminationDate: v.intersect([
        JobTerminationDateSchema,
        v.pipe(
          v.any(),
          v.description(
            "A timestamp indicating when this job terminated. A job's termination date is the date and time when it succeeded, failed, or was canceled.",
          ),
        ),
      ]),
      RoleArn: v.intersect([
        IAMRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the Identity and Access Management (IAM) role assigned to run the tasks for this job.',
          ),
        ),
      ]),
      SuspendedDate: v.intersect([
        SuspendedDateSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when this job was suspended, if it has been suspended.'),
        ),
      ]),
      SuspendedCause: v.intersect([
        SuspendedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason why the specified job was suspended. A job is only suspended if you create it through the Amazon S3 console. When you create the job, it enters the <code>Suspended</code> state to await confirmation before running. After you confirm the job, it automatically exits the <code>Suspended</code> state.',
          ),
        ),
      ]),
      ManifestGenerator: v.intersect([
        JobManifestGeneratorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The manifest generator that was used to generate a job manifest for this job.',
          ),
        ),
      ]),
      GeneratedManifestDescriptor: v.intersect([
        S3GeneratedManifestDescriptorSchema,
        v.pipe(
          v.any(),
          v.description(
            "The attribute of the JobDescriptor containing details about the job's generated manifest.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A container element for the job configuration and status information returned by a <code>Describe Job</code> request.',
  ),
)

export type JobDescriptor = v.InferOutput<typeof JobDescriptorSchema>

export const DescribeJobResultSchema = v.partial(
  v.object({
    Job: v.intersect([
      JobDescriptorSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the configuration parameters and status for the job specified in the <code>Describe Job</code> request.',
        ),
      ),
    ]),
  }),
)

export type DescribeJobResult = v.InferOutput<typeof DescribeJobResultSchema>

export const AsyncCreationTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type AsyncCreationTimestamp = v.InferOutput<typeof AsyncCreationTimestampSchema>

export const AsyncOperationNameSchema = v.picklist([
  'CreateMultiRegionAccessPoint',
  'DeleteMultiRegionAccessPoint',
  'PutMultiRegionAccessPointPolicy',
])

export type AsyncOperationName = v.InferOutput<typeof AsyncOperationNameSchema>

export const CreateMultiRegionAccessPointInputSchema = v.pipe(
  v.object({
    Name: v.intersect([
      MultiRegionAccessPointNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Multi-Region Access Point associated with this request.'),
      ),
    ]),
    PublicAccessBlock: v.optional(PublicAccessBlockConfigurationSchema),
    Regions: v.intersect([
      RegionCreationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The buckets in different Regions that are associated with the Multi-Region Access Point.',
        ),
      ),
    ]),
  }),
  v.description(
    'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request. ',
  ),
)

export type CreateMultiRegionAccessPointInput = v.InferOutput<
  typeof CreateMultiRegionAccessPointInputSchema
>

export const DeleteMultiRegionAccessPointInputSchema = v.pipe(
  v.object({
    Name: v.intersect([
      MultiRegionAccessPointNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Multi-Region Access Point associated with this request.'),
      ),
    ]),
  }),
  v.description(
    'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
  ),
)

export type DeleteMultiRegionAccessPointInput = v.InferOutput<
  typeof DeleteMultiRegionAccessPointInputSchema
>

export const PolicySchema = v.string()

export type Policy = v.InferOutput<typeof PolicySchema>

export const PutMultiRegionAccessPointPolicyInputSchema = v.pipe(
  v.object({
    Name: v.intersect([
      MultiRegionAccessPointNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Multi-Region Access Point associated with the request.'),
      ),
    ]),
    Policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description('The policy details for the <code>PutMultiRegionAccessPoint</code> request.'),
      ),
    ]),
  }),
  v.description(
    'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
  ),
)

export type PutMultiRegionAccessPointPolicyInput = v.InferOutput<
  typeof PutMultiRegionAccessPointPolicyInputSchema
>

export const AsyncRequestParametersSchema = v.pipe(
  v.partial(
    v.object({
      CreateMultiRegionAccessPointRequest: v.intersect([
        CreateMultiRegionAccessPointInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request.',
          ),
        ),
      ]),
      DeleteMultiRegionAccessPointRequest: v.intersect([
        DeleteMultiRegionAccessPointInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
          ),
        ),
      ]),
      PutMultiRegionAccessPointPolicyRequest: v.intersect([
        PutMultiRegionAccessPointPolicyInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for the request parameters associated with an asynchronous request.'),
)

export type AsyncRequestParameters = v.InferOutput<typeof AsyncRequestParametersSchema>

export const AsyncRequestStatusSchema = v.string()

export type AsyncRequestStatus = v.InferOutput<typeof AsyncRequestStatusSchema>

export const RegionNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type RegionName = v.InferOutput<typeof RegionNameSchema>

export const MultiRegionAccessPointRegionalResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The name of the Region in the Multi-Region Access Point.')),
      ]),
      RequestStatus: v.intersect([
        AsyncRequestStatusSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the Multi-Region Access Point in this Region.'),
        ),
      ]),
    }),
  ),
  v.description('Status information for a single Multi-Region Access Point Region.'),
)

export type MultiRegionAccessPointRegionalResponse = v.InferOutput<
  typeof MultiRegionAccessPointRegionalResponseSchema
>

export const MultiRegionAccessPointRegionalResponseListSchema = v.array(
  v.intersect([MultiRegionAccessPointRegionalResponseSchema, v.any()]),
)

export type MultiRegionAccessPointRegionalResponseList = v.InferOutput<
  typeof MultiRegionAccessPointRegionalResponseListSchema
>

export const MultiRegionAccessPointsAsyncResponseSchema = v.pipe(
  v.partial(
    v.object({
      Regions: v.intersect([
        MultiRegionAccessPointRegionalResponseListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of status information for the different Regions that a Multi-Region Access Point supports.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The Multi-Region Access Point details that are returned when querying about an asynchronous request.',
  ),
)

export type MultiRegionAccessPointsAsyncResponse = v.InferOutput<
  typeof MultiRegionAccessPointsAsyncResponseSchema
>

export const AsyncErrorDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        MaxLength1024StringSchema,
        v.pipe(v.any(), v.description('A string that uniquely identifies the error condition.')),
      ]),
      Message: v.intersect([
        MaxLength1024StringSchema,
        v.pipe(v.any(), v.description('A generic description of the error condition in English.')),
      ]),
      Resource: v.intersect([
        MaxLength1024StringSchema,
        v.pipe(v.any(), v.description('The identifier of the resource associated with the error.')),
      ]),
      RequestId: v.intersect([
        MaxLength1024StringSchema,
        v.pipe(v.any(), v.description('The ID of the request associated with the error.')),
      ]),
    }),
  ),
  v.description('Error details for the failed asynchronous operation.'),
)

export type AsyncErrorDetails = v.InferOutput<typeof AsyncErrorDetailsSchema>

export const AsyncResponseDetailsSchema = v.pipe(
  v.partial(
    v.object({
      MultiRegionAccessPointDetails: v.intersect([
        MultiRegionAccessPointsAsyncResponseSchema,
        v.pipe(v.any(), v.description('The details for the Multi-Region Access Point.')),
      ]),
      ErrorDetails: v.intersect([
        AsyncErrorDetailsSchema,
        v.pipe(v.any(), v.description('Error details for an asynchronous request.')),
      ]),
    }),
  ),
  v.description(
    'A container for the response details that are returned when querying about an asynchronous request.',
  ),
)

export type AsyncResponseDetails = v.InferOutput<typeof AsyncResponseDetailsSchema>

export const AsyncOperationSchema = v.pipe(
  v.partial(
    v.object({
      CreationTime: v.intersect([
        AsyncCreationTimestampSchema,
        v.pipe(v.any(), v.description('The time that the request was sent to the service.')),
      ]),
      Operation: v.intersect([
        AsyncOperationNameSchema,
        v.pipe(v.any(), v.description('The specific operation for the asynchronous request.')),
      ]),
      RequestTokenARN: v.intersect([
        AsyncRequestTokenARNSchema,
        v.pipe(v.any(), v.description('The request token associated with the request.')),
      ]),
      RequestParameters: v.intersect([
        AsyncRequestParametersSchema,
        v.pipe(v.any(), v.description('The parameters associated with the request.')),
      ]),
      RequestStatus: v.intersect([
        AsyncRequestStatusSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
      ResponseDetails: v.intersect([
        AsyncResponseDetailsSchema,
        v.pipe(v.any(), v.description('The details of the response.')),
      ]),
    }),
  ),
  v.description('A container for the information about an asynchronous operation.'),
)

export type AsyncOperation = v.InferOutput<typeof AsyncOperationSchema>

export const DescribeMultiRegionAccessPointOperationResultSchema = v.partial(
  v.object({
    AsyncOperation: v.intersect([
      AsyncOperationSchema,
      v.pipe(
        v.any(),
        v.description('A container element containing the details of the asynchronous operation.'),
      ),
    ]),
  }),
)

export type DescribeMultiRegionAccessPointOperationResult = v.InferOutput<
  typeof DescribeMultiRegionAccessPointOperationResultSchema
>

export const AccessPointNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255))

export type AccessPointName = v.InferOutput<typeof AccessPointNameSchema>

export const NetworkOriginSchema = v.picklist(['Internet', 'VPC'])

export type NetworkOrigin = v.InferOutput<typeof NetworkOriginSchema>

export const VpcConfigurationSchema = v.pipe(
  v.object({
    VpcId: v.intersect([
      VpcIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this field is specified, this access point will only allow connections from the specified VPC ID.',
        ),
      ),
    ]),
  }),
  v.description('The virtual private cloud (VPC) configuration for an access point.'),
)

export type VpcConfiguration = v.InferOutput<typeof VpcConfigurationSchema>

export const CreationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationDate = v.InferOutput<typeof CreationDateSchema>

export const EndpointsSchema = v.record(v.string(), NonEmptyMaxLength1024StringSchema)

export type Endpoints = v.InferOutput<typeof EndpointsSchema>

export const GetAccessPointResultSchema = v.partial(
  v.object({
    Name: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the specified access point.')),
    ]),
    Bucket: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the bucket associated with the specified access point.'),
      ),
    ]),
    NetworkOrigin: v.intersect([
      NetworkOriginSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates whether this access point allows access from the public internet. If <code>VpcConfiguration</code> is specified for this access point, then <code>NetworkOrigin</code> is <code>VPC</code>, and the access point doesn't allow access from the public internet. Otherwise, <code>NetworkOrigin</code> is <code>Internet</code>, and the access point allows access from the public internet, subject to the access point and bucket access policies.</p> <p>This will always be true for an Amazon S3 on Outposts access point</p>",
        ),
      ),
    ]),
    VpcConfiguration: v.intersect([
      VpcConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains the virtual private cloud (VPC) configuration for the specified access point.</p> <note> <p>This element is empty if this access point is an Amazon S3 on Outposts access point that is used by other Amazon Web Services.</p> </note>',
        ),
      ),
    ]),
    PublicAccessBlockConfiguration: PublicAccessBlockConfigurationSchema,
    CreationDate: v.intersect([
      CreationDateSchema,
      v.pipe(
        v.any(),
        v.description('The date and time when the specified access point was created.'),
      ),
    ]),
    Alias: v.intersect([
      AliasSchema,
      v.pipe(v.any(), v.description('The name or alias of the access point.')),
    ]),
    AccessPointArn: v.intersect([
      S3AccessPointArnSchema,
      v.pipe(v.any(), v.description('The ARN of the access point.')),
    ]),
    Endpoints: v.intersect([
      EndpointsSchema,
      v.pipe(v.any(), v.description('The VPC endpoint for the access point.')),
    ]),
    BucketAccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
        ),
      ),
    ]),
  }),
)

export type GetAccessPointResult = v.InferOutput<typeof GetAccessPointResultSchema>

export const ObjectLambdaConfigurationSchema = v.pipe(
  v.object({
    SupportingAccessPoint: v.intersect([
      ObjectLambdaSupportingAccessPointArnSchema,
      v.pipe(
        v.any(),
        v.description('Standard access point associated with the Object Lambda Access Point.'),
      ),
    ]),
    CloudWatchMetricsEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A container for whether the CloudWatch metrics configuration is enabled.'),
        ),
      ]),
    ),
    AllowedFeatures: v.optional(
      v.intersect([
        ObjectLambdaAllowedFeaturesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for allowed features. Valid inputs are <code>GetObject-Range</code>, <code>GetObject-PartNumber</code>, <code>HeadObject-Range</code>, and <code>HeadObject-PartNumber</code>.',
          ),
        ),
      ]),
    ),
    TransformationConfigurations: v.intersect([
      ObjectLambdaTransformationConfigurationsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for transformation configurations for an Object Lambda Access Point.',
        ),
      ),
    ]),
  }),
  v.description('A configuration used when creating an Object Lambda Access Point.'),
)

export type ObjectLambdaConfiguration = v.InferOutput<typeof ObjectLambdaConfigurationSchema>

export const GetAccessPointConfigurationForObjectLambdaResultSchema = v.partial(
  v.object({
    Configuration: v.intersect([
      ObjectLambdaConfigurationSchema,
      v.pipe(v.any(), v.description('Object Lambda Access Point configuration document.')),
    ]),
  }),
)

export type GetAccessPointConfigurationForObjectLambdaResult = v.InferOutput<
  typeof GetAccessPointConfigurationForObjectLambdaResultSchema
>

export const ObjectLambdaAccessPointNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
  v.minCodePoints(3),
  v.maxCodePoints(45),
)

export type ObjectLambdaAccessPointName = v.InferOutput<typeof ObjectLambdaAccessPointNameSchema>

export const GetAccessPointForObjectLambdaResultSchema = v.partial(
  v.object({
    Name: v.intersect([
      ObjectLambdaAccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the Object Lambda Access Point.')),
    ]),
    PublicAccessBlockConfiguration: v.intersect([
      PublicAccessBlockConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration to block all public access. This setting is turned on and can not be edited. ',
        ),
      ),
    ]),
    CreationDate: v.intersect([
      CreationDateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when the specified Object Lambda Access Point was created.',
        ),
      ),
    ]),
    Alias: v.intersect([
      ObjectLambdaAccessPointAliasSchema,
      v.pipe(v.any(), v.description('The alias of the Object Lambda Access Point.')),
    ]),
  }),
)

export type GetAccessPointForObjectLambdaResult = v.InferOutput<
  typeof GetAccessPointForObjectLambdaResultSchema
>

export const GetAccessPointPolicyResultSchema = v.partial(
  v.object({
    Policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description('The access point policy associated with the specified access point.'),
      ),
    ]),
  }),
)

export type GetAccessPointPolicyResult = v.InferOutput<typeof GetAccessPointPolicyResultSchema>

export const ObjectLambdaPolicySchema = v.string()

export type ObjectLambdaPolicy = v.InferOutput<typeof ObjectLambdaPolicySchema>

export const GetAccessPointPolicyForObjectLambdaResultSchema = v.partial(
  v.object({
    Policy: v.intersect([
      ObjectLambdaPolicySchema,
      v.pipe(v.any(), v.description('Object Lambda Access Point resource policy document.')),
    ]),
  }),
)

export type GetAccessPointPolicyForObjectLambdaResult = v.InferOutput<
  typeof GetAccessPointPolicyForObjectLambdaResultSchema
>

export const IsPublicSchema = v.boolean()

export type IsPublic = v.InferOutput<typeof IsPublicSchema>

export const PolicyStatusSchema = v.pipe(
  v.partial(
    v.object({ IsPublic: v.intersect([IsPublicSchema, v.pipe(v.any(), v.description('<p/>'))]) }),
  ),
  v.description(
    'Indicates whether this access point policy is public. For more information about how Amazon S3 evaluates policies to determine whether they are public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  ),
)

export type PolicyStatus = v.InferOutput<typeof PolicyStatusSchema>

export const GetAccessPointPolicyStatusResultSchema = v.partial(
  v.object({
    PolicyStatus: v.intersect([
      PolicyStatusSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the current policy status of the specified access point.'),
      ),
    ]),
  }),
)

export type GetAccessPointPolicyStatusResult = v.InferOutput<
  typeof GetAccessPointPolicyStatusResultSchema
>

export const GetAccessPointPolicyStatusForObjectLambdaResultSchema = v.partial(
  v.object({ PolicyStatus: PolicyStatusSchema }),
)

export type GetAccessPointPolicyStatusForObjectLambdaResult = v.InferOutput<
  typeof GetAccessPointPolicyStatusForObjectLambdaResultSchema
>

export const PublicAccessBlockEnabledSchema = v.boolean()

export type PublicAccessBlockEnabled = v.InferOutput<typeof PublicAccessBlockEnabledSchema>

export const GetBucketResultSchema = v.partial(
  v.object({
    Bucket: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description('The Outposts bucket requested.')),
    ]),
    PublicAccessBlockEnabled: v.intersect([
      PublicAccessBlockEnabledSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
    CreationDate: v.intersect([
      CreationDateSchema,
      v.pipe(v.any(), v.description('The creation date of the Outposts bucket.')),
    ]),
  }),
)

export type GetBucketResult = v.InferOutput<typeof GetBucketResultSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DaysSchema = v.pipe(v.number(), v.integer())

export type Days = v.InferOutput<typeof DaysSchema>

export const ExpiredObjectDeleteMarkerSchema = v.boolean()

export type ExpiredObjectDeleteMarker = v.InferOutput<typeof ExpiredObjectDeleteMarkerSchema>

export const LifecycleExpirationSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates at what date the object is to be deleted. Should be in GMT ISO 8601 format.',
          ),
        ),
      ]),
      Days: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the lifetime, in days, of the objects that are subject to the rule. The value must be a non-zero positive integer.',
          ),
        ),
      ]),
      ExpiredObjectDeleteMarker: v.intersect([
        ExpiredObjectDeleteMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether Amazon S3 will remove a delete marker with no noncurrent versions. If set to true, the delete marker will be expired. If set to false, the policy takes no action. This cannot be specified with Days or Date in a Lifecycle Expiration Policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The container of the Outposts bucket lifecycle expiration.'),
)

export type LifecycleExpiration = v.InferOutput<typeof LifecycleExpirationSchema>

export const IDSchema = v.string()

export type ID = v.InferOutput<typeof IDSchema>

export const PrefixSchema = v.string()

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const ObjectSizeGreaterThanBytesSchema = v.pipe(v.number(), v.integer())

export type ObjectSizeGreaterThanBytes = v.InferOutput<typeof ObjectSizeGreaterThanBytesSchema>

export const ObjectSizeLessThanBytesSchema = v.pipe(v.number(), v.integer())

export type ObjectSizeLessThanBytes = v.InferOutput<typeof ObjectSizeLessThanBytesSchema>

export const LifecycleRuleAndOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description('Prefix identifying one or more objects to which the rule applies.'),
        ),
      ]),
      Tags: v.intersect([
        S3TagSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "All of these tags must exist in the object's tag set in order for the rule to apply.",
          ),
        ),
      ]),
      ObjectSizeGreaterThan: v.intersect([
        ObjectSizeGreaterThanBytesSchema,
        v.pipe(v.any(), v.description('Minimum object size to which the rule applies.')),
      ]),
      ObjectSizeLessThan: v.intersect([
        ObjectSizeLessThanBytesSchema,
        v.pipe(v.any(), v.description('Maximum object size to which the rule applies.')),
      ]),
    }),
  ),
  v.description('The container for the Outposts bucket lifecycle rule and operator.'),
)

export type LifecycleRuleAndOperator = v.InferOutput<typeof LifecycleRuleAndOperatorSchema>

export const LifecycleRuleFilterSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Prefix identifying one or more objects to which the rule applies.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
          ),
        ),
      ]),
      Tag: S3TagSchema,
      And: v.intersect([
        LifecycleRuleAndOperatorSchema,
        v.pipe(
          v.any(),
          v.description('The container for the <code>AND</code> condition for the lifecycle rule.'),
        ),
      ]),
      ObjectSizeGreaterThan: v.intersect([
        ObjectSizeGreaterThanBytesSchema,
        v.pipe(v.any(), v.description('Minimum object size to which the rule applies.')),
      ]),
      ObjectSizeLessThan: v.intersect([
        ObjectSizeLessThanBytesSchema,
        v.pipe(v.any(), v.description('Maximum object size to which the rule applies.')),
      ]),
    }),
  ),
  v.description('The container for the filter of the lifecycle rule.'),
)

export type LifecycleRuleFilter = v.InferOutput<typeof LifecycleRuleFilterSchema>

export const ExpirationStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ExpirationStatus = v.InferOutput<typeof ExpirationStatusSchema>

export const TransitionStorageClassSchema = v.picklist([
  'GLACIER',
  'STANDARD_IA',
  'ONEZONE_IA',
  'INTELLIGENT_TIERING',
  'DEEP_ARCHIVE',
])

export type TransitionStorageClass = v.InferOutput<typeof TransitionStorageClassSchema>

export const TransitionSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC.',
          ),
        ),
      ]),
      Days: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.',
          ),
        ),
      ]),
      StorageClass: v.intersect([
        TransitionStorageClassSchema,
        v.pipe(
          v.any(),
          v.description('The storage class to which you want the object to transition.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 Lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html"> Transitioning objects using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type Transition = v.InferOutput<typeof TransitionSchema>

export const TransitionListSchema = v.array(v.intersect([TransitionSchema, v.any()]))

export type TransitionList = v.InferOutput<typeof TransitionListSchema>

export const NoncurrentVersionTransitionSchema = v.pipe(
  v.partial(
    v.object({
      NoncurrentDays: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations"> How Amazon S3 Calculates How Long an Object Has Been Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      StorageClass: v.intersect([
        TransitionStorageClassSchema,
        v.pipe(v.any(), v.description('The class of storage used to store the object.')),
      ]),
    }),
  ),
  v.description('The container for the noncurrent version transition.'),
)

export type NoncurrentVersionTransition = v.InferOutput<typeof NoncurrentVersionTransitionSchema>

export const NoncurrentVersionTransitionListSchema = v.array(
  v.intersect([NoncurrentVersionTransitionSchema, v.any()]),
)

export type NoncurrentVersionTransitionList = v.InferOutput<
  typeof NoncurrentVersionTransitionListSchema
>

export const NoncurrentVersionCountSchema = v.pipe(v.number(), v.integer())

export type NoncurrentVersionCount = v.InferOutput<typeof NoncurrentVersionCountSchema>

export const NoncurrentVersionExpirationSchema = v.pipe(
  v.partial(
    v.object({
      NoncurrentDays: v.intersect([
        DaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates When an Object Became Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
      NewerNoncurrentVersions: v.intersect([
        NoncurrentVersionCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how many noncurrent versions S3 on Outposts will retain. If there are this many more recent noncurrent versions, S3 on Outposts will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The container of the noncurrent version expiration.'),
)

export type NoncurrentVersionExpiration = v.InferOutput<typeof NoncurrentVersionExpirationSchema>

export const DaysAfterInitiationSchema = v.pipe(v.number(), v.integer())

export type DaysAfterInitiation = v.InferOutput<typeof DaysAfterInitiationSchema>

export const AbortIncompleteMultipartUploadSchema = v.pipe(
  v.partial(
    v.object({
      DaysAfterInitiation: v.intersect([
        DaysAfterInitiationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload to the Outposts bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The container for abort incomplete multipart upload'),
)

export type AbortIncompleteMultipartUpload = v.InferOutput<
  typeof AbortIncompleteMultipartUploadSchema
>

export const LifecycleRuleSchema = v.pipe(
  v.object({
    Expiration: v.optional(
      v.intersect([
        LifecycleExpirationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the expiration for the lifecycle of the object in the form of date, days and, whether the object has a delete marker.',
          ),
        ),
      ]),
    ),
    ID: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier for the rule. The value cannot be longer than 255 characters.',
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        LifecycleRuleFilterSchema,
        v.pipe(v.any(), v.description('The container for the filter of lifecycle rule.')),
      ]),
    ),
    Status: v.intersect([
      ExpirationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "If 'Enabled', the rule is currently being applied. If 'Disabled', the rule is not currently being applied.",
        ),
      ),
    ]),
    Transitions: v.optional(
      v.intersect([
        TransitionListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies when an Amazon S3 object transitions to a specified storage class.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          ),
        ),
      ]),
    ),
    NoncurrentVersionTransitions: v.optional(
      v.intersect([
        NoncurrentVersionTransitionListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> Specifies the transition rule for the lifecycle rule that describes when noncurrent objects transition to a specific storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to a specific storage class at a set period in the object's lifetime. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>",
          ),
        ),
      ]),
    ),
    NoncurrentVersionExpiration: v.optional(
      v.intersect([
        NoncurrentVersionExpirationSchema,
        v.pipe(v.any(), v.description('The noncurrent version expiration of the lifecycle rule.')),
      ]),
    ),
    AbortIncompleteMultipartUpload: v.optional(
      v.intersect([
        AbortIncompleteMultipartUploadSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 waits before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The container for the Outposts bucket lifecycle rule.'),
)

export type LifecycleRule = v.InferOutput<typeof LifecycleRuleSchema>

export const LifecycleRulesSchema = v.array(v.intersect([LifecycleRuleSchema, v.any()]))

export type LifecycleRules = v.InferOutput<typeof LifecycleRulesSchema>

export const GetBucketLifecycleConfigurationResultSchema = v.partial(
  v.object({
    Rules: v.intersect([
      LifecycleRulesSchema,
      v.pipe(v.any(), v.description('Container for the lifecycle rule of the Outposts bucket.')),
    ]),
  }),
)

export type GetBucketLifecycleConfigurationResult = v.InferOutput<
  typeof GetBucketLifecycleConfigurationResultSchema
>

export const GetBucketPolicyResultSchema = v.partial(
  v.object({
    Policy: v.intersect([
      PolicySchema,
      v.pipe(v.any(), v.description('The policy of the Outposts bucket.')),
    ]),
  }),
)

export type GetBucketPolicyResult = v.InferOutput<typeof GetBucketPolicyResultSchema>

export const RoleSchema = v.string()

export type Role = v.InferOutput<typeof RoleSchema>

export const PrioritySchema = v.pipe(v.number(), v.integer())

export type Priority = v.InferOutput<typeof PrioritySchema>

export const ReplicationRuleAndOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object key name prefix that identifies the subset of objects that the rule applies to.',
          ),
        ),
      ]),
      Tags: v.intersect([
        S3TagSetSchema,
        v.pipe(v.any(), v.description('An array of tags that contain key and value pairs.')),
      ]),
    }),
  ),
  v.description(
    '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
  ),
)

export type ReplicationRuleAndOperator = v.InferOutput<typeof ReplicationRuleAndOperatorSchema>

export const ReplicationRuleFilterSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object key name prefix that identifies the subset of objects that the rule applies to.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
          ),
        ),
      ]),
      Tag: S3TagSchema,
      And: v.intersect([
        ReplicationRuleAndOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A container for specifying rule filters. The filters determine the subset of objects that the rule applies to. This element is required only if you specify more than one filter. For example: </p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element.</p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
  ),
)

export type ReplicationRuleFilter = v.InferOutput<typeof ReplicationRuleFilterSchema>

export const ReplicationRuleStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ReplicationRuleStatus = v.InferOutput<typeof ReplicationRuleStatusSchema>

export const SseKmsEncryptedObjectsStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type SseKmsEncryptedObjectsStatus = v.InferOutput<typeof SseKmsEncryptedObjectsStatusSchema>

export const SseKmsEncryptedObjectsSchema = v.pipe(
  v.object({
    Status: v.intersect([
      SseKmsEncryptedObjectsStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether Amazon S3 replicates objects that are created with server-side encryption by using an KMS key stored in Key Management Service.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A container for filter information that you can use to select S3 objects that are encrypted with Key Management Service (KMS).</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  ),
)

export type SseKmsEncryptedObjects = v.InferOutput<typeof SseKmsEncryptedObjectsSchema>

export const ReplicaModificationsStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ReplicaModificationsStatus = v.InferOutput<typeof ReplicaModificationsStatusSchema>

export const ReplicaModificationsSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ReplicaModificationsStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether S3 on Outposts replicates modifications to object metadata on replicas.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
  ),
)

export type ReplicaModifications = v.InferOutput<typeof ReplicaModificationsSchema>

export const SourceSelectionCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      SseKmsEncryptedObjects: v.intersect([
        SseKmsEncryptedObjectsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that you can use to select Amazon S3 objects that are encrypted with server-side encryption by using Key Management Service (KMS) keys. If you include <code>SourceSelectionCriteria</code> in the replication configuration, this element is required. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          ),
        ),
      ]),
      ReplicaModifications: v.intersect([
        ReplicaModificationsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
  ),
)

export type SourceSelectionCriteria = v.InferOutput<typeof SourceSelectionCriteriaSchema>

export const ExistingObjectReplicationStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ExistingObjectReplicationStatus = v.InferOutput<
  typeof ExistingObjectReplicationStatusSchema
>

export const ExistingObjectReplicationSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ExistingObjectReplicationStatusSchema,
      v.pipe(
        v.any(),
        v.description('Specifies whether Amazon S3 replicates existing source bucket objects. '),
      ),
    ]),
  }),
  v.description(
    '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  ),
)

export type ExistingObjectReplication = v.InferOutput<typeof ExistingObjectReplicationSchema>

export const BucketIdentifierStringSchema = v.string()

export type BucketIdentifierString = v.InferOutput<typeof BucketIdentifierStringSchema>

export const ReplicationTimeStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ReplicationTimeStatus = v.InferOutput<typeof ReplicationTimeStatusSchema>

export const MinutesSchema = v.pipe(v.number(), v.integer())

export type Minutes = v.InferOutput<typeof MinutesSchema>

export const ReplicationTimeValueSchema = v.pipe(
  v.partial(
    v.object({
      Minutes: v.intersect([
        MinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains an integer that specifies the time period in minutes. </p> <p>Valid value: 15</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A container that specifies the time value for S3 Replication Time Control (S3 RTC). This value is also used for the replication metrics <code>EventThreshold</code> element. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  ),
)

export type ReplicationTimeValue = v.InferOutput<typeof ReplicationTimeValueSchema>

export const ReplicationTimeSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ReplicationTimeStatusSchema,
      v.pipe(
        v.any(),
        v.description('Specifies whether S3 Replication Time Control (S3 RTC) is enabled. '),
      ),
    ]),
    Time: v.intersect([
      ReplicationTimeValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container that specifies the time by which replication should be complete for all objects and operations on objects. ',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A container that specifies S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  ),
)

export type ReplicationTime = v.InferOutput<typeof ReplicationTimeSchema>

export const OwnerOverrideSchema = v.literal('Destination')

export type OwnerOverride = v.InferOutput<typeof OwnerOverrideSchema>

export const AccessControlTranslationSchema = v.pipe(
  v.object({
    Owner: v.intersect([
      OwnerOverrideSchema,
      v.pipe(v.any(), v.description('Specifies the replica ownership.')),
    ]),
  }),
  v.description(
    '<p>A container for information about access control for replicas.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  ),
)

export type AccessControlTranslation = v.InferOutput<typeof AccessControlTranslationSchema>

export const ReplicaKmsKeyIDSchema = v.string()

export type ReplicaKmsKeyID = v.InferOutput<typeof ReplicaKmsKeyIDSchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ReplicaKmsKeyID: v.intersect([
        ReplicaKmsKeyIDSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the ID of the customer managed KMS key that\'s stored in Key Management Service (KMS) for the destination bucket. This ID is either the Amazon Resource Name (ARN) for the KMS key or the alias ARN for the KMS key. Amazon S3 uses this KMS key to encrypt replica objects. Amazon S3 supports only symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#symmetric-cmks">Symmetric encryption KMS keys</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  ),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const MetricsStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type MetricsStatus = v.InferOutput<typeof MetricsStatusSchema>

export const MetricsSchema = v.pipe(
  v.object({
    Status: v.intersect([
      MetricsStatusSchema,
      v.pipe(v.any(), v.description('Specifies whether replication metrics are enabled. ')),
    ]),
    EventThreshold: v.optional(
      v.intersect([
        ReplicationTimeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A container that specifies the time threshold for emitting the <code>s3:Replication:OperationMissedThreshold</code> event. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('A container that specifies replication metrics-related settings.'),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const ReplicationStorageClassSchema = v.picklist([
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

export type ReplicationStorageClass = v.InferOutput<typeof ReplicationStorageClassSchema>

export const DestinationSchema = v.pipe(
  v.object({
    Account: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description("The destination bucket owner's account ID. ")),
      ]),
    ),
    Bucket: v.intersect([
      BucketIdentifierStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the access point for the destination bucket where you want S3 on Outposts to store the replication results.',
        ),
      ),
    ]),
    ReplicationTime: v.optional(
      v.intersect([
        ReplicationTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A container that specifies S3 Replication Time Control (S3 RTC) settings, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          ),
        ),
      ]),
    ),
    AccessControlTranslation: v.optional(
      v.intersect([
        AccessControlTranslationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify this property only in a cross-account scenario (where the source and destination bucket owners are not the same), and you want to change replica ownership to the Amazon Web Services account that owns the destination bucket. If this property is not specified in the replication configuration, the replicas are owned by same Amazon Web Services account that owns the source object.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          ),
        ),
      ]),
    ),
    EncryptionConfiguration: v.optional(
      v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A container that provides information about encryption. If <code>SourceSelectionCriteria</code> is specified, you must specify this element.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          ),
        ),
      ]),
    ),
    Metrics: v.optional(
      v.intersect([
        MetricsSchema,
        v.pipe(
          v.any(),
          v.description(' A container that specifies replication metrics-related settings. '),
        ),
      ]),
    ),
    StorageClass: v.optional(
      v.intersect([
        ReplicationStorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The storage class to use when replicating objects. All objects stored on S3 on Outposts are stored in the <code>OUTPOSTS</code> storage class. S3 on Outposts uses the <code>OUTPOSTS</code> storage class to create the object replicas. </p> <note> <p>Values other than <code>OUTPOSTS</code> are not supported by Amazon S3 on Outposts. </p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies information about the replication destination bucket and its settings for an S3 on Outposts replication configuration.',
  ),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const DeleteMarkerReplicationStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type DeleteMarkerReplicationStatus = v.InferOutput<
  typeof DeleteMarkerReplicationStatusSchema
>

export const DeleteMarkerReplicationSchema = v.pipe(
  v.object({
    Status: v.intersect([
      DeleteMarkerReplicationStatusSchema,
      v.pipe(v.any(), v.description('Indicates whether to replicate delete markers.')),
    ]),
  }),
  v.description(
    '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts does not support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
  ),
)

export type DeleteMarkerReplication = v.InferOutput<typeof DeleteMarkerReplicationSchema>

export const ReplicationRuleSchema = v.pipe(
  v.object({
    ID: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the rule. The maximum value is 255 characters.'),
        ),
      ]),
    ),
    Priority: v.optional(
      v.intersect([
        PrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The priority indicates which rule has precedence whenever two or more replication rules conflict. S3 on Outposts attempts to replicate objects according to all replication rules. However, if there are two or more rules with the same destination Outposts bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-between-outposts.html">Creating replication rules on Outposts</a> in the <i>Amazon S3 User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    Prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in an Outposts bucket, specify an empty string.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>Prefix has been deprecated',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        ReplicationRuleFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
          ),
        ),
      ]),
    ),
    Status: v.intersect([
      ReplicationRuleStatusSchema,
      v.pipe(v.any(), v.description('Specifies whether the rule is enabled.')),
    ]),
    SourceSelectionCriteria: v.optional(
      v.intersect([
        SourceSelectionCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that describes additional filters for identifying the source Outposts objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
          ),
        ),
      ]),
    ),
    ExistingObjectReplication: v.optional(
      v.intersect([
        ExistingObjectReplicationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          ),
        ),
      ]),
    ),
    Destination: v.intersect([
      DestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for information about the replication destination and its configurations.',
        ),
      ),
    ]),
    DeleteMarkerReplication: v.optional(
      v.intersect([
        DeleteMarkerReplicationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts doesn\'t support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
          ),
        ),
      ]),
    ),
    Bucket: v.intersect([
      BucketIdentifierStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the access point for the source Outposts bucket that you want S3 on Outposts to replicate the objects from.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies which S3 on Outposts objects to replicate and where to store the replicas.',
  ),
)

export type ReplicationRule = v.InferOutput<typeof ReplicationRuleSchema>

export const ReplicationRulesSchema = v.array(v.intersect([ReplicationRuleSchema, v.any()]))

export type ReplicationRules = v.InferOutput<typeof ReplicationRulesSchema>

export const ReplicationConfigurationSchema = v.pipe(
  v.object({
    Role: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that S3 on Outposts assumes when replicating objects. For information about S3 replication on Outposts configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/outposts-replication-how-setup.html">Setting up replication</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      ),
    ]),
    Rules: v.intersect([
      ReplicationRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for one or more replication rules. A replication configuration must have at least one rule and can contain an array of 100 rules at the most. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
  ),
)

export type ReplicationConfiguration = v.InferOutput<typeof ReplicationConfigurationSchema>

export const GetBucketReplicationResultSchema = v.partial(
  v.object({
    ReplicationConfiguration: v.intersect([
      ReplicationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
        ),
      ),
    ]),
  }),
)

export type GetBucketReplicationResult = v.InferOutput<typeof GetBucketReplicationResultSchema>

export const GetBucketTaggingResultSchema = v.object({
  TagSet: v.intersect([
    S3TagSetSchema,
    v.pipe(v.any(), v.description('The tags set of the Outposts bucket.')),
  ]),
})

export type GetBucketTaggingResult = v.InferOutput<typeof GetBucketTaggingResultSchema>

export const BucketVersioningStatusSchema = v.picklist(['Enabled', 'Suspended'])

export type BucketVersioningStatus = v.InferOutput<typeof BucketVersioningStatusSchema>

export const MFADeleteStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type MFADeleteStatus = v.InferOutput<typeof MFADeleteStatusSchema>

export const GetBucketVersioningResultSchema = v.partial(
  v.object({
    Status: v.intersect([
      BucketVersioningStatusSchema,
      v.pipe(v.any(), v.description('The versioning state of the S3 on Outposts bucket.')),
    ]),
    MFADelete: v.intersect([
      MFADeleteStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is returned only if the bucket has been configured with MFA delete. If MFA delete has never been configured for the bucket, this element is not returned.',
        ),
      ),
    ]),
  }),
)

export type GetBucketVersioningResult = v.InferOutput<typeof GetBucketVersioningResultSchema>

export const GetJobTaggingResultSchema = v.partial(
  v.object({
    Tags: v.intersect([
      S3TagSetSchema,
      v.pipe(
        v.any(),
        v.description('The set of tags associated with the S3 Batch Operations job.'),
      ),
    ]),
  }),
)

export type GetJobTaggingResult = v.InferOutput<typeof GetJobTaggingResultSchema>

export const MultiRegionAccessPointAliasSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z][a-z0-9]*[.]mrap$/),
  v.maxCodePoints(63),
)

export type MultiRegionAccessPointAlias = v.InferOutput<typeof MultiRegionAccessPointAliasSchema>

export const CreationTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationTimestamp = v.InferOutput<typeof CreationTimestampSchema>

export const MultiRegionAccessPointStatusSchema = v.picklist([
  'READY',
  'INCONSISTENT_ACROSS_REGIONS',
  'CREATING',
  'PARTIALLY_CREATED',
  'PARTIALLY_DELETED',
  'DELETING',
])

export type MultiRegionAccessPointStatus = v.InferOutput<typeof MultiRegionAccessPointStatusSchema>

export const RegionReportSchema = v.pipe(
  v.partial(
    v.object({
      Bucket: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the bucket.')),
      ]),
      Region: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The name of the Region.')),
      ]),
      BucketAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that owns the Amazon S3 bucket that's associated with this Multi-Region Access Point.",
          ),
        ),
      ]),
    }),
  ),
  v.description("A combination of a bucket and Region that's part of a Multi-Region Access Point."),
)

export type RegionReport = v.InferOutput<typeof RegionReportSchema>

export const RegionReportListSchema = v.array(v.intersect([RegionReportSchema, v.any()]))

export type RegionReportList = v.InferOutput<typeof RegionReportListSchema>

export const MultiRegionAccessPointReportSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        MultiRegionAccessPointNameSchema,
        v.pipe(v.any(), v.description('The name of the Multi-Region Access Point.')),
      ]),
      Alias: v.intersect([
        MultiRegionAccessPointAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias for the Multi-Region Access Point. For more information about the distinction between the name and the alias of an Multi-Region Access Point, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/CreatingMultiRegionAccessPoints.html#multi-region-access-point-naming">Managing Multi-Region Access Points</a>.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        CreationTimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the Multi-Region Access Point create request was received.'),
        ),
      ]),
      PublicAccessBlock: PublicAccessBlockConfigurationSchema,
      Status: v.intersect([
        MultiRegionAccessPointStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the Multi-Region Access Point.</p> <p> <code>CREATING</code> and <code>DELETING</code> are temporary states that exist while the request is propagating and being completed. If a Multi-Region Access Point has a status of <code>PARTIALLY_CREATED</code>, you can retry creation or send a request to delete the Multi-Region Access Point. If a Multi-Region Access Point has a status of <code>PARTIALLY_DELETED</code>, you can retry a delete request to finish the deletion of the Multi-Region Access Point.</p>',
          ),
        ),
      ]),
      Regions: v.intersect([
        RegionReportListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of the Regions and buckets associated with the Multi-Region Access Point.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A collection of statuses for a Multi-Region Access Point in the various Regions it supports.',
  ),
)

export type MultiRegionAccessPointReport = v.InferOutput<typeof MultiRegionAccessPointReportSchema>

export const GetMultiRegionAccessPointResultSchema = v.partial(
  v.object({
    AccessPoint: v.intersect([
      MultiRegionAccessPointReportSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container element containing the details of the requested Multi-Region Access Point.',
        ),
      ),
    ]),
  }),
)

export type GetMultiRegionAccessPointResult = v.InferOutput<
  typeof GetMultiRegionAccessPointResultSchema
>

export const EstablishedMultiRegionAccessPointPolicySchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        PolicySchema,
        v.pipe(v.any(), v.description('The details of the last established policy.')),
      ]),
    }),
  ),
  v.description(
    '<p>The last established access control policy for a Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  ),
)

export type EstablishedMultiRegionAccessPointPolicy = v.InferOutput<
  typeof EstablishedMultiRegionAccessPointPolicySchema
>

export const ProposedMultiRegionAccessPointPolicySchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        PolicySchema,
        v.pipe(v.any(), v.description('The details of the proposed policy.')),
      ]),
    }),
  ),
  v.description(
    '<p>The proposed access control policy for the Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  ),
)

export type ProposedMultiRegionAccessPointPolicy = v.InferOutput<
  typeof ProposedMultiRegionAccessPointPolicySchema
>

export const MultiRegionAccessPointPolicyDocumentSchema = v.pipe(
  v.partial(
    v.object({
      Established: v.intersect([
        EstablishedMultiRegionAccessPointPolicySchema,
        v.pipe(
          v.any(),
          v.description('The last established policy for the Multi-Region Access Point.'),
        ),
      ]),
      Proposed: v.intersect([
        ProposedMultiRegionAccessPointPolicySchema,
        v.pipe(v.any(), v.description('The proposed policy for the Multi-Region Access Point.')),
      ]),
    }),
  ),
  v.description(
    '<p>The Multi-Region Access Point access control policy.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  ),
)

export type MultiRegionAccessPointPolicyDocument = v.InferOutput<
  typeof MultiRegionAccessPointPolicyDocumentSchema
>

export const GetMultiRegionAccessPointPolicyResultSchema = v.partial(
  v.object({
    Policy: v.intersect([
      MultiRegionAccessPointPolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description('The policy associated with the specified Multi-Region Access Point.'),
      ),
    ]),
  }),
)

export type GetMultiRegionAccessPointPolicyResult = v.InferOutput<
  typeof GetMultiRegionAccessPointPolicyResultSchema
>

export const GetMultiRegionAccessPointPolicyStatusResultSchema = v.partial(
  v.object({ Established: PolicyStatusSchema }),
)

export type GetMultiRegionAccessPointPolicyStatusResult = v.InferOutput<
  typeof GetMultiRegionAccessPointPolicyStatusResultSchema
>

export const MultiRegionAccessPointIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\:.-]{3,200}$/),
  v.maxCodePoints(200),
)

export type MultiRegionAccessPointId = v.InferOutput<typeof MultiRegionAccessPointIdSchema>

export const TrafficDialPercentageSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(100),
)

export type TrafficDialPercentage = v.InferOutput<typeof TrafficDialPercentageSchema>

export const MultiRegionAccessPointRouteSchema = v.pipe(
  v.object({
    Bucket: v.optional(
      v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the Amazon S3 bucket for which you'll submit a routing configuration change. Either the <code>Bucket</code> or the <code>Region</code> value must be provided. If both are provided, the bucket must be in the specified Region.",
          ),
        ),
      ]),
    ),
    Region: v.optional(
      v.intersect([
        RegionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services Region to which you'll be submitting a routing configuration change. Either the <code>Bucket</code> or the <code>Region</code> value must be provided. If both are provided, the bucket must be in the specified Region.",
          ),
        ),
      ]),
    ),
    TrafficDialPercentage: v.intersect([
      TrafficDialPercentageSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The traffic state for the specified bucket or Amazon Web Services Region. </p> <p>A value of <code>0</code> indicates a passive state, which means that no new traffic will be routed to the Region. </p> <p>A value of <code>100</code> indicates an active state, which means that traffic will be routed to the specified Region. </p> <p>When the routing configuration for a Region is changed from active to passive, any in-progress operations (uploads, copies, deletes, and so on) to the formerly active Region will continue to run to until a final success or failure status is reached.</p> <p>If all Regions in the routing configuration are designated as passive, you'll receive an <code>InvalidRequest</code> error.</p>",
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A structure for a Multi-Region Access Point that indicates where Amazon S3 traffic can be routed. Routes can be either active or passive. Active routes can process Amazon S3 requests through the Multi-Region Access Point, but passive routes are not eligible to process Amazon S3 requests. </p> <p>Each route contains the Amazon S3 bucket name and the Amazon Web Services Region that the bucket is located in. The route also includes the <code>TrafficDialPercentage</code> value, which shows whether the bucket and Region are active (indicated by a value of <code>100</code>) or passive (indicated by a value of <code>0</code>).</p>',
  ),
)

export type MultiRegionAccessPointRoute = v.InferOutput<typeof MultiRegionAccessPointRouteSchema>

export const RouteListSchema = v.array(v.intersect([MultiRegionAccessPointRouteSchema, v.any()]))

export type RouteList = v.InferOutput<typeof RouteListSchema>

export const GetMultiRegionAccessPointRoutesResultSchema = v.partial(
  v.object({
    Mrap: v.intersect([
      MultiRegionAccessPointIdSchema,
      v.pipe(v.any(), v.description('The Multi-Region Access Point ARN.')),
    ]),
    Routes: v.intersect([
      RouteListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The different routes that make up the route configuration. Active routes return a value of <code>100</code>, and passive routes return a value of <code>0</code>.',
        ),
      ),
    ]),
  }),
)

export type GetMultiRegionAccessPointRoutesResult = v.InferOutput<
  typeof GetMultiRegionAccessPointRoutesResultSchema
>

export const GetPublicAccessBlockOutputSchema = v.partial(
  v.object({
    PublicAccessBlockConfiguration: v.intersect([
      PublicAccessBlockConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>PublicAccessBlock</code> configuration currently in effect for this Amazon Web Services account.',
        ),
      ),
    ]),
  }),
)

export type GetPublicAccessBlockOutput = v.InferOutput<typeof GetPublicAccessBlockOutputSchema>

export const NoSuchPublicAccessBlockConfigurationSchema = v.any()

export type NoSuchPublicAccessBlockConfiguration = v.InferOutput<
  typeof NoSuchPublicAccessBlockConfigurationSchema
>

export const ConfigIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-\_\.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ConfigId = v.InferOutput<typeof ConfigIdSchema>

export const IsEnabledSchema = v.boolean()

export type IsEnabled = v.InferOutput<typeof IsEnabledSchema>

export const ActivityMetricsSchema = v.pipe(
  v.partial(
    v.object({
      IsEnabled: v.intersect([
        IsEnabledSchema,
        v.pipe(
          v.any(),
          v.description('A container that indicates whether activity metrics are enabled.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The container element for Amazon S3 Storage Lens activity metrics. Activity metrics show details about how your storage is requested, such as requests (for example, All requests, Get requests, Put requests), bytes uploaded or downloaded, and errors.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type ActivityMetrics = v.InferOutput<typeof ActivityMetricsSchema>

export const StorageLensPrefixLevelDelimiterSchema = v.pipe(v.string(), v.maxCodePoints(1))

export type StorageLensPrefixLevelDelimiter = v.InferOutput<
  typeof StorageLensPrefixLevelDelimiterSchema
>

export const StorageLensPrefixLevelMaxDepthSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type StorageLensPrefixLevelMaxDepth = v.InferOutput<
  typeof StorageLensPrefixLevelMaxDepthSchema
>

export const MinStorageBytesPercentageSchema = v.pipe(v.number(), v.minValue(0.1), v.maxValue(100))

export type MinStorageBytesPercentage = v.InferOutput<typeof MinStorageBytesPercentageSchema>

export const SelectionCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      Delimiter: v.intersect([
        StorageLensPrefixLevelDelimiterSchema,
        v.pipe(
          v.any(),
          v.description('A container for the delimiter of the selection criteria being used.'),
        ),
      ]),
      MaxDepth: v.intersect([
        StorageLensPrefixLevelMaxDepthSchema,
        v.pipe(v.any(), v.description('The max depth of the selection criteria')),
      ]),
      MinStorageBytesPercentage: v.intersect([
        MinStorageBytesPercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum number of storage bytes percentage whose metrics will be selected.</p> <note> <p>You must choose a value greater than or equal to <code>1.0</code>.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type SelectionCriteria = v.InferOutput<typeof SelectionCriteriaSchema>

export const PrefixLevelStorageMetricsSchema = v.pipe(
  v.partial(
    v.object({
      IsEnabled: v.intersect([
        IsEnabledSchema,
        v.pipe(
          v.any(),
          v.description('A container for whether prefix-level storage metrics are enabled.'),
        ),
      ]),
      SelectionCriteria: SelectionCriteriaSchema,
    }),
  ),
  v.description('A container for the prefix-level storage metrics for S3 Storage Lens.'),
)

export type PrefixLevelStorageMetrics = v.InferOutput<typeof PrefixLevelStorageMetricsSchema>

export const PrefixLevelSchema = v.pipe(
  v.object({
    StorageMetrics: v.intersect([
      PrefixLevelStorageMetricsSchema,
      v.pipe(
        v.any(),
        v.description('A container for the prefix-level storage metrics for S3 Storage Lens.'),
      ),
    ]),
  }),
  v.description('A container for the prefix-level configuration.'),
)

export type PrefixLevel = v.InferOutput<typeof PrefixLevelSchema>

export const AdvancedCostOptimizationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      IsEnabled: v.intersect([
        IsEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that indicates whether advanced cost-optimization metrics are enabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The container element for Amazon S3 Storage Lens advanced cost-optimization metrics. Advanced cost-optimization metrics provide insights that you can use to manage and optimize your storage costs, for example, lifecycle rule counts for transitions, expirations, and incomplete multipart uploads.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type AdvancedCostOptimizationMetrics = v.InferOutput<
  typeof AdvancedCostOptimizationMetricsSchema
>

export const AdvancedDataProtectionMetricsSchema = v.pipe(
  v.partial(
    v.object({
      IsEnabled: v.intersect([
        IsEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that indicates whether advanced data-protection metrics are enabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The container element for Amazon S3 Storage Lens advanced data-protection metrics. Advanced data-protection metrics provide insights that you can use to perform audits and protect your data, for example replication rule counts within and across Regions.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type AdvancedDataProtectionMetrics = v.InferOutput<
  typeof AdvancedDataProtectionMetricsSchema
>

export const DetailedStatusCodesMetricsSchema = v.pipe(
  v.partial(
    v.object({
      IsEnabled: v.intersect([
        IsEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that indicates whether detailed status code metrics are enabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The container element for Amazon S3 Storage Lens detailed status code metrics. Detailed status code metrics generate metrics for HTTP status codes, such as <code>200 OK</code>, <code>403 Forbidden</code>, <code>503 Service Unavailable</code> and others. </p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type DetailedStatusCodesMetrics = v.InferOutput<typeof DetailedStatusCodesMetricsSchema>

export const BucketLevelSchema = v.pipe(
  v.partial(
    v.object({
      ActivityMetrics: v.intersect([
        ActivityMetricsSchema,
        v.pipe(
          v.any(),
          v.description('A container for the bucket-level activity metrics for S3 Storage Lens.'),
        ),
      ]),
      PrefixLevel: v.intersect([
        PrefixLevelSchema,
        v.pipe(
          v.any(),
          v.description('A container for the prefix-level metrics for S3 Storage Lens. '),
        ),
      ]),
      AdvancedCostOptimizationMetrics: v.intersect([
        AdvancedCostOptimizationMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for bucket-level advanced cost-optimization metrics for S3 Storage Lens.',
          ),
        ),
      ]),
      AdvancedDataProtectionMetrics: v.intersect([
        AdvancedDataProtectionMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for bucket-level advanced data-protection metrics for S3 Storage Lens.',
          ),
        ),
      ]),
      DetailedStatusCodesMetrics: v.intersect([
        DetailedStatusCodesMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for bucket-level detailed status code metrics for S3 Storage Lens.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A container for the bucket-level configuration for Amazon S3 Storage Lens.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type BucketLevel = v.InferOutput<typeof BucketLevelSchema>

export const AccountLevelSchema = v.pipe(
  v.object({
    ActivityMetrics: v.optional(
      v.intersect([
        ActivityMetricsSchema,
        v.pipe(v.any(), v.description('A container for S3 Storage Lens activity metrics.')),
      ]),
    ),
    BucketLevel: v.intersect([
      BucketLevelSchema,
      v.pipe(
        v.any(),
        v.description('A container for the S3 Storage Lens bucket-level configuration.'),
      ),
    ]),
    AdvancedCostOptimizationMetrics: v.optional(
      v.intersect([
        AdvancedCostOptimizationMetricsSchema,
        v.pipe(
          v.any(),
          v.description('A container for S3 Storage Lens advanced cost-optimization metrics.'),
        ),
      ]),
    ),
    AdvancedDataProtectionMetrics: v.optional(
      v.intersect([
        AdvancedDataProtectionMetricsSchema,
        v.pipe(
          v.any(),
          v.description('A container for S3 Storage Lens advanced data-protection metrics.'),
        ),
      ]),
    ),
    DetailedStatusCodesMetrics: v.optional(
      v.intersect([
        DetailedStatusCodesMetricsSchema,
        v.pipe(v.any(), v.description('A container for detailed status code metrics. ')),
      ]),
    ),
  }),
  v.description(
    '<p>A container for the account-level Amazon S3 Storage Lens configuration.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type AccountLevel = v.InferOutput<typeof AccountLevelSchema>

export const BucketsSchema = v.array(v.intersect([S3BucketArnStringSchema, v.any()]))

export type Buckets = v.InferOutput<typeof BucketsSchema>

export const S3AWSRegionSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9\-]+/),
  v.minCodePoints(5),
  v.maxCodePoints(30),
)

export type S3AWSRegion = v.InferOutput<typeof S3AWSRegionSchema>

export const RegionsSchema = v.array(v.intersect([S3AWSRegionSchema, v.any()]))

export type Regions = v.InferOutput<typeof RegionsSchema>

export const IncludeSchema = v.pipe(
  v.partial(
    v.object({
      Buckets: v.intersect([
        BucketsSchema,
        v.pipe(v.any(), v.description('A container for the S3 Storage Lens bucket includes.')),
      ]),
      Regions: v.intersect([
        RegionsSchema,
        v.pipe(v.any(), v.description('A container for the S3 Storage Lens Region includes.')),
      ]),
    }),
  ),
  v.description('A container for what Amazon S3 Storage Lens configuration includes.'),
)

export type Include = v.InferOutput<typeof IncludeSchema>

export const ExcludeSchema = v.pipe(
  v.partial(
    v.object({
      Buckets: v.intersect([
        BucketsSchema,
        v.pipe(v.any(), v.description('A container for the S3 Storage Lens bucket excludes.')),
      ]),
      Regions: v.intersect([
        RegionsSchema,
        v.pipe(v.any(), v.description('A container for the S3 Storage Lens Region excludes.')),
      ]),
    }),
  ),
  v.description('A container for what Amazon S3 Storage Lens will exclude.'),
)

export type Exclude = v.InferOutput<typeof ExcludeSchema>

export const FormatSchema = v.picklist(['CSV', 'Parquet'])

export type Format = v.InferOutput<typeof FormatSchema>

export const OutputSchemaVersionSchema = v.literal('V_1')

export type OutputSchemaVersion = v.InferOutput<typeof OutputSchemaVersionSchema>

export const SSES3Schema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type SSES3 = v.InferOutput<typeof SSES3Schema>

export const SSEKMSKeyIdSchema = v.string()

export type SSEKMSKeyId = v.InferOutput<typeof SSEKMSKeyIdSchema>

export const SSEKMSSchema = v.pipe(
  v.object({
    KeyId: v.intersect([
      SSEKMSKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for the ARN of the SSE-KMS encryption. This property is read-only and follows the following format: <code> arn:aws:kms:<i>us-east-1</i>:<i>example-account-id</i>:key/<i>example-9a73-4afc-8d29-8f5900cef44e</i> </code> ',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type SSEKMS = v.InferOutput<typeof SSEKMSSchema>

export const StorageLensDataExportEncryptionSchema = v.pipe(
  v.partial(
    v.object({
      SSES3: v.intersect([SSES3Schema, v.pipe(v.any(), v.description('<p/>'))]),
      SSEKMS: v.intersect([SSEKMSSchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('A container for the encryption of the S3 Storage Lens metrics exports.'),
)

export type StorageLensDataExportEncryption = v.InferOutput<
  typeof StorageLensDataExportEncryptionSchema
>

export const S3BucketDestinationSchema = v.pipe(
  v.object({
    Format: v.intersect([FormatSchema, v.pipe(v.any(), v.description('<p/>'))]),
    OutputSchemaVersion: v.intersect([
      OutputSchemaVersionSchema,
      v.pipe(v.any(), v.description('The schema version of the export file.')),
    ]),
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The account ID of the owner of the S3 Storage Lens metrics export bucket.'),
      ),
    ]),
    Arn: v.intersect([
      S3BucketArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the bucket. This property is read-only and follows the following format: <code> arn:aws:s3:<i>us-east-1</i>:<i>example-account-id</i>:bucket/<i>your-destination-bucket-name</i> </code> ',
        ),
      ),
    ]),
    Prefix: v.optional(
      v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix of the destination bucket where the metrics export will be delivered.',
          ),
        ),
      ]),
    ),
    Encryption: v.optional(
      v.intersect([
        StorageLensDataExportEncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The container for the type encryption of the metrics exports in this bucket.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A container for the bucket where the Amazon S3 Storage Lens metrics export files are located.',
  ),
)

export type S3BucketDestination = v.InferOutput<typeof S3BucketDestinationSchema>

export const CloudWatchMetricsSchema = v.pipe(
  v.object({
    IsEnabled: v.intersect([
      IsEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container that indicates whether CloudWatch publishing for S3 Storage Lens metrics is enabled. A value of <code>true</code> indicates that CloudWatch publishing for S3 Storage Lens metrics is enabled.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.</p> <p>For more information about publishing S3 Storage Lens metrics to CloudWatch, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_view_metrics_cloudwatch.html">Monitor S3 Storage Lens metrics in CloudWatch</a> in the <i>Amazon S3 User Guide</i>.</p>',
  ),
)

export type CloudWatchMetrics = v.InferOutput<typeof CloudWatchMetricsSchema>

export const StorageLensDataExportSchema = v.pipe(
  v.partial(
    v.object({
      S3BucketDestination: v.intersect([
        S3BucketDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A container for the bucket where the S3 Storage Lens metrics export will be located.</p> <note> <p>This bucket must be located in the same Region as the storage lens configuration. </p> </note>',
          ),
        ),
      ]),
      CloudWatchMetrics: v.intersect([
        CloudWatchMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A container to specify the properties of your S3 Storage Lens metrics export, including the destination, schema, and format.',
  ),
)

export type StorageLensDataExport = v.InferOutput<typeof StorageLensDataExportSchema>

export const AwsOrgArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[a-z\-]+:organizations::\d{12}:organization\/o-[a-z0-9]{10,32}/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type AwsOrgArn = v.InferOutput<typeof AwsOrgArnSchema>

export const StorageLensAwsOrgSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      AwsOrgArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for the Amazon Resource Name (ARN) of the Amazon Web Services organization. This property is read-only and follows the following format: <code> arn:aws:organizations:<i>us-east-1</i>:<i>example-account-id</i>:organization/<i>o-ex2l495dck</i> </code> ',
        ),
      ),
    ]),
  }),
  v.description('The Amazon Web Services organization for your S3 Storage Lens.'),
)

export type StorageLensAwsOrg = v.InferOutput<typeof StorageLensAwsOrgSchema>

export const StorageLensArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[a-z\-]+:s3:[a-z0-9\-]+:\d{12}:storage\-lens\/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type StorageLensArn = v.InferOutput<typeof StorageLensArnSchema>

export const StorageLensConfigurationSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ConfigIdSchema,
      v.pipe(
        v.any(),
        v.description('A container for the Amazon S3 Storage Lens configuration ID.'),
      ),
    ]),
    AccountLevel: v.intersect([
      AccountLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for all the account-level configurations of your S3 Storage Lens configuration.',
        ),
      ),
    ]),
    Include: v.optional(
      v.intersect([
        IncludeSchema,
        v.pipe(
          v.any(),
          v.description(
            "A container for what is included in this configuration. This container can only be valid if there is no <code>Exclude</code> container submitted, and it's not empty. ",
          ),
        ),
      ]),
    ),
    Exclude: v.optional(
      v.intersect([
        ExcludeSchema,
        v.pipe(
          v.any(),
          v.description(
            "A container for what is excluded in this configuration. This container can only be valid if there is no <code>Include</code> container submitted, and it's not empty. ",
          ),
        ),
      ]),
    ),
    DataExport: v.optional(
      v.intersect([
        StorageLensDataExportSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container to specify the properties of your S3 Storage Lens metrics export including, the destination, schema and format.',
          ),
        ),
      ]),
    ),
    IsEnabled: v.intersect([
      IsEnabledSchema,
      v.pipe(
        v.any(),
        v.description('A container for whether the S3 Storage Lens configuration is enabled.'),
      ),
    ]),
    AwsOrg: v.optional(
      v.intersect([
        StorageLensAwsOrgSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for the Amazon Web Services organization for this S3 Storage Lens configuration.',
          ),
        ),
      ]),
    ),
    StorageLensArn: v.optional(
      v.intersect([
        StorageLensArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the S3 Storage Lens configuration. This property is read-only and follows the following format: <code> arn:aws:s3:<i>us-east-1</i>:<i>example-account-id</i>:storage-lens/<i>your-dashboard-name</i> </code> ',
          ),
        ),
      ]),
    ),
  }),
  v.description('A container for the Amazon S3 Storage Lens configuration.'),
)

export type StorageLensConfiguration = v.InferOutput<typeof StorageLensConfigurationSchema>

export const GetStorageLensConfigurationResultSchema = v.partial(
  v.object({
    StorageLensConfiguration: v.intersect([
      StorageLensConfigurationSchema,
      v.pipe(v.any(), v.description('The S3 Storage Lens configuration requested.')),
    ]),
  }),
)

export type GetStorageLensConfigurationResult = v.InferOutput<
  typeof GetStorageLensConfigurationResultSchema
>

export const StorageLensTagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeyStringSchema, v.pipe(v.any(), v.description('<p/>'))]),
    Value: v.intersect([TagValueStringSchema, v.pipe(v.any(), v.description('<p/>'))]),
  }),
  v.description('<p/>'),
)

export type StorageLensTag = v.InferOutput<typeof StorageLensTagSchema>

export const StorageLensTagsSchema = v.array(v.intersect([StorageLensTagSchema, v.any()]))

export type StorageLensTags = v.InferOutput<typeof StorageLensTagsSchema>

export const GetStorageLensConfigurationTaggingResultSchema = v.partial(
  v.object({
    Tags: v.intersect([
      StorageLensTagsSchema,
      v.pipe(v.any(), v.description('The tags of S3 Storage Lens configuration requested.')),
    ]),
  }),
)

export type GetStorageLensConfigurationTaggingResult = v.InferOutput<
  typeof GetStorageLensConfigurationTaggingResultSchema
>

export const AccessPointSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of this access point.')),
    ]),
    NetworkOrigin: v.intersect([
      NetworkOriginSchema,
      v.pipe(
        v.any(),
        v.description(
          "Indicates whether this access point allows access from the public internet. If <code>VpcConfiguration</code> is specified for this access point, then <code>NetworkOrigin</code> is <code>VPC</code>, and the access point doesn't allow access from the public internet. Otherwise, <code>NetworkOrigin</code> is <code>Internet</code>, and the access point allows access from the public internet, subject to the access point and bucket access policies.",
        ),
      ),
    ]),
    VpcConfiguration: v.optional(
      v.intersect([
        VpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The virtual private cloud (VPC) configuration for this access point, if one exists.</p> <note> <p>This element is empty if this access point is an Amazon S3 on Outposts access point that is used by other Amazon Web Services.</p> </note>',
          ),
        ),
      ]),
    ),
    Bucket: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description('The name of the bucket associated with this access point.')),
    ]),
    AccessPointArn: v.optional(
      v.intersect([
        S3AccessPointArnSchema,
        v.pipe(v.any(), v.description('The ARN for the access point.')),
      ]),
    ),
    Alias: v.optional(
      v.intersect([
        AliasSchema,
        v.pipe(v.any(), v.description('The name or alias of the access point.')),
      ]),
    ),
    BucketAccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An access point used to access a bucket.'),
)

export type AccessPoint = v.InferOutput<typeof AccessPointSchema>

export const AccessPointListSchema = v.array(v.intersect([AccessPointSchema, v.any()]))

export type AccessPointList = v.InferOutput<typeof AccessPointListSchema>

export const ListAccessPointsResultSchema = v.partial(
  v.object({
    AccessPointList: v.intersect([
      AccessPointListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains identification and configuration information for one or more access points associated with the specified bucket.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonEmptyMaxLength1024StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the specified bucket has more access points than can be returned in one call to this API, this field contains a continuation token that you can provide in subsequent calls to this API to retrieve additional access points.',
        ),
      ),
    ]),
  }),
)

export type ListAccessPointsResult = v.InferOutput<typeof ListAccessPointsResultSchema>

export const ObjectLambdaAccessPointSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ObjectLambdaAccessPointNameSchema,
      v.pipe(v.any(), v.description('The name of the Object Lambda Access Point.')),
    ]),
    ObjectLambdaAccessPointArn: v.optional(
      v.intersect([
        ObjectLambdaAccessPointArnSchema,
        v.pipe(v.any(), v.description('Specifies the ARN for the Object Lambda Access Point.')),
      ]),
    ),
    Alias: v.optional(
      v.intersect([
        ObjectLambdaAccessPointAliasSchema,
        v.pipe(v.any(), v.description('The alias of the Object Lambda Access Point.')),
      ]),
    ),
  }),
  v.description(
    'An access point with an attached Lambda function used to access transformed data from an Amazon S3 bucket.',
  ),
)

export type ObjectLambdaAccessPoint = v.InferOutput<typeof ObjectLambdaAccessPointSchema>

export const ObjectLambdaAccessPointListSchema = v.array(
  v.intersect([ObjectLambdaAccessPointSchema, v.any()]),
)

export type ObjectLambdaAccessPointList = v.InferOutput<typeof ObjectLambdaAccessPointListSchema>

export const ListAccessPointsForObjectLambdaResultSchema = v.partial(
  v.object({
    ObjectLambdaAccessPointList: v.intersect([
      ObjectLambdaAccessPointListSchema,
      v.pipe(v.any(), v.description('Returns list of Object Lambda Access Points.')),
    ]),
    NextToken: v.intersect([
      NonEmptyMaxLength1024StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the list has more access points than can be returned in one call to this API, this field contains a continuation token that you can provide in subsequent calls to this API to retrieve additional access points.',
        ),
      ),
    ]),
  }),
)

export type ListAccessPointsForObjectLambdaResult = v.InferOutput<
  typeof ListAccessPointsForObjectLambdaResultSchema
>

export const StringForNextTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type StringForNextToken = v.InferOutput<typeof StringForNextTokenSchema>

export const OperationNameSchema = v.picklist([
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

export type OperationName = v.InferOutput<typeof OperationNameSchema>

export const JobListDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The ID for the specified job.')),
      ]),
      Description: v.intersect([
        NonEmptyMaxLength256StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The user-specified description that was included in the specified job's <code>Create Job</code> request.",
          ),
        ),
      ]),
      Operation: v.intersect([
        OperationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operation that the specified job is configured to run on every object listed in the manifest.',
          ),
        ),
      ]),
      Priority: v.intersect([
        JobPrioritySchema,
        v.pipe(v.any(), v.description('The current priority for the specified job.')),
      ]),
      Status: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description("The specified job's current status.")),
      ]),
      CreationTime: v.intersect([
        JobCreationTimeSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp indicating when the specified job was created.'),
        ),
      ]),
      TerminationDate: v.intersect([
        JobTerminationDateSchema,
        v.pipe(
          v.any(),
          v.description(
            "A timestamp indicating when the specified job terminated. A job's termination date is the date and time when it succeeded, failed, or was canceled.",
          ),
        ),
      ]),
      ProgressSummary: v.intersect([
        JobProgressSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the total number of tasks that the specified job has run, the number of tasks that succeeded, and the number of tasks that failed.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the configuration and status information for a single job retrieved as part of a job list.',
  ),
)

export type JobListDescriptor = v.InferOutput<typeof JobListDescriptorSchema>

export const JobListDescriptorListSchema = v.array(JobListDescriptorSchema)

export type JobListDescriptorList = v.InferOutput<typeof JobListDescriptorListSchema>

export const ListJobsResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringForNextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the <code>List Jobs</code> request produced more than the maximum number of results, you can pass this value into a subsequent <code>List Jobs</code> request in order to retrieve the next page of results.',
        ),
      ),
    ]),
    Jobs: v.intersect([
      JobListDescriptorListSchema,
      v.pipe(
        v.any(),
        v.description('The list of current jobs and jobs that have ended within the last 30 days.'),
      ),
    ]),
  }),
)

export type ListJobsResult = v.InferOutput<typeof ListJobsResultSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const MultiRegionAccessPointReportListSchema = v.array(
  v.intersect([MultiRegionAccessPointReportSchema, v.any()]),
)

export type MultiRegionAccessPointReportList = v.InferOutput<
  typeof MultiRegionAccessPointReportListSchema
>

export const ListMultiRegionAccessPointsResultSchema = v.partial(
  v.object({
    AccessPoints: v.intersect([
      MultiRegionAccessPointReportListSchema,
      v.pipe(
        v.any(),
        v.description('The list of Multi-Region Access Points associated with the user.'),
      ),
    ]),
    NextToken: v.intersect([
      NonEmptyMaxLength1024StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the specified bucket has more Multi-Region Access Points than can be returned in one call to this action, this field contains a continuation token. You can use this token tin subsequent calls to this action to retrieve additional Multi-Region Access Points.',
        ),
      ),
    ]),
  }),
)

export type ListMultiRegionAccessPointsResult = v.InferOutput<
  typeof ListMultiRegionAccessPointsResultSchema
>

export const NonEmptyMaxLength64StringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type NonEmptyMaxLength64String = v.InferOutput<typeof NonEmptyMaxLength64StringSchema>

export const RegionalBucketSchema = v.pipe(
  v.object({
    Bucket: v.intersect([BucketNameSchema, v.pipe(v.any(), v.description('<p/>'))]),
    BucketArn: v.optional(
      v.intersect([
        S3RegionalBucketArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the regional bucket.')),
      ]),
    ),
    PublicAccessBlockEnabled: v.intersect([
      PublicAccessBlockEnabledSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
    CreationDate: v.intersect([
      CreationDateSchema,
      v.pipe(v.any(), v.description('The creation date of the regional bucket')),
    ]),
    OutpostId: v.optional(
      v.intersect([
        NonEmptyMaxLength64StringSchema,
        v.pipe(v.any(), v.description('The Outposts ID of the regional bucket.')),
      ]),
    ),
  }),
  v.description('The container for the regional bucket.'),
)

export type RegionalBucket = v.InferOutput<typeof RegionalBucketSchema>

export const RegionalBucketListSchema = v.array(v.intersect([RegionalBucketSchema, v.any()]))

export type RegionalBucketList = v.InferOutput<typeof RegionalBucketListSchema>

export const ListRegionalBucketsResultSchema = v.partial(
  v.object({
    RegionalBucketList: v.intersect([
      RegionalBucketListSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
    NextToken: v.intersect([
      NonEmptyMaxLength1024StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>NextToken</code> is sent when <code>isTruncated</code> is true, which means there are more buckets that can be listed. The next list requests to Amazon S3 can be continued with this <code>NextToken</code>. <code>NextToken</code> is obfuscated and is not a real key.',
        ),
      ),
    ]),
  }),
)

export type ListRegionalBucketsResult = v.InferOutput<typeof ListRegionalBucketsResultSchema>

export const ContinuationTokenSchema = v.string()

export type ContinuationToken = v.InferOutput<typeof ContinuationTokenSchema>

export const ListStorageLensConfigurationEntrySchema = v.pipe(
  v.object({
    Id: v.intersect([
      ConfigIdSchema,
      v.pipe(v.any(), v.description('A container for the S3 Storage Lens configuration ID.')),
    ]),
    StorageLensArn: v.intersect([
      StorageLensArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the S3 Storage Lens configuration. This property is read-only.'),
      ),
    ]),
    HomeRegion: v.intersect([
      S3AWSRegionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container for the S3 Storage Lens home Region. Your metrics data is stored and retained in your designated S3 Storage Lens home Region.',
        ),
      ),
    ]),
    IsEnabled: v.optional(
      v.intersect([
        IsEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container for whether the S3 Storage Lens configuration is enabled. This property is required.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Part of <code>ListStorageLensConfigurationResult</code>. Each entry includes the description of the S3 Storage Lens configuration, its home Region, whether it is enabled, its Amazon Resource Name (ARN), and config ID.',
  ),
)

export type ListStorageLensConfigurationEntry = v.InferOutput<
  typeof ListStorageLensConfigurationEntrySchema
>

export const StorageLensConfigurationListSchema = v.array(
  v.intersect([ListStorageLensConfigurationEntrySchema, v.any()]),
)

export type StorageLensConfigurationList = v.InferOutput<typeof StorageLensConfigurationListSchema>

export const ListStorageLensConfigurationsResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      ContinuationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the request produced more than the maximum number of S3 Storage Lens configuration results, you can pass this value into a subsequent request to retrieve the next page of results.',
        ),
      ),
    ]),
    StorageLensConfigurationList: v.intersect([
      StorageLensConfigurationListSchema,
      v.pipe(v.any(), v.description('A list of S3 Storage Lens configurations.')),
    ]),
  }),
)

export type ListStorageLensConfigurationsResult = v.InferOutput<
  typeof ListStorageLensConfigurationsResultSchema
>

export const MFADeleteSchema = v.picklist(['Enabled', 'Disabled'])

export type MFADelete = v.InferOutput<typeof MFADeleteSchema>

export const PutJobTaggingResultSchema = v.partial(v.object({}))

export type PutJobTaggingResult = v.InferOutput<typeof PutJobTaggingResultSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const PutMultiRegionAccessPointPolicyResultSchema = v.partial(
  v.object({
    RequestTokenARN: v.intersect([
      AsyncRequestTokenARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        ),
      ),
    ]),
  }),
)

export type PutMultiRegionAccessPointPolicyResult = v.InferOutput<
  typeof PutMultiRegionAccessPointPolicyResultSchema
>

export const PutStorageLensConfigurationTaggingResultSchema = v.partial(v.object({}))

export type PutStorageLensConfigurationTaggingResult = v.InferOutput<
  typeof PutStorageLensConfigurationTaggingResultSchema
>

export const SubmitMultiRegionAccessPointRoutesResultSchema = v.partial(v.object({}))

export type SubmitMultiRegionAccessPointRoutesResult = v.InferOutput<
  typeof SubmitMultiRegionAccessPointRoutesResultSchema
>

export const UpdateJobPriorityResultSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The ID for the job whose priority Amazon S3 updated.')),
  ]),
  Priority: v.intersect([
    JobPrioritySchema,
    v.pipe(v.any(), v.description('The new priority assigned to the specified job.')),
  ]),
})

export type UpdateJobPriorityResult = v.InferOutput<typeof UpdateJobPriorityResultSchema>

export const UpdateJobStatusResultSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The ID for the job whose status was updated.')),
    ]),
    Status: v.intersect([
      JobStatusSchema,
      v.pipe(v.any(), v.description('The current status for the specified job.')),
    ]),
    StatusUpdateReason: v.intersect([
      JobStatusUpdateReasonSchema,
      v.pipe(v.any(), v.description("The reason that the specified job's status was updated.")),
    ]),
  }),
)

export type UpdateJobStatusResult = v.InferOutput<typeof UpdateJobStatusResultSchema>

export const JobStatusExceptionSchema = v.any()

export type JobStatusException = v.InferOutput<typeof JobStatusExceptionSchema>

export const BucketCannedACLSchema = v.picklist([
  'private',
  'public-read',
  'public-read-write',
  'authenticated-read',
])

export type BucketCannedACL = v.InferOutput<typeof BucketCannedACLSchema>

export const ConfirmRemoveSelfBucketAccessSchema = v.boolean()

export type ConfirmRemoveSelfBucketAccess = v.InferOutput<
  typeof ConfirmRemoveSelfBucketAccessSchema
>

export const CreateAccessPointForObjectLambdaRequestSchema = v.object({
  Configuration: v.intersect([
    ObjectLambdaConfigurationSchema,
    v.pipe(v.any(), v.description('Object Lambda Access Point configuration as a JSON document.')),
  ]),
})

export type CreateAccessPointForObjectLambdaRequest = v.InferOutput<
  typeof CreateAccessPointForObjectLambdaRequestSchema
>

export const CreateAccessPointRequestSchema = v.object({
  Bucket: v.intersect([
    BucketNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the bucket that you want to associate this access point with.</p> <p>For using this parameter with Amazon S3 on Outposts with the REST API, you must specify the name and the x-amz-outpost-id as well.</p> <p>For using this parameter with S3 on Outposts with the Amazon Web Services SDK and CLI, you must specify the ARN of the bucket accessed in the format <code>arn:aws:s3-outposts:&lt;Region&gt;:&lt;account-id&gt;:outpost/&lt;outpost-id&gt;/bucket/&lt;my-bucket-name&gt;</code>. For example, to access the bucket <code>reports</code> through Outpost <code>my-outpost</code> owned by account <code>123456789012</code> in Region <code>us-west-2</code>, use the URL encoding of <code>arn:aws:s3-outposts:us-west-2:123456789012:outpost/my-outpost/bucket/reports</code>. The value must be URL encoded. </p>',
      ),
    ),
  ]),
  VpcConfiguration: v.optional(
    v.intersect([
      VpcConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you include this field, Amazon S3 restricts access to this access point to requests from the specified virtual private cloud (VPC).</p> <note> <p>This is required for creating an access point for Amazon S3 on Outposts buckets.</p> </note>',
        ),
      ),
    ]),
  ),
  PublicAccessBlockConfiguration: v.optional(
    v.intersect([
      PublicAccessBlockConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The <code>PublicAccessBlock</code> configuration that you want to apply to the access point. ',
        ),
      ),
    ]),
  ),
  BucketAccountId: v.optional(
    v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
        ),
      ),
    ]),
  ),
})

export type CreateAccessPointRequest = v.InferOutput<typeof CreateAccessPointRequestSchema>

export const CreateBucketConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      LocationConstraint: v.intersect([
        BucketLocationConstraintSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Region where the bucket will be created. If you are creating a bucket on the US East (N. Virginia) Region (us-east-1), you do not need to specify the location. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The container for the bucket configuration.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  ),
)

export type CreateBucketConfiguration = v.InferOutput<typeof CreateBucketConfigurationSchema>

export const GrantFullControlSchema = v.string()

export type GrantFullControl = v.InferOutput<typeof GrantFullControlSchema>

export const GrantReadSchema = v.string()

export type GrantRead = v.InferOutput<typeof GrantReadSchema>

export const GrantReadACPSchema = v.string()

export type GrantReadACP = v.InferOutput<typeof GrantReadACPSchema>

export const GrantWriteSchema = v.string()

export type GrantWrite = v.InferOutput<typeof GrantWriteSchema>

export const GrantWriteACPSchema = v.string()

export type GrantWriteACP = v.InferOutput<typeof GrantWriteACPSchema>

export const ObjectLockEnabledForBucketSchema = v.boolean()

export type ObjectLockEnabledForBucket = v.InferOutput<typeof ObjectLockEnabledForBucketSchema>

export const CreateBucketRequestSchema = v.partial(
  v.object({
    CreateBucketConfiguration: v.intersect([
      CreateBucketConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The configuration information for the bucket.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type CreateBucketRequest = v.InferOutput<typeof CreateBucketRequestSchema>

export const LocationSchema = v.string()

export type Location = v.InferOutput<typeof LocationSchema>

export const CreateJobRequestSchema = v.object({
  ConfirmationRequired: v.optional(
    v.intersect([
      ConfirmationRequiredSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether confirmation is required before Amazon S3 runs the job. Confirmation is only required for jobs created through the Amazon S3 console.',
        ),
      ),
    ]),
  ),
  Operation: v.intersect([
    JobOperationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The action that you want this job to perform on every object listed in the manifest. For more information about the available actions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-actions.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
      ),
    ),
  ]),
  Report: v.intersect([
    JobReportSchema,
    v.pipe(
      v.any(),
      v.description('Configuration parameters for the optional job-completion report.'),
    ),
  ]),
  ClientRequestToken: v.intersect([
    NonEmptyMaxLength64StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "An idempotency token to ensure that you don't accidentally submit the same request twice. You can use any string up to the maximum length.",
      ),
    ),
  ]),
  Manifest: v.optional(
    v.intersect([
      JobManifestSchema,
      v.pipe(v.any(), v.description('Configuration parameters for the manifest.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      NonEmptyMaxLength256StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A description for this job. You can use any string within the permitted length. Descriptions don't need to be unique and can be used for multiple jobs.",
        ),
      ),
    ]),
  ),
  Priority: v.intersect([
    JobPrioritySchema,
    v.pipe(
      v.any(),
      v.description(
        'The numerical priority for this job. Higher numbers indicate higher priority.',
      ),
    ),
  ]),
  RoleArn: v.intersect([
    IAMRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "The Amazon Resource Name (ARN) for the Identity and Access Management (IAM) role that Batch Operations will use to run this job's action on every object in the manifest.",
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      S3TagSetSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of tags to associate with the S3 Batch Operations job. This is an optional parameter. ',
        ),
      ),
    ]),
  ),
  ManifestGenerator: v.optional(
    v.intersect([
      JobManifestGeneratorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The attribute container for the ManifestGenerator details. Jobs must be created with either a manifest file or a ManifestGenerator, but not both.',
        ),
      ),
    ]),
  ),
})

export type CreateJobRequest = v.InferOutput<typeof CreateJobRequestSchema>

export const MultiRegionAccessPointClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.maxCodePoints(64),
)

export type MultiRegionAccessPointClientToken = v.InferOutput<
  typeof MultiRegionAccessPointClientTokenSchema
>

export const CreateMultiRegionAccessPointRequestSchema = v.object({
  ClientToken: v.intersect([
    MultiRegionAccessPointClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'An idempotency token used to identify the request and guarantee that requests are unique.',
      ),
    ),
  ]),
  Details: v.intersect([
    CreateMultiRegionAccessPointInputSchema,
    v.pipe(
      v.any(),
      v.description('A container element containing details about the Multi-Region Access Point.'),
    ),
  ]),
})

export type CreateMultiRegionAccessPointRequest = v.InferOutput<
  typeof CreateMultiRegionAccessPointRequestSchema
>

export const DeleteAccessPointForObjectLambdaRequestSchema = v.partial(v.object({}))

export type DeleteAccessPointForObjectLambdaRequest = v.InferOutput<
  typeof DeleteAccessPointForObjectLambdaRequestSchema
>

export const DeleteAccessPointPolicyForObjectLambdaRequestSchema = v.partial(v.object({}))

export type DeleteAccessPointPolicyForObjectLambdaRequest = v.InferOutput<
  typeof DeleteAccessPointPolicyForObjectLambdaRequestSchema
>

export const DeleteAccessPointPolicyRequestSchema = v.partial(v.object({}))

export type DeleteAccessPointPolicyRequest = v.InferOutput<
  typeof DeleteAccessPointPolicyRequestSchema
>

export const DeleteAccessPointRequestSchema = v.partial(v.object({}))

export type DeleteAccessPointRequest = v.InferOutput<typeof DeleteAccessPointRequestSchema>

export const DeleteBucketLifecycleConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteBucketLifecycleConfigurationRequest = v.InferOutput<
  typeof DeleteBucketLifecycleConfigurationRequestSchema
>

export const DeleteBucketPolicyRequestSchema = v.partial(v.object({}))

export type DeleteBucketPolicyRequest = v.InferOutput<typeof DeleteBucketPolicyRequestSchema>

export const DeleteBucketReplicationRequestSchema = v.partial(v.object({}))

export type DeleteBucketReplicationRequest = v.InferOutput<
  typeof DeleteBucketReplicationRequestSchema
>

export const DeleteBucketRequestSchema = v.partial(v.object({}))

export type DeleteBucketRequest = v.InferOutput<typeof DeleteBucketRequestSchema>

export const DeleteBucketTaggingRequestSchema = v.partial(v.object({}))

export type DeleteBucketTaggingRequest = v.InferOutput<typeof DeleteBucketTaggingRequestSchema>

export const DeleteJobTaggingRequestSchema = v.partial(v.object({}))

export type DeleteJobTaggingRequest = v.InferOutput<typeof DeleteJobTaggingRequestSchema>

export const DeleteMultiRegionAccessPointRequestSchema = v.object({
  ClientToken: v.intersect([
    MultiRegionAccessPointClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'An idempotency token used to identify the request and guarantee that requests are unique.',
      ),
    ),
  ]),
  Details: v.intersect([
    DeleteMultiRegionAccessPointInputSchema,
    v.pipe(
      v.any(),
      v.description('A container element containing details about the Multi-Region Access Point.'),
    ),
  ]),
})

export type DeleteMultiRegionAccessPointRequest = v.InferOutput<
  typeof DeleteMultiRegionAccessPointRequestSchema
>

export const DeletePublicAccessBlockRequestSchema = v.partial(v.object({}))

export type DeletePublicAccessBlockRequest = v.InferOutput<
  typeof DeletePublicAccessBlockRequestSchema
>

export const DeleteStorageLensConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteStorageLensConfigurationRequest = v.InferOutput<
  typeof DeleteStorageLensConfigurationRequestSchema
>

export const DeleteStorageLensConfigurationTaggingRequestSchema = v.partial(v.object({}))

export type DeleteStorageLensConfigurationTaggingRequest = v.InferOutput<
  typeof DeleteStorageLensConfigurationTaggingRequestSchema
>

export const DescribeJobRequestSchema = v.partial(v.object({}))

export type DescribeJobRequest = v.InferOutput<typeof DescribeJobRequestSchema>

export const DescribeMultiRegionAccessPointOperationRequestSchema = v.partial(v.object({}))

export type DescribeMultiRegionAccessPointOperationRequest = v.InferOutput<
  typeof DescribeMultiRegionAccessPointOperationRequestSchema
>

export const GetAccessPointConfigurationForObjectLambdaRequestSchema = v.partial(v.object({}))

export type GetAccessPointConfigurationForObjectLambdaRequest = v.InferOutput<
  typeof GetAccessPointConfigurationForObjectLambdaRequestSchema
>

export const GetAccessPointForObjectLambdaRequestSchema = v.partial(v.object({}))

export type GetAccessPointForObjectLambdaRequest = v.InferOutput<
  typeof GetAccessPointForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyForObjectLambdaRequestSchema = v.partial(v.object({}))

export type GetAccessPointPolicyForObjectLambdaRequest = v.InferOutput<
  typeof GetAccessPointPolicyForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyRequestSchema = v.partial(v.object({}))

export type GetAccessPointPolicyRequest = v.InferOutput<typeof GetAccessPointPolicyRequestSchema>

export const GetAccessPointPolicyStatusForObjectLambdaRequestSchema = v.partial(v.object({}))

export type GetAccessPointPolicyStatusForObjectLambdaRequest = v.InferOutput<
  typeof GetAccessPointPolicyStatusForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyStatusRequestSchema = v.partial(v.object({}))

export type GetAccessPointPolicyStatusRequest = v.InferOutput<
  typeof GetAccessPointPolicyStatusRequestSchema
>

export const GetAccessPointRequestSchema = v.partial(v.object({}))

export type GetAccessPointRequest = v.InferOutput<typeof GetAccessPointRequestSchema>

export const GetBucketLifecycleConfigurationRequestSchema = v.partial(v.object({}))

export type GetBucketLifecycleConfigurationRequest = v.InferOutput<
  typeof GetBucketLifecycleConfigurationRequestSchema
>

export const GetBucketPolicyRequestSchema = v.partial(v.object({}))

export type GetBucketPolicyRequest = v.InferOutput<typeof GetBucketPolicyRequestSchema>

export const GetBucketReplicationRequestSchema = v.partial(v.object({}))

export type GetBucketReplicationRequest = v.InferOutput<typeof GetBucketReplicationRequestSchema>

export const GetBucketRequestSchema = v.partial(v.object({}))

export type GetBucketRequest = v.InferOutput<typeof GetBucketRequestSchema>

export const GetBucketTaggingRequestSchema = v.partial(v.object({}))

export type GetBucketTaggingRequest = v.InferOutput<typeof GetBucketTaggingRequestSchema>

export const GetBucketVersioningRequestSchema = v.partial(v.object({}))

export type GetBucketVersioningRequest = v.InferOutput<typeof GetBucketVersioningRequestSchema>

export const GetJobTaggingRequestSchema = v.partial(v.object({}))

export type GetJobTaggingRequest = v.InferOutput<typeof GetJobTaggingRequestSchema>

export const GetMultiRegionAccessPointPolicyRequestSchema = v.partial(v.object({}))

export type GetMultiRegionAccessPointPolicyRequest = v.InferOutput<
  typeof GetMultiRegionAccessPointPolicyRequestSchema
>

export const GetMultiRegionAccessPointPolicyStatusRequestSchema = v.partial(v.object({}))

export type GetMultiRegionAccessPointPolicyStatusRequest = v.InferOutput<
  typeof GetMultiRegionAccessPointPolicyStatusRequestSchema
>

export const GetMultiRegionAccessPointRequestSchema = v.partial(v.object({}))

export type GetMultiRegionAccessPointRequest = v.InferOutput<
  typeof GetMultiRegionAccessPointRequestSchema
>

export const GetMultiRegionAccessPointRoutesRequestSchema = v.partial(v.object({}))

export type GetMultiRegionAccessPointRoutesRequest = v.InferOutput<
  typeof GetMultiRegionAccessPointRoutesRequestSchema
>

export const GetPublicAccessBlockRequestSchema = v.partial(v.object({}))

export type GetPublicAccessBlockRequest = v.InferOutput<typeof GetPublicAccessBlockRequestSchema>

export const GetStorageLensConfigurationRequestSchema = v.partial(v.object({}))

export type GetStorageLensConfigurationRequest = v.InferOutput<
  typeof GetStorageLensConfigurationRequestSchema
>

export const GetStorageLensConfigurationTaggingRequestSchema = v.partial(v.object({}))

export type GetStorageLensConfigurationTaggingRequest = v.InferOutput<
  typeof GetStorageLensConfigurationTaggingRequestSchema
>

export const JobStatusListSchema = v.array(JobStatusSchema)

export type JobStatusList = v.InferOutput<typeof JobStatusListSchema>

export const LifecycleConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Rules: v.intersect([
        LifecycleRulesSchema,
        v.pipe(
          v.any(),
          v.description('A lifecycle rule for individual objects in an Outposts bucket. '),
        ),
      ]),
    }),
  ),
  v.description('The container for the Outposts bucket lifecycle configuration.'),
)

export type LifecycleConfiguration = v.InferOutput<typeof LifecycleConfigurationSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAccessPointsForObjectLambdaRequestSchema = v.partial(v.object({}))

export type ListAccessPointsForObjectLambdaRequest = v.InferOutput<
  typeof ListAccessPointsForObjectLambdaRequestSchema
>

export const ListAccessPointsRequestSchema = v.partial(v.object({}))

export type ListAccessPointsRequest = v.InferOutput<typeof ListAccessPointsRequestSchema>

export const ListJobsRequestSchema = v.partial(v.object({}))

export type ListJobsRequest = v.InferOutput<typeof ListJobsRequestSchema>

export const ListMultiRegionAccessPointsRequestSchema = v.partial(v.object({}))

export type ListMultiRegionAccessPointsRequest = v.InferOutput<
  typeof ListMultiRegionAccessPointsRequestSchema
>

export const ListRegionalBucketsRequestSchema = v.partial(v.object({}))

export type ListRegionalBucketsRequest = v.InferOutput<typeof ListRegionalBucketsRequestSchema>

export const ListStorageLensConfigurationsRequestSchema = v.partial(v.object({}))

export type ListStorageLensConfigurationsRequest = v.InferOutput<
  typeof ListStorageLensConfigurationsRequestSchema
>

export const MFASchema = v.string()

export type MFA = v.InferOutput<typeof MFASchema>

export const PutAccessPointConfigurationForObjectLambdaRequestSchema = v.object({
  Configuration: v.intersect([
    ObjectLambdaConfigurationSchema,
    v.pipe(v.any(), v.description('Object Lambda Access Point configuration document.')),
  ]),
})

export type PutAccessPointConfigurationForObjectLambdaRequest = v.InferOutput<
  typeof PutAccessPointConfigurationForObjectLambdaRequestSchema
>

export const PutAccessPointPolicyForObjectLambdaRequestSchema = v.object({
  Policy: v.intersect([
    ObjectLambdaPolicySchema,
    v.pipe(v.any(), v.description('Object Lambda Access Point resource policy document.')),
  ]),
})

export type PutAccessPointPolicyForObjectLambdaRequest = v.InferOutput<
  typeof PutAccessPointPolicyForObjectLambdaRequestSchema
>

export const PutAccessPointPolicyRequestSchema = v.object({
  Policy: v.intersect([
    PolicySchema,
    v.pipe(
      v.any(),
      v.description(
        'The policy that you want to apply to the specified access point. For more information about access point policies, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html">Managing data access with Amazon S3 access points</a> in the <i>Amazon S3 User Guide</i>.',
      ),
    ),
  ]),
})

export type PutAccessPointPolicyRequest = v.InferOutput<typeof PutAccessPointPolicyRequestSchema>

export const PutBucketLifecycleConfigurationRequestSchema = v.partial(
  v.object({
    LifecycleConfiguration: v.intersect([
      LifecycleConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Container for lifecycle rules. You can add as many as 1,000 rules.'),
      ),
    ]),
  }),
)

export type PutBucketLifecycleConfigurationRequest = v.InferOutput<
  typeof PutBucketLifecycleConfigurationRequestSchema
>

export const PutBucketPolicyRequestSchema = v.object({
  Policy: v.intersect([
    PolicySchema,
    v.pipe(v.any(), v.description('The bucket policy as a JSON document.')),
  ]),
})

export type PutBucketPolicyRequest = v.InferOutput<typeof PutBucketPolicyRequestSchema>

export const PutBucketReplicationRequestSchema = v.object({
  ReplicationConfiguration: v.intersect([
    ReplicationConfigurationSchema,
    v.pipe(v.any(), v.description('<p/>')),
  ]),
})

export type PutBucketReplicationRequest = v.InferOutput<typeof PutBucketReplicationRequestSchema>

export const TaggingSchema = v.pipe(
  v.object({
    TagSet: v.intersect([
      S3TagSetSchema,
      v.pipe(v.any(), v.description('A collection for a set of tags.')),
    ]),
  }),
  v.description('<p/>'),
)

export type Tagging = v.InferOutput<typeof TaggingSchema>

export const PutBucketTaggingRequestSchema = v.object({
  Tagging: v.intersect([TaggingSchema, v.pipe(v.any(), v.description('<p/>'))]),
})

export type PutBucketTaggingRequest = v.InferOutput<typeof PutBucketTaggingRequestSchema>

export const VersioningConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      MFADelete: v.intersect([
        MFADeleteSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether MFA delete is enabled or disabled in the bucket versioning configuration for the S3 on Outposts bucket.',
          ),
        ),
      ]),
      Status: v.intersect([
        BucketVersioningStatusSchema,
        v.pipe(v.any(), v.description('Sets the versioning state of the S3 on Outposts bucket.')),
      ]),
    }),
  ),
  v.description(
    'Describes the versioning state of an Amazon S3 on Outposts bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutBucketVersioning.html">PutBucketVersioning</a>.',
  ),
)

export type VersioningConfiguration = v.InferOutput<typeof VersioningConfigurationSchema>

export const PutBucketVersioningRequestSchema = v.object({
  VersioningConfiguration: v.intersect([
    VersioningConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('The root-level tag for the <code>VersioningConfiguration</code> parameters.'),
    ),
  ]),
})

export type PutBucketVersioningRequest = v.InferOutput<typeof PutBucketVersioningRequestSchema>

export const PutJobTaggingRequestSchema = v.object({
  Tags: v.intersect([
    S3TagSetSchema,
    v.pipe(
      v.any(),
      v.description('The set of tags to associate with the S3 Batch Operations job.'),
    ),
  ]),
})

export type PutJobTaggingRequest = v.InferOutput<typeof PutJobTaggingRequestSchema>

export const PutMultiRegionAccessPointPolicyRequestSchema = v.object({
  ClientToken: v.intersect([
    MultiRegionAccessPointClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'An idempotency token used to identify the request and guarantee that requests are unique.',
      ),
    ),
  ]),
  Details: v.intersect([
    PutMultiRegionAccessPointPolicyInputSchema,
    v.pipe(
      v.any(),
      v.description(
        'A container element containing the details of the policy for the Multi-Region Access Point.',
      ),
    ),
  ]),
})

export type PutMultiRegionAccessPointPolicyRequest = v.InferOutput<
  typeof PutMultiRegionAccessPointPolicyRequestSchema
>

export const PutPublicAccessBlockRequestSchema = v.object({
  PublicAccessBlockConfiguration: v.intersect([
    PublicAccessBlockConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>PublicAccessBlock</code> configuration that you want to apply to the specified Amazon Web Services account.',
      ),
    ),
  ]),
})

export type PutPublicAccessBlockRequest = v.InferOutput<typeof PutPublicAccessBlockRequestSchema>

export const PutStorageLensConfigurationRequestSchema = v.object({
  StorageLensConfiguration: v.intersect([
    StorageLensConfigurationSchema,
    v.pipe(v.any(), v.description('The S3 Storage Lens configuration.')),
  ]),
  Tags: v.optional(
    v.intersect([
      StorageLensTagsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The tag set of the S3 Storage Lens configuration.</p> <note> <p>You can set up to a maximum of 50 tags.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type PutStorageLensConfigurationRequest = v.InferOutput<
  typeof PutStorageLensConfigurationRequestSchema
>

export const PutStorageLensConfigurationTaggingRequestSchema = v.object({
  Tags: v.intersect([
    StorageLensTagsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The tag set of the S3 Storage Lens configuration.</p> <note> <p>You can set up to a maximum of 50 tags.</p> </note>',
      ),
    ),
  ]),
})

export type PutStorageLensConfigurationTaggingRequest = v.InferOutput<
  typeof PutStorageLensConfigurationTaggingRequestSchema
>

export const RequestedJobStatusSchema = v.picklist(['Cancelled', 'Ready'])

export type RequestedJobStatus = v.InferOutput<typeof RequestedJobStatusSchema>

export const SubmitMultiRegionAccessPointRoutesRequestSchema = v.object({
  RouteUpdates: v.intersect([
    RouteListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The different routes that make up the new route configuration. Active routes return a value of <code>100</code>, and passive routes return a value of <code>0</code>.',
      ),
    ),
  ]),
})

export type SubmitMultiRegionAccessPointRoutesRequest = v.InferOutput<
  typeof SubmitMultiRegionAccessPointRoutesRequestSchema
>

export const UpdateJobPriorityRequestSchema = v.partial(v.object({}))

export type UpdateJobPriorityRequest = v.InferOutput<typeof UpdateJobPriorityRequestSchema>

export const UpdateJobStatusRequestSchema = v.partial(v.object({}))

export type UpdateJobStatusRequest = v.InferOutput<typeof UpdateJobStatusRequestSchema>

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

export const getV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
      v.minCodePoints(3),
      v.maxCodePoints(45),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
      v.minCodePoints(3),
      v.maxCodePoints(45),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
      v.minCodePoints(3),
      v.maxCodePoints(45),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820BucketNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-acl': v.picklist([
        'private',
        'public-read',
        'public-read-write',
        'authenticated-read',
      ]),
      'x-amz-grant-full-control': v.string(),
      'x-amz-grant-read': v.string(),
      'x-amz-grant-read-acp': v.string(),
      'x-amz-grant-write': v.string(),
      'x-amz-grant-write-acp': v.string(),
      'x-amz-bucket-object-lock-enabled': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'x-amz-outpost-id': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
})

export const getV20180820JobsXAmzAccountIdHandler = defineHandler({
  query: v.partial(
    v.object({
      jobStatuses: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(JobStatusSchema),
      ),
      nextToken: v.pipe(
        v.string(),
        v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const postV20180820JobsXAmzAccountIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const postV20180820AsyncRequestsMrapCreateXAmzAccountIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
      v.minCodePoints(3),
      v.maxCodePoints(45),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
      v.minCodePoints(3),
      v.maxCodePoints(45),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler =
  defineHandler({
    param: v.object({
      name: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
        v.minCodePoints(3),
        v.maxCodePoints(45),
      ),
    }),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
    }),
  })

export const getV20180820BucketNameXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820BucketNameXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
    'x-amz-confirm-remove-self-bucket-access': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const deleteV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-\_]+/), v.minCodePoints(5), v.maxCodePoints(36)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-\_]+/), v.minCodePoints(5), v.maxCodePoints(36)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-\_]+/), v.minCodePoints(5), v.maxCodePoints(36)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const postV20180820AsyncRequestsMrapDeleteXAmzAccountIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: v.object({
    storagelensid: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9\-\_\.]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: v.object({
    storagelensid: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9\-\_\.]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: v.object({
    storagelensid: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9\-\_\.]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({
    storagelensid: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9\-\_\.]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({
    storagelensid: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9\-\_\.]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const deleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: v.object({
    storagelensid: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9\-\_\.]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820JobsIdXAmzAccountIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-\_]+/), v.minCodePoints(5), v.maxCodePoints(36)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820AsyncRequestsMrapRequestTokenXAmzAccountIdHandler = defineHandler({
  param: v.object({
    request_token: v.pipe(v.string(), v.regex(/arn:.+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler =
  defineHandler({
    param: v.object({
      name: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
        v.minCodePoints(3),
        v.maxCodePoints(45),
      ),
    }),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
    }),
  })

export const putV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler =
  defineHandler({
    param: v.object({
      name: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
        v.minCodePoints(3),
        v.maxCodePoints(45),
      ),
    }),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
    }),
  })

export const getV20180820AccesspointNamePolicyStatusXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdHandler =
  defineHandler({
    param: v.object({
      name: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
        v.minCodePoints(3),
        v.maxCodePoints(45),
      ),
    }),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
    }),
  })

export const getV20180820BucketNameVersioningXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const putV20180820BucketNameVersioningXAmzAccountIdHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
    'x-amz-mfa': v.optional(v.string()),
  }),
})

export const getV20180820MrapInstancesNameXAmzAccountIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820MrapInstancesNamePolicyXAmzAccountIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820MrapInstancesNamePolicystatusXAmzAccountIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler = defineHandler({
  param: v.object({
    mrap: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\:.-]{3,200}$/), v.maxCodePoints(200)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const patchV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler = defineHandler({
  param: v.object({
    mrap: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\:.-]{3,200}$/), v.maxCodePoints(200)),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820AccesspointXAmzAccountIdHandler = defineHandler({
  query: v.partial(
    v.object({
      bucket: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820AccesspointforobjectlambdaXAmzAccountIdHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820MrapInstancesXAmzAccountIdHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const getV20180820BucketXAmzAccountIdHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
    'x-amz-outpost-id': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
  }),
})

export const getV20180820StoragelensXAmzAccountIdHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const postV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const postV20180820JobsIdPriorityXAmzAccountIdPriorityHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-\_]+/), v.minCodePoints(5), v.maxCodePoints(36)),
  }),
  query: v.object({
    priority: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})

export const postV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-\_]+/), v.minCodePoints(5), v.maxCodePoints(36)),
  }),
  query: v.object({
    requestedJobStatus: v.picklist(['Cancelled', 'Ready']),
    statusUpdateReason: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-account-id': v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(64)),
  }),
})
