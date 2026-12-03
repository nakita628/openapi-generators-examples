import { t } from 'elysia'

export const LayerDigestSchema = t.String({ pattern: '[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+' })

export const LayerAvailabilitySchema = t.UnionEnum(['AVAILABLE', 'UNAVAILABLE'], {
  default: undefined,
})

export const LayerSizeInBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const MediaTypeSchema = t.String()

export const LayerSchema = t.Object(
  {
    layerDigest: t.Optional(t.Intersect([LayerDigestSchema, t.Unknown()])),
    layerAvailability: t.Optional(t.Intersect([LayerAvailabilitySchema, t.Unknown()])),
    layerSize: t.Optional(t.Intersect([LayerSizeInBytesSchema, t.Unknown()])),
    mediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
  },
  { description: 'An object representing an Amazon ECR image layer.' },
)

export const LayerListSchema = t.Array(LayerSchema)

export const BatchedOperationLayerDigestSchema = t.String({ minLength: 0, maxLength: 1000 })

export const LayerFailureCodeSchema = t.UnionEnum(['InvalidLayerDigest', 'MissingLayerDigest'], {
  default: undefined,
})

export const LayerFailureReasonSchema = t.String()

export const LayerFailureSchema = t.Object(
  {
    layerDigest: t.Optional(t.Intersect([BatchedOperationLayerDigestSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([LayerFailureCodeSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([LayerFailureReasonSchema, t.Unknown()])),
  },
  { description: 'An object representing an Amazon ECR image layer failure.' },
)

export const LayerFailureListSchema = t.Array(LayerFailureSchema)

export const BatchCheckLayerAvailabilityResponseSchema = t.Object({
  layers: t.Optional(t.Intersect([LayerListSchema, t.Unknown()])),
  failures: t.Optional(t.Intersect([LayerFailureListSchema, t.Unknown()])),
})

export const RegistryIdSchema = t.String({ pattern: '[0-9]{12}' })

export const RepositoryNameSchema = t.String({
  pattern: '(?:[a-z0-9]+(?:[._-][a-z0-9]+)*/)*[a-z0-9]+(?:[._-][a-z0-9]+)*',
  minLength: 2,
  maxLength: 256,
})

export const BatchedOperationLayerDigestListSchema = t.Array(BatchedOperationLayerDigestSchema, {
  minItems: 1,
  maxItems: 100,
})

export const BatchCheckLayerAvailabilityRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    layerDigests: t.Intersect([BatchedOperationLayerDigestListSchema, t.Unknown()]),
  },
  { title: 'BatchCheckLayerAvailabilityRequest' },
)

export const RepositoryNotFoundExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const ServerExceptionSchema = t.Unknown()

export const ImageDigestSchema = t.String()

export const ImageTagSchema = t.String({ minLength: 1, maxLength: 300 })

export const ImageIdentifierSchema = t.Object(
  {
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    imageTag: t.Optional(t.Intersect([ImageTagSchema, t.Unknown()])),
  },
  {
    description: 'An object with identifying information for an image in an Amazon ECR repository.',
  },
)

export const ImageIdentifierListSchema = t.Array(ImageIdentifierSchema, {
  minItems: 1,
  maxItems: 100,
})

export const ImageFailureCodeSchema = t.UnionEnum(
  [
    'InvalidImageDigest',
    'InvalidImageTag',
    'ImageTagDoesNotMatchDigest',
    'ImageNotFound',
    'MissingDigestAndTag',
    'ImageReferencedByManifestList',
    'KmsError',
  ],
  { default: undefined },
)

export const ImageFailureReasonSchema = t.String()

export const ImageFailureSchema = t.Object(
  {
    imageId: t.Optional(t.Intersect([ImageIdentifierSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([ImageFailureCodeSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([ImageFailureReasonSchema, t.Unknown()])),
  },
  { description: 'An object representing an Amazon ECR image failure.' },
)

export const ImageFailureListSchema = t.Array(ImageFailureSchema)

export const BatchDeleteImageResponseSchema = t.Object(
  {
    imageIds: t.Optional(t.Intersect([ImageIdentifierListSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([ImageFailureListSchema, t.Unknown()])),
  },
  {
    example: {
      failures: [],
      imageIds: [
        {
          imageDigest: 'sha256:examplee6d1e504117a17000003d3753086354a38375961f2e665416ef4b1b2f',
          imageTag: 'precise',
        },
      ],
    },
  },
)

export const BatchDeleteImageRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageIds: t.Intersect([ImageIdentifierListSchema, t.Unknown()]),
  },
  {
    title: 'BatchDeleteImageRequest',
    description:
      'Deletes specified images within a specified repository. Images are specified with either the <code>imageTag</code> or <code>imageDigest</code>.',
  },
)

export const ImageManifestSchema = t.String({ minLength: 1, maxLength: 4194304 })

export const ImageSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    imageId: t.Optional(t.Intersect([ImageIdentifierSchema, t.Unknown()])),
    imageManifest: t.Optional(t.Intersect([ImageManifestSchema, t.Unknown()])),
    imageManifestMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
  },
  { description: 'An object representing an Amazon ECR image.' },
)

export const ImageListSchema = t.Array(ImageSchema)

export const BatchGetImageResponseSchema = t.Object(
  {
    images: t.Optional(t.Intersect([ImageListSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([ImageFailureListSchema, t.Unknown()])),
  },
  {
    example: {
      failures: [],
      images: [
        {
          imageId: {
            imageDigest: 'sha256:example76bdff6d83a09ba2a818f0d00000063724a9ac3ba5019c56f74ebf42a',
            imageTag: 'precise',
          },
          imageManifest: '{\n "schemaVersion": 1,\n "name": "ubuntu",\n "tag": "precise",\n...',
          registryId: '244698725403',
          repositoryName: 'ubuntu',
        },
      ],
    },
  },
)

export const MediaTypeListSchema = t.Array(MediaTypeSchema, { minItems: 1, maxItems: 100 })

export const BatchGetImageRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageIds: t.Intersect([ImageIdentifierListSchema, t.Unknown()]),
    acceptedMediaTypes: t.Optional(t.Intersect([MediaTypeListSchema, t.Unknown()])),
  },
  { title: 'BatchGetImageRequest' },
)

export const ArnSchema = t.String()

export const ScanOnPushFlagSchema = t.Boolean()

export const ScanFrequencySchema = t.UnionEnum(['SCAN_ON_PUSH', 'CONTINUOUS_SCAN', 'MANUAL'], {
  default: undefined,
})

export const ScanningRepositoryFilterValueSchema = t.String({
  pattern: '^[a-z0-9*](?:[._\\-/a-z0-9*]?[a-z0-9*]+)*$',
  minLength: 1,
  maxLength: 255,
})

export const ScanningRepositoryFilterTypeSchema = t.Literal('WILDCARD')

export const ScanningRepositoryFilterSchema = t.Object(
  {
    filter: t.Intersect([ScanningRepositoryFilterValueSchema, t.Unknown()]),
    filterType: t.Intersect([ScanningRepositoryFilterTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The details of a scanning repository filter. For more information on how to use filters, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html#image-scanning-filters">Using filters</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
  },
)

export const ScanningRepositoryFilterListSchema = t.Array(ScanningRepositoryFilterSchema, {
  minItems: 0,
  maxItems: 100,
})

export const RepositoryScanningConfigurationSchema = t.Object(
  {
    repositoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    scanOnPush: t.Optional(t.Intersect([ScanOnPushFlagSchema, t.Unknown()])),
    scanFrequency: t.Optional(t.Intersect([ScanFrequencySchema, t.Unknown()])),
    appliedScanFilters: t.Optional(t.Intersect([ScanningRepositoryFilterListSchema, t.Unknown()])),
  },
  { description: 'The details of the scanning configuration for a repository.' },
)

export const RepositoryScanningConfigurationListSchema = t.Array(
  RepositoryScanningConfigurationSchema,
)

export const ScanningConfigurationFailureCodeSchema = t.Literal('REPOSITORY_NOT_FOUND')

export const ScanningConfigurationFailureReasonSchema = t.String()

export const RepositoryScanningConfigurationFailureSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([ScanningConfigurationFailureCodeSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([ScanningConfigurationFailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'The details about any failures associated with the scanning configuration of a repository.',
  },
)

export const RepositoryScanningConfigurationFailureListSchema = t.Array(
  RepositoryScanningConfigurationFailureSchema,
)

export const BatchGetRepositoryScanningConfigurationResponseSchema = t.Object({
  scanningConfigurations: t.Optional(
    t.Intersect([RepositoryScanningConfigurationListSchema, t.Unknown()]),
  ),
  failures: t.Optional(
    t.Intersect([RepositoryScanningConfigurationFailureListSchema, t.Unknown()]),
  ),
})

export const ScanningConfigurationRepositoryNameListSchema = t.Array(RepositoryNameSchema, {
  minItems: 1,
  maxItems: 25,
})

export const BatchGetRepositoryScanningConfigurationRequestSchema = t.Object(
  { repositoryNames: t.Intersect([ScanningConfigurationRepositoryNameListSchema, t.Unknown()]) },
  { title: 'BatchGetRepositoryScanningConfigurationRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const UploadIdSchema = t.String({
  pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
})

export const CompleteLayerUploadResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  uploadId: t.Optional(t.Intersect([UploadIdSchema, t.Unknown()])),
  layerDigest: t.Optional(t.Intersect([LayerDigestSchema, t.Unknown()])),
})

export const LayerDigestListSchema = t.Array(LayerDigestSchema, { minItems: 1, maxItems: 100 })

export const CompleteLayerUploadRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    uploadId: t.Intersect([UploadIdSchema, t.Unknown()]),
    layerDigests: t.Intersect([LayerDigestListSchema, t.Unknown()]),
  },
  { title: 'CompleteLayerUploadRequest' },
)

export const UploadNotFoundExceptionSchema = t.Unknown()

export const InvalidLayerExceptionSchema = t.Unknown()

export const LayerPartTooSmallExceptionSchema = t.Unknown()

export const LayerAlreadyExistsExceptionSchema = t.Unknown()

export const EmptyUploadExceptionSchema = t.Unknown()

export const KmsExceptionSchema = t.Unknown()

export const PullThroughCacheRuleRepositoryPrefixSchema = t.String({
  pattern: '[a-z0-9]+(?:[._-][a-z0-9]+)*',
  minLength: 2,
  maxLength: 20,
})

export const UrlSchema = t.String()

export const CreationTimestampSchema = t.Date()

export const CreatePullThroughCacheRuleResponseSchema = t.Object({
  ecrRepositoryPrefix: t.Optional(
    t.Intersect([PullThroughCacheRuleRepositoryPrefixSchema, t.Unknown()]),
  ),
  upstreamRegistryUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreationTimestampSchema, t.Unknown()])),
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
})

export const CreatePullThroughCacheRuleRequestSchema = t.Object(
  {
    ecrRepositoryPrefix: t.Intersect([PullThroughCacheRuleRepositoryPrefixSchema, t.Unknown()]),
    upstreamRegistryUrl: t.Intersect([UrlSchema, t.Unknown()]),
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  },
  { title: 'CreatePullThroughCacheRuleRequest' },
)

export const PullThroughCacheRuleAlreadyExistsExceptionSchema = t.Unknown()

export const UnsupportedUpstreamRegistryExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ImageTagMutabilitySchema = t.UnionEnum(['MUTABLE', 'IMMUTABLE'], {
  default: undefined,
})

export const ImageScanningConfigurationSchema = t.Object(
  { scanOnPush: t.Optional(t.Intersect([ScanOnPushFlagSchema, t.Unknown()])) },
  { description: 'The image scanning configuration for a repository.' },
)

export const EncryptionTypeSchema = t.UnionEnum(['AES256', 'KMS'], { default: undefined })

export const KmsKeySchema = t.String({ minLength: 1, maxLength: 2048 })

export const EncryptionConfigurationSchema = t.Object(
  {
    encryptionType: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
    kmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
  },
  {
    description:
      '<p>The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.</p> <p>By default, when no encryption configuration is set or the <code>AES256</code> encryption type is used, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts your data at rest using an AES-256 encryption algorithm. This does not require any action on your part.</p> <p>For more control over the encryption of the contents of your repository, you can use server-side encryption with Key Management Service key stored in Key Management Service (KMS) to encrypt your images. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html">Amazon ECR encryption at rest</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
  },
)

export const RepositorySchema = t.Object(
  {
    repositoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    repositoryUri: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreationTimestampSchema, t.Unknown()])),
    imageTagMutability: t.Optional(t.Intersect([ImageTagMutabilitySchema, t.Unknown()])),
    imageScanningConfiguration: t.Optional(ImageScanningConfigurationSchema),
    encryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
  },
  { description: 'An object representing a repository.' },
)

