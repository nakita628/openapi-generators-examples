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
  { description: 'An object that represents an Amazon ECR image layer.' },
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
  { description: 'An object that represents an Amazon ECR image layer failure.' },
)

export const LayerFailureListSchema = t.Array(LayerFailureSchema)

export const BatchCheckLayerAvailabilityResponseSchema = t.Object({
  layers: t.Optional(t.Intersect([LayerListSchema, t.Unknown()])),
  failures: t.Optional(t.Intersect([LayerFailureListSchema, t.Unknown()])),
})

export const RegistryIdOrAliasSchema = t.String({ minLength: 2, maxLength: 50 })

export const RepositoryNameSchema = t.String({
  pattern: '(?:[a-z0-9]+(?:[._-][a-z0-9]+)*/)*[a-z0-9]+(?:[._-][a-z0-9]+)*',
  minLength: 2,
  maxLength: 205,
})

export const BatchedOperationLayerDigestListSchema = t.Array(BatchedOperationLayerDigestSchema, {
  minItems: 1,
  maxItems: 100,
})

export const BatchCheckLayerAvailabilityRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdOrAliasSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    layerDigests: t.Intersect([BatchedOperationLayerDigestListSchema, t.Unknown()]),
  },
  { title: 'BatchCheckLayerAvailabilityRequest' },
)

export const RepositoryNotFoundExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const ServerExceptionSchema = t.Unknown()

export const RegistryNotFoundExceptionSchema = t.Unknown()

export const UnsupportedCommandExceptionSchema = t.Unknown()

export const ImageDigestSchema = t.String()

export const ImageTagSchema = t.String({ minLength: 1, maxLength: 300 })

export const ImageIdentifierSchema = t.Object(
  {
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    imageTag: t.Optional(t.Intersect([ImageTagSchema, t.Unknown()])),
  },
  { description: 'An object with identifying information for an Amazon ECR image.' },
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
  { description: 'An object that represents an Amazon ECR image failure.' },
)

export const ImageFailureListSchema = t.Array(ImageFailureSchema)

export const BatchDeleteImageResponseSchema = t.Object({
  imageIds: t.Optional(t.Intersect([ImageIdentifierListSchema, t.Unknown()])),
  failures: t.Optional(t.Intersect([ImageFailureListSchema, t.Unknown()])),
})

export const BatchDeleteImageRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdOrAliasSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageIds: t.Intersect([ImageIdentifierListSchema, t.Unknown()]),
  },
  { title: 'BatchDeleteImageRequest' },
)

export const RegistryIdSchema = t.String({ pattern: '[0-9]{12}' })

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
    registryId: t.Optional(t.Intersect([RegistryIdOrAliasSchema, t.Unknown()])),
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

export const ArnSchema = t.String({ minLength: 1, maxLength: 2048 })

export const UrlSchema = t.String()

export const CreationTimestampSchema = t.Date()

export const RepositorySchema = t.Object(
  {
    repositoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    repositoryUri: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreationTimestampSchema, t.Unknown()])),
  },
  { description: 'An object representing a repository.' },
)

export const RepositoryDescriptionSchema = t.String({ maxLength: 1024 })

export const ArchitectureSchema = t.String({ minLength: 1, maxLength: 50 })

export const ArchitectureListSchema = t.Array(ArchitectureSchema, { maxItems: 50 })

export const OperatingSystemSchema = t.String({ minLength: 1, maxLength: 50 })

export const OperatingSystemListSchema = t.Array(OperatingSystemSchema, { maxItems: 50 })

export const ResourceUrlSchema = t.String({ maxLength: 2048 })

export const AboutTextSchema = t.String({ maxLength: 25600 })

export const UsageTextSchema = t.String({ maxLength: 25600 })

export const MarketplaceCertifiedSchema = t.Boolean()

export const RepositoryCatalogDataSchema = t.Object(
  {
    description: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
    architectures: t.Optional(t.Intersect([ArchitectureListSchema, t.Unknown()])),
    operatingSystems: t.Optional(t.Intersect([OperatingSystemListSchema, t.Unknown()])),
    logoUrl: t.Optional(t.Intersect([ResourceUrlSchema, t.Unknown()])),
    aboutText: t.Optional(t.Intersect([AboutTextSchema, t.Unknown()])),
    usageText: t.Optional(t.Intersect([UsageTextSchema, t.Unknown()])),
    marketplaceCertified: t.Optional(t.Intersect([MarketplaceCertifiedSchema, t.Unknown()])),
  },
  {
    description:
      'The catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
  },
)

export const CreateRepositoryResponseSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositorySchema, t.Unknown()])),
  catalogData: t.Optional(RepositoryCatalogDataSchema),
})

export const LogoImageBlobSchema = t.String({ minLength: 0, maxLength: 512000 })

