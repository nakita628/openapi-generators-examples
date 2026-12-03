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

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AddProfilePermissionResponseSchema = Type.Object(
  {
    revisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the current profile revision.' }),
      ]),
    ),
  },
  { ref: 'AddProfilePermissionResponse' },
)

export type AddProfilePermissionResponse = Static<typeof AddProfilePermissionResponseSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ServiceLimitExceededExceptionSchema = Type.Any({
  ref: 'ServiceLimitExceededException',
})

export type ServiceLimitExceededException = Static<typeof ServiceLimitExceededExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const InternalServiceErrorExceptionSchema = Type.Any({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const JobIdSchema = Type.String({ ref: 'JobId' })

export type JobId = Static<typeof JobIdSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName' })

export type BucketName = Static<typeof BucketNameSchema>

export const KeySchema = Type.String({ ref: 'Key' })

export type Key = Static<typeof KeySchema>

export const VersionSchema = Type.String({ ref: 'Version' })

export type Version = Static<typeof VersionSchema>

export const S3SourceSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'Name of the S3 bucket.' }),
    ]),
    key: Type.Intersect([
      KeySchema,
      Type.Any({ description: 'Key name of the bucket object that contains your unsigned code.' }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'Version of your source image in your version enabled S3 bucket.' }),
    ]),
  },
  {
    ref: 'S3Source',
    description: 'Information about the S3 bucket where you saved your unsigned code.',
  },
)

export type S3Source = Static<typeof S3SourceSchema>

export const SourceSchema = Type.Object(
  {
    s3: Type.Optional(
      Type.Intersect([
        S3SourceSchema,
        Type.Any({ description: 'The <code>S3Source</code> object.' }),
      ]),
    ),
  },
  {
    ref: 'Source',
    description:
      'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
  },
)

export type Source = Static<typeof SourceSchema>

export const CertificateArnSchema = Type.String({ ref: 'CertificateArn' })

export type CertificateArn = Static<typeof CertificateArnSchema>

export const SigningMaterialSchema = Type.Object(
  {
    certificateArn: Type.Intersect([
      CertificateArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
      }),
    ]),
  },
  { ref: 'SigningMaterial', description: 'The ACM certificate that is used to sign your code.' },
)

export type SigningMaterial = Static<typeof SigningMaterialSchema>

export const PlatformIdSchema = Type.String({ ref: 'PlatformId' })

export type PlatformId = Static<typeof PlatformIdSchema>

export const DisplayNameSchema = Type.String({ ref: 'DisplayName' })

export type DisplayName = Static<typeof DisplayNameSchema>

export const ProfileNameSchema = Type.String({
  ref: 'ProfileName',
  pattern: '^[a-zA-Z0-9_]{2,}',
  minLength: 2,
  maxLength: 64,
})

export type ProfileName = Static<typeof ProfileNameSchema>

export const ProfileVersionSchema = Type.String({
  ref: 'ProfileVersion',
  pattern: '^[a-zA-Z0-9]{10}$',
  minLength: 10,
  maxLength: 10,
})

export type ProfileVersion = Static<typeof ProfileVersionSchema>

export const EncryptionAlgorithmSchema = Type.Union([Type.Literal('RSA'), Type.Literal('ECDSA')], {
  ref: 'EncryptionAlgorithm',
})

export type EncryptionAlgorithm = Static<typeof EncryptionAlgorithmSchema>

export const HashAlgorithmSchema = Type.Union([Type.Literal('SHA1'), Type.Literal('SHA256')], {
  ref: 'HashAlgorithm',
})

export type HashAlgorithm = Static<typeof HashAlgorithmSchema>

export const SigningConfigurationOverridesSchema = Type.Object(
  {
    encryptionAlgorithm: Type.Optional(
      Type.Intersect([
        EncryptionAlgorithmSchema,
        Type.Any({
          description:
            'A specified override of the default encryption algorithm that is used in a code signing job.',
        }),
      ]),
    ),
    hashAlgorithm: Type.Optional(
      Type.Intersect([
        HashAlgorithmSchema,
        Type.Any({
          description:
            'A specified override of the default hash algorithm that is used in a code signing job.',
        }),
      ]),
    ),
  },
  {
    ref: 'SigningConfigurationOverrides',
    description:
      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
  },
)

export type SigningConfigurationOverrides = Static<typeof SigningConfigurationOverridesSchema>

export const ImageFormatSchema = Type.Union(
  [Type.Literal('JSON'), Type.Literal('JSONEmbedded'), Type.Literal('JSONDetached')],
  { ref: 'ImageFormat' },
)

