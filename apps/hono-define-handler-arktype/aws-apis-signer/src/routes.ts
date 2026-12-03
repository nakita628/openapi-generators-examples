import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AddProfilePermissionResponseSchema = type({
  'revisionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the current profile revision.'),
  ),
})

export type AddProfilePermissionResponse = typeof AddProfilePermissionResponseSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ServiceLimitExceededExceptionSchema = type('unknown')

export type ServiceLimitExceededException = typeof ServiceLimitExceededExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type('unknown')

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const JobIdSchema = type('string')

export type JobId = typeof JobIdSchema.infer

export const BucketNameSchema = type('string')

export type BucketName = typeof BucketNameSchema.infer

export const KeySchema = type('string')

export type Key = typeof KeySchema.infer

export const VersionSchema = type('string')

export type Version = typeof VersionSchema.infer

export const S3SourceSchema = type({
  bucketName: type(BucketNameSchema).and(type('unknown').describe('Name of the S3 bucket.')),
  key: type(KeySchema).and(
    type('unknown').describe('Key name of the bucket object that contains your unsigned code.'),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe('Version of your source image in your version enabled S3 bucket.'),
  ),
}).describe('Information about the S3 bucket where you saved your unsigned code.')

export type S3Source = typeof S3SourceSchema.infer

export const SourceSchema = type({
  's3?': type(S3SourceSchema).and(type('unknown').describe('The <code>S3Source</code> object.')),
}).describe(
  'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
)

export type Source = typeof SourceSchema.infer

export const CertificateArnSchema = type('string')

export type CertificateArn = typeof CertificateArnSchema.infer

export const SigningMaterialSchema = type({
  certificateArn: type(CertificateArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
    ),
  ),
}).describe('The ACM certificate that is used to sign your code.')

export type SigningMaterial = typeof SigningMaterialSchema.infer

export const PlatformIdSchema = type('string')

export type PlatformId = typeof PlatformIdSchema.infer

export const DisplayNameSchema = type('string')

export type DisplayName = typeof DisplayNameSchema.infer

export const ProfileNameSchema = type('string')
  .and(/^[a-zA-Z0-9_]{2,}/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ProfileName = typeof ProfileNameSchema.infer

export const ProfileVersionSchema = type('string')
  .and(/^[a-zA-Z0-9]{10}$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))

export type ProfileVersion = typeof ProfileVersionSchema.infer

export const EncryptionAlgorithmSchema = type("'RSA' | 'ECDSA'")

export type EncryptionAlgorithm = typeof EncryptionAlgorithmSchema.infer

export const HashAlgorithmSchema = type("'SHA1' | 'SHA256'")

export type HashAlgorithm = typeof HashAlgorithmSchema.infer

export const SigningConfigurationOverridesSchema = type({
  'encryptionAlgorithm?': type(EncryptionAlgorithmSchema).and(
    type('unknown').describe(
      'A specified override of the default encryption algorithm that is used in a code signing job.',
    ),
  ),
  'hashAlgorithm?': type(HashAlgorithmSchema).and(
    type('unknown').describe(
      'A specified override of the default hash algorithm that is used in a code signing job.',
    ),
  ),
}).describe(
  'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
)

export type SigningConfigurationOverrides = typeof SigningConfigurationOverridesSchema.infer

export const ImageFormatSchema = type("'JSON' | 'JSONEmbedded' | 'JSONDetached'")

export type ImageFormat = typeof ImageFormatSchema.infer

export const SigningPlatformOverridesSchema = type({
  'signingConfiguration?': type(SigningConfigurationOverridesSchema).and(
    type('unknown').describe(
      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
    ),
  ),
  'signingImageFormat?': type(ImageFormatSchema).and(
    type('unknown').describe(
      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
    ),
  ),
}).describe(
  'Any overrides that are applied to the signing configuration of a code signing platform.',
)

export type SigningPlatformOverrides = typeof SigningPlatformOverridesSchema.infer

export const SigningParameterValueSchema = type('string')

export type SigningParameterValue = typeof SigningParameterValueSchema.infer

export const SigningParametersSchema = type({ '[string]': SigningParameterValueSchema })

export type SigningParameters = typeof SigningParametersSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const RequestedBySchema = type('string')

export type RequestedBy = typeof RequestedBySchema.infer

export const SigningStatusSchema = type("'InProgress' | 'Failed' | 'Succeeded'")

export type SigningStatus = typeof SigningStatusSchema.infer

export const StatusReasonSchema = type('string')

