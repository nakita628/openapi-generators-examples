import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const AddProfilePermissionResponseSchema = v.partial(
  v.object({
    revisionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique identifier for the current profile revision.')),
    ]),
  }),
)

export type AddProfilePermissionResponse = v.InferOutput<typeof AddProfilePermissionResponseSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ServiceLimitExceededExceptionSchema = v.any()

export type ServiceLimitExceededException = v.InferOutput<
  typeof ServiceLimitExceededExceptionSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const InternalServiceErrorExceptionSchema = v.any()

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const JobIdSchema = v.string()

export type JobId = v.InferOutput<typeof JobIdSchema>

export const BucketNameSchema = v.string()

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const KeySchema = v.string()

export type Key = v.InferOutput<typeof KeySchema>

export const VersionSchema = v.string()

export type Version = v.InferOutput<typeof VersionSchema>

export const S3SourceSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description('Name of the S3 bucket.')),
    ]),
    key: v.intersect([
      KeySchema,
      v.pipe(
        v.any(),
        v.description('Key name of the bucket object that contains your unsigned code.'),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description('Version of your source image in your version enabled S3 bucket.'),
      ),
    ]),
  }),
  v.description('Information about the S3 bucket where you saved your unsigned code.'),
)

export type S3Source = v.InferOutput<typeof S3SourceSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      s3: v.intersect([
        S3SourceSchema,
        v.pipe(v.any(), v.description('The <code>S3Source</code> object.')),
      ]),
    }),
  ),
  v.description(
    'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
  ),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const CertificateArnSchema = v.string()

export type CertificateArn = v.InferOutput<typeof CertificateArnSchema>

export const SigningMaterialSchema = v.pipe(
  v.object({
    certificateArn: v.intersect([
      CertificateArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
        ),
      ),
    ]),
  }),
  v.description('The ACM certificate that is used to sign your code.'),
)

export type SigningMaterial = v.InferOutput<typeof SigningMaterialSchema>

export const PlatformIdSchema = v.string()

export type PlatformId = v.InferOutput<typeof PlatformIdSchema>

export const DisplayNameSchema = v.string()

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const ProfileNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_]{2,}/),
  v.minCodePoints(2),
  v.maxCodePoints(64),
)

export type ProfileName = v.InferOutput<typeof ProfileNameSchema>

export const ProfileVersionSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]{10}$/),
  v.codePoints(10),
)

export type ProfileVersion = v.InferOutput<typeof ProfileVersionSchema>

export const EncryptionAlgorithmSchema = v.picklist(['RSA', 'ECDSA'])

export type EncryptionAlgorithm = v.InferOutput<typeof EncryptionAlgorithmSchema>

export const HashAlgorithmSchema = v.picklist(['SHA1', 'SHA256'])

export type HashAlgorithm = v.InferOutput<typeof HashAlgorithmSchema>

export const SigningConfigurationOverridesSchema = v.pipe(
  v.partial(
    v.object({
      encryptionAlgorithm: v.intersect([
        EncryptionAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            'A specified override of the default encryption algorithm that is used in a code signing job.',
          ),
        ),
      ]),
      hashAlgorithm: v.intersect([
        HashAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            'A specified override of the default hash algorithm that is used in a code signing job.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
  ),
)

export type SigningConfigurationOverrides = v.InferOutput<
  typeof SigningConfigurationOverridesSchema
>

export const ImageFormatSchema = v.picklist(['JSON', 'JSONEmbedded', 'JSONDetached'])

export type ImageFormat = v.InferOutput<typeof ImageFormatSchema>

export const SigningPlatformOverridesSchema = v.pipe(
  v.partial(
    v.object({
      signingConfiguration: v.intersect([
        SigningConfigurationOverridesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
          ),
        ),
      ]),
      signingImageFormat: v.intersect([
        ImageFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Any overrides that are applied to the signing configuration of a code signing platform.',
  ),
)

export type SigningPlatformOverrides = v.InferOutput<typeof SigningPlatformOverridesSchema>

export const SigningParameterValueSchema = v.string()

export type SigningParameterValue = v.InferOutput<typeof SigningParameterValueSchema>

export const SigningParametersSchema = v.record(v.string(), SigningParameterValueSchema)

export type SigningParameters = v.InferOutput<typeof SigningParametersSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const RequestedBySchema = v.string()

export type RequestedBy = v.InferOutput<typeof RequestedBySchema>

export const SigningStatusSchema = v.picklist(['InProgress', 'Failed', 'Succeeded'])

export type SigningStatus = v.InferOutput<typeof SigningStatusSchema>

export const StatusReasonSchema = v.string()

export type StatusReason = v.InferOutput<typeof StatusReasonSchema>

export const SigningJobRevocationRecordSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A caller-supplied reason for revocation.')),
      ]),
      revokedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time of revocation.')),
      ]),
      revokedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identity of the revoker.')),
      ]),
    }),
  ),
  v.description('Revocation information for a signing job.'),
)