export type ImageFormat = Static<typeof ImageFormatSchema>

export const SigningPlatformOverridesSchema = Type.Object(
  {
    signingConfiguration: Type.Optional(
      Type.Intersect([
        SigningConfigurationOverridesSchema,
        Type.Any({
          description:
            'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
        }),
      ]),
    ),
    signingImageFormat: Type.Optional(
      Type.Intersect([
        ImageFormatSchema,
        Type.Any({
          description:
            'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
        }),
      ]),
    ),
  },
  {
    ref: 'SigningPlatformOverrides',
    description:
      'Any overrides that are applied to the signing configuration of a code signing platform.',
  },
)

export type SigningPlatformOverrides = Static<typeof SigningPlatformOverridesSchema>

export const SigningParameterValueSchema = Type.String({ ref: 'SigningParameterValue' })

export type SigningParameterValue = Static<typeof SigningParameterValueSchema>

export const SigningParametersSchema = Type.Record(Type.String(), SigningParameterValueSchema, {
  ref: 'SigningParameters',
})

export type SigningParameters = Static<typeof SigningParametersSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const RequestedBySchema = Type.String({ ref: 'RequestedBy' })

export type RequestedBy = Static<typeof RequestedBySchema>

export const SigningStatusSchema = Type.Union(
  [Type.Literal('InProgress'), Type.Literal('Failed'), Type.Literal('Succeeded')],
  { ref: 'SigningStatus' },
)

export type SigningStatus = Static<typeof SigningStatusSchema>

export const StatusReasonSchema = Type.String({ ref: 'StatusReason' })

export type StatusReason = Static<typeof StatusReasonSchema>

export const SigningJobRevocationRecordSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A caller-supplied reason for revocation.' }),
      ]),
    ),
    revokedAt: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The time of revocation.' })]),
    ),
    revokedBy: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The identity of the revoker.' })]),
    ),
  },
  { ref: 'SigningJobRevocationRecord', description: 'Revocation information for a signing job.' },
)

export type SigningJobRevocationRecord = Static<typeof SigningJobRevocationRecordSchema>

export const S3SignedObjectSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.Intersect([BucketNameSchema, Type.Any({ description: 'Name of the S3 bucket.' })]),
    ),
    key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description: 'Key name that uniquely identifies a signed code image in your bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3SignedObject',
    description: 'The S3 bucket name and key where code signing saved your signed code image.',
  },
)

export type S3SignedObject = Static<typeof S3SignedObjectSchema>

export const SignedObjectSchema = Type.Object(
  {
    s3: Type.Optional(
      Type.Intersect([
        S3SignedObjectSchema,
        Type.Any({ description: 'The <code>S3SignedObject</code>.' }),
      ]),
    ),
  },
  {
    ref: 'SignedObject',
    description:
      'Points to an <code>S3SignedObject</code> object that contains information about your signed code image.',
  },
)

export type SignedObject = Static<typeof SignedObjectSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '^[0-9]{12}$',
  minLength: 12,
  maxLength: 12,
})

export type AccountId = Static<typeof AccountIdSchema>

export const DescribeSigningJobResponseSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The ID of the signing job on output.' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description: 'The object that contains the name of your S3 bucket or your raw code.',
        }),
      ]),
    ),
    signingMaterial: Type.Optional(
      Type.Intersect([
        SigningMaterialSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of your code signing certificate.',
        }),
      ]),
    ),
    platformId: Type.Optional(
      Type.Intersect([
        PlatformIdSchema,
        Type.Any({
          description:
            'The microcontroller platform to which your signed code image will be distributed.',
        }),
      ]),
    ),
    platformDisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            'A human-readable name for the signing platform associated with the signing job.',
        }),
      ]),
    ),
    profileName: Type.Optional(
      Type.Intersect([
        ProfileNameSchema,
        Type.Any({ description: 'The name of the profile that initiated the signing operation.' }),
      ]),
    ),
    profileVersion: Type.Optional(
      Type.Intersect([
        ProfileVersionSchema,
        Type.Any({
          description: 'The version of the signing profile used to initiate the signing job.',
        }),
      ]),
    ),
    overrides: Type.Optional(
      Type.Intersect([
        SigningPlatformOverridesSchema,
        Type.Any({
          description: 'A list of any overrides that were applied to the signing operation.',
        }),
      ]),
    ),
    signingParameters: Type.Optional(
      Type.Intersect([
        SigningParametersSchema,
        Type.Any({
          description:
            'Map of user-assigned key-value pairs used during signing. These values contain any information that you specified for use in your signing job. ',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Date and time that the signing job was created.' }),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Date and time that the signing job was completed.' }),
      ]),
    ),
    signatureExpiresAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Thr expiration timestamp for the signature generated by the signing job.',
        }),
      ]),
    ),
    requestedBy: Type.Optional(
      Type.Intersect([
        RequestedBySchema,
        Type.Any({ description: 'The IAM principal that requested the signing job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SigningStatusSchema,
        Type.Any({ description: 'Status of the signing job.' }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({ description: 'String value that contains the status reason.' }),
      ]),
    ),
    revocationRecord: Type.Optional(
      Type.Intersect([
        SigningJobRevocationRecordSchema,
        Type.Any({
          description:
            'A revocation record if the signature generated by the signing job has been revoked. Contains a timestamp and the ID of the IAM entity that revoked the signature.',
        }),
      ]),
    ),
    signedObject: Type.Optional(
      Type.Intersect([
        SignedObjectSchema,
        Type.Any({
          description:
            'Name of the S3 bucket where the signed code image is saved by code signing.',
        }),
      ]),
    ),
    jobOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The AWS account ID of the job owner.' }),
      ]),
    ),
    jobInvoker: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The IAM entity that initiated the signing job.' }),
      ]),
    ),
  },
  { ref: 'DescribeSigningJobResponse' },
)

