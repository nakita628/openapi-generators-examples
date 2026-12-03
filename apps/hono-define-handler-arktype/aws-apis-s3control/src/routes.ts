import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const S3AccessPointArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type S3AccessPointArn = typeof S3AccessPointArnSchema.infer

export const AliasSchema = type('string')
  .and(/^[0-9a-z\\-]{63}/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type Alias = typeof AliasSchema.infer

export const CreateAccessPointResultSchema = type({
  'AccessPointArn?': type(S3AccessPointArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the access point.</p> <note> <p>This is only supported by Amazon S3 on Outposts.</p> </note>',
    ),
  ),
  'Alias?': type(AliasSchema).and(
    type('unknown').describe('The name or alias of the access point.'),
  ),
})

export type CreateAccessPointResult = typeof CreateAccessPointResultSchema.infer

export const VpcIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type VpcId = typeof VpcIdSchema.infer

export const SettingSchema = type('boolean')

export type Setting = typeof SettingSchema.infer

export const ObjectLambdaAccessPointArnSchema = type('string')
  .and(/arn:[^:]+:s3-object-lambda:[^:]*:\d{12}:accesspoint\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ObjectLambdaAccessPointArn = typeof ObjectLambdaAccessPointArnSchema.infer

export const ObjectLambdaAccessPointAliasValueSchema = type('string')
  .and(/^[0-9a-z\\-]{3,63}/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type ObjectLambdaAccessPointAliasValue = typeof ObjectLambdaAccessPointAliasValueSchema.infer

export const ObjectLambdaAccessPointAliasStatusSchema = type("'PROVISIONING' | 'READY'")

export type ObjectLambdaAccessPointAliasStatus =
  typeof ObjectLambdaAccessPointAliasStatusSchema.infer

export const ObjectLambdaAccessPointAliasSchema = type({
  'Value?': type(ObjectLambdaAccessPointAliasValueSchema).and(
    type('unknown').describe('The alias value of the Object Lambda Access Point.'),
  ),
  'Status?': type(ObjectLambdaAccessPointAliasStatusSchema).and(
    type('unknown').describe(
      'The status of the Object Lambda Access Point alias. If the status is <code>PROVISIONING</code>, the Object Lambda Access Point is provisioning the alias and the alias is not ready for use yet. If the status is <code>READY</code>, the Object Lambda Access Point alias is successfully provisioned and ready for use.',
    ),
  ),
}).describe(
  'The alias of an Object Lambda Access Point. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/olap-use.html#ol-access-points-alias">How to use a bucket-style alias for your S3 bucket Object Lambda Access Point</a>.',
)

export type ObjectLambdaAccessPointAlias = typeof ObjectLambdaAccessPointAliasSchema.infer

export const CreateAccessPointForObjectLambdaResultSchema = type({
  'ObjectLambdaAccessPointArn?': type(ObjectLambdaAccessPointArnSchema).and(
    type('unknown').describe('Specifies the ARN for the Object Lambda Access Point.'),
  ),
  'Alias?': type(ObjectLambdaAccessPointAliasSchema).and(
    type('unknown').describe('The alias of the Object Lambda Access Point.'),
  ),
})

export type CreateAccessPointForObjectLambdaResult =
  typeof CreateAccessPointForObjectLambdaResultSchema.infer

export const ObjectLambdaSupportingAccessPointArnSchema = type('string')
  .and(/arn:[^:]+:s3:[^:]*:\d{12}:accesspoint\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ObjectLambdaSupportingAccessPointArn =
  typeof ObjectLambdaSupportingAccessPointArnSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ObjectLambdaAllowedFeatureSchema = type(
  "'GetObject-Range' | 'GetObject-PartNumber' | 'HeadObject-Range' | 'HeadObject-PartNumber'",
)

export type ObjectLambdaAllowedFeature = typeof ObjectLambdaAllowedFeatureSchema.infer

export const ObjectLambdaAllowedFeaturesListSchema = type(
  type(ObjectLambdaAllowedFeatureSchema).and('unknown'),
).array()

export type ObjectLambdaAllowedFeaturesList = typeof ObjectLambdaAllowedFeaturesListSchema.infer

export const ObjectLambdaTransformationConfigurationActionSchema = type(
  "'GetObject' | 'HeadObject' | 'ListObjects' | 'ListObjectsV2'",
)

export type ObjectLambdaTransformationConfigurationAction =
  typeof ObjectLambdaTransformationConfigurationActionSchema.infer

export const ObjectLambdaTransformationConfigurationActionsListSchema = type(
  type(ObjectLambdaTransformationConfigurationActionSchema).and('unknown'),
).array()

export type ObjectLambdaTransformationConfigurationActionsList =
  typeof ObjectLambdaTransformationConfigurationActionsListSchema.infer

export const FunctionArnStringSchema = type('string')
  .and(
    /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FunctionArnString = typeof FunctionArnStringSchema.infer

export const AwsLambdaTransformationPayloadSchema = type('string')

export type AwsLambdaTransformationPayload = typeof AwsLambdaTransformationPayloadSchema.infer

export const AwsLambdaTransformationSchema = type({
  FunctionArn: type(FunctionArnStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Lambda function.'),
  ),
  'FunctionPayload?': type(AwsLambdaTransformationPayloadSchema).and(
    type('unknown').describe(
      'Additional JSON that provides supplemental data to the Lambda function used to transform objects.',
    ),
  ),
}).describe('Lambda function used to transform objects through an Object Lambda Access Point.')

export type AwsLambdaTransformation = typeof AwsLambdaTransformationSchema.infer

export const ObjectLambdaContentTransformationSchema = type({
  'AwsLambda?': type(AwsLambdaTransformationSchema).and(
    type('unknown').describe('A container for an Lambda function.'),
  ),
}).describe('A container for AwsLambdaTransformation.')

export type ObjectLambdaContentTransformation = typeof ObjectLambdaContentTransformationSchema.infer

export const ObjectLambdaTransformationConfigurationSchema = type({
  Actions: type(ObjectLambdaTransformationConfigurationActionsListSchema).and(
    type('unknown').describe(
      'A container for the action of an Object Lambda Access Point configuration. Valid inputs are <code>GetObject</code>, <code>ListObjects</code>, <code>HeadObject</code>, and <code>ListObjectsV2</code>.',
    ),
  ),
  ContentTransformation: type(ObjectLambdaContentTransformationSchema).and(
    type('unknown').describe(
      'A container for the content transformation of an Object Lambda Access Point configuration.',
    ),
  ),
}).describe('A configuration used when creating an Object Lambda Access Point transformation.')

export type ObjectLambdaTransformationConfiguration =
  typeof ObjectLambdaTransformationConfigurationSchema.infer

export const ObjectLambdaTransformationConfigurationsListSchema = type(
  type(ObjectLambdaTransformationConfigurationSchema).and('unknown'),
).array()

export type ObjectLambdaTransformationConfigurationsList =
  typeof ObjectLambdaTransformationConfigurationsListSchema.infer

export const S3RegionalBucketArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type S3RegionalBucketArn = typeof S3RegionalBucketArnSchema.infer

export const CreateBucketResultSchema = type({
  'BucketArn?': type(S3RegionalBucketArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the bucket.</p> <p>For using this parameter with Amazon S3 on Outposts with the REST API, you must specify the name and the x-amz-outpost-id as well.</p> <p>For using this parameter with S3 on Outposts with the Amazon Web Services SDK and CLI, you must specify the ARN of the bucket accessed in the format <code>arn:aws:s3-outposts:&lt;Region&gt;:&lt;account-id&gt;:outpost/&lt;outpost-id&gt;/bucket/&lt;my-bucket-name&gt;</code>. For example, to access the bucket <code>reports</code> through Outpost <code>my-outpost</code> owned by account <code>123456789012</code> in Region <code>us-west-2</code>, use the URL encoding of <code>arn:aws:s3-outposts:us-west-2:123456789012:outpost/my-outpost/bucket/reports</code>. The value must be URL encoded. </p>',
    ),
  ),
})

export type CreateBucketResult = typeof CreateBucketResultSchema.infer

export const BucketLocationConstraintSchema = type(
  "'EU' | 'eu-west-1' | 'us-west-1' | 'us-west-2' | 'ap-south-1' | 'ap-southeast-1' | 'ap-southeast-2' | 'ap-northeast-1' | 'sa-east-1' | 'cn-north-1' | 'eu-central-1'",
)

export type BucketLocationConstraint = typeof BucketLocationConstraintSchema.infer

export const BucketAlreadyExistsSchema = type('unknown')

export type BucketAlreadyExists = typeof BucketAlreadyExistsSchema.infer

export const BucketAlreadyOwnedByYouSchema = type('unknown')

export type BucketAlreadyOwnedByYou = typeof BucketAlreadyOwnedByYouSchema.infer

export const JobIdSchema = type('string')
  .and(/[a-zA-Z0-9\-\_]+/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type JobId = typeof JobIdSchema.infer

export const CreateJobResultSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The ID for this job. Amazon S3 generates this ID automatically and returns it after a successful <code>Create Job</code> request.',
    ),
  ),
})

export type CreateJobResult = typeof CreateJobResultSchema.infer

export const LambdaInvokeOperationSchema = type({
  'FunctionArn?': type(FunctionArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the Lambda function that the specified job will invoke on every object in the manifest.',
    ),
  ),
}).describe('Contains the configuration parameters for a <code>Lambda Invoke</code> operation.')

export type LambdaInvokeOperation = typeof LambdaInvokeOperationSchema.infer

export const S3BucketArnStringSchema = type('string')
  .and(/arn:[^:]+:s3:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type S3BucketArnString = typeof S3BucketArnStringSchema.infer

export const S3CannedAccessControlListSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'aws-exec-read' | 'authenticated-read' | 'bucket-owner-read' | 'bucket-owner-full-control'",
)

export type S3CannedAccessControlList = typeof S3CannedAccessControlListSchema.infer

export const S3GranteeTypeIdentifierSchema = type("'id' | 'emailAddress' | 'uri'")

export type S3GranteeTypeIdentifier = typeof S3GranteeTypeIdentifierSchema.infer

export const NonEmptyMaxLength1024StringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NonEmptyMaxLength1024String = typeof NonEmptyMaxLength1024StringSchema.infer