export type SigningJobRevocationRecord = v.InferOutput<typeof SigningJobRevocationRecordSchema>

export const S3SignedObjectSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description('Name of the S3 bucket.')),
      ]),
      key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description('Key name that uniquely identifies a signed code image in your bucket.'),
        ),
      ]),
    }),
  ),
  v.description('The S3 bucket name and key where code signing saved your signed code image.'),
)

export type S3SignedObject = v.InferOutput<typeof S3SignedObjectSchema>

export const SignedObjectSchema = v.pipe(
  v.partial(
    v.object({
      s3: v.intersect([
        S3SignedObjectSchema,
        v.pipe(v.any(), v.description('The <code>S3SignedObject</code>.')),
      ]),
    }),
  ),
  v.description(
    'Points to an <code>S3SignedObject</code> object that contains information about your signed code image.',
  ),
)

export type SignedObject = v.InferOutput<typeof SignedObjectSchema>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const DescribeSigningJobResponseSchema = v.partial(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The ID of the signing job on output.')),
    ]),
    source: v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description('The object that contains the name of your S3 bucket or your raw code.'),
      ),
    ]),
    signingMaterial: v.intersect([
      SigningMaterialSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of your code signing certificate.'),
      ),
    ]),
    platformId: v.intersect([
      PlatformIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The microcontroller platform to which your signed code image will be distributed.',
        ),
      ),
    ]),
    platformDisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A human-readable name for the signing platform associated with the signing job.',
        ),
      ),
    ]),
    profileName: v.intersect([
      ProfileNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the profile that initiated the signing operation.'),
      ),
    ]),
    profileVersion: v.intersect([
      ProfileVersionSchema,
      v.pipe(
        v.any(),
        v.description('The version of the signing profile used to initiate the signing job.'),
      ),
    ]),
    overrides: v.intersect([
      SigningPlatformOverridesSchema,
      v.pipe(
        v.any(),
        v.description('A list of any overrides that were applied to the signing operation.'),
      ),
    ]),
    signingParameters: v.intersect([
      SigningParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Map of user-assigned key-value pairs used during signing. These values contain any information that you specified for use in your signing job. ',
        ),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Date and time that the signing job was created.')),
    ]),
    completedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Date and time that the signing job was completed.')),
    ]),
    signatureExpiresAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Thr expiration timestamp for the signature generated by the signing job.'),
      ),
    ]),
    requestedBy: v.intersect([
      RequestedBySchema,
      v.pipe(v.any(), v.description('The IAM principal that requested the signing job.')),
    ]),
    status: v.intersect([
      SigningStatusSchema,
      v.pipe(v.any(), v.description('Status of the signing job.')),
    ]),
    statusReason: v.intersect([
      StatusReasonSchema,
      v.pipe(v.any(), v.description('String value that contains the status reason.')),
    ]),
    revocationRecord: v.intersect([
      SigningJobRevocationRecordSchema,
      v.pipe(
        v.any(),
        v.description(
          'A revocation record if the signature generated by the signing job has been revoked. Contains a timestamp and the ID of the IAM entity that revoked the signature.',
        ),
      ),
    ]),
    signedObject: v.intersect([
      SignedObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the S3 bucket where the signed code image is saved by code signing.',
        ),
      ),
    ]),
    jobOwner: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The AWS account ID of the job owner.')),
    ]),
    jobInvoker: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The IAM entity that initiated the signing job.')),
    ]),
  }),
)

export type DescribeSigningJobResponse = v.InferOutput<typeof DescribeSigningJobResponseSchema>

export const CategorySchema = v.literal('AWSIoT')

export type Category = v.InferOutput<typeof CategorySchema>

export const EncryptionAlgorithmsSchema = v.array(EncryptionAlgorithmSchema)

export type EncryptionAlgorithms = v.InferOutput<typeof EncryptionAlgorithmsSchema>

export const EncryptionAlgorithmOptionsSchema = v.pipe(
  v.object({
    allowedValues: v.intersect([
      EncryptionAlgorithmsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The set of accepted encryption algorithms that are allowed in a code signing job.',
        ),
      ),
    ]),
    defaultValue: v.intersect([
      EncryptionAlgorithmSchema,
      v.pipe(
        v.any(),
        v.description('The default encryption algorithm that is used by a code signing job.'),
      ),
    ]),
  }),
  v.description('The encryption algorithm options that are available to a code signing job.'),
)