export type DescribeSigningJobResponse = Static<typeof DescribeSigningJobResponseSchema>

export const CategorySchema = Type.Literal('AWSIoT', { ref: 'Category' })

export type Category = Static<typeof CategorySchema>

export const EncryptionAlgorithmsSchema = Type.Array(EncryptionAlgorithmSchema, {
  ref: 'EncryptionAlgorithms',
})

export type EncryptionAlgorithms = Static<typeof EncryptionAlgorithmsSchema>

export const EncryptionAlgorithmOptionsSchema = Type.Object(
  {
    allowedValues: Type.Intersect([
      EncryptionAlgorithmsSchema,
      Type.Any({
        description:
          'The set of accepted encryption algorithms that are allowed in a code signing job.',
      }),
    ]),
    defaultValue: Type.Intersect([
      EncryptionAlgorithmSchema,
      Type.Any({
        description: 'The default encryption algorithm that is used by a code signing job.',
      }),
    ]),
  },
  {
    ref: 'EncryptionAlgorithmOptions',
    description: 'The encryption algorithm options that are available to a code signing job.',
  },
)

export type EncryptionAlgorithmOptions = Static<typeof EncryptionAlgorithmOptionsSchema>

export const HashAlgorithmsSchema = Type.Array(HashAlgorithmSchema, { ref: 'HashAlgorithms' })

export type HashAlgorithms = Static<typeof HashAlgorithmsSchema>

export const HashAlgorithmOptionsSchema = Type.Object(
  {
    allowedValues: Type.Intersect([
      HashAlgorithmsSchema,
      Type.Any({
        description: 'The set of accepted hash algorithms allowed in a code signing job.',
      }),
    ]),
    defaultValue: Type.Intersect([
      HashAlgorithmSchema,
      Type.Any({ description: 'The default hash algorithm that is used in a code signing job.' }),
    ]),
  },
  {
    ref: 'HashAlgorithmOptions',
    description: 'The hash algorithms that are available to a code signing job.',
  },
)

export type HashAlgorithmOptions = Static<typeof HashAlgorithmOptionsSchema>

export const SigningConfigurationSchema = Type.Object(
  {
    encryptionAlgorithmOptions: Type.Intersect([
      EncryptionAlgorithmOptionsSchema,
      Type.Any({
        description: 'The encryption algorithm options that are available for a code signing job.',
      }),
    ]),
    hashAlgorithmOptions: Type.Intersect([
      HashAlgorithmOptionsSchema,
      Type.Any({
        description: 'The hash algorithm options that are available for a code signing job.',
      }),
    ]),
  },
  { ref: 'SigningConfiguration', description: 'The configuration of a code signing operation.' },
)

export type SigningConfiguration = Static<typeof SigningConfigurationSchema>

export const ImageFormatsSchema = Type.Array(ImageFormatSchema, { ref: 'ImageFormats' })

export type ImageFormats = Static<typeof ImageFormatsSchema>

export const SigningImageFormatSchema = Type.Object(
  {
    supportedFormats: Type.Intersect([
      ImageFormatsSchema,
      Type.Any({ description: 'The supported formats of a code signing image.' }),
    ]),
    defaultFormat: Type.Intersect([
      ImageFormatSchema,
      Type.Any({ description: 'The default format of a code signing image.' }),
    ]),
  },
  {
    ref: 'SigningImageFormat',
    description: 'The image format of a code signing platform or profile.',
  },
)