export const CreateRepositoryResponseSchema = t.Object(
  { repository: t.Optional(t.Intersect([RepositorySchema, t.Unknown()])) },
  {
    example: {
      repository: {
        registryId: 12345678901,
        repositoryArn: 'arn:aws:ecr:us-west-2:012345678901:repository/project-a/nginx-web-app',
        repositoryName: 'project-a/nginx-web-app',
      },
    },
  },
)

export const TagKeySchema = t.String()

export const TagValueSchema = t.String()

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata to apply to a resource to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateRepositoryRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    imageTagMutability: t.Optional(t.Intersect([ImageTagMutabilitySchema, t.Unknown()])),
    imageScanningConfiguration: t.Optional(
      t.Intersect([ImageScanningConfigurationSchema, t.Unknown()]),
    ),
    encryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
  },
  { title: 'CreateRepositoryRequest' },
)

export const InvalidTagParameterExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const RepositoryAlreadyExistsExceptionSchema = t.Unknown()

export const LifecyclePolicyTextSchema = t.String({ minLength: 100, maxLength: 30720 })

export const EvaluationTimestampSchema = t.Date()

export const DeleteLifecyclePolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  lifecyclePolicyText: t.Optional(t.Intersect([LifecyclePolicyTextSchema, t.Unknown()])),
  lastEvaluatedAt: t.Optional(t.Intersect([EvaluationTimestampSchema, t.Unknown()])),
})

export const DeleteLifecyclePolicyRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'DeleteLifecyclePolicyRequest' },
)

export const LifecyclePolicyNotFoundExceptionSchema = t.Unknown()

export const DeletePullThroughCacheRuleResponseSchema = t.Object({
  ecrRepositoryPrefix: t.Optional(
    t.Intersect([PullThroughCacheRuleRepositoryPrefixSchema, t.Unknown()]),
  ),
  upstreamRegistryUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreationTimestampSchema, t.Unknown()])),
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
})

export const DeletePullThroughCacheRuleRequestSchema = t.Object(
  {
    ecrRepositoryPrefix: t.Intersect([PullThroughCacheRuleRepositoryPrefixSchema, t.Unknown()]),
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  },
  { title: 'DeletePullThroughCacheRuleRequest' },
)

export const PullThroughCacheRuleNotFoundExceptionSchema = t.Unknown()

export const RegistryPolicyTextSchema = t.String({ minLength: 0, maxLength: 10240 })

export const DeleteRegistryPolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  policyText: t.Optional(t.Intersect([RegistryPolicyTextSchema, t.Unknown()])),
})

export const DeleteRegistryPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteRegistryPolicyRequest' },
)

export const RegistryPolicyNotFoundExceptionSchema = t.Unknown()

export const DeleteRepositoryResponseSchema = t.Object(
  { repository: t.Optional(t.Intersect([RepositorySchema, t.Unknown()])) },
  {
    example: {
      repository: {
        registryId: 12345678901,
        repositoryArn: 'arn:aws:ecr:us-west-2:012345678901:repository/ubuntu',
        repositoryName: 'ubuntu',
      },
    },
  },
)

export const ForceFlagSchema = t.Boolean()

export const DeleteRepositoryRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    force: t.Optional(t.Intersect([ForceFlagSchema, t.Unknown()])),
  },
  { title: 'DeleteRepositoryRequest' },
)

export const RepositoryNotEmptyExceptionSchema = t.Unknown()

export const RepositoryPolicyTextSchema = t.String({ minLength: 0, maxLength: 10240 })

export const DeleteRepositoryPolicyResponseSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    policyText: t.Optional(t.Intersect([RepositoryPolicyTextSchema, t.Unknown()])),
  },
  { example: { policyText: '{ ... }', registryId: 12345678901, repositoryName: 'ubuntu' } },
)

export const DeleteRepositoryPolicyRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'DeleteRepositoryPolicyRequest' },
)

export const RepositoryPolicyNotFoundExceptionSchema = t.Unknown()

export const RegionSchema = t.String({ pattern: '[0-9a-z-]{2,25}', minLength: 2, maxLength: 25 })

export const ReplicationStatusSchema = t.UnionEnum(['IN_PROGRESS', 'COMPLETE', 'FAILED'], {
  default: undefined,
})

export const ReplicationErrorSchema = t.String()

export const ImageReplicationStatusSchema = t.Object(
  {
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ReplicationStatusSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([ReplicationErrorSchema, t.Unknown()])),
  },
  { description: 'The status of the replication process for an image.' },
)

export const ImageReplicationStatusListSchema = t.Array(ImageReplicationStatusSchema)

export const DescribeImageReplicationStatusResponseSchema = t.Object({
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  imageId: t.Optional(ImageIdentifierSchema),
  replicationStatuses: t.Optional(t.Intersect([ImageReplicationStatusListSchema, t.Unknown()])),
})

export const DescribeImageReplicationStatusRequestSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageId: ImageIdentifierSchema,
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  },
  { title: 'DescribeImageReplicationStatusRequest' },
)

export const ImageNotFoundExceptionSchema = t.Unknown()