export type EncryptionAlgorithmOptions = v.InferOutput<typeof EncryptionAlgorithmOptionsSchema>

export const HashAlgorithmsSchema = v.array(HashAlgorithmSchema)

export type HashAlgorithms = v.InferOutput<typeof HashAlgorithmsSchema>

export const HashAlgorithmOptionsSchema = v.pipe(
  v.object({
    allowedValues: v.intersect([
      HashAlgorithmsSchema,
      v.pipe(
        v.any(),
        v.description('The set of accepted hash algorithms allowed in a code signing job.'),
      ),
    ]),
    defaultValue: v.intersect([
      HashAlgorithmSchema,
      v.pipe(
        v.any(),
        v.description('The default hash algorithm that is used in a code signing job.'),
      ),
    ]),
  }),
  v.description('The hash algorithms that are available to a code signing job.'),
)

export type HashAlgorithmOptions = v.InferOutput<typeof HashAlgorithmOptionsSchema>

export const SigningConfigurationSchema = v.pipe(
  v.object({
    encryptionAlgorithmOptions: v.intersect([
      EncryptionAlgorithmOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The encryption algorithm options that are available for a code signing job.',
        ),
      ),
    ]),
    hashAlgorithmOptions: v.intersect([
      HashAlgorithmOptionsSchema,
      v.pipe(
        v.any(),
        v.description('The hash algorithm options that are available for a code signing job.'),
      ),
    ]),
  }),
  v.description('The configuration of a code signing operation.'),
)

export type SigningConfiguration = v.InferOutput<typeof SigningConfigurationSchema>

export const ImageFormatsSchema = v.array(ImageFormatSchema)

export type ImageFormats = v.InferOutput<typeof ImageFormatsSchema>

export const SigningImageFormatSchema = v.pipe(
  v.object({
    supportedFormats: v.intersect([
      ImageFormatsSchema,
      v.pipe(v.any(), v.description('The supported formats of a code signing image.')),
    ]),
    defaultFormat: v.intersect([
      ImageFormatSchema,
      v.pipe(v.any(), v.description('The default format of a code signing image.')),
    ]),
  }),
  v.description('The image format of a code signing platform or profile.'),
)

export type SigningImageFormat = v.InferOutput<typeof SigningImageFormatSchema>

export const MaxSizeInMBSchema = v.pipe(v.number(), v.integer())

export type MaxSizeInMB = v.InferOutput<typeof MaxSizeInMBSchema>

export const BoolSchema = v.boolean()

export type Bool = v.InferOutput<typeof BoolSchema>

export const GetSigningPlatformResponseSchema = v.partial(
  v.object({
    platformId: v.intersect([
      PlatformIdSchema,
      v.pipe(v.any(), v.description('The ID of the target signing platform.')),
    ]),
    displayName: v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The display name of the target signing platform.')),
    ]),
    partner: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A list of partner entities that use the target signing platform.'),
      ),
    ]),
    target: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The validation template that is used by the target signing platform.'),
      ),
    ]),
    category: v.intersect([
      CategorySchema,
      v.pipe(v.any(), v.description('The category type of the target signing platform.')),
    ]),
    signingConfiguration: v.intersect([
      SigningConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('A list of configurations applied to the target platform at signing.'),
      ),
    ]),
    signingImageFormat: v.intersect([
      SigningImageFormatSchema,
      v.pipe(v.any(), v.description("The format of the target platform's signing image.")),
    ]),
    maxSizeInMB: v.intersect([
      MaxSizeInMBSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum size (in MB) of the payload that can be signed by the target platform.',
        ),
      ),
    ]),
    revocationSupported: v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag indicating whether signatures generated for the signing platform can be revoked.',
        ),
      ),
    ]),
  }),
)

export type GetSigningPlatformResponse = v.InferOutput<typeof GetSigningPlatformResponseSchema>

export const ArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type Arn = v.InferOutput<typeof ArnSchema>

export const SigningProfileRevocationRecordSchema = v.pipe(
  v.partial(
    v.object({
      revocationEffectiveFrom: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when revocation becomes effective.')),
      ]),
      revokedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the signing profile was revoked.')),
      ]),
      revokedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identity of the revoker.')),
      ]),
    }),
  ),
  v.description('Revocation information for a signing profile.'),
)

export type SigningProfileRevocationRecord = v.InferOutput<
  typeof SigningProfileRevocationRecordSchema
>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ValidityTypeSchema = v.picklist(['DAYS', 'MONTHS', 'YEARS'])

export type ValidityType = v.InferOutput<typeof ValidityTypeSchema>

