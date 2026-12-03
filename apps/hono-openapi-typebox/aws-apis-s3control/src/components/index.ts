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

export const S3AccessPointArnSchema = Type.String({
  ref: 'S3AccessPointArn',
  minLength: 4,
  maxLength: 128,
})

export type S3AccessPointArn = Static<typeof S3AccessPointArnSchema>

export const AliasSchema = Type.String({
  ref: 'Alias',
  pattern: '^[0-9a-z\\\\-]{63}',
  maxLength: 63,
})

export type Alias = Static<typeof AliasSchema>

export const CreateAccessPointResultSchema = Type.Object(
  {
    AccessPointArn: Type.Optional(
      Type.Intersect([
        S3AccessPointArnSchema,
        Type.Any({
          description:
            '<p>The ARN of the access point.</p> <note> <p>This is only supported by Amazon S3 on Outposts.</p> </note>',
        }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        AliasSchema,
        Type.Any({ description: 'The name or alias of the access point.' }),
      ]),
    ),
  },
  { ref: 'CreateAccessPointResult' },
)

export type CreateAccessPointResult = Static<typeof CreateAccessPointResultSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId', minLength: 1, maxLength: 1024 })

export type VpcId = Static<typeof VpcIdSchema>

export const SettingSchema = Type.Boolean({ ref: 'Setting' })

export type Setting = Static<typeof SettingSchema>

export const ObjectLambdaAccessPointArnSchema = Type.String({
  ref: 'ObjectLambdaAccessPointArn',
  pattern: 'arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint/.*',
  minLength: 1,
  maxLength: 2048,
})

export type ObjectLambdaAccessPointArn = Static<typeof ObjectLambdaAccessPointArnSchema>

export const ObjectLambdaAccessPointAliasValueSchema = Type.String({
  ref: 'ObjectLambdaAccessPointAliasValue',
  pattern: '^[0-9a-z\\\\-]{3,63}',
  minLength: 3,
  maxLength: 63,
})

export type ObjectLambdaAccessPointAliasValue = Static<
  typeof ObjectLambdaAccessPointAliasValueSchema
>

export const ObjectLambdaAccessPointAliasStatusSchema = Type.Union(
  [Type.Literal('PROVISIONING'), Type.Literal('READY')],
  { ref: 'ObjectLambdaAccessPointAliasStatus' },
)

export type ObjectLambdaAccessPointAliasStatus = Static<
  typeof ObjectLambdaAccessPointAliasStatusSchema
>

export const ObjectLambdaAccessPointAliasSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointAliasValueSchema,
        Type.Any({ description: 'The alias value of the Object Lambda Access Point.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointAliasStatusSchema,
        Type.Any({
          description:
            'The status of the Object Lambda Access Point alias. If the status is <code>PROVISIONING</code>, the Object Lambda Access Point is provisioning the alias and the alias is not ready for use yet. If the status is <code>READY</code>, the Object Lambda Access Point alias is successfully provisioned and ready for use.',
        }),
      ]),
    ),
  },
  {
    ref: 'ObjectLambdaAccessPointAlias',
    description:
      'The alias of an Object Lambda Access Point. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/olap-use.html#ol-access-points-alias">How to use a bucket-style alias for your S3 bucket Object Lambda Access Point</a>.',
  },
)

export type ObjectLambdaAccessPointAlias = Static<typeof ObjectLambdaAccessPointAliasSchema>

export const CreateAccessPointForObjectLambdaResultSchema = Type.Object(
  {
    ObjectLambdaAccessPointArn: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointArnSchema,
        Type.Any({ description: 'Specifies the ARN for the Object Lambda Access Point.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointAliasSchema,
        Type.Any({ description: 'The alias of the Object Lambda Access Point.' }),
      ]),
    ),
  },
  { ref: 'CreateAccessPointForObjectLambdaResult' },
)

export type CreateAccessPointForObjectLambdaResult = Static<
  typeof CreateAccessPointForObjectLambdaResultSchema
>

export const ObjectLambdaSupportingAccessPointArnSchema = Type.String({
  ref: 'ObjectLambdaSupportingAccessPointArn',
  pattern: 'arn:[^:]+:s3:[^:]*:\\d{12}:accesspoint/.*',
  minLength: 1,
  maxLength: 2048,
})

export type ObjectLambdaSupportingAccessPointArn = Static<
  typeof ObjectLambdaSupportingAccessPointArnSchema
>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ObjectLambdaAllowedFeatureSchema = Type.Union(
  [
    Type.Literal('GetObject-Range'),
    Type.Literal('GetObject-PartNumber'),
    Type.Literal('HeadObject-Range'),
    Type.Literal('HeadObject-PartNumber'),
  ],
  { ref: 'ObjectLambdaAllowedFeature' },
)

export type ObjectLambdaAllowedFeature = Static<typeof ObjectLambdaAllowedFeatureSchema>

export const ObjectLambdaAllowedFeaturesListSchema = Type.Array(
  Type.Intersect([ObjectLambdaAllowedFeatureSchema, Type.Any()]),
  { ref: 'ObjectLambdaAllowedFeaturesList' },
)

export type ObjectLambdaAllowedFeaturesList = Static<typeof ObjectLambdaAllowedFeaturesListSchema>

export const ObjectLambdaTransformationConfigurationActionSchema = Type.Union(
  [
    Type.Literal('GetObject'),
    Type.Literal('HeadObject'),
    Type.Literal('ListObjects'),
    Type.Literal('ListObjectsV2'),
  ],
  { ref: 'ObjectLambdaTransformationConfigurationAction' },
)

export type ObjectLambdaTransformationConfigurationAction = Static<
  typeof ObjectLambdaTransformationConfigurationActionSchema
>

export const ObjectLambdaTransformationConfigurationActionsListSchema = Type.Array(
  Type.Intersect([ObjectLambdaTransformationConfigurationActionSchema, Type.Any()]),
  { ref: 'ObjectLambdaTransformationConfigurationActionsList' },
)

export type ObjectLambdaTransformationConfigurationActionsList = Static<
  typeof ObjectLambdaTransformationConfigurationActionsListSchema
>

export const FunctionArnStringSchema = Type.String({
  ref: 'FunctionArnString',
  pattern:
    '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  minLength: 1,
  maxLength: 1024,
})

export type FunctionArnString = Static<typeof FunctionArnStringSchema>

export const AwsLambdaTransformationPayloadSchema = Type.String({
  ref: 'AwsLambdaTransformationPayload',
})

export type AwsLambdaTransformationPayload = Static<typeof AwsLambdaTransformationPayloadSchema>