export type StatusReason = typeof StatusReasonSchema.infer

export const SigningJobRevocationRecordSchema = type({
  'reason?': type(StringSchema).and(
    type('unknown').describe('A caller-supplied reason for revocation.'),
  ),
  'revokedAt?': type(TimestampSchema).and(type('unknown').describe('The time of revocation.')),
  'revokedBy?': type(StringSchema).and(type('unknown').describe('The identity of the revoker.')),
}).describe('Revocation information for a signing job.')

export type SigningJobRevocationRecord = typeof SigningJobRevocationRecordSchema.infer

export const S3SignedObjectSchema = type({
  'bucketName?': type(BucketNameSchema).and(type('unknown').describe('Name of the S3 bucket.')),
  'key?': type(KeySchema).and(
    type('unknown').describe(
      'Key name that uniquely identifies a signed code image in your bucket.',
    ),
  ),
}).describe('The S3 bucket name and key where code signing saved your signed code image.')

export type S3SignedObject = typeof S3SignedObjectSchema.infer

export const SignedObjectSchema = type({
  's3?': type(S3SignedObjectSchema).and(
    type('unknown').describe('The <code>S3SignedObject</code>.'),
  ),
}).describe(
  'Points to an <code>S3SignedObject</code> object that contains information about your signed code image.',
)

export type SignedObject = typeof SignedObjectSchema.infer

export const AccountIdSchema = type('string')
  .and(/^[0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const DescribeSigningJobResponseSchema = type({
  'jobId?': type(JobIdSchema).and(type('unknown').describe('The ID of the signing job on output.')),
  'source?': type(SourceSchema).and(
    type('unknown').describe(
      'The object that contains the name of your S3 bucket or your raw code.',
    ),
  ),
  'signingMaterial?': type(SigningMaterialSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of your code signing certificate.'),
  ),
  'platformId?': type(PlatformIdSchema).and(
    type('unknown').describe(
      'The microcontroller platform to which your signed code image will be distributed.',
    ),
  ),
  'platformDisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'A human-readable name for the signing platform associated with the signing job.',
    ),
  ),
  'profileName?': type(ProfileNameSchema).and(
    type('unknown').describe('The name of the profile that initiated the signing operation.'),
  ),
  'profileVersion?': type(ProfileVersionSchema).and(
    type('unknown').describe(
      'The version of the signing profile used to initiate the signing job.',
    ),
  ),
  'overrides?': type(SigningPlatformOverridesSchema).and(
    type('unknown').describe('A list of any overrides that were applied to the signing operation.'),
  ),
  'signingParameters?': type(SigningParametersSchema).and(
    type('unknown').describe(
      'Map of user-assigned key-value pairs used during signing. These values contain any information that you specified for use in your signing job. ',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('Date and time that the signing job was created.'),
  ),
  'completedAt?': type(TimestampSchema).and(
    type('unknown').describe('Date and time that the signing job was completed.'),
  ),
  'signatureExpiresAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'Thr expiration timestamp for the signature generated by the signing job.',
    ),
  ),
  'requestedBy?': type(RequestedBySchema).and(
    type('unknown').describe('The IAM principal that requested the signing job.'),
  ),
  'status?': type(SigningStatusSchema).and(type('unknown').describe('Status of the signing job.')),
  'statusReason?': type(StatusReasonSchema).and(
    type('unknown').describe('String value that contains the status reason.'),
  ),
  'revocationRecord?': type(SigningJobRevocationRecordSchema).and(
    type('unknown').describe(
      'A revocation record if the signature generated by the signing job has been revoked. Contains a timestamp and the ID of the IAM entity that revoked the signature.',
    ),
  ),
  'signedObject?': type(SignedObjectSchema).and(
    type('unknown').describe(
      'Name of the S3 bucket where the signed code image is saved by code signing.',
    ),
  ),
  'jobOwner?': type(AccountIdSchema).and(
    type('unknown').describe('The AWS account ID of the job owner.'),
  ),
  'jobInvoker?': type(AccountIdSchema).and(
    type('unknown').describe('The IAM entity that initiated the signing job.'),
  ),
})

export type DescribeSigningJobResponse = typeof DescribeSigningJobResponseSchema.infer

export const CategorySchema = type("'AWSIoT'")

export type Category = typeof CategorySchema.infer

export const EncryptionAlgorithmsSchema = type(EncryptionAlgorithmSchema).array()

export type EncryptionAlgorithms = typeof EncryptionAlgorithmsSchema.infer