export const SignatureValidityPeriodSchema = v.pipe(
  v.partial(
    v.object({
      value: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The numerical value of the time unit for signature validity.'),
        ),
      ]),
      type: v.intersect([
        ValidityTypeSchema,
        v.pipe(v.any(), v.description('The time unit for signature validity.')),
      ]),
    }),
  ),
  v.description('The validity period for a signing job.'),
)

export type SignatureValidityPeriod = v.InferOutput<typeof SignatureValidityPeriodSchema>

export const SigningProfileStatusSchema = v.picklist(['Active', 'Canceled', 'Revoked'])

export type SigningProfileStatus = v.InferOutput<typeof SigningProfileStatusSchema>

export const String2Schema = v.string()

export type String2 = v.InferOutput<typeof String2Schema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const GetSigningProfileResponseSchema = v.partial(
  v.object({
    profileName: v.intersect([
      ProfileNameSchema,
      v.pipe(v.any(), v.description('The name of the target signing profile.')),
    ]),
    profileVersion: v.intersect([
      ProfileVersionSchema,
      v.pipe(v.any(), v.description('The current version of the signing profile.')),
    ]),
    profileVersionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The signing profile ARN, including the profile version.')),
    ]),
    revocationRecord: SigningProfileRevocationRecordSchema,
    signingMaterial: v.intersect([
      SigningMaterialSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the certificate that the target profile uses for signing operations.',
        ),
      ),
    ]),
    platformId: v.intersect([
      PlatformIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the platform that is used by the target signing profile.'),
      ),
    ]),
    platformDisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A human-readable name for the signing platform associated with the signing profile.',
        ),
      ),
    ]),
    signatureValidityPeriod: SignatureValidityPeriodSchema,
    overrides: v.intersect([
      SigningPlatformOverridesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of overrides applied by the target signing profile for signing operations.',
        ),
      ),
    ]),
    signingParameters: v.intersect([
      SigningParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of key-value pairs for signing operations that is attached to the target signing profile.',
        ),
      ),
    ]),
    status: v.intersect([
      SigningProfileStatusSchema,
      v.pipe(v.any(), v.description('The status of the target signing profile.')),
    ]),
    statusReason: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Reason for the status of the target signing profile.')),
    ]),
    arn: v.intersect([
      String2Schema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the signing profile.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('A list of tags associated with the signing profile.')),
    ]),
  }),
)

export type GetSigningProfileResponse = v.InferOutput<typeof GetSigningProfileResponseSchema>

export const PolicySizeBytesSchema = v.pipe(v.number(), v.integer())

export type PolicySizeBytes = v.InferOutput<typeof PolicySizeBytesSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      action: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('An AWS Signer action permitted as part of cross-account permissions.'),
        ),
      ]),
      principal: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The AWS principal that has been granted a cross-account permission.'),
        ),
      ]),
      statementId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for a cross-account permission statement.'),
        ),
      ]),
      profileVersion: v.intersect([
        ProfileVersionSchema,
        v.pipe(v.any(), v.description('The signing profile version that a permission applies to.')),
      ]),
    }),
  ),
  v.description('A cross-account permission for a signing profile.'),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionsSchema = v.array(PermissionSchema)

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const ListProfilePermissionsResponseSchema = v.partial(
  v.object({
    revisionId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the current revision of profile permissions.'),
      ),
    ]),
    policySizeBytes: v.intersect([
      PolicySizeBytesSchema,
      v.pipe(
        v.any(),
        v.description('Total size of the policy associated with the Signing Profile in bytes.'),
      ),
    ]),
    permissions: v.intersect([
      PermissionsSchema,
      v.pipe(v.any(), v.description('List of permissions associated with the Signing Profile.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('String for specifying the next set of paginated results.')),
    ]),
  }),
)

export type ListProfilePermissionsResponse = v.InferOutput<
  typeof ListProfilePermissionsResponseSchema
>

export const SigningJobSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The ID of the signing job.')),
      ]),
      source: v.intersect([
        SourceSchema,
        v.pipe(
          v.any(),
          v.description(
            "A <code>Source</code> that contains information about a signing job's code image source.",
          ),
        ),
      ]),
      signedObject: v.intersect([
        SignedObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            "A <code>SignedObject</code> structure that contains information about a signing job's signed code image.",
          ),
        ),
      ]),
      signingMaterial: v.intersect([
        SigningMaterialSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>SigningMaterial</code> object that contains the Amazon Resource Name (ARN) of the certificate used for the signing job.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the signing job was created.')),
      ]),
      status: v.intersect([
        SigningStatusSchema,
        v.pipe(v.any(), v.description('The status of the signing job.')),
      ]),
      isRevoked: v.intersect([
        BoolSchema,
        v.pipe(v.any(), v.description('Indicates whether the signing job is revoked.')),
      ]),
      profileName: v.intersect([
        ProfileNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the signing profile that created a signing job.'),
        ),
      ]),
      profileVersion: v.intersect([
        ProfileVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the signing profile that created a signing job.'),
        ),
      ]),
      platformId: v.intersect([
        PlatformIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for a signing platform.')),
      ]),
      platformDisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The name of a signing platform.')),
      ]),
      signatureExpiresAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the signature of a signing job expires.')),
      ]),
      jobOwner: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The AWS account ID of the job owner.')),
      ]),
      jobInvoker: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The AWS account ID of the job invoker.')),
      ]),
    }),
  ),
  v.description('Contains information about a signing job.'),
)