export const ScanStatusSchema = t.UnionEnum(
  [
    'IN_PROGRESS',
    'COMPLETE',
    'FAILED',
    'UNSUPPORTED_IMAGE',
    'ACTIVE',
    'PENDING',
    'SCAN_ELIGIBILITY_EXPIRED',
    'FINDINGS_UNAVAILABLE',
  ],
  { default: undefined },
)

export const ScanStatusDescriptionSchema = t.String()

export const ImageScanStatusSchema = t.Object(
  {
    status: t.Optional(t.Intersect([ScanStatusSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ScanStatusDescriptionSchema, t.Unknown()])),
  },
  { description: 'The current status of an image scan.' },
)

export const ScanTimestampSchema = t.Date()

export const VulnerabilitySourceUpdateTimestampSchema = t.Date()

export const SeverityCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const FindingSeverityCountsSchema = t.Record(t.String(), SeverityCountSchema)

export const FindingNameSchema = t.String()

export const FindingDescriptionSchema = t.String()

export const FindingSeveritySchema = t.UnionEnum(
  ['INFORMATIONAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL', 'UNDEFINED'],
  { default: undefined },
)

export const AttributeKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const AttributeValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const AttributeSchema = t.Object(
  {
    key: t.Intersect([AttributeKeySchema, t.Unknown()]),
    value: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  { description: 'This data type is used in the <a>ImageScanFinding</a> data type.' },
)

export const AttributeListSchema = t.Array(AttributeSchema, { minItems: 0, maxItems: 50 })

export const ImageScanFindingSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FindingNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([FindingDescriptionSchema, t.Unknown()])),
    uri: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    severity: t.Optional(t.Intersect([FindingSeveritySchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributeListSchema, t.Unknown()])),
  },
  { description: 'Contains information about an image scan finding.' },
)

export const ImageScanFindingListSchema = t.Array(ImageScanFindingSchema)

export const FindingArnSchema = t.String()

export const DateSchema = t.Date()

export const BaseScoreSchema = t.Number({ format: 'double' })

export const ScoringVectorSchema = t.String()

export const SourceSchema = t.String()

export const VersionSchema = t.String()

export const CvssScoreSchema = t.Object(
  {
    baseScore: t.Optional(t.Intersect([BaseScoreSchema, t.Unknown()])),
    scoringVector: t.Optional(t.Intersect([ScoringVectorSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { description: 'The CVSS score for a finding.' },
)

export const CvssScoreListSchema = t.Array(CvssScoreSchema)

export const ReferenceUrlsListSchema = t.Array(UrlSchema)

export const RelatedVulnerabilitySchema = t.String()

export const RelatedVulnerabilitiesListSchema = t.Array(RelatedVulnerabilitySchema)

export const SeveritySchema = t.String()

export const VulnerabilityIdSchema = t.String()

export const ArchSchema = t.String()

export const EpochSchema = t.Integer({ maximum: 9007199254740991 })

export const FilePathSchema = t.String()

export const VulnerablePackageNameSchema = t.String()

export const PackageManagerSchema = t.String()

export const ReleaseSchema = t.String()

export const SourceLayerHashSchema = t.String()

export const VulnerablePackageSchema = t.Object(
  {
    arch: t.Optional(t.Intersect([ArchSchema, t.Unknown()])),
    epoch: t.Optional(t.Intersect([EpochSchema, t.Unknown()])),
    filePath: t.Optional(t.Intersect([FilePathSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([VulnerablePackageNameSchema, t.Unknown()])),
    packageManager: t.Optional(t.Intersect([PackageManagerSchema, t.Unknown()])),
    release: t.Optional(t.Intersect([ReleaseSchema, t.Unknown()])),
    sourceLayerHash: t.Optional(t.Intersect([SourceLayerHashSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { description: 'Information on the vulnerable package identified by a finding.' },
)

export const VulnerablePackagesListSchema = t.Array(VulnerablePackageSchema)

export const PackageVulnerabilityDetailsSchema = t.Object(
  {
    cvss: t.Optional(t.Intersect([CvssScoreListSchema, t.Unknown()])),
    referenceUrls: t.Optional(t.Intersect([ReferenceUrlsListSchema, t.Unknown()])),
    relatedVulnerabilities: t.Optional(
      t.Intersect([RelatedVulnerabilitiesListSchema, t.Unknown()]),
    ),
    source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    sourceUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    vendorCreatedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    vendorSeverity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
    vendorUpdatedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    vulnerabilityId: t.Optional(t.Intersect([VulnerabilityIdSchema, t.Unknown()])),
    vulnerablePackages: t.Optional(t.Intersect([VulnerablePackagesListSchema, t.Unknown()])),
  },
  { description: 'Information about a package vulnerability finding.' },
)

export const RecommendationTextSchema = t.String()

export const RecommendationSchema = t.Object(
  {
    url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    text: t.Optional(t.Intersect([RecommendationTextSchema, t.Unknown()])),
  },
  { description: 'Details about the recommended course of action to remediate the finding.' },
)

export const RemediationSchema = t.Object(
  { recommendation: t.Optional(t.Intersect([RecommendationSchema, t.Unknown()])) },
  { description: 'Information on how to remediate a finding.' },
)

export const AuthorSchema = t.String()

export const ImageTagsListSchema = t.Array(ImageTagSchema)

export const PlatformSchema = t.String()

export const AwsEcrContainerImageDetailsSchema = t.Object(
  {
    architecture: t.Optional(t.Intersect([ArchSchema, t.Unknown()])),
    author: t.Optional(t.Intersect([AuthorSchema, t.Unknown()])),
    imageHash: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    imageTags: t.Optional(t.Intersect([ImageTagsListSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    pushedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    registry: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  },
  { description: 'The image details of the Amazon ECR container image.' },
)

export const ResourceDetailsSchema = t.Object(
  {
    awsEcrContainerImage: t.Optional(t.Intersect([AwsEcrContainerImageDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains details about the resource involved in the finding.' },
)

export const ResourceIdSchema = t.String()

export const TagsSchema = t.Record(t.String(), TagValueSchema)

export const TypeSchema = t.String()

export const ResourceSchema = t.Object(
  {
    details: t.Optional(t.Intersect([ResourceDetailsSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  },
  { description: 'Details about the resource involved in a finding.' },
)

export const ResourceListSchema = t.Array(ResourceSchema)

export const ScoreSchema = t.Number({ format: 'double' })

export const MetricSchema = t.String()

export const ReasonSchema = t.String()

export const CvssScoreAdjustmentSchema = t.Object(
  {
    metric: t.Optional(t.Intersect([MetricSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
  },
  { description: 'Details on adjustments Amazon Inspector made to the CVSS score for a finding.' },
)

export const CvssScoreAdjustmentListSchema = t.Array(CvssScoreAdjustmentSchema)

export const CvssScoreDetailsSchema = t.Object(
  {
    adjustments: t.Optional(t.Intersect([CvssScoreAdjustmentListSchema, t.Unknown()])),
    score: t.Optional(t.Intersect([ScoreSchema, t.Unknown()])),
    scoreSource: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    scoringVector: t.Optional(t.Intersect([ScoringVectorSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { description: 'Information about the CVSS score.' },
)

export const ScoreDetailsSchema = t.Object(
  { cvss: t.Optional(t.Intersect([CvssScoreDetailsSchema, t.Unknown()])) },
  { description: 'Information about the Amazon Inspector score given to a finding.' },
)

export const StatusSchema = t.String()

export const TitleSchema = t.String()

export const EnhancedImageScanFindingSchema = t.Object(
  {
    awsAccountId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([FindingDescriptionSchema, t.Unknown()])),
    findingArn: t.Optional(t.Intersect([FindingArnSchema, t.Unknown()])),
    firstObservedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastObservedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    packageVulnerabilityDetails: t.Optional(
      t.Intersect([PackageVulnerabilityDetailsSchema, t.Unknown()]),
    ),
    remediation: t.Optional(t.Intersect([RemediationSchema, t.Unknown()])),
    resources: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    score: t.Optional(t.Intersect([ScoreSchema, t.Unknown()])),
    scoreDetails: t.Optional(t.Intersect([ScoreDetailsSchema, t.Unknown()])),
    severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    title: t.Optional(t.Intersect([TitleSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'The details of an enhanced image scan. This is returned when enhanced scanning is enabled for your private registry.',
  },
)

export const EnhancedImageScanFindingListSchema = t.Array(EnhancedImageScanFindingSchema)

export const ImageScanFindingsSchema = t.Object(
  {
    imageScanCompletedAt: t.Optional(t.Intersect([ScanTimestampSchema, t.Unknown()])),
    vulnerabilitySourceUpdatedAt: t.Optional(
      t.Intersect([VulnerabilitySourceUpdateTimestampSchema, t.Unknown()]),
    ),
    findingSeverityCounts: t.Optional(t.Intersect([FindingSeverityCountsSchema, t.Unknown()])),
    findings: t.Optional(t.Intersect([ImageScanFindingListSchema, t.Unknown()])),
    enhancedFindings: t.Optional(t.Intersect([EnhancedImageScanFindingListSchema, t.Unknown()])),
  },
  { description: 'The details of an image scan.' },
)

export const NextTokenSchema = t.String()

export const DescribeImageScanFindingsResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  imageId: t.Optional(ImageIdentifierSchema),
  imageScanStatus: t.Optional(t.Intersect([ImageScanStatusSchema, t.Unknown()])),
  imageScanFindings: t.Optional(t.Intersect([ImageScanFindingsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeImageScanFindingsRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageId: ImageIdentifierSchema,
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeImageScanFindingsRequest' },
)

export const ScanNotFoundExceptionSchema = t.Unknown()

export const ImageTagListSchema = t.Array(ImageTagSchema)

export const ImageSizeInBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const PushTimestampSchema = t.Date()

export const ImageScanFindingsSummarySchema = t.Object(
  {
    imageScanCompletedAt: t.Optional(t.Intersect([ScanTimestampSchema, t.Unknown()])),
    vulnerabilitySourceUpdatedAt: t.Optional(
      t.Intersect([VulnerabilitySourceUpdateTimestampSchema, t.Unknown()]),
    ),
    findingSeverityCounts: t.Optional(t.Intersect([FindingSeverityCountsSchema, t.Unknown()])),
  },
  { description: 'A summary of the last completed image scan.' },
)

export const RecordedPullTimestampSchema = t.Date()

export const ImageDetailSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    imageTags: t.Optional(t.Intersect([ImageTagListSchema, t.Unknown()])),
    imageSizeInBytes: t.Optional(t.Intersect([ImageSizeInBytesSchema, t.Unknown()])),
    imagePushedAt: t.Optional(t.Intersect([PushTimestampSchema, t.Unknown()])),
    imageScanStatus: t.Optional(t.Intersect([ImageScanStatusSchema, t.Unknown()])),
    imageScanFindingsSummary: t.Optional(
      t.Intersect([ImageScanFindingsSummarySchema, t.Unknown()]),
    ),
    imageManifestMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    artifactMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    lastRecordedPullTime: t.Optional(t.Intersect([RecordedPullTimestampSchema, t.Unknown()])),
  },
  {
    description: 'An object that describes an image returned by a <a>DescribeImages</a> operation.',
  },
)

export const ImageDetailListSchema = t.Array(ImageDetailSchema)

export const DescribeImagesResponseSchema = t.Object({
  imageDetails: t.Optional(t.Intersect([ImageDetailListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagStatusSchema = t.UnionEnum(['TAGGED', 'UNTAGGED', 'ANY'], { default: undefined })

export const DescribeImagesFilterSchema = t.Object(
  { tagStatus: t.Optional(t.Intersect([TagStatusSchema, t.Unknown()])) },
  { description: 'An object representing a filter on a <a>DescribeImages</a> operation.' },
)

export const DescribeImagesRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageIds: t.Optional(t.Intersect([ImageIdentifierListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([DescribeImagesFilterSchema, t.Unknown()])),
  },
  { title: 'DescribeImagesRequest' },
)

export const PullThroughCacheRuleSchema = t.Object(
  {
    ecrRepositoryPrefix: t.Optional(
      t.Intersect([PullThroughCacheRuleRepositoryPrefixSchema, t.Unknown()]),
    ),
    upstreamRegistryUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreationTimestampSchema, t.Unknown()])),
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  },
  { description: 'The details of a pull through cache rule.' },
)

export const PullThroughCacheRuleListSchema = t.Array(PullThroughCacheRuleSchema)

export const DescribePullThroughCacheRulesResponseSchema = t.Object({
  pullThroughCacheRules: t.Optional(t.Intersect([PullThroughCacheRuleListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PullThroughCacheRuleRepositoryPrefixListSchema = t.Array(
  PullThroughCacheRuleRepositoryPrefixSchema,
  { minItems: 1, maxItems: 100 },
)

export const DescribePullThroughCacheRulesRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    ecrRepositoryPrefixes: t.Optional(
      t.Intersect([PullThroughCacheRuleRepositoryPrefixListSchema, t.Unknown()]),
    ),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribePullThroughCacheRulesRequest' },
)

export const ReplicationDestinationSchema = t.Object(
  {
    region: t.Intersect([RegionSchema, t.Unknown()]),
    registryId: t.Intersect([RegistryIdSchema, t.Unknown()]),
  },
  { description: 'An array of objects representing the destination for a replication rule.' },
)

export const ReplicationDestinationListSchema = t.Array(ReplicationDestinationSchema, {
  minItems: 0,
  maxItems: 25,
})

export const RepositoryFilterValueSchema = t.String({
  pattern: '^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$',
  minLength: 2,
  maxLength: 256,
})

export const RepositoryFilterTypeSchema = t.Literal('PREFIX_MATCH')

export const RepositoryFilterSchema = t.Object(
  {
    filter: t.Intersect([RepositoryFilterValueSchema, t.Unknown()]),
    filterType: t.Intersect([RepositoryFilterTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The filter settings used with image replication. Specifying a repository filter to a replication rule provides a method for controlling which repositories in a private registry are replicated. If no repository filter is specified, all images in the repository are replicated.',
  },
)

export const RepositoryFilterListSchema = t.Array(RepositoryFilterSchema, {
  minItems: 1,
  maxItems: 100,
})

export const ReplicationRuleSchema = t.Object(
  {
    destinations: t.Intersect([ReplicationDestinationListSchema, t.Unknown()]),
    repositoryFilters: t.Optional(t.Intersect([RepositoryFilterListSchema, t.Unknown()])),
  },
  {
    description:
      'An array of objects representing the replication destinations and repository filters for a replication configuration.',
  },
)

export const ReplicationRuleListSchema = t.Array(ReplicationRuleSchema, {
  minItems: 0,
  maxItems: 10,
})

export const ReplicationConfigurationSchema = t.Object(
  { rules: t.Intersect([ReplicationRuleListSchema, t.Unknown()]) },
  { description: 'The replication configuration for a registry.' },
)

export const DescribeRegistryResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  replicationConfiguration: t.Optional(t.Intersect([ReplicationConfigurationSchema, t.Unknown()])),
})

export const DescribeRegistryRequestSchema = t.Object({}, { title: 'DescribeRegistryRequest' })

export const RepositoryListSchema = t.Array(RepositorySchema)

export const DescribeRepositoriesResponseSchema = t.Object(
  {
    repositories: t.Optional(t.Intersect([RepositoryListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      repositories: [
        {
          registryId: 12345678910,
          repositoryArn: 'arn:aws:ecr:us-west-2:012345678910:repository/ubuntu',
          repositoryName: 'ubuntu',
        },
        {
          registryId: 12345678910,
          repositoryArn: 'arn:aws:ecr:us-west-2:012345678910:repository/test',
          repositoryName: 'test',
        },
      ],
    },
  },
)

export const RepositoryNameListSchema = t.Array(RepositoryNameSchema, {
  minItems: 1,
  maxItems: 100,
})

export const DescribeRepositoriesRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryNames: t.Optional(t.Intersect([RepositoryNameListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeRepositoriesRequest' },
)

export const Base64Schema = t.String({ pattern: '^\\S+$' })

export const ExpirationTimestampSchema = t.Date()

export const ProxyEndpointSchema = t.String()

export const AuthorizationDataSchema = t.Object(
  {
    authorizationToken: t.Optional(t.Intersect([Base64Schema, t.Unknown()])),
    expiresAt: t.Optional(t.Intersect([ExpirationTimestampSchema, t.Unknown()])),
    proxyEndpoint: t.Optional(t.Intersect([ProxyEndpointSchema, t.Unknown()])),
  },
  { description: 'An object representing authorization data for an Amazon ECR registry.' },
)

export const AuthorizationDataListSchema = t.Array(AuthorizationDataSchema)

export const GetAuthorizationTokenResponseSchema = t.Object(
  { authorizationData: t.Optional(t.Intersect([AuthorizationDataListSchema, t.Unknown()])) },
  {
    example: {
      authorizationData: [
        {
          authorizationToken: 'QVdTOkN...',
          expiresAt: '1470951892432',
          proxyEndpoint: 'https://012345678901.dkr.ecr.us-west-2.amazonaws.com',
        },
      ],
    },
  },
)

export const GetAuthorizationTokenRegistryIdListSchema = t.Array(RegistryIdSchema, {
  minItems: 1,
  maxItems: 10,
})

export const GetAuthorizationTokenRequestSchema = t.Object(
  {
    registryIds: t.Optional(t.Intersect([GetAuthorizationTokenRegistryIdListSchema, t.Unknown()])),
  },
  { title: 'GetAuthorizationTokenRequest' },
)

export const GetDownloadUrlForLayerResponseSchema = t.Object({
  downloadUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  layerDigest: t.Optional(t.Intersect([LayerDigestSchema, t.Unknown()])),
})

export const GetDownloadUrlForLayerRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    layerDigest: t.Intersect([LayerDigestSchema, t.Unknown()]),
  },
  { title: 'GetDownloadUrlForLayerRequest' },
)

export const LayersNotFoundExceptionSchema = t.Unknown()

export const LayerInaccessibleExceptionSchema = t.Unknown()

export const GetLifecyclePolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  lifecyclePolicyText: t.Optional(t.Intersect([LifecyclePolicyTextSchema, t.Unknown()])),
  lastEvaluatedAt: t.Optional(t.Intersect([EvaluationTimestampSchema, t.Unknown()])),
})

export const GetLifecyclePolicyRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'GetLifecyclePolicyRequest' },
)

export const LifecyclePolicyPreviewStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'COMPLETE', 'EXPIRED', 'FAILED'],
  { default: undefined },
)

export const ImageActionTypeSchema = t.Literal('EXPIRE')

export const LifecyclePolicyRuleActionSchema = t.Object(
  { type: t.Optional(t.Intersect([ImageActionTypeSchema, t.Unknown()])) },
  { description: 'The type of action to be taken.' },
)

export const LifecyclePolicyRulePrioritySchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const LifecyclePolicyPreviewResultSchema = t.Object(
  {
    imageTags: t.Optional(t.Intersect([ImageTagListSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    imagePushedAt: t.Optional(t.Intersect([PushTimestampSchema, t.Unknown()])),
    action: t.Optional(t.Intersect([LifecyclePolicyRuleActionSchema, t.Unknown()])),
    appliedRulePriority: t.Optional(t.Intersect([LifecyclePolicyRulePrioritySchema, t.Unknown()])),
  },
  { description: 'The result of the lifecycle policy preview.' },
)

export const LifecyclePolicyPreviewResultListSchema = t.Array(LifecyclePolicyPreviewResultSchema)

export const ImageCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LifecyclePolicyPreviewSummarySchema = t.Object(
  { expiringImageTotalCount: t.Optional(t.Intersect([ImageCountSchema, t.Unknown()])) },
  { description: 'The summary of the lifecycle policy preview request.' },
)

export const GetLifecyclePolicyPreviewResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  lifecyclePolicyText: t.Optional(t.Intersect([LifecyclePolicyTextSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([LifecyclePolicyPreviewStatusSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  previewResults: t.Optional(t.Intersect([LifecyclePolicyPreviewResultListSchema, t.Unknown()])),
  summary: t.Optional(t.Intersect([LifecyclePolicyPreviewSummarySchema, t.Unknown()])),
})

export const LifecyclePreviewMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const LifecyclePolicyPreviewFilterSchema = t.Object(
  { tagStatus: t.Optional(t.Intersect([TagStatusSchema, t.Unknown()])) },
  { description: 'The filter for the lifecycle policy preview.' },
)

export const GetLifecyclePolicyPreviewRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageIds: t.Optional(t.Intersect([ImageIdentifierListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([LifecyclePreviewMaxResultsSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([LifecyclePolicyPreviewFilterSchema, t.Unknown()])),
  },
  { title: 'GetLifecyclePolicyPreviewRequest' },
)

export const LifecyclePolicyPreviewNotFoundExceptionSchema = t.Unknown()

export const GetRegistryPolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  policyText: t.Optional(t.Intersect([RegistryPolicyTextSchema, t.Unknown()])),
})

export const GetRegistryPolicyRequestSchema = t.Object({}, { title: 'GetRegistryPolicyRequest' })

export const ScanTypeSchema = t.UnionEnum(['BASIC', 'ENHANCED'], { default: undefined })

export const RegistryScanningRuleSchema = t.Object(
  {
    scanFrequency: t.Intersect([ScanFrequencySchema, t.Unknown()]),
    repositoryFilters: t.Intersect([ScanningRepositoryFilterListSchema, t.Unknown()]),
  },
  { description: 'The details of a scanning rule for a private registry.' },
)

export const RegistryScanningRuleListSchema = t.Array(RegistryScanningRuleSchema, {
  minItems: 0,
  maxItems: 2,
})

export const RegistryScanningConfigurationSchema = t.Object(
  {
    scanType: t.Optional(t.Intersect([ScanTypeSchema, t.Unknown()])),
    rules: t.Optional(t.Intersect([RegistryScanningRuleListSchema, t.Unknown()])),
  },
  { description: 'The scanning configuration for a private registry.' },
)

export const GetRegistryScanningConfigurationResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  scanningConfiguration: t.Optional(
    t.Intersect([RegistryScanningConfigurationSchema, t.Unknown()]),
  ),
})

export const GetRegistryScanningConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetRegistryScanningConfigurationRequest' },
)

export const GetRepositoryPolicyResponseSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    policyText: t.Optional(t.Intersect([RepositoryPolicyTextSchema, t.Unknown()])),
  },
  {
    example: {
      policyText:
        '{\n  "Version" : "2008-10-17",\n  "Statement" : [ {\n    "Sid" : "new statement",\n    "Effect" : "Allow",\n    "Principal" : {\n     "AWS" : "arn:aws:iam::012345678901:role/CodeDeployDemo"\n    },\n"Action" : [ "ecr:GetDownloadUrlForLayer", "ecr:BatchGetImage", "ecr:BatchCheckLayerAvailability" ]\n } ]\n}',
      registryId: 12345678901,
      repositoryName: 'ubuntu',
    },
  },
)

export const GetRepositoryPolicyRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'GetRepositoryPolicyRequest' },
)

export const PartSizeSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const InitiateLayerUploadResponseSchema = t.Object({
  uploadId: t.Optional(t.Intersect([UploadIdSchema, t.Unknown()])),
  partSize: t.Optional(t.Intersect([PartSizeSchema, t.Unknown()])),
})

export const InitiateLayerUploadRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'InitiateLayerUploadRequest' },
)

export const ListImagesResponseSchema = t.Object(
  {
    imageIds: t.Optional(t.Intersect([ImageIdentifierListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      imageIds: [
        {
          imageDigest: 'sha256:764f63476bdff6d83a09ba2a818f0d35757063724a9ac3ba5019c56f74ebf42a',
          imageTag: 'precise',
        },
      ],
    },
  },
)

export const ListImagesFilterSchema = t.Object(
  { tagStatus: t.Optional(t.Intersect([TagStatusSchema, t.Unknown()])) },
  { description: 'An object representing a filter on a <a>ListImages</a> operation.' },
)

export const ListImagesRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([ListImagesFilterSchema, t.Unknown()])),
  },
  { title: 'ListImagesRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { resourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const PutImageResponseSchema = t.Object({
  image: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
})

export const PutImageRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageManifest: t.Intersect([ImageManifestSchema, t.Unknown()]),
    imageManifestMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    imageTag: t.Optional(t.Intersect([ImageTagSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
  },
  { title: 'PutImageRequest' },
)

export const ImageAlreadyExistsExceptionSchema = t.Unknown()

export const ReferencedImagesNotFoundExceptionSchema = t.Unknown()

export const ImageTagAlreadyExistsExceptionSchema = t.Unknown()

export const ImageDigestDoesNotMatchExceptionSchema = t.Unknown()

export const PutImageScanningConfigurationResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  imageScanningConfiguration: t.Optional(
    t.Intersect([ImageScanningConfigurationSchema, t.Unknown()]),
  ),
})

export const PutImageScanningConfigurationRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageScanningConfiguration: t.Intersect([ImageScanningConfigurationSchema, t.Unknown()]),
  },
  { title: 'PutImageScanningConfigurationRequest' },
)

export const PutImageTagMutabilityResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  imageTagMutability: t.Optional(t.Intersect([ImageTagMutabilitySchema, t.Unknown()])),
})

export const PutImageTagMutabilityRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageTagMutability: t.Intersect([ImageTagMutabilitySchema, t.Unknown()]),
  },
  { title: 'PutImageTagMutabilityRequest' },
)

export const PutLifecyclePolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  lifecyclePolicyText: t.Optional(t.Intersect([LifecyclePolicyTextSchema, t.Unknown()])),
})

export const PutLifecyclePolicyRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    lifecyclePolicyText: t.Intersect([LifecyclePolicyTextSchema, t.Unknown()]),
  },
  { title: 'PutLifecyclePolicyRequest' },
)

export const PutRegistryPolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  policyText: t.Optional(t.Intersect([RegistryPolicyTextSchema, t.Unknown()])),
})

export const PutRegistryPolicyRequestSchema = t.Object(
  { policyText: t.Intersect([RegistryPolicyTextSchema, t.Unknown()]) },
  { title: 'PutRegistryPolicyRequest' },
)

export const PutRegistryScanningConfigurationResponseSchema = t.Object({
  registryScanningConfiguration: t.Optional(
    t.Intersect([RegistryScanningConfigurationSchema, t.Unknown()]),
  ),
})

export const PutRegistryScanningConfigurationRequestSchema = t.Object(
  {
    scanType: t.Optional(t.Intersect([ScanTypeSchema, t.Unknown()])),
    rules: t.Optional(t.Intersect([RegistryScanningRuleListSchema, t.Unknown()])),
  },
  { title: 'PutRegistryScanningConfigurationRequest' },
)

export const PutReplicationConfigurationResponseSchema = t.Object({
  replicationConfiguration: t.Optional(t.Intersect([ReplicationConfigurationSchema, t.Unknown()])),
})

export const PutReplicationConfigurationRequestSchema = t.Object(
  { replicationConfiguration: t.Intersect([ReplicationConfigurationSchema, t.Unknown()]) },
  { title: 'PutReplicationConfigurationRequest' },
)

export const SetRepositoryPolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  policyText: t.Optional(t.Intersect([RepositoryPolicyTextSchema, t.Unknown()])),
})

export const SetRepositoryPolicyRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    policyText: t.Intersect([RepositoryPolicyTextSchema, t.Unknown()]),
    force: t.Optional(t.Intersect([ForceFlagSchema, t.Unknown()])),
  },
  { title: 'SetRepositoryPolicyRequest' },
)

export const StartImageScanResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  imageId: t.Optional(ImageIdentifierSchema),
  imageScanStatus: t.Optional(t.Intersect([ImageScanStatusSchema, t.Unknown()])),
})

export const StartImageScanRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageId: ImageIdentifierSchema,
  },
  { title: 'StartImageScanRequest' },
)

export const UnsupportedImageTypeExceptionSchema = t.Unknown()

export const StartLifecyclePolicyPreviewResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  lifecyclePolicyText: t.Optional(t.Intersect([LifecyclePolicyTextSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([LifecyclePolicyPreviewStatusSchema, t.Unknown()])),
})

export const StartLifecyclePolicyPreviewRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    lifecyclePolicyText: t.Optional(t.Intersect([LifecyclePolicyTextSchema, t.Unknown()])),
  },
  { title: 'StartLifecyclePolicyPreviewRequest' },
)

export const LifecyclePolicyPreviewInProgressExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UploadLayerPartResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  uploadId: t.Optional(t.Intersect([UploadIdSchema, t.Unknown()])),
  lastByteReceived: t.Optional(t.Intersect([PartSizeSchema, t.Unknown()])),
})

export const LayerPartBlobSchema = t.String({ minLength: 0, maxLength: 20971520 })

export const UploadLayerPartRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    uploadId: t.Intersect([UploadIdSchema, t.Unknown()]),
    partFirstByte: t.Intersect([PartSizeSchema, t.Unknown()]),
    partLastByte: t.Intersect([PartSizeSchema, t.Unknown()]),
    layerPartBlob: t.Intersect([LayerPartBlobSchema, t.Unknown()]),
  },
  { title: 'UploadLayerPartRequest' },
)

export const InvalidLayerPartExceptionSchema = t.Unknown()