export type SigningImageFormat = Static<typeof SigningImageFormatSchema>

export const MaxSizeInMBSchema = Type.Integer({ ref: 'MaxSizeInMB' })

export type MaxSizeInMB = Static<typeof MaxSizeInMBSchema>

export const BoolSchema = Type.Boolean({ ref: 'bool' })

export type Bool = Static<typeof BoolSchema>

export const GetSigningPlatformResponseSchema = Type.Object(
  {
    platformId: Type.Optional(
      Type.Intersect([
        PlatformIdSchema,
        Type.Any({ description: 'The ID of the target signing platform.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({ description: 'The display name of the target signing platform.' }),
      ]),
    ),
    partner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A list of partner entities that use the target signing platform.',
        }),
      ]),
    ),
    target: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The validation template that is used by the target signing platform.',
        }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        CategorySchema,
        Type.Any({ description: 'The category type of the target signing platform.' }),
      ]),
    ),
    signingConfiguration: Type.Optional(
      Type.Intersect([
        SigningConfigurationSchema,
        Type.Any({
          description: 'A list of configurations applied to the target platform at signing.',
        }),
      ]),
    ),
    signingImageFormat: Type.Optional(
      Type.Intersect([
        SigningImageFormatSchema,
        Type.Any({ description: "The format of the target platform's signing image." }),
      ]),
    ),
    maxSizeInMB: Type.Optional(
      Type.Intersect([
        MaxSizeInMBSchema,
        Type.Any({
          description:
            'The maximum size (in MB) of the payload that can be signed by the target platform.',
        }),
      ]),
    ),
    revocationSupported: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({
          description:
            'A flag indicating whether signatures generated for the signing platform can be revoked.',
        }),
      ]),
    ),
  },
  { ref: 'GetSigningPlatformResponse' },
)

export type GetSigningPlatformResponse = Static<typeof GetSigningPlatformResponseSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 20, maxLength: 2048 })

export type Arn = Static<typeof ArnSchema>

export const SigningProfileRevocationRecordSchema = Type.Object(
  {
    revocationEffectiveFrom: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when revocation becomes effective.' }),
      ]),
    ),
    revokedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the signing profile was revoked.' }),
      ]),
    ),
    revokedBy: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The identity of the revoker.' })]),
    ),
  },
  {
    ref: 'SigningProfileRevocationRecord',
    description: 'Revocation information for a signing profile.',
  },
)

export type SigningProfileRevocationRecord = Static<typeof SigningProfileRevocationRecordSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ValidityTypeSchema = Type.Union(
  [Type.Literal('DAYS'), Type.Literal('MONTHS'), Type.Literal('YEARS')],
  { ref: 'ValidityType' },
)

export type ValidityType = Static<typeof ValidityTypeSchema>

export const SignatureValidityPeriodSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The numerical value of the time unit for signature validity.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ValidityTypeSchema,
        Type.Any({ description: 'The time unit for signature validity.' }),
      ]),
    ),
  },
  { ref: 'SignatureValidityPeriod', description: 'The validity period for a signing job.' },
)

export type SignatureValidityPeriod = Static<typeof SignatureValidityPeriodSchema>

export const SigningProfileStatusSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Canceled'), Type.Literal('Revoked')],
  { ref: 'SigningProfileStatus' },
)

export type SigningProfileStatus = Static<typeof SigningProfileStatusSchema>

export const String2Schema = Type.String({ ref: 'string' })