export const S3GranteeSchema = type({
  'TypeIdentifier?': type(S3GranteeTypeIdentifierSchema).and(type('unknown').describe('<p/>')),
  'Identifier?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
  'DisplayName?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type S3Grantee = typeof S3GranteeSchema.infer

export const S3PermissionSchema = type(
  "'FULL_CONTROL' | 'READ' | 'WRITE' | 'READ_ACP' | 'WRITE_ACP'",
)

export type S3Permission = typeof S3PermissionSchema.infer

export const S3GrantSchema = type({
  'Grantee?': type(S3GranteeSchema).and(type('unknown').describe('<p/>')),
  'Permission?': type(S3PermissionSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type S3Grant = typeof S3GrantSchema.infer

export const S3GrantListSchema = type(S3GrantSchema).array()

export type S3GrantList = typeof S3GrantListSchema.infer

export const S3MetadataDirectiveSchema = type("'COPY' | 'REPLACE'")

export type S3MetadataDirective = typeof S3MetadataDirectiveSchema.infer

export const TimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeStamp = typeof TimeStampSchema.infer

export const MaxLength1024StringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type MaxLength1024String = typeof MaxLength1024StringSchema.infer

export const S3UserMetadataSchema = type({ '[string]': MaxLength1024StringSchema })

export type S3UserMetadata = typeof S3UserMetadataSchema.infer

export const S3ContentLengthSchema = type('number.integer >= 0')

export type S3ContentLength = typeof S3ContentLengthSchema.infer

export const S3SSEAlgorithmSchema = type("'AES256' | 'KMS'")

export type S3SSEAlgorithm = typeof S3SSEAlgorithmSchema.infer

export const S3ObjectMetadataSchema = type({
  'CacheControl?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
  'ContentDisposition?': type(NonEmptyMaxLength1024StringSchema).and(
    type('unknown').describe('<p/>'),
  ),
  'ContentEncoding?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
  'ContentLanguage?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
  'UserMetadata?': type(S3UserMetadataSchema).and(type('unknown').describe('<p/>')),
  'ContentLength?': type(S3ContentLengthSchema).and(type('unknown').describe('<p/>')),
  'ContentMD5?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
  'ContentType?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
  'HttpExpiresDate?': type(TimeStampSchema).and(type('unknown').describe('<p/>')),
  'RequesterCharged?': type(BooleanSchema).and(type('unknown').describe('<p/>')),
  'SSEAlgorithm?': type(S3SSEAlgorithmSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type S3ObjectMetadata = typeof S3ObjectMetadataSchema.infer

export const TagKeyStringSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TagKeyString = typeof TagKeyStringSchema.infer

export const TagValueStringSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TagValueString = typeof TagValueStringSchema.infer

export const S3TagSchema = type({
  Key: type(TagKeyStringSchema).and(type('unknown').describe('Key of the tag')),
  Value: type(TagValueStringSchema).and(type('unknown').describe('Value of the tag')),
}).describe('A container for a key-value name pair.')

export type S3Tag = typeof S3TagSchema.infer

export const S3TagSetSchema = type(S3TagSchema).array()

export type S3TagSet = typeof S3TagSetSchema.infer

export const NonEmptyMaxLength2048StringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NonEmptyMaxLength2048String = typeof NonEmptyMaxLength2048StringSchema.infer

export const S3StorageClassSchema = type(
  "'STANDARD' | 'STANDARD_IA' | 'ONEZONE_IA' | 'GLACIER' | 'INTELLIGENT_TIERING' | 'DEEP_ARCHIVE' | 'GLACIER_IR'",
)

export type S3StorageClass = typeof S3StorageClassSchema.infer

export const KmsKeyArnStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type KmsKeyArnString = typeof KmsKeyArnStringSchema.infer

export const S3ObjectLockLegalHoldStatusSchema = type("'OFF' | 'ON'")

export type S3ObjectLockLegalHoldStatus = typeof S3ObjectLockLegalHoldStatusSchema.infer

export const S3ObjectLockModeSchema = type("'COMPLIANCE' | 'GOVERNANCE'")

export type S3ObjectLockMode = typeof S3ObjectLockModeSchema.infer

export const S3ChecksumAlgorithmSchema = type("'CRC32' | 'CRC32C' | 'SHA1' | 'SHA256'")

export type S3ChecksumAlgorithm = typeof S3ChecksumAlgorithmSchema.infer

export const S3CopyObjectOperationSchema = type({
  'TargetResource?': type(S3BucketArnStringSchema).and(
    type('unknown').describe(
      'Specifies the destination bucket Amazon Resource Name (ARN) for the batch copy operation. For example, to copy objects to a bucket named <code>destinationBucket</code>, set the <code>TargetResource</code> property to <code>arn:aws:s3:::destinationBucket</code>.',
    ),
  ),
  'CannedAccessControlList?': type(S3CannedAccessControlListSchema).and(
    type('unknown').describe('<p/>'),
  ),
  'AccessControlGrants?': type(S3GrantListSchema).and(type('unknown').describe('<p/>')),
  'MetadataDirective?': type(S3MetadataDirectiveSchema).and(type('unknown').describe('<p/>')),
  'ModifiedSinceConstraint?': type(TimeStampSchema).and(type('unknown').describe('<p/>')),
  'NewObjectMetadata?': type(S3ObjectMetadataSchema).and(
    type('unknown').describe(
      "If you don't provide this parameter, Amazon S3 copies all the metadata from the original objects. If you specify an empty set, the new objects will have no tags. Otherwise, Amazon S3 assigns the supplied tags to the new objects.",
    ),
  ),
  'NewObjectTagging?': type(S3TagSetSchema).and(type('unknown').describe('<p/>')),
  'RedirectLocation?': type(NonEmptyMaxLength2048StringSchema).and(
    type('unknown').describe(
      'Specifies an optional metadata property for website redirects, <code>x-amz-website-redirect-location</code>. Allows webpage redirects if the object is accessed through a website endpoint.',
    ),
  ),
  'RequesterPays?': type(BooleanSchema).and(type('unknown').describe('<p/>')),
  'StorageClass?': type(S3StorageClassSchema).and(type('unknown').describe('<p/>')),
  'UnModifiedSinceConstraint?': type(TimeStampSchema).and(type('unknown').describe('<p/>')),
  'SSEAwsKmsKeyId?': type(KmsKeyArnStringSchema).and(type('unknown').describe('<p/>')),
  'TargetKeyPrefix?': type(NonEmptyMaxLength1024StringSchema).and(
    type('unknown').describe(
      'Specifies the folder prefix that you want the objects to be copied into. For example, to copy objects into a folder named <code>Folder1</code> in the destination bucket, set the <code>TargetKeyPrefix</code> property to <code>Folder1</code>.',
    ),
  ),
  'ObjectLockLegalHoldStatus?': type(S3ObjectLockLegalHoldStatusSchema).and(
    type('unknown').describe(
      'The legal hold status to be applied to all objects in the Batch Operations job.',
    ),
  ),
  'ObjectLockMode?': type(S3ObjectLockModeSchema).and(
    type('unknown').describe(
      'The retention mode to be applied to all objects in the Batch Operations job.',
    ),
  ),
  'ObjectLockRetainUntilDate?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The date when the applied object retention configuration expires on all objects in the Batch Operations job.',
    ),
  ),
  'BucketKeyEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether Amazon S3 should use an S3 Bucket Key for object encryption with server-side encryption using Amazon Web Services KMS (SSE-KMS). Setting this header to <code>true</code> causes Amazon S3 to use an S3 Bucket Key for object encryption with SSE-KMS.</p> <p>Specifying this header with an <i>object</i> action doesn’t affect <i>bucket-level</i> settings for S3 Bucket Key.</p>',
    ),
  ),
  'ChecksumAlgorithm?': type(S3ChecksumAlgorithmSchema).and(
    type('unknown').describe(
      'Indicates the algorithm that you want Amazon S3 to use to create the checksum. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/CheckingObjectIntegrity.xml"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
}).describe(
  'Contains the configuration parameters for a PUT Copy object operation. S3 Batch Operations passes every object to the underlying <code>CopyObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectCOPY.html">CopyObject</a>.',
)

export type S3CopyObjectOperation = typeof S3CopyObjectOperationSchema.infer

export const S3ObjectOwnerSchema = type({
  'ID?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
  'DisplayName?': type(NonEmptyMaxLength1024StringSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type S3ObjectOwner = typeof S3ObjectOwnerSchema.infer

export const S3AccessControlListSchema = type({
  Owner: type(S3ObjectOwnerSchema).and(type('unknown').describe('<p/>')),
  'Grants?': type(S3GrantListSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type S3AccessControlList = typeof S3AccessControlListSchema.infer

export const S3AccessControlPolicySchema = type({
  'AccessControlList?': type(S3AccessControlListSchema).and(type('unknown').describe('<p/>')),
  'CannedAccessControlList?': type(S3CannedAccessControlListSchema).and(
    type('unknown').describe('<p/>'),
  ),
}).describe('<p/>')

export type S3AccessControlPolicy = typeof S3AccessControlPolicySchema.infer

export const S3SetObjectAclOperationSchema = type({
  'AccessControlPolicy?': type(S3AccessControlPolicySchema).and(type('unknown').describe('<p/>')),
}).describe(
  'Contains the configuration parameters for a PUT Object ACL operation. S3 Batch Operations passes every object to the underlying <code>PutObjectAcl</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTacl.html">PutObjectAcl</a>.',
)

export type S3SetObjectAclOperation = typeof S3SetObjectAclOperationSchema.infer

export const S3SetObjectTaggingOperationSchema = type({
  'TagSet?': type(S3TagSetSchema).and(type('unknown').describe('<p/>')),
}).describe(
  'Contains the configuration parameters for a PUT Object Tagging operation. S3 Batch Operations passes every object to the underlying <code>PutObjectTagging</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTtagging.html">PutObjectTagging</a>.',
)

export type S3SetObjectTaggingOperation = typeof S3SetObjectTaggingOperationSchema.infer

export const S3DeleteObjectTaggingOperationSchema = type({}).describe(
  "Contains no configuration parameters because the DELETE Object tagging (<code>DeleteObjectTagging</code>) API operation accepts only the bucket name and key name as parameters, which are defined in the job's manifest.",
)

export type S3DeleteObjectTaggingOperation = typeof S3DeleteObjectTaggingOperationSchema.infer

export const S3ExpirationInDaysSchema = type('number.integer >= 0')

export type S3ExpirationInDays = typeof S3ExpirationInDaysSchema.infer

export const S3GlacierJobTierSchema = type("'BULK' | 'STANDARD'")

export type S3GlacierJobTier = typeof S3GlacierJobTierSchema.infer

export const S3InitiateRestoreObjectOperationSchema = type({
  'ExpirationInDays?': type(S3ExpirationInDaysSchema).and(
    type('unknown').describe(
      '<p>This argument specifies how long the S3 Glacier or S3 Glacier Deep Archive object remains available in Amazon S3. S3 Initiate Restore Object jobs that target S3 Glacier and S3 Glacier Deep Archive objects require <code>ExpirationInDays</code> set to 1 or greater.</p> <p>Conversely, do <i>not</i> set <code>ExpirationInDays</code> when creating S3 Initiate Restore Object jobs that target S3 Intelligent-Tiering Archive Access and Deep Archive Access tier objects. Objects in S3 Intelligent-Tiering archive access tiers are not subject to restore expiry, so specifying <code>ExpirationInDays</code> results in restore request failure.</p> <p>S3 Batch Operations jobs can operate either on S3 Glacier and S3 Glacier Deep Archive storage class objects or on S3 Intelligent-Tiering Archive Access and Deep Archive Access storage tier objects, but not both types in the same job. If you need to restore objects of both types you <i>must</i> create separate Batch Operations jobs. </p>',
    ),
  ),
  'GlacierJobTier?': type(S3GlacierJobTierSchema).and(
    type('unknown').describe(
      'S3 Batch Operations supports <code>STANDARD</code> and <code>BULK</code> retrieval tiers, but not the <code>EXPEDITED</code> retrieval tier.',
    ),
  ),
}).describe(
  'Contains the configuration parameters for a POST Object restore job. S3 Batch Operations passes every object to the underlying <code>RestoreObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPOSTrestore.html#RESTObjectPOSTrestore-restore-request">RestoreObject</a>.',
)

export type S3InitiateRestoreObjectOperation = typeof S3InitiateRestoreObjectOperationSchema.infer

export const S3ObjectLockLegalHoldSchema = type({
  Status: type(S3ObjectLockLegalHoldStatusSchema).and(
    type('unknown').describe(
      'The Object Lock legal hold status to be applied to all objects in the Batch Operations job.',
    ),
  ),
}).describe(
  'Whether S3 Object Lock legal hold will be applied to objects in an S3 Batch Operations job.',
)

export type S3ObjectLockLegalHold = typeof S3ObjectLockLegalHoldSchema.infer

export const S3SetObjectLegalHoldOperationSchema = type({
  LegalHold: type(S3ObjectLockLegalHoldSchema).and(
    type('unknown').describe(
      'Contains the Object Lock legal hold status to be applied to all objects in the Batch Operations job.',
    ),
  ),
}).describe(
  'Contains the configuration for an S3 Object Lock legal hold operation that an S3 Batch Operations job passes to every object to the underlying <code>PutObjectLegalHold</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-legal-hold.html">Using S3 Object Lock legal hold with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
)

export type S3SetObjectLegalHoldOperation = typeof S3SetObjectLegalHoldOperationSchema.infer

export const S3ObjectLockRetentionModeSchema = type("'COMPLIANCE' | 'GOVERNANCE'")

export type S3ObjectLockRetentionMode = typeof S3ObjectLockRetentionModeSchema.infer

export const S3RetentionSchema = type({
  'RetainUntilDate?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The date when the applied Object Lock retention will expire on all objects set by the Batch Operations job.',
    ),
  ),
  'Mode?': type(S3ObjectLockRetentionModeSchema).and(
    type('unknown').describe(
      'The Object Lock retention mode to be applied to all objects in the Batch Operations job.',
    ),
  ),
}).describe(
  'Contains the S3 Object Lock retention mode to be applied to all objects in the S3 Batch Operations job. If you don\'t provide <code>Mode</code> and <code>RetainUntilDate</code> data types in your operation, you will remove the retention from your objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
)

export type S3Retention = typeof S3RetentionSchema.infer

export const S3SetObjectRetentionOperationSchema = type({
  'BypassGovernanceRetention?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if the action should be applied to objects in the Batch Operations job even if they have Object Lock <code> GOVERNANCE</code> type in place.',
    ),
  ),
  Retention: type(S3RetentionSchema).and(
    type('unknown').describe(
      'Contains the Object Lock retention mode to be applied to all objects in the Batch Operations job. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
}).describe(
  'Contains the configuration parameters for the Object Lock retention action for an S3 Batch Operations job. Batch Operations passes every object to the underlying <code>PutObjectRetention</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
)

export type S3SetObjectRetentionOperation = typeof S3SetObjectRetentionOperationSchema.infer

export const S3ReplicateObjectOperationSchema = type({}).describe(
  "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
)

export type S3ReplicateObjectOperation = typeof S3ReplicateObjectOperationSchema.infer

export const JobReportFormatSchema = type("'Report_CSV_20180820'")

export type JobReportFormat = typeof JobReportFormatSchema.infer

export const ReportPrefixStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ReportPrefixString = typeof ReportPrefixStringSchema.infer

export const JobReportScopeSchema = type("'AllTasks' | 'FailedTasksOnly'")

export type JobReportScope = typeof JobReportScopeSchema.infer

export const JobManifestFormatSchema = type(
  "'S3BatchOperations_CSV_20180820' | 'S3InventoryReport_CSV_20161130'",
)

export type JobManifestFormat = typeof JobManifestFormatSchema.infer

export const JobManifestFieldNameSchema = type("'Ignore' | 'Bucket' | 'Key' | 'VersionId'")

export type JobManifestFieldName = typeof JobManifestFieldNameSchema.infer

export const JobManifestFieldListSchema = type(JobManifestFieldNameSchema).array()

export type JobManifestFieldList = typeof JobManifestFieldListSchema.infer

export const JobManifestSpecSchema = type({
  Format: type(JobManifestFormatSchema).and(
    type('unknown').describe(
      'Indicates which of the available formats the specified manifest uses.',
    ),
  ),
  'Fields?': type(JobManifestFieldListSchema).and(
    type('unknown').describe(
      'If the specified manifest object is in the <code>S3BatchOperations_CSV_20180820</code> format, this element describes which columns contain the required data.',
    ),
  ),
}).describe(
  'Describes the format of a manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.',
)

export type JobManifestSpec = typeof JobManifestSpecSchema.infer

export const S3KeyArnStringSchema = type('string')
  .and(/arn:[^:]+:s3:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type S3KeyArnString = typeof S3KeyArnStringSchema.infer

export const S3ObjectVersionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type S3ObjectVersionId = typeof S3ObjectVersionIdSchema.infer

export const JobManifestLocationSchema = type({
  ObjectArn: type(S3KeyArnStringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for a manifest object.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
    ),
  ),
  'ObjectVersionId?': type(S3ObjectVersionIdSchema).and(
    type('unknown').describe(
      'The optional version ID to identify a specific version of the manifest object.',
    ),
  ),
  ETag: type(NonEmptyMaxLength1024StringSchema).and(
    type('unknown').describe('The ETag for the specified manifest object.'),
  ),
}).describe('Contains the information required to locate a manifest object.')

export type JobManifestLocation = typeof JobManifestLocationSchema.infer

export const AccountIdSchema = type('string')
  .and(/^\d{12}$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const ManifestPrefixStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ManifestPrefixString = typeof ManifestPrefixStringSchema.infer

export const SSES3EncryptionSchema = type({}).describe(
  'Configuration for the use of SSE-S3 to encrypt generated manifest objects.',
)

export type SSES3Encryption = typeof SSES3EncryptionSchema.infer

export const SSEKMSEncryptionSchema = type({
  KeyId: type(KmsKeyArnStringSchema).and(
    type('unknown').describe(
      'Specifies the ID of the Amazon Web Services Key Management Service (Amazon Web Services KMS) symmetric encryption customer managed key to use for encrypting generated manifest objects.',
    ),
  ),
}).describe('Configuration for the use of SSE-KMS to encrypt generated manifest objects.')

export type SSEKMSEncryption = typeof SSEKMSEncryptionSchema.infer

export const GeneratedManifestEncryptionSchema = type({
  'SSES3?': type(SSES3EncryptionSchema).and(
    type('unknown').describe('Specifies the use of SSE-S3 to encrypt generated manifest objects.'),
  ),
  'SSEKMS?': type(SSEKMSEncryptionSchema).and(
    type('unknown').describe(
      'Configuration details on how SSE-KMS is used to encrypt generated manifest objects.',
    ),
  ),
}).describe('The encryption configuration to use when storing the generated manifest.')

export type GeneratedManifestEncryption = typeof GeneratedManifestEncryptionSchema.infer

export const GeneratedManifestFormatSchema = type("'S3InventoryReport_CSV_20211130'")

export type GeneratedManifestFormat = typeof GeneratedManifestFormatSchema.infer

export const S3ManifestOutputLocationSchema = type({
  'ExpectedManifestBucketOwner?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Account ID that owns the bucket the generated manifest is written to.',
    ),
  ),
  Bucket: type(S3BucketArnStringSchema).and(
    type('unknown').describe('The bucket ARN the generated manifest should be written to.'),
  ),
  'ManifestPrefix?': type(ManifestPrefixStringSchema).and(
    type('unknown').describe(
      'Prefix identifying one or more objects to which the manifest applies.',
    ),
  ),
  'ManifestEncryption?': type(GeneratedManifestEncryptionSchema).and(
    type('unknown').describe(
      'Specifies what encryption should be used when the generated manifest objects are written.',
    ),
  ),
  ManifestFormat: type(GeneratedManifestFormatSchema).and(
    type('unknown').describe('The format of the generated manifest.'),
  ),
}).describe('Location details for where the generated manifest should be written.')

export type S3ManifestOutputLocation = typeof S3ManifestOutputLocationSchema.infer

export const ObjectCreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ObjectCreationTime = typeof ObjectCreationTimeSchema.infer

export const ReplicationStatusSchema = type("'COMPLETED' | 'FAILED' | 'REPLICA' | 'NONE'")

export type ReplicationStatus = typeof ReplicationStatusSchema.infer

export const ReplicationStatusFilterListSchema = type(ReplicationStatusSchema).array()

export type ReplicationStatusFilterList = typeof ReplicationStatusFilterListSchema.infer

export const JobManifestGeneratorFilterSchema = type({
  'EligibleForReplication?': type(BooleanSchema).and(
    type('unknown').describe(
      'Include objects in the generated manifest only if they are eligible for replication according to the Replication configuration on the source bucket.',
    ),
  ),
  'CreatedAfter?': type(ObjectCreationTimeSchema).and(
    type('unknown').describe(
      'If provided, the generated manifest should include only source bucket objects that were created after this time.',
    ),
  ),
  'CreatedBefore?': type(ObjectCreationTimeSchema).and(
    type('unknown').describe(
      'If provided, the generated manifest should include only source bucket objects that were created before this time.',
    ),
  ),
  'ObjectReplicationStatuses?': type(ReplicationStatusFilterListSchema).and(
    type('unknown').describe(
      'If provided, the generated manifest should include only source bucket objects that have one of the specified Replication statuses.',
    ),
  ),
}).describe("The filter used to describe a set of objects for the job's manifest.")

export type JobManifestGeneratorFilter = typeof JobManifestGeneratorFilterSchema.infer

export const S3JobManifestGeneratorSchema = type({
  'ExpectedBucketOwner?': type(AccountIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that owns the bucket the generated manifest is written to. If provided the generated manifest bucket's owner Amazon Web Services account ID must match this value, else the job fails.",
    ),
  ),
  SourceBucket: type(S3BucketArnStringSchema).and(
    type('unknown').describe('The source bucket used by the ManifestGenerator.'),
  ),
  'ManifestOutputLocation?': type(S3ManifestOutputLocationSchema).and(
    type('unknown').describe('Specifies the location the generated manifest will be written to.'),
  ),
  'Filter?': type(JobManifestGeneratorFilterSchema).and(
    type('unknown').describe(
      'Specifies rules the S3JobManifestGenerator should use to use to decide whether an object in the source bucket should or should not be included in the generated job manifest.',
    ),
  ),
  EnableManifestOutput: type(BooleanSchema).and(
    type('unknown').describe(
      "Determines whether or not to write the job's generated manifest to a bucket.",
    ),
  ),
}).describe('The container for the service that will create the S3 manifest.')

export type S3JobManifestGenerator = typeof S3JobManifestGeneratorSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const IdempotencyExceptionSchema = type('unknown')

export type IdempotencyException = typeof IdempotencyExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const AsyncRequestTokenARNSchema = type('string')
  .and(/arn:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AsyncRequestTokenARN = typeof AsyncRequestTokenARNSchema.infer

export const CreateMultiRegionAccessPointResultSchema = type({
  'RequestTokenARN?': type(AsyncRequestTokenARNSchema).and(
    type('unknown').describe(
      'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
    ),
  ),
})

export type CreateMultiRegionAccessPointResult =
  typeof CreateMultiRegionAccessPointResultSchema.infer

export const MultiRegionAccessPointNameSchema = type('string')
  .and(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type MultiRegionAccessPointName = typeof MultiRegionAccessPointNameSchema.infer

export const PublicAccessBlockConfigurationSchema = type({
  'BlockPublicAcls?': type(SettingSchema).and(
    type('unknown').describe(
      "<p>Specifies whether Amazon S3 should block public access control lists (ACLs) for buckets in this account. Setting this element to <code>TRUE</code> causes the following behavior:</p> <ul> <li> <p> <code>PutBucketAcl</code> and <code>PutObjectAcl</code> calls fail if the specified ACL is public.</p> </li> <li> <p>PUT Object calls fail if the request includes a public ACL.</p> </li> <li> <p>PUT Bucket calls fail if the request includes a public ACL.</p> </li> </ul> <p>Enabling this setting doesn't affect existing policies or ACLs.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
    ),
  ),
  'IgnorePublicAcls?': type(SettingSchema).and(
    type('unknown').describe(
      "<p>Specifies whether Amazon S3 should ignore public ACLs for buckets in this account. Setting this element to <code>TRUE</code> causes Amazon S3 to ignore all public ACLs on buckets in this account and any objects that they contain. </p> <p>Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
    ),
  ),
  'BlockPublicPolicy?': type(SettingSchema).and(
    type('unknown').describe(
      "<p>Specifies whether Amazon S3 should block public bucket policies for buckets in this account. Setting this element to <code>TRUE</code> causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. </p> <p>Enabling this setting doesn't affect existing bucket policies.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
    ),
  ),
  'RestrictPublicBuckets?': type(SettingSchema).and(
    type('unknown').describe(
      "<p>Specifies whether Amazon S3 should restrict public bucket policies for buckets in this account. Setting this element to <code>TRUE</code> restricts access to buckets with public policies to only Amazon Web Service principals and authorized users within this account.</p> <p>Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
    ),
  ),
}).describe(
  '<p>The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 account. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.</p> <p>This data type is not supported for Amazon S3 on Outposts.</p>',
)

export type PublicAccessBlockConfiguration = typeof PublicAccessBlockConfigurationSchema.infer

export const BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type BucketName = typeof BucketNameSchema.infer

export const RegionSchema = type({
  Bucket: type(BucketNameSchema).and(
    type('unknown').describe('The name of the associated bucket for the Region.'),
  ),
  'BucketAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that owns the Amazon S3 bucket that's associated with this Multi-Region Access Point.",
    ),
  ),
}).describe(
  'A Region that supports a Multi-Region Access Point as well as the associated bucket for the Region.',
)

export type Region = typeof RegionSchema.infer

export const RegionCreationListSchema = type(type(RegionSchema).and('unknown')).array()

export type RegionCreationList = typeof RegionCreationListSchema.infer

export const DeleteJobTaggingResultSchema = type({})

export type DeleteJobTaggingResult = typeof DeleteJobTaggingResultSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const DeleteMultiRegionAccessPointResultSchema = type({
  'RequestTokenARN?': type(AsyncRequestTokenARNSchema).and(
    type('unknown').describe(
      'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
    ),
  ),
})

export type DeleteMultiRegionAccessPointResult =
  typeof DeleteMultiRegionAccessPointResultSchema.infer

export const DeleteStorageLensConfigurationTaggingResultSchema = type({})

export type DeleteStorageLensConfigurationTaggingResult =
  typeof DeleteStorageLensConfigurationTaggingResultSchema.infer

export const ConfirmationRequiredSchema = type('boolean')

export type ConfirmationRequired = typeof ConfirmationRequiredSchema.infer

export const NonEmptyMaxLength256StringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type NonEmptyMaxLength256String = typeof NonEmptyMaxLength256StringSchema.infer

export const JobArnSchema = type('string')
  .and(/arn:[^:]+:s3:[a-zA-Z0-9\-]+:\d{12}:job\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type JobArn = typeof JobArnSchema.infer

export const JobStatusSchema = type(
  "'Active' | 'Cancelled' | 'Cancelling' | 'Complete' | 'Completing' | 'Failed' | 'Failing' | 'New' | 'Paused' | 'Pausing' | 'Preparing' | 'Ready' | 'Suspended'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const JobManifestSchema = type({
  Spec: type(JobManifestSpecSchema).and(
    type('unknown').describe(
      "Describes the format of the specified job's manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.",
    ),
  ),
  Location: type(JobManifestLocationSchema).and(
    type('unknown').describe(
      "Contains the information required to locate the specified job's manifest.",
    ),
  ),
}).describe("Contains the configuration information for a job's manifest.")

export type JobManifest = typeof JobManifestSchema.infer

export const JobOperationSchema = type({
  'LambdaInvoke?': type(LambdaInvokeOperationSchema).and(
    type('unknown').describe(
      'Directs the specified job to invoke an Lambda function on every object in the manifest.',
    ),
  ),
  'S3PutObjectCopy?': type(S3CopyObjectOperationSchema).and(
    type('unknown').describe(
      'Directs the specified job to run a PUT Copy object call on every object in the manifest.',
    ),
  ),
  'S3PutObjectAcl?': type(S3SetObjectAclOperationSchema).and(
    type('unknown').describe(
      'Directs the specified job to run a <code>PutObjectAcl</code> call on every object in the manifest.',
    ),
  ),
  'S3PutObjectTagging?': type(S3SetObjectTaggingOperationSchema).and(
    type('unknown').describe(
      'Directs the specified job to run a PUT Object tagging call on every object in the manifest.',
    ),
  ),
  'S3DeleteObjectTagging?': type(S3DeleteObjectTaggingOperationSchema).and(
    type('unknown').describe(
      'Directs the specified job to execute a DELETE Object tagging call on every object in the manifest.',
    ),
  ),
  'S3InitiateRestoreObject?': type(S3InitiateRestoreObjectOperationSchema).and(
    type('unknown').describe(
      'Directs the specified job to initiate restore requests for every archived object in the manifest.',
    ),
  ),
  'S3PutObjectLegalHold?': S3SetObjectLegalHoldOperationSchema,
  'S3PutObjectRetention?': S3SetObjectRetentionOperationSchema,
  'S3ReplicateObject?': type(S3ReplicateObjectOperationSchema).and(
    type('unknown').describe(
      "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
    ),
  ),
}).describe(
  'The operation that you want this job to perform on every object listed in the manifest. For more information about the available operations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-operations.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
)

export type JobOperation = typeof JobOperationSchema.infer

export const JobPrioritySchema = type('number.integer >= 0 & number.integer <= 2147483647')

export type JobPriority = typeof JobPrioritySchema.infer

export const JobTotalNumberOfTasksSchema = type('number.integer >= 0')

export type JobTotalNumberOfTasks = typeof JobTotalNumberOfTasksSchema.infer

export const JobNumberOfTasksSucceededSchema = type('number.integer >= 0')

export type JobNumberOfTasksSucceeded = typeof JobNumberOfTasksSucceededSchema.infer

export const JobNumberOfTasksFailedSchema = type('number.integer >= 0')

export type JobNumberOfTasksFailed = typeof JobNumberOfTasksFailedSchema.infer

export const JobTimeInStateSecondsSchema = type('number.integer >= 0')

export type JobTimeInStateSeconds = typeof JobTimeInStateSecondsSchema.infer

export const JobTimersSchema = type({
  'ElapsedTimeInActiveSeconds?': type(JobTimeInStateSecondsSchema).and(
    type('unknown').describe(
      'Indicates the elapsed time in seconds the job has been in the Active job state.',
    ),
  ),
}).describe('Provides timing details for the job.')

export type JobTimers = typeof JobTimersSchema.infer

export const JobProgressSummarySchema = type({
  'TotalNumberOfTasks?': type(JobTotalNumberOfTasksSchema).and(type('unknown').describe('<p/>')),
  'NumberOfTasksSucceeded?': type(JobNumberOfTasksSucceededSchema).and(
    type('unknown').describe('<p/>'),
  ),
  'NumberOfTasksFailed?': type(JobNumberOfTasksFailedSchema).and(type('unknown').describe('<p/>')),
  'Timers?': type(JobTimersSchema).and(
    type('unknown').describe("The JobTimers attribute of a job's progress summary."),
  ),
}).describe(
  'Describes the total number of tasks that the specified job has started, the number of tasks that succeeded, and the number of tasks that failed.',
)

export type JobProgressSummary = typeof JobProgressSummarySchema.infer

export const JobStatusUpdateReasonSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type JobStatusUpdateReason = typeof JobStatusUpdateReasonSchema.infer

export const JobFailureCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type JobFailureCode = typeof JobFailureCodeSchema.infer

export const JobFailureReasonSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type JobFailureReason = typeof JobFailureReasonSchema.infer

export const JobFailureSchema = type({
  'FailureCode?': type(JobFailureCodeSchema).and(
    type('unknown').describe('The failure code, if any, for the specified job.'),
  ),
  'FailureReason?': type(JobFailureReasonSchema).and(
    type('unknown').describe('The failure reason, if any, for the specified job.'),
  ),
}).describe('If this job failed, this element indicates why the job failed.')

export type JobFailure = typeof JobFailureSchema.infer

export const JobFailureListSchema = type(JobFailureSchema).array()

export type JobFailureList = typeof JobFailureListSchema.infer

export const JobReportSchema = type({
  'Bucket?': type(S3BucketArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the bucket where specified job-completion report will be stored.',
    ),
  ),
  'Format?': type(JobReportFormatSchema).and(
    type('unknown').describe('The format of the specified job-completion report.'),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the specified job will generate a job-completion report.',
    ),
  ),
  'Prefix?': type(ReportPrefixStringSchema).and(
    type('unknown').describe(
      'An optional prefix to describe where in the specified bucket the job-completion report will be stored. Amazon S3 stores the job-completion report at <code>&lt;prefix&gt;/job-&lt;job-id&gt;/report.json</code>.',
    ),
  ),
  'ReportScope?': type(JobReportScopeSchema).and(
    type('unknown').describe(
      'Indicates whether the job-completion report will include details of all tasks or only failed tasks.',
    ),
  ),
}).describe('Contains the configuration parameters for a job-completion report.')

export type JobReport = typeof JobReportSchema.infer

export const JobCreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type JobCreationTime = typeof JobCreationTimeSchema.infer

export const JobTerminationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type JobTerminationDate = typeof JobTerminationDateSchema.infer

export const IAMRoleArnSchema = type('string')
  .and(/arn:[^:]+:iam::\d{12}:role\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IAMRoleArn = typeof IAMRoleArnSchema.infer

export const SuspendedDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type SuspendedDate = typeof SuspendedDateSchema.infer

export const SuspendedCauseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SuspendedCause = typeof SuspendedCauseSchema.infer

export const JobManifestGeneratorSchema = type({
  'S3JobManifestGenerator?': type(S3JobManifestGeneratorSchema).and(
    type('unknown').describe("The S3 job ManifestGenerator's configuration details."),
  ),
}).describe("Configures the type of the job's ManifestGenerator.")

export type JobManifestGenerator = typeof JobManifestGeneratorSchema.infer

export const S3GeneratedManifestDescriptorSchema = type({
  'Format?': type(GeneratedManifestFormatSchema).and(
    type('unknown').describe('The format of the generated manifest.'),
  ),
  'Location?': JobManifestLocationSchema,
}).describe(
  "Describes the specified job's generated manifest. Batch Operations jobs created with a ManifestGenerator populate details of this descriptor after execution of the ManifestGenerator.",
)

export type S3GeneratedManifestDescriptor = typeof S3GeneratedManifestDescriptorSchema.infer

export const JobDescriptorSchema = type({
  'JobId?': type(JobIdSchema).and(type('unknown').describe('The ID for the specified job.')),
  'ConfirmationRequired?': type(ConfirmationRequiredSchema).and(
    type('unknown').describe(
      'Indicates whether confirmation is required before Amazon S3 begins running the specified job. Confirmation is required only for jobs created through the Amazon S3 console.',
    ),
  ),
  'Description?': type(NonEmptyMaxLength256StringSchema).and(
    type('unknown').describe(
      "The description for this job, if one was provided in this job's <code>Create Job</code> request.",
    ),
  ),
  'JobArn?': type(JobArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for this job.'),
  ),
  'Status?': type(JobStatusSchema).and(
    type('unknown').describe('The current status of the specified job.'),
  ),
  'Manifest?': type(JobManifestSchema).and(
    type('unknown').describe(
      "The configuration information for the specified job's manifest object.",
    ),
  ),
  'Operation?': type(JobOperationSchema).and(
    type('unknown').describe(
      'The operation that the specified job is configured to run on the objects listed in the manifest.',
    ),
  ),
  'Priority?': type(JobPrioritySchema).and(
    type('unknown').describe('The priority of the specified job.'),
  ),
  'ProgressSummary?': type(JobProgressSummarySchema).and(
    type('unknown').describe(
      'Describes the total number of tasks that the specified job has run, the number of tasks that succeeded, and the number of tasks that failed.',
    ),
  ),
  'StatusUpdateReason?': type(JobStatusUpdateReasonSchema).and(
    type('unknown').describe('The reason for updating the job.'),
  ),
  'FailureReasons?': type(JobFailureListSchema).and(
    type('unknown').describe(
      'If the specified job failed, this field contains information describing the failure.',
    ),
  ),
  'Report?': type(JobReportSchema).and(
    type('unknown').describe(
      'Contains the configuration information for the job-completion report if you requested one in the <code>Create Job</code> request.',
    ),
  ),
  'CreationTime?': type(JobCreationTimeSchema).and(
    type('unknown').describe('A timestamp indicating when this job was created.'),
  ),
  'TerminationDate?': type(JobTerminationDateSchema).and(
    type('unknown').describe(
      "A timestamp indicating when this job terminated. A job's termination date is the date and time when it succeeded, failed, or was canceled.",
    ),
  ),
  'RoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the Identity and Access Management (IAM) role assigned to run the tasks for this job.',
    ),
  ),
  'SuspendedDate?': type(SuspendedDateSchema).and(
    type('unknown').describe(
      'The timestamp when this job was suspended, if it has been suspended.',
    ),
  ),
  'SuspendedCause?': type(SuspendedCauseSchema).and(
    type('unknown').describe(
      'The reason why the specified job was suspended. A job is only suspended if you create it through the Amazon S3 console. When you create the job, it enters the <code>Suspended</code> state to await confirmation before running. After you confirm the job, it automatically exits the <code>Suspended</code> state.',
    ),
  ),
  'ManifestGenerator?': type(JobManifestGeneratorSchema).and(
    type('unknown').describe(
      'The manifest generator that was used to generate a job manifest for this job.',
    ),
  ),
  'GeneratedManifestDescriptor?': type(S3GeneratedManifestDescriptorSchema).and(
    type('unknown').describe(
      "The attribute of the JobDescriptor containing details about the job's generated manifest.",
    ),
  ),
}).describe(
  'A container element for the job configuration and status information returned by a <code>Describe Job</code> request.',
)

export type JobDescriptor = typeof JobDescriptorSchema.infer

export const DescribeJobResultSchema = type({
  'Job?': type(JobDescriptorSchema).and(
    type('unknown').describe(
      'Contains the configuration parameters and status for the job specified in the <code>Describe Job</code> request.',
    ),
  ),
})

export type DescribeJobResult = typeof DescribeJobResultSchema.infer

export const AsyncCreationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type AsyncCreationTimestamp = typeof AsyncCreationTimestampSchema.infer

export const AsyncOperationNameSchema = type(
  "'CreateMultiRegionAccessPoint' | 'DeleteMultiRegionAccessPoint' | 'PutMultiRegionAccessPointPolicy'",
)

export type AsyncOperationName = typeof AsyncOperationNameSchema.infer

export const CreateMultiRegionAccessPointInputSchema = type({
  Name: type(MultiRegionAccessPointNameSchema).and(
    type('unknown').describe(
      'The name of the Multi-Region Access Point associated with this request.',
    ),
  ),
  'PublicAccessBlock?': PublicAccessBlockConfigurationSchema,
  Regions: type(RegionCreationListSchema).and(
    type('unknown').describe(
      'The buckets in different Regions that are associated with the Multi-Region Access Point.',
    ),
  ),
}).describe(
  'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request. ',
)

export type CreateMultiRegionAccessPointInput = typeof CreateMultiRegionAccessPointInputSchema.infer

export const DeleteMultiRegionAccessPointInputSchema = type({
  Name: type(MultiRegionAccessPointNameSchema).and(
    type('unknown').describe(
      'The name of the Multi-Region Access Point associated with this request.',
    ),
  ),
}).describe(
  'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
)

export type DeleteMultiRegionAccessPointInput = typeof DeleteMultiRegionAccessPointInputSchema.infer

export const PolicySchema = type('string')

export type Policy = typeof PolicySchema.infer

export const PutMultiRegionAccessPointPolicyInputSchema = type({
  Name: type(MultiRegionAccessPointNameSchema).and(
    type('unknown').describe(
      'The name of the Multi-Region Access Point associated with the request.',
    ),
  ),
  Policy: type(PolicySchema).and(
    type('unknown').describe(
      'The policy details for the <code>PutMultiRegionAccessPoint</code> request.',
    ),
  ),
}).describe(
  'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
)

export type PutMultiRegionAccessPointPolicyInput =
  typeof PutMultiRegionAccessPointPolicyInputSchema.infer

export const AsyncRequestParametersSchema = type({
  'CreateMultiRegionAccessPointRequest?': type(CreateMultiRegionAccessPointInputSchema).and(
    type('unknown').describe(
      'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request.',
    ),
  ),
  'DeleteMultiRegionAccessPointRequest?': type(DeleteMultiRegionAccessPointInputSchema).and(
    type('unknown').describe(
      'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
    ),
  ),
  'PutMultiRegionAccessPointPolicyRequest?': type(PutMultiRegionAccessPointPolicyInputSchema).and(
    type('unknown').describe(
      'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
    ),
  ),
}).describe('A container for the request parameters associated with an asynchronous request.')

export type AsyncRequestParameters = typeof AsyncRequestParametersSchema.infer

export const AsyncRequestStatusSchema = type('string')

export type AsyncRequestStatus = typeof AsyncRequestStatusSchema.infer

export const RegionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RegionName = typeof RegionNameSchema.infer

export const MultiRegionAccessPointRegionalResponseSchema = type({
  'Name?': type(RegionNameSchema).and(
    type('unknown').describe('The name of the Region in the Multi-Region Access Point.'),
  ),
  'RequestStatus?': type(AsyncRequestStatusSchema).and(
    type('unknown').describe('The current status of the Multi-Region Access Point in this Region.'),
  ),
}).describe('Status information for a single Multi-Region Access Point Region.')

export type MultiRegionAccessPointRegionalResponse =
  typeof MultiRegionAccessPointRegionalResponseSchema.infer

export const MultiRegionAccessPointRegionalResponseListSchema = type(
  type(MultiRegionAccessPointRegionalResponseSchema).and('unknown'),
).array()

export type MultiRegionAccessPointRegionalResponseList =
  typeof MultiRegionAccessPointRegionalResponseListSchema.infer

export const MultiRegionAccessPointsAsyncResponseSchema = type({
  'Regions?': type(MultiRegionAccessPointRegionalResponseListSchema).and(
    type('unknown').describe(
      'A collection of status information for the different Regions that a Multi-Region Access Point supports.',
    ),
  ),
}).describe(
  'The Multi-Region Access Point details that are returned when querying about an asynchronous request.',
)

export type MultiRegionAccessPointsAsyncResponse =
  typeof MultiRegionAccessPointsAsyncResponseSchema.infer

export const AsyncErrorDetailsSchema = type({
  'Code?': type(MaxLength1024StringSchema).and(
    type('unknown').describe('A string that uniquely identifies the error condition.'),
  ),
  'Message?': type(MaxLength1024StringSchema).and(
    type('unknown').describe('A generic description of the error condition in English.'),
  ),
  'Resource?': type(MaxLength1024StringSchema).and(
    type('unknown').describe('The identifier of the resource associated with the error.'),
  ),
  'RequestId?': type(MaxLength1024StringSchema).and(
    type('unknown').describe('The ID of the request associated with the error.'),
  ),
}).describe('Error details for the failed asynchronous operation.')

export type AsyncErrorDetails = typeof AsyncErrorDetailsSchema.infer

export const AsyncResponseDetailsSchema = type({
  'MultiRegionAccessPointDetails?': type(MultiRegionAccessPointsAsyncResponseSchema).and(
    type('unknown').describe('The details for the Multi-Region Access Point.'),
  ),
  'ErrorDetails?': type(AsyncErrorDetailsSchema).and(
    type('unknown').describe('Error details for an asynchronous request.'),
  ),
}).describe(
  'A container for the response details that are returned when querying about an asynchronous request.',
)

export type AsyncResponseDetails = typeof AsyncResponseDetailsSchema.infer

export const AsyncOperationSchema = type({
  'CreationTime?': type(AsyncCreationTimestampSchema).and(
    type('unknown').describe('The time that the request was sent to the service.'),
  ),
  'Operation?': type(AsyncOperationNameSchema).and(
    type('unknown').describe('The specific operation for the asynchronous request.'),
  ),
  'RequestTokenARN?': type(AsyncRequestTokenARNSchema).and(
    type('unknown').describe('The request token associated with the request.'),
  ),
  'RequestParameters?': type(AsyncRequestParametersSchema).and(
    type('unknown').describe('The parameters associated with the request.'),
  ),
  'RequestStatus?': type(AsyncRequestStatusSchema).and(
    type('unknown').describe('The current status of the request.'),
  ),
  'ResponseDetails?': type(AsyncResponseDetailsSchema).and(
    type('unknown').describe('The details of the response.'),
  ),
}).describe('A container for the information about an asynchronous operation.')

export type AsyncOperation = typeof AsyncOperationSchema.infer

export const DescribeMultiRegionAccessPointOperationResultSchema = type({
  'AsyncOperation?': type(AsyncOperationSchema).and(
    type('unknown').describe(
      'A container element containing the details of the asynchronous operation.',
    ),
  ),
})

export type DescribeMultiRegionAccessPointOperationResult =
  typeof DescribeMultiRegionAccessPointOperationResultSchema.infer

export const AccessPointNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AccessPointName = typeof AccessPointNameSchema.infer

export const NetworkOriginSchema = type("'Internet' | 'VPC'")

export type NetworkOrigin = typeof NetworkOriginSchema.infer

export const VpcConfigurationSchema = type({
  VpcId: type(VpcIdSchema).and(
    type('unknown').describe(
      'If this field is specified, this access point will only allow connections from the specified VPC ID.',
    ),
  ),
}).describe('The virtual private cloud (VPC) configuration for an access point.')

export type VpcConfiguration = typeof VpcConfigurationSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationDate = typeof CreationDateSchema.infer

export const EndpointsSchema = type({ '[string]': NonEmptyMaxLength1024StringSchema })

export type Endpoints = typeof EndpointsSchema.infer

export const GetAccessPointResultSchema = type({
  'Name?': type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the specified access point.'),
  ),
  'Bucket?': type(BucketNameSchema).and(
    type('unknown').describe('The name of the bucket associated with the specified access point.'),
  ),
  'NetworkOrigin?': type(NetworkOriginSchema).and(
    type('unknown').describe(
      "<p>Indicates whether this access point allows access from the public internet. If <code>VpcConfiguration</code> is specified for this access point, then <code>NetworkOrigin</code> is <code>VPC</code>, and the access point doesn't allow access from the public internet. Otherwise, <code>NetworkOrigin</code> is <code>Internet</code>, and the access point allows access from the public internet, subject to the access point and bucket access policies.</p> <p>This will always be true for an Amazon S3 on Outposts access point</p>",
    ),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe(
      '<p>Contains the virtual private cloud (VPC) configuration for the specified access point.</p> <note> <p>This element is empty if this access point is an Amazon S3 on Outposts access point that is used by other Amazon Web Services.</p> </note>',
    ),
  ),
  'PublicAccessBlockConfiguration?': PublicAccessBlockConfigurationSchema,
  'CreationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The date and time when the specified access point was created.'),
  ),
  'Alias?': type(AliasSchema).and(
    type('unknown').describe('The name or alias of the access point.'),
  ),
  'AccessPointArn?': type(S3AccessPointArnSchema).and(
    type('unknown').describe('The ARN of the access point.'),
  ),
  'Endpoints?': type(EndpointsSchema).and(
    type('unknown').describe('The VPC endpoint for the access point.'),
  ),
  'BucketAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
    ),
  ),
})

