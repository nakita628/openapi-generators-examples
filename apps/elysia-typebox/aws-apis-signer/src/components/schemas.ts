import { t } from 'elysia'

export const StringSchema = t.String()

export const AddProfilePermissionResponseSchema = t.Object({
  revisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ServiceLimitExceededExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const InternalServiceErrorExceptionSchema = t.Unknown()

export const JobIdSchema = t.String()

export const BucketNameSchema = t.String()

export const KeySchema = t.String()

export const VersionSchema = t.String()

export const S3SourceSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    key: t.Intersect([KeySchema, t.Unknown()]),
    version: t.Intersect([VersionSchema, t.Unknown()]),
  },
  { description: 'Information about the S3 bucket where you saved your unsigned code.' },
)

export const SourceSchema = t.Object(
  { s3: t.Optional(t.Intersect([S3SourceSchema, t.Unknown()])) },
  {
    description:
      'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
  },
)

export const CertificateArnSchema = t.String()

export const SigningMaterialSchema = t.Object(
  { certificateArn: t.Intersect([CertificateArnSchema, t.Unknown()]) },
  { description: 'The ACM certificate that is used to sign your code.' },
)

export const PlatformIdSchema = t.String()

export const DisplayNameSchema = t.String()

export const ProfileNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_]{2,}',
  minLength: 2,
  maxLength: 64,
})

export const ProfileVersionSchema = t.String({
  pattern: '^[a-zA-Z0-9]{10}$',
  minLength: 10,
  maxLength: 10,
})

export const EncryptionAlgorithmSchema = t.UnionEnum(['RSA', 'ECDSA'], { default: undefined })

export const HashAlgorithmSchema = t.UnionEnum(['SHA1', 'SHA256'], { default: undefined })

export const SigningConfigurationOverridesSchema = t.Object(
  {
    encryptionAlgorithm: t.Optional(t.Intersect([EncryptionAlgorithmSchema, t.Unknown()])),
    hashAlgorithm: t.Optional(t.Intersect([HashAlgorithmSchema, t.Unknown()])),
  },
  {
    description:
      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
  },
)

export const ImageFormatSchema = t.UnionEnum(['JSON', 'JSONEmbedded', 'JSONDetached'], {
  default: undefined,
})

export const SigningPlatformOverridesSchema = t.Object(
  {
    signingConfiguration: t.Optional(
      t.Intersect([SigningConfigurationOverridesSchema, t.Unknown()]),
    ),
    signingImageFormat: t.Optional(t.Intersect([ImageFormatSchema, t.Unknown()])),
  },
  {
    description:
      'Any overrides that are applied to the signing configuration of a code signing platform.',
  },
)

export const SigningParameterValueSchema = t.String()

export const SigningParametersSchema = t.Record(t.String(), SigningParameterValueSchema)

export const TimestampSchema = t.Date()

export const RequestedBySchema = t.String()

export const SigningStatusSchema = t.UnionEnum(['InProgress', 'Failed', 'Succeeded'], {
  default: undefined,
})

export const StatusReasonSchema = t.String()

export const SigningJobRevocationRecordSchema = t.Object(
  {
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    revokedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    revokedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Revocation information for a signing job.' },
)

export const S3SignedObjectSchema = t.Object(
  {
    bucketName: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
  },
  { description: 'The S3 bucket name and key where code signing saved your signed code image.' },
)

export const SignedObjectSchema = t.Object(
  { s3: t.Optional(t.Intersect([S3SignedObjectSchema, t.Unknown()])) },
  {
    description:
      'Points to an <code>S3SignedObject</code> object that contains information about your signed code image.',
  },
)

export const AccountIdSchema = t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 })