export type String2 = Static<typeof String2Schema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const GetSigningProfileResponseSchema = Type.Object(
  {
    profileName: Type.Optional(
      Type.Intersect([
        ProfileNameSchema,
        Type.Any({ description: 'The name of the target signing profile.' }),
      ]),
    ),
    profileVersion: Type.Optional(
      Type.Intersect([
        ProfileVersionSchema,
        Type.Any({ description: 'The current version of the signing profile.' }),
      ]),
    ),
    profileVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The signing profile ARN, including the profile version.' }),
      ]),
    ),
    revocationRecord: Type.Optional(SigningProfileRevocationRecordSchema),
    signingMaterial: Type.Optional(
      Type.Intersect([
        SigningMaterialSchema,
        Type.Any({
          description:
            'The ARN of the certificate that the target profile uses for signing operations.',
        }),
      ]),
    ),
    platformId: Type.Optional(
      Type.Intersect([
        PlatformIdSchema,
        Type.Any({
          description: 'The ID of the platform that is used by the target signing profile.',
        }),
      ]),
    ),
    platformDisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            'A human-readable name for the signing platform associated with the signing profile.',
        }),
      ]),
    ),
    signatureValidityPeriod: Type.Optional(SignatureValidityPeriodSchema),
    overrides: Type.Optional(
      Type.Intersect([
        SigningPlatformOverridesSchema,
        Type.Any({
          description:
            'A list of overrides applied by the target signing profile for signing operations.',
        }),
      ]),
    ),
    signingParameters: Type.Optional(
      Type.Intersect([
        SigningParametersSchema,
        Type.Any({
          description:
            'A map of key-value pairs for signing operations that is attached to the target signing profile.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SigningProfileStatusSchema,
        Type.Any({ description: 'The status of the target signing profile.' }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Reason for the status of the target signing profile.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        String2Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the signing profile.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags associated with the signing profile.' }),
      ]),
    ),
  },
  { ref: 'GetSigningProfileResponse' },
)

export type GetSigningProfileResponse = Static<typeof GetSigningProfileResponseSchema>

export const PolicySizeBytesSchema = Type.Integer({ ref: 'PolicySizeBytes' })

export type PolicySizeBytes = Static<typeof PolicySizeBytesSchema>

export const PermissionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'An AWS Signer action permitted as part of cross-account permissions.',
        }),
      ]),
    ),
    principal: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The AWS principal that has been granted a cross-account permission.',
        }),
      ]),
    ),
    statementId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for a cross-account permission statement.' }),
      ]),
    ),
    profileVersion: Type.Optional(
      Type.Intersect([
        ProfileVersionSchema,
        Type.Any({ description: 'The signing profile version that a permission applies to.' }),
      ]),
    ),
  },
  { ref: 'Permission', description: 'A cross-account permission for a signing profile.' },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionsSchema = Type.Array(PermissionSchema, { ref: 'Permissions' })

export type Permissions = Static<typeof PermissionsSchema>

export const ListProfilePermissionsResponseSchema = Type.Object(
  {
    revisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier for the current revision of profile permissions.',
        }),
      ]),
    ),
    policySizeBytes: Type.Optional(
      Type.Intersect([
        PolicySizeBytesSchema,
        Type.Any({
          description: 'Total size of the policy associated with the Signing Profile in bytes.',
        }),
      ]),
    ),
    permissions: Type.Optional(
      Type.Intersect([
        PermissionsSchema,
        Type.Any({ description: 'List of permissions associated with the Signing Profile.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'String for specifying the next set of paginated results.' }),
      ]),
    ),
  },
  { ref: 'ListProfilePermissionsResponse' },
)

export type ListProfilePermissionsResponse = Static<typeof ListProfilePermissionsResponseSchema>

export const SigningJobSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([JobIdSchema, Type.Any({ description: 'The ID of the signing job.' })]),
    ),
    source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description:
            "A <code>Source</code> that contains information about a signing job's code image source.",
        }),
      ]),
    ),
    signedObject: Type.Optional(
      Type.Intersect([
        SignedObjectSchema,
        Type.Any({
          description:
            "A <code>SignedObject</code> structure that contains information about a signing job's signed code image.",
        }),
      ]),
    ),
    signingMaterial: Type.Optional(
      Type.Intersect([
        SigningMaterialSchema,
        Type.Any({
          description:
            'A <code>SigningMaterial</code> object that contains the Amazon Resource Name (ARN) of the certificate used for the signing job.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the signing job was created.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SigningStatusSchema,
        Type.Any({ description: 'The status of the signing job.' }),
      ]),
    ),
    isRevoked: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({ description: 'Indicates whether the signing job is revoked.' }),
      ]),
    ),
    profileName: Type.Optional(
      Type.Intersect([
        ProfileNameSchema,
        Type.Any({ description: 'The name of the signing profile that created a signing job.' }),
      ]),
    ),
    profileVersion: Type.Optional(
      Type.Intersect([
        ProfileVersionSchema,
        Type.Any({ description: 'The version of the signing profile that created a signing job.' }),
      ]),
    ),
    platformId: Type.Optional(
      Type.Intersect([
        PlatformIdSchema,
        Type.Any({ description: 'The unique identifier for a signing platform.' }),
      ]),
    ),
    platformDisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({ description: 'The name of a signing platform.' }),
      ]),
    ),
    signatureExpiresAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the signature of a signing job expires.' }),
      ]),
    ),
    jobOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The AWS account ID of the job owner.' }),
      ]),
    ),
    jobInvoker: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The AWS account ID of the job invoker.' }),
      ]),
    ),
  },
  { ref: 'SigningJob', description: 'Contains information about a signing job.' },
)