export const AwsLambdaTransformationSchema = Type.Object(
  {
    FunctionArn: Type.Intersect([
      FunctionArnStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Lambda function.' }),
    ]),
    FunctionPayload: Type.Optional(
      Type.Intersect([
        AwsLambdaTransformationPayloadSchema,
        Type.Any({
          description:
            'Additional JSON that provides supplemental data to the Lambda function used to transform objects.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsLambdaTransformation',
    description: 'Lambda function used to transform objects through an Object Lambda Access Point.',
  },
)

export type AwsLambdaTransformation = Static<typeof AwsLambdaTransformationSchema>

export const ObjectLambdaContentTransformationSchema = Type.Object(
  {
    AwsLambda: Type.Optional(
      Type.Intersect([
        AwsLambdaTransformationSchema,
        Type.Any({ description: 'A container for an Lambda function.' }),
      ]),
    ),
  },
  {
    ref: 'ObjectLambdaContentTransformation',
    description: 'A container for AwsLambdaTransformation.',
  },
)

export type ObjectLambdaContentTransformation = Static<
  typeof ObjectLambdaContentTransformationSchema
>

export const ObjectLambdaTransformationConfigurationSchema = Type.Object(
  {
    Actions: Type.Intersect([
      ObjectLambdaTransformationConfigurationActionsListSchema,
      Type.Any({
        description:
          'A container for the action of an Object Lambda Access Point configuration. Valid inputs are <code>GetObject</code>, <code>ListObjects</code>, <code>HeadObject</code>, and <code>ListObjectsV2</code>.',
      }),
    ]),
    ContentTransformation: Type.Intersect([
      ObjectLambdaContentTransformationSchema,
      Type.Any({
        description:
          'A container for the content transformation of an Object Lambda Access Point configuration.',
      }),
    ]),
  },
  {
    ref: 'ObjectLambdaTransformationConfiguration',
    description: 'A configuration used when creating an Object Lambda Access Point transformation.',
  },
)

export type ObjectLambdaTransformationConfiguration = Static<
  typeof ObjectLambdaTransformationConfigurationSchema
>

export const ObjectLambdaTransformationConfigurationsListSchema = Type.Array(
  Type.Intersect([ObjectLambdaTransformationConfigurationSchema, Type.Any()]),
  { ref: 'ObjectLambdaTransformationConfigurationsList' },
)

export type ObjectLambdaTransformationConfigurationsList = Static<
  typeof ObjectLambdaTransformationConfigurationsListSchema
>

export const S3RegionalBucketArnSchema = Type.String({
  ref: 'S3RegionalBucketArn',
  minLength: 4,
  maxLength: 128,
})

export type S3RegionalBucketArn = Static<typeof S3RegionalBucketArnSchema>

export const CreateBucketResultSchema = Type.Object(
  {
    BucketArn: Type.Optional(
      Type.Intersect([
        S3RegionalBucketArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the bucket.</p> <p>For using this parameter with Amazon S3 on Outposts with the REST API, you must specify the name and the x-amz-outpost-id as well.</p> <p>For using this parameter with S3 on Outposts with the Amazon Web Services SDK and CLI, you must specify the ARN of the bucket accessed in the format <code>arn:aws:s3-outposts:&lt;Region&gt;:&lt;account-id&gt;:outpost/&lt;outpost-id&gt;/bucket/&lt;my-bucket-name&gt;</code>. For example, to access the bucket <code>reports</code> through Outpost <code>my-outpost</code> owned by account <code>123456789012</code> in Region <code>us-west-2</code>, use the URL encoding of <code>arn:aws:s3-outposts:us-west-2:123456789012:outpost/my-outpost/bucket/reports</code>. The value must be URL encoded. </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateBucketResult' },
)

export type CreateBucketResult = Static<typeof CreateBucketResultSchema>

export const BucketLocationConstraintSchema = Type.Union(
  [
    Type.Literal('EU'),
    Type.Literal('eu-west-1'),
    Type.Literal('us-west-1'),
    Type.Literal('us-west-2'),
    Type.Literal('ap-south-1'),
    Type.Literal('ap-southeast-1'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('sa-east-1'),
    Type.Literal('cn-north-1'),
    Type.Literal('eu-central-1'),
  ],
  { ref: 'BucketLocationConstraint' },
)

export type BucketLocationConstraint = Static<typeof BucketLocationConstraintSchema>

export const BucketAlreadyExistsSchema = Type.Any({ ref: 'BucketAlreadyExists' })

export type BucketAlreadyExists = Static<typeof BucketAlreadyExistsSchema>

export const BucketAlreadyOwnedByYouSchema = Type.Any({ ref: 'BucketAlreadyOwnedByYou' })

export type BucketAlreadyOwnedByYou = Static<typeof BucketAlreadyOwnedByYouSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '[a-zA-Z0-9\\-\\_]+',
  minLength: 5,
  maxLength: 36,
})

export type JobId = Static<typeof JobIdSchema>

export const CreateJobResultSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The ID for this job. Amazon S3 generates this ID automatically and returns it after a successful <code>Create Job</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobResult' },
)

export type CreateJobResult = Static<typeof CreateJobResultSchema>

export const LambdaInvokeOperationSchema = Type.Object(
  {
    FunctionArn: Type.Optional(
      Type.Intersect([
        FunctionArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the Lambda function that the specified job will invoke on every object in the manifest.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaInvokeOperation',
    description:
      'Contains the configuration parameters for a <code>Lambda Invoke</code> operation.',
  },
)

export type LambdaInvokeOperation = Static<typeof LambdaInvokeOperationSchema>

export const S3BucketArnStringSchema = Type.String({
  ref: 'S3BucketArnString',
  pattern: 'arn:[^:]+:s3:.*',
  minLength: 1,
  maxLength: 128,
})

export type S3BucketArnString = Static<typeof S3BucketArnStringSchema>

export const S3CannedAccessControlListSchema = Type.Union(
  [
    Type.Literal('private'),
    Type.Literal('public-read'),
    Type.Literal('public-read-write'),
    Type.Literal('aws-exec-read'),
    Type.Literal('authenticated-read'),
    Type.Literal('bucket-owner-read'),
    Type.Literal('bucket-owner-full-control'),
  ],
  { ref: 'S3CannedAccessControlList' },
)

export type S3CannedAccessControlList = Static<typeof S3CannedAccessControlListSchema>

export const S3GranteeTypeIdentifierSchema = Type.Union(
  [Type.Literal('id'), Type.Literal('emailAddress'), Type.Literal('uri')],
  { ref: 'S3GranteeTypeIdentifier' },
)

export type S3GranteeTypeIdentifier = Static<typeof S3GranteeTypeIdentifierSchema>

export const NonEmptyMaxLength1024StringSchema = Type.String({
  ref: 'NonEmptyMaxLength1024String',
  minLength: 1,
  maxLength: 1024,
})

export type NonEmptyMaxLength1024String = Static<typeof NonEmptyMaxLength1024StringSchema>

export const S3GranteeSchema = Type.Object(
  {
    TypeIdentifier: Type.Optional(
      Type.Intersect([S3GranteeTypeIdentifierSchema, Type.Any({ description: '<p/>' })]),
    ),
    Identifier: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'S3Grantee', description: '<p/>' },
)

export type S3Grantee = Static<typeof S3GranteeSchema>

export const S3PermissionSchema = Type.Union(
  [
    Type.Literal('FULL_CONTROL'),
    Type.Literal('READ'),
    Type.Literal('WRITE'),
    Type.Literal('READ_ACP'),
    Type.Literal('WRITE_ACP'),
  ],
  { ref: 'S3Permission' },
)

export type S3Permission = Static<typeof S3PermissionSchema>

export const S3GrantSchema = Type.Object(
  {
    Grantee: Type.Optional(Type.Intersect([S3GranteeSchema, Type.Any({ description: '<p/>' })])),
    Permission: Type.Optional(
      Type.Intersect([S3PermissionSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'S3Grant', description: '<p/>' },
)

export type S3Grant = Static<typeof S3GrantSchema>

export const S3GrantListSchema = Type.Array(S3GrantSchema, { ref: 'S3GrantList' })

export type S3GrantList = Static<typeof S3GrantListSchema>

export const S3MetadataDirectiveSchema = Type.Union(
  [Type.Literal('COPY'), Type.Literal('REPLACE')],
  { ref: 'S3MetadataDirective' },
)

export type S3MetadataDirective = Static<typeof S3MetadataDirectiveSchema>

export const TimeStampSchema = Type.String({ ref: 'TimeStamp', format: 'date-time' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const MaxLength1024StringSchema = Type.String({
  ref: 'MaxLength1024String',
  maxLength: 1024,
})

export type MaxLength1024String = Static<typeof MaxLength1024StringSchema>

export const S3UserMetadataSchema = Type.Record(Type.String(), MaxLength1024StringSchema, {
  ref: 'S3UserMetadata',
  maxProperties: 8192,
})

export type S3UserMetadata = Static<typeof S3UserMetadataSchema>

export const S3ContentLengthSchema = Type.Integer({ ref: 'S3ContentLength', minimum: 0 })

export type S3ContentLength = Static<typeof S3ContentLengthSchema>

export const S3SSEAlgorithmSchema = Type.Union([Type.Literal('AES256'), Type.Literal('KMS')], {
  ref: 'S3SSEAlgorithm',
})

export type S3SSEAlgorithm = Static<typeof S3SSEAlgorithmSchema>

export const S3ObjectMetadataSchema = Type.Object(
  {
    CacheControl: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    ContentDisposition: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    ContentEncoding: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    ContentLanguage: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    UserMetadata: Type.Optional(
      Type.Intersect([S3UserMetadataSchema, Type.Any({ description: '<p/>' })]),
    ),
    ContentLength: Type.Optional(
      Type.Intersect([S3ContentLengthSchema, Type.Any({ description: '<p/>' })]),
    ),
    ContentMD5: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    HttpExpiresDate: Type.Optional(
      Type.Intersect([TimeStampSchema, Type.Any({ description: '<p/>' })]),
    ),
    RequesterCharged: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: '<p/>' })]),
    ),
    SSEAlgorithm: Type.Optional(
      Type.Intersect([S3SSEAlgorithmSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'S3ObjectMetadata', description: '<p/>' },
)

export type S3ObjectMetadata = Static<typeof S3ObjectMetadataSchema>

export const TagKeyStringSchema = Type.String({
  ref: 'TagKeyString',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export type TagKeyString = Static<typeof TagKeyStringSchema>

export const TagValueStringSchema = Type.String({
  ref: 'TagValueString',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 1024,
})

export type TagValueString = Static<typeof TagValueStringSchema>

export const S3TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeyStringSchema, Type.Any({ description: 'Key of the tag' })]),
    Value: Type.Intersect([TagValueStringSchema, Type.Any({ description: 'Value of the tag' })]),
  },
  { ref: 'S3Tag', description: 'A container for a key-value name pair.' },
)

export type S3Tag = Static<typeof S3TagSchema>

export const S3TagSetSchema = Type.Array(S3TagSchema, { ref: 'S3TagSet' })

export type S3TagSet = Static<typeof S3TagSetSchema>

export const NonEmptyMaxLength2048StringSchema = Type.String({
  ref: 'NonEmptyMaxLength2048String',
  minLength: 1,
  maxLength: 2048,
})

export type NonEmptyMaxLength2048String = Static<typeof NonEmptyMaxLength2048StringSchema>

export const S3StorageClassSchema = Type.Union(
  [
    Type.Literal('STANDARD'),
    Type.Literal('STANDARD_IA'),
    Type.Literal('ONEZONE_IA'),
    Type.Literal('GLACIER'),
    Type.Literal('INTELLIGENT_TIERING'),
    Type.Literal('DEEP_ARCHIVE'),
    Type.Literal('GLACIER_IR'),
  ],
  { ref: 'S3StorageClass' },
)

export type S3StorageClass = Static<typeof S3StorageClassSchema>

export const KmsKeyArnStringSchema = Type.String({
  ref: 'KmsKeyArnString',
  minLength: 1,
  maxLength: 2000,
})

export type KmsKeyArnString = Static<typeof KmsKeyArnStringSchema>

export const S3ObjectLockLegalHoldStatusSchema = Type.Union(
  [Type.Literal('OFF'), Type.Literal('ON')],
  { ref: 'S3ObjectLockLegalHoldStatus' },
)

export type S3ObjectLockLegalHoldStatus = Static<typeof S3ObjectLockLegalHoldStatusSchema>

export const S3ObjectLockModeSchema = Type.Union(
  [Type.Literal('COMPLIANCE'), Type.Literal('GOVERNANCE')],
  { ref: 'S3ObjectLockMode' },
)

export type S3ObjectLockMode = Static<typeof S3ObjectLockModeSchema>

export const S3ChecksumAlgorithmSchema = Type.Union(
  [Type.Literal('CRC32'), Type.Literal('CRC32C'), Type.Literal('SHA1'), Type.Literal('SHA256')],
  { ref: 'S3ChecksumAlgorithm' },
)

export type S3ChecksumAlgorithm = Static<typeof S3ChecksumAlgorithmSchema>

export const S3CopyObjectOperationSchema = Type.Object(
  {
    TargetResource: Type.Optional(
      Type.Intersect([
        S3BucketArnStringSchema,
        Type.Any({
          description:
            'Specifies the destination bucket Amazon Resource Name (ARN) for the batch copy operation. For example, to copy objects to a bucket named <code>destinationBucket</code>, set the <code>TargetResource</code> property to <code>arn:aws:s3:::destinationBucket</code>.',
        }),
      ]),
    ),
    CannedAccessControlList: Type.Optional(
      Type.Intersect([S3CannedAccessControlListSchema, Type.Any({ description: '<p/>' })]),
    ),
    AccessControlGrants: Type.Optional(
      Type.Intersect([S3GrantListSchema, Type.Any({ description: '<p/>' })]),
    ),
    MetadataDirective: Type.Optional(
      Type.Intersect([S3MetadataDirectiveSchema, Type.Any({ description: '<p/>' })]),
    ),
    ModifiedSinceConstraint: Type.Optional(
      Type.Intersect([TimeStampSchema, Type.Any({ description: '<p/>' })]),
    ),
    NewObjectMetadata: Type.Optional(
      Type.Intersect([
        S3ObjectMetadataSchema,
        Type.Any({
          description:
            "If you don't provide this parameter, Amazon S3 copies all the metadata from the original objects. If you specify an empty set, the new objects will have no tags. Otherwise, Amazon S3 assigns the supplied tags to the new objects.",
        }),
      ]),
    ),
    NewObjectTagging: Type.Optional(
      Type.Intersect([S3TagSetSchema, Type.Any({ description: '<p/>' })]),
    ),
    RedirectLocation: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength2048StringSchema,
        Type.Any({
          description:
            'Specifies an optional metadata property for website redirects, <code>x-amz-website-redirect-location</code>. Allows webpage redirects if the object is accessed through a website endpoint.',
        }),
      ]),
    ),
    RequesterPays: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: '<p/>' })]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([S3StorageClassSchema, Type.Any({ description: '<p/>' })]),
    ),
    UnModifiedSinceConstraint: Type.Optional(
      Type.Intersect([TimeStampSchema, Type.Any({ description: '<p/>' })]),
    ),
    SSEAwsKmsKeyId: Type.Optional(
      Type.Intersect([KmsKeyArnStringSchema, Type.Any({ description: '<p/>' })]),
    ),
    TargetKeyPrefix: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength1024StringSchema,
        Type.Any({
          description:
            'Specifies the folder prefix that you want the objects to be copied into. For example, to copy objects into a folder named <code>Folder1</code> in the destination bucket, set the <code>TargetKeyPrefix</code> property to <code>Folder1</code>.',
        }),
      ]),
    ),
    ObjectLockLegalHoldStatus: Type.Optional(
      Type.Intersect([
        S3ObjectLockLegalHoldStatusSchema,
        Type.Any({
          description:
            'The legal hold status to be applied to all objects in the Batch Operations job.',
        }),
      ]),
    ),
    ObjectLockMode: Type.Optional(
      Type.Intersect([
        S3ObjectLockModeSchema,
        Type.Any({
          description:
            'The retention mode to be applied to all objects in the Batch Operations job.',
        }),
      ]),
    ),
    ObjectLockRetainUntilDate: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The date when the applied object retention configuration expires on all objects in the Batch Operations job.',
        }),
      ]),
    ),
    BucketKeyEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether Amazon S3 should use an S3 Bucket Key for object encryption with server-side encryption using Amazon Web Services KMS (SSE-KMS). Setting this header to <code>true</code> causes Amazon S3 to use an S3 Bucket Key for object encryption with SSE-KMS.</p> <p>Specifying this header with an <i>object</i> action doesn’t affect <i>bucket-level</i> settings for S3 Bucket Key.</p>',
        }),
      ]),
    ),
    ChecksumAlgorithm: Type.Optional(
      Type.Intersect([
        S3ChecksumAlgorithmSchema,
        Type.Any({
          description:
            'Indicates the algorithm that you want Amazon S3 to use to create the checksum. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/CheckingObjectIntegrity.xml"> Checking object integrity</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3CopyObjectOperation',
    description:
      'Contains the configuration parameters for a PUT Copy object operation. S3 Batch Operations passes every object to the underlying <code>CopyObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectCOPY.html">CopyObject</a>.',
  },
)

export type S3CopyObjectOperation = Static<typeof S3CopyObjectOperationSchema>

export const S3ObjectOwnerSchema = Type.Object(
  {
    ID: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([NonEmptyMaxLength1024StringSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'S3ObjectOwner', description: '<p/>' },
)

export type S3ObjectOwner = Static<typeof S3ObjectOwnerSchema>

export const S3AccessControlListSchema = Type.Object(
  {
    Owner: Type.Intersect([S3ObjectOwnerSchema, Type.Any({ description: '<p/>' })]),
    Grants: Type.Optional(Type.Intersect([S3GrantListSchema, Type.Any({ description: '<p/>' })])),
  },
  { ref: 'S3AccessControlList', description: '<p/>' },
)

export type S3AccessControlList = Static<typeof S3AccessControlListSchema>

export const S3AccessControlPolicySchema = Type.Object(
  {
    AccessControlList: Type.Optional(
      Type.Intersect([S3AccessControlListSchema, Type.Any({ description: '<p/>' })]),
    ),
    CannedAccessControlList: Type.Optional(
      Type.Intersect([S3CannedAccessControlListSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'S3AccessControlPolicy', description: '<p/>' },
)

export type S3AccessControlPolicy = Static<typeof S3AccessControlPolicySchema>

export const S3SetObjectAclOperationSchema = Type.Object(
  {
    AccessControlPolicy: Type.Optional(
      Type.Intersect([S3AccessControlPolicySchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  {
    ref: 'S3SetObjectAclOperation',
    description:
      'Contains the configuration parameters for a PUT Object ACL operation. S3 Batch Operations passes every object to the underlying <code>PutObjectAcl</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTacl.html">PutObjectAcl</a>.',
  },
)

export type S3SetObjectAclOperation = Static<typeof S3SetObjectAclOperationSchema>

export const S3SetObjectTaggingOperationSchema = Type.Object(
  { TagSet: Type.Optional(Type.Intersect([S3TagSetSchema, Type.Any({ description: '<p/>' })])) },
  {
    ref: 'S3SetObjectTaggingOperation',
    description:
      'Contains the configuration parameters for a PUT Object Tagging operation. S3 Batch Operations passes every object to the underlying <code>PutObjectTagging</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTtagging.html">PutObjectTagging</a>.',
  },
)

export type S3SetObjectTaggingOperation = Static<typeof S3SetObjectTaggingOperationSchema>

export const S3DeleteObjectTaggingOperationSchema = Type.Object(
  {},
  {
    ref: 'S3DeleteObjectTaggingOperation',
    description:
      "Contains no configuration parameters because the DELETE Object tagging (<code>DeleteObjectTagging</code>) API operation accepts only the bucket name and key name as parameters, which are defined in the job's manifest.",
  },
)

export type S3DeleteObjectTaggingOperation = Static<typeof S3DeleteObjectTaggingOperationSchema>

export const S3ExpirationInDaysSchema = Type.Integer({ ref: 'S3ExpirationInDays', minimum: 0 })

export type S3ExpirationInDays = Static<typeof S3ExpirationInDaysSchema>

export const S3GlacierJobTierSchema = Type.Union([Type.Literal('BULK'), Type.Literal('STANDARD')], {
  ref: 'S3GlacierJobTier',
})

export type S3GlacierJobTier = Static<typeof S3GlacierJobTierSchema>

export const S3InitiateRestoreObjectOperationSchema = Type.Object(
  {
    ExpirationInDays: Type.Optional(
      Type.Intersect([
        S3ExpirationInDaysSchema,
        Type.Any({
          description:
            '<p>This argument specifies how long the S3 Glacier or S3 Glacier Deep Archive object remains available in Amazon S3. S3 Initiate Restore Object jobs that target S3 Glacier and S3 Glacier Deep Archive objects require <code>ExpirationInDays</code> set to 1 or greater.</p> <p>Conversely, do <i>not</i> set <code>ExpirationInDays</code> when creating S3 Initiate Restore Object jobs that target S3 Intelligent-Tiering Archive Access and Deep Archive Access tier objects. Objects in S3 Intelligent-Tiering archive access tiers are not subject to restore expiry, so specifying <code>ExpirationInDays</code> results in restore request failure.</p> <p>S3 Batch Operations jobs can operate either on S3 Glacier and S3 Glacier Deep Archive storage class objects or on S3 Intelligent-Tiering Archive Access and Deep Archive Access storage tier objects, but not both types in the same job. If you need to restore objects of both types you <i>must</i> create separate Batch Operations jobs. </p>',
        }),
      ]),
    ),
    GlacierJobTier: Type.Optional(
      Type.Intersect([
        S3GlacierJobTierSchema,
        Type.Any({
          description:
            'S3 Batch Operations supports <code>STANDARD</code> and <code>BULK</code> retrieval tiers, but not the <code>EXPEDITED</code> retrieval tier.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3InitiateRestoreObjectOperation',
    description:
      'Contains the configuration parameters for a POST Object restore job. S3 Batch Operations passes every object to the underlying <code>RestoreObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPOSTrestore.html#RESTObjectPOSTrestore-restore-request">RestoreObject</a>.',
  },
)

export type S3InitiateRestoreObjectOperation = Static<typeof S3InitiateRestoreObjectOperationSchema>

export const S3ObjectLockLegalHoldSchema = Type.Object(
  {
    Status: Type.Intersect([
      S3ObjectLockLegalHoldStatusSchema,
      Type.Any({
        description:
          'The Object Lock legal hold status to be applied to all objects in the Batch Operations job.',
      }),
    ]),
  },
  {
    ref: 'S3ObjectLockLegalHold',
    description:
      'Whether S3 Object Lock legal hold will be applied to objects in an S3 Batch Operations job.',
  },
)

export type S3ObjectLockLegalHold = Static<typeof S3ObjectLockLegalHoldSchema>

export const S3SetObjectLegalHoldOperationSchema = Type.Object(
  {
    LegalHold: Type.Intersect([
      S3ObjectLockLegalHoldSchema,
      Type.Any({
        description:
          'Contains the Object Lock legal hold status to be applied to all objects in the Batch Operations job.',
      }),
    ]),
  },
  {
    ref: 'S3SetObjectLegalHoldOperation',
    description:
      'Contains the configuration for an S3 Object Lock legal hold operation that an S3 Batch Operations job passes to every object to the underlying <code>PutObjectLegalHold</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-legal-hold.html">Using S3 Object Lock legal hold with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type S3SetObjectLegalHoldOperation = Static<typeof S3SetObjectLegalHoldOperationSchema>

export const S3ObjectLockRetentionModeSchema = Type.Union(
  [Type.Literal('COMPLIANCE'), Type.Literal('GOVERNANCE')],
  { ref: 'S3ObjectLockRetentionMode' },
)

export type S3ObjectLockRetentionMode = Static<typeof S3ObjectLockRetentionModeSchema>

export const S3RetentionSchema = Type.Object(
  {
    RetainUntilDate: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The date when the applied Object Lock retention will expire on all objects set by the Batch Operations job.',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        S3ObjectLockRetentionModeSchema,
        Type.Any({
          description:
            'The Object Lock retention mode to be applied to all objects in the Batch Operations job.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Retention',
    description:
      'Contains the S3 Object Lock retention mode to be applied to all objects in the S3 Batch Operations job. If you don\'t provide <code>Mode</code> and <code>RetainUntilDate</code> data types in your operation, you will remove the retention from your objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type S3Retention = Static<typeof S3RetentionSchema>

export const S3SetObjectRetentionOperationSchema = Type.Object(
  {
    BypassGovernanceRetention: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if the action should be applied to objects in the Batch Operations job even if they have Object Lock <code> GOVERNANCE</code> type in place.',
        }),
      ]),
    ),
    Retention: Type.Intersect([
      S3RetentionSchema,
      Type.Any({
        description:
          'Contains the Object Lock retention mode to be applied to all objects in the Batch Operations job. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'S3SetObjectRetentionOperation',
    description:
      'Contains the configuration parameters for the Object Lock retention action for an S3 Batch Operations job. Batch Operations passes every object to the underlying <code>PutObjectRetention</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type S3SetObjectRetentionOperation = Static<typeof S3SetObjectRetentionOperationSchema>

export const S3ReplicateObjectOperationSchema = Type.Object(
  {},
  {
    ref: 'S3ReplicateObjectOperation',
    description:
      "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
  },
)

export type S3ReplicateObjectOperation = Static<typeof S3ReplicateObjectOperationSchema>

export const JobReportFormatSchema = Type.Literal('Report_CSV_20180820', { ref: 'JobReportFormat' })

export type JobReportFormat = Static<typeof JobReportFormatSchema>

export const ReportPrefixStringSchema = Type.String({
  ref: 'ReportPrefixString',
  minLength: 1,
  maxLength: 512,
})

export type ReportPrefixString = Static<typeof ReportPrefixStringSchema>

export const JobReportScopeSchema = Type.Union(
  [Type.Literal('AllTasks'), Type.Literal('FailedTasksOnly')],
  { ref: 'JobReportScope' },
)

export type JobReportScope = Static<typeof JobReportScopeSchema>

export const JobManifestFormatSchema = Type.Union(
  [Type.Literal('S3BatchOperations_CSV_20180820'), Type.Literal('S3InventoryReport_CSV_20161130')],
  { ref: 'JobManifestFormat' },
)

export type JobManifestFormat = Static<typeof JobManifestFormatSchema>

export const JobManifestFieldNameSchema = Type.Union(
  [Type.Literal('Ignore'), Type.Literal('Bucket'), Type.Literal('Key'), Type.Literal('VersionId')],
  { ref: 'JobManifestFieldName' },
)

export type JobManifestFieldName = Static<typeof JobManifestFieldNameSchema>

export const JobManifestFieldListSchema = Type.Array(JobManifestFieldNameSchema, {
  ref: 'JobManifestFieldList',
})

export type JobManifestFieldList = Static<typeof JobManifestFieldListSchema>

export const JobManifestSpecSchema = Type.Object(
  {
    Format: Type.Intersect([
      JobManifestFormatSchema,
      Type.Any({
        description: 'Indicates which of the available formats the specified manifest uses.',
      }),
    ]),
    Fields: Type.Optional(
      Type.Intersect([
        JobManifestFieldListSchema,
        Type.Any({
          description:
            'If the specified manifest object is in the <code>S3BatchOperations_CSV_20180820</code> format, this element describes which columns contain the required data.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobManifestSpec',
    description:
      'Describes the format of a manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.',
  },
)

export type JobManifestSpec = Static<typeof JobManifestSpecSchema>

export const S3KeyArnStringSchema = Type.String({
  ref: 'S3KeyArnString',
  pattern: 'arn:[^:]+:s3:.*',
  minLength: 1,
  maxLength: 2000,
})

export type S3KeyArnString = Static<typeof S3KeyArnStringSchema>

export const S3ObjectVersionIdSchema = Type.String({
  ref: 'S3ObjectVersionId',
  minLength: 1,
  maxLength: 2000,
})

export type S3ObjectVersionId = Static<typeof S3ObjectVersionIdSchema>

export const JobManifestLocationSchema = Type.Object(
  {
    ObjectArn: Type.Intersect([
      S3KeyArnStringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for a manifest object.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
      }),
    ]),
    ObjectVersionId: Type.Optional(
      Type.Intersect([
        S3ObjectVersionIdSchema,
        Type.Any({
          description:
            'The optional version ID to identify a specific version of the manifest object.',
        }),
      ]),
    ),
    ETag: Type.Intersect([
      NonEmptyMaxLength1024StringSchema,
      Type.Any({ description: 'The ETag for the specified manifest object.' }),
    ]),
  },
  {
    ref: 'JobManifestLocation',
    description: 'Contains the information required to locate a manifest object.',
  },
)

export type JobManifestLocation = Static<typeof JobManifestLocationSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '^\\d{12}$',
  maxLength: 64,
})

export type AccountId = Static<typeof AccountIdSchema>

export const ManifestPrefixStringSchema = Type.String({
  ref: 'ManifestPrefixString',
  minLength: 1,
  maxLength: 512,
})

export type ManifestPrefixString = Static<typeof ManifestPrefixStringSchema>

export const SSES3EncryptionSchema = Type.Object(
  {},
  {
    ref: 'SSES3Encryption',
    description: 'Configuration for the use of SSE-S3 to encrypt generated manifest objects.',
  },
)

export type SSES3Encryption = Static<typeof SSES3EncryptionSchema>

export const SSEKMSEncryptionSchema = Type.Object(
  {
    KeyId: Type.Intersect([
      KmsKeyArnStringSchema,
      Type.Any({
        description:
          'Specifies the ID of the Amazon Web Services Key Management Service (Amazon Web Services KMS) symmetric encryption customer managed key to use for encrypting generated manifest objects.',
      }),
    ]),
  },
  {
    ref: 'SSEKMSEncryption',
    description: 'Configuration for the use of SSE-KMS to encrypt generated manifest objects.',
  },
)

export type SSEKMSEncryption = Static<typeof SSEKMSEncryptionSchema>

export const GeneratedManifestEncryptionSchema = Type.Object(
  {
    SSES3: Type.Optional(
      Type.Intersect([
        SSES3EncryptionSchema,
        Type.Any({
          description: 'Specifies the use of SSE-S3 to encrypt generated manifest objects.',
        }),
      ]),
    ),
    SSEKMS: Type.Optional(
      Type.Intersect([
        SSEKMSEncryptionSchema,
        Type.Any({
          description:
            'Configuration details on how SSE-KMS is used to encrypt generated manifest objects.',
        }),
      ]),
    ),
  },
  {
    ref: 'GeneratedManifestEncryption',
    description: 'The encryption configuration to use when storing the generated manifest.',
  },
)

export type GeneratedManifestEncryption = Static<typeof GeneratedManifestEncryptionSchema>

export const GeneratedManifestFormatSchema = Type.Literal('S3InventoryReport_CSV_20211130', {
  ref: 'GeneratedManifestFormat',
})

export type GeneratedManifestFormat = Static<typeof GeneratedManifestFormatSchema>

export const S3ManifestOutputLocationSchema = Type.Object(
  {
    ExpectedManifestBucketOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The Account ID that owns the bucket the generated manifest is written to.',
        }),
      ]),
    ),
    Bucket: Type.Intersect([
      S3BucketArnStringSchema,
      Type.Any({ description: 'The bucket ARN the generated manifest should be written to.' }),
    ]),
    ManifestPrefix: Type.Optional(
      Type.Intersect([
        ManifestPrefixStringSchema,
        Type.Any({
          description: 'Prefix identifying one or more objects to which the manifest applies.',
        }),
      ]),
    ),
    ManifestEncryption: Type.Optional(
      Type.Intersect([
        GeneratedManifestEncryptionSchema,
        Type.Any({
          description:
            'Specifies what encryption should be used when the generated manifest objects are written.',
        }),
      ]),
    ),
    ManifestFormat: Type.Intersect([
      GeneratedManifestFormatSchema,
      Type.Any({ description: 'The format of the generated manifest.' }),
    ]),
  },
  {
    ref: 'S3ManifestOutputLocation',
    description: 'Location details for where the generated manifest should be written.',
  },
)

export type S3ManifestOutputLocation = Static<typeof S3ManifestOutputLocationSchema>

export const ObjectCreationTimeSchema = Type.String({
  ref: 'ObjectCreationTime',
  format: 'date-time',
})

export type ObjectCreationTime = Static<typeof ObjectCreationTimeSchema>

export const ReplicationStatusSchema = Type.Union(
  [
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('REPLICA'),
    Type.Literal('NONE'),
  ],
  { ref: 'ReplicationStatus' },
)

export type ReplicationStatus = Static<typeof ReplicationStatusSchema>

export const ReplicationStatusFilterListSchema = Type.Array(ReplicationStatusSchema, {
  ref: 'ReplicationStatusFilterList',
})

export type ReplicationStatusFilterList = Static<typeof ReplicationStatusFilterListSchema>

export const JobManifestGeneratorFilterSchema = Type.Object(
  {
    EligibleForReplication: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Include objects in the generated manifest only if they are eligible for replication according to the Replication configuration on the source bucket.',
        }),
      ]),
    ),
    CreatedAfter: Type.Optional(
      Type.Intersect([
        ObjectCreationTimeSchema,
        Type.Any({
          description:
            'If provided, the generated manifest should include only source bucket objects that were created after this time.',
        }),
      ]),
    ),
    CreatedBefore: Type.Optional(
      Type.Intersect([
        ObjectCreationTimeSchema,
        Type.Any({
          description:
            'If provided, the generated manifest should include only source bucket objects that were created before this time.',
        }),
      ]),
    ),
    ObjectReplicationStatuses: Type.Optional(
      Type.Intersect([
        ReplicationStatusFilterListSchema,
        Type.Any({
          description:
            'If provided, the generated manifest should include only source bucket objects that have one of the specified Replication statuses.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobManifestGeneratorFilter',
    description: "The filter used to describe a set of objects for the job's manifest.",
  },
)

export type JobManifestGeneratorFilter = Static<typeof JobManifestGeneratorFilterSchema>

export const S3JobManifestGeneratorSchema = Type.Object(
  {
    ExpectedBucketOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that owns the bucket the generated manifest is written to. If provided the generated manifest bucket's owner Amazon Web Services account ID must match this value, else the job fails.",
        }),
      ]),
    ),
    SourceBucket: Type.Intersect([
      S3BucketArnStringSchema,
      Type.Any({ description: 'The source bucket used by the ManifestGenerator.' }),
    ]),
    ManifestOutputLocation: Type.Optional(
      Type.Intersect([
        S3ManifestOutputLocationSchema,
        Type.Any({
          description: 'Specifies the location the generated manifest will be written to.',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        JobManifestGeneratorFilterSchema,
        Type.Any({
          description:
            'Specifies rules the S3JobManifestGenerator should use to use to decide whether an object in the source bucket should or should not be included in the generated job manifest.',
        }),
      ]),
    ),
    EnableManifestOutput: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: "Determines whether or not to write the job's generated manifest to a bucket.",
      }),
    ]),
  },
  {
    ref: 'S3JobManifestGenerator',
    description: 'The container for the service that will create the S3 manifest.',
  },
)

export type S3JobManifestGenerator = Static<typeof S3JobManifestGeneratorSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const IdempotencyExceptionSchema = Type.Any({ ref: 'IdempotencyException' })

export type IdempotencyException = Static<typeof IdempotencyExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const AsyncRequestTokenARNSchema = Type.String({
  ref: 'AsyncRequestTokenARN',
  pattern: 'arn:.+',
  minLength: 1,
  maxLength: 1024,
})

export type AsyncRequestTokenARN = Static<typeof AsyncRequestTokenARNSchema>

export const CreateMultiRegionAccessPointResultSchema = Type.Object(
  {
    RequestTokenARN: Type.Optional(
      Type.Intersect([
        AsyncRequestTokenARNSchema,
        Type.Any({
          description:
            'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMultiRegionAccessPointResult' },
)

export type CreateMultiRegionAccessPointResult = Static<
  typeof CreateMultiRegionAccessPointResultSchema
>

export const MultiRegionAccessPointNameSchema = Type.String({
  ref: 'MultiRegionAccessPointName',
  pattern: '^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$',
  maxLength: 50,
})

export type MultiRegionAccessPointName = Static<typeof MultiRegionAccessPointNameSchema>

export const PublicAccessBlockConfigurationSchema = Type.Object(
  {
    BlockPublicAcls: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({
          description:
            "<p>Specifies whether Amazon S3 should block public access control lists (ACLs) for buckets in this account. Setting this element to <code>TRUE</code> causes the following behavior:</p> <ul> <li> <p> <code>PutBucketAcl</code> and <code>PutObjectAcl</code> calls fail if the specified ACL is public.</p> </li> <li> <p>PUT Object calls fail if the request includes a public ACL.</p> </li> <li> <p>PUT Bucket calls fail if the request includes a public ACL.</p> </li> </ul> <p>Enabling this setting doesn't affect existing policies or ACLs.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
        }),
      ]),
    ),
    IgnorePublicAcls: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({
          description:
            "<p>Specifies whether Amazon S3 should ignore public ACLs for buckets in this account. Setting this element to <code>TRUE</code> causes Amazon S3 to ignore all public ACLs on buckets in this account and any objects that they contain. </p> <p>Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
        }),
      ]),
    ),
    BlockPublicPolicy: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({
          description:
            "<p>Specifies whether Amazon S3 should block public bucket policies for buckets in this account. Setting this element to <code>TRUE</code> causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. </p> <p>Enabling this setting doesn't affect existing bucket policies.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
        }),
      ]),
    ),
    RestrictPublicBuckets: Type.Optional(
      Type.Intersect([
        SettingSchema,
        Type.Any({
          description:
            "<p>Specifies whether Amazon S3 should restrict public bucket policies for buckets in this account. Setting this element to <code>TRUE</code> restricts access to buckets with public policies to only Amazon Web Service principals and authorized users within this account.</p> <p>Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.</p> <p>This property is not supported for Amazon S3 on Outposts.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'PublicAccessBlockConfiguration',
    description:
      '<p>The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 account. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.</p> <p>This data type is not supported for Amazon S3 on Outposts.</p>',
  },
)

export type PublicAccessBlockConfiguration = Static<typeof PublicAccessBlockConfigurationSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName', minLength: 3, maxLength: 255 })

export type BucketName = Static<typeof BucketNameSchema>

export const RegionSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the associated bucket for the Region.' }),
    ]),
    BucketAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that owns the Amazon S3 bucket that's associated with this Multi-Region Access Point.",
        }),
      ]),
    ),
  },
  {
    ref: 'Region',
    description:
      'A Region that supports a Multi-Region Access Point as well as the associated bucket for the Region.',
  },
)

export type Region = Static<typeof RegionSchema>

export const RegionCreationListSchema = Type.Array(Type.Intersect([RegionSchema, Type.Any()]), {
  ref: 'RegionCreationList',
})

export type RegionCreationList = Static<typeof RegionCreationListSchema>

export const DeleteJobTaggingResultSchema = Type.Object({}, { ref: 'DeleteJobTaggingResult' })

export type DeleteJobTaggingResult = Static<typeof DeleteJobTaggingResultSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const DeleteMultiRegionAccessPointResultSchema = Type.Object(
  {
    RequestTokenARN: Type.Optional(
      Type.Intersect([
        AsyncRequestTokenARNSchema,
        Type.Any({
          description:
            'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteMultiRegionAccessPointResult' },
)

export type DeleteMultiRegionAccessPointResult = Static<
  typeof DeleteMultiRegionAccessPointResultSchema
>

export const DeleteStorageLensConfigurationTaggingResultSchema = Type.Object(
  {},
  { ref: 'DeleteStorageLensConfigurationTaggingResult' },
)

export type DeleteStorageLensConfigurationTaggingResult = Static<
  typeof DeleteStorageLensConfigurationTaggingResultSchema
>

export const ConfirmationRequiredSchema = Type.Boolean({ ref: 'ConfirmationRequired' })

export type ConfirmationRequired = Static<typeof ConfirmationRequiredSchema>

export const NonEmptyMaxLength256StringSchema = Type.String({
  ref: 'NonEmptyMaxLength256String',
  minLength: 1,
  maxLength: 256,
})

export type NonEmptyMaxLength256String = Static<typeof NonEmptyMaxLength256StringSchema>

export const JobArnSchema = Type.String({
  ref: 'JobArn',
  pattern: 'arn:[^:]+:s3:[a-zA-Z0-9\\-]+:\\d{12}:job\\/.*',
  minLength: 1,
  maxLength: 1024,
})

export type JobArn = Static<typeof JobArnSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('Cancelled'),
    Type.Literal('Cancelling'),
    Type.Literal('Complete'),
    Type.Literal('Completing'),
    Type.Literal('Failed'),
    Type.Literal('Failing'),
    Type.Literal('New'),
    Type.Literal('Paused'),
    Type.Literal('Pausing'),
    Type.Literal('Preparing'),
    Type.Literal('Ready'),
    Type.Literal('Suspended'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobManifestSchema = Type.Object(
  {
    Spec: Type.Intersect([
      JobManifestSpecSchema,
      Type.Any({
        description:
          "Describes the format of the specified job's manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.",
      }),
    ]),
    Location: Type.Intersect([
      JobManifestLocationSchema,
      Type.Any({
        description: "Contains the information required to locate the specified job's manifest.",
      }),
    ]),
  },
  {
    ref: 'JobManifest',
    description: "Contains the configuration information for a job's manifest.",
  },
)

export type JobManifest = Static<typeof JobManifestSchema>

export const JobOperationSchema = Type.Object(
  {
    LambdaInvoke: Type.Optional(
      Type.Intersect([
        LambdaInvokeOperationSchema,
        Type.Any({
          description:
            'Directs the specified job to invoke an Lambda function on every object in the manifest.',
        }),
      ]),
    ),
    S3PutObjectCopy: Type.Optional(
      Type.Intersect([
        S3CopyObjectOperationSchema,
        Type.Any({
          description:
            'Directs the specified job to run a PUT Copy object call on every object in the manifest.',
        }),
      ]),
    ),
    S3PutObjectAcl: Type.Optional(
      Type.Intersect([
        S3SetObjectAclOperationSchema,
        Type.Any({
          description:
            'Directs the specified job to run a <code>PutObjectAcl</code> call on every object in the manifest.',
        }),
      ]),
    ),
    S3PutObjectTagging: Type.Optional(
      Type.Intersect([
        S3SetObjectTaggingOperationSchema,
        Type.Any({
          description:
            'Directs the specified job to run a PUT Object tagging call on every object in the manifest.',
        }),
      ]),
    ),
    S3DeleteObjectTagging: Type.Optional(
      Type.Intersect([
        S3DeleteObjectTaggingOperationSchema,
        Type.Any({
          description:
            'Directs the specified job to execute a DELETE Object tagging call on every object in the manifest.',
        }),
      ]),
    ),
    S3InitiateRestoreObject: Type.Optional(
      Type.Intersect([
        S3InitiateRestoreObjectOperationSchema,
        Type.Any({
          description:
            'Directs the specified job to initiate restore requests for every archived object in the manifest.',
        }),
      ]),
    ),
    S3PutObjectLegalHold: Type.Optional(S3SetObjectLegalHoldOperationSchema),
    S3PutObjectRetention: Type.Optional(S3SetObjectRetentionOperationSchema),
    S3ReplicateObject: Type.Optional(
      Type.Intersect([
        S3ReplicateObjectOperationSchema,
        Type.Any({
          description:
            "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
        }),
      ]),
    ),
  },
  {
    ref: 'JobOperation',
    description:
      'The operation that you want this job to perform on every object listed in the manifest. For more information about the available operations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-operations.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type JobOperation = Static<typeof JobOperationSchema>

export const JobPrioritySchema = Type.Integer({
  ref: 'JobPriority',
  minimum: 0,
  maximum: 2147483647,
})

export type JobPriority = Static<typeof JobPrioritySchema>

export const JobTotalNumberOfTasksSchema = Type.Integer({
  ref: 'JobTotalNumberOfTasks',
  minimum: 0,
})

export type JobTotalNumberOfTasks = Static<typeof JobTotalNumberOfTasksSchema>

export const JobNumberOfTasksSucceededSchema = Type.Integer({
  ref: 'JobNumberOfTasksSucceeded',
  minimum: 0,
})

export type JobNumberOfTasksSucceeded = Static<typeof JobNumberOfTasksSucceededSchema>

export const JobNumberOfTasksFailedSchema = Type.Integer({
  ref: 'JobNumberOfTasksFailed',
  minimum: 0,
})

export type JobNumberOfTasksFailed = Static<typeof JobNumberOfTasksFailedSchema>

export const JobTimeInStateSecondsSchema = Type.Integer({
  ref: 'JobTimeInStateSeconds',
  minimum: 0,
})

export type JobTimeInStateSeconds = Static<typeof JobTimeInStateSecondsSchema>

export const JobTimersSchema = Type.Object(
  {
    ElapsedTimeInActiveSeconds: Type.Optional(
      Type.Intersect([
        JobTimeInStateSecondsSchema,
        Type.Any({
          description:
            'Indicates the elapsed time in seconds the job has been in the Active job state.',
        }),
      ]),
    ),
  },
  { ref: 'JobTimers', description: 'Provides timing details for the job.' },
)

export type JobTimers = Static<typeof JobTimersSchema>

export const JobProgressSummarySchema = Type.Object(
  {
    TotalNumberOfTasks: Type.Optional(
      Type.Intersect([JobTotalNumberOfTasksSchema, Type.Any({ description: '<p/>' })]),
    ),
    NumberOfTasksSucceeded: Type.Optional(
      Type.Intersect([JobNumberOfTasksSucceededSchema, Type.Any({ description: '<p/>' })]),
    ),
    NumberOfTasksFailed: Type.Optional(
      Type.Intersect([JobNumberOfTasksFailedSchema, Type.Any({ description: '<p/>' })]),
    ),
    Timers: Type.Optional(
      Type.Intersect([
        JobTimersSchema,
        Type.Any({ description: "The JobTimers attribute of a job's progress summary." }),
      ]),
    ),
  },
  {
    ref: 'JobProgressSummary',
    description:
      'Describes the total number of tasks that the specified job has started, the number of tasks that succeeded, and the number of tasks that failed.',
  },
)

export type JobProgressSummary = Static<typeof JobProgressSummarySchema>

export const JobStatusUpdateReasonSchema = Type.String({
  ref: 'JobStatusUpdateReason',
  minLength: 1,
  maxLength: 256,
})

export type JobStatusUpdateReason = Static<typeof JobStatusUpdateReasonSchema>

export const JobFailureCodeSchema = Type.String({
  ref: 'JobFailureCode',
  minLength: 1,
  maxLength: 64,
})

export type JobFailureCode = Static<typeof JobFailureCodeSchema>

export const JobFailureReasonSchema = Type.String({
  ref: 'JobFailureReason',
  minLength: 1,
  maxLength: 256,
})

export type JobFailureReason = Static<typeof JobFailureReasonSchema>

export const JobFailureSchema = Type.Object(
  {
    FailureCode: Type.Optional(
      Type.Intersect([
        JobFailureCodeSchema,
        Type.Any({ description: 'The failure code, if any, for the specified job.' }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        JobFailureReasonSchema,
        Type.Any({ description: 'The failure reason, if any, for the specified job.' }),
      ]),
    ),
  },
  {
    ref: 'JobFailure',
    description: 'If this job failed, this element indicates why the job failed.',
  },
)

export type JobFailure = Static<typeof JobFailureSchema>

export const JobFailureListSchema = Type.Array(JobFailureSchema, { ref: 'JobFailureList' })

export type JobFailureList = Static<typeof JobFailureListSchema>

export const JobReportSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        S3BucketArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the bucket where specified job-completion report will be stored.',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        JobReportFormatSchema,
        Type.Any({ description: 'The format of the specified job-completion report.' }),
      ]),
    ),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Indicates whether the specified job will generate a job-completion report.',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        ReportPrefixStringSchema,
        Type.Any({
          description:
            'An optional prefix to describe where in the specified bucket the job-completion report will be stored. Amazon S3 stores the job-completion report at <code>&lt;prefix&gt;/job-&lt;job-id&gt;/report.json</code>.',
        }),
      ]),
    ),
    ReportScope: Type.Optional(
      Type.Intersect([
        JobReportScopeSchema,
        Type.Any({
          description:
            'Indicates whether the job-completion report will include details of all tasks or only failed tasks.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobReport',
    description: 'Contains the configuration parameters for a job-completion report.',
  },
)

export type JobReport = Static<typeof JobReportSchema>

export const JobCreationTimeSchema = Type.String({ ref: 'JobCreationTime', format: 'date-time' })

export type JobCreationTime = Static<typeof JobCreationTimeSchema>

export const JobTerminationDateSchema = Type.String({
  ref: 'JobTerminationDate',
  format: 'date-time',
})

export type JobTerminationDate = Static<typeof JobTerminationDateSchema>

export const IAMRoleArnSchema = Type.String({
  ref: 'IAMRoleArn',
  pattern: 'arn:[^:]+:iam::\\d{12}:role/.*',
  minLength: 1,
  maxLength: 2048,
})

export type IAMRoleArn = Static<typeof IAMRoleArnSchema>

export const SuspendedDateSchema = Type.String({ ref: 'SuspendedDate', format: 'date-time' })

export type SuspendedDate = Static<typeof SuspendedDateSchema>

export const SuspendedCauseSchema = Type.String({
  ref: 'SuspendedCause',
  minLength: 1,
  maxLength: 1024,
})

export type SuspendedCause = Static<typeof SuspendedCauseSchema>

export const JobManifestGeneratorSchema = Type.Object(
  {
    S3JobManifestGenerator: Type.Optional(
      Type.Intersect([
        S3JobManifestGeneratorSchema,
        Type.Any({ description: "The S3 job ManifestGenerator's configuration details." }),
      ]),
    ),
  },
  {
    ref: 'JobManifestGenerator',
    description: "Configures the type of the job's ManifestGenerator.",
  },
)

export type JobManifestGenerator = Static<typeof JobManifestGeneratorSchema>

export const S3GeneratedManifestDescriptorSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Intersect([
        GeneratedManifestFormatSchema,
        Type.Any({ description: 'The format of the generated manifest.' }),
      ]),
    ),
    Location: Type.Optional(JobManifestLocationSchema),
  },
  {
    ref: 'S3GeneratedManifestDescriptor',
    description:
      "Describes the specified job's generated manifest. Batch Operations jobs created with a ManifestGenerator populate details of this descriptor after execution of the ManifestGenerator.",
  },
)

export type S3GeneratedManifestDescriptor = Static<typeof S3GeneratedManifestDescriptorSchema>

export const JobDescriptorSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([JobIdSchema, Type.Any({ description: 'The ID for the specified job.' })]),
    ),
    ConfirmationRequired: Type.Optional(
      Type.Intersect([
        ConfirmationRequiredSchema,
        Type.Any({
          description:
            'Indicates whether confirmation is required before Amazon S3 begins running the specified job. Confirmation is required only for jobs created through the Amazon S3 console.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength256StringSchema,
        Type.Any({
          description:
            "The description for this job, if one was provided in this job's <code>Create Job</code> request.",
        }),
      ]),
    ),
    JobArn: Type.Optional(
      Type.Intersect([
        JobArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for this job.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The current status of the specified job.' }),
      ]),
    ),
    Manifest: Type.Optional(
      Type.Intersect([
        JobManifestSchema,
        Type.Any({
          description: "The configuration information for the specified job's manifest object.",
        }),
      ]),
    ),
    Operation: Type.Optional(
      Type.Intersect([
        JobOperationSchema,
        Type.Any({
          description:
            'The operation that the specified job is configured to run on the objects listed in the manifest.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        JobPrioritySchema,
        Type.Any({ description: 'The priority of the specified job.' }),
      ]),
    ),
    ProgressSummary: Type.Optional(
      Type.Intersect([
        JobProgressSummarySchema,
        Type.Any({
          description:
            'Describes the total number of tasks that the specified job has run, the number of tasks that succeeded, and the number of tasks that failed.',
        }),
      ]),
    ),
    StatusUpdateReason: Type.Optional(
      Type.Intersect([
        JobStatusUpdateReasonSchema,
        Type.Any({ description: 'The reason for updating the job.' }),
      ]),
    ),
    FailureReasons: Type.Optional(
      Type.Intersect([
        JobFailureListSchema,
        Type.Any({
          description:
            'If the specified job failed, this field contains information describing the failure.',
        }),
      ]),
    ),
    Report: Type.Optional(
      Type.Intersect([
        JobReportSchema,
        Type.Any({
          description:
            'Contains the configuration information for the job-completion report if you requested one in the <code>Create Job</code> request.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        JobCreationTimeSchema,
        Type.Any({ description: 'A timestamp indicating when this job was created.' }),
      ]),
    ),
    TerminationDate: Type.Optional(
      Type.Intersect([
        JobTerminationDateSchema,
        Type.Any({
          description:
            "A timestamp indicating when this job terminated. A job's termination date is the date and time when it succeeded, failed, or was canceled.",
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the Identity and Access Management (IAM) role assigned to run the tasks for this job.',
        }),
      ]),
    ),
    SuspendedDate: Type.Optional(
      Type.Intersect([
        SuspendedDateSchema,
        Type.Any({
          description: 'The timestamp when this job was suspended, if it has been suspended.',
        }),
      ]),
    ),
    SuspendedCause: Type.Optional(
      Type.Intersect([
        SuspendedCauseSchema,
        Type.Any({
          description:
            'The reason why the specified job was suspended. A job is only suspended if you create it through the Amazon S3 console. When you create the job, it enters the <code>Suspended</code> state to await confirmation before running. After you confirm the job, it automatically exits the <code>Suspended</code> state.',
        }),
      ]),
    ),
    ManifestGenerator: Type.Optional(
      Type.Intersect([
        JobManifestGeneratorSchema,
        Type.Any({
          description:
            'The manifest generator that was used to generate a job manifest for this job.',
        }),
      ]),
    ),
    GeneratedManifestDescriptor: Type.Optional(
      Type.Intersect([
        S3GeneratedManifestDescriptorSchema,
        Type.Any({
          description:
            "The attribute of the JobDescriptor containing details about the job's generated manifest.",
        }),
      ]),
    ),
  },
  {
    ref: 'JobDescriptor',
    description:
      'A container element for the job configuration and status information returned by a <code>Describe Job</code> request.',
  },
)

export type JobDescriptor = Static<typeof JobDescriptorSchema>

export const DescribeJobResultSchema = Type.Object(
  {
    Job: Type.Optional(
      Type.Intersect([
        JobDescriptorSchema,
        Type.Any({
          description:
            'Contains the configuration parameters and status for the job specified in the <code>Describe Job</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeJobResult' },
)

export type DescribeJobResult = Static<typeof DescribeJobResultSchema>

export const AsyncCreationTimestampSchema = Type.String({
  ref: 'AsyncCreationTimestamp',
  format: 'date-time',
})

export type AsyncCreationTimestamp = Static<typeof AsyncCreationTimestampSchema>

export const AsyncOperationNameSchema = Type.Union(
  [
    Type.Literal('CreateMultiRegionAccessPoint'),
    Type.Literal('DeleteMultiRegionAccessPoint'),
    Type.Literal('PutMultiRegionAccessPointPolicy'),
  ],
  { ref: 'AsyncOperationName' },
)

export type AsyncOperationName = Static<typeof AsyncOperationNameSchema>

export const CreateMultiRegionAccessPointInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MultiRegionAccessPointNameSchema,
      Type.Any({
        description: 'The name of the Multi-Region Access Point associated with this request.',
      }),
    ]),
    PublicAccessBlock: Type.Optional(PublicAccessBlockConfigurationSchema),
    Regions: Type.Intersect([
      RegionCreationListSchema,
      Type.Any({
        description:
          'The buckets in different Regions that are associated with the Multi-Region Access Point.',
      }),
    ]),
  },
  {
    ref: 'CreateMultiRegionAccessPointInput',
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request. ',
  },
)

export type CreateMultiRegionAccessPointInput = Static<
  typeof CreateMultiRegionAccessPointInputSchema
>

export const DeleteMultiRegionAccessPointInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MultiRegionAccessPointNameSchema,
      Type.Any({
        description: 'The name of the Multi-Region Access Point associated with this request.',
      }),
    ]),
  },
  {
    ref: 'DeleteMultiRegionAccessPointInput',
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
  },
)

export type DeleteMultiRegionAccessPointInput = Static<
  typeof DeleteMultiRegionAccessPointInputSchema
>

export const PolicySchema = Type.String({ ref: 'Policy' })

export type Policy = Static<typeof PolicySchema>

export const PutMultiRegionAccessPointPolicyInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MultiRegionAccessPointNameSchema,
      Type.Any({
        description: 'The name of the Multi-Region Access Point associated with the request.',
      }),
    ]),
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description: 'The policy details for the <code>PutMultiRegionAccessPoint</code> request.',
      }),
    ]),
  },
  {
    ref: 'PutMultiRegionAccessPointPolicyInput',
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
  },
)