export const RepositoryCatalogDataInputSchema = t.Object(
  {
    description: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
    architectures: t.Optional(t.Intersect([ArchitectureListSchema, t.Unknown()])),
    operatingSystems: t.Optional(t.Intersect([OperatingSystemListSchema, t.Unknown()])),
    logoImageBlob: t.Optional(t.Intersect([LogoImageBlobSchema, t.Unknown()])),
    aboutText: t.Optional(t.Intersect([AboutTextSchema, t.Unknown()])),
    usageText: t.Optional(t.Intersect([UsageTextSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
  },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define both. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateRepositoryRequestSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    catalogData: t.Optional(t.Intersect([RepositoryCatalogDataInputSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRepositoryRequest' },
)

export const InvalidTagParameterExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const RepositoryAlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const DeleteRepositoryResponseSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositorySchema, t.Unknown()])),
})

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

export const DeleteRepositoryPolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  policyText: t.Optional(t.Intersect([RepositoryPolicyTextSchema, t.Unknown()])),
})

export const DeleteRepositoryPolicyRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'DeleteRepositoryPolicyRequest' },
)

export const RepositoryPolicyNotFoundExceptionSchema = t.Unknown()

export const ImageSizeInBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const PushTimestampSchema = t.Date()

export const ReferencedImageDetailSchema = t.Object(
  {
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    imageSizeInBytes: t.Optional(t.Intersect([ImageSizeInBytesSchema, t.Unknown()])),
    imagePushedAt: t.Optional(t.Intersect([PushTimestampSchema, t.Unknown()])),
    imageManifestMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    artifactMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
  },
  {
    description:
      'An object that describes the image tag details that are returned by a <a>DescribeImageTags</a> action.',
  },
)

export const ImageTagDetailSchema = t.Object(
  {
    imageTag: t.Optional(t.Intersect([ImageTagSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreationTimestampSchema, t.Unknown()])),
    imageDetail: t.Optional(t.Intersect([ReferencedImageDetailSchema, t.Unknown()])),
  },
  { description: 'An object that represents the image tag details for an image.' },
)

export const ImageTagDetailListSchema = t.Array(ImageTagDetailSchema)

export const NextTokenSchema = t.String()