export type SigningJob = Static<typeof SigningJobSchema>

export const SigningJobsSchema = Type.Array(SigningJobSchema, { ref: 'SigningJobs' })

export type SigningJobs = Static<typeof SigningJobsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListSigningJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Intersect([
        SigningJobsSchema,
        Type.Any({ description: 'A list of your signing jobs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'String for specifying the next set of paginated results.' }),
      ]),
    ),
  },
  { ref: 'ListSigningJobsResponse' },
)

export type ListSigningJobsResponse = Static<typeof ListSigningJobsResponseSchema>

export const SigningPlatformSchema = Type.Object(
  {
    platformId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a code signing; platform.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The display name of a code signing platform.' }),
      ]),
    ),
    partner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Any partner entities linked to a code signing platform.' }),
      ]),
    ),
    target: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The types of targets that can be signed by a code signing platform.',
        }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        CategorySchema,
        Type.Any({ description: 'The category of a code signing platform.' }),
      ]),
    ),
    signingConfiguration: Type.Optional(
      Type.Intersect([
        SigningConfigurationSchema,
        Type.Any({
          description:
            'The configuration of a code signing platform. This includes the designated hash algorithm and encryption algorithm of a signing platform.',
        }),
      ]),
    ),
    signingImageFormat: Type.Optional(SigningImageFormatSchema),
    maxSizeInMB: Type.Optional(
      Type.Intersect([
        MaxSizeInMBSchema,
        Type.Any({
          description:
            'The maximum size (in MB) of code that can be signed by a code signing platform.',
        }),
      ]),
    ),
    revocationSupported: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({ description: 'Indicates whether revocation is supported for the platform.' }),
      ]),
    ),
  },
  {
    ref: 'SigningPlatform',
    description:
      'Contains information about the signing configurations and parameters that are used to perform a code signing job.',
  },
)

export type SigningPlatform = Static<typeof SigningPlatformSchema>

export const SigningPlatformsSchema = Type.Array(SigningPlatformSchema, { ref: 'SigningPlatforms' })

export type SigningPlatforms = Static<typeof SigningPlatformsSchema>

export const ListSigningPlatformsResponseSchema = Type.Object(
  {
    platforms: Type.Optional(
      Type.Intersect([
        SigningPlatformsSchema,
        Type.Any({ description: 'A list of all platforms that match the request parameters.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Value for specifying the next set of paginated results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListSigningPlatformsResponse' },
)

export type ListSigningPlatformsResponse = Static<typeof ListSigningPlatformsResponseSchema>

export const SigningProfileSchema = Type.Object(
  {
    profileName: Type.Optional(
      Type.Intersect([
        ProfileNameSchema,
        Type.Any({ description: 'The name of the signing profile.' }),
      ]),
    ),
    profileVersion: Type.Optional(
      Type.Intersect([
        ProfileVersionSchema,
        Type.Any({ description: 'The version of a signing profile.' }),
      ]),
    ),
    profileVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of a signing profile, including the profile version.' }),
      ]),
    ),
    signingMaterial: Type.Optional(
      Type.Intersect([
        SigningMaterialSchema,
        Type.Any({
          description: 'The ACM certificate that is available for use by a signing profile.',
        }),
      ]),
    ),
    signatureValidityPeriod: Type.Optional(
      Type.Intersect([
        SignatureValidityPeriodSchema,
        Type.Any({
          description: 'The validity period for a signing job created using this signing profile.',
        }),
      ]),
    ),
    platformId: Type.Optional(
      Type.Intersect([
        PlatformIdSchema,
        Type.Any({
          description: 'The ID of a platform that is available for use by a signing profile.',
        }),
      ]),
    ),
    platformDisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({ description: 'The name of the signing platform.' }),
      ]),
    ),
    signingParameters: Type.Optional(
      Type.Intersect([
        SigningParametersSchema,
        Type.Any({
          description: 'The parameters that are available for use by a code signing user.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SigningProfileStatusSchema,
        Type.Any({ description: 'The status of a code signing profile.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        String2Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the signing profile.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags associated with the signing profile.' }),
      ]),
    ),
  },
  {
    ref: 'SigningProfile',
    description:
      'Contains information about the ACM certificates and code signing configuration parameters that can be used by a given code signing user.',
  },
)

export type SigningProfile = Static<typeof SigningProfileSchema>

export const SigningProfilesSchema = Type.Array(SigningProfileSchema, { ref: 'SigningProfiles' })

export type SigningProfiles = Static<typeof SigningProfilesSchema>

export const ListSigningProfilesResponseSchema = Type.Object(
  {
    profiles: Type.Optional(
      Type.Intersect([
        SigningProfilesSchema,
        Type.Any({
          description:
            'A list of profiles that are available in the AWS account. This includes profiles with the status of <code>CANCELED</code> if the <code>includeCanceled</code> parameter is set to <code>true</code>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'Value for specifying the next set of paginated results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListSigningProfilesResponse' },
)

export type ListSigningProfilesResponse = Static<typeof ListSigningProfilesResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags associated with the signing profile.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const PutSigningProfileResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        String2Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the signing profile created.' }),
      ]),
    ),
    profileVersion: Type.Optional(
      Type.Intersect([
        ProfileVersionSchema,
        Type.Any({ description: 'The version of the signing profile being created.' }),
      ]),
    ),
    profileVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The signing profile ARN, including the profile version.' }),
      ]),
    ),
  },
  { ref: 'PutSigningProfileResponse' },
)