export type PutMultiRegionAccessPointPolicyInput = Static<
  typeof PutMultiRegionAccessPointPolicyInputSchema
>

export const AsyncRequestParametersSchema = Type.Object(
  {
    CreateMultiRegionAccessPointRequest: Type.Optional(
      Type.Intersect([
        CreateMultiRegionAccessPointInputSchema,
        Type.Any({
          description:
            'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request.',
        }),
      ]),
    ),
    DeleteMultiRegionAccessPointRequest: Type.Optional(
      Type.Intersect([
        DeleteMultiRegionAccessPointInputSchema,
        Type.Any({
          description:
            'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
        }),
      ]),
    ),
    PutMultiRegionAccessPointPolicyRequest: Type.Optional(
      Type.Intersect([
        PutMultiRegionAccessPointPolicyInputSchema,
        Type.Any({
          description:
            'A container of the parameters for a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
        }),
      ]),
    ),
  },
  {
    ref: 'AsyncRequestParameters',
    description: 'A container for the request parameters associated with an asynchronous request.',
  },
)

export type AsyncRequestParameters = Static<typeof AsyncRequestParametersSchema>

export const AsyncRequestStatusSchema = Type.String({ ref: 'AsyncRequestStatus' })

export type AsyncRequestStatus = Static<typeof AsyncRequestStatusSchema>

export const RegionNameSchema = Type.String({ ref: 'RegionName', minLength: 1, maxLength: 64 })

export type RegionName = Static<typeof RegionNameSchema>

export const MultiRegionAccessPointRegionalResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The name of the Region in the Multi-Region Access Point.' }),
      ]),
    ),
    RequestStatus: Type.Optional(
      Type.Intersect([
        AsyncRequestStatusSchema,
        Type.Any({
          description: 'The current status of the Multi-Region Access Point in this Region.',
        }),
      ]),
    ),
  },
  {
    ref: 'MultiRegionAccessPointRegionalResponse',
    description: 'Status information for a single Multi-Region Access Point Region.',
  },
)

export type MultiRegionAccessPointRegionalResponse = Static<
  typeof MultiRegionAccessPointRegionalResponseSchema
>

export const MultiRegionAccessPointRegionalResponseListSchema = Type.Array(
  Type.Intersect([MultiRegionAccessPointRegionalResponseSchema, Type.Any()]),
  { ref: 'MultiRegionAccessPointRegionalResponseList' },
)

export type MultiRegionAccessPointRegionalResponseList = Static<
  typeof MultiRegionAccessPointRegionalResponseListSchema
>

export const MultiRegionAccessPointsAsyncResponseSchema = Type.Object(
  {
    Regions: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointRegionalResponseListSchema,
        Type.Any({
          description:
            'A collection of status information for the different Regions that a Multi-Region Access Point supports.',
        }),
      ]),
    ),
  },
  {
    ref: 'MultiRegionAccessPointsAsyncResponse',
    description:
      'The Multi-Region Access Point details that are returned when querying about an asynchronous request.',
  },
)

export type MultiRegionAccessPointsAsyncResponse = Static<
  typeof MultiRegionAccessPointsAsyncResponseSchema
>

export const AsyncErrorDetailsSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        MaxLength1024StringSchema,
        Type.Any({ description: 'A string that uniquely identifies the error condition.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MaxLength1024StringSchema,
        Type.Any({ description: 'A generic description of the error condition in English.' }),
      ]),
    ),
    Resource: Type.Optional(
      Type.Intersect([
        MaxLength1024StringSchema,
        Type.Any({ description: 'The identifier of the resource associated with the error.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        MaxLength1024StringSchema,
        Type.Any({ description: 'The ID of the request associated with the error.' }),
      ]),
    ),
  },
  { ref: 'AsyncErrorDetails', description: 'Error details for the failed asynchronous operation.' },
)

export type AsyncErrorDetails = Static<typeof AsyncErrorDetailsSchema>

export const AsyncResponseDetailsSchema = Type.Object(
  {
    MultiRegionAccessPointDetails: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointsAsyncResponseSchema,
        Type.Any({ description: 'The details for the Multi-Region Access Point.' }),
      ]),
    ),
    ErrorDetails: Type.Optional(
      Type.Intersect([
        AsyncErrorDetailsSchema,
        Type.Any({ description: 'Error details for an asynchronous request.' }),
      ]),
    ),
  },
  {
    ref: 'AsyncResponseDetails',
    description:
      'A container for the response details that are returned when querying about an asynchronous request.',
  },
)

export type AsyncResponseDetails = Static<typeof AsyncResponseDetailsSchema>

export const AsyncOperationSchema = Type.Object(
  {
    CreationTime: Type.Optional(
      Type.Intersect([
        AsyncCreationTimestampSchema,
        Type.Any({ description: 'The time that the request was sent to the service.' }),
      ]),
    ),
    Operation: Type.Optional(
      Type.Intersect([
        AsyncOperationNameSchema,
        Type.Any({ description: 'The specific operation for the asynchronous request.' }),
      ]),
    ),
    RequestTokenARN: Type.Optional(
      Type.Intersect([
        AsyncRequestTokenARNSchema,
        Type.Any({ description: 'The request token associated with the request.' }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        AsyncRequestParametersSchema,
        Type.Any({ description: 'The parameters associated with the request.' }),
      ]),
    ),
    RequestStatus: Type.Optional(
      Type.Intersect([
        AsyncRequestStatusSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
    ResponseDetails: Type.Optional(
      Type.Intersect([
        AsyncResponseDetailsSchema,
        Type.Any({ description: 'The details of the response.' }),
      ]),
    ),
  },
  {
    ref: 'AsyncOperation',
    description: 'A container for the information about an asynchronous operation.',
  },
)

export type AsyncOperation = Static<typeof AsyncOperationSchema>

export const DescribeMultiRegionAccessPointOperationResultSchema = Type.Object(
  {
    AsyncOperation: Type.Optional(
      Type.Intersect([
        AsyncOperationSchema,
        Type.Any({
          description: 'A container element containing the details of the asynchronous operation.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMultiRegionAccessPointOperationResult' },
)

export type DescribeMultiRegionAccessPointOperationResult = Static<
  typeof DescribeMultiRegionAccessPointOperationResultSchema
>

export const AccessPointNameSchema = Type.String({
  ref: 'AccessPointName',
  minLength: 3,
  maxLength: 255,
})

export type AccessPointName = Static<typeof AccessPointNameSchema>

export const NetworkOriginSchema = Type.Union([Type.Literal('Internet'), Type.Literal('VPC')], {
  ref: 'NetworkOrigin',
})

export type NetworkOrigin = Static<typeof NetworkOriginSchema>

export const VpcConfigurationSchema = Type.Object(
  {
    VpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({
        description:
          'If this field is specified, this access point will only allow connections from the specified VPC ID.',
      }),
    ]),
  },
  {
    ref: 'VpcConfiguration',
    description: 'The virtual private cloud (VPC) configuration for an access point.',
  },
)

export type VpcConfiguration = Static<typeof VpcConfigurationSchema>

export const CreationDateSchema = Type.String({ ref: 'CreationDate', format: 'date-time' })

export type CreationDate = Static<typeof CreationDateSchema>

export const EndpointsSchema = Type.Record(Type.String(), NonEmptyMaxLength1024StringSchema, {
  ref: 'Endpoints',
})

export type Endpoints = Static<typeof EndpointsSchema>

export const GetAccessPointResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AccessPointNameSchema,
        Type.Any({ description: 'The name of the specified access point.' }),
      ]),
    ),
    Bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description: 'The name of the bucket associated with the specified access point.',
        }),
      ]),
    ),
    NetworkOrigin: Type.Optional(
      Type.Intersect([
        NetworkOriginSchema,
        Type.Any({
          description:
            "<p>Indicates whether this access point allows access from the public internet. If <code>VpcConfiguration</code> is specified for this access point, then <code>NetworkOrigin</code> is <code>VPC</code>, and the access point doesn't allow access from the public internet. Otherwise, <code>NetworkOrigin</code> is <code>Internet</code>, and the access point allows access from the public internet, subject to the access point and bucket access policies.</p> <p>This will always be true for an Amazon S3 on Outposts access point</p>",
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        VpcConfigurationSchema,
        Type.Any({
          description:
            '<p>Contains the virtual private cloud (VPC) configuration for the specified access point.</p> <note> <p>This element is empty if this access point is an Amazon S3 on Outposts access point that is used by other Amazon Web Services.</p> </note>',
        }),
      ]),
    ),
    PublicAccessBlockConfiguration: Type.Optional(PublicAccessBlockConfigurationSchema),
    CreationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The date and time when the specified access point was created.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        AliasSchema,
        Type.Any({ description: 'The name or alias of the access point.' }),
      ]),
    ),
    AccessPointArn: Type.Optional(
      Type.Intersect([
        S3AccessPointArnSchema,
        Type.Any({ description: 'The ARN of the access point.' }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        EndpointsSchema,
        Type.Any({ description: 'The VPC endpoint for the access point.' }),
      ]),
    ),
    BucketAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
        }),
      ]),
    ),
  },
  { ref: 'GetAccessPointResult' },
)

export type GetAccessPointResult = Static<typeof GetAccessPointResultSchema>

export const ObjectLambdaConfigurationSchema = Type.Object(
  {
    SupportingAccessPoint: Type.Intersect([
      ObjectLambdaSupportingAccessPointArnSchema,
      Type.Any({
        description: 'Standard access point associated with the Object Lambda Access Point.',
      }),
    ]),
    CloudWatchMetricsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A container for whether the CloudWatch metrics configuration is enabled.',
        }),
      ]),
    ),
    AllowedFeatures: Type.Optional(
      Type.Intersect([
        ObjectLambdaAllowedFeaturesListSchema,
        Type.Any({
          description:
            'A container for allowed features. Valid inputs are <code>GetObject-Range</code>, <code>GetObject-PartNumber</code>, <code>HeadObject-Range</code>, and <code>HeadObject-PartNumber</code>.',
        }),
      ]),
    ),
    TransformationConfigurations: Type.Intersect([
      ObjectLambdaTransformationConfigurationsListSchema,
      Type.Any({
        description:
          'A container for transformation configurations for an Object Lambda Access Point.',
      }),
    ]),
  },
  {
    ref: 'ObjectLambdaConfiguration',
    description: 'A configuration used when creating an Object Lambda Access Point.',
  },
)

export type ObjectLambdaConfiguration = Static<typeof ObjectLambdaConfigurationSchema>

export const GetAccessPointConfigurationForObjectLambdaResultSchema = Type.Object(
  {
    Configuration: Type.Optional(
      Type.Intersect([
        ObjectLambdaConfigurationSchema,
        Type.Any({ description: 'Object Lambda Access Point configuration document.' }),
      ]),
    ),
  },
  { ref: 'GetAccessPointConfigurationForObjectLambdaResult' },
)

export type GetAccessPointConfigurationForObjectLambdaResult = Static<
  typeof GetAccessPointConfigurationForObjectLambdaResultSchema
>

export const ObjectLambdaAccessPointNameSchema = Type.String({
  ref: 'ObjectLambdaAccessPointName',
  pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
  minLength: 3,
  maxLength: 45,
})

export type ObjectLambdaAccessPointName = Static<typeof ObjectLambdaAccessPointNameSchema>

export const GetAccessPointForObjectLambdaResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointNameSchema,
        Type.Any({ description: 'The name of the Object Lambda Access Point.' }),
      ]),
    ),
    PublicAccessBlockConfiguration: Type.Optional(
      Type.Intersect([
        PublicAccessBlockConfigurationSchema,
        Type.Any({
          description:
            'Configuration to block all public access. This setting is turned on and can not be edited. ',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({
          description:
            'The date and time when the specified Object Lambda Access Point was created.',
        }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointAliasSchema,
        Type.Any({ description: 'The alias of the Object Lambda Access Point.' }),
      ]),
    ),
  },
  { ref: 'GetAccessPointForObjectLambdaResult' },
)

export type GetAccessPointForObjectLambdaResult = Static<
  typeof GetAccessPointForObjectLambdaResultSchema
>

export const GetAccessPointPolicyResultSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description: 'The access point policy associated with the specified access point.',
        }),
      ]),
    ),
  },
  { ref: 'GetAccessPointPolicyResult' },
)

export type GetAccessPointPolicyResult = Static<typeof GetAccessPointPolicyResultSchema>

export const ObjectLambdaPolicySchema = Type.String({ ref: 'ObjectLambdaPolicy' })

export type ObjectLambdaPolicy = Static<typeof ObjectLambdaPolicySchema>

export const GetAccessPointPolicyForObjectLambdaResultSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        ObjectLambdaPolicySchema,
        Type.Any({ description: 'Object Lambda Access Point resource policy document.' }),
      ]),
    ),
  },
  { ref: 'GetAccessPointPolicyForObjectLambdaResult' },
)

export type GetAccessPointPolicyForObjectLambdaResult = Static<
  typeof GetAccessPointPolicyForObjectLambdaResultSchema
>

export const IsPublicSchema = Type.Boolean({ ref: 'IsPublic' })

export type IsPublic = Static<typeof IsPublicSchema>

export const PolicyStatusSchema = Type.Object(
  { IsPublic: Type.Optional(Type.Intersect([IsPublicSchema, Type.Any({ description: '<p/>' })])) },
  {
    ref: 'PolicyStatus',
    description:
      'Indicates whether this access point policy is public. For more information about how Amazon S3 evaluates policies to determine whether they are public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  },
)

export type PolicyStatus = Static<typeof PolicyStatusSchema>

export const GetAccessPointPolicyStatusResultSchema = Type.Object(
  {
    PolicyStatus: Type.Optional(
      Type.Intersect([
        PolicyStatusSchema,
        Type.Any({
          description: 'Indicates the current policy status of the specified access point.',
        }),
      ]),
    ),
  },
  { ref: 'GetAccessPointPolicyStatusResult' },
)

export type GetAccessPointPolicyStatusResult = Static<typeof GetAccessPointPolicyStatusResultSchema>

export const GetAccessPointPolicyStatusForObjectLambdaResultSchema = Type.Object(
  { PolicyStatus: Type.Optional(PolicyStatusSchema) },
  { ref: 'GetAccessPointPolicyStatusForObjectLambdaResult' },
)

export type GetAccessPointPolicyStatusForObjectLambdaResult = Static<
  typeof GetAccessPointPolicyStatusForObjectLambdaResultSchema
>

export const PublicAccessBlockEnabledSchema = Type.Boolean({ ref: 'PublicAccessBlockEnabled' })

export type PublicAccessBlockEnabled = Static<typeof PublicAccessBlockEnabledSchema>

export const GetBucketResultSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({ description: 'The Outposts bucket requested.' }),
      ]),
    ),
    PublicAccessBlockEnabled: Type.Optional(
      Type.Intersect([PublicAccessBlockEnabledSchema, Type.Any({ description: '<p/>' })]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The creation date of the Outposts bucket.' }),
      ]),
    ),
  },
  { ref: 'GetBucketResult' },
)

export type GetBucketResult = Static<typeof GetBucketResultSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const DaysSchema = Type.Integer({ ref: 'Days' })

export type Days = Static<typeof DaysSchema>

export const ExpiredObjectDeleteMarkerSchema = Type.Boolean({ ref: 'ExpiredObjectDeleteMarker' })

export type ExpiredObjectDeleteMarker = Static<typeof ExpiredObjectDeleteMarkerSchema>

export const LifecycleExpirationSchema = Type.Object(
  {
    Date: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Indicates at what date the object is to be deleted. Should be in GMT ISO 8601 format.',
        }),
      ]),
    ),
    Days: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'Indicates the lifetime, in days, of the objects that are subject to the rule. The value must be a non-zero positive integer.',
        }),
      ]),
    ),
    ExpiredObjectDeleteMarker: Type.Optional(
      Type.Intersect([
        ExpiredObjectDeleteMarkerSchema,
        Type.Any({
          description:
            'Indicates whether Amazon S3 will remove a delete marker with no noncurrent versions. If set to true, the delete marker will be expired. If set to false, the policy takes no action. This cannot be specified with Days or Date in a Lifecycle Expiration Policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'LifecycleExpiration',
    description: 'The container of the Outposts bucket lifecycle expiration.',
  },
)

export type LifecycleExpiration = Static<typeof LifecycleExpirationSchema>

export const IDSchema = Type.String({ ref: 'ID' })

export type ID = Static<typeof IDSchema>

export const PrefixSchema = Type.String({ ref: 'Prefix' })

export type Prefix = Static<typeof PrefixSchema>

export const ObjectSizeGreaterThanBytesSchema = Type.Integer({ ref: 'ObjectSizeGreaterThanBytes' })

export type ObjectSizeGreaterThanBytes = Static<typeof ObjectSizeGreaterThanBytesSchema>

export const ObjectSizeLessThanBytesSchema = Type.Integer({ ref: 'ObjectSizeLessThanBytes' })

export type ObjectSizeLessThanBytes = Static<typeof ObjectSizeLessThanBytesSchema>

export const LifecycleRuleAndOperatorSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description: 'Prefix identifying one or more objects to which the rule applies.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        S3TagSetSchema,
        Type.Any({
          description:
            "All of these tags must exist in the object's tag set in order for the rule to apply.",
        }),
      ]),
    ),
    ObjectSizeGreaterThan: Type.Optional(
      Type.Intersect([
        ObjectSizeGreaterThanBytesSchema,
        Type.Any({ description: 'Minimum object size to which the rule applies.' }),
      ]),
    ),
    ObjectSizeLessThan: Type.Optional(
      Type.Intersect([
        ObjectSizeLessThanBytesSchema,
        Type.Any({ description: 'Maximum object size to which the rule applies.' }),
      ]),
    ),
  },
  {
    ref: 'LifecycleRuleAndOperator',
    description: 'The container for the Outposts bucket lifecycle rule and operator.',
  },
)

export type LifecycleRuleAndOperator = Static<typeof LifecycleRuleAndOperatorSchema>

export const LifecycleRuleFilterSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '<p>Prefix identifying one or more objects to which the rule applies.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
        }),
      ]),
    ),
    Tag: Type.Optional(S3TagSchema),
    And: Type.Optional(
      Type.Intersect([
        LifecycleRuleAndOperatorSchema,
        Type.Any({
          description: 'The container for the <code>AND</code> condition for the lifecycle rule.',
        }),
      ]),
    ),
    ObjectSizeGreaterThan: Type.Optional(
      Type.Intersect([
        ObjectSizeGreaterThanBytesSchema,
        Type.Any({ description: 'Minimum object size to which the rule applies.' }),
      ]),
    ),
    ObjectSizeLessThan: Type.Optional(
      Type.Intersect([
        ObjectSizeLessThanBytesSchema,
        Type.Any({ description: 'Maximum object size to which the rule applies.' }),
      ]),
    ),
  },
  {
    ref: 'LifecycleRuleFilter',
    description: 'The container for the filter of the lifecycle rule.',
  },
)

export type LifecycleRuleFilter = Static<typeof LifecycleRuleFilterSchema>

export const ExpirationStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ExpirationStatus' },
)

export type ExpirationStatus = Static<typeof ExpirationStatusSchema>

export const TransitionStorageClassSchema = Type.Union(
  [
    Type.Literal('GLACIER'),
    Type.Literal('STANDARD_IA'),
    Type.Literal('ONEZONE_IA'),
    Type.Literal('INTELLIGENT_TIERING'),
    Type.Literal('DEEP_ARCHIVE'),
  ],
  { ref: 'TransitionStorageClass' },
)

export type TransitionStorageClass = Static<typeof TransitionStorageClassSchema>

export const TransitionSchema = Type.Object(
  {
    Date: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC.',
        }),
      ]),
    ),
    Days: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        TransitionStorageClassSchema,
        Type.Any({ description: 'The storage class to which you want the object to transition.' }),
      ]),
    ),
  },
  {
    ref: 'Transition',
    description:
      'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 Lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html"> Transitioning objects using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type Transition = Static<typeof TransitionSchema>

export const TransitionListSchema = Type.Array(Type.Intersect([TransitionSchema, Type.Any()]), {
  ref: 'TransitionList',
})

export type TransitionList = Static<typeof TransitionListSchema>

export const NoncurrentVersionTransitionSchema = Type.Object(
  {
    NoncurrentDays: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations"> How Amazon S3 Calculates How Long an Object Has Been Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        TransitionStorageClassSchema,
        Type.Any({ description: 'The class of storage used to store the object.' }),
      ]),
    ),
  },
  {
    ref: 'NoncurrentVersionTransition',
    description: 'The container for the noncurrent version transition.',
  },
)

export type NoncurrentVersionTransition = Static<typeof NoncurrentVersionTransitionSchema>

export const NoncurrentVersionTransitionListSchema = Type.Array(
  Type.Intersect([NoncurrentVersionTransitionSchema, Type.Any()]),
  { ref: 'NoncurrentVersionTransitionList' },
)

export type NoncurrentVersionTransitionList = Static<typeof NoncurrentVersionTransitionListSchema>

export const NoncurrentVersionCountSchema = Type.Integer({ ref: 'NoncurrentVersionCount' })

export type NoncurrentVersionCount = Static<typeof NoncurrentVersionCountSchema>