export type SigningJob = v.InferOutput<typeof SigningJobSchema>

export const SigningJobsSchema = v.array(SigningJobSchema)

export type SigningJobs = v.InferOutput<typeof SigningJobsSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListSigningJobsResponseSchema = v.partial(
  v.object({
    jobs: v.intersect([
      SigningJobsSchema,
      v.pipe(v.any(), v.description('A list of your signing jobs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('String for specifying the next set of paginated results.')),
    ]),
  }),
)

export type ListSigningJobsResponse = v.InferOutput<typeof ListSigningJobsResponseSchema>

export const SigningPlatformSchema = v.pipe(
  v.partial(
    v.object({
      platformId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of a code signing; platform.')),
      ]),
      displayName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The display name of a code signing platform.')),
      ]),
      partner: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Any partner entities linked to a code signing platform.')),
      ]),
      target: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The types of targets that can be signed by a code signing platform.'),
        ),
      ]),
      category: v.intersect([
        CategorySchema,
        v.pipe(v.any(), v.description('The category of a code signing platform.')),
      ]),
      signingConfiguration: v.intersect([
        SigningConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of a code signing platform. This includes the designated hash algorithm and encryption algorithm of a signing platform.',
          ),
        ),
      ]),
      signingImageFormat: SigningImageFormatSchema,
      maxSizeInMB: v.intersect([
        MaxSizeInMBSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum size (in MB) of code that can be signed by a code signing platform.',
          ),
        ),
      ]),
      revocationSupported: v.intersect([
        BoolSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether revocation is supported for the platform.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the signing configurations and parameters that are used to perform a code signing job.',
  ),
)

export type SigningPlatform = v.InferOutput<typeof SigningPlatformSchema>

export const SigningPlatformsSchema = v.array(SigningPlatformSchema)

export type SigningPlatforms = v.InferOutput<typeof SigningPlatformsSchema>

export const ListSigningPlatformsResponseSchema = v.partial(
  v.object({
    platforms: v.intersect([
      SigningPlatformsSchema,
      v.pipe(v.any(), v.description('A list of all platforms that match the request parameters.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Value for specifying the next set of paginated results to return.'),
      ),
    ]),
  }),
)

export type ListSigningPlatformsResponse = v.InferOutput<typeof ListSigningPlatformsResponseSchema>

export const SigningProfileSchema = v.pipe(
  v.partial(
    v.object({
      profileName: v.intersect([
        ProfileNameSchema,
        v.pipe(v.any(), v.description('The name of the signing profile.')),
      ]),
      profileVersion: v.intersect([
        ProfileVersionSchema,
        v.pipe(v.any(), v.description('The version of a signing profile.')),
      ]),
      profileVersionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of a signing profile, including the profile version.'),
        ),
      ]),
      signingMaterial: v.intersect([
        SigningMaterialSchema,
        v.pipe(
          v.any(),
          v.description('The ACM certificate that is available for use by a signing profile.'),
        ),
      ]),
      signatureValidityPeriod: v.intersect([
        SignatureValidityPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The validity period for a signing job created using this signing profile.',
          ),
        ),
      ]),
      platformId: v.intersect([
        PlatformIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a platform that is available for use by a signing profile.'),
        ),
      ]),
      platformDisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The name of the signing platform.')),
      ]),
      signingParameters: v.intersect([
        SigningParametersSchema,
        v.pipe(
          v.any(),
          v.description('The parameters that are available for use by a code signing user.'),
        ),
      ]),
      status: v.intersect([
        SigningProfileStatusSchema,
        v.pipe(v.any(), v.description('The status of a code signing profile.')),
      ]),
      arn: v.intersect([
        String2Schema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the signing profile.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('A list of tags associated with the signing profile.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about the ACM certificates and code signing configuration parameters that can be used by a given code signing user.',
  ),
)

export type SigningProfile = v.InferOutput<typeof SigningProfileSchema>

export const SigningProfilesSchema = v.array(SigningProfileSchema)

export type SigningProfiles = v.InferOutput<typeof SigningProfilesSchema>

export const ListSigningProfilesResponseSchema = v.partial(
  v.object({
    profiles: v.intersect([
      SigningProfilesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of profiles that are available in the AWS account. This includes profiles with the status of <code>CANCELED</code> if the <code>includeCanceled</code> parameter is set to <code>true</code>.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('Value for specifying the next set of paginated results to return.'),
      ),
    ]),
  }),
)