export type GetAccessPointResult = typeof GetAccessPointResultSchema.infer

export const ObjectLambdaConfigurationSchema = type({
  SupportingAccessPoint: type(ObjectLambdaSupportingAccessPointArnSchema).and(
    type('unknown').describe(
      'Standard access point associated with the Object Lambda Access Point.',
    ),
  ),
  'CloudWatchMetricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A container for whether the CloudWatch metrics configuration is enabled.',
    ),
  ),
  'AllowedFeatures?': type(ObjectLambdaAllowedFeaturesListSchema).and(
    type('unknown').describe(
      'A container for allowed features. Valid inputs are <code>GetObject-Range</code>, <code>GetObject-PartNumber</code>, <code>HeadObject-Range</code>, and <code>HeadObject-PartNumber</code>.',
    ),
  ),
  TransformationConfigurations: type(ObjectLambdaTransformationConfigurationsListSchema).and(
    type('unknown').describe(
      'A container for transformation configurations for an Object Lambda Access Point.',
    ),
  ),
}).describe('A configuration used when creating an Object Lambda Access Point.')

export type ObjectLambdaConfiguration = typeof ObjectLambdaConfigurationSchema.infer

export const GetAccessPointConfigurationForObjectLambdaResultSchema = type({
  'Configuration?': type(ObjectLambdaConfigurationSchema).and(
    type('unknown').describe('Object Lambda Access Point configuration document.'),
  ),
})

export type GetAccessPointConfigurationForObjectLambdaResult =
  typeof GetAccessPointConfigurationForObjectLambdaResultSchema.infer

export const ObjectLambdaAccessPointNameSchema = type('string')
  .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))

export type ObjectLambdaAccessPointName = typeof ObjectLambdaAccessPointNameSchema.infer

export const GetAccessPointForObjectLambdaResultSchema = type({
  'Name?': type(ObjectLambdaAccessPointNameSchema).and(
    type('unknown').describe('The name of the Object Lambda Access Point.'),
  ),
  'PublicAccessBlockConfiguration?': type(PublicAccessBlockConfigurationSchema).and(
    type('unknown').describe(
      'Configuration to block all public access. This setting is turned on and can not be edited. ',
    ),
  ),
  'CreationDate?': type(CreationDateSchema).and(
    type('unknown').describe(
      'The date and time when the specified Object Lambda Access Point was created.',
    ),
  ),
  'Alias?': type(ObjectLambdaAccessPointAliasSchema).and(
    type('unknown').describe('The alias of the Object Lambda Access Point.'),
  ),
})

export type GetAccessPointForObjectLambdaResult =
  typeof GetAccessPointForObjectLambdaResultSchema.infer

export const GetAccessPointPolicyResultSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('The access point policy associated with the specified access point.'),
  ),
})

export type GetAccessPointPolicyResult = typeof GetAccessPointPolicyResultSchema.infer

export const ObjectLambdaPolicySchema = type('string')

export type ObjectLambdaPolicy = typeof ObjectLambdaPolicySchema.infer

export const GetAccessPointPolicyForObjectLambdaResultSchema = type({
  'Policy?': type(ObjectLambdaPolicySchema).and(
    type('unknown').describe('Object Lambda Access Point resource policy document.'),
  ),
})

export type GetAccessPointPolicyForObjectLambdaResult =
  typeof GetAccessPointPolicyForObjectLambdaResultSchema.infer

export const IsPublicSchema = type('boolean')

export type IsPublic = typeof IsPublicSchema.infer

export const PolicyStatusSchema = type({
  'IsPublic?': type(IsPublicSchema).and(type('unknown').describe('<p/>')),
}).describe(
  'Indicates whether this access point policy is public. For more information about how Amazon S3 evaluates policies to determine whether they are public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
)

export type PolicyStatus = typeof PolicyStatusSchema.infer

export const GetAccessPointPolicyStatusResultSchema = type({
  'PolicyStatus?': type(PolicyStatusSchema).and(
    type('unknown').describe('Indicates the current policy status of the specified access point.'),
  ),
})

export type GetAccessPointPolicyStatusResult = typeof GetAccessPointPolicyStatusResultSchema.infer

export const GetAccessPointPolicyStatusForObjectLambdaResultSchema = type({
  'PolicyStatus?': PolicyStatusSchema,
})

export type GetAccessPointPolicyStatusForObjectLambdaResult =
  typeof GetAccessPointPolicyStatusForObjectLambdaResultSchema.infer

export const PublicAccessBlockEnabledSchema = type('boolean')

export type PublicAccessBlockEnabled = typeof PublicAccessBlockEnabledSchema.infer

export const GetBucketResultSchema = type({
  'Bucket?': type(BucketNameSchema).and(type('unknown').describe('The Outposts bucket requested.')),
  'PublicAccessBlockEnabled?': type(PublicAccessBlockEnabledSchema).and(
    type('unknown').describe('<p/>'),
  ),
  'CreationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The creation date of the Outposts bucket.'),
  ),
})

export type GetBucketResult = typeof GetBucketResultSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const DaysSchema = type('number.integer')

export type Days = typeof DaysSchema.infer

export const ExpiredObjectDeleteMarkerSchema = type('boolean')

export type ExpiredObjectDeleteMarker = typeof ExpiredObjectDeleteMarkerSchema.infer

export const LifecycleExpirationSchema = type({
  'Date?': type(DateSchema).and(
    type('unknown').describe(
      'Indicates at what date the object is to be deleted. Should be in GMT ISO 8601 format.',
    ),
  ),
  'Days?': type(DaysSchema).and(
    type('unknown').describe(
      'Indicates the lifetime, in days, of the objects that are subject to the rule. The value must be a non-zero positive integer.',
    ),
  ),
  'ExpiredObjectDeleteMarker?': type(ExpiredObjectDeleteMarkerSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon S3 will remove a delete marker with no noncurrent versions. If set to true, the delete marker will be expired. If set to false, the policy takes no action. This cannot be specified with Days or Date in a Lifecycle Expiration Policy.',
    ),
  ),
}).describe('The container of the Outposts bucket lifecycle expiration.')

export type LifecycleExpiration = typeof LifecycleExpirationSchema.infer

export const IDSchema = type('string')

export type ID = typeof IDSchema.infer

export const PrefixSchema = type('string')

export type Prefix = typeof PrefixSchema.infer

export const ObjectSizeGreaterThanBytesSchema = type('number.integer')

export type ObjectSizeGreaterThanBytes = typeof ObjectSizeGreaterThanBytesSchema.infer

export const ObjectSizeLessThanBytesSchema = type('number.integer')

export type ObjectSizeLessThanBytes = typeof ObjectSizeLessThanBytesSchema.infer

export const LifecycleRuleAndOperatorSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Prefix identifying one or more objects to which the rule applies.'),
  ),
  'Tags?': type(S3TagSetSchema).and(
    type('unknown').describe(
      "All of these tags must exist in the object's tag set in order for the rule to apply.",
    ),
  ),
  'ObjectSizeGreaterThan?': type(ObjectSizeGreaterThanBytesSchema).and(
    type('unknown').describe('Minimum object size to which the rule applies.'),
  ),
  'ObjectSizeLessThan?': type(ObjectSizeLessThanBytesSchema).and(
    type('unknown').describe('Maximum object size to which the rule applies.'),
  ),
}).describe('The container for the Outposts bucket lifecycle rule and operator.')

export type LifecycleRuleAndOperator = typeof LifecycleRuleAndOperatorSchema.infer

export const LifecycleRuleFilterSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '<p>Prefix identifying one or more objects to which the rule applies.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
    ),
  ),
  'Tag?': S3TagSchema,
  'And?': type(LifecycleRuleAndOperatorSchema).and(
    type('unknown').describe(
      'The container for the <code>AND</code> condition for the lifecycle rule.',
    ),
  ),
  'ObjectSizeGreaterThan?': type(ObjectSizeGreaterThanBytesSchema).and(
    type('unknown').describe('Minimum object size to which the rule applies.'),
  ),
  'ObjectSizeLessThan?': type(ObjectSizeLessThanBytesSchema).and(
    type('unknown').describe('Maximum object size to which the rule applies.'),
  ),
}).describe('The container for the filter of the lifecycle rule.')

export type LifecycleRuleFilter = typeof LifecycleRuleFilterSchema.infer

export const ExpirationStatusSchema = type("'Enabled' | 'Disabled'")

export type ExpirationStatus = typeof ExpirationStatusSchema.infer

export const TransitionStorageClassSchema = type(
  "'GLACIER' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'DEEP_ARCHIVE'",
)

export type TransitionStorageClass = typeof TransitionStorageClassSchema.infer

export const TransitionSchema = type({
  'Date?': type(DateSchema).and(
    type('unknown').describe(
      'Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC.',
    ),
  ),
  'Days?': type(DaysSchema).and(
    type('unknown').describe(
      'Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.',
    ),
  ),
  'StorageClass?': type(TransitionStorageClassSchema).and(
    type('unknown').describe('The storage class to which you want the object to transition.'),
  ),
}).describe(
  'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 Lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html"> Transitioning objects using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
)

export type Transition = typeof TransitionSchema.infer

export const TransitionListSchema = type(type(TransitionSchema).and('unknown')).array()

export type TransitionList = typeof TransitionListSchema.infer