export const NoncurrentVersionExpirationSchema = Type.Object(
  {
    NoncurrentDays: Type.Optional(
      Type.Intersect([
        DaysSchema,
        Type.Any({
          description:
            'Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations">How Amazon S3 Calculates When an Object Became Noncurrent</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
    NewerNoncurrentVersions: Type.Optional(
      Type.Intersect([
        NoncurrentVersionCountSchema,
        Type.Any({
          description:
            'Specifies how many noncurrent versions S3 on Outposts will retain. If there are this many more recent noncurrent versions, S3 on Outposts will take the associated action. For more information about noncurrent versions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">Lifecycle configuration elements</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'NoncurrentVersionExpiration',
    description: 'The container of the noncurrent version expiration.',
  },
)

export type NoncurrentVersionExpiration = Static<typeof NoncurrentVersionExpirationSchema>

export const DaysAfterInitiationSchema = Type.Integer({ ref: 'DaysAfterInitiation' })

export type DaysAfterInitiation = Static<typeof DaysAfterInitiationSchema>

export const AbortIncompleteMultipartUploadSchema = Type.Object(
  {
    DaysAfterInitiation: Type.Optional(
      Type.Intersect([
        DaysAfterInitiationSchema,
        Type.Any({
          description:
            'Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload to the Outposts bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'AbortIncompleteMultipartUpload',
    description: 'The container for abort incomplete multipart upload',
  },
)

export type AbortIncompleteMultipartUpload = Static<typeof AbortIncompleteMultipartUploadSchema>

export const LifecycleRuleSchema = Type.Object(
  {
    Expiration: Type.Optional(
      Type.Intersect([
        LifecycleExpirationSchema,
        Type.Any({
          description:
            'Specifies the expiration for the lifecycle of the object in the form of date, days and, whether the object has a delete marker.',
        }),
      ]),
    ),
    ID: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description:
            'Unique identifier for the rule. The value cannot be longer than 255 characters.',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        LifecycleRuleFilterSchema,
        Type.Any({ description: 'The container for the filter of lifecycle rule.' }),
      ]),
    ),
    Status: Type.Intersect([
      ExpirationStatusSchema,
      Type.Any({
        description:
          "If 'Enabled', the rule is currently being applied. If 'Disabled', the rule is not currently being applied.",
      }),
    ]),
    Transitions: Type.Optional(
      Type.Intersect([
        TransitionListSchema,
        Type.Any({
          description:
            '<p>Specifies when an Amazon S3 object transitions to a specified storage class.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
    NoncurrentVersionTransitions: Type.Optional(
      Type.Intersect([
        NoncurrentVersionTransitionListSchema,
        Type.Any({
          description:
            "<p> Specifies the transition rule for the lifecycle rule that describes when noncurrent objects transition to a specific storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to a specific storage class at a set period in the object's lifetime. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>",
        }),
      ]),
    ),
    NoncurrentVersionExpiration: Type.Optional(
      Type.Intersect([
        NoncurrentVersionExpirationSchema,
        Type.Any({ description: 'The noncurrent version expiration of the lifecycle rule.' }),
      ]),
    ),
    AbortIncompleteMultipartUpload: Type.Optional(
      Type.Intersect([
        AbortIncompleteMultipartUploadSchema,
        Type.Any({
          description:
            'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 waits before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'LifecycleRule', description: 'The container for the Outposts bucket lifecycle rule.' },
)

export type LifecycleRule = Static<typeof LifecycleRuleSchema>

export const LifecycleRulesSchema = Type.Array(Type.Intersect([LifecycleRuleSchema, Type.Any()]), {
  ref: 'LifecycleRules',
})

export type LifecycleRules = Static<typeof LifecycleRulesSchema>

export const GetBucketLifecycleConfigurationResultSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([
        LifecycleRulesSchema,
        Type.Any({ description: 'Container for the lifecycle rule of the Outposts bucket.' }),
      ]),
    ),
  },
  { ref: 'GetBucketLifecycleConfigurationResult' },
)

export type GetBucketLifecycleConfigurationResult = Static<
  typeof GetBucketLifecycleConfigurationResultSchema
>

export const GetBucketPolicyResultSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'The policy of the Outposts bucket.' }),
      ]),
    ),
  },
  { ref: 'GetBucketPolicyResult' },
)

export type GetBucketPolicyResult = Static<typeof GetBucketPolicyResultSchema>

export const RoleSchema = Type.String({ ref: 'Role' })

export type Role = Static<typeof RoleSchema>

export const PrioritySchema = Type.Integer({ ref: 'Priority' })

export type Priority = Static<typeof PrioritySchema>

export const ReplicationRuleAndOperatorSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'An object key name prefix that identifies the subset of objects that the rule applies to.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        S3TagSetSchema,
        Type.Any({ description: 'An array of tags that contain key and value pairs.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationRuleAndOperator',
    description:
      '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
  },
)

export type ReplicationRuleAndOperator = Static<typeof ReplicationRuleAndOperatorSchema>

export const ReplicationRuleFilterSchema = Type.Object(
  {
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '<p>An object key name prefix that identifies the subset of objects that the rule applies to.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>',
        }),
      ]),
    ),
    Tag: Type.Optional(S3TagSchema),
    And: Type.Optional(
      Type.Intersect([
        ReplicationRuleAndOperatorSchema,
        Type.Any({
          description:
            '<p>A container for specifying rule filters. The filters determine the subset of objects that the rule applies to. This element is required only if you specify more than one filter. For example: </p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element.</p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationRuleFilter',
    description:
      'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
  },
)

export type ReplicationRuleFilter = Static<typeof ReplicationRuleFilterSchema>

export const ReplicationRuleStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ReplicationRuleStatus' },
)

export type ReplicationRuleStatus = Static<typeof ReplicationRuleStatusSchema>

export const SseKmsEncryptedObjectsStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'SseKmsEncryptedObjectsStatus' },
)

export type SseKmsEncryptedObjectsStatus = Static<typeof SseKmsEncryptedObjectsStatusSchema>

export const SseKmsEncryptedObjectsSchema = Type.Object(
  {
    Status: Type.Intersect([
      SseKmsEncryptedObjectsStatusSchema,
      Type.Any({
        description:
          'Specifies whether Amazon S3 replicates objects that are created with server-side encryption by using an KMS key stored in Key Management Service.',
      }),
    ]),
  },
  {
    ref: 'SseKmsEncryptedObjects',
    description:
      '<p>A container for filter information that you can use to select S3 objects that are encrypted with Key Management Service (KMS).</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export type SseKmsEncryptedObjects = Static<typeof SseKmsEncryptedObjectsSchema>

export const ReplicaModificationsStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ReplicaModificationsStatus' },
)

export type ReplicaModificationsStatus = Static<typeof ReplicaModificationsStatusSchema>

export const ReplicaModificationsSchema = Type.Object(
  {
    Status: Type.Intersect([
      ReplicaModificationsStatusSchema,
      Type.Any({
        description:
          'Specifies whether S3 on Outposts replicates modifications to object metadata on replicas.',
      }),
    ]),
  },
  {
    ref: 'ReplicaModifications',
    description:
      '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
  },
)

export type ReplicaModifications = Static<typeof ReplicaModificationsSchema>

export const SourceSelectionCriteriaSchema = Type.Object(
  {
    SseKmsEncryptedObjects: Type.Optional(
      Type.Intersect([
        SseKmsEncryptedObjectsSchema,
        Type.Any({
          description:
            '<p>A filter that you can use to select Amazon S3 objects that are encrypted with server-side encryption by using Key Management Service (KMS) keys. If you include <code>SourceSelectionCriteria</code> in the replication configuration, this element is required. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
    ReplicaModifications: Type.Optional(
      Type.Intersect([
        ReplicaModificationsSchema,
        Type.Any({
          description:
            '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceSelectionCriteria',
    description:
      'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
  },
)

export type SourceSelectionCriteria = Static<typeof SourceSelectionCriteriaSchema>

export const ExistingObjectReplicationStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ExistingObjectReplicationStatus' },
)

export type ExistingObjectReplicationStatus = Static<typeof ExistingObjectReplicationStatusSchema>

export const ExistingObjectReplicationSchema = Type.Object(
  {
    Status: Type.Intersect([
      ExistingObjectReplicationStatusSchema,
      Type.Any({
        description: 'Specifies whether Amazon S3 replicates existing source bucket objects. ',
      }),
    ]),
  },
  {
    ref: 'ExistingObjectReplication',
    description:
      '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export type ExistingObjectReplication = Static<typeof ExistingObjectReplicationSchema>

export const BucketIdentifierStringSchema = Type.String({ ref: 'BucketIdentifierString' })

export type BucketIdentifierString = Static<typeof BucketIdentifierStringSchema>

export const ReplicationTimeStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ReplicationTimeStatus' },
)

export type ReplicationTimeStatus = Static<typeof ReplicationTimeStatusSchema>

export const MinutesSchema = Type.Integer({ ref: 'Minutes' })

export type Minutes = Static<typeof MinutesSchema>

export const ReplicationTimeValueSchema = Type.Object(
  {
    Minutes: Type.Optional(
      Type.Intersect([
        MinutesSchema,
        Type.Any({
          description:
            '<p>Contains an integer that specifies the time period in minutes. </p> <p>Valid value: 15</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationTimeValue',
    description:
      '<p>A container that specifies the time value for S3 Replication Time Control (S3 RTC). This value is also used for the replication metrics <code>EventThreshold</code> element. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export type ReplicationTimeValue = Static<typeof ReplicationTimeValueSchema>

export const ReplicationTimeSchema = Type.Object(
  {
    Status: Type.Intersect([
      ReplicationTimeStatusSchema,
      Type.Any({
        description: 'Specifies whether S3 Replication Time Control (S3 RTC) is enabled. ',
      }),
    ]),
    Time: Type.Intersect([
      ReplicationTimeValueSchema,
      Type.Any({
        description:
          'A container that specifies the time by which replication should be complete for all objects and operations on objects. ',
      }),
    ]),
  },
  {
    ref: 'ReplicationTime',
    description:
      '<p>A container that specifies S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export type ReplicationTime = Static<typeof ReplicationTimeSchema>

export const OwnerOverrideSchema = Type.Literal('Destination', { ref: 'OwnerOverride' })

export type OwnerOverride = Static<typeof OwnerOverrideSchema>

export const AccessControlTranslationSchema = Type.Object(
  {
    Owner: Type.Intersect([
      OwnerOverrideSchema,
      Type.Any({ description: 'Specifies the replica ownership.' }),
    ]),
  },
  {
    ref: 'AccessControlTranslation',
    description:
      '<p>A container for information about access control for replicas.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export type AccessControlTranslation = Static<typeof AccessControlTranslationSchema>

export const ReplicaKmsKeyIDSchema = Type.String({ ref: 'ReplicaKmsKeyID' })

export type ReplicaKmsKeyID = Static<typeof ReplicaKmsKeyIDSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    ReplicaKmsKeyID: Type.Optional(
      Type.Intersect([
        ReplicaKmsKeyIDSchema,
        Type.Any({
          description:
            'Specifies the ID of the customer managed KMS key that\'s stored in Key Management Service (KMS) for the destination bucket. This ID is either the Amazon Resource Name (ARN) for the KMS key or the alias ARN for the KMS key. Amazon S3 uses this KMS key to encrypt replica objects. Amazon S3 supports only symmetric encryption KMS keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#symmetric-cmks">Symmetric encryption KMS keys</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionConfiguration',
    description:
      '<p>Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const MetricsStatusSchema = Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')], {
  ref: 'MetricsStatus',
})

export type MetricsStatus = Static<typeof MetricsStatusSchema>

export const MetricsSchema = Type.Object(
  {
    Status: Type.Intersect([
      MetricsStatusSchema,
      Type.Any({ description: 'Specifies whether replication metrics are enabled. ' }),
    ]),
    EventThreshold: Type.Optional(
      Type.Intersect([
        ReplicationTimeValueSchema,
        Type.Any({
          description:
            '<p>A container that specifies the time threshold for emitting the <code>s3:Replication:OperationMissedThreshold</code> event. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'Metrics',
    description: 'A container that specifies replication metrics-related settings.',
  },
)

export type Metrics = Static<typeof MetricsSchema>

export const ReplicationStorageClassSchema = Type.Union(
  [
    Type.Literal('STANDARD'),
    Type.Literal('REDUCED_REDUNDANCY'),
    Type.Literal('STANDARD_IA'),
    Type.Literal('ONEZONE_IA'),
    Type.Literal('INTELLIGENT_TIERING'),
    Type.Literal('GLACIER'),
    Type.Literal('DEEP_ARCHIVE'),
    Type.Literal('OUTPOSTS'),
    Type.Literal('GLACIER_IR'),
  ],
  { ref: 'ReplicationStorageClass' },
)

export type ReplicationStorageClass = Static<typeof ReplicationStorageClassSchema>

export const DestinationSchema = Type.Object(
  {
    Account: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: "The destination bucket owner's account ID. " }),
      ]),
    ),
    Bucket: Type.Intersect([
      BucketIdentifierStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the access point for the destination bucket where you want S3 on Outposts to store the replication results.',
      }),
    ]),
    ReplicationTime: Type.Optional(
      Type.Intersect([
        ReplicationTimeSchema,
        Type.Any({
          description:
            '<p>A container that specifies S3 Replication Time Control (S3 RTC) settings, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
    AccessControlTranslation: Type.Optional(
      Type.Intersect([
        AccessControlTranslationSchema,
        Type.Any({
          description:
            '<p>Specify this property only in a cross-account scenario (where the source and destination bucket owners are not the same), and you want to change replica ownership to the Amazon Web Services account that owns the destination bucket. If this property is not specified in the replication configuration, the replicas are owned by same Amazon Web Services account that owns the source object.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            '<p>A container that provides information about encryption. If <code>SourceSelectionCriteria</code> is specified, you must specify this element.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({
          description: ' A container that specifies replication metrics-related settings. ',
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        ReplicationStorageClassSchema,
        Type.Any({
          description:
            '<p> The storage class to use when replicating objects. All objects stored on S3 on Outposts are stored in the <code>OUTPOSTS</code> storage class. S3 on Outposts uses the <code>OUTPOSTS</code> storage class to create the object replicas. </p> <note> <p>Values other than <code>OUTPOSTS</code> are not supported by Amazon S3 on Outposts. </p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'Destination',
    description:
      'Specifies information about the replication destination bucket and its settings for an S3 on Outposts replication configuration.',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const DeleteMarkerReplicationStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'DeleteMarkerReplicationStatus' },
)

export type DeleteMarkerReplicationStatus = Static<typeof DeleteMarkerReplicationStatusSchema>

export const DeleteMarkerReplicationSchema = Type.Object(
  {
    Status: Type.Intersect([
      DeleteMarkerReplicationStatusSchema,
      Type.Any({ description: 'Indicates whether to replicate delete markers.' }),
    ]),
  },
  {
    ref: 'DeleteMarkerReplication',
    description:
      '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts does not support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
  },
)

export type DeleteMarkerReplication = Static<typeof DeleteMarkerReplicationSchema>

export const ReplicationRuleSchema = Type.Object(
  {
    ID: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description: 'A unique identifier for the rule. The maximum value is 255 characters.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            '<p>The priority indicates which rule has precedence whenever two or more replication rules conflict. S3 on Outposts attempts to replicate objects according to all replication rules. However, if there are two or more rules with the same destination Outposts bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-between-outposts.html">Creating replication rules on Outposts</a> in the <i>Amazon S3 User Guide</i>.</p>',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            '<p>An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in an Outposts bucket, specify an empty string.</p> <important> <p>When you\'re using XML requests, you must replace special characters (such as carriage returns) in object keys with their equivalent XML entity codes. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints"> XML-related object key constraints</a> in the <i>Amazon S3 User Guide</i>.</p> </important>Prefix has been deprecated',
          deprecated: true,
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        ReplicationRuleFilterSchema,
        Type.Any({
          description:
            'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
        }),
      ]),
    ),
    Status: Type.Intersect([
      ReplicationRuleStatusSchema,
      Type.Any({ description: 'Specifies whether the rule is enabled.' }),
    ]),
    SourceSelectionCriteria: Type.Optional(
      Type.Intersect([
        SourceSelectionCriteriaSchema,
        Type.Any({
          description:
            'A container that describes additional filters for identifying the source Outposts objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
        }),
      ]),
    ),
    ExistingObjectReplication: Type.Optional(
      Type.Intersect([
        ExistingObjectReplicationSchema,
        Type.Any({
          description:
            '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
    Destination: Type.Intersect([
      DestinationSchema,
      Type.Any({
        description:
          'A container for information about the replication destination and its configurations.',
      }),
    ]),
    DeleteMarkerReplication: Type.Optional(
      Type.Intersect([
        DeleteMarkerReplicationSchema,
        Type.Any({
          description:
            '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts doesn\'t support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
        }),
      ]),
    ),
    Bucket: Type.Intersect([
      BucketIdentifierStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the access point for the source Outposts bucket that you want S3 on Outposts to replicate the objects from.',
      }),
    ]),
  },
  {
    ref: 'ReplicationRule',
    description:
      'Specifies which S3 on Outposts objects to replicate and where to store the replicas.',
  },
)

export type ReplicationRule = Static<typeof ReplicationRuleSchema>

export const ReplicationRulesSchema = Type.Array(
  Type.Intersect([ReplicationRuleSchema, Type.Any()]),
  { ref: 'ReplicationRules' },
)

export type ReplicationRules = Static<typeof ReplicationRulesSchema>

export const ReplicationConfigurationSchema = Type.Object(
  {
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that S3 on Outposts assumes when replicating objects. For information about S3 replication on Outposts configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/outposts-replication-how-setup.html">Setting up replication</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
    Rules: Type.Intersect([
      ReplicationRulesSchema,
      Type.Any({
        description:
          'A container for one or more replication rules. A replication configuration must have at least one rule and can contain an array of 100 rules at the most. ',
      }),
    ]),
  },
  {
    ref: 'ReplicationConfiguration',
    description:
      'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
  },
)

export type ReplicationConfiguration = Static<typeof ReplicationConfigurationSchema>

export const GetBucketReplicationResultSchema = Type.Object(
  {
    ReplicationConfiguration: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationSchema,
        Type.Any({
          description:
            'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketReplicationResult' },
)

export type GetBucketReplicationResult = Static<typeof GetBucketReplicationResultSchema>

export const GetBucketTaggingResultSchema = Type.Object(
  {
    TagSet: Type.Intersect([
      S3TagSetSchema,
      Type.Any({ description: 'The tags set of the Outposts bucket.' }),
    ]),
  },
  { ref: 'GetBucketTaggingResult' },
)

export type GetBucketTaggingResult = Static<typeof GetBucketTaggingResultSchema>

export const BucketVersioningStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Suspended')],
  { ref: 'BucketVersioningStatus' },
)

export type BucketVersioningStatus = Static<typeof BucketVersioningStatusSchema>

export const MFADeleteStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'MFADeleteStatus' },
)

export type MFADeleteStatus = Static<typeof MFADeleteStatusSchema>

export const GetBucketVersioningResultSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        BucketVersioningStatusSchema,
        Type.Any({ description: 'The versioning state of the S3 on Outposts bucket.' }),
      ]),
    ),
    MFADelete: Type.Optional(
      Type.Intersect([
        MFADeleteStatusSchema,
        Type.Any({
          description:
            'Specifies whether MFA delete is enabled in the bucket versioning configuration. This element is returned only if the bucket has been configured with MFA delete. If MFA delete has never been configured for the bucket, this element is not returned.',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketVersioningResult' },
)

export type GetBucketVersioningResult = Static<typeof GetBucketVersioningResultSchema>

export const GetJobTaggingResultSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        S3TagSetSchema,
        Type.Any({ description: 'The set of tags associated with the S3 Batch Operations job.' }),
      ]),
    ),
  },
  { ref: 'GetJobTaggingResult' },
)

export type GetJobTaggingResult = Static<typeof GetJobTaggingResultSchema>

export const MultiRegionAccessPointAliasSchema = Type.String({
  ref: 'MultiRegionAccessPointAlias',
  pattern: '^[a-z][a-z0-9]*[.]mrap$',
  maxLength: 63,
})

export type MultiRegionAccessPointAlias = Static<typeof MultiRegionAccessPointAliasSchema>

export const CreationTimestampSchema = Type.String({
  ref: 'CreationTimestamp',
  format: 'date-time',
})

export type CreationTimestamp = Static<typeof CreationTimestampSchema>

export const MultiRegionAccessPointStatusSchema = Type.Union(
  [
    Type.Literal('READY'),
    Type.Literal('INCONSISTENT_ACROSS_REGIONS'),
    Type.Literal('CREATING'),
    Type.Literal('PARTIALLY_CREATED'),
    Type.Literal('PARTIALLY_DELETED'),
    Type.Literal('DELETING'),
  ],
  { ref: 'MultiRegionAccessPointStatus' },
)

export type MultiRegionAccessPointStatus = Static<typeof MultiRegionAccessPointStatusSchema>

export const RegionReportSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([BucketNameSchema, Type.Any({ description: 'The name of the bucket.' })]),
    ),
    Region: Type.Optional(
      Type.Intersect([RegionNameSchema, Type.Any({ description: 'The name of the Region.' })]),
    ),
    BucketAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that owns the Amazon S3 bucket that's associated with this Multi-Region Access Point.",
        }),
      ]),
    ),
  },
  {
    ref: 'RegionReport',
    description: "A combination of a bucket and Region that's part of a Multi-Region Access Point.",
  },
)

export type RegionReport = Static<typeof RegionReportSchema>

export const RegionReportListSchema = Type.Array(Type.Intersect([RegionReportSchema, Type.Any()]), {
  ref: 'RegionReportList',
})

export type RegionReportList = Static<typeof RegionReportListSchema>

export const MultiRegionAccessPointReportSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointNameSchema,
        Type.Any({ description: 'The name of the Multi-Region Access Point.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointAliasSchema,
        Type.Any({
          description:
            'The alias for the Multi-Region Access Point. For more information about the distinction between the name and the alias of an Multi-Region Access Point, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/CreatingMultiRegionAccessPoints.html#multi-region-access-point-naming">Managing Multi-Region Access Points</a>.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        CreationTimestampSchema,
        Type.Any({
          description: 'When the Multi-Region Access Point create request was received.',
        }),
      ]),
    ),
    PublicAccessBlock: Type.Optional(PublicAccessBlockConfigurationSchema),
    Status: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the Multi-Region Access Point.</p> <p> <code>CREATING</code> and <code>DELETING</code> are temporary states that exist while the request is propagating and being completed. If a Multi-Region Access Point has a status of <code>PARTIALLY_CREATED</code>, you can retry creation or send a request to delete the Multi-Region Access Point. If a Multi-Region Access Point has a status of <code>PARTIALLY_DELETED</code>, you can retry a delete request to finish the deletion of the Multi-Region Access Point.</p>',
        }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        RegionReportListSchema,
        Type.Any({
          description:
            'A collection of the Regions and buckets associated with the Multi-Region Access Point.',
        }),
      ]),
    ),
  },
  {
    ref: 'MultiRegionAccessPointReport',
    description:
      'A collection of statuses for a Multi-Region Access Point in the various Regions it supports.',
  },
)

export type MultiRegionAccessPointReport = Static<typeof MultiRegionAccessPointReportSchema>

export const GetMultiRegionAccessPointResultSchema = Type.Object(
  {
    AccessPoint: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointReportSchema,
        Type.Any({
          description:
            'A container element containing the details of the requested Multi-Region Access Point.',
        }),
      ]),
    ),
  },
  { ref: 'GetMultiRegionAccessPointResult' },
)

export type GetMultiRegionAccessPointResult = Static<typeof GetMultiRegionAccessPointResultSchema>

export const EstablishedMultiRegionAccessPointPolicySchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'The details of the last established policy.' }),
      ]),
    ),
  },
  {
    ref: 'EstablishedMultiRegionAccessPointPolicy',
    description:
      '<p>The last established access control policy for a Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  },
)

export type EstablishedMultiRegionAccessPointPolicy = Static<
  typeof EstablishedMultiRegionAccessPointPolicySchema
>

export const ProposedMultiRegionAccessPointPolicySchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'The details of the proposed policy.' }),
      ]),
    ),
  },
  {
    ref: 'ProposedMultiRegionAccessPointPolicy',
    description:
      '<p>The proposed access control policy for the Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  },
)

export type ProposedMultiRegionAccessPointPolicy = Static<
  typeof ProposedMultiRegionAccessPointPolicySchema
>

export const MultiRegionAccessPointPolicyDocumentSchema = Type.Object(
  {
    Established: Type.Optional(
      Type.Intersect([
        EstablishedMultiRegionAccessPointPolicySchema,
        Type.Any({ description: 'The last established policy for the Multi-Region Access Point.' }),
      ]),
    ),
    Proposed: Type.Optional(
      Type.Intersect([
        ProposedMultiRegionAccessPointPolicySchema,
        Type.Any({ description: 'The proposed policy for the Multi-Region Access Point.' }),
      ]),
    ),
  },
  {
    ref: 'MultiRegionAccessPointPolicyDocument',
    description:
      '<p>The Multi-Region Access Point access control policy.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  },
)

export type MultiRegionAccessPointPolicyDocument = Static<
  typeof MultiRegionAccessPointPolicyDocumentSchema
>

export const GetMultiRegionAccessPointPolicyResultSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointPolicyDocumentSchema,
        Type.Any({
          description: 'The policy associated with the specified Multi-Region Access Point.',
        }),
      ]),
    ),
  },
  { ref: 'GetMultiRegionAccessPointPolicyResult' },
)

export type GetMultiRegionAccessPointPolicyResult = Static<
  typeof GetMultiRegionAccessPointPolicyResultSchema
>

export const GetMultiRegionAccessPointPolicyStatusResultSchema = Type.Object(
  { Established: Type.Optional(PolicyStatusSchema) },
  { ref: 'GetMultiRegionAccessPointPolicyStatusResult' },
)

export type GetMultiRegionAccessPointPolicyStatusResult = Static<
  typeof GetMultiRegionAccessPointPolicyStatusResultSchema
>

export const MultiRegionAccessPointIdSchema = Type.String({
  ref: 'MultiRegionAccessPointId',
  pattern: '^[a-zA-Z0-9\\:.-]{3,200}$',
  maxLength: 200,
})

export type MultiRegionAccessPointId = Static<typeof MultiRegionAccessPointIdSchema>

export const TrafficDialPercentageSchema = Type.Integer({
  ref: 'TrafficDialPercentage',
  minimum: 0,
  maximum: 100,
})

export type TrafficDialPercentage = Static<typeof TrafficDialPercentageSchema>

export const MultiRegionAccessPointRouteSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            "The name of the Amazon S3 bucket for which you'll submit a routing configuration change. Either the <code>Bucket</code> or the <code>Region</code> value must be provided. If both are provided, the bucket must be in the specified Region.",
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({
          description:
            "The Amazon Web Services Region to which you'll be submitting a routing configuration change. Either the <code>Bucket</code> or the <code>Region</code> value must be provided. If both are provided, the bucket must be in the specified Region.",
        }),
      ]),
    ),
    TrafficDialPercentage: Type.Intersect([
      TrafficDialPercentageSchema,
      Type.Any({
        description:
          "<p>The traffic state for the specified bucket or Amazon Web Services Region. </p> <p>A value of <code>0</code> indicates a passive state, which means that no new traffic will be routed to the Region. </p> <p>A value of <code>100</code> indicates an active state, which means that traffic will be routed to the specified Region. </p> <p>When the routing configuration for a Region is changed from active to passive, any in-progress operations (uploads, copies, deletes, and so on) to the formerly active Region will continue to run to until a final success or failure status is reached.</p> <p>If all Regions in the routing configuration are designated as passive, you'll receive an <code>InvalidRequest</code> error.</p>",
      }),
    ]),
  },
  {
    ref: 'MultiRegionAccessPointRoute',
    description:
      '<p>A structure for a Multi-Region Access Point that indicates where Amazon S3 traffic can be routed. Routes can be either active or passive. Active routes can process Amazon S3 requests through the Multi-Region Access Point, but passive routes are not eligible to process Amazon S3 requests. </p> <p>Each route contains the Amazon S3 bucket name and the Amazon Web Services Region that the bucket is located in. The route also includes the <code>TrafficDialPercentage</code> value, which shows whether the bucket and Region are active (indicated by a value of <code>100</code>) or passive (indicated by a value of <code>0</code>).</p>',
  },
)

export type MultiRegionAccessPointRoute = Static<typeof MultiRegionAccessPointRouteSchema>

export const RouteListSchema = Type.Array(
  Type.Intersect([MultiRegionAccessPointRouteSchema, Type.Any()]),
  { ref: 'RouteList' },
)

export type RouteList = Static<typeof RouteListSchema>

export const GetMultiRegionAccessPointRoutesResultSchema = Type.Object(
  {
    Mrap: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointIdSchema,
        Type.Any({ description: 'The Multi-Region Access Point ARN.' }),
      ]),
    ),
    Routes: Type.Optional(
      Type.Intersect([
        RouteListSchema,
        Type.Any({
          description:
            'The different routes that make up the route configuration. Active routes return a value of <code>100</code>, and passive routes return a value of <code>0</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetMultiRegionAccessPointRoutesResult' },
)

export type GetMultiRegionAccessPointRoutesResult = Static<
  typeof GetMultiRegionAccessPointRoutesResultSchema
>

export const GetPublicAccessBlockOutputSchema = Type.Object(
  {
    PublicAccessBlockConfiguration: Type.Optional(
      Type.Intersect([
        PublicAccessBlockConfigurationSchema,
        Type.Any({
          description:
            'The <code>PublicAccessBlock</code> configuration currently in effect for this Amazon Web Services account.',
        }),
      ]),
    ),
  },
  { ref: 'GetPublicAccessBlockOutput' },
)

export type GetPublicAccessBlockOutput = Static<typeof GetPublicAccessBlockOutputSchema>

export const NoSuchPublicAccessBlockConfigurationSchema = Type.Any({
  ref: 'NoSuchPublicAccessBlockConfiguration',
})

export type NoSuchPublicAccessBlockConfiguration = Static<
  typeof NoSuchPublicAccessBlockConfigurationSchema
>

export const ConfigIdSchema = Type.String({
  ref: 'ConfigId',
  pattern: '[a-zA-Z0-9\\-\\_\\.]+',
  minLength: 1,
  maxLength: 64,
})

export type ConfigId = Static<typeof ConfigIdSchema>

export const IsEnabledSchema = Type.Boolean({ ref: 'IsEnabled' })

export type IsEnabled = Static<typeof IsEnabledSchema>

export const ActivityMetricsSchema = Type.Object(
  {
    IsEnabled: Type.Optional(
      Type.Intersect([
        IsEnabledSchema,
        Type.Any({
          description: 'A container that indicates whether activity metrics are enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityMetrics',
    description:
      '<p>The container element for Amazon S3 Storage Lens activity metrics. Activity metrics show details about how your storage is requested, such as requests (for example, All requests, Get requests, Put requests), bytes uploaded or downloaded, and errors.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type ActivityMetrics = Static<typeof ActivityMetricsSchema>

export const StorageLensPrefixLevelDelimiterSchema = Type.String({
  ref: 'StorageLensPrefixLevelDelimiter',
  maxLength: 1,
})

export type StorageLensPrefixLevelDelimiter = Static<typeof StorageLensPrefixLevelDelimiterSchema>

export const StorageLensPrefixLevelMaxDepthSchema = Type.Integer({
  ref: 'StorageLensPrefixLevelMaxDepth',
  minimum: 1,
  maximum: 10,
})

export type StorageLensPrefixLevelMaxDepth = Static<typeof StorageLensPrefixLevelMaxDepthSchema>

export const MinStorageBytesPercentageSchema = Type.Number({
  ref: 'MinStorageBytesPercentage',
  minimum: 0.1,
  maximum: 100,
})

export type MinStorageBytesPercentage = Static<typeof MinStorageBytesPercentageSchema>

export const SelectionCriteriaSchema = Type.Object(
  {
    Delimiter: Type.Optional(
      Type.Intersect([
        StorageLensPrefixLevelDelimiterSchema,
        Type.Any({
          description: 'A container for the delimiter of the selection criteria being used.',
        }),
      ]),
    ),
    MaxDepth: Type.Optional(
      Type.Intersect([
        StorageLensPrefixLevelMaxDepthSchema,
        Type.Any({ description: 'The max depth of the selection criteria' }),
      ]),
    ),
    MinStorageBytesPercentage: Type.Optional(
      Type.Intersect([
        MinStorageBytesPercentageSchema,
        Type.Any({
          description:
            '<p>The minimum number of storage bytes percentage whose metrics will be selected.</p> <note> <p>You must choose a value greater than or equal to <code>1.0</code>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'SelectionCriteria', description: '<p/>' },
)

export type SelectionCriteria = Static<typeof SelectionCriteriaSchema>

export const PrefixLevelStorageMetricsSchema = Type.Object(
  {
    IsEnabled: Type.Optional(
      Type.Intersect([
        IsEnabledSchema,
        Type.Any({
          description: 'A container for whether prefix-level storage metrics are enabled.',
        }),
      ]),
    ),
    SelectionCriteria: Type.Optional(SelectionCriteriaSchema),
  },
  {
    ref: 'PrefixLevelStorageMetrics',
    description: 'A container for the prefix-level storage metrics for S3 Storage Lens.',
  },
)

export type PrefixLevelStorageMetrics = Static<typeof PrefixLevelStorageMetricsSchema>

export const PrefixLevelSchema = Type.Object(
  {
    StorageMetrics: Type.Intersect([
      PrefixLevelStorageMetricsSchema,
      Type.Any({
        description: 'A container for the prefix-level storage metrics for S3 Storage Lens.',
      }),
    ]),
  },
  { ref: 'PrefixLevel', description: 'A container for the prefix-level configuration.' },
)

export type PrefixLevel = Static<typeof PrefixLevelSchema>

export const AdvancedCostOptimizationMetricsSchema = Type.Object(
  {
    IsEnabled: Type.Optional(
      Type.Intersect([
        IsEnabledSchema,
        Type.Any({
          description:
            'A container that indicates whether advanced cost-optimization metrics are enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdvancedCostOptimizationMetrics',
    description:
      '<p>The container element for Amazon S3 Storage Lens advanced cost-optimization metrics. Advanced cost-optimization metrics provide insights that you can use to manage and optimize your storage costs, for example, lifecycle rule counts for transitions, expirations, and incomplete multipart uploads.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type AdvancedCostOptimizationMetrics = Static<typeof AdvancedCostOptimizationMetricsSchema>

export const AdvancedDataProtectionMetricsSchema = Type.Object(
  {
    IsEnabled: Type.Optional(
      Type.Intersect([
        IsEnabledSchema,
        Type.Any({
          description:
            'A container that indicates whether advanced data-protection metrics are enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdvancedDataProtectionMetrics',
    description:
      '<p>The container element for Amazon S3 Storage Lens advanced data-protection metrics. Advanced data-protection metrics provide insights that you can use to perform audits and protect your data, for example replication rule counts within and across Regions.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type AdvancedDataProtectionMetrics = Static<typeof AdvancedDataProtectionMetricsSchema>

export const DetailedStatusCodesMetricsSchema = Type.Object(
  {
    IsEnabled: Type.Optional(
      Type.Intersect([
        IsEnabledSchema,
        Type.Any({
          description:
            'A container that indicates whether detailed status code metrics are enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetailedStatusCodesMetrics',
    description:
      '<p>The container element for Amazon S3 Storage Lens detailed status code metrics. Detailed status code metrics generate metrics for HTTP status codes, such as <code>200 OK</code>, <code>403 Forbidden</code>, <code>503 Service Unavailable</code> and others. </p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type DetailedStatusCodesMetrics = Static<typeof DetailedStatusCodesMetricsSchema>

export const BucketLevelSchema = Type.Object(
  {
    ActivityMetrics: Type.Optional(
      Type.Intersect([
        ActivityMetricsSchema,
        Type.Any({
          description: 'A container for the bucket-level activity metrics for S3 Storage Lens.',
        }),
      ]),
    ),
    PrefixLevel: Type.Optional(
      Type.Intersect([
        PrefixLevelSchema,
        Type.Any({ description: 'A container for the prefix-level metrics for S3 Storage Lens. ' }),
      ]),
    ),
    AdvancedCostOptimizationMetrics: Type.Optional(
      Type.Intersect([
        AdvancedCostOptimizationMetricsSchema,
        Type.Any({
          description:
            'A container for bucket-level advanced cost-optimization metrics for S3 Storage Lens.',
        }),
      ]),
    ),
    AdvancedDataProtectionMetrics: Type.Optional(
      Type.Intersect([
        AdvancedDataProtectionMetricsSchema,
        Type.Any({
          description:
            'A container for bucket-level advanced data-protection metrics for S3 Storage Lens.',
        }),
      ]),
    ),
    DetailedStatusCodesMetrics: Type.Optional(
      Type.Intersect([
        DetailedStatusCodesMetricsSchema,
        Type.Any({
          description:
            'A container for bucket-level detailed status code metrics for S3 Storage Lens.',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketLevel',
    description:
      '<p>A container for the bucket-level configuration for Amazon S3 Storage Lens.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type BucketLevel = Static<typeof BucketLevelSchema>

export const AccountLevelSchema = Type.Object(
  {
    ActivityMetrics: Type.Optional(
      Type.Intersect([
        ActivityMetricsSchema,
        Type.Any({ description: 'A container for S3 Storage Lens activity metrics.' }),
      ]),
    ),
    BucketLevel: Type.Intersect([
      BucketLevelSchema,
      Type.Any({ description: 'A container for the S3 Storage Lens bucket-level configuration.' }),
    ]),
    AdvancedCostOptimizationMetrics: Type.Optional(
      Type.Intersect([
        AdvancedCostOptimizationMetricsSchema,
        Type.Any({
          description: 'A container for S3 Storage Lens advanced cost-optimization metrics.',
        }),
      ]),
    ),
    AdvancedDataProtectionMetrics: Type.Optional(
      Type.Intersect([
        AdvancedDataProtectionMetricsSchema,
        Type.Any({
          description: 'A container for S3 Storage Lens advanced data-protection metrics.',
        }),
      ]),
    ),
    DetailedStatusCodesMetrics: Type.Optional(
      Type.Intersect([
        DetailedStatusCodesMetricsSchema,
        Type.Any({ description: 'A container for detailed status code metrics. ' }),
      ]),
    ),
  },
  {
    ref: 'AccountLevel',
    description:
      '<p>A container for the account-level Amazon S3 Storage Lens configuration.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type AccountLevel = Static<typeof AccountLevelSchema>

export const BucketsSchema = Type.Array(Type.Intersect([S3BucketArnStringSchema, Type.Any()]), {
  ref: 'Buckets',
})

export type Buckets = Static<typeof BucketsSchema>

export const S3AWSRegionSchema = Type.String({
  ref: 'S3AWSRegion',
  pattern: '[a-z0-9\\-]+',
  minLength: 5,
  maxLength: 30,
})

export type S3AWSRegion = Static<typeof S3AWSRegionSchema>

export const RegionsSchema = Type.Array(Type.Intersect([S3AWSRegionSchema, Type.Any()]), {
  ref: 'Regions',
})

export type Regions = Static<typeof RegionsSchema>

export const IncludeSchema = Type.Object(
  {
    Buckets: Type.Optional(
      Type.Intersect([
        BucketsSchema,
        Type.Any({ description: 'A container for the S3 Storage Lens bucket includes.' }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        RegionsSchema,
        Type.Any({ description: 'A container for the S3 Storage Lens Region includes.' }),
      ]),
    ),
  },
  {
    ref: 'Include',
    description: 'A container for what Amazon S3 Storage Lens configuration includes.',
  },
)

export type Include = Static<typeof IncludeSchema>

export const ExcludeSchema = Type.Object(
  {
    Buckets: Type.Optional(
      Type.Intersect([
        BucketsSchema,
        Type.Any({ description: 'A container for the S3 Storage Lens bucket excludes.' }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        RegionsSchema,
        Type.Any({ description: 'A container for the S3 Storage Lens Region excludes.' }),
      ]),
    ),
  },
  { ref: 'Exclude', description: 'A container for what Amazon S3 Storage Lens will exclude.' },
)

export type Exclude = Static<typeof ExcludeSchema>

export const FormatSchema = Type.Union([Type.Literal('CSV'), Type.Literal('Parquet')], {
  ref: 'Format',
})

export type Format = Static<typeof FormatSchema>

export const OutputSchemaVersionSchema = Type.Literal('V_1', { ref: 'OutputSchemaVersion' })

export type OutputSchemaVersion = Static<typeof OutputSchemaVersionSchema>

export const SSES3Schema = Type.Object({}, { ref: 'SSES3', description: '<p/>' })

export type SSES3 = Static<typeof SSES3Schema>

export const SSEKMSKeyIdSchema = Type.String({ ref: 'SSEKMSKeyId' })

export type SSEKMSKeyId = Static<typeof SSEKMSKeyIdSchema>

export const SSEKMSSchema = Type.Object(
  {
    KeyId: Type.Intersect([
      SSEKMSKeyIdSchema,
      Type.Any({
        description:
          'A container for the ARN of the SSE-KMS encryption. This property is read-only and follows the following format: <code> arn:aws:kms:<i>us-east-1</i>:<i>example-account-id</i>:key/<i>example-9a73-4afc-8d29-8f5900cef44e</i> </code> ',
      }),
    ]),
  },
  { ref: 'SSEKMS', description: '<p/>' },
)

export type SSEKMS = Static<typeof SSEKMSSchema>

export const StorageLensDataExportEncryptionSchema = Type.Object(
  {
    SSES3: Type.Optional(Type.Intersect([SSES3Schema, Type.Any({ description: '<p/>' })])),
    SSEKMS: Type.Optional(Type.Intersect([SSEKMSSchema, Type.Any({ description: '<p/>' })])),
  },
  {
    ref: 'StorageLensDataExportEncryption',
    description: 'A container for the encryption of the S3 Storage Lens metrics exports.',
  },
)

export type StorageLensDataExportEncryption = Static<typeof StorageLensDataExportEncryptionSchema>

export const S3BucketDestinationSchema = Type.Object(
  {
    Format: Type.Intersect([FormatSchema, Type.Any({ description: '<p/>' })]),
    OutputSchemaVersion: Type.Intersect([
      OutputSchemaVersionSchema,
      Type.Any({ description: 'The schema version of the export file.' }),
    ]),
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description: 'The account ID of the owner of the S3 Storage Lens metrics export bucket.',
      }),
    ]),
    Arn: Type.Intersect([
      S3BucketArnStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the bucket. This property is read-only and follows the following format: <code> arn:aws:s3:<i>us-east-1</i>:<i>example-account-id</i>:bucket/<i>your-destination-bucket-name</i> </code> ',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The prefix of the destination bucket where the metrics export will be delivered.',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        StorageLensDataExportEncryptionSchema,
        Type.Any({
          description:
            'The container for the type encryption of the metrics exports in this bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3BucketDestination',
    description:
      'A container for the bucket where the Amazon S3 Storage Lens metrics export files are located.',
  },
)

export type S3BucketDestination = Static<typeof S3BucketDestinationSchema>

export const CloudWatchMetricsSchema = Type.Object(
  {
    IsEnabled: Type.Intersect([
      IsEnabledSchema,
      Type.Any({
        description:
          'A container that indicates whether CloudWatch publishing for S3 Storage Lens metrics is enabled. A value of <code>true</code> indicates that CloudWatch publishing for S3 Storage Lens metrics is enabled.',
      }),
    ]),
  },
  {
    ref: 'CloudWatchMetrics',
    description:
      '<p>A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.</p> <p>For more information about publishing S3 Storage Lens metrics to CloudWatch, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_view_metrics_cloudwatch.html">Monitor S3 Storage Lens metrics in CloudWatch</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export type CloudWatchMetrics = Static<typeof CloudWatchMetricsSchema>

export const StorageLensDataExportSchema = Type.Object(
  {
    S3BucketDestination: Type.Optional(
      Type.Intersect([
        S3BucketDestinationSchema,
        Type.Any({
          description:
            '<p>A container for the bucket where the S3 Storage Lens metrics export will be located.</p> <note> <p>This bucket must be located in the same Region as the storage lens configuration. </p> </note>',
        }),
      ]),
    ),
    CloudWatchMetrics: Type.Optional(
      Type.Intersect([
        CloudWatchMetricsSchema,
        Type.Any({
          description:
            'A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.',
        }),
      ]),
    ),
  },
  {
    ref: 'StorageLensDataExport',
    description:
      'A container to specify the properties of your S3 Storage Lens metrics export, including the destination, schema, and format.',
  },
)

export type StorageLensDataExport = Static<typeof StorageLensDataExportSchema>

export const AwsOrgArnSchema = Type.String({
  ref: 'AwsOrgArn',
  pattern: 'arn:[a-z\\-]+:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}',
  minLength: 1,
  maxLength: 1024,
})

export type AwsOrgArn = Static<typeof AwsOrgArnSchema>

export const StorageLensAwsOrgSchema = Type.Object(
  {
    Arn: Type.Intersect([
      AwsOrgArnSchema,
      Type.Any({
        description:
          'A container for the Amazon Resource Name (ARN) of the Amazon Web Services organization. This property is read-only and follows the following format: <code> arn:aws:organizations:<i>us-east-1</i>:<i>example-account-id</i>:organization/<i>o-ex2l495dck</i> </code> ',
      }),
    ]),
  },
  {
    ref: 'StorageLensAwsOrg',
    description: 'The Amazon Web Services organization for your S3 Storage Lens.',
  },
)

export type StorageLensAwsOrg = Static<typeof StorageLensAwsOrgSchema>

export const StorageLensArnSchema = Type.String({
  ref: 'StorageLensArn',
  pattern: 'arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage\\-lens\\/.*',
  minLength: 1,
  maxLength: 1024,
})

export type StorageLensArn = Static<typeof StorageLensArnSchema>

export const StorageLensConfigurationSchema = Type.Object(
  {
    Id: Type.Intersect([
      ConfigIdSchema,
      Type.Any({ description: 'A container for the Amazon S3 Storage Lens configuration ID.' }),
    ]),
    AccountLevel: Type.Intersect([
      AccountLevelSchema,
      Type.Any({
        description:
          'A container for all the account-level configurations of your S3 Storage Lens configuration.',
      }),
    ]),
    Include: Type.Optional(
      Type.Intersect([
        IncludeSchema,
        Type.Any({
          description:
            "A container for what is included in this configuration. This container can only be valid if there is no <code>Exclude</code> container submitted, and it's not empty. ",
        }),
      ]),
    ),
    Exclude: Type.Optional(
      Type.Intersect([
        ExcludeSchema,
        Type.Any({
          description:
            "A container for what is excluded in this configuration. This container can only be valid if there is no <code>Include</code> container submitted, and it's not empty. ",
        }),
      ]),
    ),
    DataExport: Type.Optional(
      Type.Intersect([
        StorageLensDataExportSchema,
        Type.Any({
          description:
            'A container to specify the properties of your S3 Storage Lens metrics export including, the destination, schema and format.',
        }),
      ]),
    ),
    IsEnabled: Type.Intersect([
      IsEnabledSchema,
      Type.Any({
        description: 'A container for whether the S3 Storage Lens configuration is enabled.',
      }),
    ]),
    AwsOrg: Type.Optional(
      Type.Intersect([
        StorageLensAwsOrgSchema,
        Type.Any({
          description:
            'A container for the Amazon Web Services organization for this S3 Storage Lens configuration.',
        }),
      ]),
    ),
    StorageLensArn: Type.Optional(
      Type.Intersect([
        StorageLensArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the S3 Storage Lens configuration. This property is read-only and follows the following format: <code> arn:aws:s3:<i>us-east-1</i>:<i>example-account-id</i>:storage-lens/<i>your-dashboard-name</i> </code> ',
        }),
      ]),
    ),
  },
  {
    ref: 'StorageLensConfiguration',
    description: 'A container for the Amazon S3 Storage Lens configuration.',
  },
)

export type StorageLensConfiguration = Static<typeof StorageLensConfigurationSchema>

export const GetStorageLensConfigurationResultSchema = Type.Object(
  {
    StorageLensConfiguration: Type.Optional(
      Type.Intersect([
        StorageLensConfigurationSchema,
        Type.Any({ description: 'The S3 Storage Lens configuration requested.' }),
      ]),
    ),
  },
  { ref: 'GetStorageLensConfigurationResult' },
)

export type GetStorageLensConfigurationResult = Static<
  typeof GetStorageLensConfigurationResultSchema
>

export const StorageLensTagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeyStringSchema, Type.Any({ description: '<p/>' })]),
    Value: Type.Intersect([TagValueStringSchema, Type.Any({ description: '<p/>' })]),
  },
  { ref: 'StorageLensTag', description: '<p/>' },
)

export type StorageLensTag = Static<typeof StorageLensTagSchema>

export const StorageLensTagsSchema = Type.Array(
  Type.Intersect([StorageLensTagSchema, Type.Any()]),
  { ref: 'StorageLensTags' },
)

export type StorageLensTags = Static<typeof StorageLensTagsSchema>

export const GetStorageLensConfigurationTaggingResultSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        StorageLensTagsSchema,
        Type.Any({ description: 'The tags of S3 Storage Lens configuration requested.' }),
      ]),
    ),
  },
  { ref: 'GetStorageLensConfigurationTaggingResult' },
)

export type GetStorageLensConfigurationTaggingResult = Static<
  typeof GetStorageLensConfigurationTaggingResultSchema
>

export const AccessPointSchema = Type.Object(
  {
    Name: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of this access point.' }),
    ]),
    NetworkOrigin: Type.Intersect([
      NetworkOriginSchema,
      Type.Any({
        description:
          "Indicates whether this access point allows access from the public internet. If <code>VpcConfiguration</code> is specified for this access point, then <code>NetworkOrigin</code> is <code>VPC</code>, and the access point doesn't allow access from the public internet. Otherwise, <code>NetworkOrigin</code> is <code>Internet</code>, and the access point allows access from the public internet, subject to the access point and bucket access policies.",
      }),
    ]),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        VpcConfigurationSchema,
        Type.Any({
          description:
            '<p>The virtual private cloud (VPC) configuration for this access point, if one exists.</p> <note> <p>This element is empty if this access point is an Amazon S3 on Outposts access point that is used by other Amazon Web Services.</p> </note>',
        }),
      ]),
    ),
    Bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the bucket associated with this access point.' }),
    ]),
    AccessPointArn: Type.Optional(
      Type.Intersect([
        S3AccessPointArnSchema,
        Type.Any({ description: 'The ARN for the access point.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        AliasSchema,
        Type.Any({ description: 'The name or alias of the access point.' }),
      ]),
    ),
    BucketAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
        }),
      ]),
    ),
  },
  { ref: 'AccessPoint', description: 'An access point used to access a bucket.' },
)

export type AccessPoint = Static<typeof AccessPointSchema>

export const AccessPointListSchema = Type.Array(Type.Intersect([AccessPointSchema, Type.Any()]), {
  ref: 'AccessPointList',
})

export type AccessPointList = Static<typeof AccessPointListSchema>

export const ListAccessPointsResultSchema = Type.Object(
  {
    AccessPointList: Type.Optional(
      Type.Intersect([
        AccessPointListSchema,
        Type.Any({
          description:
            'Contains identification and configuration information for one or more access points associated with the specified bucket.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength1024StringSchema,
        Type.Any({
          description:
            'If the specified bucket has more access points than can be returned in one call to this API, this field contains a continuation token that you can provide in subsequent calls to this API to retrieve additional access points.',
        }),
      ]),
    ),
  },
  { ref: 'ListAccessPointsResult' },
)

export type ListAccessPointsResult = Static<typeof ListAccessPointsResultSchema>

export const ObjectLambdaAccessPointSchema = Type.Object(
  {
    Name: Type.Intersect([
      ObjectLambdaAccessPointNameSchema,
      Type.Any({ description: 'The name of the Object Lambda Access Point.' }),
    ]),
    ObjectLambdaAccessPointArn: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointArnSchema,
        Type.Any({ description: 'Specifies the ARN for the Object Lambda Access Point.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointAliasSchema,
        Type.Any({ description: 'The alias of the Object Lambda Access Point.' }),
      ]),
    ),
  },
  {
    ref: 'ObjectLambdaAccessPoint',
    description:
      'An access point with an attached Lambda function used to access transformed data from an Amazon S3 bucket.',
  },
)

export type ObjectLambdaAccessPoint = Static<typeof ObjectLambdaAccessPointSchema>

export const ObjectLambdaAccessPointListSchema = Type.Array(
  Type.Intersect([ObjectLambdaAccessPointSchema, Type.Any()]),
  { ref: 'ObjectLambdaAccessPointList' },
)

export type ObjectLambdaAccessPointList = Static<typeof ObjectLambdaAccessPointListSchema>

export const ListAccessPointsForObjectLambdaResultSchema = Type.Object(
  {
    ObjectLambdaAccessPointList: Type.Optional(
      Type.Intersect([
        ObjectLambdaAccessPointListSchema,
        Type.Any({ description: 'Returns list of Object Lambda Access Points.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength1024StringSchema,
        Type.Any({
          description:
            'If the list has more access points than can be returned in one call to this API, this field contains a continuation token that you can provide in subsequent calls to this API to retrieve additional access points.',
        }),
      ]),
    ),
  },
  { ref: 'ListAccessPointsForObjectLambdaResult' },
)

export type ListAccessPointsForObjectLambdaResult = Static<
  typeof ListAccessPointsForObjectLambdaResultSchema
>

export const StringForNextTokenSchema = Type.String({
  ref: 'StringForNextToken',
  pattern: '^[A-Za-z0-9\\+\\:\\/\\=\\?\\#-_]+$',
  minLength: 1,
  maxLength: 1024,
})

export type StringForNextToken = Static<typeof StringForNextTokenSchema>

export const OperationNameSchema = Type.Union(
  [
    Type.Literal('LambdaInvoke'),
    Type.Literal('S3PutObjectCopy'),
    Type.Literal('S3PutObjectAcl'),
    Type.Literal('S3PutObjectTagging'),
    Type.Literal('S3DeleteObjectTagging'),
    Type.Literal('S3InitiateRestoreObject'),
    Type.Literal('S3PutObjectLegalHold'),
    Type.Literal('S3PutObjectRetention'),
    Type.Literal('S3ReplicateObject'),
  ],
  { ref: 'OperationName' },
)

export type OperationName = Static<typeof OperationNameSchema>

export const JobListDescriptorSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([JobIdSchema, Type.Any({ description: 'The ID for the specified job.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength256StringSchema,
        Type.Any({
          description:
            "The user-specified description that was included in the specified job's <code>Create Job</code> request.",
        }),
      ]),
    ),
    Operation: Type.Optional(
      Type.Intersect([
        OperationNameSchema,
        Type.Any({
          description:
            'The operation that the specified job is configured to run on every object listed in the manifest.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        JobPrioritySchema,
        Type.Any({ description: 'The current priority for the specified job.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: "The specified job's current status." }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        JobCreationTimeSchema,
        Type.Any({ description: 'A timestamp indicating when the specified job was created.' }),
      ]),
    ),
    TerminationDate: Type.Optional(
      Type.Intersect([
        JobTerminationDateSchema,
        Type.Any({
          description:
            "A timestamp indicating when the specified job terminated. A job's termination date is the date and time when it succeeded, failed, or was canceled.",
        }),
      ]),
    ),
    ProgressSummary: Type.Optional(
      Type.Intersect([
        JobProgressSummarySchema,
        Type.Any({
          description:
            'Describes the total number of tasks that the specified job has run, the number of tasks that succeeded, and the number of tasks that failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobListDescriptor',
    description:
      'Contains the configuration and status information for a single job retrieved as part of a job list.',
  },
)

export type JobListDescriptor = Static<typeof JobListDescriptorSchema>

export const JobListDescriptorListSchema = Type.Array(JobListDescriptorSchema, {
  ref: 'JobListDescriptorList',
})

export type JobListDescriptorList = Static<typeof JobListDescriptorListSchema>

export const ListJobsResultSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringForNextTokenSchema,
        Type.Any({
          description:
            'If the <code>List Jobs</code> request produced more than the maximum number of results, you can pass this value into a subsequent <code>List Jobs</code> request in order to retrieve the next page of results.',
        }),
      ]),
    ),
    Jobs: Type.Optional(
      Type.Intersect([
        JobListDescriptorListSchema,
        Type.Any({
          description: 'The list of current jobs and jobs that have ended within the last 30 days.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobsResult' },
)

export type ListJobsResult = Static<typeof ListJobsResultSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const MultiRegionAccessPointReportListSchema = Type.Array(
  Type.Intersect([MultiRegionAccessPointReportSchema, Type.Any()]),
  { ref: 'MultiRegionAccessPointReportList' },
)

export type MultiRegionAccessPointReportList = Static<typeof MultiRegionAccessPointReportListSchema>

export const ListMultiRegionAccessPointsResultSchema = Type.Object(
  {
    AccessPoints: Type.Optional(
      Type.Intersect([
        MultiRegionAccessPointReportListSchema,
        Type.Any({
          description: 'The list of Multi-Region Access Points associated with the user.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength1024StringSchema,
        Type.Any({
          description:
            'If the specified bucket has more Multi-Region Access Points than can be returned in one call to this action, this field contains a continuation token. You can use this token tin subsequent calls to this action to retrieve additional Multi-Region Access Points.',
        }),
      ]),
    ),
  },
  { ref: 'ListMultiRegionAccessPointsResult' },
)

export type ListMultiRegionAccessPointsResult = Static<
  typeof ListMultiRegionAccessPointsResultSchema
>

export const NonEmptyMaxLength64StringSchema = Type.String({
  ref: 'NonEmptyMaxLength64String',
  minLength: 1,
  maxLength: 64,
})

export type NonEmptyMaxLength64String = Static<typeof NonEmptyMaxLength64StringSchema>

export const RegionalBucketSchema = Type.Object(
  {
    Bucket: Type.Intersect([BucketNameSchema, Type.Any({ description: '<p/>' })]),
    BucketArn: Type.Optional(
      Type.Intersect([
        S3RegionalBucketArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the regional bucket.' }),
      ]),
    ),
    PublicAccessBlockEnabled: Type.Intersect([
      PublicAccessBlockEnabledSchema,
      Type.Any({ description: '<p/>' }),
    ]),
    CreationDate: Type.Intersect([
      CreationDateSchema,
      Type.Any({ description: 'The creation date of the regional bucket' }),
    ]),
    OutpostId: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength64StringSchema,
        Type.Any({ description: 'The Outposts ID of the regional bucket.' }),
      ]),
    ),
  },
  { ref: 'RegionalBucket', description: 'The container for the regional bucket.' },
)

export type RegionalBucket = Static<typeof RegionalBucketSchema>

export const RegionalBucketListSchema = Type.Array(
  Type.Intersect([RegionalBucketSchema, Type.Any()]),
  { ref: 'RegionalBucketList' },
)

export type RegionalBucketList = Static<typeof RegionalBucketListSchema>

export const ListRegionalBucketsResultSchema = Type.Object(
  {
    RegionalBucketList: Type.Optional(
      Type.Intersect([RegionalBucketListSchema, Type.Any({ description: '<p/>' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength1024StringSchema,
        Type.Any({
          description:
            ' <code>NextToken</code> is sent when <code>isTruncated</code> is true, which means there are more buckets that can be listed. The next list requests to Amazon S3 can be continued with this <code>NextToken</code>. <code>NextToken</code> is obfuscated and is not a real key.',
        }),
      ]),
    ),
  },
  { ref: 'ListRegionalBucketsResult' },
)

export type ListRegionalBucketsResult = Static<typeof ListRegionalBucketsResultSchema>

export const ContinuationTokenSchema = Type.String({ ref: 'ContinuationToken' })

export type ContinuationToken = Static<typeof ContinuationTokenSchema>

export const ListStorageLensConfigurationEntrySchema = Type.Object(
  {
    Id: Type.Intersect([
      ConfigIdSchema,
      Type.Any({ description: 'A container for the S3 Storage Lens configuration ID.' }),
    ]),
    StorageLensArn: Type.Intersect([
      StorageLensArnSchema,
      Type.Any({
        description: 'The ARN of the S3 Storage Lens configuration. This property is read-only.',
      }),
    ]),
    HomeRegion: Type.Intersect([
      S3AWSRegionSchema,
      Type.Any({
        description:
          'A container for the S3 Storage Lens home Region. Your metrics data is stored and retained in your designated S3 Storage Lens home Region.',
      }),
    ]),
    IsEnabled: Type.Optional(
      Type.Intersect([
        IsEnabledSchema,
        Type.Any({
          description:
            'A container for whether the S3 Storage Lens configuration is enabled. This property is required.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListStorageLensConfigurationEntry',
    description:
      'Part of <code>ListStorageLensConfigurationResult</code>. Each entry includes the description of the S3 Storage Lens configuration, its home Region, whether it is enabled, its Amazon Resource Name (ARN), and config ID.',
  },
)

export type ListStorageLensConfigurationEntry = Static<
  typeof ListStorageLensConfigurationEntrySchema
>

export const StorageLensConfigurationListSchema = Type.Array(
  Type.Intersect([ListStorageLensConfigurationEntrySchema, Type.Any()]),
  { ref: 'StorageLensConfigurationList' },
)

export type StorageLensConfigurationList = Static<typeof StorageLensConfigurationListSchema>

export const ListStorageLensConfigurationsResultSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        ContinuationTokenSchema,
        Type.Any({
          description:
            'If the request produced more than the maximum number of S3 Storage Lens configuration results, you can pass this value into a subsequent request to retrieve the next page of results.',
        }),
      ]),
    ),
    StorageLensConfigurationList: Type.Optional(
      Type.Intersect([
        StorageLensConfigurationListSchema,
        Type.Any({ description: 'A list of S3 Storage Lens configurations.' }),
      ]),
    ),
  },
  { ref: 'ListStorageLensConfigurationsResult' },
)

export type ListStorageLensConfigurationsResult = Static<
  typeof ListStorageLensConfigurationsResultSchema
>

export const MFADeleteSchema = Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')], {
  ref: 'MFADelete',
})

export type MFADelete = Static<typeof MFADeleteSchema>

export const PutJobTaggingResultSchema = Type.Object({}, { ref: 'PutJobTaggingResult' })

export type PutJobTaggingResult = Static<typeof PutJobTaggingResultSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const PutMultiRegionAccessPointPolicyResultSchema = Type.Object(
  {
    RequestTokenARN: Type.Optional(
      Type.Intersect([
        AsyncRequestTokenARNSchema,
        Type.Any({
          description:
            'The request token associated with the request. You can use this token with <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DescribeMultiRegionAccessPointOperation.html">DescribeMultiRegionAccessPointOperation</a> to determine the status of asynchronous requests.',
        }),
      ]),
    ),
  },
  { ref: 'PutMultiRegionAccessPointPolicyResult' },
)

export type PutMultiRegionAccessPointPolicyResult = Static<
  typeof PutMultiRegionAccessPointPolicyResultSchema
>

export const PutStorageLensConfigurationTaggingResultSchema = Type.Object(
  {},
  { ref: 'PutStorageLensConfigurationTaggingResult' },
)

export type PutStorageLensConfigurationTaggingResult = Static<
  typeof PutStorageLensConfigurationTaggingResultSchema
>

export const SubmitMultiRegionAccessPointRoutesResultSchema = Type.Object(
  {},
  { ref: 'SubmitMultiRegionAccessPointRoutesResult' },
)

export type SubmitMultiRegionAccessPointRoutesResult = Static<
  typeof SubmitMultiRegionAccessPointRoutesResultSchema
>

export const UpdateJobPriorityResultSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The ID for the job whose priority Amazon S3 updated.' }),
    ]),
    Priority: Type.Intersect([
      JobPrioritySchema,
      Type.Any({ description: 'The new priority assigned to the specified job.' }),
    ]),
  },
  { ref: 'UpdateJobPriorityResult' },
)

export type UpdateJobPriorityResult = Static<typeof UpdateJobPriorityResultSchema>

export const UpdateJobStatusResultSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The ID for the job whose status was updated.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The current status for the specified job.' }),
      ]),
    ),
    StatusUpdateReason: Type.Optional(
      Type.Intersect([
        JobStatusUpdateReasonSchema,
        Type.Any({ description: "The reason that the specified job's status was updated." }),
      ]),
    ),
  },
  { ref: 'UpdateJobStatusResult' },
)

export type UpdateJobStatusResult = Static<typeof UpdateJobStatusResultSchema>

export const JobStatusExceptionSchema = Type.Any({ ref: 'JobStatusException' })

export type JobStatusException = Static<typeof JobStatusExceptionSchema>

export const BucketCannedACLSchema = Type.Union(
  [
    Type.Literal('private'),
    Type.Literal('public-read'),
    Type.Literal('public-read-write'),
    Type.Literal('authenticated-read'),
  ],
  { ref: 'BucketCannedACL' },
)

export type BucketCannedACL = Static<typeof BucketCannedACLSchema>

export const ConfirmRemoveSelfBucketAccessSchema = Type.Boolean({
  ref: 'ConfirmRemoveSelfBucketAccess',
})

export type ConfirmRemoveSelfBucketAccess = Static<typeof ConfirmRemoveSelfBucketAccessSchema>

export const CreateAccessPointForObjectLambdaRequestSchema = Type.Object(
  {
    Configuration: Type.Intersect([
      ObjectLambdaConfigurationSchema,
      Type.Any({ description: 'Object Lambda Access Point configuration as a JSON document.' }),
    ]),
  },
  { ref: 'CreateAccessPointForObjectLambdaRequest' },
)

export type CreateAccessPointForObjectLambdaRequest = Static<
  typeof CreateAccessPointForObjectLambdaRequestSchema
>

export const CreateAccessPointRequestSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          '<p>The name of the bucket that you want to associate this access point with.</p> <p>For using this parameter with Amazon S3 on Outposts with the REST API, you must specify the name and the x-amz-outpost-id as well.</p> <p>For using this parameter with S3 on Outposts with the Amazon Web Services SDK and CLI, you must specify the ARN of the bucket accessed in the format <code>arn:aws:s3-outposts:&lt;Region&gt;:&lt;account-id&gt;:outpost/&lt;outpost-id&gt;/bucket/&lt;my-bucket-name&gt;</code>. For example, to access the bucket <code>reports</code> through Outpost <code>my-outpost</code> owned by account <code>123456789012</code> in Region <code>us-west-2</code>, use the URL encoding of <code>arn:aws:s3-outposts:us-west-2:123456789012:outpost/my-outpost/bucket/reports</code>. The value must be URL encoded. </p>',
      }),
    ]),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        VpcConfigurationSchema,
        Type.Any({
          description:
            '<p>If you include this field, Amazon S3 restricts access to this access point to requests from the specified virtual private cloud (VPC).</p> <note> <p>This is required for creating an access point for Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
    PublicAccessBlockConfiguration: Type.Optional(
      Type.Intersect([
        PublicAccessBlockConfigurationSchema,
        Type.Any({
          description:
            ' The <code>PublicAccessBlock</code> configuration that you want to apply to the access point. ',
        }),
      ]),
    ),
    BucketAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the S3 bucket associated with this access point.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccessPointRequest' },
)

export type CreateAccessPointRequest = Static<typeof CreateAccessPointRequestSchema>

export const CreateBucketConfigurationSchema = Type.Object(
  {
    LocationConstraint: Type.Optional(
      Type.Intersect([
        BucketLocationConstraintSchema,
        Type.Any({
          description:
            '<p>Specifies the Region where the bucket will be created. If you are creating a bucket on the US East (N. Virginia) Region (us-east-1), you do not need to specify the location. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBucketConfiguration',
    description:
      '<p>The container for the bucket configuration.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export type CreateBucketConfiguration = Static<typeof CreateBucketConfigurationSchema>

export const GrantFullControlSchema = Type.String({ ref: 'GrantFullControl' })

export type GrantFullControl = Static<typeof GrantFullControlSchema>

export const GrantReadSchema = Type.String({ ref: 'GrantRead' })

export type GrantRead = Static<typeof GrantReadSchema>

export const GrantReadACPSchema = Type.String({ ref: 'GrantReadACP' })

export type GrantReadACP = Static<typeof GrantReadACPSchema>

export const GrantWriteSchema = Type.String({ ref: 'GrantWrite' })

export type GrantWrite = Static<typeof GrantWriteSchema>

export const GrantWriteACPSchema = Type.String({ ref: 'GrantWriteACP' })

export type GrantWriteACP = Static<typeof GrantWriteACPSchema>

export const ObjectLockEnabledForBucketSchema = Type.Boolean({ ref: 'ObjectLockEnabledForBucket' })

export type ObjectLockEnabledForBucket = Static<typeof ObjectLockEnabledForBucketSchema>

export const CreateBucketRequestSchema = Type.Object(
  {
    CreateBucketConfiguration: Type.Optional(
      Type.Intersect([
        CreateBucketConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration information for the bucket.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateBucketRequest' },
)

export type CreateBucketRequest = Static<typeof CreateBucketRequestSchema>

export const LocationSchema = Type.String({ ref: 'Location' })

export type Location = Static<typeof LocationSchema>

export const CreateJobRequestSchema = Type.Object(
  {
    ConfirmationRequired: Type.Optional(
      Type.Intersect([
        ConfirmationRequiredSchema,
        Type.Any({
          description:
            'Indicates whether confirmation is required before Amazon S3 runs the job. Confirmation is only required for jobs created through the Amazon S3 console.',
        }),
      ]),
    ),
    Operation: Type.Intersect([
      JobOperationSchema,
      Type.Any({
        description:
          'The action that you want this job to perform on every object listed in the manifest. For more information about the available actions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-actions.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
    Report: Type.Intersect([
      JobReportSchema,
      Type.Any({ description: 'Configuration parameters for the optional job-completion report.' }),
    ]),
    ClientRequestToken: Type.Intersect([
      NonEmptyMaxLength64StringSchema,
      Type.Any({
        description:
          "An idempotency token to ensure that you don't accidentally submit the same request twice. You can use any string up to the maximum length.",
      }),
    ]),
    Manifest: Type.Optional(
      Type.Intersect([
        JobManifestSchema,
        Type.Any({ description: 'Configuration parameters for the manifest.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NonEmptyMaxLength256StringSchema,
        Type.Any({
          description:
            "A description for this job. You can use any string within the permitted length. Descriptions don't need to be unique and can be used for multiple jobs.",
        }),
      ]),
    ),
    Priority: Type.Intersect([
      JobPrioritySchema,
      Type.Any({
        description:
          'The numerical priority for this job. Higher numbers indicate higher priority.',
      }),
    ]),
    RoleArn: Type.Intersect([
      IAMRoleArnSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) for the Identity and Access Management (IAM) role that Batch Operations will use to run this job's action on every object in the manifest.",
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        S3TagSetSchema,
        Type.Any({
          description:
            'A set of tags to associate with the S3 Batch Operations job. This is an optional parameter. ',
        }),
      ]),
    ),
    ManifestGenerator: Type.Optional(
      Type.Intersect([
        JobManifestGeneratorSchema,
        Type.Any({
          description:
            'The attribute container for the ManifestGenerator details. Jobs must be created with either a manifest file or a ManifestGenerator, but not both.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobRequest' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const MultiRegionAccessPointClientTokenSchema = Type.String({
  ref: 'MultiRegionAccessPointClientToken',
  pattern: '\\S+',
  maxLength: 64,
})

export type MultiRegionAccessPointClientToken = Static<
  typeof MultiRegionAccessPointClientTokenSchema
>

export const CreateMultiRegionAccessPointRequestSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      MultiRegionAccessPointClientTokenSchema,
      Type.Any({
        description:
          'An idempotency token used to identify the request and guarantee that requests are unique.',
      }),
    ]),
    Details: Type.Intersect([
      CreateMultiRegionAccessPointInputSchema,
      Type.Any({
        description: 'A container element containing details about the Multi-Region Access Point.',
      }),
    ]),
  },
  { ref: 'CreateMultiRegionAccessPointRequest' },
)

export type CreateMultiRegionAccessPointRequest = Static<
  typeof CreateMultiRegionAccessPointRequestSchema
>

export const DeleteAccessPointForObjectLambdaRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAccessPointForObjectLambdaRequest' },
)

export type DeleteAccessPointForObjectLambdaRequest = Static<
  typeof DeleteAccessPointForObjectLambdaRequestSchema
>

export const DeleteAccessPointPolicyForObjectLambdaRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAccessPointPolicyForObjectLambdaRequest' },
)

export type DeleteAccessPointPolicyForObjectLambdaRequest = Static<
  typeof DeleteAccessPointPolicyForObjectLambdaRequestSchema
>

export const DeleteAccessPointPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAccessPointPolicyRequest' },
)

export type DeleteAccessPointPolicyRequest = Static<typeof DeleteAccessPointPolicyRequestSchema>

export const DeleteAccessPointRequestSchema = Type.Object({}, { ref: 'DeleteAccessPointRequest' })

export type DeleteAccessPointRequest = Static<typeof DeleteAccessPointRequestSchema>

export const DeleteBucketLifecycleConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketLifecycleConfigurationRequest' },
)

export type DeleteBucketLifecycleConfigurationRequest = Static<
  typeof DeleteBucketLifecycleConfigurationRequestSchema
>

export const DeleteBucketPolicyRequestSchema = Type.Object({}, { ref: 'DeleteBucketPolicyRequest' })

export type DeleteBucketPolicyRequest = Static<typeof DeleteBucketPolicyRequestSchema>

export const DeleteBucketReplicationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketReplicationRequest' },
)

export type DeleteBucketReplicationRequest = Static<typeof DeleteBucketReplicationRequestSchema>

export const DeleteBucketRequestSchema = Type.Object({}, { ref: 'DeleteBucketRequest' })

export type DeleteBucketRequest = Static<typeof DeleteBucketRequestSchema>

export const DeleteBucketTaggingRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBucketTaggingRequest' },
)

export type DeleteBucketTaggingRequest = Static<typeof DeleteBucketTaggingRequestSchema>

export const DeleteJobTaggingRequestSchema = Type.Object({}, { ref: 'DeleteJobTaggingRequest' })

export type DeleteJobTaggingRequest = Static<typeof DeleteJobTaggingRequestSchema>

export const DeleteMultiRegionAccessPointRequestSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      MultiRegionAccessPointClientTokenSchema,
      Type.Any({
        description:
          'An idempotency token used to identify the request and guarantee that requests are unique.',
      }),
    ]),
    Details: Type.Intersect([
      DeleteMultiRegionAccessPointInputSchema,
      Type.Any({
        description: 'A container element containing details about the Multi-Region Access Point.',
      }),
    ]),
  },
  { ref: 'DeleteMultiRegionAccessPointRequest' },
)

export type DeleteMultiRegionAccessPointRequest = Static<
  typeof DeleteMultiRegionAccessPointRequestSchema
>

export const DeletePublicAccessBlockRequestSchema = Type.Object(
  {},
  { ref: 'DeletePublicAccessBlockRequest' },
)

export type DeletePublicAccessBlockRequest = Static<typeof DeletePublicAccessBlockRequestSchema>

export const DeleteStorageLensConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteStorageLensConfigurationRequest' },
)

export type DeleteStorageLensConfigurationRequest = Static<
  typeof DeleteStorageLensConfigurationRequestSchema
>

export const DeleteStorageLensConfigurationTaggingRequestSchema = Type.Object(
  {},
  { ref: 'DeleteStorageLensConfigurationTaggingRequest' },
)

export type DeleteStorageLensConfigurationTaggingRequest = Static<
  typeof DeleteStorageLensConfigurationTaggingRequestSchema
>

export const DescribeJobRequestSchema = Type.Object({}, { ref: 'DescribeJobRequest' })

export type DescribeJobRequest = Static<typeof DescribeJobRequestSchema>

export const DescribeMultiRegionAccessPointOperationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeMultiRegionAccessPointOperationRequest' },
)

export type DescribeMultiRegionAccessPointOperationRequest = Static<
  typeof DescribeMultiRegionAccessPointOperationRequestSchema
>

export const GetAccessPointConfigurationForObjectLambdaRequestSchema = Type.Object(
  {},
  { ref: 'GetAccessPointConfigurationForObjectLambdaRequest' },
)

export type GetAccessPointConfigurationForObjectLambdaRequest = Static<
  typeof GetAccessPointConfigurationForObjectLambdaRequestSchema
>

export const GetAccessPointForObjectLambdaRequestSchema = Type.Object(
  {},
  { ref: 'GetAccessPointForObjectLambdaRequest' },
)

export type GetAccessPointForObjectLambdaRequest = Static<
  typeof GetAccessPointForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyForObjectLambdaRequestSchema = Type.Object(
  {},
  { ref: 'GetAccessPointPolicyForObjectLambdaRequest' },
)

export type GetAccessPointPolicyForObjectLambdaRequest = Static<
  typeof GetAccessPointPolicyForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetAccessPointPolicyRequest' },
)

export type GetAccessPointPolicyRequest = Static<typeof GetAccessPointPolicyRequestSchema>

export const GetAccessPointPolicyStatusForObjectLambdaRequestSchema = Type.Object(
  {},
  { ref: 'GetAccessPointPolicyStatusForObjectLambdaRequest' },
)

export type GetAccessPointPolicyStatusForObjectLambdaRequest = Static<
  typeof GetAccessPointPolicyStatusForObjectLambdaRequestSchema
>

export const GetAccessPointPolicyStatusRequestSchema = Type.Object(
  {},
  { ref: 'GetAccessPointPolicyStatusRequest' },
)

export type GetAccessPointPolicyStatusRequest = Static<
  typeof GetAccessPointPolicyStatusRequestSchema
>

export const GetAccessPointRequestSchema = Type.Object({}, { ref: 'GetAccessPointRequest' })

export type GetAccessPointRequest = Static<typeof GetAccessPointRequestSchema>

export const GetBucketLifecycleConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketLifecycleConfigurationRequest' },
)

export type GetBucketLifecycleConfigurationRequest = Static<
  typeof GetBucketLifecycleConfigurationRequestSchema
>

export const GetBucketPolicyRequestSchema = Type.Object({}, { ref: 'GetBucketPolicyRequest' })

export type GetBucketPolicyRequest = Static<typeof GetBucketPolicyRequestSchema>

export const GetBucketReplicationRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketReplicationRequest' },
)

export type GetBucketReplicationRequest = Static<typeof GetBucketReplicationRequestSchema>

export const GetBucketRequestSchema = Type.Object({}, { ref: 'GetBucketRequest' })

export type GetBucketRequest = Static<typeof GetBucketRequestSchema>

export const GetBucketTaggingRequestSchema = Type.Object({}, { ref: 'GetBucketTaggingRequest' })

export type GetBucketTaggingRequest = Static<typeof GetBucketTaggingRequestSchema>

export const GetBucketVersioningRequestSchema = Type.Object(
  {},
  { ref: 'GetBucketVersioningRequest' },
)

export type GetBucketVersioningRequest = Static<typeof GetBucketVersioningRequestSchema>

export const GetJobTaggingRequestSchema = Type.Object({}, { ref: 'GetJobTaggingRequest' })

export type GetJobTaggingRequest = Static<typeof GetJobTaggingRequestSchema>

export const GetMultiRegionAccessPointPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetMultiRegionAccessPointPolicyRequest' },
)

export type GetMultiRegionAccessPointPolicyRequest = Static<
  typeof GetMultiRegionAccessPointPolicyRequestSchema
>

export const GetMultiRegionAccessPointPolicyStatusRequestSchema = Type.Object(
  {},
  { ref: 'GetMultiRegionAccessPointPolicyStatusRequest' },
)

export type GetMultiRegionAccessPointPolicyStatusRequest = Static<
  typeof GetMultiRegionAccessPointPolicyStatusRequestSchema
>

export const GetMultiRegionAccessPointRequestSchema = Type.Object(
  {},
  { ref: 'GetMultiRegionAccessPointRequest' },
)

export type GetMultiRegionAccessPointRequest = Static<typeof GetMultiRegionAccessPointRequestSchema>

export const GetMultiRegionAccessPointRoutesRequestSchema = Type.Object(
  {},
  { ref: 'GetMultiRegionAccessPointRoutesRequest' },
)

export type GetMultiRegionAccessPointRoutesRequest = Static<
  typeof GetMultiRegionAccessPointRoutesRequestSchema
>

export const GetPublicAccessBlockRequestSchema = Type.Object(
  {},
  { ref: 'GetPublicAccessBlockRequest' },
)

export type GetPublicAccessBlockRequest = Static<typeof GetPublicAccessBlockRequestSchema>

export const GetStorageLensConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetStorageLensConfigurationRequest' },
)

export type GetStorageLensConfigurationRequest = Static<
  typeof GetStorageLensConfigurationRequestSchema
>

export const GetStorageLensConfigurationTaggingRequestSchema = Type.Object(
  {},
  { ref: 'GetStorageLensConfigurationTaggingRequest' },
)

export type GetStorageLensConfigurationTaggingRequest = Static<
  typeof GetStorageLensConfigurationTaggingRequestSchema
>

export const JobStatusListSchema = Type.Array(JobStatusSchema, { ref: 'JobStatusList' })

export type JobStatusList = Static<typeof JobStatusListSchema>

export const LifecycleConfigurationSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([
        LifecycleRulesSchema,
        Type.Any({
          description: 'A lifecycle rule for individual objects in an Outposts bucket. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LifecycleConfiguration',
    description: 'The container for the Outposts bucket lifecycle configuration.',
  },
)

export type LifecycleConfiguration = Static<typeof LifecycleConfigurationSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAccessPointsForObjectLambdaRequestSchema = Type.Object(
  {},
  { ref: 'ListAccessPointsForObjectLambdaRequest' },
)

export type ListAccessPointsForObjectLambdaRequest = Static<
  typeof ListAccessPointsForObjectLambdaRequestSchema
>

export const ListAccessPointsRequestSchema = Type.Object({}, { ref: 'ListAccessPointsRequest' })

export type ListAccessPointsRequest = Static<typeof ListAccessPointsRequestSchema>

export const ListJobsRequestSchema = Type.Object({}, { ref: 'ListJobsRequest' })

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const ListMultiRegionAccessPointsRequestSchema = Type.Object(
  {},
  { ref: 'ListMultiRegionAccessPointsRequest' },
)

export type ListMultiRegionAccessPointsRequest = Static<
  typeof ListMultiRegionAccessPointsRequestSchema
>

export const ListRegionalBucketsRequestSchema = Type.Object(
  {},
  { ref: 'ListRegionalBucketsRequest' },
)

export type ListRegionalBucketsRequest = Static<typeof ListRegionalBucketsRequestSchema>

export const ListStorageLensConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListStorageLensConfigurationsRequest' },
)

export type ListStorageLensConfigurationsRequest = Static<
  typeof ListStorageLensConfigurationsRequestSchema
>

export const MFASchema = Type.String({ ref: 'MFA' })

export type MFA = Static<typeof MFASchema>

export const PutAccessPointConfigurationForObjectLambdaRequestSchema = Type.Object(
  {
    Configuration: Type.Intersect([
      ObjectLambdaConfigurationSchema,
      Type.Any({ description: 'Object Lambda Access Point configuration document.' }),
    ]),
  },
  { ref: 'PutAccessPointConfigurationForObjectLambdaRequest' },
)

export type PutAccessPointConfigurationForObjectLambdaRequest = Static<
  typeof PutAccessPointConfigurationForObjectLambdaRequestSchema
>

export const PutAccessPointPolicyForObjectLambdaRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      ObjectLambdaPolicySchema,
      Type.Any({ description: 'Object Lambda Access Point resource policy document.' }),
    ]),
  },
  { ref: 'PutAccessPointPolicyForObjectLambdaRequest' },
)

export type PutAccessPointPolicyForObjectLambdaRequest = Static<
  typeof PutAccessPointPolicyForObjectLambdaRequestSchema
>

export const PutAccessPointPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          'The policy that you want to apply to the specified access point. For more information about access point policies, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html">Managing data access with Amazon S3 access points</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
  },
  { ref: 'PutAccessPointPolicyRequest' },
)

export type PutAccessPointPolicyRequest = Static<typeof PutAccessPointPolicyRequestSchema>

export const PutBucketLifecycleConfigurationRequestSchema = Type.Object(
  {
    LifecycleConfiguration: Type.Optional(
      Type.Intersect([
        LifecycleConfigurationSchema,
        Type.Any({
          description: 'Container for lifecycle rules. You can add as many as 1,000 rules.',
        }),
      ]),
    ),
  },
  { ref: 'PutBucketLifecycleConfigurationRequest' },
)

export type PutBucketLifecycleConfigurationRequest = Static<
  typeof PutBucketLifecycleConfigurationRequestSchema
>

export const PutBucketPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({ description: 'The bucket policy as a JSON document.' }),
    ]),
  },
  { ref: 'PutBucketPolicyRequest' },
)

export type PutBucketPolicyRequest = Static<typeof PutBucketPolicyRequestSchema>

export const PutBucketReplicationRequestSchema = Type.Object(
  {
    ReplicationConfiguration: Type.Intersect([
      ReplicationConfigurationSchema,
      Type.Any({ description: '<p/>' }),
    ]),
  },
  { ref: 'PutBucketReplicationRequest' },
)

export type PutBucketReplicationRequest = Static<typeof PutBucketReplicationRequestSchema>

export const TaggingSchema = Type.Object(
  {
    TagSet: Type.Intersect([
      S3TagSetSchema,
      Type.Any({ description: 'A collection for a set of tags.' }),
    ]),
  },
  { ref: 'Tagging', description: '<p/>' },
)

export type Tagging = Static<typeof TaggingSchema>

export const PutBucketTaggingRequestSchema = Type.Object(
  { Tagging: Type.Intersect([TaggingSchema, Type.Any({ description: '<p/>' })]) },
  { ref: 'PutBucketTaggingRequest' },
)

export type PutBucketTaggingRequest = Static<typeof PutBucketTaggingRequestSchema>

export const VersioningConfigurationSchema = Type.Object(
  {
    MFADelete: Type.Optional(
      Type.Intersect([
        MFADeleteSchema,
        Type.Any({
          description:
            'Specifies whether MFA delete is enabled or disabled in the bucket versioning configuration for the S3 on Outposts bucket.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        BucketVersioningStatusSchema,
        Type.Any({ description: 'Sets the versioning state of the S3 on Outposts bucket.' }),
      ]),
    ),
  },
  {
    ref: 'VersioningConfiguration',
    description:
      'Describes the versioning state of an Amazon S3 on Outposts bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutBucketVersioning.html">PutBucketVersioning</a>.',
  },
)

export type VersioningConfiguration = Static<typeof VersioningConfigurationSchema>

export const PutBucketVersioningRequestSchema = Type.Object(
  {
    VersioningConfiguration: Type.Intersect([
      VersioningConfigurationSchema,
      Type.Any({
        description: 'The root-level tag for the <code>VersioningConfiguration</code> parameters.',
      }),
    ]),
  },
  { ref: 'PutBucketVersioningRequest' },
)

export type PutBucketVersioningRequest = Static<typeof PutBucketVersioningRequestSchema>

export const PutJobTaggingRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      S3TagSetSchema,
      Type.Any({ description: 'The set of tags to associate with the S3 Batch Operations job.' }),
    ]),
  },
  { ref: 'PutJobTaggingRequest' },
)

export type PutJobTaggingRequest = Static<typeof PutJobTaggingRequestSchema>

export const PutMultiRegionAccessPointPolicyRequestSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      MultiRegionAccessPointClientTokenSchema,
      Type.Any({
        description:
          'An idempotency token used to identify the request and guarantee that requests are unique.',
      }),
    ]),
    Details: Type.Intersect([
      PutMultiRegionAccessPointPolicyInputSchema,
      Type.Any({
        description:
          'A container element containing the details of the policy for the Multi-Region Access Point.',
      }),
    ]),
  },
  { ref: 'PutMultiRegionAccessPointPolicyRequest' },
)

export type PutMultiRegionAccessPointPolicyRequest = Static<
  typeof PutMultiRegionAccessPointPolicyRequestSchema
>

export const PutPublicAccessBlockRequestSchema = Type.Object(
  {
    PublicAccessBlockConfiguration: Type.Intersect([
      PublicAccessBlockConfigurationSchema,
      Type.Any({
        description:
          'The <code>PublicAccessBlock</code> configuration that you want to apply to the specified Amazon Web Services account.',
      }),
    ]),
  },
  { ref: 'PutPublicAccessBlockRequest' },
)

export type PutPublicAccessBlockRequest = Static<typeof PutPublicAccessBlockRequestSchema>

export const PutStorageLensConfigurationRequestSchema = Type.Object(
  {
    StorageLensConfiguration: Type.Intersect([
      StorageLensConfigurationSchema,
      Type.Any({ description: 'The S3 Storage Lens configuration.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        StorageLensTagsSchema,
        Type.Any({
          description:
            '<p>The tag set of the S3 Storage Lens configuration.</p> <note> <p>You can set up to a maximum of 50 tags.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'PutStorageLensConfigurationRequest' },
)

export type PutStorageLensConfigurationRequest = Static<
  typeof PutStorageLensConfigurationRequestSchema
>

export const PutStorageLensConfigurationTaggingRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      StorageLensTagsSchema,
      Type.Any({
        description:
          '<p>The tag set of the S3 Storage Lens configuration.</p> <note> <p>You can set up to a maximum of 50 tags.</p> </note>',
      }),
    ]),
  },
  { ref: 'PutStorageLensConfigurationTaggingRequest' },
)

export type PutStorageLensConfigurationTaggingRequest = Static<
  typeof PutStorageLensConfigurationTaggingRequestSchema
>

export const RequestedJobStatusSchema = Type.Union(
  [Type.Literal('Cancelled'), Type.Literal('Ready')],
  { ref: 'RequestedJobStatus' },
)

export type RequestedJobStatus = Static<typeof RequestedJobStatusSchema>

export const SubmitMultiRegionAccessPointRoutesRequestSchema = Type.Object(
  {
    RouteUpdates: Type.Intersect([
      RouteListSchema,
      Type.Any({
        description:
          'The different routes that make up the new route configuration. Active routes return a value of <code>100</code>, and passive routes return a value of <code>0</code>.',
      }),
    ]),
  },
  { ref: 'SubmitMultiRegionAccessPointRoutesRequest' },
)

export type SubmitMultiRegionAccessPointRoutesRequest = Static<
  typeof SubmitMultiRegionAccessPointRoutesRequestSchema
>

export const UpdateJobPriorityRequestSchema = Type.Object({}, { ref: 'UpdateJobPriorityRequest' })

export type UpdateJobPriorityRequest = Static<typeof UpdateJobPriorityRequestSchema>

export const UpdateJobStatusRequestSchema = Type.Object({}, { ref: 'UpdateJobStatusRequest' })

export type UpdateJobStatusRequest = Static<typeof UpdateJobStatusRequestSchema>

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