export const EncryptionAlgorithmOptionsSchema = type({
  allowedValues: type(EncryptionAlgorithmsSchema).and(
    type('unknown').describe(
      'The set of accepted encryption algorithms that are allowed in a code signing job.',
    ),
  ),
  defaultValue: type(EncryptionAlgorithmSchema).and(
    type('unknown').describe(
      'The default encryption algorithm that is used by a code signing job.',
    ),
  ),
}).describe('The encryption algorithm options that are available to a code signing job.')

export type EncryptionAlgorithmOptions = typeof EncryptionAlgorithmOptionsSchema.infer

export const HashAlgorithmsSchema = type(HashAlgorithmSchema).array()

export type HashAlgorithms = typeof HashAlgorithmsSchema.infer

export const HashAlgorithmOptionsSchema = type({
  allowedValues: type(HashAlgorithmsSchema).and(
    type('unknown').describe('The set of accepted hash algorithms allowed in a code signing job.'),
  ),
  defaultValue: type(HashAlgorithmSchema).and(
    type('unknown').describe('The default hash algorithm that is used in a code signing job.'),
  ),
}).describe('The hash algorithms that are available to a code signing job.')

export type HashAlgorithmOptions = typeof HashAlgorithmOptionsSchema.infer

export const SigningConfigurationSchema = type({
  encryptionAlgorithmOptions: type(EncryptionAlgorithmOptionsSchema).and(
    type('unknown').describe(
      'The encryption algorithm options that are available for a code signing job.',
    ),
  ),
  hashAlgorithmOptions: type(HashAlgorithmOptionsSchema).and(
    type('unknown').describe(
      'The hash algorithm options that are available for a code signing job.',
    ),
  ),
}).describe('The configuration of a code signing operation.')

export type SigningConfiguration = typeof SigningConfigurationSchema.infer

export const ImageFormatsSchema = type(ImageFormatSchema).array()

export type ImageFormats = typeof ImageFormatsSchema.infer

export const SigningImageFormatSchema = type({
  supportedFormats: type(ImageFormatsSchema).and(
    type('unknown').describe('The supported formats of a code signing image.'),
  ),
  defaultFormat: type(ImageFormatSchema).and(
    type('unknown').describe('The default format of a code signing image.'),
  ),
}).describe('The image format of a code signing platform or profile.')

export type SigningImageFormat = typeof SigningImageFormatSchema.infer

export const MaxSizeInMBSchema = type('number.integer')

export type MaxSizeInMB = typeof MaxSizeInMBSchema.infer

export const BoolSchema = type('boolean')

export type Bool = typeof BoolSchema.infer

export const GetSigningPlatformResponseSchema = type({
  'platformId?': type(PlatformIdSchema).and(
    type('unknown').describe('The ID of the target signing platform.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The display name of the target signing platform.'),
  ),
  'partner?': type(StringSchema).and(
    type('unknown').describe('A list of partner entities that use the target signing platform.'),
  ),
  'target?': type(StringSchema).and(
    type('unknown').describe(
      'The validation template that is used by the target signing platform.',
    ),
  ),
  'category?': type(CategorySchema).and(
    type('unknown').describe('The category type of the target signing platform.'),
  ),
  'signingConfiguration?': type(SigningConfigurationSchema).and(
    type('unknown').describe('A list of configurations applied to the target platform at signing.'),
  ),
  'signingImageFormat?': type(SigningImageFormatSchema).and(
    type('unknown').describe("The format of the target platform's signing image."),
  ),
  'maxSizeInMB?': type(MaxSizeInMBSchema).and(
    type('unknown').describe(
      'The maximum size (in MB) of the payload that can be signed by the target platform.',
    ),
  ),
  'revocationSupported?': type(BoolSchema).and(
    type('unknown').describe(
      'A flag indicating whether signatures generated for the signing platform can be revoked.',
    ),
  ),
})

export type GetSigningPlatformResponse = typeof GetSigningPlatformResponseSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Arn = typeof ArnSchema.infer

export const SigningProfileRevocationRecordSchema = type({
  'revocationEffectiveFrom?': type(TimestampSchema).and(
    type('unknown').describe('The time when revocation becomes effective.'),
  ),
  'revokedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time when the signing profile was revoked.'),
  ),
  'revokedBy?': type(StringSchema).and(type('unknown').describe('The identity of the revoker.')),
}).describe('Revocation information for a signing profile.')