export const NoncurrentVersionTransitionSchema = type({
  'NoncurrentDays?': type(DaysSchema).and(
    type('unknown').describe(
      'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations"> How Amazon S3 Calculates How Long an Object Has Been Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'StorageClass?': type(TransitionStorageClassSchema).and(
    type('unknown').describe('The class of storage used to store the object.'),
  ),
}).describe('The container for the noncurrent version transition.')

export type NoncurrentVersionTransition = typeof NoncurrentVersionTransitionSchema.infer

export const NoncurrentVersionTransitionListSchema = type(
  type(NoncurrentVersionTransitionSchema).and('unknown'),
).array()

export type NoncurrentVersionTransitionList = typeof NoncurrentVersionTransitionListSchema.infer

export const NoncurrentVersionCountSchema = type('number.integer')

export type NoncurrentVersionCount = typeof NoncurrentVersionCountSchema.infer

export const NoncurrentVersionExpirationSchema = type({
  'NoncurrentDays?': type(DaysSchema).and(
    type('unknown').describe(
      'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates When an Object Became Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  'NewerNoncurrentVersions?': type(NoncurrentVersionCountSchema).and(
    type('unknown').describe(
      'Specifies how many noncurrent versions S3 on Outposts will retain. If there are this many more recent noncurrent versions, S3 on Outposts will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
}).describe('The container of the noncurrent version expiration.')

export type NoncurrentVersionExpiration = typeof NoncurrentVersionExpirationSchema.infer

export const DaysAfterInitiationSchema = type('number.integer')

export type DaysAfterInitiation = typeof DaysAfterInitiationSchema.infer

export const AbortIncompleteMultipartUploadSchema = type({
  'DaysAfterInitiation?': type(DaysAfterInitiationSchema).and(
    type('unknown').describe(
      'Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload to the Outposts bucket.',
    ),
  ),
}).describe('The container for abort incomplete multipart upload')

export type AbortIncompleteMultipartUpload = typeof AbortIncompleteMultipartUploadSchema.infer

export const LifecycleRuleSchema = type({
  'Expiration?': type(LifecycleExpirationSchema).and(
    type('unknown').describe(
      'Specifies the expiration for the lifecycle of the object in the form of date, days and, whether the object has a delete marker.',
    ),
  ),
  'ID?': type(IDSchema).and(
    type('unknown').describe(
      'Unique identifier for the rule. The value cannot be longer than 255 characters.',
    ),
  ),
  'Filter?': type(LifecycleRuleFilterSchema).and(
    type('unknown').describe('The container for the filter of lifecycle rule.'),
  ),
  Status: type(ExpirationStatusSchema).and(
    type('unknown').describe(
      "If 'Enabled', the rule is currently being applied. If 'Disabled', the rule is not currently being applied.",
    ),
  ),
  'Transitions?': type(TransitionListSchema).and(
    type('unknown').describe(
      '<p>Specifies when an Amazon S3 object transitions to a specified storage class.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
  'NoncurrentVersionTransitions?': type(NoncurrentVersionTransitionListSchema).and(
    type('unknown').describe(
      "<p> Specifies the transition rule for the lifecycle rule that describes when noncurrent objects transition to a specific storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to a specific storage class at a set period in the object's lifetime. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>",
    ),
  ),
  'NoncurrentVersionExpiration?': type(NoncurrentVersionExpirationSchema).and(
    type('unknown').describe('The noncurrent version expiration of the lifecycle rule.'),
  ),
  'AbortIncompleteMultipartUpload?': type(AbortIncompleteMultipartUploadSchema).and(
    type('unknown').describe(
      'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 waits before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
}).describe('The container for the Outposts bucket lifecycle rule.')

export type LifecycleRule = typeof LifecycleRuleSchema.infer

export const LifecycleRulesSchema = type(type(LifecycleRuleSchema).and('unknown')).array()

export type LifecycleRules = typeof LifecycleRulesSchema.infer

export const GetBucketLifecycleConfigurationResultSchema = type({
  'Rules?': type(LifecycleRulesSchema).and(
    type('unknown').describe('Container for the lifecycle rule of the Outposts bucket.'),
  ),
})

export type GetBucketLifecycleConfigurationResult =
  typeof GetBucketLifecycleConfigurationResultSchema.infer

export const GetBucketPolicyResultSchema = type({
  'Policy?': type(PolicySchema).and(type('unknown').describe('The policy of the Outposts bucket.')),
})

export type GetBucketPolicyResult = typeof GetBucketPolicyResultSchema.infer

export const RoleSchema = type('string')

export type Role = typeof RoleSchema.infer

export const PrioritySchema = type('number.integer')

export type Priority = typeof PrioritySchema.infer

export const ReplicationRuleAndOperatorSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'An object key name prefix that identifies the subset of objects that the rule applies to.',
    ),
  ),
  'Tags?': type(S3TagSetSchema).and(
    type('unknown').describe('An array of tags that contain key and value pairs.'),
  ),
}).describe(
  '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
)

export type ReplicationRuleAndOperator = typeof ReplicationRuleAndOperatorSchema.infer

export const ReplicationRuleFilterSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '<p>An object key name prefix that identifies the subset of objects that the rule applies to.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
    ),
  ),
  'Tag?': S3TagSchema,
  'And?': type(ReplicationRuleAndOperatorSchema).and(
    type('unknown').describe(
      '<p>A container for specifying rule filters. The filters determine the subset of objects that the rule applies to. This element is required only if you specify more than one filter. For example: </p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element.</p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
)

export type ReplicationRuleFilter = typeof ReplicationRuleFilterSchema.infer

export const ReplicationRuleStatusSchema = type("'Enabled' | 'Disabled'")

export type ReplicationRuleStatus = typeof ReplicationRuleStatusSchema.infer

export const SseKmsEncryptedObjectsStatusSchema = type("'Enabled' | 'Disabled'")

export type SseKmsEncryptedObjectsStatus = typeof SseKmsEncryptedObjectsStatusSchema.infer

export const SseKmsEncryptedObjectsSchema = type({
  Status: type(SseKmsEncryptedObjectsStatusSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon S3 replicates objects that are created with server-side encryption by using an KMS key stored in Key Management Service.',
    ),
  ),
}).describe(
  '<p>A container for filter information that you can use to select S3 objects that are encrypted with Key Management Service (KMS).</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
)

export type SseKmsEncryptedObjects = typeof SseKmsEncryptedObjectsSchema.infer

export const ReplicaModificationsStatusSchema = type("'Enabled' | 'Disabled'")

export type ReplicaModificationsStatus = typeof ReplicaModificationsStatusSchema.infer

export const ReplicaModificationsSchema = type({
  Status: type(ReplicaModificationsStatusSchema).and(
    type('unknown').describe(
      'Specifies whether S3 on Outposts replicates modifications to object metadata on replicas.',
    ),
  ),
}).describe(
  '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
)

export type ReplicaModifications = typeof ReplicaModificationsSchema.infer

export const SourceSelectionCriteriaSchema = type({
  'SseKmsEncryptedObjects?': type(SseKmsEncryptedObjectsSchema).and(
    type('unknown').describe(
      '<p>A filter that you can use to select Amazon S3 objects that are encrypted with server-side encryption by using Key Management Service (KMS) keys. If you include <code>SourceSelectionCriteria</code> in the replication configuration, this element is required. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
  'ReplicaModifications?': type(ReplicaModificationsSchema).and(
    type('unknown').describe(
      '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
    ),
  ),
}).describe(
  'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
)

export type SourceSelectionCriteria = typeof SourceSelectionCriteriaSchema.infer

export const ExistingObjectReplicationStatusSchema = type("'Enabled' | 'Disabled'")

export type ExistingObjectReplicationStatus = typeof ExistingObjectReplicationStatusSchema.infer

export const ExistingObjectReplicationSchema = type({
  Status: type(ExistingObjectReplicationStatusSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon S3 replicates existing source bucket objects. ',
    ),
  ),
}).describe(
  '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
)

export type ExistingObjectReplication = typeof ExistingObjectReplicationSchema.infer

export const BucketIdentifierStringSchema = type('string')

export type BucketIdentifierString = typeof BucketIdentifierStringSchema.infer

export const ReplicationTimeStatusSchema = type("'Enabled' | 'Disabled'")

export type ReplicationTimeStatus = typeof ReplicationTimeStatusSchema.infer

export const MinutesSchema = type('number.integer')

export type Minutes = typeof MinutesSchema.infer

export const ReplicationTimeValueSchema = type({
  'Minutes?': type(MinutesSchema).and(
    type('unknown').describe(
      '<p>Contains an integer that specifies the time period in minutes. </p> <p>Valid value: 15</p>',
    ),
  ),
}).describe(
  '<p>A container that specifies the time value for S3 Replication Time Control (S3 RTC). This value is also used for the replication metrics <code>EventThreshold</code> element. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
)

export type ReplicationTimeValue = typeof ReplicationTimeValueSchema.infer

export const ReplicationTimeSchema = type({
  Status: type(ReplicationTimeStatusSchema).and(
    type('unknown').describe('Specifies whether S3 Replication Time Control (S3 RTC) is enabled. '),
  ),
  Time: type(ReplicationTimeValueSchema).and(
    type('unknown').describe(
      'A container that specifies the time by which replication should be complete for all objects and operations on objects. ',
    ),
  ),
}).describe(
  '<p>A container that specifies S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
)

export type ReplicationTime = typeof ReplicationTimeSchema.infer

export const OwnerOverrideSchema = type("'Destination'")

export type OwnerOverride = typeof OwnerOverrideSchema.infer

export const AccessControlTranslationSchema = type({
  Owner: type(OwnerOverrideSchema).and(
    type('unknown').describe('Specifies the replica ownership.'),
  ),
}).describe(
  '<p>A container for information about access control for replicas.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
)

export type AccessControlTranslation = typeof AccessControlTranslationSchema.infer

export const ReplicaKmsKeyIDSchema = type('string')

export type ReplicaKmsKeyID = typeof ReplicaKmsKeyIDSchema.infer

export const EncryptionConfigurationSchema = type({
  'ReplicaKmsKeyID?': type(ReplicaKmsKeyIDSchema).and(
    type('unknown').describe(
      'Specifies the ID of the customer managed KMS key that\'s stored in Key Management Service (KMS) for the destination bucket. This ID is either the Amazon Resource Name (ARN) for the KMS key or the alias ARN for the KMS key. Amazon S3 uses this KMS key to encrypt replica objects. Amazon S3 supports only symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#symmetric-cmks">Symmetric encryption KMS keys</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
    ),
  ),
}).describe(
  '<p>Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
)

export type EncryptionConfiguration = typeof EncryptionConfigurationSchema.infer

export const MetricsStatusSchema = type("'Enabled' | 'Disabled'")

export type MetricsStatus = typeof MetricsStatusSchema.infer

export const MetricsSchema = type({
  Status: type(MetricsStatusSchema).and(
    type('unknown').describe('Specifies whether replication metrics are enabled. '),
  ),
  'EventThreshold?': type(ReplicationTimeValueSchema).and(
    type('unknown').describe(
      '<p>A container that specifies the time threshold for emitting the <code>s3:Replication:OperationMissedThreshold</code> event. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
}).describe('A container that specifies replication metrics-related settings.')

export type Metrics = typeof MetricsSchema.infer

export const ReplicationStorageClassSchema = type(
  "'STANDARD' | 'REDUCED_REDUNDANCY' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'GLACIER' | 'DEEP_ARCHIVE' | 'OUTPOSTS' | 'GLACIER_IR'",
)

export type ReplicationStorageClass = typeof ReplicationStorageClassSchema.infer

export const DestinationSchema = type({
  'Account?': type(AccountIdSchema).and(
    type('unknown').describe("The destination bucket owner's account ID. "),
  ),
  Bucket: type(BucketIdentifierStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the access point for the destination bucket where you want S3 on Outposts to store the replication results.',
    ),
  ),
  'ReplicationTime?': type(ReplicationTimeSchema).and(
    type('unknown').describe(
      '<p>A container that specifies S3 Replication Time Control (S3 RTC) settings, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
  'AccessControlTranslation?': type(AccessControlTranslationSchema).and(
    type('unknown').describe(
      '<p>Specify this property only in a cross-account scenario (where the source and destination bucket owners are not the same), and you want to change replica ownership to the Amazon Web Services account that owns the destination bucket. If this property is not specified in the replication configuration, the replicas are owned by same Amazon Web Services account that owns the source object.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      '<p>A container that provides information about encryption. If <code>SourceSelectionCriteria</code> is specified, you must specify this element.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
  'Metrics?': type(MetricsSchema).and(
    type('unknown').describe(' A container that specifies replication metrics-related settings. '),
  ),
  'StorageClass?': type(ReplicationStorageClassSchema).and(
    type('unknown').describe(
      '<p> The storage class to use when replicating objects. All objects stored on S3 on Outposts are stored in the <code>OUTPOSTS</code> storage class. S3 on Outposts uses the <code>OUTPOSTS</code> storage class to create the object replicas. </p> <note> <p>Values other than <code>OUTPOSTS</code> are not supported by Amazon S3 on Outposts. </p> </note>',
    ),
  ),
}).describe(
  'Specifies information about the replication destination bucket and its settings for an S3 on Outposts replication configuration.',
)

export type Destination = typeof DestinationSchema.infer

export const DeleteMarkerReplicationStatusSchema = type("'Enabled' | 'Disabled'")

export type DeleteMarkerReplicationStatus = typeof DeleteMarkerReplicationStatusSchema.infer

export const DeleteMarkerReplicationSchema = type({
  Status: type(DeleteMarkerReplicationStatusSchema).and(
    type('unknown').describe('Indicates whether to replicate delete markers.'),
  ),
}).describe(
  '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts does not support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
)

export type DeleteMarkerReplication = typeof DeleteMarkerReplicationSchema.infer

export const ReplicationRuleSchema = type({
  'ID?': type(IDSchema).and(
    type('unknown').describe(
      'A unique identifier for the rule. The maximum value is 255 characters.',
    ),
  ),
  'Priority?': type(PrioritySchema).and(
    type('unknown').describe(
      '<p>The priority indicates which rule has precedence whenever two or more replication rules conflict. S3 on Outposts attempts to replicate objects according to all replication rules. However, if there are two or more rules with the same destination Outposts bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-between-outposts.html">Creating replication rules on Outposts</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      '<p>An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in an Outposts bucket, specify an empty string.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>Prefix has been deprecated',
    ),
  ),
  'Filter?': type(ReplicationRuleFilterSchema).and(
    type('unknown').describe(
      'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
    ),
  ),
  Status: type(ReplicationRuleStatusSchema).and(
    type('unknown').describe('Specifies whether the rule is enabled.'),
  ),
  'SourceSelectionCriteria?': type(SourceSelectionCriteriaSchema).and(
    type('unknown').describe(
      'A container that describes additional filters for identifying the source Outposts objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
    ),
  ),
  'ExistingObjectReplication?': type(ExistingObjectReplicationSchema).and(
    type('unknown').describe(
      '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
  Destination: type(DestinationSchema).and(
    type('unknown').describe(
      'A container for information about the replication destination and its configurations.',
    ),
  ),
  'DeleteMarkerReplication?': type(DeleteMarkerReplicationSchema).and(
    type('unknown').describe(
      '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts doesn\'t support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
    ),
  ),
  Bucket: type(BucketIdentifierStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the access point for the source Outposts bucket that you want S3 on Outposts to replicate the objects from.',
    ),
  ),
}).describe('Specifies which S3 on Outposts objects to replicate and where to store the replicas.')

export type ReplicationRule = typeof ReplicationRuleSchema.infer

export const ReplicationRulesSchema = type(type(ReplicationRuleSchema).and('unknown')).array()

export type ReplicationRules = typeof ReplicationRulesSchema.infer

export const ReplicationConfigurationSchema = type({
  Role: type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that S3 on Outposts assumes when replicating objects. For information about S3 replication on Outposts configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/outposts-replication-how-setup.html">Setting up replication</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  Rules: type(ReplicationRulesSchema).and(
    type('unknown').describe(
      'A container for one or more replication rules. A replication configuration must have at least one rule and can contain an array of 100 rules at the most. ',
    ),
  ),
}).describe(
  'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
)

export type ReplicationConfiguration = typeof ReplicationConfigurationSchema.infer

export const GetBucketReplicationResultSchema = type({
  'ReplicationConfiguration?': type(ReplicationConfigurationSchema).and(
    type('unknown').describe(
      'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
    ),
  ),
})

export type GetBucketReplicationResult = typeof GetBucketReplicationResultSchema.infer

export const GetBucketTaggingResultSchema = type({
  TagSet: type(S3TagSetSchema).and(
    type('unknown').describe('The tags set of the Outposts bucket.'),
  ),
})

export type GetBucketTaggingResult = typeof GetBucketTaggingResultSchema.infer

export const BucketVersioningStatusSchema = type("'Enabled' | 'Suspended'")

export type BucketVersioningStatus = typeof BucketVersioningStatusSchema.infer

export const MFADeleteStatusSchema = type("'Enabled' | 'Disabled'")

export type MFADeleteStatus = typeof MFADeleteStatusSchema.infer

export const GetBucketVersioningResultSchema = type({
  'Status?': type(BucketVersioningStatusSchema).and(
    type('unknown').describe('The versioning state of the S3 on Outposts bucket.'),
  ),
  'MFADelete?': type(MFADeleteStatusSchema).and(
    type('unknown').describe(
      'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is returned only if the bucket has been configured with MFA delete. If MFA delete has never been configured for the bucket, this element is not returned.',
    ),
  ),
})

export type GetBucketVersioningResult = typeof GetBucketVersioningResultSchema.infer

export const GetJobTaggingResultSchema = type({
  'Tags?': type(S3TagSetSchema).and(
    type('unknown').describe('The set of tags associated with the S3 Batch Operations job.'),
  ),
})

export type GetJobTaggingResult = typeof GetJobTaggingResultSchema.infer

export const MultiRegionAccessPointAliasSchema = type('string')
  .and(/^[a-z][a-z0-9]*[.]mrap$/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type MultiRegionAccessPointAlias = typeof MultiRegionAccessPointAliasSchema.infer

export const CreationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationTimestamp = typeof CreationTimestampSchema.infer

export const MultiRegionAccessPointStatusSchema = type(
  "'READY' | 'INCONSISTENT_ACROSS_REGIONS' | 'CREATING' | 'PARTIALLY_CREATED' | 'PARTIALLY_DELETED' | 'DELETING'",
)

export type MultiRegionAccessPointStatus = typeof MultiRegionAccessPointStatusSchema.infer

export const RegionReportSchema = type({
  'Bucket?': type(BucketNameSchema).and(type('unknown').describe('The name of the bucket.')),
  'Region?': type(RegionNameSchema).and(type('unknown').describe('The name of the Region.')),
  'BucketAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that owns the Amazon S3 bucket that's associated with this Multi-Region Access Point.",
    ),
  ),
}).describe("A combination of a bucket and Region that's part of a Multi-Region Access Point.")

export type RegionReport = typeof RegionReportSchema.infer

export const RegionReportListSchema = type(type(RegionReportSchema).and('unknown')).array()

export type RegionReportList = typeof RegionReportListSchema.infer

export const MultiRegionAccessPointReportSchema = type({
  'Name?': type(MultiRegionAccessPointNameSchema).and(
    type('unknown').describe('The name of the Multi-Region Access Point.'),
  ),
  'Alias?': type(MultiRegionAccessPointAliasSchema).and(
    type('unknown').describe(
      'The alias for the Multi-Region Access Point. For more information about the distinction between the name and the alias of an Multi-Region Access Point, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/CreatingMultiRegionAccessPoints.html#multi-region-access-point-naming">Managing Multi-Region Access Points</a>.',
    ),
  ),
  'CreatedAt?': type(CreationTimestampSchema).and(
    type('unknown').describe('When the Multi-Region Access Point create request was received.'),
  ),
  'PublicAccessBlock?': PublicAccessBlockConfigurationSchema,
  'Status?': type(MultiRegionAccessPointStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the Multi-Region Access Point.</p> <p> <code>CREATING</code> and <code>DELETING</code> are temporary states that exist while the request is propagating and being completed. If a Multi-Region Access Point has a status of <code>PARTIALLY_CREATED</code>, you can retry creation or send a request to delete the Multi-Region Access Point. If a Multi-Region Access Point has a status of <code>PARTIALLY_DELETED</code>, you can retry a delete request to finish the deletion of the Multi-Region Access Point.</p>',
    ),
  ),
  'Regions?': type(RegionReportListSchema).and(
    type('unknown').describe(
      'A collection of the Regions and buckets associated with the Multi-Region Access Point.',
    ),
  ),
}).describe(
  'A collection of statuses for a Multi-Region Access Point in the various Regions it supports.',
)

export type MultiRegionAccessPointReport = typeof MultiRegionAccessPointReportSchema.infer

export const GetMultiRegionAccessPointResultSchema = type({
  'AccessPoint?': type(MultiRegionAccessPointReportSchema).and(
    type('unknown').describe(
      'A container element containing the details of the requested Multi-Region Access Point.',
    ),
  ),
})

export type GetMultiRegionAccessPointResult = typeof GetMultiRegionAccessPointResultSchema.infer

export const EstablishedMultiRegionAccessPointPolicySchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('The details of the last established policy.'),
  ),
}).describe(
  '<p>The last established access control policy for a Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
)

export type EstablishedMultiRegionAccessPointPolicy =
  typeof EstablishedMultiRegionAccessPointPolicySchema.infer

export const ProposedMultiRegionAccessPointPolicySchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('The details of the proposed policy.'),
  ),
}).describe(
  '<p>The proposed access control policy for the Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
)

export type ProposedMultiRegionAccessPointPolicy =
  typeof ProposedMultiRegionAccessPointPolicySchema.infer

export const MultiRegionAccessPointPolicyDocumentSchema = type({
  'Established?': type(EstablishedMultiRegionAccessPointPolicySchema).and(
    type('unknown').describe('The last established policy for the Multi-Region Access Point.'),
  ),
  'Proposed?': type(ProposedMultiRegionAccessPointPolicySchema).and(
    type('unknown').describe('The proposed policy for the Multi-Region Access Point.'),
  ),
}).describe(
  '<p>The Multi-Region Access Point access control policy.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
)

export type MultiRegionAccessPointPolicyDocument =
  typeof MultiRegionAccessPointPolicyDocumentSchema.infer

export const GetMultiRegionAccessPointPolicyResultSchema = type({
  'Policy?': type(MultiRegionAccessPointPolicyDocumentSchema).and(
    type('unknown').describe('The policy associated with the specified Multi-Region Access Point.'),
  ),
})

export type GetMultiRegionAccessPointPolicyResult =
  typeof GetMultiRegionAccessPointPolicyResultSchema.infer

export const GetMultiRegionAccessPointPolicyStatusResultSchema = type({
  'Established?': PolicyStatusSchema,
})

export type GetMultiRegionAccessPointPolicyStatusResult =
  typeof GetMultiRegionAccessPointPolicyStatusResultSchema.infer

export const MultiRegionAccessPointIdSchema = type('string')
  .and(/^[a-zA-Z0-9\:.-]{3,200}$/)
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type MultiRegionAccessPointId = typeof MultiRegionAccessPointIdSchema.infer

export const TrafficDialPercentageSchema = type('number.integer >= 0 & number.integer <= 100')

export type TrafficDialPercentage = typeof TrafficDialPercentageSchema.infer

export const MultiRegionAccessPointRouteSchema = type({
  'Bucket?': type(BucketNameSchema).and(
    type('unknown').describe(
      "The name of the Amazon S3 bucket for which you'll submit a routing configuration change. Either the <code>Bucket</code> or the <code>Region</code> value must be provided. If both are provided, the bucket must be in the specified Region.",
    ),
  ),
  'Region?': type(RegionNameSchema).and(
    type('unknown').describe(
      "The Amazon Web Services Region to which you'll be submitting a routing configuration change. Either the <code>Bucket</code> or the <code>Region</code> value must be provided. If both are provided, the bucket must be in the specified Region.",
    ),
  ),
  TrafficDialPercentage: type(TrafficDialPercentageSchema).and(
    type('unknown').describe(
      "<p>The traffic state for the specified bucket or Amazon Web Services Region. </p> <p>A value of <code>0</code> indicates a passive state, which means that no new traffic will be routed to the Region. </p> <p>A value of <code>100</code> indicates an active state, which means that traffic will be routed to the specified Region. </p> <p>When the routing configuration for a Region is changed from active to passive, any in-progress operations (uploads, copies, deletes, and so on) to the formerly active Region will continue to run to until a final success or failure status is reached.</p> <p>If all Regions in the routing configuration are designated as passive, you'll receive an <code>InvalidRequest</code> error.</p>",
    ),
  ),
}).describe(
  '<p>A structure for a Multi-Region Access Point that indicates where Amazon S3 traffic can be routed. Routes can be either active or passive. Active routes can process Amazon S3 requests through the Multi-Region Access Point, but passive routes are not eligible to process Amazon S3 requests. </p> <p>Each route contains the Amazon S3 bucket name and the Amazon Web Services Region that the bucket is located in. The route also includes the <code>TrafficDialPercentage</code> value, which shows whether the bucket and Region are active (indicated by a value of <code>100</code>) or passive (indicated by a value of <code>0</code>).</p>',
)

