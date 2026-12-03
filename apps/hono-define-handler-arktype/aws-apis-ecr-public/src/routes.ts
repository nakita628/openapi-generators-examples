import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LayerDigestSchema = type('string').and(/[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+/)

export type LayerDigest = typeof LayerDigestSchema.infer

export const LayerAvailabilitySchema = type("'AVAILABLE' | 'UNAVAILABLE'")

export type LayerAvailability = typeof LayerAvailabilitySchema.infer

export const LayerSizeInBytesSchema = type('number.integer')

export type LayerSizeInBytes = typeof LayerSizeInBytesSchema.infer

export const MediaTypeSchema = type('string')

export type MediaType = typeof MediaTypeSchema.infer

export const LayerSchema = type({
  'layerDigest?': type(LayerDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image layer.'),
  ),
  'layerAvailability?': type(LayerAvailabilitySchema).and(
    type('unknown').describe('The availability status of the image layer.'),
  ),
  'layerSize?': type(LayerSizeInBytesSchema).and(
    type('unknown').describe('The size, in bytes, of the image layer.'),
  ),
  'mediaType?': type(MediaTypeSchema).and(
    type('unknown').describe(
      'The media type of the layer, such as <code>application/vnd.docker.image.rootfs.diff.tar.gzip</code> or <code>application/vnd.oci.image.layer.v1.tar+gzip</code>.',
    ),
  ),
}).describe('An object that represents an Amazon ECR image layer.')

export type Layer = typeof LayerSchema.infer

export const LayerListSchema = type(LayerSchema).array()

export type LayerList = typeof LayerListSchema.infer

export const BatchedOperationLayerDigestSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type BatchedOperationLayerDigest = typeof BatchedOperationLayerDigestSchema.infer

export const LayerFailureCodeSchema = type("'InvalidLayerDigest' | 'MissingLayerDigest'")

export type LayerFailureCode = typeof LayerFailureCodeSchema.infer

export const LayerFailureReasonSchema = type('string')

export type LayerFailureReason = typeof LayerFailureReasonSchema.infer

export const LayerFailureSchema = type({
  'layerDigest?': type(BatchedOperationLayerDigestSchema).and(
    type('unknown').describe("The layer digest that's associated with the failure."),
  ),
  'failureCode?': type(LayerFailureCodeSchema).and(
    type('unknown').describe("The failure code that's associated with the failure."),
  ),
  'failureReason?': type(LayerFailureReasonSchema).and(
    type('unknown').describe('The reason for the failure.'),
  ),
}).describe('An object that represents an Amazon ECR image layer failure.')

export type LayerFailure = typeof LayerFailureSchema.infer

export const LayerFailureListSchema = type(LayerFailureSchema).array()

export type LayerFailureList = typeof LayerFailureListSchema.infer

export const BatchCheckLayerAvailabilityResponseSchema = type({
  'layers?': type(LayerListSchema).and(
    type('unknown').describe(
      'A list of image layer objects that correspond to the image layer references in the request.',
    ),
  ),
  'failures?': type(LayerFailureListSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type BatchCheckLayerAvailabilityResponse =
  typeof BatchCheckLayerAvailabilityResponseSchema.infer

export const RegistryIdOrAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type RegistryIdOrAlias = typeof RegistryIdOrAliasSchema.infer

export const RepositoryNameSchema = type('string')
  .and(/(?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 205 || ctx.mustBe('at most 205 characters'))

export type RepositoryName = typeof RepositoryNameSchema.infer

export const BatchedOperationLayerDigestListSchema = type(
  type(BatchedOperationLayerDigestSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type BatchedOperationLayerDigestList = typeof BatchedOperationLayerDigestListSchema.infer

export const BatchCheckLayerAvailabilityRequestSchema = type({
  'registryId?': type(RegistryIdOrAliasSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID, or registry alias, associated with the public registry that contains the image layers to check. If you do not specify a registry, the default public registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      "The name of the repository that's associated with the image layers to check.",
    ),
  ),
  layerDigests: type(BatchedOperationLayerDigestListSchema).and(
    type('unknown').describe('The digests of the image layers to check.'),
  ),
})

export type BatchCheckLayerAvailabilityRequest =
  typeof BatchCheckLayerAvailabilityRequestSchema.infer

export const RepositoryNotFoundExceptionSchema = type('unknown')

export type RepositoryNotFoundException = typeof RepositoryNotFoundExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ServerExceptionSchema = type('unknown')

export type ServerException = typeof ServerExceptionSchema.infer

export const RegistryNotFoundExceptionSchema = type('unknown')

export type RegistryNotFoundException = typeof RegistryNotFoundExceptionSchema.infer

export const UnsupportedCommandExceptionSchema = type('unknown')

export type UnsupportedCommandException = typeof UnsupportedCommandExceptionSchema.infer

export const ImageDigestSchema = type('string')

export type ImageDigest = typeof ImageDigestSchema.infer

export const ImageTagSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type ImageTag = typeof ImageTagSchema.infer

export const ImageIdentifierSchema = type({
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image manifest.'),
  ),
  'imageTag?': type(ImageTagSchema).and(
    type('unknown').describe("The tag that's used for the image."),
  ),
}).describe('An object with identifying information for an Amazon ECR image.')

export type ImageIdentifier = typeof ImageIdentifierSchema.infer

export const ImageIdentifierListSchema = type(type(ImageIdentifierSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ImageIdentifierList = typeof ImageIdentifierListSchema.infer

export const ImageFailureCodeSchema = type(
  "'InvalidImageDigest' | 'InvalidImageTag' | 'ImageTagDoesNotMatchDigest' | 'ImageNotFound' | 'MissingDigestAndTag' | 'ImageReferencedByManifestList' | 'KmsError'",
)

export type ImageFailureCode = typeof ImageFailureCodeSchema.infer

export const ImageFailureReasonSchema = type('string')

export type ImageFailureReason = typeof ImageFailureReasonSchema.infer

export const ImageFailureSchema = type({
  'imageId?': type(ImageIdentifierSchema).and(
    type('unknown').describe("The image ID that's associated with the failure."),
  ),
  'failureCode?': type(ImageFailureCodeSchema).and(
    type('unknown').describe("The code that's associated with the failure."),
  ),
  'failureReason?': type(ImageFailureReasonSchema).and(
    type('unknown').describe('The reason for the failure.'),
  ),
}).describe('An object that represents an Amazon ECR image failure.')

export type ImageFailure = typeof ImageFailureSchema.infer

export const ImageFailureListSchema = type(ImageFailureSchema).array()

export type ImageFailureList = typeof ImageFailureListSchema.infer

export const BatchDeleteImageResponseSchema = type({
  'imageIds?': type(ImageIdentifierListSchema).and(
    type('unknown').describe('The image IDs of the deleted images.'),
  ),
  'failures?': type(ImageFailureListSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
})

export type BatchDeleteImageResponse = typeof BatchDeleteImageResponseSchema.infer

export const BatchDeleteImageRequestSchema = type({
  'registryId?': type(RegistryIdOrAliasSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID, or registry alias, that's associated with the registry that contains the image to delete. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The repository in a public registry that contains the image to delete.',
    ),
  ),
  imageIds: type(ImageIdentifierListSchema).and(
    type('unknown').describe(
      'A list of image ID references that correspond to images to delete. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
    ),
  ),
})

export type BatchDeleteImageRequest = typeof BatchDeleteImageRequestSchema.infer

export const RegistryIdSchema = type('string').and(/[0-9]{12}/)

export type RegistryId = typeof RegistryIdSchema.infer

export const UploadIdSchema = type('string').and(
  /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
)

export type UploadId = typeof UploadIdSchema.infer

export const CompleteLayerUploadResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe("The public registry ID that's associated with the request."),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe("The repository name that's associated with the request."),
  ),
  'uploadId?': type(UploadIdSchema).and(
    type('unknown').describe("The upload ID that's associated with the layer."),
  ),
  'layerDigest?': type(LayerDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image layer.'),
  ),
})

export type CompleteLayerUploadResponse = typeof CompleteLayerUploadResponseSchema.infer

export const LayerDigestListSchema = type(type(LayerDigestSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type LayerDigestList = typeof LayerDigestListSchema.infer

export const CompleteLayerUploadRequestSchema = type({
  'registryId?': type(RegistryIdOrAliasSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID, or registry alias, associated with the registry where layers are uploaded. If you do not specify a registry, the default public registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository in a public registry to associate with the image layer.',
    ),
  ),
  uploadId: type(UploadIdSchema).and(
    type('unknown').describe(
      'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the image layer.',
    ),
  ),
  layerDigests: type(LayerDigestListSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image layer.'),
  ),
})

export type CompleteLayerUploadRequest = typeof CompleteLayerUploadRequestSchema.infer

export const UploadNotFoundExceptionSchema = type('unknown')

export type UploadNotFoundException = typeof UploadNotFoundExceptionSchema.infer

export const InvalidLayerExceptionSchema = type('unknown')

export type InvalidLayerException = typeof InvalidLayerExceptionSchema.infer

export const LayerPartTooSmallExceptionSchema = type('unknown')

export type LayerPartTooSmallException = typeof LayerPartTooSmallExceptionSchema.infer

export const LayerAlreadyExistsExceptionSchema = type('unknown')

export type LayerAlreadyExistsException = typeof LayerAlreadyExistsExceptionSchema.infer

export const EmptyUploadExceptionSchema = type('unknown')

export type EmptyUploadException = typeof EmptyUploadExceptionSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Arn = typeof ArnSchema.infer

export const UrlSchema = type('string')

export type Url = typeof UrlSchema.infer

export const CreationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationTimestamp = typeof CreationTimestampSchema.infer

export const RepositorySchema = type({
  'repositoryArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the repository. The ARN contains the <code>arn:aws:ecr</code> namespace, followed by the region of the repository, Amazon Web Services account ID of the repository owner, repository namespace, and repository name. For example, <code>arn:aws:ecr:region:012345678910:repository/test</code>.',
    ),
  ),
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the public registry that contains the repository.",
    ),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository.'),
  ),
  'repositoryUri?': type(UrlSchema).and(
    type('unknown').describe(
      'The URI for the repository. You can use this URI for container image <code>push</code> and <code>pull</code> operations.',
    ),
  ),
  'createdAt?': type(CreationTimestampSchema).and(
    type('unknown').describe(
      'The date and time, in JavaScript date format, when the repository was created.',
    ),
  ),
}).describe('An object representing a repository.')

export type Repository = typeof RepositorySchema.infer

export const RepositoryDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type RepositoryDescription = typeof RepositoryDescriptionSchema.infer

export const ArchitectureSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type Architecture = typeof ArchitectureSchema.infer

export const ArchitectureListSchema = type(type(ArchitectureSchema).array()).and(
  type('unknown[] <= 50'),
)

export type ArchitectureList = typeof ArchitectureListSchema.infer

export const OperatingSystemSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const OperatingSystemListSchema = type(type(OperatingSystemSchema).array()).and(
  type('unknown[] <= 50'),
)

export type OperatingSystemList = typeof OperatingSystemListSchema.infer

export const ResourceUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type ResourceUrl = typeof ResourceUrlSchema.infer

export const AboutTextSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 25600 || ctx.mustBe('at most 25600 characters'),
)