export type SigningProfileRevocationRecord = typeof SigningProfileRevocationRecordSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ValidityTypeSchema = type("'DAYS' | 'MONTHS' | 'YEARS'")

export type ValidityType = typeof ValidityTypeSchema.infer

export const SignatureValidityPeriodSchema = type({
  'value?': type(IntegerSchema).and(
    type('unknown').describe('The numerical value of the time unit for signature validity.'),
  ),
  'type?': type(ValidityTypeSchema).and(
    type('unknown').describe('The time unit for signature validity.'),
  ),
}).describe('The validity period for a signing job.')

export type SignatureValidityPeriod = typeof SignatureValidityPeriodSchema.infer

export const SigningProfileStatusSchema = type("'Active' | 'Canceled' | 'Revoked'")

export type SigningProfileStatus = typeof SigningProfileStatusSchema.infer

export const String2Schema = type('string')

export type String2 = typeof String2Schema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const GetSigningProfileResponseSchema = type({
  'profileName?': type(ProfileNameSchema).and(
    type('unknown').describe('The name of the target signing profile.'),
  ),
  'profileVersion?': type(ProfileVersionSchema).and(
    type('unknown').describe('The current version of the signing profile.'),
  ),
  'profileVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The signing profile ARN, including the profile version.'),
  ),
  'revocationRecord?': SigningProfileRevocationRecordSchema,
  'signingMaterial?': type(SigningMaterialSchema).and(
    type('unknown').describe(
      'The ARN of the certificate that the target profile uses for signing operations.',
    ),
  ),
  'platformId?': type(PlatformIdSchema).and(
    type('unknown').describe('The ID of the platform that is used by the target signing profile.'),
  ),
  'platformDisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'A human-readable name for the signing platform associated with the signing profile.',
    ),
  ),
  'signatureValidityPeriod?': SignatureValidityPeriodSchema,
  'overrides?': type(SigningPlatformOverridesSchema).and(
    type('unknown').describe(
      'A list of overrides applied by the target signing profile for signing operations.',
    ),
  ),
  'signingParameters?': type(SigningParametersSchema).and(
    type('unknown').describe(
      'A map of key-value pairs for signing operations that is attached to the target signing profile.',
    ),
  ),
  'status?': type(SigningProfileStatusSchema).and(
    type('unknown').describe('The status of the target signing profile.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('Reason for the status of the target signing profile.'),
  ),
  'arn?': type(String2Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the signing profile.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags associated with the signing profile.'),
  ),
})

export type GetSigningProfileResponse = typeof GetSigningProfileResponseSchema.infer

export const PolicySizeBytesSchema = type('number.integer')

export type PolicySizeBytes = typeof PolicySizeBytesSchema.infer

export const PermissionSchema = type({
  'action?': type(StringSchema).and(
    type('unknown').describe(
      'An AWS Signer action permitted as part of cross-account permissions.',
    ),
  ),
  'principal?': type(StringSchema).and(
    type('unknown').describe('The AWS principal that has been granted a cross-account permission.'),
  ),
  'statementId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for a cross-account permission statement.'),
  ),
  'profileVersion?': type(ProfileVersionSchema).and(
    type('unknown').describe('The signing profile version that a permission applies to.'),
  ),
}).describe('A cross-account permission for a signing profile.')

export type Permission = typeof PermissionSchema.infer

export const PermissionsSchema = type(PermissionSchema).array()

export type Permissions = typeof PermissionsSchema.infer