export type ListSigningProfilesResponse = v.InferOutput<typeof ListSigningProfilesResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('A list of tags associated with the signing profile.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const PutSigningProfileResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      String2Schema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the signing profile created.'),
      ),
    ]),
    profileVersion: v.intersect([
      ProfileVersionSchema,
      v.pipe(v.any(), v.description('The version of the signing profile being created.')),
    ]),
    profileVersionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The signing profile ARN, including the profile version.')),
    ]),
  }),
)

export type PutSigningProfileResponse = v.InferOutput<typeof PutSigningProfileResponseSchema>

export const RemoveProfilePermissionResponseSchema = v.partial(
  v.object({
    revisionId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('An identifier for the current revision of the profile permissions.'),
      ),
    ]),
  }),
)

export type RemoveProfilePermissionResponse = v.InferOutput<
  typeof RemoveProfilePermissionResponseSchema
>

export const StartSigningJobResponseSchema = v.partial(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The ID of your signing job.')),
    ]),
    jobOwner: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The AWS account ID of the signing job owner.')),
    ]),
  }),
)

export type StartSigningJobResponse = v.InferOutput<typeof StartSigningJobResponseSchema>

export const PrefixSchema = v.string()

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const S3DestinationSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description('Name of the S3 bucket.')),
      ]),
      prefix: v.intersect([
        PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon S3 prefix that you can use to limit responses to those that begin with the specified prefix.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The name and prefix of the S3 bucket where code signing saves your signed objects.',
  ),
)

export type S3Destination = v.InferOutput<typeof S3DestinationSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const AddProfilePermissionRequestSchema = v.object({
  profileVersion: v.optional(
    v.intersect([
      ProfileVersionSchema,
      v.pipe(v.any(), v.description('The version of the signing profile.')),
    ]),
  ),
  action: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The AWS Signer action permitted as part of cross-account permissions.'),
    ),
  ]),
  principal: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
      ),
    ),
  ]),
  revisionId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique identifier for the current profile revision.')),
    ]),
  ),
  statementId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('A unique identifier for the cross-account permission statement.'),
    ),
  ]),
})

export type AddProfilePermissionRequest = v.InferOutput<typeof AddProfilePermissionRequestSchema>

export const CancelSigningProfileRequestSchema = v.partial(v.object({}))

export type CancelSigningProfileRequest = v.InferOutput<typeof CancelSigningProfileRequestSchema>

export const ClientRequestTokenSchema = v.string()

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const DescribeSigningJobRequestSchema = v.partial(v.object({}))

export type DescribeSigningJobRequest = v.InferOutput<typeof DescribeSigningJobRequestSchema>

export const DestinationSchema = v.pipe(
  v.partial(
    v.object({
      s3: v.intersect([
        S3DestinationSchema,
        v.pipe(v.any(), v.description('The <code>S3Destination</code> object.')),
      ]),
    }),
  ),
  v.description(
    'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
  ),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const GetSigningPlatformRequestSchema = v.partial(v.object({}))

export type GetSigningPlatformRequest = v.InferOutput<typeof GetSigningPlatformRequestSchema>

export const GetSigningProfileRequestSchema = v.partial(v.object({}))

export type GetSigningProfileRequest = v.InferOutput<typeof GetSigningProfileRequestSchema>

export const ListProfilePermissionsRequestSchema = v.partial(v.object({}))

export type ListProfilePermissionsRequest = v.InferOutput<
  typeof ListProfilePermissionsRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListSigningJobsRequestSchema = v.partial(v.object({}))

export type ListSigningJobsRequest = v.InferOutput<typeof ListSigningJobsRequestSchema>

export const ListSigningPlatformsRequestSchema = v.partial(v.object({}))

export type ListSigningPlatformsRequest = v.InferOutput<typeof ListSigningPlatformsRequestSchema>

export const StatusesSchema = v.array(SigningProfileStatusSchema)

export type Statuses = v.InferOutput<typeof StatusesSchema>

export const ListSigningProfilesRequestSchema = v.partial(v.object({}))

export type ListSigningProfilesRequest = v.InferOutput<typeof ListSigningProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutSigningProfileRequestSchema = v.object({
  signingMaterial: v.optional(
    v.intersect([
      SigningMaterialSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS Certificate Manager certificate that will be used to sign code with the new signing profile.',
        ),
      ),
    ]),
  ),
  signatureValidityPeriod: v.optional(
    v.intersect([
      SignatureValidityPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'The default validity period override for any signature generated using this signing profile. If unspecified, the default is 135 months.',
        ),
      ),
    ]),
  ),
  platformId: v.intersect([
    PlatformIdSchema,
    v.pipe(v.any(), v.description('The ID of the signing platform to be created.')),
  ]),
  overrides: v.optional(
    v.intersect([
      SigningPlatformOverridesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A subfield of <code>platform</code>. This specifies any different configuration options that you want to apply to the chosen platform (such as a different <code>hash-algorithm</code> or <code>signing-algorithm</code>).',
        ),
      ),
    ]),
  ),
  signingParameters: v.optional(
    v.intersect([
      SigningParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('Tags to be associated with the signing profile that is being created.'),
      ),
    ]),
  ),
})

export type PutSigningProfileRequest = v.InferOutput<typeof PutSigningProfileRequestSchema>

export const RemoveProfilePermissionRequestSchema = v.partial(v.object({}))

export type RemoveProfilePermissionRequest = v.InferOutput<
  typeof RemoveProfilePermissionRequestSchema
>

export const RevocationReasonStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(500),
)

export type RevocationReasonString = v.InferOutput<typeof RevocationReasonStringSchema>

export const RevokeSignatureRequestSchema = v.object({
  jobOwner: v.optional(
    v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('AWS account ID of the job owner.')),
    ]),
  ),
  reason: v.intersect([
    RevocationReasonStringSchema,
    v.pipe(v.any(), v.description('The reason for revoking the signing job.')),
  ]),
})

export type RevokeSignatureRequest = v.InferOutput<typeof RevokeSignatureRequestSchema>

export const RevokeSigningProfileRequestSchema = v.object({
  profileVersion: v.intersect([
    ProfileVersionSchema,
    v.pipe(v.any(), v.description('The version of the signing profile to be revoked.')),
  ]),
  reason: v.intersect([
    RevocationReasonStringSchema,
    v.pipe(v.any(), v.description('The reason for revoking a signing profile.')),
  ]),
  effectiveTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
      ),
    ),
  ]),
})

export type RevokeSigningProfileRequest = v.InferOutput<typeof RevokeSigningProfileRequestSchema>

export const SigningParameterKeySchema = v.string()

export type SigningParameterKey = v.InferOutput<typeof SigningParameterKeySchema>

export const StartSigningJobRequestSchema = v.object({
  source: v.intersect([
    SourceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The S3 bucket that contains the object to sign or a BLOB that contains your raw code.',
      ),
    ),
  ]),
  destination: v.intersect([
    DestinationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The S3 bucket in which to save your signed object. The destination contains the name of your bucket and an optional prefix.',
      ),
    ),
  ]),
  profileName: v.intersect([
    ProfileNameSchema,
    v.pipe(v.any(), v.description('The name of the signing profile.')),
  ]),
  clientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
      ),
    ),
  ]),
  profileOwner: v.optional(
    v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The AWS account ID of the signing profile owner.')),
    ]),
  ),
})

export type StartSigningJobRequest = v.InferOutput<typeof StartSigningJobRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('One or more tags to be associated with the signing profile.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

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

export const getSigningProfilesProfileNamePermissionsHandler = defineHandler({
  param: v.object({
    profileName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_]{2,}/),
      v.minCodePoints(2),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListProfilePermissionsResponseSchema,
})

export const postSigningProfilesProfileNamePermissionsHandler = defineHandler({
  param: v.object({
    profileName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_]{2,}/),
      v.minCodePoints(2),
      v.maxCodePoints(64),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    profileVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{10}$/), v.codePoints(10)),
        v.description('The version of the signing profile.'),
      ),
    ),
    action: v.pipe(
      v.string(),
      v.description('The AWS Signer action permitted as part of cross-account permissions.'),
    ),
    principal: v.pipe(
      v.string(),
      v.description(
        'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
      ),
    ),
    revisionId: v.optional(
      v.pipe(v.string(), v.description('A unique identifier for the current profile revision.')),
    ),
    statementId: v.pipe(
      v.string(),
      v.description('A unique identifier for the cross-account permission statement.'),
    ),
  }),
  response: AddProfilePermissionResponseSchema,
})

export const getSigningProfilesProfileNameHandler = defineHandler({
  param: v.object({
    profileName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_]{2,}/),
      v.minCodePoints(2),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({ profileOwner: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSigningProfileResponseSchema,
})

export const putSigningProfilesProfileNameHandler = defineHandler({
  param: v.object({
    profileName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_]{2,}/),
      v.minCodePoints(2),
      v.maxCodePoints(64),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    signingMaterial: v.optional(
      v.pipe(
        v.partial(
          v.object({
            certificateArn: v.intersect([
              CertificateArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The ACM certificate that is used to sign your code.'),
      ),
    ),
    signatureValidityPeriod: v.optional(
      v.pipe(
        v.partial(
          v.object({
            value: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description('The numerical value of the time unit for signature validity.'),
              ),
            ]),
            type: v.intersect([
              ValidityTypeSchema,
              v.pipe(v.any(), v.description('The time unit for signature validity.')),
            ]),
          }),
        ),
        v.description('The validity period for a signing job.'),
      ),
    ),
    platformId: v.pipe(v.string(), v.description('The ID of the signing platform to be created.')),
    overrides: v.optional(
      v.pipe(
        v.partial(
          v.object({
            signingConfiguration: v.intersect([
              SigningConfigurationOverridesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                ),
              ),
            ]),
            signingImageFormat: v.intersect([
              ImageFormatSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Any overrides that are applied to the signing configuration of a code signing platform.',
        ),
      ),
    ),
    signingParameters: v.optional(
      v.pipe(
        v.record(v.string(), SigningParameterValueSchema),
        v.description(
          'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Tags to be associated with the signing profile that is being created.'),
      ),
    ),
  }),
  response: PutSigningProfileResponseSchema,
})

export const deleteSigningProfilesProfileNameHandler = defineHandler({
  param: v.object({
    profileName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_]{2,}/),
      v.minCodePoints(2),
      v.maxCodePoints(64),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getSigningProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      includeCanceled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
      platformId: v.string(),
      statuses: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SigningProfileStatusSchema),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSigningProfilesResponseSchema,
})

export const deleteSigningProfilesProfileNamePermissionsStatementIdRevisionIdHandler =
  defineHandler({
    param: v.object({
      profileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_]{2,}/),
        v.minCodePoints(2),
        v.maxCodePoints(64),
      ),
      statementId: v.string(),
    }),
    query: v.object({ revisionId: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: RemoveProfilePermissionResponseSchema,
  })

export const putSigningProfilesProfileNameRevokeHandler = defineHandler({
  param: v.object({
    profileName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_]{2,}/),
      v.minCodePoints(2),
      v.maxCodePoints(64),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    profileVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{10}$/), v.codePoints(10)),
      v.description('The version of the signing profile to be revoked.'),
    ),
    reason: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('The reason for revoking a signing profile.'),
    ),
    effectiveTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
      ),
    ),
  }),
})

export const getSigningJobsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeSigningJobResponseSchema,
})

export const getSigningJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.picklist(['InProgress', 'Failed', 'Succeeded']),
      platformId: v.string(),
      requestedBy: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
      isRevoked: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      signatureExpiresBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      signatureExpiresAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      jobInvoker: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSigningJobsResponseSchema,
})

export const postSigningJobsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    source: v.pipe(
      v.partial(
        v.object({
          s3: v.intersect([
            S3SourceSchema,
            v.pipe(v.any(), v.description('The <code>S3Source</code> object.')),
          ]),
        }),
      ),
      v.description(
        'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
      ),
    ),
    destination: v.pipe(
      v.partial(
        v.object({
          s3: v.intersect([
            S3DestinationSchema,
            v.pipe(v.any(), v.description('The <code>S3Destination</code> object.')),
          ]),
        }),
      ),
      v.description(
        'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
      ),
    ),
    profileName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]{2,}/), v.minCodePoints(2), v.maxCodePoints(64)),
      v.description('The name of the signing profile.'),
    ),
    clientRequestToken: v.pipe(
      v.string(),
      v.description(
        'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
      ),
    ),
    profileOwner: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        v.description('The AWS account ID of the signing profile owner.'),
      ),
    ),
  }),
  response: StartSigningJobResponseSchema,
})

export const putSigningJobsJobIdRevokeHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    jobOwner: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        v.description('AWS account ID of the job owner.'),
      ),
    ),
    reason: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('The reason for revoking the signing job.'),
    ),
  }),
})

export const getSigningPlatformsPlatformIdHandler = defineHandler({
  param: v.object({ platformId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSigningPlatformResponseSchema,
})

export const getSigningPlatformsHandler = defineHandler({
  query: v.partial(
    v.object({
      category: v.string(),
      partner: v.string(),
      target: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSigningPlatformsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('One or more tags to be associated with the signing profile.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(200),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