export const DescribeImageTagsResponseSchema = t.Object({
  imageTagDetails: t.Optional(t.Intersect([ImageTagDetailListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeImageTagsRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeImageTagsRequest' },
)

export const ImageTagListSchema = t.Array(ImageTagSchema)

export const ImageDetailSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    imageTags: t.Optional(t.Intersect([ImageTagListSchema, t.Unknown()])),
    imageSizeInBytes: t.Optional(t.Intersect([ImageSizeInBytesSchema, t.Unknown()])),
    imagePushedAt: t.Optional(t.Intersect([PushTimestampSchema, t.Unknown()])),
    imageManifestMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    artifactMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
  },
  {
    description:
      "An object that describes an image that's returned by a <a>DescribeImages</a> operation.",
  },
)

export const ImageDetailListSchema = t.Array(ImageDetailSchema)

export const DescribeImagesResponseSchema = t.Object({
  imageDetails: t.Optional(t.Intersect([ImageDetailListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeImagesRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageIds: t.Optional(t.Intersect([ImageIdentifierListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeImagesRequest' },
)

export const ImageNotFoundExceptionSchema = t.Unknown()

export const RegistryVerifiedSchema = t.Boolean()

export const RegistryAliasNameSchema = t.String({
  pattern: '[a-z][a-z0-9]+(?:[._-][a-z0-9]+)*',
  minLength: 2,
  maxLength: 50,
})

export const RegistryAliasStatusSchema = t.UnionEnum(['ACTIVE', 'PENDING', 'REJECTED'], {
  default: undefined,
})

export const PrimaryRegistryAliasFlagSchema = t.Boolean()

export const DefaultRegistryAliasFlagSchema = t.Boolean()

export const RegistryAliasSchema = t.Object(
  {
    name: t.Intersect([RegistryAliasNameSchema, t.Unknown()]),
    status: t.Intersect([RegistryAliasStatusSchema, t.Unknown()]),
    primaryRegistryAlias: t.Intersect([PrimaryRegistryAliasFlagSchema, t.Unknown()]),
    defaultRegistryAlias: t.Intersect([DefaultRegistryAliasFlagSchema, t.Unknown()]),
  },
  {
    description:
      'An object representing the aliases for a public registry. A public registry is given an alias when it\'s created. However, a custom alias can be set using the Amazon ECR console. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html">Registries</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
  },
)

export const RegistryAliasListSchema = t.Array(RegistryAliasSchema)

export const RegistrySchema = t.Object(
  {
    registryId: t.Intersect([RegistryIdSchema, t.Unknown()]),
    registryArn: t.Intersect([ArnSchema, t.Unknown()]),
    registryUri: t.Intersect([UrlSchema, t.Unknown()]),
    verified: t.Intersect([RegistryVerifiedSchema, t.Unknown()]),
    aliases: t.Intersect([RegistryAliasListSchema, t.Unknown()]),
  },
  { description: 'The details of a public registry.' },
)

export const RegistryListSchema = t.Array(RegistrySchema)

export const DescribeRegistriesResponseSchema = t.Object({
  registries: t.Intersect([RegistryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeRegistriesRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeRegistriesRequest' },
)

export const RepositoryListSchema = t.Array(RepositorySchema)

export const DescribeRepositoriesResponseSchema = t.Object({
  repositories: t.Optional(t.Intersect([RepositoryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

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

export const AuthorizationDataSchema = t.Object(
  {
    authorizationToken: t.Optional(t.Intersect([Base64Schema, t.Unknown()])),
    expiresAt: t.Optional(t.Intersect([ExpirationTimestampSchema, t.Unknown()])),
  },
  { description: 'An authorization token data object that corresponds to a public registry.' },
)

export const GetAuthorizationTokenResponseSchema = t.Object({
  authorizationData: t.Optional(t.Intersect([AuthorizationDataSchema, t.Unknown()])),
})

export const GetAuthorizationTokenRequestSchema = t.Object(
  {},
  { title: 'GetAuthorizationTokenRequest' },
)

export const RegistryDisplayNameSchema = t.String({ minLength: 0, maxLength: 100 })

export const RegistryCatalogDataSchema = t.Object(
  { displayName: t.Optional(t.Intersect([RegistryDisplayNameSchema, t.Unknown()])) },
  { description: 'The metadata for a public registry.' },
)

export const GetRegistryCatalogDataResponseSchema = t.Object({
  registryCatalogData: t.Intersect([RegistryCatalogDataSchema, t.Unknown()]),
})

export const GetRegistryCatalogDataRequestSchema = t.Object(
  {},
  { title: 'GetRegistryCatalogDataRequest' },
)

export const GetRepositoryCatalogDataResponseSchema = t.Object({
  catalogData: t.Optional(t.Intersect([RepositoryCatalogDataSchema, t.Unknown()])),
})

export const GetRepositoryCatalogDataRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'GetRepositoryCatalogDataRequest' },
)

export const RepositoryCatalogDataNotFoundExceptionSchema = t.Unknown()

export const GetRepositoryPolicyResponseSchema = t.Object({
  registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  policyText: t.Optional(t.Intersect([RepositoryPolicyTextSchema, t.Unknown()])),
})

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
    registryId: t.Optional(t.Intersect([RegistryIdOrAliasSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'InitiateLayerUploadRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { resourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ImageManifestSchema = t.String({ minLength: 1, maxLength: 4194304 })

export const ImageSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdOrAliasSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    imageId: t.Optional(t.Intersect([ImageIdentifierSchema, t.Unknown()])),
    imageManifest: t.Optional(t.Intersect([ImageManifestSchema, t.Unknown()])),
    imageManifestMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
  },
  { description: 'An object that represents an Amazon ECR image.' },
)

export const PutImageResponseSchema = t.Object({
  image: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
})

export const PutImageRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdOrAliasSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    imageManifest: t.Intersect([ImageManifestSchema, t.Unknown()]),
    imageManifestMediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    imageTag: t.Optional(t.Intersect([ImageTagSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
  },
  { title: 'PutImageRequest' },
)

export const ImageAlreadyExistsExceptionSchema = t.Unknown()

export const LayersNotFoundExceptionSchema = t.Unknown()

export const ReferencedImagesNotFoundExceptionSchema = t.Unknown()

export const ImageTagAlreadyExistsExceptionSchema = t.Unknown()

export const ImageDigestDoesNotMatchExceptionSchema = t.Unknown()

export const PutRegistryCatalogDataResponseSchema = t.Object({
  registryCatalogData: t.Intersect([RegistryCatalogDataSchema, t.Unknown()]),
})

export const PutRegistryCatalogDataRequestSchema = t.Object(
  { displayName: t.Optional(t.Intersect([RegistryDisplayNameSchema, t.Unknown()])) },
  { title: 'PutRegistryCatalogDataRequest' },
)

export const PutRepositoryCatalogDataResponseSchema = t.Object({
  catalogData: t.Optional(t.Intersect([RepositoryCatalogDataSchema, t.Unknown()])),
})

export const PutRepositoryCatalogDataRequestSchema = t.Object(
  {
    registryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    catalogData: t.Intersect([RepositoryCatalogDataInputSchema, t.Unknown()]),
  },
  { title: 'PutRepositoryCatalogDataRequest' },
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

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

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
    registryId: t.Optional(t.Intersect([RegistryIdOrAliasSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    uploadId: t.Intersect([UploadIdSchema, t.Unknown()]),
    partFirstByte: t.Intersect([PartSizeSchema, t.Unknown()]),
    partLastByte: t.Intersect([PartSizeSchema, t.Unknown()]),
    layerPartBlob: t.Intersect([LayerPartBlobSchema, t.Unknown()]),
  },
  { title: 'UploadLayerPartRequest' },
)

export const InvalidLayerPartExceptionSchema = t.Unknown()