export const ListProfilePermissionsResponseSchema = type({
  'revisionId?': type(StringSchema).and(
    type('unknown').describe('The identifier for the current revision of profile permissions.'),
  ),
  'policySizeBytes?': type(PolicySizeBytesSchema).and(
    type('unknown').describe(
      'Total size of the policy associated with the Signing Profile in bytes.',
    ),
  ),
  'permissions?': type(PermissionsSchema).and(
    type('unknown').describe('List of permissions associated with the Signing Profile.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('String for specifying the next set of paginated results.'),
  ),
})

export type ListProfilePermissionsResponse = typeof ListProfilePermissionsResponseSchema.infer

export const SigningJobSchema = type({
  'jobId?': type(JobIdSchema).and(type('unknown').describe('The ID of the signing job.')),
  'source?': type(SourceSchema).and(
    type('unknown').describe(
      "A <code>Source</code> that contains information about a signing job's code image source.",
    ),
  ),
  'signedObject?': type(SignedObjectSchema).and(
    type('unknown').describe(
      "A <code>SignedObject</code> structure that contains information about a signing job's signed code image.",
    ),
  ),
  'signingMaterial?': type(SigningMaterialSchema).and(
    type('unknown').describe(
      'A <code>SigningMaterial</code> object that contains the Amazon Resource Name (ARN) of the certificate used for the signing job.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the signing job was created.'),
  ),
  'status?': type(SigningStatusSchema).and(
    type('unknown').describe('The status of the signing job.'),
  ),
  'isRevoked?': type(BoolSchema).and(
    type('unknown').describe('Indicates whether the signing job is revoked.'),
  ),
  'profileName?': type(ProfileNameSchema).and(
    type('unknown').describe('The name of the signing profile that created a signing job.'),
  ),
  'profileVersion?': type(ProfileVersionSchema).and(
    type('unknown').describe('The version of the signing profile that created a signing job.'),
  ),
  'platformId?': type(PlatformIdSchema).and(
    type('unknown').describe('The unique identifier for a signing platform.'),
  ),
  'platformDisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The name of a signing platform.'),
  ),
  'signatureExpiresAt?': type(TimestampSchema).and(
    type('unknown').describe('The time when the signature of a signing job expires.'),
  ),
  'jobOwner?': type(AccountIdSchema).and(
    type('unknown').describe('The AWS account ID of the job owner.'),
  ),
  'jobInvoker?': type(AccountIdSchema).and(
    type('unknown').describe('The AWS account ID of the job invoker.'),
  ),
}).describe('Contains information about a signing job.')

export type SigningJob = typeof SigningJobSchema.infer

export const SigningJobsSchema = type(SigningJobSchema).array()

export type SigningJobs = typeof SigningJobsSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const ListSigningJobsResponseSchema = type({
  'jobs?': type(SigningJobsSchema).and(type('unknown').describe('A list of your signing jobs.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('String for specifying the next set of paginated results.'),
  ),
})

export type ListSigningJobsResponse = typeof ListSigningJobsResponseSchema.infer

export const SigningPlatformSchema = type({
  'platformId?': type(StringSchema).and(
    type('unknown').describe('The ID of a code signing; platform.'),
  ),
  'displayName?': type(StringSchema).and(
    type('unknown').describe('The display name of a code signing platform.'),
  ),
  'partner?': type(StringSchema).and(
    type('unknown').describe('Any partner entities linked to a code signing platform.'),
  ),
  'target?': type(StringSchema).and(
    type('unknown').describe('The types of targets that can be signed by a code signing platform.'),
  ),
  'category?': type(CategorySchema).and(
    type('unknown').describe('The category of a code signing platform.'),
  ),
  'signingConfiguration?': type(SigningConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of a code signing platform. This includes the designated hash algorithm and encryption algorithm of a signing platform.',
    ),
  ),
  'signingImageFormat?': SigningImageFormatSchema,
  'maxSizeInMB?': type(MaxSizeInMBSchema).and(
    type('unknown').describe(
      'The maximum size (in MB) of code that can be signed by a code signing platform.',
    ),
  ),
  'revocationSupported?': type(BoolSchema).and(
    type('unknown').describe('Indicates whether revocation is supported for the platform.'),
  ),
}).describe(
  'Contains information about the signing configurations and parameters that are used to perform a code signing job.',
)

export type SigningPlatform = typeof SigningPlatformSchema.infer

export const SigningPlatformsSchema = type(SigningPlatformSchema).array()

export type SigningPlatforms = typeof SigningPlatformsSchema.infer

export const ListSigningPlatformsResponseSchema = type({
  'platforms?': type(SigningPlatformsSchema).and(
    type('unknown').describe('A list of all platforms that match the request parameters.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('Value for specifying the next set of paginated results to return.'),
  ),
})

export type ListSigningPlatformsResponse = typeof ListSigningPlatformsResponseSchema.infer

export const SigningProfileSchema = type({
  'profileName?': type(ProfileNameSchema).and(
    type('unknown').describe('The name of the signing profile.'),
  ),
  'profileVersion?': type(ProfileVersionSchema).and(
    type('unknown').describe('The version of a signing profile.'),
  ),
  'profileVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of a signing profile, including the profile version.'),
  ),
  'signingMaterial?': type(SigningMaterialSchema).and(
    type('unknown').describe('The ACM certificate that is available for use by a signing profile.'),
  ),
  'signatureValidityPeriod?': type(SignatureValidityPeriodSchema).and(
    type('unknown').describe(
      'The validity period for a signing job created using this signing profile.',
    ),
  ),
  'platformId?': type(PlatformIdSchema).and(
    type('unknown').describe(
      'The ID of a platform that is available for use by a signing profile.',
    ),
  ),
  'platformDisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The name of the signing platform.'),
  ),
  'signingParameters?': type(SigningParametersSchema).and(
    type('unknown').describe('The parameters that are available for use by a code signing user.'),
  ),
  'status?': type(SigningProfileStatusSchema).and(
    type('unknown').describe('The status of a code signing profile.'),
  ),
  'arn?': type(String2Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the signing profile.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags associated with the signing profile.'),
  ),
}).describe(
  'Contains information about the ACM certificates and code signing configuration parameters that can be used by a given code signing user.',
)