export type AboutText = typeof AboutTextSchema.infer

export const UsageTextSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 25600 || ctx.mustBe('at most 25600 characters'),
)

export type UsageText = typeof UsageTextSchema.infer

export const MarketplaceCertifiedSchema = type('boolean')

export type MarketplaceCertified = typeof MarketplaceCertifiedSchema.infer

export const RepositoryCatalogDataSchema = type({
  'description?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe('The short description of the repository.'),
  ),
  'architectures?': type(ArchitectureListSchema).and(
    type('unknown').describe(
      '<p>The architecture tags that are associated with the repository.</p> <note> <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see <a>RepositoryCatalogDataInput</a>.</p> </note>',
    ),
  ),
  'operatingSystems?': type(OperatingSystemListSchema).and(
    type('unknown').describe(
      '<p>The operating system tags that are associated with the repository.</p> <note> <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see <a>RepositoryCatalogDataInput</a>.</p> </note>',
    ),
  ),
  'logoUrl?': type(ResourceUrlSchema).and(
    type('unknown').describe(
      "The URL that contains the logo that's associated with the repository.",
    ),
  ),
  'aboutText?': type(AboutTextSchema).and(
    type('unknown').describe(
      'The longform description of the contents of the repository. This text appears in the repository details on the Amazon ECR Public Gallery.',
    ),
  ),
  'usageText?': type(UsageTextSchema).and(
    type('unknown').describe(
      'The longform usage details of the contents of the repository. The usage text provides context for users of the repository.',
    ),
  ),
  'marketplaceCertified?': type(MarketplaceCertifiedSchema).and(
    type('unknown').describe(
      'Indicates whether the repository is certified by Amazon Web Services Marketplace.',
    ),
  ),
}).describe(
  'The catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
)