export type MultiRegionAccessPointRoute = typeof MultiRegionAccessPointRouteSchema.infer

export const RouteListSchema = type(type(MultiRegionAccessPointRouteSchema).and('unknown')).array()

export type RouteList = typeof RouteListSchema.infer

export const GetMultiRegionAccessPointRoutesResultSchema = type({
  'Mrap?': type(MultiRegionAccessPointIdSchema).and(
    type('unknown').describe('The Multi-Region Access Point ARN.'),
  ),
  'Routes?': type(RouteListSchema).and(
    type('unknown').describe(
      'The different routes that make up the route configuration. Active routes return a value of <code>100</code>, and passive routes return a value of <code>0</code>.',
    ),
  ),
})

export type GetMultiRegionAccessPointRoutesResult =
  typeof GetMultiRegionAccessPointRoutesResultSchema.infer

export const GetPublicAccessBlockOutputSchema = type({
  'PublicAccessBlockConfiguration?': type(PublicAccessBlockConfigurationSchema).and(
    type('unknown').describe(
      'The <code>PublicAccessBlock</code> configuration currently in effect for this Amazon Web Services account.',
    ),
  ),
})

export type GetPublicAccessBlockOutput = typeof GetPublicAccessBlockOutputSchema.infer

export const NoSuchPublicAccessBlockConfigurationSchema = type('unknown')

export type NoSuchPublicAccessBlockConfiguration =
  typeof NoSuchPublicAccessBlockConfigurationSchema.infer

export const ConfigIdSchema = type('string')
  .and(/[a-zA-Z0-9\-\_\.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ConfigId = typeof ConfigIdSchema.infer

export const IsEnabledSchema = type('boolean')

export type IsEnabled = typeof IsEnabledSchema.infer

export const ActivityMetricsSchema = type({
  'IsEnabled?': type(IsEnabledSchema).and(
    type('unknown').describe('A container that indicates whether activity metrics are enabled.'),
  ),
}).describe(
  '<p>The container element for Amazon S3 Storage Lens activity metrics. Activity metrics show details about how your storage is requested, such as requests (for example, All requests, Get requests, Put requests), bytes uploaded or downloaded, and errors.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
)

export type ActivityMetrics = typeof ActivityMetricsSchema.infer

export const StorageLensPrefixLevelDelimiterSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
)

export type StorageLensPrefixLevelDelimiter = typeof StorageLensPrefixLevelDelimiterSchema.infer

export const StorageLensPrefixLevelMaxDepthSchema = type(
  'number.integer >= 1 & number.integer <= 10',
)

export type StorageLensPrefixLevelMaxDepth = typeof StorageLensPrefixLevelMaxDepthSchema.infer

export const MinStorageBytesPercentageSchema = type('number >= 0.1 & number <= 100')

export type MinStorageBytesPercentage = typeof MinStorageBytesPercentageSchema.infer

export const SelectionCriteriaSchema = type({
  'Delimiter?': type(StorageLensPrefixLevelDelimiterSchema).and(
    type('unknown').describe('A container for the delimiter of the selection criteria being used.'),
  ),
  'MaxDepth?': type(StorageLensPrefixLevelMaxDepthSchema).and(
    type('unknown').describe('The max depth of the selection criteria'),
  ),
  'MinStorageBytesPercentage?': type(MinStorageBytesPercentageSchema).and(
    type('unknown').describe(
      '<p>The minimum number of storage bytes percentage whose metrics will be selected.</p> <note> <p>You must choose a value greater than or equal to <code>1.0</code>.</p> </note>',
    ),
  ),
}).describe('<p/>')

export type SelectionCriteria = typeof SelectionCriteriaSchema.infer

export const PrefixLevelStorageMetricsSchema = type({
  'IsEnabled?': type(IsEnabledSchema).and(
    type('unknown').describe('A container for whether prefix-level storage metrics are enabled.'),
  ),
  'SelectionCriteria?': SelectionCriteriaSchema,
}).describe('A container for the prefix-level storage metrics for S3 Storage Lens.')

export type PrefixLevelStorageMetrics = typeof PrefixLevelStorageMetricsSchema.infer

export const PrefixLevelSchema = type({
  StorageMetrics: type(PrefixLevelStorageMetricsSchema).and(
    type('unknown').describe(
      'A container for the prefix-level storage metrics for S3 Storage Lens.',
    ),
  ),
}).describe('A container for the prefix-level configuration.')

export type PrefixLevel = typeof PrefixLevelSchema.infer

export const AdvancedCostOptimizationMetricsSchema = type({
  'IsEnabled?': type(IsEnabledSchema).and(
    type('unknown').describe(
      'A container that indicates whether advanced cost-optimization metrics are enabled.',
    ),
  ),
}).describe(
  '<p>The container element for Amazon S3 Storage Lens advanced cost-optimization metrics. Advanced cost-optimization metrics provide insights that you can use to manage and optimize your storage costs, for example, lifecycle rule counts for transitions, expirations, and incomplete multipart uploads.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
)

export type AdvancedCostOptimizationMetrics = typeof AdvancedCostOptimizationMetricsSchema.infer

export const AdvancedDataProtectionMetricsSchema = type({
  'IsEnabled?': type(IsEnabledSchema).and(
    type('unknown').describe(
      'A container that indicates whether advanced data-protection metrics are enabled.',
    ),
  ),
}).describe(
  '<p>The container element for Amazon S3 Storage Lens advanced data-protection metrics. Advanced data-protection metrics provide insights that you can use to perform audits and protect your data, for example replication rule counts within and across Regions.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
)

export type AdvancedDataProtectionMetrics = typeof AdvancedDataProtectionMetricsSchema.infer

export const DetailedStatusCodesMetricsSchema = type({
  'IsEnabled?': type(IsEnabledSchema).and(
    type('unknown').describe(
      'A container that indicates whether detailed status code metrics are enabled.',
    ),
  ),
}).describe(
  '<p>The container element for Amazon S3 Storage Lens detailed status code metrics. Detailed status code metrics generate metrics for HTTP status codes, such as <code>200 OK</code>, <code>403 Forbidden</code>, <code>503 Service Unavailable</code> and others. </p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
)

export type DetailedStatusCodesMetrics = typeof DetailedStatusCodesMetricsSchema.infer

export const BucketLevelSchema = type({
  'ActivityMetrics?': type(ActivityMetricsSchema).and(
    type('unknown').describe(
      'A container for the bucket-level activity metrics for S3 Storage Lens.',
    ),
  ),
  'PrefixLevel?': type(PrefixLevelSchema).and(
    type('unknown').describe('A container for the prefix-level metrics for S3 Storage Lens. '),
  ),
  'AdvancedCostOptimizationMetrics?': type(AdvancedCostOptimizationMetricsSchema).and(
    type('unknown').describe(
      'A container for bucket-level advanced cost-optimization metrics for S3 Storage Lens.',
    ),
  ),
  'AdvancedDataProtectionMetrics?': type(AdvancedDataProtectionMetricsSchema).and(
    type('unknown').describe(
      'A container for bucket-level advanced data-protection metrics for S3 Storage Lens.',
    ),
  ),
  'DetailedStatusCodesMetrics?': type(DetailedStatusCodesMetricsSchema).and(
    type('unknown').describe(
      'A container for bucket-level detailed status code metrics for S3 Storage Lens.',
    ),
  ),
}).describe(
  '<p>A container for the bucket-level configuration for Amazon S3 Storage Lens.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>.</p>',
)

export type BucketLevel = typeof BucketLevelSchema.infer

export const AccountLevelSchema = type({
  'ActivityMetrics?': type(ActivityMetricsSchema).and(
    type('unknown').describe('A container for S3 Storage Lens activity metrics.'),
  ),
  BucketLevel: type(BucketLevelSchema).and(
    type('unknown').describe('A container for the S3 Storage Lens bucket-level configuration.'),
  ),
  'AdvancedCostOptimizationMetrics?': type(AdvancedCostOptimizationMetricsSchema).and(
    type('unknown').describe('A container for S3 Storage Lens advanced cost-optimization metrics.'),
  ),
  'AdvancedDataProtectionMetrics?': type(AdvancedDataProtectionMetricsSchema).and(
    type('unknown').describe('A container for S3 Storage Lens advanced data-protection metrics.'),
  ),
  'DetailedStatusCodesMetrics?': type(DetailedStatusCodesMetricsSchema).and(
    type('unknown').describe('A container for detailed status code metrics. '),
  ),
}).describe(
  '<p>A container for the account-level Amazon S3 Storage Lens configuration.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
)

export type AccountLevel = typeof AccountLevelSchema.infer

export const BucketsSchema = type(type(S3BucketArnStringSchema).and('unknown')).array()

export type Buckets = typeof BucketsSchema.infer

export const S3AWSRegionSchema = type('string')
  .and(/[a-z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type S3AWSRegion = typeof S3AWSRegionSchema.infer

export const RegionsSchema = type(type(S3AWSRegionSchema).and('unknown')).array()

export type Regions = typeof RegionsSchema.infer

export const IncludeSchema = type({
  'Buckets?': type(BucketsSchema).and(
    type('unknown').describe('A container for the S3 Storage Lens bucket includes.'),
  ),
  'Regions?': type(RegionsSchema).and(
    type('unknown').describe('A container for the S3 Storage Lens Region includes.'),
  ),
}).describe('A container for what Amazon S3 Storage Lens configuration includes.')

export type Include = typeof IncludeSchema.infer

export const ExcludeSchema = type({
  'Buckets?': type(BucketsSchema).and(
    type('unknown').describe('A container for the S3 Storage Lens bucket excludes.'),
  ),
  'Regions?': type(RegionsSchema).and(
    type('unknown').describe('A container for the S3 Storage Lens Region excludes.'),
  ),
}).describe('A container for what Amazon S3 Storage Lens will exclude.')

export type Exclude = typeof ExcludeSchema.infer

export const FormatSchema = type("'CSV' | 'Parquet'")

export type Format = typeof FormatSchema.infer

export const OutputSchemaVersionSchema = type("'V_1'")

export type OutputSchemaVersion = typeof OutputSchemaVersionSchema.infer

export const SSES3Schema = type({}).describe('<p/>')

export type SSES3 = typeof SSES3Schema.infer

export const SSEKMSKeyIdSchema = type('string')

export type SSEKMSKeyId = typeof SSEKMSKeyIdSchema.infer

export const SSEKMSSchema = type({
  KeyId: type(SSEKMSKeyIdSchema).and(
    type('unknown').describe(
      'A container for the ARN of the SSE-KMS encryption. This property is read-only and follows the following format: <code> arn:aws:kms:<i>us-east-1</i>:<i>example-account-id</i>:key/<i>example-9a73-4afc-8d29-8f5900cef44e</i> </code> ',
    ),
  ),
}).describe('<p/>')

export type SSEKMS = typeof SSEKMSSchema.infer

export const StorageLensDataExportEncryptionSchema = type({
  'SSES3?': type(SSES3Schema).and(type('unknown').describe('<p/>')),
  'SSEKMS?': type(SSEKMSSchema).and(type('unknown').describe('<p/>')),
}).describe('A container for the encryption of the S3 Storage Lens metrics exports.')

export type StorageLensDataExportEncryption = typeof StorageLensDataExportEncryptionSchema.infer

export const S3BucketDestinationSchema = type({
  Format: type(FormatSchema).and(type('unknown').describe('<p/>')),
  OutputSchemaVersion: type(OutputSchemaVersionSchema).and(
    type('unknown').describe('The schema version of the export file.'),
  ),
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The account ID of the owner of the S3 Storage Lens metrics export bucket.',
    ),
  ),
  Arn: type(S3BucketArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bucket. This property is read-only and follows the following format: <code> arn:aws:s3:<i>us-east-1</i>:<i>example-account-id</i>:bucket/<i>your-destination-bucket-name</i> </code> ',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The prefix of the destination bucket where the metrics export will be delivered.',
    ),
  ),
  'Encryption?': type(StorageLensDataExportEncryptionSchema).and(
    type('unknown').describe(
      'The container for the type encryption of the metrics exports in this bucket.',
    ),
  ),
}).describe(
  'A container for the bucket where the Amazon S3 Storage Lens metrics export files are located.',
)

export type S3BucketDestination = typeof S3BucketDestinationSchema.infer

export const CloudWatchMetricsSchema = type({
  IsEnabled: type(IsEnabledSchema).and(
    type('unknown').describe(
      'A container that indicates whether CloudWatch publishing for S3 Storage Lens metrics is enabled. A value of <code>true</code> indicates that CloudWatch publishing for S3 Storage Lens metrics is enabled.',
    ),
  ),
}).describe(
  '<p>A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.</p> <p>For more information about publishing S3 Storage Lens metrics to CloudWatch, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_view_metrics_cloudwatch.html">Monitor S3 Storage Lens metrics in CloudWatch</a> in the <i>Amazon S3 User Guide</i>.</p>',
)

export type CloudWatchMetrics = typeof CloudWatchMetricsSchema.infer

export const StorageLensDataExportSchema = type({
  'S3BucketDestination?': type(S3BucketDestinationSchema).and(
    type('unknown').describe(
      '<p>A container for the bucket where the S3 Storage Lens metrics export will be located.</p> <note> <p>This bucket must be located in the same Region as the storage lens configuration. </p> </note>',
    ),
  ),
  'CloudWatchMetrics?': type(CloudWatchMetricsSchema).and(
    type('unknown').describe(
      'A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.',
    ),
  ),
}).describe(
  'A container to specify the properties of your S3 Storage Lens metrics export, including the destination, schema, and format.',
)

export type StorageLensDataExport = typeof StorageLensDataExportSchema.infer