export type SigningProfile = typeof SigningProfileSchema.infer

export const SigningProfilesSchema = type(SigningProfileSchema).array()

export type SigningProfiles = typeof SigningProfilesSchema.infer

export const ListSigningProfilesResponseSchema = type({
  'profiles?': type(SigningProfilesSchema).and(
    type('unknown').describe(
      'A list of profiles that are available in the AWS account. This includes profiles with the status of <code>CANCELED</code> if the <code>includeCanceled</code> parameter is set to <code>true</code>.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Value for specifying the next set of paginated results to return.'),
  ),
})

export type ListSigningProfilesResponse = typeof ListSigningProfilesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags associated with the signing profile.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const PutSigningProfileResponseSchema = type({
  'arn?': type(String2Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the signing profile created.'),
  ),
  'profileVersion?': type(ProfileVersionSchema).and(
    type('unknown').describe('The version of the signing profile being created.'),
  ),
  'profileVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The signing profile ARN, including the profile version.'),
  ),
})

export type PutSigningProfileResponse = typeof PutSigningProfileResponseSchema.infer

export const RemoveProfilePermissionResponseSchema = type({
  'revisionId?': type(StringSchema).and(
    type('unknown').describe('An identifier for the current revision of the profile permissions.'),
  ),
})

export type RemoveProfilePermissionResponse = typeof RemoveProfilePermissionResponseSchema.infer

export const StartSigningJobResponseSchema = type({
  'jobId?': type(JobIdSchema).and(type('unknown').describe('The ID of your signing job.')),
  'jobOwner?': type(AccountIdSchema).and(
    type('unknown').describe('The AWS account ID of the signing job owner.'),
  ),
})

export type StartSigningJobResponse = typeof StartSigningJobResponseSchema.infer

export const PrefixSchema = type('string')

export type Prefix = typeof PrefixSchema.infer

export const S3DestinationSchema = type({
  'bucketName?': type(BucketNameSchema).and(type('unknown').describe('Name of the S3 bucket.')),
  'prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'An Amazon S3 prefix that you can use to limit responses to those that begin with the specified prefix.',
    ),
  ),
}).describe('The name and prefix of the S3 bucket where code signing saves your signed objects.')

export type S3Destination = typeof S3DestinationSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const AddProfilePermissionRequestSchema = type({
  'profileVersion?': type(ProfileVersionSchema).and(
    type('unknown').describe('The version of the signing profile.'),
  ),
  action: type(StringSchema).and(
    type('unknown').describe(
      'The AWS Signer action permitted as part of cross-account permissions.',
    ),
  ),
  principal: type(StringSchema).and(
    type('unknown').describe(
      'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
    ),
  ),
  'revisionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the current profile revision.'),
  ),
  statementId: type(StringSchema).and(
    type('unknown').describe('A unique identifier for the cross-account permission statement.'),
  ),
})

export type AddProfilePermissionRequest = typeof AddProfilePermissionRequestSchema.infer

export const CancelSigningProfileRequestSchema = type({})

export type CancelSigningProfileRequest = typeof CancelSigningProfileRequestSchema.infer

export const ClientRequestTokenSchema = type('string')

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const DescribeSigningJobRequestSchema = type({})

export type DescribeSigningJobRequest = typeof DescribeSigningJobRequestSchema.infer

export const DestinationSchema = type({
  's3?': type(S3DestinationSchema).and(
    type('unknown').describe('The <code>S3Destination</code> object.'),
  ),
}).describe(
  'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
)

export type Destination = typeof DestinationSchema.infer

export const GetSigningPlatformRequestSchema = type({})

export type GetSigningPlatformRequest = typeof GetSigningPlatformRequestSchema.infer

export const GetSigningProfileRequestSchema = type({})