export type RepositoryCatalogData = typeof RepositoryCatalogDataSchema.infer

export const CreateRepositoryResponseSchema = type({
  'repository?': type(RepositorySchema).and(
    type('unknown').describe('The repository that was created.'),
  ),
  'catalogData?': RepositoryCatalogDataSchema,
})

export type CreateRepositoryResponse = typeof CreateRepositoryResponseSchema.infer

export const LogoImageBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512000 || ctx.mustBe('at most 512000 characters'))

export type LogoImageBlob = typeof LogoImageBlobSchema.infer

export const RepositoryCatalogDataInputSchema = type({
  'description?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(
      'A short description of the contents of the repository. This text appears in both the image details and also when searching for repositories on the Amazon ECR Public Gallery.',
    ),
  ),
  'architectures?': type(ArchitectureListSchema).and(
    type('unknown').describe(
      "<p>The system architecture that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported architectures appear as badges on the repository and are used as search filters.</p> <note> <p>If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.</p> </note> <ul> <li> <p> <code>ARM</code> </p> </li> <li> <p> <code>ARM 64</code> </p> </li> <li> <p> <code>x86</code> </p> </li> <li> <p> <code>x86-64</code> </p> </li> </ul>",
    ),
  ),
  'operatingSystems?': type(OperatingSystemListSchema).and(
    type('unknown').describe(
      "<p>The operating systems that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported operating systems appear as badges on the repository and are used as search filters.</p> <note> <p>If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.</p> </note> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul>",
    ),
  ),
  'logoImageBlob?': type(LogoImageBlobSchema).and(
    type('unknown').describe(
      '<p>The base64-encoded repository logo payload.</p> <note> <p>The repository logo is only publicly visible in the Amazon ECR Public Gallery for verified accounts.</p> </note>',
    ),
  ),
  'aboutText?': type(AboutTextSchema).and(
    type('unknown').describe(
      "A detailed description of the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The text must be in markdown format.",
    ),
  ),
  'usageText?': type(UsageTextSchema).and(
    type('unknown').describe(
      "Detailed information about how to use the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The usage text provides context, support information, and additional usage details for users of the repository. The text must be in markdown format.",
    ),
  ),
}).describe(
  'An object that contains the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
)

export type RepositoryCatalogDataInput = typeof RepositoryCatalogDataInputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
    ),
  ),
}).describe(
  'The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define both. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateRepositoryRequestSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name to use for the repository. This appears publicly in the Amazon ECR Public Gallery. The repository name can be specified on its own (for example <code>nginx-web-app</code>) or prepended with a namespace to group the repository into a category (for example <code>project-a/nginx-web-app</code>).',
    ),
  ),
  'catalogData?': type(RepositoryCatalogDataInputSchema).and(
    type('unknown').describe(
      'The details about the repository that are publicly visible in the Amazon ECR Public Gallery.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The metadata that you apply to each repository to help categorize and organize your repositories. Each tag consists of a key and an optional value. You define both of them. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
})

export type CreateRepositoryRequest = typeof CreateRepositoryRequestSchema.infer

export const InvalidTagParameterExceptionSchema = type('unknown')

export type InvalidTagParameterException = typeof InvalidTagParameterExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const RepositoryAlreadyExistsExceptionSchema = type('unknown')

export type RepositoryAlreadyExistsException = typeof RepositoryAlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DeleteRepositoryResponseSchema = type({
  'repository?': type(RepositorySchema).and(
    type('unknown').describe('The repository that was deleted.'),
  ),
})