export const AwsOrgArnSchema = type('string')
  .and(/arn:[a-z\-]+:organizations::\d{12}:organization\/o-[a-z0-9]{10,32}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AwsOrgArn = typeof AwsOrgArnSchema.infer

export const StorageLensAwsOrgSchema = type({
  Arn: type(AwsOrgArnSchema).and(
    type('unknown').describe(
      'A container for the Amazon Resource Name (ARN) of the Amazon Web Services organization. This property is read-only and follows the following format: <code> arn:aws:organizations:<i>us-east-1</i>:<i>example-account-id</i>:organization/<i>o-ex2l495dck</i> </code> ',
    ),
  ),
}).describe('The Amazon Web Services organization for your S3 Storage Lens.')

export type StorageLensAwsOrg = typeof StorageLensAwsOrgSchema.infer

export const StorageLensArnSchema = type('string')
  .and(/arn:[a-z\-]+:s3:[a-z0-9\-]+:\d{12}:storage\-lens\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type StorageLensArn = typeof StorageLensArnSchema.infer

export const StorageLensConfigurationSchema = type({
  Id: type(ConfigIdSchema).and(
    type('unknown').describe('A container for the Amazon S3 Storage Lens configuration ID.'),
  ),
  AccountLevel: type(AccountLevelSchema).and(
    type('unknown').describe(
      'A container for all the account-level configurations of your S3 Storage Lens configuration.',
    ),
  ),
  'Include?': type(IncludeSchema).and(
    type('unknown').describe(
      "A container for what is included in this configuration. This container can only be valid if there is no <code>Exclude</code> container submitted, and it's not empty. ",
    ),
  ),
  'Exclude?': type(ExcludeSchema).and(
    type('unknown').describe(
      "A container for what is excluded in this configuration. This container can only be valid if there is no <code>Include</code> container submitted, and it's not empty. ",
    ),
  ),
  'DataExport?': type(StorageLensDataExportSchema).and(
    type('unknown').describe(
      'A container to specify the properties of your S3 Storage Lens metrics export including, the destination, schema and format.',
    ),
  ),
  IsEnabled: type(IsEnabledSchema).and(
    type('unknown').describe(
      'A container for whether the S3 Storage Lens configuration is enabled.',
    ),
  ),
  'AwsOrg?': type(StorageLensAwsOrgSchema).and(
    type('unknown').describe(
      'A container for the Amazon Web Services organization for this S3 Storage Lens configuration.',
    ),
  ),
  'StorageLensArn?': type(StorageLensArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the S3 Storage Lens configuration. This property is read-only and follows the following format: <code> arn:aws:s3:<i>us-east-1</i>:<i>example-account-id</i>:storage-lens/<i>your-dashboard-name</i> </code> ',
    ),
  ),
}).describe('A container for the Amazon S3 Storage Lens configuration.')

export type StorageLensConfiguration = typeof StorageLensConfigurationSchema.infer

export const GetStorageLensConfigurationResultSchema = type({
  'StorageLensConfiguration?': type(StorageLensConfigurationSchema).and(
    type('unknown').describe('The S3 Storage Lens configuration requested.'),
  ),
})

export type GetStorageLensConfigurationResult = typeof GetStorageLensConfigurationResultSchema.infer

export const StorageLensTagSchema = type({
  Key: type(TagKeyStringSchema).and(type('unknown').describe('<p/>')),
  Value: type(TagValueStringSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type StorageLensTag = typeof StorageLensTagSchema.infer

export const StorageLensTagsSchema = type(type(StorageLensTagSchema).and('unknown')).array()

export type StorageLensTags = typeof StorageLensTagsSchema.infer

export const GetStorageLensConfigurationTaggingResultSchema = type({
  'Tags?': type(StorageLensTagsSchema).and(
    type('unknown').describe('The tags of S3 Storage Lens configuration requested.'),
  ),
})

export type GetStorageLensConfigurationTaggingResult =
  typeof GetStorageLensConfigurationTaggingResultSchema.infer

export const AccessPointSchema = type({
  Name: type(AccessPointNameSchema).and(type('unknown').describe('The name of this access point.')),
  NetworkOrigin: type(NetworkOriginSchema).and(
    type('unknown').describe(
      "Indicates whether this access point allows access from the public internet. If <code>VpcConfiguration</code> is specified for this access point, then <code>NetworkOrigin</code> is <code>VPC</code>, and the access point doesn't allow access from the public internet. Otherwise, <code>NetworkOrigin</code> is <code>Internet</code>, and the access point allows access from the public internet, subject to the access point and bucket access policies.",
    ),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe(
      '<p>The virtual private cloud (VPC) configuration for this access point, if one exists.</p> <note> <p>This element is empty if this access point is an Amazon S3 on Outposts access point that is used by other Amazon Web Services.</p> </note>',
    ),
  ),
  Bucket: type(BucketNameSchema).and(
    type('unknown').describe('The name of the bucket associated with this access point.'),
  ),
  'AccessPointArn?': type(S3AccessPointArnSchema).and(
    type('unknown').describe('The ARN for the access point.'),
  ),
  'Alias?': type(AliasSchema).and(
    type('unknown').describe('The name or alias of the access point.'),
  ),
  'BucketAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
    ),
  ),
}).describe('An access point used to access a bucket.')

export type AccessPoint = typeof AccessPointSchema.infer

export const AccessPointListSchema = type(type(AccessPointSchema).and('unknown')).array()

export type AccessPointList = typeof AccessPointListSchema.infer

export const ListAccessPointsResultSchema = type({
  'AccessPointList?': type(AccessPointListSchema).and(
    type('unknown').describe(
      'Contains identification and configuration information for one or more access points associated with the specified bucket.',
    ),
  ),
  'NextToken?': type(NonEmptyMaxLength1024StringSchema).and(
    type('unknown').describe(
      'If the specified bucket has more access points than can be returned in one call to this API, this field contains a continuation token that you can provide in subsequent calls to this API to retrieve additional access points.',
    ),
  ),
})

export type ListAccessPointsResult = typeof ListAccessPointsResultSchema.infer

export const ObjectLambdaAccessPointSchema = type({
  Name: type(ObjectLambdaAccessPointNameSchema).and(
    type('unknown').describe('The name of the Object Lambda Access Point.'),
  ),
  'ObjectLambdaAccessPointArn?': type(ObjectLambdaAccessPointArnSchema).and(
    type('unknown').describe('Specifies the ARN for the Object Lambda Access Point.'),
  ),
  'Alias?': type(ObjectLambdaAccessPointAliasSchema).and(
    type('unknown').describe('The alias of the Object Lambda Access Point.'),
  ),
}).describe(
  'An access point with an attached Lambda function used to access transformed data from an Amazon S3 bucket.',
)

export type ObjectLambdaAccessPoint = typeof ObjectLambdaAccessPointSchema.infer

export const ObjectLambdaAccessPointListSchema = type(
  type(ObjectLambdaAccessPointSchema).and('unknown'),
).array()

export type ObjectLambdaAccessPointList = typeof ObjectLambdaAccessPointListSchema.infer

export const ListAccessPointsForObjectLambdaResultSchema = type({
  'ObjectLambdaAccessPointList?': type(ObjectLambdaAccessPointListSchema).and(
    type('unknown').describe('Returns list of Object Lambda Access Points.'),
  ),
  'NextToken?': type(NonEmptyMaxLength1024StringSchema).and(
    type('unknown').describe(
      'If the list has more access points than can be returned in one call to this API, this field contains a continuation token that you can provide in subsequent calls to this API to retrieve additional access points.',
    ),
  ),
})

export type ListAccessPointsForObjectLambdaResult =
  typeof ListAccessPointsForObjectLambdaResultSchema.infer

export const StringForNextTokenSchema = type('string')
  .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type StringForNextToken = typeof StringForNextTokenSchema.infer

export const OperationNameSchema = type(
  "'LambdaInvoke' | 'S3PutObjectCopy' | 'S3PutObjectAcl' | 'S3PutObjectTagging' | 'S3DeleteObjectTagging' | 'S3InitiateRestoreObject' | 'S3PutObjectLegalHold' | 'S3PutObjectRetention' | 'S3ReplicateObject'",
)

export type OperationName = typeof OperationNameSchema.infer

export const JobListDescriptorSchema = type({
  'JobId?': type(JobIdSchema).and(type('unknown').describe('The ID for the specified job.')),
  'Description?': type(NonEmptyMaxLength256StringSchema).and(
    type('unknown').describe(
      "The user-specified description that was included in the specified job's <code>Create Job</code> request.",
    ),
  ),
  'Operation?': type(OperationNameSchema).and(
    type('unknown').describe(
      'The operation that the specified job is configured to run on every object listed in the manifest.',
    ),
  ),
  'Priority?': type(JobPrioritySchema).and(
    type('unknown').describe('The current priority for the specified job.'),
  ),
  'Status?': type(JobStatusSchema).and(
    type('unknown').describe("The specified job's current status."),
  ),
  'CreationTime?': type(JobCreationTimeSchema).and(
    type('unknown').describe('A timestamp indicating when the specified job was created.'),
  ),
  'TerminationDate?': type(JobTerminationDateSchema).and(
    type('unknown').describe(
      "A timestamp indicating when the specified job terminated. A job's termination date is the date and time when it succeeded, failed, or was canceled.",
    ),
  ),
  'ProgressSummary?': type(JobProgressSummarySchema).and(
    type('unknown').describe(
      'Describes the total number of tasks that the specified job has run, the number of tasks that succeeded, and the number of tasks that failed.',
    ),
  ),
}).describe(
  'Contains the configuration and status information for a single job retrieved as part of a job list.',
)

export type JobListDescriptor = typeof JobListDescriptorSchema.infer

export const JobListDescriptorListSchema = type(JobListDescriptorSchema).array()

export type JobListDescriptorList = typeof JobListDescriptorListSchema.infer

export const ListJobsResultSchema = type({
  'NextToken?': type(StringForNextTokenSchema).and(
    type('unknown').describe(
      'If the <code>List Jobs</code> request produced more than the maximum number of results, you can pass this value into a subsequent <code>List Jobs</code> request in order to retrieve the next page of results.',
    ),
  ),
  'Jobs?': type(JobListDescriptorListSchema).and(
    type('unknown').describe(
      'The list of current jobs and jobs that have ended within the last 30 days.',
    ),
  ),
})

export type ListJobsResult = typeof ListJobsResultSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const MultiRegionAccessPointReportListSchema = type(
  type(MultiRegionAccessPointReportSchema).and('unknown'),
).array()

export type MultiRegionAccessPointReportList = typeof MultiRegionAccessPointReportListSchema.infer

export const ListMultiRegionAccessPointsResultSchema = type({
  'AccessPoints?': type(MultiRegionAccessPointReportListSchema).and(
    type('unknown').describe('The list of Multi-Region Access Points associated with the user.'),
  ),
  'NextToken?': type(NonEmptyMaxLength1024StringSchema).and(
    type('unknown').describe(
      'If the specified bucket has more Multi-Region Access Points than can be returned in one call to this action, this field contains a continuation token. You can use this token tin subsequent calls to this action to retrieve additional Multi-Region Access Points.',
    ),
  ),
})

export type ListMultiRegionAccessPointsResult = typeof ListMultiRegionAccessPointsResultSchema.infer

export const NonEmptyMaxLength64StringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type NonEmptyMaxLength64String = typeof NonEmptyMaxLength64StringSchema.infer

export const RegionalBucketSchema = type({
  Bucket: type(BucketNameSchema).and(type('unknown').describe('<p/>')),
  'BucketArn?': type(S3RegionalBucketArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the regional bucket.'),
  ),
  PublicAccessBlockEnabled: type(PublicAccessBlockEnabledSchema).and(
    type('unknown').describe('<p/>'),
  ),
  CreationDate: type(CreationDateSchema).and(
    type('unknown').describe('The creation date of the regional bucket'),
  ),
  'OutpostId?': type(NonEmptyMaxLength64StringSchema).and(
    type('unknown').describe('The Outposts ID of the regional bucket.'),
  ),
}).describe('The container for the regional bucket.')

export type RegionalBucket = typeof RegionalBucketSchema.infer

export const RegionalBucketListSchema = type(type(RegionalBucketSchema).and('unknown')).array()

export type RegionalBucketList = typeof RegionalBucketListSchema.infer

export const ListRegionalBucketsResultSchema = type({
  'RegionalBucketList?': type(RegionalBucketListSchema).and(type('unknown').describe('<p/>')),
  'NextToken?': type(NonEmptyMaxLength1024StringSchema).and(
    type('unknown').describe(
      ' <code>NextToken</code> is sent when <code>isTruncated</code> is true, which means there are more buckets that can be listed. The next list requests to Amazon S3 can be continued with this <code>NextToken</code>. <code>NextToken</code> is obfuscated and is not a real key.',
    ),
  ),
})

export type ListRegionalBucketsResult = typeof ListRegionalBucketsResultSchema.infer

export const ContinuationTokenSchema = type('string')

export type ContinuationToken = typeof ContinuationTokenSchema.infer

export const ListStorageLensConfigurationEntrySchema = type({
  Id: type(ConfigIdSchema).and(
    type('unknown').describe('A container for the S3 Storage Lens configuration ID.'),
  ),
  StorageLensArn: type(StorageLensArnSchema).and(
    type('unknown').describe(
      'The ARN of the S3 Storage Lens configuration. This property is read-only.',
    ),
  ),
  HomeRegion: type(S3AWSRegionSchema).and(
    type('unknown').describe(
      'A container for the S3 Storage Lens home Region. Your metrics data is stored and retained in your designated S3 Storage Lens home Region.',
    ),
  ),
  'IsEnabled?': type(IsEnabledSchema).and(
    type('unknown').describe(
      'A container for whether the S3 Storage Lens configuration is enabled. This property is required.',
    ),
  ),
}).describe(
  'Part of <code>ListStorageLensConfigurationResult</code>. Each entry includes the description of the S3 Storage Lens configuration, its home Region, whether it is enabled, its Amazon Resource Name (ARN), and config ID.',
)

export type ListStorageLensConfigurationEntry = typeof ListStorageLensConfigurationEntrySchema.infer

export const StorageLensConfigurationListSchema = type(
  type(ListStorageLensConfigurationEntrySchema).and('unknown'),
).array()

export type StorageLensConfigurationList = typeof StorageLensConfigurationListSchema.infer

export const ListStorageLensConfigurationsResultSchema = type({
  'NextToken?': type(ContinuationTokenSchema).and(
    type('unknown').describe(
      'If the request produced more than the maximum number of S3 Storage Lens configuration results, you can pass this value into a subsequent request to retrieve the next page of results.',
    ),
  ),
  'StorageLensConfigurationList?': type(StorageLensConfigurationListSchema).and(
    type('unknown').describe('A list of S3 Storage Lens configurations.'),
  ),
})

export type ListStorageLensConfigurationsResult =
  typeof ListStorageLensConfigurationsResultSchema.infer

export const MFADeleteSchema = type("'Enabled' | 'Disabled'")

export type MFADelete = typeof MFADeleteSchema.infer

export const PutJobTaggingResultSchema = type({})

export type PutJobTaggingResult = typeof PutJobTaggingResultSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const PutMultiRegionAccessPointPolicyResultSchema = type({
  'RequestTokenARN?': type(AsyncRequestTokenARNSchema).and(
    type('unknown').describe(
      'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
    ),
  ),
})

export type PutMultiRegionAccessPointPolicyResult =
  typeof PutMultiRegionAccessPointPolicyResultSchema.infer

export const PutStorageLensConfigurationTaggingResultSchema = type({})

export type PutStorageLensConfigurationTaggingResult =
  typeof PutStorageLensConfigurationTaggingResultSchema.infer

export const SubmitMultiRegionAccessPointRoutesResultSchema = type({})

export type SubmitMultiRegionAccessPointRoutesResult =
  typeof SubmitMultiRegionAccessPointRoutesResultSchema.infer

export const UpdateJobPriorityResultSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The ID for the job whose priority Amazon S3 updated.'),
  ),
  Priority: type(JobPrioritySchema).and(
    type('unknown').describe('The new priority assigned to the specified job.'),
  ),
})

export type UpdateJobPriorityResult = typeof UpdateJobPriorityResultSchema.infer

export const UpdateJobStatusResultSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The ID for the job whose status was updated.'),
  ),
  'Status?': type(JobStatusSchema).and(
    type('unknown').describe('The current status for the specified job.'),
  ),
  'StatusUpdateReason?': type(JobStatusUpdateReasonSchema).and(
    type('unknown').describe("The reason that the specified job's status was updated."),
  ),
})

export type UpdateJobStatusResult = typeof UpdateJobStatusResultSchema.infer

export const JobStatusExceptionSchema = type('unknown')

export type JobStatusException = typeof JobStatusExceptionSchema.infer

export const BucketCannedACLSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'authenticated-read'",
)

export type BucketCannedACL = typeof BucketCannedACLSchema.infer

export const ConfirmRemoveSelfBucketAccessSchema = type('boolean')

export type ConfirmRemoveSelfBucketAccess = typeof ConfirmRemoveSelfBucketAccessSchema.infer

export const CreateAccessPointForObjectLambdaRequestSchema = type({
  Configuration: type(ObjectLambdaConfigurationSchema).and(
    type('unknown').describe('Object Lambda Access Point configuration as a JSON document.'),
  ),
})

export type CreateAccessPointForObjectLambdaRequest =
  typeof CreateAccessPointForObjectLambdaRequestSchema.infer

export const CreateAccessPointRequestSchema = type({
  Bucket: type(BucketNameSchema).and(
    type('unknown').describe(
      '<p>The name of the bucket that you want to associate this access point with.</p> <p>For using this parameter with Amazon S3 on Outposts with the REST API, you must specify the name and the x-amz-outpost-id as well.</p> <p>For using this parameter with S3 on Outposts with the Amazon Web Services SDK and CLI, you must specify the ARN of the bucket accessed in the format <code>arn:aws:s3-outposts:&lt;Region&gt;:&lt;account-id&gt;:outpost/&lt;outpost-id&gt;/bucket/&lt;my-bucket-name&gt;</code>. For example, to access the bucket <code>reports</code> through Outpost <code>my-outpost</code> owned by account <code>123456789012</code> in Region <code>us-west-2</code>, use the URL encoding of <code>arn:aws:s3-outposts:us-west-2:123456789012:outpost/my-outpost/bucket/reports</code>. The value must be URL encoded. </p>',
    ),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe(
      '<p>If you include this field, Amazon S3 restricts access to this access point to requests from the specified virtual private cloud (VPC).</p> <note> <p>This is required for creating an access point for Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
  'PublicAccessBlockConfiguration?': type(PublicAccessBlockConfigurationSchema).and(
    type('unknown').describe(
      ' The <code>PublicAccessBlock</code> configuration that you want to apply to the access point. ',
    ),
  ),
  'BucketAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
    ),
  ),
})

export type CreateAccessPointRequest = typeof CreateAccessPointRequestSchema.infer