export type GetSigningProfileRequest = typeof GetSigningProfileRequestSchema.infer

export const ListProfilePermissionsRequestSchema = type({})

export type ListProfilePermissionsRequest = typeof ListProfilePermissionsRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 25')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListSigningJobsRequestSchema = type({})

export type ListSigningJobsRequest = typeof ListSigningJobsRequestSchema.infer

export const ListSigningPlatformsRequestSchema = type({})

export type ListSigningPlatformsRequest = typeof ListSigningPlatformsRequestSchema.infer

export const StatusesSchema = type(SigningProfileStatusSchema).array()

export type Statuses = typeof StatusesSchema.infer

export const ListSigningProfilesRequestSchema = type({})

export type ListSigningProfilesRequest = typeof ListSigningProfilesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutSigningProfileRequestSchema = type({
  'signingMaterial?': type(SigningMaterialSchema).and(
    type('unknown').describe(
      'The AWS Certificate Manager certificate that will be used to sign code with the new signing profile.',
    ),
  ),
  'signatureValidityPeriod?': type(SignatureValidityPeriodSchema).and(
    type('unknown').describe(
      'The default validity period override for any signature generated using this signing profile. If unspecified, the default is 135 months.',
    ),
  ),
  platformId: type(PlatformIdSchema).and(
    type('unknown').describe('The ID of the signing platform to be created.'),
  ),
  'overrides?': type(SigningPlatformOverridesSchema).and(
    type('unknown').describe(
      'A subfield of <code>platform</code>. This specifies any different configuration options that you want to apply to the chosen platform (such as a different <code>hash-algorithm</code> or <code>signing-algorithm</code>).',
    ),
  ),
  'signingParameters?': type(SigningParametersSchema).and(
    type('unknown').describe(
      'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Tags to be associated with the signing profile that is being created.',
    ),
  ),
})

export type PutSigningProfileRequest = typeof PutSigningProfileRequestSchema.infer

export const RemoveProfilePermissionRequestSchema = type({})

export type RemoveProfilePermissionRequest = typeof RemoveProfilePermissionRequestSchema.infer

export const RevocationReasonStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type RevocationReasonString = typeof RevocationReasonStringSchema.infer

export const RevokeSignatureRequestSchema = type({
  'jobOwner?': type(AccountIdSchema).and(
    type('unknown').describe('AWS account ID of the job owner.'),
  ),
  reason: type(RevocationReasonStringSchema).and(
    type('unknown').describe('The reason for revoking the signing job.'),
  ),
})

export type RevokeSignatureRequest = typeof RevokeSignatureRequestSchema.infer

export const RevokeSigningProfileRequestSchema = type({
  profileVersion: type(ProfileVersionSchema).and(
    type('unknown').describe('The version of the signing profile to be revoked.'),
  ),
  reason: type(RevocationReasonStringSchema).and(
    type('unknown').describe('The reason for revoking a signing profile.'),
  ),
  effectiveTime: type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
    ),
  ),
})

export type RevokeSigningProfileRequest = typeof RevokeSigningProfileRequestSchema.infer

export const SigningParameterKeySchema = type('string')

export type SigningParameterKey = typeof SigningParameterKeySchema.infer

export const StartSigningJobRequestSchema = type({
  source: type(SourceSchema).and(
    type('unknown').describe(
      'The S3 bucket that contains the object to sign or a BLOB that contains your raw code.',
    ),
  ),
  destination: type(DestinationSchema).and(
    type('unknown').describe(
      'The S3 bucket in which to save your signed object. The destination contains the name of your bucket and an optional prefix.',
    ),
  ),
  profileName: type(ProfileNameSchema).and(
    type('unknown').describe('The name of the signing profile.'),
  ),
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
    ),
  ),
  'profileOwner?': type(AccountIdSchema).and(
    type('unknown').describe('The AWS account ID of the signing profile owner.'),
  ),
})

export type StartSigningJobRequest = typeof StartSigningJobRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe('One or more tags to be associated with the signing profile.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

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

export const getSigningProfilesProfileNamePermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProfilePermissionsResponseSchema['~standard'] },
})

export const postSigningProfilesProfileNamePermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'profileVersion?': type('string')
        .and(/^[a-zA-Z0-9]{10}$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe('The version of the signing profile.'),
      action: type('string').describe(
        'The AWS Signer action permitted as part of cross-account permissions.',
      ),
      principal: type('string').describe(
        'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
      ),
      'revisionId?': type('string').describe(
        'A unique identifier for the current profile revision.',
      ),
      statementId: type('string').describe(
        'A unique identifier for the cross-account permission statement.',
      ),
    })['~standard'],
  },
  response: { '~standard': AddProfilePermissionResponseSchema['~standard'] },
})