export type PutSigningProfileResponse = Static<typeof PutSigningProfileResponseSchema>

export const RemoveProfilePermissionResponseSchema = Type.Object(
  {
    revisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'An identifier for the current revision of the profile permissions.',
        }),
      ]),
    ),
  },
  { ref: 'RemoveProfilePermissionResponse' },
)

export type RemoveProfilePermissionResponse = Static<typeof RemoveProfilePermissionResponseSchema>

export const StartSigningJobResponseSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([JobIdSchema, Type.Any({ description: 'The ID of your signing job.' })]),
    ),
    jobOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The AWS account ID of the signing job owner.' }),
      ]),
    ),
  },
  { ref: 'StartSigningJobResponse' },
)

export type StartSigningJobResponse = Static<typeof StartSigningJobResponseSchema>

export const PrefixSchema = Type.String({ ref: 'Prefix' })

export type Prefix = Static<typeof PrefixSchema>

export const S3DestinationSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.Intersect([BucketNameSchema, Type.Any({ description: 'Name of the S3 bucket.' })]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'An Amazon S3 prefix that you can use to limit responses to those that begin with the specified prefix.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Destination',
    description:
      'The name and prefix of the S3 bucket where code signing saves your signed objects.',
  },
)

export type S3Destination = Static<typeof S3DestinationSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const AddProfilePermissionRequestSchema = Type.Object(
  {
    profileVersion: Type.Optional(
      Type.Intersect([
        ProfileVersionSchema,
        Type.Any({ description: 'The version of the signing profile.' }),
      ]),
    ),
    action: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The AWS Signer action permitted as part of cross-account permissions.',
      }),
    ]),
    principal: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
      }),
    ]),
    revisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the current profile revision.' }),
      ]),
    ),
    statementId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A unique identifier for the cross-account permission statement.' }),
    ]),
  },
  { ref: 'AddProfilePermissionRequest' },
)

export type AddProfilePermissionRequest = Static<typeof AddProfilePermissionRequestSchema>

export const CancelSigningProfileRequestSchema = Type.Object(
  {},
  { ref: 'CancelSigningProfileRequest' },
)

export type CancelSigningProfileRequest = Static<typeof CancelSigningProfileRequestSchema>

export const ClientRequestTokenSchema = Type.String({ ref: 'ClientRequestToken' })

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const DescribeSigningJobRequestSchema = Type.Object({}, { ref: 'DescribeSigningJobRequest' })

export type DescribeSigningJobRequest = Static<typeof DescribeSigningJobRequestSchema>