export const CreateBucketConfigurationSchema = type({
  'LocationConstraint?': type(BucketLocationConstraintSchema).and(
    type('unknown').describe(
      '<p>Specifies the Region where the bucket will be created. If you are creating a bucket on the US East (N. Virginia) Region (us-east-1), you do not need to specify the location. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
}).describe(
  '<p>The container for the bucket configuration.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
)

export type CreateBucketConfiguration = typeof CreateBucketConfigurationSchema.infer

export const GrantFullControlSchema = type('string')

export type GrantFullControl = typeof GrantFullControlSchema.infer

export const GrantReadSchema = type('string')

export type GrantRead = typeof GrantReadSchema.infer

export const GrantReadACPSchema = type('string')

export type GrantReadACP = typeof GrantReadACPSchema.infer

export const GrantWriteSchema = type('string')

export type GrantWrite = typeof GrantWriteSchema.infer

export const GrantWriteACPSchema = type('string')

export type GrantWriteACP = typeof GrantWriteACPSchema.infer

export const ObjectLockEnabledForBucketSchema = type('boolean')

export type ObjectLockEnabledForBucket = typeof ObjectLockEnabledForBucketSchema.infer

export const CreateBucketRequestSchema = type({
  'CreateBucketConfiguration?': type(CreateBucketConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration information for the bucket.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
    ),
  ),
})

export type CreateBucketRequest = typeof CreateBucketRequestSchema.infer

export const LocationSchema = type('string')

export type Location = typeof LocationSchema.infer

export const CreateJobRequestSchema = type({
  'ConfirmationRequired?': type(ConfirmationRequiredSchema).and(
    type('unknown').describe(
      'Indicates whether confirmation is required before Amazon S3 runs the job. Confirmation is only required for jobs created through the Amazon S3 console.',
    ),
  ),
  Operation: type(JobOperationSchema).and(
    type('unknown').describe(
      'The action that you want this job to perform on every object listed in the manifest. For more information about the available actions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-actions.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
  Report: type(JobReportSchema).and(
    type('unknown').describe('Configuration parameters for the optional job-completion report.'),
  ),
  ClientRequestToken: type(NonEmptyMaxLength64StringSchema).and(
    type('unknown').describe(
      "An idempotency token to ensure that you don't accidentally submit the same request twice. You can use any string up to the maximum length.",
    ),
  ),
  'Manifest?': type(JobManifestSchema).and(
    type('unknown').describe('Configuration parameters for the manifest.'),
  ),
  'Description?': type(NonEmptyMaxLength256StringSchema).and(
    type('unknown').describe(
      "A description for this job. You can use any string within the permitted length. Descriptions don't need to be unique and can be used for multiple jobs.",
    ),
  ),
  Priority: type(JobPrioritySchema).and(
    type('unknown').describe(
      'The numerical priority for this job. Higher numbers indicate higher priority.',
    ),
  ),
  RoleArn: type(IAMRoleArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) for the Identity and Access Management (IAM) role that Batch Operations will use to run this job's action on every object in the manifest.",
    ),
  ),
  'Tags?': type(S3TagSetSchema).and(
    type('unknown').describe(
      'A set of tags to associate with the S3 Batch Operations job. This is an optional parameter. ',
    ),
  ),
  'ManifestGenerator?': type(JobManifestGeneratorSchema).and(
    type('unknown').describe(
      'The attribute container for the ManifestGenerator details. Jobs must be created with either a manifest file or a ManifestGenerator, but not both.',
    ),
  ),
})

export type CreateJobRequest = typeof CreateJobRequestSchema.infer

export const MultiRegionAccessPointClientTokenSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type MultiRegionAccessPointClientToken = typeof MultiRegionAccessPointClientTokenSchema.infer

export const CreateMultiRegionAccessPointRequestSchema = type({
  ClientToken: type(MultiRegionAccessPointClientTokenSchema).and(
    type('unknown').describe(
      'An idempotency token used to identify the request and guarantee that requests are unique.',
    ),
  ),
  Details: type(CreateMultiRegionAccessPointInputSchema).and(
    type('unknown').describe(
      'A container element containing details about the Multi-Region Access Point.',
    ),
  ),
})

export type CreateMultiRegionAccessPointRequest =
  typeof CreateMultiRegionAccessPointRequestSchema.infer

export const DeleteAccessPointForObjectLambdaRequestSchema = type({})

export type DeleteAccessPointForObjectLambdaRequest =
  typeof DeleteAccessPointForObjectLambdaRequestSchema.infer

export const DeleteAccessPointPolicyForObjectLambdaRequestSchema = type({})

export type DeleteAccessPointPolicyForObjectLambdaRequest =
  typeof DeleteAccessPointPolicyForObjectLambdaRequestSchema.infer

export const DeleteAccessPointPolicyRequestSchema = type({})

export type DeleteAccessPointPolicyRequest = typeof DeleteAccessPointPolicyRequestSchema.infer

export const DeleteAccessPointRequestSchema = type({})

export type DeleteAccessPointRequest = typeof DeleteAccessPointRequestSchema.infer

export const DeleteBucketLifecycleConfigurationRequestSchema = type({})

export type DeleteBucketLifecycleConfigurationRequest =
  typeof DeleteBucketLifecycleConfigurationRequestSchema.infer

export const DeleteBucketPolicyRequestSchema = type({})

export type DeleteBucketPolicyRequest = typeof DeleteBucketPolicyRequestSchema.infer

export const DeleteBucketReplicationRequestSchema = type({})

export type DeleteBucketReplicationRequest = typeof DeleteBucketReplicationRequestSchema.infer

export const DeleteBucketRequestSchema = type({})

export type DeleteBucketRequest = typeof DeleteBucketRequestSchema.infer

export const DeleteBucketTaggingRequestSchema = type({})

export type DeleteBucketTaggingRequest = typeof DeleteBucketTaggingRequestSchema.infer

export const DeleteJobTaggingRequestSchema = type({})

export type DeleteJobTaggingRequest = typeof DeleteJobTaggingRequestSchema.infer

export const DeleteMultiRegionAccessPointRequestSchema = type({
  ClientToken: type(MultiRegionAccessPointClientTokenSchema).and(
    type('unknown').describe(
      'An idempotency token used to identify the request and guarantee that requests are unique.',
    ),
  ),
  Details: type(DeleteMultiRegionAccessPointInputSchema).and(
    type('unknown').describe(
      'A container element containing details about the Multi-Region Access Point.',
    ),
  ),
})

export type DeleteMultiRegionAccessPointRequest =
  typeof DeleteMultiRegionAccessPointRequestSchema.infer

export const DeletePublicAccessBlockRequestSchema = type({})

export type DeletePublicAccessBlockRequest = typeof DeletePublicAccessBlockRequestSchema.infer

export const DeleteStorageLensConfigurationRequestSchema = type({})

export type DeleteStorageLensConfigurationRequest =
  typeof DeleteStorageLensConfigurationRequestSchema.infer

export const DeleteStorageLensConfigurationTaggingRequestSchema = type({})

export type DeleteStorageLensConfigurationTaggingRequest =
  typeof DeleteStorageLensConfigurationTaggingRequestSchema.infer

export const DescribeJobRequestSchema = type({})

export type DescribeJobRequest = typeof DescribeJobRequestSchema.infer

export const DescribeMultiRegionAccessPointOperationRequestSchema = type({})

export type DescribeMultiRegionAccessPointOperationRequest =
  typeof DescribeMultiRegionAccessPointOperationRequestSchema.infer

export const GetAccessPointConfigurationForObjectLambdaRequestSchema = type({})

export type GetAccessPointConfigurationForObjectLambdaRequest =
  typeof GetAccessPointConfigurationForObjectLambdaRequestSchema.infer

export const GetAccessPointForObjectLambdaRequestSchema = type({})

export type GetAccessPointForObjectLambdaRequest =
  typeof GetAccessPointForObjectLambdaRequestSchema.infer

export const GetAccessPointPolicyForObjectLambdaRequestSchema = type({})

export type GetAccessPointPolicyForObjectLambdaRequest =
  typeof GetAccessPointPolicyForObjectLambdaRequestSchema.infer

export const GetAccessPointPolicyRequestSchema = type({})

export type GetAccessPointPolicyRequest = typeof GetAccessPointPolicyRequestSchema.infer

export const GetAccessPointPolicyStatusForObjectLambdaRequestSchema = type({})

export type GetAccessPointPolicyStatusForObjectLambdaRequest =
  typeof GetAccessPointPolicyStatusForObjectLambdaRequestSchema.infer

export const GetAccessPointPolicyStatusRequestSchema = type({})

export type GetAccessPointPolicyStatusRequest = typeof GetAccessPointPolicyStatusRequestSchema.infer

export const GetAccessPointRequestSchema = type({})

export type GetAccessPointRequest = typeof GetAccessPointRequestSchema.infer

export const GetBucketLifecycleConfigurationRequestSchema = type({})

export type GetBucketLifecycleConfigurationRequest =
  typeof GetBucketLifecycleConfigurationRequestSchema.infer

export const GetBucketPolicyRequestSchema = type({})

export type GetBucketPolicyRequest = typeof GetBucketPolicyRequestSchema.infer

export const GetBucketReplicationRequestSchema = type({})

export type GetBucketReplicationRequest = typeof GetBucketReplicationRequestSchema.infer

export const GetBucketRequestSchema = type({})

export type GetBucketRequest = typeof GetBucketRequestSchema.infer

export const GetBucketTaggingRequestSchema = type({})

export type GetBucketTaggingRequest = typeof GetBucketTaggingRequestSchema.infer

export const GetBucketVersioningRequestSchema = type({})

export type GetBucketVersioningRequest = typeof GetBucketVersioningRequestSchema.infer

export const GetJobTaggingRequestSchema = type({})

export type GetJobTaggingRequest = typeof GetJobTaggingRequestSchema.infer

export const GetMultiRegionAccessPointPolicyRequestSchema = type({})

export type GetMultiRegionAccessPointPolicyRequest =
  typeof GetMultiRegionAccessPointPolicyRequestSchema.infer

export const GetMultiRegionAccessPointPolicyStatusRequestSchema = type({})

export type GetMultiRegionAccessPointPolicyStatusRequest =
  typeof GetMultiRegionAccessPointPolicyStatusRequestSchema.infer

export const GetMultiRegionAccessPointRequestSchema = type({})

export type GetMultiRegionAccessPointRequest = typeof GetMultiRegionAccessPointRequestSchema.infer

export const GetMultiRegionAccessPointRoutesRequestSchema = type({})

export type GetMultiRegionAccessPointRoutesRequest =
  typeof GetMultiRegionAccessPointRoutesRequestSchema.infer

export const GetPublicAccessBlockRequestSchema = type({})

export type GetPublicAccessBlockRequest = typeof GetPublicAccessBlockRequestSchema.infer

export const GetStorageLensConfigurationRequestSchema = type({})

export type GetStorageLensConfigurationRequest =
  typeof GetStorageLensConfigurationRequestSchema.infer

export const GetStorageLensConfigurationTaggingRequestSchema = type({})

export type GetStorageLensConfigurationTaggingRequest =
  typeof GetStorageLensConfigurationTaggingRequestSchema.infer

export const JobStatusListSchema = type(JobStatusSchema).array()

export type JobStatusList = typeof JobStatusListSchema.infer

export const LifecycleConfigurationSchema = type({
  'Rules?': type(LifecycleRulesSchema).and(
    type('unknown').describe('A lifecycle rule for individual objects in an Outposts bucket. '),
  ),
}).describe('The container for the Outposts bucket lifecycle configuration.')

export type LifecycleConfiguration = typeof LifecycleConfigurationSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAccessPointsForObjectLambdaRequestSchema = type({})

export type ListAccessPointsForObjectLambdaRequest =
  typeof ListAccessPointsForObjectLambdaRequestSchema.infer

export const ListAccessPointsRequestSchema = type({})

export type ListAccessPointsRequest = typeof ListAccessPointsRequestSchema.infer

export const ListJobsRequestSchema = type({})

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const ListMultiRegionAccessPointsRequestSchema = type({})

export type ListMultiRegionAccessPointsRequest =
  typeof ListMultiRegionAccessPointsRequestSchema.infer

export const ListRegionalBucketsRequestSchema = type({})

export type ListRegionalBucketsRequest = typeof ListRegionalBucketsRequestSchema.infer

export const ListStorageLensConfigurationsRequestSchema = type({})

export type ListStorageLensConfigurationsRequest =
  typeof ListStorageLensConfigurationsRequestSchema.infer

export const MFASchema = type('string')

export type MFA = typeof MFASchema.infer

export const PutAccessPointConfigurationForObjectLambdaRequestSchema = type({
  Configuration: type(ObjectLambdaConfigurationSchema).and(
    type('unknown').describe('Object Lambda Access Point configuration document.'),
  ),
})

export type PutAccessPointConfigurationForObjectLambdaRequest =
  typeof PutAccessPointConfigurationForObjectLambdaRequestSchema.infer

export const PutAccessPointPolicyForObjectLambdaRequestSchema = type({
  Policy: type(ObjectLambdaPolicySchema).and(
    type('unknown').describe('Object Lambda Access Point resource policy document.'),
  ),
})

export type PutAccessPointPolicyForObjectLambdaRequest =
  typeof PutAccessPointPolicyForObjectLambdaRequestSchema.infer

export const PutAccessPointPolicyRequestSchema = type({
  Policy: type(PolicySchema).and(
    type('unknown').describe(
      'The policy that you want to apply to the specified access point. For more information about access point policies, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html">Managing data access with Amazon S3 access points</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})

export type PutAccessPointPolicyRequest = typeof PutAccessPointPolicyRequestSchema.infer

export const PutBucketLifecycleConfigurationRequestSchema = type({
  'LifecycleConfiguration?': type(LifecycleConfigurationSchema).and(
    type('unknown').describe('Container for lifecycle rules. You can add as many as 1,000 rules.'),
  ),
})

export type PutBucketLifecycleConfigurationRequest =
  typeof PutBucketLifecycleConfigurationRequestSchema.infer

export const PutBucketPolicyRequestSchema = type({
  Policy: type(PolicySchema).and(type('unknown').describe('The bucket policy as a JSON document.')),
})

export type PutBucketPolicyRequest = typeof PutBucketPolicyRequestSchema.infer

export const PutBucketReplicationRequestSchema = type({
  ReplicationConfiguration: type(ReplicationConfigurationSchema).and(
    type('unknown').describe('<p/>'),
  ),
})

export type PutBucketReplicationRequest = typeof PutBucketReplicationRequestSchema.infer

export const TaggingSchema = type({
  TagSet: type(S3TagSetSchema).and(type('unknown').describe('A collection for a set of tags.')),
}).describe('<p/>')

export type Tagging = typeof TaggingSchema.infer

export const PutBucketTaggingRequestSchema = type({
  Tagging: type(TaggingSchema).and(type('unknown').describe('<p/>')),
})

export type PutBucketTaggingRequest = typeof PutBucketTaggingRequestSchema.infer

export const VersioningConfigurationSchema = type({
  'MFADelete?': type(MFADeleteSchema).and(
    type('unknown').describe(
      'Specifies whether MFA delete is enabled or disabled in the bucket versioning configuration for the S3 on Outposts bucket.',
    ),
  ),
  'Status?': type(BucketVersioningStatusSchema).and(
    type('unknown').describe('Sets the versioning state of the S3 on Outposts bucket.'),
  ),
}).describe(
  'Describes the versioning state of an Amazon S3 on Outposts bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutBucketVersioning.html">PutBucketVersioning</a>.',
)

export type VersioningConfiguration = typeof VersioningConfigurationSchema.infer

export const PutBucketVersioningRequestSchema = type({
  VersioningConfiguration: type(VersioningConfigurationSchema).and(
    type('unknown').describe(
      'The root-level tag for the <code>VersioningConfiguration</code> parameters.',
    ),
  ),
})

export type PutBucketVersioningRequest = typeof PutBucketVersioningRequestSchema.infer

export const PutJobTaggingRequestSchema = type({
  Tags: type(S3TagSetSchema).and(
    type('unknown').describe('The set of tags to associate with the S3 Batch Operations job.'),
  ),
})

export type PutJobTaggingRequest = typeof PutJobTaggingRequestSchema.infer

export const PutMultiRegionAccessPointPolicyRequestSchema = type({
  ClientToken: type(MultiRegionAccessPointClientTokenSchema).and(
    type('unknown').describe(
      'An idempotency token used to identify the request and guarantee that requests are unique.',
    ),
  ),
  Details: type(PutMultiRegionAccessPointPolicyInputSchema).and(
    type('unknown').describe(
      'A container element containing the details of the policy for the Multi-Region Access Point.',
    ),
  ),
})

export type PutMultiRegionAccessPointPolicyRequest =
  typeof PutMultiRegionAccessPointPolicyRequestSchema.infer

export const PutPublicAccessBlockRequestSchema = type({
  PublicAccessBlockConfiguration: type(PublicAccessBlockConfigurationSchema).and(
    type('unknown').describe(
      'The <code>PublicAccessBlock</code> configuration that you want to apply to the specified Amazon Web Services account.',
    ),
  ),
})

export type PutPublicAccessBlockRequest = typeof PutPublicAccessBlockRequestSchema.infer

export const PutStorageLensConfigurationRequestSchema = type({
  StorageLensConfiguration: type(StorageLensConfigurationSchema).and(
    type('unknown').describe('The S3 Storage Lens configuration.'),
  ),
  'Tags?': type(StorageLensTagsSchema).and(
    type('unknown').describe(
      '<p>The tag set of the S3 Storage Lens configuration.</p> <note> <p>You can set up to a maximum of 50 tags.</p> </note>',
    ),
  ),
})

export type PutStorageLensConfigurationRequest =
  typeof PutStorageLensConfigurationRequestSchema.infer

export const PutStorageLensConfigurationTaggingRequestSchema = type({
  Tags: type(StorageLensTagsSchema).and(
    type('unknown').describe(
      '<p>The tag set of the S3 Storage Lens configuration.</p> <note> <p>You can set up to a maximum of 50 tags.</p> </note>',
    ),
  ),
})

export type PutStorageLensConfigurationTaggingRequest =
  typeof PutStorageLensConfigurationTaggingRequestSchema.infer

export const RequestedJobStatusSchema = type("'Cancelled' | 'Ready'")

export type RequestedJobStatus = typeof RequestedJobStatusSchema.infer

export const SubmitMultiRegionAccessPointRoutesRequestSchema = type({
  RouteUpdates: type(RouteListSchema).and(
    type('unknown').describe(
      'The different routes that make up the new route configuration. Active routes return a value of <code>100</code>, and passive routes return a value of <code>0</code>.',
    ),
  ),
})

export type SubmitMultiRegionAccessPointRoutesRequest =
  typeof SubmitMultiRegionAccessPointRoutesRequestSchema.infer

export const UpdateJobPriorityRequestSchema = type({})

export type UpdateJobPriorityRequest = typeof UpdateJobPriorityRequestSchema.infer

export const UpdateJobStatusRequestSchema = type({})

export type UpdateJobStatusRequest = typeof UpdateJobStatusRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820AccesspointNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820BucketNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-acl?': "'private' | 'public-read' | 'public-read-write' | 'authenticated-read'",
      'x-amz-grant-full-control?': 'string',
      'x-amz-grant-read?': 'string',
      'x-amz-grant-read-acp?': 'string',
      'x-amz-grant-write?': 'string',
      'x-amz-grant-write-acp?': 'string',
      'x-amz-bucket-object-lock-enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'x-amz-outpost-id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820JobsXAmzAccountIdHandler = defineHandler({
  query: {
    '~standard': type({
      'jobStatuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(JobStatusSchema).array(),
      ),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const postV20180820JobsXAmzAccountIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const postV20180820AsyncRequestsMrapCreateXAmzAccountIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820AccesspointNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        name: type('string')
          .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-account-id': type('string')
          .and(/^\d{12}$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
  })

export const getV20180820BucketNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820BucketNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'x-amz-confirm-remove-self-bucket-access?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const deleteV20180820BucketNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820BucketNameReplicationXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820BucketNameTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[a-zA-Z0-9\-\_]+/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[a-zA-Z0-9\-\_]+/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820JobsIdTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[a-zA-Z0-9\-\_]+/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const postV20180820AsyncRequestsMrapDeleteXAmzAccountIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      storagelensid: type('string')
        .and(/[a-zA-Z0-9\-\_\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      storagelensid: type('string')
        .and(/[a-zA-Z0-9\-\_\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820StoragelensStoragelensidXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      storagelensid: type('string')
        .and(/[a-zA-Z0-9\-\_\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      storagelensid: type('string')
        .and(/[a-zA-Z0-9\-\_\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      storagelensid: type('string')
        .and(/[a-zA-Z0-9\-\_\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const deleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      storagelensid: type('string')
        .and(/[a-zA-Z0-9\-\_\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820JobsIdXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[a-zA-Z0-9\-\_]+/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820AsyncRequestsMrapRequestTokenXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      request_token: type('string')
        .and(/arn:.+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        name: type('string')
          .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-account-id': type('string')
          .and(/^\d{12}$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
  })

export const putV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        name: type('string')
          .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-account-id': type('string')
          .and(/^\d{12}$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
  })

export const getV20180820AccesspointNamePolicyStatusXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        name: type('string')
          .and(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-account-id': type('string')
          .and(/^\d{12}$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      })['~standard'],
    },
  })

export const getV20180820BucketNameVersioningXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const putV20180820BucketNameVersioningXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'x-amz-mfa?': 'string',
    })['~standard'],
  },
})

export const getV20180820MrapInstancesNameXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820MrapInstancesNamePolicyXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820MrapInstancesNamePolicystatusXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      mrap: type('string')
        .and(/^[a-zA-Z0-9\:.-]{3,200}$/)
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const patchV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      mrap: type('string')
        .and(/^[a-zA-Z0-9\:.-]{3,200}$/)
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820AccesspointXAmzAccountIdHandler = defineHandler({
  query: {
    '~standard': type({
      'bucket?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820AccesspointforobjectlambdaXAmzAccountIdHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820MrapInstancesXAmzAccountIdHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820BucketXAmzAccountIdHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'x-amz-outpost-id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const getV20180820StoragelensXAmzAccountIdHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const postV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const postV20180820JobsIdPriorityXAmzAccountIdPriorityHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[a-zA-Z0-9\-\_]+/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      priority: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})

export const postV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[a-zA-Z0-9\-\_]+/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      requestedJobStatus: "'Cancelled' | 'Ready'",
      'statusUpdateReason?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-account-id': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
})