export const getSigningProfilesProfileNameHandler = defineHandler({
  param: {
    '~standard': type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'profileOwner?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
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
    })['~standard'],
  },
  response: { '~standard': GetSigningProfileResponseSchema['~standard'] },
})

export const putSigningProfilesProfileNameHandler = defineHandler({
  param: {
    '~standard': type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'signingMaterial?': type({
        'certificateArn?': type(CertificateArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
          ),
        ),
      }).describe('The ACM certificate that is used to sign your code.'),
      'signatureValidityPeriod?': type({
        'value?': type(IntegerSchema).and(
          type('unknown').describe('The numerical value of the time unit for signature validity.'),
        ),
        'type?': type(ValidityTypeSchema).and(
          type('unknown').describe('The time unit for signature validity.'),
        ),
      }).describe('The validity period for a signing job.'),
      platformId: type('string').describe('The ID of the signing platform to be created.'),
      'overrides?': type({
        'signingConfiguration?': type(SigningConfigurationOverridesSchema).and(
          type('unknown').describe(
            'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
          ),
        ),
        'signingImageFormat?': type(ImageFormatSchema).and(
          type('unknown').describe(
            'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
          ),
        ),
      }).describe(
        'Any overrides that are applied to the signing configuration of a code signing platform.',
      ),
      'signingParameters?': type({ '[string]': SigningParameterValueSchema }).describe(
        'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Tags to be associated with the signing profile that is being created.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutSigningProfileResponseSchema['~standard'] },
})

export const deleteSigningProfilesProfileNameHandler = defineHandler({
  param: {
    '~standard': type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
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
    })['~standard'],
  },
})

export const getSigningProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'includeCanceled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
      'platformId?': 'string',
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SigningProfileStatusSchema).array(),
      ),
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
    })['~standard'],
  },
  response: { '~standard': ListSigningProfilesResponseSchema['~standard'] },
})

export const deleteSigningProfilesProfileNamePermissionsStatementIdRevisionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        statementId: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ revisionId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': RemoveProfilePermissionResponseSchema['~standard'] },
  })

export const putSigningProfilesProfileNameRevokeHandler = defineHandler({
  param: {
    '~standard': type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      profileVersion: type('string')
        .and(/^[a-zA-Z0-9]{10}$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe('The version of the signing profile to be revoked.'),
      reason: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The reason for revoking a signing profile.'),
      effectiveTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
      ),
    })['~standard'],
  },
})

export const getSigningJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeSigningJobResponseSchema['~standard'] },
})

export const getSigningJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'InProgress' | 'Failed' | 'Succeeded'",
      'platformId?': 'string',
      'requestedBy?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
      'isRevoked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'signatureExpiresBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'signatureExpiresAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'jobInvoker?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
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
    })['~standard'],
  },
  response: { '~standard': ListSigningJobsResponseSchema['~standard'] },
})

export const postSigningJobsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      source: type({
        's3?': type(S3SourceSchema).and(
          type('unknown').describe('The <code>S3Source</code> object.'),
        ),
      }).describe(
        'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
      ),
      destination: type({
        's3?': type(S3DestinationSchema).and(
          type('unknown').describe('The <code>S3Destination</code> object.'),
        ),
      }).describe(
        'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
      ),
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the signing profile.'),
      clientRequestToken: type('string').describe(
        'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
      ),
      'profileOwner?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('The AWS account ID of the signing profile owner.'),
    })['~standard'],
  },
  response: { '~standard': StartSigningJobResponseSchema['~standard'] },
})

export const putSigningJobsJobIdRevokeHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'jobOwner?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('AWS account ID of the job owner.'),
      reason: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The reason for revoking the signing job.'),
    })['~standard'],
  },
})

export const getSigningPlatformsPlatformIdHandler = defineHandler({
  param: { '~standard': type({ platformId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSigningPlatformResponseSchema['~standard'] },
})

export const getSigningPlatformsHandler = defineHandler({
  query: {
    '~standard': type({
      'category?': 'string',
      'partner?': 'string',
      'target?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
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
    })['~standard'],
  },
  response: { '~standard': ListSigningPlatformsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'One or more tags to be associated with the signing profile.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200')),
      ),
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
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