export type DeleteRepositoryResponse = typeof DeleteRepositoryResponseSchema.infer

export const ForceFlagSchema = type('boolean')

export type ForceFlag = typeof ForceFlagSchema.infer

export const DeleteRepositoryRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the public registry that contains the repository to delete. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to delete.'),
  ),
  'force?': type(ForceFlagSchema).and(
    type('unknown').describe(
      ' The force option can be used to delete a repository that contains images. If the force option is not used, the repository must be empty prior to deletion.',
    ),
  ),
})

export type DeleteRepositoryRequest = typeof DeleteRepositoryRequestSchema.infer

export const RepositoryNotEmptyExceptionSchema = type('unknown')

export type RepositoryNotEmptyException = typeof RepositoryNotEmptyExceptionSchema.infer

export const RepositoryPolicyTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))

export type RepositoryPolicyText = typeof RepositoryPolicyTextSchema.infer

export const DeleteRepositoryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe("The registry ID that's associated with the request."),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe("The repository name that's associated with the request."),
  ),
  'policyText?': type(RepositoryPolicyTextSchema).and(
    type('unknown').describe('The JSON repository policy that was deleted from the repository.'),
  ),
})

export type DeleteRepositoryPolicyResponse = typeof DeleteRepositoryPolicyResponseSchema.infer

export const DeleteRepositoryPolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the public registry that contains the repository policy to delete. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      "The name of the repository that's associated with the repository policy to delete.",
    ),
  ),
})

export type DeleteRepositoryPolicyRequest = typeof DeleteRepositoryPolicyRequestSchema.infer

export const RepositoryPolicyNotFoundExceptionSchema = type('unknown')

export type RepositoryPolicyNotFoundException = typeof RepositoryPolicyNotFoundExceptionSchema.infer

export const ImageSizeInBytesSchema = type('number.integer')

export type ImageSizeInBytes = typeof ImageSizeInBytesSchema.infer

export const PushTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type PushTimestamp = typeof PushTimestampSchema.infer

export const ReferencedImageDetailSchema = type({
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image manifest.'),
  ),
  'imageSizeInBytes?': type(ImageSizeInBytesSchema).and(
    type('unknown').describe(
      '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this is the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>',
    ),
  ),
  'imagePushedAt?': type(PushTimestampSchema).and(
    type('unknown').describe(
      'The date and time, expressed in standard JavaScript date format, which the current image tag was pushed to the repository at.',
    ),
  ),
  'imageManifestMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The media type of the image manifest.'),
  ),
  'artifactMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The artifact media type of the image.'),
  ),
}).describe(
  'An object that describes the image tag details that are returned by a <a>DescribeImageTags</a> action.',
)

export type ReferencedImageDetail = typeof ReferencedImageDetailSchema.infer

export const ImageTagDetailSchema = type({
  'imageTag?': type(ImageTagSchema).and(
    type('unknown').describe("The tag that's associated with the image."),
  ),
  'createdAt?': type(CreationTimestampSchema).and(
    type('unknown').describe('The time stamp that indicates when the image tag was created.'),
  ),
  'imageDetail?': type(ReferencedImageDetailSchema).and(
    type('unknown').describe('An object that describes the details of an image.'),
  ),
}).describe('An object that represents the image tag details for an image.')

export type ImageTagDetail = typeof ImageTagDetailSchema.infer

export const ImageTagDetailListSchema = type(ImageTagDetailSchema).array()

export type ImageTagDetailList = typeof ImageTagDetailListSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const DescribeImageTagsResponseSchema = type({
  'imageTagDetails?': type(ImageTagDetailListSchema).and(
    type('unknown').describe('The image tag details for the images in the requested repository.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeImageTags</code> request. When the results of a <code>DescribeImageTags</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
    ),
  ),
})

export type DescribeImageTagsResponse = typeof DescribeImageTagsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeImageTagsRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that contains the image tag details to describe.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeImageTags</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify images with <code>imageIds</code>, you can't use this option.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of repository results that's returned by <code>DescribeImageTags</code> in paginated output. When this parameter is used, <code>DescribeImageTags</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeImageTags</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeImageTags</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify images with <code>imageIds</code>, you can't use this option.",
    ),
  ),
})

export type DescribeImageTagsRequest = typeof DescribeImageTagsRequestSchema.infer

export const ImageTagListSchema = type(ImageTagSchema).array()

export type ImageTagList = typeof ImageTagListSchema.infer

export const ImageDetailSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the public registry where this image belongs.",
    ),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where this image belongs.'),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image manifest.'),
  ),
  'imageTags?': type(ImageTagListSchema).and(
    type('unknown').describe("The list of tags that's associated with this image."),
  ),
  'imageSizeInBytes?': type(ImageSizeInBytesSchema).and(
    type('unknown').describe(
      '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this is the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>',
    ),
  ),
  'imagePushedAt?': type(PushTimestampSchema).and(
    type('unknown').describe(
      'The date and time, expressed in standard JavaScript date format, that the current image was pushed to the repository at. ',
    ),
  ),
  'imageManifestMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The media type of the image manifest.'),
  ),
  'artifactMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The artifact media type of the image.'),
  ),
}).describe(
  "An object that describes an image that's returned by a <a>DescribeImages</a> operation.",
)

export type ImageDetail = typeof ImageDetailSchema.infer

export const ImageDetailListSchema = type(ImageDetailSchema).array()

export type ImageDetailList = typeof ImageDetailListSchema.infer

export const DescribeImagesResponseSchema = type({
  'imageDetails?': type(ImageDetailListSchema).and(
    type('unknown').describe(
      'A list of <a>ImageDetail</a> objects that contain data about the image.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
    ),
  ),
})

export type DescribeImagesResponse = typeof DescribeImagesResponseSchema.infer

export const DescribeImagesRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository that contains the images to describe.'),
  ),
  'imageIds?': type(ImageIdentifierListSchema).and(
    type('unknown').describe('The list of image IDs for the requested repository.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify images with <code>imageIds</code>, you can't use this option.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of repository results that's returned by <code>DescribeImages</code> in paginated output. When this parameter is used, <code>DescribeImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify images with <code>imageIds</code>, you can't use this option.",
    ),
  ),
})

export type DescribeImagesRequest = typeof DescribeImagesRequestSchema.infer

export const ImageNotFoundExceptionSchema = type('unknown')

export type ImageNotFoundException = typeof ImageNotFoundExceptionSchema.infer

export const RegistryVerifiedSchema = type('boolean')

export type RegistryVerified = typeof RegistryVerifiedSchema.infer

export const RegistryAliasNameSchema = type('string')
  .and(/[a-z][a-z0-9]+(?:[._-][a-z0-9]+)*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type RegistryAliasName = typeof RegistryAliasNameSchema.infer

export const RegistryAliasStatusSchema = type("'ACTIVE' | 'PENDING' | 'REJECTED'")

export type RegistryAliasStatus = typeof RegistryAliasStatusSchema.infer

export const PrimaryRegistryAliasFlagSchema = type('boolean')

export type PrimaryRegistryAliasFlag = typeof PrimaryRegistryAliasFlagSchema.infer

export const DefaultRegistryAliasFlagSchema = type('boolean')

export type DefaultRegistryAliasFlag = typeof DefaultRegistryAliasFlagSchema.infer

export const RegistryAliasSchema = type({
  name: type(RegistryAliasNameSchema).and(
    type('unknown').describe('The name of the registry alias.'),
  ),
  status: type(RegistryAliasStatusSchema).and(
    type('unknown').describe('The status of the registry alias.'),
  ),
  primaryRegistryAlias: type(PrimaryRegistryAliasFlagSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the registry alias is the primary alias for the registry. If true, the alias is the primary registry alias and is displayed in both the repository URL and the image URI used in the <code>docker pull</code> commands on the Amazon ECR Public Gallery.</p> <note> <p>A registry alias that isn't the primary registry alias can be used in the repository URI in a <code>docker pull</code> command.</p> </note>",
    ),
  ),
  defaultRegistryAlias: type(DefaultRegistryAliasFlagSchema).and(
    type('unknown').describe(
      'Indicates whether the registry alias is the default alias for the registry. When the first public repository is created, your public registry is assigned a default registry alias.',
    ),
  ),
}).describe(
  'An object representing the aliases for a public registry. A public registry is given an alias when it\'s created. However, a custom alias can be set using the Amazon ECR console. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html">Registries</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
)

export type RegistryAlias = typeof RegistryAliasSchema.infer

export const RegistryAliasListSchema = type(RegistryAliasSchema).array()

export type RegistryAliasList = typeof RegistryAliasListSchema.infer

export const RegistrySchema = type({
  registryId: type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the registry. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  registryArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the public registry.'),
  ),
  registryUri: type(UrlSchema).and(
    type('unknown').describe(
      'The URI of a public registry. The URI contains a universal prefix and the registry alias.',
    ),
  ),
  verified: type(RegistryVerifiedSchema).and(
    type('unknown').describe(
      'Indicates whether the account is a verified Amazon Web Services Marketplace vendor. If an account is verified, each public repository receives a verified account badge on the Amazon ECR Public Gallery.',
    ),
  ),
  aliases: type(RegistryAliasListSchema).and(
    type('unknown').describe(
      'An array of objects that represents the aliases for a public registry.',
    ),
  ),
}).describe('The details of a public registry.')

export type Registry = typeof RegistrySchema.infer

export const RegistryListSchema = type(RegistrySchema).array()

export type RegistryList = typeof RegistryListSchema.infer

export const DescribeRegistriesResponseSchema = type({
  registries: type(RegistryListSchema).and(
    type('unknown').describe('An object that contains the details for a public registry.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. If the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results, this value is <code>null</code>.',
    ),
  ),
})

export type DescribeRegistriesResponse = typeof DescribeRegistriesResponseSchema.infer

export const DescribeRegistriesRequestSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeRegistries</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of repository results that's returned by <code>DescribeRegistries</code> in paginated output. When this parameter is used, <code>DescribeRegistries</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeRegistries</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeRegistries</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.",
    ),
  ),
})

export type DescribeRegistriesRequest = typeof DescribeRegistriesRequestSchema.infer

export const RepositoryListSchema = type(RepositorySchema).array()

export type RepositoryList = typeof RepositoryListSchema.infer

export const DescribeRepositoriesResponseSchema = type({
  'repositories?': type(RepositoryListSchema).and(
    type('unknown').describe('A list of repository objects corresponding to valid repositories.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. When the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
    ),
  ),
})

export type DescribeRepositoriesResponse = typeof DescribeRepositoriesResponseSchema.infer

export const RepositoryNameListSchema = type(type(RepositoryNameSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type RepositoryNameList = typeof RepositoryNameListSchema.infer

export const DescribeRepositoriesRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  'repositoryNames?': type(RepositoryNameListSchema).and(
    type('unknown').describe(
      'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify repositories with <code>repositoryNames</code>, you can't use this option.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of repository results that's returned by <code>DescribeRepositories</code> in paginated output. When this parameter is used, <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeRepositories</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeRepositories</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify repositories with <code>repositoryNames</code>, you can't use this option.",
    ),
  ),
})

export type DescribeRepositoriesRequest = typeof DescribeRepositoriesRequestSchema.infer

export const Base64Schema = type('string').and(/^\S+$/)

export type Base64 = typeof Base64Schema.infer

export const ExpirationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExpirationTimestamp = typeof ExpirationTimestampSchema.infer

export const AuthorizationDataSchema = type({
  'authorizationToken?': type(Base64Schema).and(
    type('unknown').describe(
      "A base64-encoded string that contains authorization data for a public Amazon ECR registry. When the string is decoded, it's presented in the format <code>user:password</code> for public registry authentication using <code>docker login</code>.",
    ),
  ),
  'expiresAt?': type(ExpirationTimestampSchema).and(
    type('unknown').describe(
      'The Unix time in seconds and milliseconds when the authorization token expires. Authorization tokens are valid for 12 hours.',
    ),
  ),
}).describe('An authorization token data object that corresponds to a public registry.')

export type AuthorizationData = typeof AuthorizationDataSchema.infer

export const GetAuthorizationTokenResponseSchema = type({
  'authorizationData?': type(AuthorizationDataSchema).and(
    type('unknown').describe(
      'An authorization token data object that corresponds to a public registry.',
    ),
  ),
})

export type GetAuthorizationTokenResponse = typeof GetAuthorizationTokenResponseSchema.infer

export const GetAuthorizationTokenRequestSchema = type({})

export type GetAuthorizationTokenRequest = typeof GetAuthorizationTokenRequestSchema.infer

export const RegistryDisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RegistryDisplayName = typeof RegistryDisplayNameSchema.infer

export const RegistryCatalogDataSchema = type({
  'displayName?': type(RegistryDisplayNameSchema).and(
    type('unknown').describe(
      '<p>The display name for a public registry. This appears on the Amazon ECR Public Gallery.</p> <important> <p>Only accounts that have the verified account badge can have a registry display name.</p> </important>',
    ),
  ),
}).describe('The metadata for a public registry.')

export type RegistryCatalogData = typeof RegistryCatalogDataSchema.infer

export const GetRegistryCatalogDataResponseSchema = type({
  registryCatalogData: type(RegistryCatalogDataSchema).and(
    type('unknown').describe('The catalog metadata for the public registry.'),
  ),
})

export type GetRegistryCatalogDataResponse = typeof GetRegistryCatalogDataResponseSchema.infer

export const GetRegistryCatalogDataRequestSchema = type({})

export type GetRegistryCatalogDataRequest = typeof GetRegistryCatalogDataRequestSchema.infer

export const GetRepositoryCatalogDataResponseSchema = type({
  'catalogData?': type(RepositoryCatalogDataSchema).and(
    type('unknown').describe('The catalog metadata for the repository.'),
  ),
})

export type GetRepositoryCatalogDataResponse = typeof GetRepositoryCatalogDataResponseSchema.infer

export const GetRepositoryCatalogDataRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to retrieve the catalog metadata for.'),
  ),
})

export type GetRepositoryCatalogDataRequest = typeof GetRepositoryCatalogDataRequestSchema.infer

export const RepositoryCatalogDataNotFoundExceptionSchema = type('unknown')

export type RepositoryCatalogDataNotFoundException =
  typeof RepositoryCatalogDataNotFoundExceptionSchema.infer

export const GetRepositoryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe("The registry ID that's associated with the request."),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe("The repository name that's associated with the request."),
  ),
  'policyText?': type(RepositoryPolicyTextSchema).and(
    type('unknown').describe(
      "The repository policy text that's associated with the repository. The policy text will be in JSON format.",
    ),
  ),
})

export type GetRepositoryPolicyResponse = typeof GetRepositoryPolicyResponseSchema.infer

export const GetRepositoryPolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the public registry that contains the repository. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository with the policy to retrieve.'),
  ),
})

export type GetRepositoryPolicyRequest = typeof GetRepositoryPolicyRequestSchema.infer

export const PartSizeSchema = type('number.integer >= 0')

export type PartSize = typeof PartSizeSchema.infer

export const InitiateLayerUploadResponseSchema = type({
  'uploadId?': type(UploadIdSchema).and(
    type('unknown').describe(
      'The upload ID for the layer upload. This parameter is passed to further <a>UploadLayerPart</a> and <a>CompleteLayerUpload</a> operations.',
    ),
  ),
  'partSize?': type(PartSizeSchema).and(
    type('unknown').describe(
      'The size, in bytes, that Amazon ECR expects future layer part uploads to be.',
    ),
  ),
})

export type InitiateLayerUploadResponse = typeof InitiateLayerUploadResponseSchema.infer

export const InitiateLayerUploadRequestSchema = type({
  'registryId?': type(RegistryIdOrAliasSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID, or registry alias, that's associated with the registry to which you intend to upload layers. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that you want to upload layers to.'),
  ),
})

export type InitiateLayerUploadRequest = typeof InitiateLayerUploadRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the supported resource is an Amazon ECR Public repository.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ImageManifestSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'))

export type ImageManifest = typeof ImageManifestSchema.infer

export const ImageSchema = type({
  'registryId?': type(RegistryIdOrAliasSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the registry containing the image.",
    ),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe("The name of the repository that's associated with the image."),
  ),
  'imageId?': type(ImageIdentifierSchema).and(
    type('unknown').describe(
      'An object that contains the image tag and image digest associated with an image.',
    ),
  ),
  'imageManifest?': type(ImageManifestSchema).and(
    type('unknown').describe("The image manifest that's associated with the image."),
  ),
  'imageManifestMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The manifest media type of the image.'),
  ),
}).describe('An object that represents an Amazon ECR image.')

export type Image = typeof ImageSchema.infer

export const PutImageResponseSchema = type({
  'image?': type(ImageSchema).and(type('unknown').describe('Details of the image uploaded.')),
})

export type PutImageResponse = typeof PutImageResponseSchema.infer

export const PutImageRequestSchema = type({
  'registryId?': type(RegistryIdOrAliasSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID, or registry alias, that's associated with the public registry that contains the repository where the image is put. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the image is put.'),
  ),
  imageManifest: type(ImageManifestSchema).and(
    type('unknown').describe('The image manifest that corresponds to the image to be uploaded.'),
  ),
  'imageManifestMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe(
      "The media type of the image manifest. If you push an image manifest that doesn't contain the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code> in the request.",
    ),
  ),
  'imageTag?': type(ImageTagSchema).and(
    type('unknown').describe(
      'The tag to associate with the image. This parameter is required for images that use the Docker Image Manifest V2 Schema 2 or Open Container Initiative (OCI) formats.',
    ),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe(
      'The image digest of the image manifest that corresponds to the image.',
    ),
  ),
})

export type PutImageRequest = typeof PutImageRequestSchema.infer

export const ImageAlreadyExistsExceptionSchema = type('unknown')

export type ImageAlreadyExistsException = typeof ImageAlreadyExistsExceptionSchema.infer

export const LayersNotFoundExceptionSchema = type('unknown')

export type LayersNotFoundException = typeof LayersNotFoundExceptionSchema.infer

export const ReferencedImagesNotFoundExceptionSchema = type('unknown')

export type ReferencedImagesNotFoundException = typeof ReferencedImagesNotFoundExceptionSchema.infer

export const ImageTagAlreadyExistsExceptionSchema = type('unknown')

export type ImageTagAlreadyExistsException = typeof ImageTagAlreadyExistsExceptionSchema.infer

export const ImageDigestDoesNotMatchExceptionSchema = type('unknown')

export type ImageDigestDoesNotMatchException = typeof ImageDigestDoesNotMatchExceptionSchema.infer

export const PutRegistryCatalogDataResponseSchema = type({
  registryCatalogData: type(RegistryCatalogDataSchema).and(
    type('unknown').describe('The catalog data for the public registry.'),
  ),
})

export type PutRegistryCatalogDataResponse = typeof PutRegistryCatalogDataResponseSchema.infer

export const PutRegistryCatalogDataRequestSchema = type({
  'displayName?': type(RegistryDisplayNameSchema).and(
    type('unknown').describe(
      '<p>The display name for a public registry. The display name is shown as the repository author in the Amazon ECR Public Gallery.</p> <note> <p>The registry display name is only publicly visible in the Amazon ECR Public Gallery for verified accounts.</p> </note>',
    ),
  ),
})

export type PutRegistryCatalogDataRequest = typeof PutRegistryCatalogDataRequestSchema.infer

export const PutRepositoryCatalogDataResponseSchema = type({
  'catalogData?': type(RepositoryCatalogDataSchema).and(
    type('unknown').describe('The catalog data for the repository.'),
  ),
})

export type PutRepositoryCatalogDataResponse = typeof PutRepositoryCatalogDataResponseSchema.infer

export const PutRepositoryCatalogDataRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the public registry the repository is in. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository to create or update the catalog data for.',
    ),
  ),
  catalogData: type(RepositoryCatalogDataInputSchema).and(
    type('unknown').describe(
      'An object containing the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
    ),
  ),
})

export type PutRepositoryCatalogDataRequest = typeof PutRepositoryCatalogDataRequestSchema.infer

export const SetRepositoryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe("The registry ID that's associated with the request."),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe("The repository name that's associated with the request."),
  ),
  'policyText?': type(RepositoryPolicyTextSchema).and(
    type('unknown').describe("The JSON repository policy text that's applied to the repository."),
  ),
})

export type SetRepositoryPolicyResponse = typeof SetRepositoryPolicyResponseSchema.infer

export const SetRepositoryPolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the registry that contains the repository. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to receive the policy.'),
  ),
  policyText: type(RepositoryPolicyTextSchema).and(
    type('unknown').describe(
      'The JSON repository policy text to apply to the repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Amazon ECR Repository Policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    ),
  ),
  'force?': type(ForceFlagSchema).and(
    type('unknown').describe(
      'If the policy that you want to set on a repository policy would prevent you from setting another policy in the future, you must force the <a>SetRepositoryPolicy</a> operation. This prevents accidental repository lockouts.',
    ),
  ),
})

export type SetRepositoryPolicyRequest = typeof SetRepositoryPolicyRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported resource is an Amazon ECR Public repository.',
    ),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resource is an Amazon ECR Public repository.',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The keys of the tags to be removed.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UploadLayerPartResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe("The registry ID that's associated with the request."),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe("The repository name that's associated with the request."),
  ),
  'uploadId?': type(UploadIdSchema).and(
    type('unknown').describe("The upload ID that's associated with the request."),
  ),
  'lastByteReceived?': type(PartSizeSchema).and(
    type('unknown').describe("The integer value of the last byte that's received in the request."),
  ),
})

export type UploadLayerPartResponse = typeof UploadLayerPartResponseSchema.infer

export const LayerPartBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 20971520 || ctx.mustBe('at most 20971520 characters'))

export type LayerPartBlob = typeof LayerPartBlobSchema.infer

export const UploadLayerPartRequestSchema = type({
  'registryId?': type(RegistryIdOrAliasSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID, or registry alias, that's associated with the registry that you're uploading layer parts to. If you do not specify a registry, the default public registry is assumed.",
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe("The name of the repository that you're uploading layer parts to."),
  ),
  uploadId: type(UploadIdSchema).and(
    type('unknown').describe(
      'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the layer part upload.',
    ),
  ),
  partFirstByte: type(PartSizeSchema).and(
    type('unknown').describe(
      'The position of the first byte of the layer part witin the overall image layer.',
    ),
  ),
  partLastByte: type(PartSizeSchema).and(
    type('unknown').describe(
      'The position of the last byte of the layer part within the overall image layer.',
    ),
  ),
  layerPartBlob: type(LayerPartBlobSchema).and(
    type('unknown').describe('The base64-encoded layer part payload.'),
  ),
})

export type UploadLayerPartRequest = typeof UploadLayerPartRequestSchema.infer

export const InvalidLayerPartExceptionSchema = type('unknown')

export type InvalidLayerPartException = typeof InvalidLayerPartExceptionSchema.infer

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

export const postXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SpencerFrontendService.BatchCheckLayerAvailability'",
      })['~standard'],
    },
    json: { '~standard': BatchCheckLayerAvailabilityRequestSchema['~standard'] },
    response: { '~standard': BatchCheckLayerAvailabilityResponseSchema['~standard'] },
  },
)

export const postXAmzTargetSpencerFrontendServiceBatchDeleteImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.BatchDeleteImage'",
    })['~standard'],
  },
  json: { '~standard': BatchDeleteImageRequestSchema['~standard'] },
  response: { '~standard': BatchDeleteImageResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceCompleteLayerUploadHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.CompleteLayerUpload'",
    })['~standard'],
  },
  json: { '~standard': CompleteLayerUploadRequestSchema['~standard'] },
  response: { '~standard': CompleteLayerUploadResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceCreateRepositoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.CreateRepository'",
    })['~standard'],
  },
  json: { '~standard': CreateRepositoryRequestSchema['~standard'] },
  response: { '~standard': CreateRepositoryResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceDeleteRepositoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.DeleteRepository'",
    })['~standard'],
  },
  json: { '~standard': DeleteRepositoryRequestSchema['~standard'] },
  response: { '~standard': DeleteRepositoryResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.DeleteRepositoryPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteRepositoryPolicyRequestSchema['~standard'] },
  response: { '~standard': DeleteRepositoryPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceDescribeImageTagsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.DescribeImageTags'",
    })['~standard'],
  },
  json: { '~standard': DescribeImageTagsRequestSchema['~standard'] },
  response: { '~standard': DescribeImageTagsResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceDescribeImagesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.DescribeImages'",
    })['~standard'],
  },
  json: { '~standard': DescribeImagesRequestSchema['~standard'] },
  response: { '~standard': DescribeImagesResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceDescribeRegistriesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.DescribeRegistries'",
    })['~standard'],
  },
  json: { '~standard': DescribeRegistriesRequestSchema['~standard'] },
  response: { '~standard': DescribeRegistriesResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceDescribeRepositoriesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.DescribeRepositories'",
    })['~standard'],
  },
  json: { '~standard': DescribeRepositoriesRequestSchema['~standard'] },
  response: { '~standard': DescribeRepositoriesResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceGetAuthorizationTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.GetAuthorizationToken'",
    })['~standard'],
  },
  json: { '~standard': GetAuthorizationTokenRequestSchema['~standard'] },
  response: { '~standard': GetAuthorizationTokenResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.GetRegistryCatalogData'",
    })['~standard'],
  },
  json: { '~standard': GetRegistryCatalogDataRequestSchema['~standard'] },
  response: { '~standard': GetRegistryCatalogDataResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.GetRepositoryCatalogData'",
    })['~standard'],
  },
  json: { '~standard': GetRepositoryCatalogDataRequestSchema['~standard'] },
  response: { '~standard': GetRepositoryCatalogDataResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceGetRepositoryPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.GetRepositoryPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetRepositoryPolicyRequestSchema['~standard'] },
  response: { '~standard': GetRepositoryPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceInitiateLayerUploadHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.InitiateLayerUpload'",
    })['~standard'],
  },
  json: { '~standard': InitiateLayerUploadRequestSchema['~standard'] },
  response: { '~standard': InitiateLayerUploadResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServicePutImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.PutImage'",
    })['~standard'],
  },
  json: { '~standard': PutImageRequestSchema['~standard'] },
  response: { '~standard': PutImageResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServicePutRegistryCatalogDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.PutRegistryCatalogData'",
    })['~standard'],
  },
  json: { '~standard': PutRegistryCatalogDataRequestSchema['~standard'] },
  response: { '~standard': PutRegistryCatalogDataResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.PutRepositoryCatalogData'",
    })['~standard'],
  },
  json: { '~standard': PutRepositoryCatalogDataRequestSchema['~standard'] },
  response: { '~standard': PutRepositoryCatalogDataResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceSetRepositoryPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.SetRepositoryPolicy'",
    })['~standard'],
  },
  json: { '~standard': SetRepositoryPolicyRequestSchema['~standard'] },
  response: { '~standard': SetRepositoryPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetSpencerFrontendServiceUploadLayerPartHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.UploadLayerPart'",
    })['~standard'],
  },
  json: { '~standard': UploadLayerPartRequestSchema['~standard'] },
  response: { '~standard': UploadLayerPartResponseSchema['~standard'] },
})