export const DestinationSchema = Type.Object(
  {
    s3: Type.Optional(
      Type.Intersect([
        S3DestinationSchema,
        Type.Any({ description: 'The <code>S3Destination</code> object.' }),
      ]),
    ),
  },
  {
    ref: 'Destination',
    description:
      'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const GetSigningPlatformRequestSchema = Type.Object({}, { ref: 'GetSigningPlatformRequest' })

export type GetSigningPlatformRequest = Static<typeof GetSigningPlatformRequestSchema>

export const GetSigningProfileRequestSchema = Type.Object({}, { ref: 'GetSigningProfileRequest' })

export type GetSigningProfileRequest = Static<typeof GetSigningProfileRequestSchema>

export const ListProfilePermissionsRequestSchema = Type.Object(
  {},
  { ref: 'ListProfilePermissionsRequest' },
)

export type ListProfilePermissionsRequest = Static<typeof ListProfilePermissionsRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 25 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListSigningJobsRequestSchema = Type.Object({}, { ref: 'ListSigningJobsRequest' })

export type ListSigningJobsRequest = Static<typeof ListSigningJobsRequestSchema>

export const ListSigningPlatformsRequestSchema = Type.Object(
  {},
  { ref: 'ListSigningPlatformsRequest' },
)

export type ListSigningPlatformsRequest = Static<typeof ListSigningPlatformsRequestSchema>

export const StatusesSchema = Type.Array(SigningProfileStatusSchema, { ref: 'Statuses' })

export type Statuses = Static<typeof StatusesSchema>

export const ListSigningProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListSigningProfilesRequest' },
)

export type ListSigningProfilesRequest = Static<typeof ListSigningProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutSigningProfileRequestSchema = Type.Object(
  {
    signingMaterial: Type.Optional(
      Type.Intersect([
        SigningMaterialSchema,
        Type.Any({
          description:
            'The AWS Certificate Manager certificate that will be used to sign code with the new signing profile.',
        }),
      ]),
    ),
    signatureValidityPeriod: Type.Optional(
      Type.Intersect([
        SignatureValidityPeriodSchema,
        Type.Any({
          description:
            'The default validity period override for any signature generated using this signing profile. If unspecified, the default is 135 months.',
        }),
      ]),
    ),
    platformId: Type.Intersect([
      PlatformIdSchema,
      Type.Any({ description: 'The ID of the signing platform to be created.' }),
    ]),
    overrides: Type.Optional(
      Type.Intersect([
        SigningPlatformOverridesSchema,
        Type.Any({
          description:
            'A subfield of <code>platform</code>. This specifies any different configuration options that you want to apply to the chosen platform (such as a different <code>hash-algorithm</code> or <code>signing-algorithm</code>).',
        }),
      ]),
    ),
    signingParameters: Type.Optional(
      Type.Intersect([
        SigningParametersSchema,
        Type.Any({
          description:
            'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'Tags to be associated with the signing profile that is being created.',
        }),
      ]),
    ),
  },
  { ref: 'PutSigningProfileRequest' },
)

export type PutSigningProfileRequest = Static<typeof PutSigningProfileRequestSchema>

export const RemoveProfilePermissionRequestSchema = Type.Object(
  {},
  { ref: 'RemoveProfilePermissionRequest' },
)

export type RemoveProfilePermissionRequest = Static<typeof RemoveProfilePermissionRequestSchema>

export const RevocationReasonStringSchema = Type.String({
  ref: 'RevocationReasonString',
  minLength: 1,
  maxLength: 500,
})

export type RevocationReasonString = Static<typeof RevocationReasonStringSchema>

export const RevokeSignatureRequestSchema = Type.Object(
  {
    jobOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'AWS account ID of the job owner.' }),
      ]),
    ),
    reason: Type.Intersect([
      RevocationReasonStringSchema,
      Type.Any({ description: 'The reason for revoking the signing job.' }),
    ]),
  },
  { ref: 'RevokeSignatureRequest' },
)

export type RevokeSignatureRequest = Static<typeof RevokeSignatureRequestSchema>

export const RevokeSigningProfileRequestSchema = Type.Object(
  {
    profileVersion: Type.Intersect([
      ProfileVersionSchema,
      Type.Any({ description: 'The version of the signing profile to be revoked.' }),
    ]),
    reason: Type.Intersect([
      RevocationReasonStringSchema,
      Type.Any({ description: 'The reason for revoking a signing profile.' }),
    ]),
    effectiveTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
      }),
    ]),
  },
  { ref: 'RevokeSigningProfileRequest' },
)

export type RevokeSigningProfileRequest = Static<typeof RevokeSigningProfileRequestSchema>

export const SigningParameterKeySchema = Type.String({ ref: 'SigningParameterKey' })

export type SigningParameterKey = Static<typeof SigningParameterKeySchema>

export const StartSigningJobRequestSchema = Type.Object(
  {
    source: Type.Intersect([
      SourceSchema,
      Type.Any({
        description:
          'The S3 bucket that contains the object to sign or a BLOB that contains your raw code.',
      }),
    ]),
    destination: Type.Intersect([
      DestinationSchema,
      Type.Any({
        description:
          'The S3 bucket in which to save your signed object. The destination contains the name of your bucket and an optional prefix.',
      }),
    ]),
    profileName: Type.Intersect([
      ProfileNameSchema,
      Type.Any({ description: 'The name of the signing profile.' }),
    ]),
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
      }),
    ]),
    profileOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The AWS account ID of the signing profile owner.' }),
      ]),
    ),
  },
  { ref: 'StartSigningJobRequest' },
)

export type StartSigningJobRequest = Static<typeof StartSigningJobRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'One or more tags to be associated with the signing profile.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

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