export const DescribeSigningJobResponseSchema = t.Object({
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
  signingMaterial: t.Optional(t.Intersect([SigningMaterialSchema, t.Unknown()])),
  platformId: t.Optional(t.Intersect([PlatformIdSchema, t.Unknown()])),
  platformDisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  profileName: t.Optional(t.Intersect([ProfileNameSchema, t.Unknown()])),
  profileVersion: t.Optional(t.Intersect([ProfileVersionSchema, t.Unknown()])),
  overrides: t.Optional(t.Intersect([SigningPlatformOverridesSchema, t.Unknown()])),
  signingParameters: t.Optional(t.Intersect([SigningParametersSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  completedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  signatureExpiresAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  requestedBy: t.Optional(t.Intersect([RequestedBySchema, t.Unknown()])),
  status: t.Optional(t.Intersect([SigningStatusSchema, t.Unknown()])),
  statusReason: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
  revocationRecord: t.Optional(t.Intersect([SigningJobRevocationRecordSchema, t.Unknown()])),
  signedObject: t.Optional(t.Intersect([SignedObjectSchema, t.Unknown()])),
  jobOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  jobInvoker: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
})

export const CategorySchema = t.Literal('AWSIoT')

export const EncryptionAlgorithmsSchema = t.Array(EncryptionAlgorithmSchema)

export const EncryptionAlgorithmOptionsSchema = t.Object(
  {
    allowedValues: t.Intersect([EncryptionAlgorithmsSchema, t.Unknown()]),
    defaultValue: t.Intersect([EncryptionAlgorithmSchema, t.Unknown()]),
  },
  { description: 'The encryption algorithm options that are available to a code signing job.' },
)

export const HashAlgorithmsSchema = t.Array(HashAlgorithmSchema)

export const HashAlgorithmOptionsSchema = t.Object(
  {
    allowedValues: t.Intersect([HashAlgorithmsSchema, t.Unknown()]),
    defaultValue: t.Intersect([HashAlgorithmSchema, t.Unknown()]),
  },
  { description: 'The hash algorithms that are available to a code signing job.' },
)

export const SigningConfigurationSchema = t.Object(
  {
    encryptionAlgorithmOptions: t.Intersect([EncryptionAlgorithmOptionsSchema, t.Unknown()]),
    hashAlgorithmOptions: t.Intersect([HashAlgorithmOptionsSchema, t.Unknown()]),
  },
  { description: 'The configuration of a code signing operation.' },
)

export const ImageFormatsSchema = t.Array(ImageFormatSchema)

export const SigningImageFormatSchema = t.Object(
  {
    supportedFormats: t.Intersect([ImageFormatsSchema, t.Unknown()]),
    defaultFormat: t.Intersect([ImageFormatSchema, t.Unknown()]),
  },
  { description: 'The image format of a code signing platform or profile.' },
)

export const MaxSizeInMBSchema = t.Integer({ maximum: 9007199254740991 })

export const BoolSchema = t.Boolean()

export const GetSigningPlatformResponseSchema = t.Object({
  platformId: t.Optional(t.Intersect([PlatformIdSchema, t.Unknown()])),
  displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  partner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  target: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  category: t.Optional(t.Intersect([CategorySchema, t.Unknown()])),
  signingConfiguration: t.Optional(t.Intersect([SigningConfigurationSchema, t.Unknown()])),
  signingImageFormat: t.Optional(t.Intersect([SigningImageFormatSchema, t.Unknown()])),
  maxSizeInMB: t.Optional(t.Intersect([MaxSizeInMBSchema, t.Unknown()])),
  revocationSupported: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
})

export const ArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const SigningProfileRevocationRecordSchema = t.Object(
  {
    revocationEffectiveFrom: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    revokedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    revokedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Revocation information for a signing profile.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ValidityTypeSchema = t.UnionEnum(['DAYS', 'MONTHS', 'YEARS'], { default: undefined })

export const SignatureValidityPeriodSchema = t.Object(
  {
    value: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ValidityTypeSchema, t.Unknown()])),
  },
  { description: 'The validity period for a signing job.' },
)

export const SigningProfileStatusSchema = t.UnionEnum(['Active', 'Canceled', 'Revoked'], {
  default: undefined,
})

export const String2Schema = t.String()

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const GetSigningProfileResponseSchema = t.Object({
  profileName: t.Optional(t.Intersect([ProfileNameSchema, t.Unknown()])),
  profileVersion: t.Optional(t.Intersect([ProfileVersionSchema, t.Unknown()])),
  profileVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  revocationRecord: t.Optional(SigningProfileRevocationRecordSchema),
  signingMaterial: t.Optional(t.Intersect([SigningMaterialSchema, t.Unknown()])),
  platformId: t.Optional(t.Intersect([PlatformIdSchema, t.Unknown()])),
  platformDisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  signatureValidityPeriod: t.Optional(SignatureValidityPeriodSchema),
  overrides: t.Optional(t.Intersect([SigningPlatformOverridesSchema, t.Unknown()])),
  signingParameters: t.Optional(t.Intersect([SigningParametersSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([SigningProfileStatusSchema, t.Unknown()])),
  statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([String2Schema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const PolicySizeBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const PermissionSchema = t.Object(
  {
    action: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principal: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    statementId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    profileVersion: t.Optional(t.Intersect([ProfileVersionSchema, t.Unknown()])),
  },
  { description: 'A cross-account permission for a signing profile.' },
)

export const PermissionsSchema = t.Array(PermissionSchema)

export const ListProfilePermissionsResponseSchema = t.Object({
  revisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  policySizeBytes: t.Optional(t.Intersect([PolicySizeBytesSchema, t.Unknown()])),
  permissions: t.Optional(t.Intersect([PermissionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SigningJobSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    signedObject: t.Optional(t.Intersect([SignedObjectSchema, t.Unknown()])),
    signingMaterial: t.Optional(t.Intersect([SigningMaterialSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([SigningStatusSchema, t.Unknown()])),
    isRevoked: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
    profileName: t.Optional(t.Intersect([ProfileNameSchema, t.Unknown()])),
    profileVersion: t.Optional(t.Intersect([ProfileVersionSchema, t.Unknown()])),
    platformId: t.Optional(t.Intersect([PlatformIdSchema, t.Unknown()])),
    platformDisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    signatureExpiresAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    jobOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    jobInvoker: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { description: 'Contains information about a signing job.' },
)

export const SigningJobsSchema = t.Array(SigningJobSchema)

export const NextTokenSchema = t.String()

export const ListSigningJobsResponseSchema = t.Object({
  jobs: t.Optional(t.Intersect([SigningJobsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SigningPlatformSchema = t.Object(
  {
    platformId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    partner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    target: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    category: t.Optional(t.Intersect([CategorySchema, t.Unknown()])),
    signingConfiguration: t.Optional(t.Intersect([SigningConfigurationSchema, t.Unknown()])),
    signingImageFormat: t.Optional(SigningImageFormatSchema),
    maxSizeInMB: t.Optional(t.Intersect([MaxSizeInMBSchema, t.Unknown()])),
    revocationSupported: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the signing configurations and parameters that are used to perform a code signing job.',
  },
)

export const SigningPlatformsSchema = t.Array(SigningPlatformSchema)

export const ListSigningPlatformsResponseSchema = t.Object({
  platforms: t.Optional(t.Intersect([SigningPlatformsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SigningProfileSchema = t.Object(
  {
    profileName: t.Optional(t.Intersect([ProfileNameSchema, t.Unknown()])),
    profileVersion: t.Optional(t.Intersect([ProfileVersionSchema, t.Unknown()])),
    profileVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    signingMaterial: t.Optional(t.Intersect([SigningMaterialSchema, t.Unknown()])),
    signatureValidityPeriod: t.Optional(t.Intersect([SignatureValidityPeriodSchema, t.Unknown()])),
    platformId: t.Optional(t.Intersect([PlatformIdSchema, t.Unknown()])),
    platformDisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    signingParameters: t.Optional(t.Intersect([SigningParametersSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([SigningProfileStatusSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([String2Schema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the ACM certificates and code signing configuration parameters that can be used by a given code signing user.',
  },
)

export const SigningProfilesSchema = t.Array(SigningProfileSchema)

export const ListSigningProfilesResponseSchema = t.Object({
  profiles: t.Optional(t.Intersect([SigningProfilesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const BadRequestExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const PutSigningProfileResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([String2Schema, t.Unknown()])),
  profileVersion: t.Optional(t.Intersect([ProfileVersionSchema, t.Unknown()])),
  profileVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const RemoveProfilePermissionResponseSchema = t.Object({
  revisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StartSigningJobResponseSchema = t.Object({
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  jobOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
})

export const PrefixSchema = t.String()

export const S3DestinationSchema = t.Object(
  {
    bucketName: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
  },
  {
    description:
      'The name and prefix of the S3 bucket where code signing saves your signed objects.',
  },
)

export const ThrottlingExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const AddProfilePermissionRequestSchema = t.Object(
  {
    profileVersion: t.Optional(t.Intersect([ProfileVersionSchema, t.Unknown()])),
    action: t.Intersect([StringSchema, t.Unknown()]),
    principal: t.Intersect([StringSchema, t.Unknown()]),
    revisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    statementId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AddProfilePermissionRequest' },
)

export const CancelSigningProfileRequestSchema = t.Object(
  {},
  { title: 'CancelSigningProfileRequest' },
)

export const ClientRequestTokenSchema = t.String()

export const DescribeSigningJobRequestSchema = t.Object({}, { title: 'DescribeSigningJobRequest' })

export const DestinationSchema = t.Object(
  { s3: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])) },
  {
    description:
      'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
  },
)

export const GetSigningPlatformRequestSchema = t.Object({}, { title: 'GetSigningPlatformRequest' })

export const GetSigningProfileRequestSchema = t.Object({}, { title: 'GetSigningProfileRequest' })

export const ListProfilePermissionsRequestSchema = t.Object(
  {},
  { title: 'ListProfilePermissionsRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 25 })

export const ListSigningJobsRequestSchema = t.Object({}, { title: 'ListSigningJobsRequest' })

export const ListSigningPlatformsRequestSchema = t.Object(
  {},
  { title: 'ListSigningPlatformsRequest' },
)

export const StatusesSchema = t.Array(SigningProfileStatusSchema)

export const ListSigningProfilesRequestSchema = t.Object(
  {},
  { title: 'ListSigningProfilesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutSigningProfileRequestSchema = t.Object(
  {
    signingMaterial: t.Optional(t.Intersect([SigningMaterialSchema, t.Unknown()])),
    signatureValidityPeriod: t.Optional(t.Intersect([SignatureValidityPeriodSchema, t.Unknown()])),
    platformId: t.Intersect([PlatformIdSchema, t.Unknown()]),
    overrides: t.Optional(t.Intersect([SigningPlatformOverridesSchema, t.Unknown()])),
    signingParameters: t.Optional(t.Intersect([SigningParametersSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'PutSigningProfileRequest' },
)

export const RemoveProfilePermissionRequestSchema = t.Object(
  {},
  { title: 'RemoveProfilePermissionRequest' },
)

export const RevocationReasonStringSchema = t.String({ minLength: 1, maxLength: 500 })

export const RevokeSignatureRequestSchema = t.Object(
  {
    jobOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    reason: t.Intersect([RevocationReasonStringSchema, t.Unknown()]),
  },
  { title: 'RevokeSignatureRequest' },
)

export const RevokeSigningProfileRequestSchema = t.Object(
  {
    profileVersion: t.Intersect([ProfileVersionSchema, t.Unknown()]),
    reason: t.Intersect([RevocationReasonStringSchema, t.Unknown()]),
    effectiveTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'RevokeSigningProfileRequest' },
)

export const SigningParameterKeySchema = t.String()

export const StartSigningJobRequestSchema = t.Object(
  {
    source: t.Intersect([SourceSchema, t.Unknown()]),
    destination: t.Intersect([DestinationSchema, t.Unknown()]),
    profileName: t.Intersect([ProfileNameSchema, t.Unknown()]),
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    profileOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { title: 'StartSigningJobRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })
