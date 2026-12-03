import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const LayerDigestSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+/)),
  v.metadata({ ref: 'LayerDigest' }),
)

export type LayerDigest = v.InferOutput<typeof LayerDigestSchema>

export const LayerAvailabilitySchema = v.pipe(
  v.picklist(['AVAILABLE', 'UNAVAILABLE']),
  v.metadata({ ref: 'LayerAvailability' }),
)

export type LayerAvailability = v.InferOutput<typeof LayerAvailabilitySchema>

export const LayerSizeInBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LayerSizeInBytes' }),
)

export type LayerSizeInBytes = v.InferOutput<typeof LayerSizeInBytesSchema>

export const MediaTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'MediaType' }))

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const LayerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        layerDigest: v.intersect([
          LayerDigestSchema,
          v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image layer.')),
        ]),
        layerAvailability: v.intersect([
          LayerAvailabilitySchema,
          v.pipe(v.any(), v.description('The availability status of the image layer.')),
        ]),
        layerSize: v.intersect([
          LayerSizeInBytesSchema,
          v.pipe(v.any(), v.description('The size, in bytes, of the image layer.')),
        ]),
        mediaType: v.intersect([
          MediaTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The media type of the layer, such as <code>application/vnd.docker.image.rootfs.diff.tar.gzip</code> or <code>application/vnd.oci.image.layer.v1.tar+gzip</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object that represents an Amazon ECR image layer.'),
  ),
  v.metadata({ ref: 'Layer' }),
)

export type Layer = v.InferOutput<typeof LayerSchema>

export const LayerListSchema = v.pipe(v.array(LayerSchema), v.metadata({ ref: 'LayerList' }))

export type LayerList = v.InferOutput<typeof LayerListSchema>

export const BatchedOperationLayerDigestSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'BatchedOperationLayerDigest' }),
)

export type BatchedOperationLayerDigest = v.InferOutput<typeof BatchedOperationLayerDigestSchema>

export const LayerFailureCodeSchema = v.pipe(
  v.picklist(['InvalidLayerDigest', 'MissingLayerDigest']),
  v.metadata({ ref: 'LayerFailureCode' }),
)

export type LayerFailureCode = v.InferOutput<typeof LayerFailureCodeSchema>

export const LayerFailureReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'LayerFailureReason' }),
)

export type LayerFailureReason = v.InferOutput<typeof LayerFailureReasonSchema>

export const LayerFailureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        layerDigest: v.intersect([
          BatchedOperationLayerDigestSchema,
          v.pipe(v.any(), v.description("The layer digest that's associated with the failure.")),
        ]),
        failureCode: v.intersect([
          LayerFailureCodeSchema,
          v.pipe(v.any(), v.description("The failure code that's associated with the failure.")),
        ]),
        failureReason: v.intersect([
          LayerFailureReasonSchema,
          v.pipe(v.any(), v.description('The reason for the failure.')),
        ]),
      }),
    ),
    v.description('An object that represents an Amazon ECR image layer failure.'),
  ),
  v.metadata({ ref: 'LayerFailure' }),
)

export type LayerFailure = v.InferOutput<typeof LayerFailureSchema>

export const LayerFailureListSchema = v.pipe(
  v.array(LayerFailureSchema),
  v.metadata({ ref: 'LayerFailureList' }),
)

export type LayerFailureList = v.InferOutput<typeof LayerFailureListSchema>

export const BatchCheckLayerAvailabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      layers: v.intersect([
        LayerListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of image layer objects that correspond to the image layer references in the request.',
          ),
        ),
      ]),
      failures: v.intersect([
        LayerFailureListSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchCheckLayerAvailabilityResponse' }),
)

export type BatchCheckLayerAvailabilityResponse = v.InferOutput<
  typeof BatchCheckLayerAvailabilityResponseSchema
>

export const RegistryIdOrAliasSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
  v.metadata({ ref: 'RegistryIdOrAlias' }),
)

export type RegistryIdOrAlias = v.InferOutput<typeof RegistryIdOrAliasSchema>

export const RepositoryNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*/),
    v.minCodePoints(2),
    v.maxCodePoints(205),
  ),
  v.metadata({ ref: 'RepositoryName' }),
)

export type RepositoryName = v.InferOutput<typeof RepositoryNameSchema>

export const BatchedOperationLayerDigestListSchema = v.pipe(
  v.pipe(v.array(BatchedOperationLayerDigestSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'BatchedOperationLayerDigestList' }),
)

export type BatchedOperationLayerDigestList = v.InferOutput<
  typeof BatchedOperationLayerDigestListSchema
>

export const BatchCheckLayerAvailabilityRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdOrAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID, or registry alias, associated with the public registry that contains the image layers to check. If you do not specify a registry, the default public registry is assumed.',
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the repository that's associated with the image layers to check.",
        ),
      ),
    ]),
    layerDigests: v.intersect([
      BatchedOperationLayerDigestListSchema,
      v.pipe(v.any(), v.description('The digests of the image layers to check.')),
    ]),
  }),
  v.metadata({ ref: 'BatchCheckLayerAvailabilityRequest' }),
)

export type BatchCheckLayerAvailabilityRequest = v.InferOutput<
  typeof BatchCheckLayerAvailabilityRequestSchema
>

export const RepositoryNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryNotFoundException' }),
)

export type RepositoryNotFoundException = v.InferOutput<typeof RepositoryNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ServerExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ServerException' }))

export type ServerException = v.InferOutput<typeof ServerExceptionSchema>

export const RegistryNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RegistryNotFoundException' }),
)

export type RegistryNotFoundException = v.InferOutput<typeof RegistryNotFoundExceptionSchema>

export const UnsupportedCommandExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedCommandException' }),
)

export type UnsupportedCommandException = v.InferOutput<typeof UnsupportedCommandExceptionSchema>

export const ImageDigestSchema = v.pipe(v.string(), v.metadata({ ref: 'ImageDigest' }))

export type ImageDigest = v.InferOutput<typeof ImageDigestSchema>

export const ImageTagSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'ImageTag' }),
)

export type ImageTag = v.InferOutput<typeof ImageTagSchema>

export const ImageIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageDigest: v.intersect([
          ImageDigestSchema,
          v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image manifest.')),
        ]),
        imageTag: v.intersect([
          ImageTagSchema,
          v.pipe(v.any(), v.description("The tag that's used for the image.")),
        ]),
      }),
    ),
    v.description('An object with identifying information for an Amazon ECR image.'),
  ),
  v.metadata({ ref: 'ImageIdentifier' }),
)

export type ImageIdentifier = v.InferOutput<typeof ImageIdentifierSchema>

export const ImageIdentifierListSchema = v.pipe(
  v.pipe(v.array(ImageIdentifierSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'ImageIdentifierList' }),
)

export type ImageIdentifierList = v.InferOutput<typeof ImageIdentifierListSchema>

export const ImageFailureCodeSchema = v.pipe(
  v.picklist([
    'InvalidImageDigest',
    'InvalidImageTag',
    'ImageTagDoesNotMatchDigest',
    'ImageNotFound',
    'MissingDigestAndTag',
    'ImageReferencedByManifestList',
    'KmsError',
  ]),
  v.metadata({ ref: 'ImageFailureCode' }),
)

export type ImageFailureCode = v.InferOutput<typeof ImageFailureCodeSchema>

export const ImageFailureReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ImageFailureReason' }),
)

export type ImageFailureReason = v.InferOutput<typeof ImageFailureReasonSchema>

export const ImageFailureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageId: v.intersect([
          ImageIdentifierSchema,
          v.pipe(v.any(), v.description("The image ID that's associated with the failure.")),
        ]),
        failureCode: v.intersect([
          ImageFailureCodeSchema,
          v.pipe(v.any(), v.description("The code that's associated with the failure.")),
        ]),
        failureReason: v.intersect([
          ImageFailureReasonSchema,
          v.pipe(v.any(), v.description('The reason for the failure.')),
        ]),
      }),
    ),
    v.description('An object that represents an Amazon ECR image failure.'),
  ),
  v.metadata({ ref: 'ImageFailure' }),
)

export type ImageFailure = v.InferOutput<typeof ImageFailureSchema>

export const ImageFailureListSchema = v.pipe(
  v.array(ImageFailureSchema),
  v.metadata({ ref: 'ImageFailureList' }),
)

export type ImageFailureList = v.InferOutput<typeof ImageFailureListSchema>

export const BatchDeleteImageResponseSchema = v.pipe(
  v.partial(
    v.object({
      imageIds: v.intersect([
        ImageIdentifierListSchema,
        v.pipe(v.any(), v.description('The image IDs of the deleted images.')),
      ]),
      failures: v.intersect([
        ImageFailureListSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeleteImageResponse' }),
)

export type BatchDeleteImageResponse = v.InferOutput<typeof BatchDeleteImageResponseSchema>

export const BatchDeleteImageRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdOrAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID, or registry alias, that's associated with the registry that contains the image to delete. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The repository in a public registry that contains the image to delete.'),
      ),
    ]),
    imageIds: v.intersect([
      ImageIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of image ID references that correspond to images to delete. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchDeleteImageRequest' }),
)

export type BatchDeleteImageRequest = v.InferOutput<typeof BatchDeleteImageRequestSchema>

export const RegistryIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]{12}/)),
  v.metadata({ ref: 'RegistryId' }),
)

export type RegistryId = v.InferOutput<typeof RegistryIdSchema>

export const UploadIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
  ),
  v.metadata({ ref: 'UploadId' }),
)

export type UploadId = v.InferOutput<typeof UploadIdSchema>

export const CompleteLayerUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description("The public registry ID that's associated with the request."),
        ),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description("The repository name that's associated with the request.")),
      ]),
      uploadId: v.intersect([
        UploadIdSchema,
        v.pipe(v.any(), v.description("The upload ID that's associated with the layer.")),
      ]),
      layerDigest: v.intersect([
        LayerDigestSchema,
        v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image layer.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CompleteLayerUploadResponse' }),
)

export type CompleteLayerUploadResponse = v.InferOutput<typeof CompleteLayerUploadResponseSchema>

export const LayerDigestListSchema = v.pipe(
  v.pipe(v.array(LayerDigestSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'LayerDigestList' }),
)

export type LayerDigestList = v.InferOutput<typeof LayerDigestListSchema>

export const CompleteLayerUploadRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdOrAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID, or registry alias, associated with the registry where layers are uploaded. If you do not specify a registry, the default public registry is assumed.',
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository in a public registry to associate with the image layer.',
        ),
      ),
    ]),
    uploadId: v.intersect([
      UploadIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the image layer.',
        ),
      ),
    ]),
    layerDigests: v.intersect([
      LayerDigestListSchema,
      v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image layer.')),
    ]),
  }),
  v.metadata({ ref: 'CompleteLayerUploadRequest' }),
)

export type CompleteLayerUploadRequest = v.InferOutput<typeof CompleteLayerUploadRequestSchema>

export const UploadNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UploadNotFoundException' }),
)

export type UploadNotFoundException = v.InferOutput<typeof UploadNotFoundExceptionSchema>

export const InvalidLayerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLayerException' }),
)

export type InvalidLayerException = v.InferOutput<typeof InvalidLayerExceptionSchema>

export const LayerPartTooSmallExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LayerPartTooSmallException' }),
)

export type LayerPartTooSmallException = v.InferOutput<typeof LayerPartTooSmallExceptionSchema>

export const LayerAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LayerAlreadyExistsException' }),
)

export type LayerAlreadyExistsException = v.InferOutput<typeof LayerAlreadyExistsExceptionSchema>

export const EmptyUploadExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EmptyUploadException' }),
)

export type EmptyUploadException = v.InferOutput<typeof EmptyUploadExceptionSchema>

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const UrlSchema = v.pipe(v.string(), v.metadata({ ref: 'Url' }))

export type Url = v.InferOutput<typeof UrlSchema>

export const CreationTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreationTimestamp' }),
)

export type CreationTimestamp = v.InferOutput<typeof CreationTimestampSchema>

export const RepositorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that identifies the repository. The ARN contains the <code>arn:aws:ecr</code> namespace, followed by the region of the repository, Amazon Web Services account ID of the repository owner, repository namespace, and repository name. For example, <code>arn:aws:ecr:region:012345678910:repository/test</code>.',
            ),
          ),
        ]),
        registryId: v.intersect([
          RegistryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Web Services account ID that's associated with the public registry that contains the repository.",
            ),
          ),
        ]),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(v.any(), v.description('The name of the repository.')),
        ]),
        repositoryUri: v.intersect([
          UrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URI for the repository. You can use this URI for container image <code>push</code> and <code>pull</code> operations.',
            ),
          ),
        ]),
        createdAt: v.intersect([
          CreationTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time, in JavaScript date format, when the repository was created.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object representing a repository.'),
  ),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const RepositoryDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'RepositoryDescription' }),
)

export type RepositoryDescription = v.InferOutput<typeof RepositoryDescriptionSchema>

export const ArchitectureSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'Architecture' }),
)

export type Architecture = v.InferOutput<typeof ArchitectureSchema>

export const ArchitectureListSchema = v.pipe(
  v.pipe(v.array(ArchitectureSchema), v.maxLength(50)),
  v.metadata({ ref: 'ArchitectureList' }),
)

export type ArchitectureList = v.InferOutput<typeof ArchitectureListSchema>

export const OperatingSystemSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'OperatingSystem' }),
)

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const OperatingSystemListSchema = v.pipe(
  v.pipe(v.array(OperatingSystemSchema), v.maxLength(50)),
  v.metadata({ ref: 'OperatingSystemList' }),
)

export type OperatingSystemList = v.InferOutput<typeof OperatingSystemListSchema>

export const ResourceUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceUrl' }),
)

export type ResourceUrl = v.InferOutput<typeof ResourceUrlSchema>

export const AboutTextSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(25600)),
  v.metadata({ ref: 'AboutText' }),
)

export type AboutText = v.InferOutput<typeof AboutTextSchema>

export const UsageTextSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(25600)),
  v.metadata({ ref: 'UsageText' }),
)

export type UsageText = v.InferOutput<typeof UsageTextSchema>

export const MarketplaceCertifiedSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'MarketplaceCertified' }),
)

export type MarketplaceCertified = v.InferOutput<typeof MarketplaceCertifiedSchema>

export const RepositoryCatalogDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.intersect([
          RepositoryDescriptionSchema,
          v.pipe(v.any(), v.description('The short description of the repository.')),
        ]),
        architectures: v.intersect([
          ArchitectureListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The architecture tags that are associated with the repository.</p> <note> <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see <a>RepositoryCatalogDataInput</a>.</p> </note>',
            ),
          ),
        ]),
        operatingSystems: v.intersect([
          OperatingSystemListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operating system tags that are associated with the repository.</p> <note> <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see <a>RepositoryCatalogDataInput</a>.</p> </note>',
            ),
          ),
        ]),
        logoUrl: v.intersect([
          ResourceUrlSchema,
          v.pipe(
            v.any(),
            v.description("The URL that contains the logo that's associated with the repository."),
          ),
        ]),
        aboutText: v.intersect([
          AboutTextSchema,
          v.pipe(
            v.any(),
            v.description(
              'The longform description of the contents of the repository. This text appears in the repository details on the Amazon ECR Public Gallery.',
            ),
          ),
        ]),
        usageText: v.intersect([
          UsageTextSchema,
          v.pipe(
            v.any(),
            v.description(
              'The longform usage details of the contents of the repository. The usage text provides context for users of the repository.',
            ),
          ),
        ]),
        marketplaceCertified: v.intersect([
          MarketplaceCertifiedSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the repository is certified by Amazon Web Services Marketplace.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
    ),
  ),
  v.metadata({ ref: 'RepositoryCatalogData' }),
)

export type RepositoryCatalogData = v.InferOutput<typeof RepositoryCatalogDataSchema>

export const CreateRepositoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      repository: v.intersect([
        RepositorySchema,
        v.pipe(v.any(), v.description('The repository that was created.')),
      ]),
      catalogData: RepositoryCatalogDataSchema,
    }),
  ),
  v.metadata({ ref: 'CreateRepositoryResponse' }),
)

export type CreateRepositoryResponse = v.InferOutput<typeof CreateRepositoryResponseSchema>

export const LogoImageBlobSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512000)),
  v.metadata({ ref: 'LogoImageBlob' }),
)

export type LogoImageBlob = v.InferOutput<typeof LogoImageBlobSchema>

export const RepositoryCatalogDataInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.intersect([
          RepositoryDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A short description of the contents of the repository. This text appears in both the image details and also when searching for repositories on the Amazon ECR Public Gallery.',
            ),
          ),
        ]),
        architectures: v.intersect([
          ArchitectureListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The system architecture that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported architectures appear as badges on the repository and are used as search filters.</p> <note> <p>If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.</p> </note> <ul> <li> <p> <code>ARM</code> </p> </li> <li> <p> <code>ARM 64</code> </p> </li> <li> <p> <code>x86</code> </p> </li> <li> <p> <code>x86-64</code> </p> </li> </ul>",
            ),
          ),
        ]),
        operatingSystems: v.intersect([
          OperatingSystemListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The operating systems that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported operating systems appear as badges on the repository and are used as search filters.</p> <note> <p>If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.</p> </note> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul>",
            ),
          ),
        ]),
        logoImageBlob: v.intersect([
          LogoImageBlobSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The base64-encoded repository logo payload.</p> <note> <p>The repository logo is only publicly visible in the Amazon ECR Public Gallery for verified accounts.</p> </note>',
            ),
          ),
        ]),
        aboutText: v.intersect([
          AboutTextSchema,
          v.pipe(
            v.any(),
            v.description(
              "A detailed description of the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The text must be in markdown format.",
            ),
          ),
        ]),
        usageText: v.intersect([
          UsageTextSchema,
          v.pipe(
            v.any(),
            v.description(
              "Detailed information about how to use the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The usage text provides context, support information, and additional usage details for users of the repository. The text must be in markdown format.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
    ),
  ),
  v.metadata({ ref: 'RepositoryCatalogDataInput' }),
)

export type RepositoryCatalogDataInput = v.InferOutput<typeof RepositoryCatalogDataInputSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          TagKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
            ),
          ),
        ]),
        Value: v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define both. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateRepositoryRequestSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name to use for the repository. This appears publicly in the Amazon ECR Public Gallery. The repository name can be specified on its own (for example <code>nginx-web-app</code>) or prepended with a namespace to group the repository into a category (for example <code>project-a/nginx-web-app</code>).',
        ),
      ),
    ]),
    catalogData: v.optional(
      v.intersect([
        RepositoryCatalogDataInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details about the repository that are publicly visible in the Amazon ECR Public Gallery.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata that you apply to each repository to help categorize and organize your repositories. Each tag consists of a key and an optional value. You define both of them. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRepositoryRequest' }),
)

export type CreateRepositoryRequest = v.InferOutput<typeof CreateRepositoryRequestSchema>

export const InvalidTagParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTagParameterException' }),
)

export type InvalidTagParameterException = v.InferOutput<typeof InvalidTagParameterExceptionSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const RepositoryAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryAlreadyExistsException' }),
)

export type RepositoryAlreadyExistsException = v.InferOutput<
  typeof RepositoryAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DeleteRepositoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      repository: v.intersect([
        RepositorySchema,
        v.pipe(v.any(), v.description('The repository that was deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteRepositoryResponse' }),
)

export type DeleteRepositoryResponse = v.InferOutput<typeof DeleteRepositoryResponseSchema>

export const ForceFlagSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ForceFlag' }))

export type ForceFlag = v.InferOutput<typeof ForceFlagSchema>

export const DeleteRepositoryRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository to delete. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository to delete.')),
    ]),
    force: v.optional(
      v.intersect([
        ForceFlagSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The force option can be used to delete a repository that contains images. If the force option is not used, the repository must be empty prior to deletion.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteRepositoryRequest' }),
)

export type DeleteRepositoryRequest = v.InferOutput<typeof DeleteRepositoryRequestSchema>

export const RepositoryNotEmptyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryNotEmptyException' }),
)

export type RepositoryNotEmptyException = v.InferOutput<typeof RepositoryNotEmptyExceptionSchema>

export const RepositoryPolicyTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10240)),
  v.metadata({ ref: 'RepositoryPolicyText' }),
)

export type RepositoryPolicyText = v.InferOutput<typeof RepositoryPolicyTextSchema>

export const DeleteRepositoryPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description("The registry ID that's associated with the request.")),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description("The repository name that's associated with the request.")),
      ]),
      policyText: v.intersect([
        RepositoryPolicyTextSchema,
        v.pipe(
          v.any(),
          v.description('The JSON repository policy that was deleted from the repository.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteRepositoryPolicyResponse' }),
)

export type DeleteRepositoryPolicyResponse = v.InferOutput<
  typeof DeleteRepositoryPolicyResponseSchema
>

export const DeleteRepositoryPolicyRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository policy to delete. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the repository that's associated with the repository policy to delete.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteRepositoryPolicyRequest' }),
)

export type DeleteRepositoryPolicyRequest = v.InferOutput<
  typeof DeleteRepositoryPolicyRequestSchema
>

export const RepositoryPolicyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryPolicyNotFoundException' }),
)

export type RepositoryPolicyNotFoundException = v.InferOutput<
  typeof RepositoryPolicyNotFoundExceptionSchema
>

export const ImageSizeInBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ImageSizeInBytes' }),
)

export type ImageSizeInBytes = v.InferOutput<typeof ImageSizeInBytesSchema>

export const PushTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'PushTimestamp' }),
)

export type PushTimestamp = v.InferOutput<typeof PushTimestampSchema>

export const ReferencedImageDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageDigest: v.intersect([
          ImageDigestSchema,
          v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image manifest.')),
        ]),
        imageSizeInBytes: v.intersect([
          ImageSizeInBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this is the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>',
            ),
          ),
        ]),
        imagePushedAt: v.intersect([
          PushTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time, expressed in standard JavaScript date format, which the current image tag was pushed to the repository at.',
            ),
          ),
        ]),
        imageManifestMediaType: v.intersect([
          MediaTypeSchema,
          v.pipe(v.any(), v.description('The media type of the image manifest.')),
        ]),
        artifactMediaType: v.intersect([
          MediaTypeSchema,
          v.pipe(v.any(), v.description('The artifact media type of the image.')),
        ]),
      }),
    ),
    v.description(
      'An object that describes the image tag details that are returned by a <a>DescribeImageTags</a> action.',
    ),
  ),
  v.metadata({ ref: 'ReferencedImageDetail' }),
)

export type ReferencedImageDetail = v.InferOutput<typeof ReferencedImageDetailSchema>

export const ImageTagDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageTag: v.intersect([
          ImageTagSchema,
          v.pipe(v.any(), v.description("The tag that's associated with the image.")),
        ]),
        createdAt: v.intersect([
          CreationTimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time stamp that indicates when the image tag was created.'),
          ),
        ]),
        imageDetail: v.intersect([
          ReferencedImageDetailSchema,
          v.pipe(v.any(), v.description('An object that describes the details of an image.')),
        ]),
      }),
    ),
    v.description('An object that represents the image tag details for an image.'),
  ),
  v.metadata({ ref: 'ImageTagDetail' }),
)

export type ImageTagDetail = v.InferOutput<typeof ImageTagDetailSchema>

export const ImageTagDetailListSchema = v.pipe(
  v.array(ImageTagDetailSchema),
  v.metadata({ ref: 'ImageTagDetailList' }),
)

export type ImageTagDetailList = v.InferOutput<typeof ImageTagDetailListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeImageTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      imageTagDetails: v.intersect([
        ImageTagDetailListSchema,
        v.pipe(
          v.any(),
          v.description('The image tag details for the images in the requested repository.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>DescribeImageTags</code> request. When the results of a <code>DescribeImageTags</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImageTagsResponse' }),
)

export type DescribeImageTagsResponse = v.InferOutput<typeof DescribeImageTagsResponseSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeImageTagsRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository that contains the image tag details to describe.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeImageTags</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify images with <code>imageIds</code>, you can't use this option.",
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of repository results that's returned by <code>DescribeImageTags</code> in paginated output. When this parameter is used, <code>DescribeImageTags</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeImageTags</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeImageTags</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify images with <code>imageIds</code>, you can't use this option.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeImageTagsRequest' }),
)

export type DescribeImageTagsRequest = v.InferOutput<typeof DescribeImageTagsRequestSchema>

export const ImageTagListSchema = v.pipe(
  v.array(ImageTagSchema),
  v.metadata({ ref: 'ImageTagList' }),
)

export type ImageTagList = v.InferOutput<typeof ImageTagListSchema>

export const ImageDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        registryId: v.intersect([
          RegistryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Web Services account ID that's associated with the public registry where this image belongs.",
            ),
          ),
        ]),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(v.any(), v.description('The name of the repository where this image belongs.')),
        ]),
        imageDigest: v.intersect([
          ImageDigestSchema,
          v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image manifest.')),
        ]),
        imageTags: v.intersect([
          ImageTagListSchema,
          v.pipe(v.any(), v.description("The list of tags that's associated with this image.")),
        ]),
        imageSizeInBytes: v.intersect([
          ImageSizeInBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this is the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>',
            ),
          ),
        ]),
        imagePushedAt: v.intersect([
          PushTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time, expressed in standard JavaScript date format, that the current image was pushed to the repository at. ',
            ),
          ),
        ]),
        imageManifestMediaType: v.intersect([
          MediaTypeSchema,
          v.pipe(v.any(), v.description('The media type of the image manifest.')),
        ]),
        artifactMediaType: v.intersect([
          MediaTypeSchema,
          v.pipe(v.any(), v.description('The artifact media type of the image.')),
        ]),
      }),
    ),
    v.description(
      "An object that describes an image that's returned by a <a>DescribeImages</a> operation.",
    ),
  ),
  v.metadata({ ref: 'ImageDetail' }),
)

export type ImageDetail = v.InferOutput<typeof ImageDetailSchema>

export const ImageDetailListSchema = v.pipe(
  v.array(ImageDetailSchema),
  v.metadata({ ref: 'ImageDetailList' }),
)

export type ImageDetailList = v.InferOutput<typeof ImageDetailListSchema>

export const DescribeImagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      imageDetails: v.intersect([
        ImageDetailListSchema,
        v.pipe(
          v.any(),
          v.description('A list of <a>ImageDetail</a> objects that contain data about the image.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImagesResponse' }),
)

export type DescribeImagesResponse = v.InferOutput<typeof DescribeImagesResponseSchema>

export const DescribeImagesRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository that contains the images to describe.')),
    ]),
    imageIds: v.optional(
      v.intersect([
        ImageIdentifierListSchema,
        v.pipe(v.any(), v.description('The list of image IDs for the requested repository.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify images with <code>imageIds</code>, you can't use this option.",
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of repository results that's returned by <code>DescribeImages</code> in paginated output. When this parameter is used, <code>DescribeImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify images with <code>imageIds</code>, you can't use this option.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeImagesRequest' }),
)

export type DescribeImagesRequest = v.InferOutput<typeof DescribeImagesRequestSchema>

export const ImageNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImageNotFoundException' }),
)

export type ImageNotFoundException = v.InferOutput<typeof ImageNotFoundExceptionSchema>

export const RegistryVerifiedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'RegistryVerified' }))

export type RegistryVerified = v.InferOutput<typeof RegistryVerifiedSchema>

export const RegistryAliasNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-z][a-z0-9]+(?:[._-][a-z0-9]+)*/),
    v.minCodePoints(2),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'RegistryAliasName' }),
)

export type RegistryAliasName = v.InferOutput<typeof RegistryAliasNameSchema>

export const RegistryAliasStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'PENDING', 'REJECTED']),
  v.metadata({ ref: 'RegistryAliasStatus' }),
)

export type RegistryAliasStatus = v.InferOutput<typeof RegistryAliasStatusSchema>

export const PrimaryRegistryAliasFlagSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'PrimaryRegistryAliasFlag' }),
)

export type PrimaryRegistryAliasFlag = v.InferOutput<typeof PrimaryRegistryAliasFlagSchema>

export const DefaultRegistryAliasFlagSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DefaultRegistryAliasFlag' }),
)

export type DefaultRegistryAliasFlag = v.InferOutput<typeof DefaultRegistryAliasFlagSchema>

export const RegistryAliasSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        RegistryAliasNameSchema,
        v.pipe(v.any(), v.description('The name of the registry alias.')),
      ]),
      status: v.intersect([
        RegistryAliasStatusSchema,
        v.pipe(v.any(), v.description('The status of the registry alias.')),
      ]),
      primaryRegistryAlias: v.intersect([
        PrimaryRegistryAliasFlagSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the registry alias is the primary alias for the registry. If true, the alias is the primary registry alias and is displayed in both the repository URL and the image URI used in the <code>docker pull</code> commands on the Amazon ECR Public Gallery.</p> <note> <p>A registry alias that isn't the primary registry alias can be used in the repository URI in a <code>docker pull</code> command.</p> </note>",
          ),
        ),
      ]),
      defaultRegistryAlias: v.intersect([
        DefaultRegistryAliasFlagSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the registry alias is the default alias for the registry. When the first public repository is created, your public registry is assigned a default registry alias.',
          ),
        ),
      ]),
    }),
    v.description(
      'An object representing the aliases for a public registry. A public registry is given an alias when it\'s created. However, a custom alias can be set using the Amazon ECR console. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html">Registries</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'RegistryAlias' }),
)

export type RegistryAlias = v.InferOutput<typeof RegistryAliasSchema>

export const RegistryAliasListSchema = v.pipe(
  v.array(RegistryAliasSchema),
  v.metadata({ ref: 'RegistryAliasList' }),
)

export type RegistryAliasList = v.InferOutput<typeof RegistryAliasListSchema>

export const RegistrySchema = v.pipe(
  v.pipe(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the registry. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
      registryArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the public registry.')),
      ]),
      registryUri: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URI of a public registry. The URI contains a universal prefix and the registry alias.',
          ),
        ),
      ]),
      verified: v.intersect([
        RegistryVerifiedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the account is a verified Amazon Web Services Marketplace vendor. If an account is verified, each public repository receives a verified account badge on the Amazon ECR Public Gallery.',
          ),
        ),
      ]),
      aliases: v.intersect([
        RegistryAliasListSchema,
        v.pipe(
          v.any(),
          v.description('An array of objects that represents the aliases for a public registry.'),
        ),
      ]),
    }),
    v.description('The details of a public registry.'),
  ),
  v.metadata({ ref: 'Registry' }),
)

export type Registry = v.InferOutput<typeof RegistrySchema>

export const RegistryListSchema = v.pipe(
  v.array(RegistrySchema),
  v.metadata({ ref: 'RegistryList' }),
)

export type RegistryList = v.InferOutput<typeof RegistryListSchema>

export const DescribeRegistriesResponseSchema = v.pipe(
  v.object({
    registries: v.intersect([
      RegistryListSchema,
      v.pipe(v.any(), v.description('An object that contains the details for a public registry.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. If the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results, this value is <code>null</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeRegistriesResponse' }),
)

export type DescribeRegistriesResponse = v.InferOutput<typeof DescribeRegistriesResponseSchema>

export const DescribeRegistriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeRegistries</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of repository results that's returned by <code>DescribeRegistries</code> in paginated output. When this parameter is used, <code>DescribeRegistries</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeRegistries</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeRegistries</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRegistriesRequest' }),
)

export type DescribeRegistriesRequest = v.InferOutput<typeof DescribeRegistriesRequestSchema>

export const RepositoryListSchema = v.pipe(
  v.array(RepositorySchema),
  v.metadata({ ref: 'RepositoryList' }),
)

export type RepositoryList = v.InferOutput<typeof RepositoryListSchema>

export const DescribeRepositoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      repositories: v.intersect([
        RepositoryListSchema,
        v.pipe(
          v.any(),
          v.description('A list of repository objects corresponding to valid repositories.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. When the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRepositoriesResponse' }),
)

export type DescribeRepositoriesResponse = v.InferOutput<typeof DescribeRepositoriesResponseSchema>

export const RepositoryNameListSchema = v.pipe(
  v.pipe(v.array(RepositoryNameSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RepositoryNameList' }),
)

export type RepositoryNameList = v.InferOutput<typeof RepositoryNameListSchema>

export const DescribeRepositoriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
      repositoryNames: v.intersect([
        RepositoryNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify repositories with <code>repositoryNames</code>, you can't use this option.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of repository results that's returned by <code>DescribeRepositories</code> in paginated output. When this parameter is used, <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeRepositories</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeRepositories</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify repositories with <code>repositoryNames</code>, you can't use this option.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRepositoriesRequest' }),
)

export type DescribeRepositoriesRequest = v.InferOutput<typeof DescribeRepositoriesRequestSchema>

export const Base64Schema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S+$/)),
  v.metadata({ ref: 'Base64' }),
)

export type Base64 = v.InferOutput<typeof Base64Schema>

export const ExpirationTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExpirationTimestamp' }),
)

export type ExpirationTimestamp = v.InferOutput<typeof ExpirationTimestampSchema>

export const AuthorizationDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authorizationToken: v.intersect([
          Base64Schema,
          v.pipe(
            v.any(),
            v.description(
              "A base64-encoded string that contains authorization data for a public Amazon ECR registry. When the string is decoded, it's presented in the format <code>user:password</code> for public registry authentication using <code>docker login</code>.",
            ),
          ),
        ]),
        expiresAt: v.intersect([
          ExpirationTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix time in seconds and milliseconds when the authorization token expires. Authorization tokens are valid for 12 hours.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An authorization token data object that corresponds to a public registry.'),
  ),
  v.metadata({ ref: 'AuthorizationData' }),
)

export type AuthorizationData = v.InferOutput<typeof AuthorizationDataSchema>

export const GetAuthorizationTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      authorizationData: v.intersect([
        AuthorizationDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'An authorization token data object that corresponds to a public registry.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAuthorizationTokenResponse' }),
)

export type GetAuthorizationTokenResponse = v.InferOutput<
  typeof GetAuthorizationTokenResponseSchema
>

export const GetAuthorizationTokenRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAuthorizationTokenRequest' }),
)

export type GetAuthorizationTokenRequest = v.InferOutput<typeof GetAuthorizationTokenRequestSchema>

export const RegistryDisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
  v.metadata({ ref: 'RegistryDisplayName' }),
)

export type RegistryDisplayName = v.InferOutput<typeof RegistryDisplayNameSchema>

export const RegistryCatalogDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.intersect([
          RegistryDisplayNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The display name for a public registry. This appears on the Amazon ECR Public Gallery.</p> <important> <p>Only accounts that have the verified account badge can have a registry display name.</p> </important>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The metadata for a public registry.'),
  ),
  v.metadata({ ref: 'RegistryCatalogData' }),
)

export type RegistryCatalogData = v.InferOutput<typeof RegistryCatalogDataSchema>

export const GetRegistryCatalogDataResponseSchema = v.pipe(
  v.object({
    registryCatalogData: v.intersect([
      RegistryCatalogDataSchema,
      v.pipe(v.any(), v.description('The catalog metadata for the public registry.')),
    ]),
  }),
  v.metadata({ ref: 'GetRegistryCatalogDataResponse' }),
)

export type GetRegistryCatalogDataResponse = v.InferOutput<
  typeof GetRegistryCatalogDataResponseSchema
>

export const GetRegistryCatalogDataRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRegistryCatalogDataRequest' }),
)

export type GetRegistryCatalogDataRequest = v.InferOutput<
  typeof GetRegistryCatalogDataRequestSchema
>

export const GetRepositoryCatalogDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      catalogData: v.intersect([
        RepositoryCatalogDataSchema,
        v.pipe(v.any(), v.description('The catalog metadata for the repository.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRepositoryCatalogDataResponse' }),
)

export type GetRepositoryCatalogDataResponse = v.InferOutput<
  typeof GetRepositoryCatalogDataResponseSchema
>

export const GetRepositoryCatalogDataRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository to retrieve the catalog metadata for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetRepositoryCatalogDataRequest' }),
)

export type GetRepositoryCatalogDataRequest = v.InferOutput<
  typeof GetRepositoryCatalogDataRequestSchema
>

export const RepositoryCatalogDataNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryCatalogDataNotFoundException' }),
)

export type RepositoryCatalogDataNotFoundException = v.InferOutput<
  typeof RepositoryCatalogDataNotFoundExceptionSchema
>

export const GetRepositoryPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description("The registry ID that's associated with the request.")),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description("The repository name that's associated with the request.")),
      ]),
      policyText: v.intersect([
        RepositoryPolicyTextSchema,
        v.pipe(
          v.any(),
          v.description(
            "The repository policy text that's associated with the repository. The policy text will be in JSON format.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRepositoryPolicyResponse' }),
)

export type GetRepositoryPolicyResponse = v.InferOutput<typeof GetRepositoryPolicyResponseSchema>

export const GetRepositoryPolicyRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository with the policy to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'GetRepositoryPolicyRequest' }),
)

export type GetRepositoryPolicyRequest = v.InferOutput<typeof GetRepositoryPolicyRequestSchema>

export const PartSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'PartSize' }),
)

export type PartSize = v.InferOutput<typeof PartSizeSchema>

export const InitiateLayerUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      uploadId: v.intersect([
        UploadIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upload ID for the layer upload. This parameter is passed to further <a>UploadLayerPart</a> and <a>CompleteLayerUpload</a> operations.',
          ),
        ),
      ]),
      partSize: v.intersect([
        PartSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size, in bytes, that Amazon ECR expects future layer part uploads to be.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'InitiateLayerUploadResponse' }),
)

export type InitiateLayerUploadResponse = v.InferOutput<typeof InitiateLayerUploadResponseSchema>

export const InitiateLayerUploadRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdOrAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID, or registry alias, that's associated with the registry to which you intend to upload layers. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository that you want to upload layers to.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'InitiateLayerUploadRequest' }),
)

export type InitiateLayerUploadRequest = v.InferOutput<typeof InitiateLayerUploadRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags for the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the supported resource is an Amazon ECR Public repository.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ImageManifestSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4194304)),
  v.metadata({ ref: 'ImageManifest' }),
)

export type ImageManifest = v.InferOutput<typeof ImageManifestSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        registryId: v.intersect([
          RegistryIdOrAliasSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Web Services account ID that's associated with the registry containing the image.",
            ),
          ),
        ]),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description("The name of the repository that's associated with the image."),
          ),
        ]),
        imageId: v.intersect([
          ImageIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that contains the image tag and image digest associated with an image.',
            ),
          ),
        ]),
        imageManifest: v.intersect([
          ImageManifestSchema,
          v.pipe(v.any(), v.description("The image manifest that's associated with the image.")),
        ]),
        imageManifestMediaType: v.intersect([
          MediaTypeSchema,
          v.pipe(v.any(), v.description('The manifest media type of the image.')),
        ]),
      }),
    ),
    v.description('An object that represents an Amazon ECR image.'),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const PutImageResponseSchema = v.pipe(
  v.partial(
    v.object({
      image: v.intersect([
        ImageSchema,
        v.pipe(v.any(), v.description('Details of the image uploaded.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutImageResponse' }),
)

export type PutImageResponse = v.InferOutput<typeof PutImageResponseSchema>

export const PutImageRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdOrAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID, or registry alias, that's associated with the public registry that contains the repository where the image is put. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository where the image is put.')),
    ]),
    imageManifest: v.intersect([
      ImageManifestSchema,
      v.pipe(
        v.any(),
        v.description('The image manifest that corresponds to the image to be uploaded.'),
      ),
    ]),
    imageManifestMediaType: v.optional(
      v.intersect([
        MediaTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The media type of the image manifest. If you push an image manifest that doesn't contain the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code> in the request.",
          ),
        ),
      ]),
    ),
    imageTag: v.optional(
      v.intersect([
        ImageTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag to associate with the image. This parameter is required for images that use the Docker Image Manifest V2 Schema 2 or Open Container Initiative (OCI) formats.',
          ),
        ),
      ]),
    ),
    imageDigest: v.optional(
      v.intersect([
        ImageDigestSchema,
        v.pipe(
          v.any(),
          v.description('The image digest of the image manifest that corresponds to the image.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutImageRequest' }),
)

export type PutImageRequest = v.InferOutput<typeof PutImageRequestSchema>

export const ImageAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImageAlreadyExistsException' }),
)

export type ImageAlreadyExistsException = v.InferOutput<typeof ImageAlreadyExistsExceptionSchema>

export const LayersNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LayersNotFoundException' }),
)

export type LayersNotFoundException = v.InferOutput<typeof LayersNotFoundExceptionSchema>

export const ReferencedImagesNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReferencedImagesNotFoundException' }),
)

export type ReferencedImagesNotFoundException = v.InferOutput<
  typeof ReferencedImagesNotFoundExceptionSchema
>

export const ImageTagAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImageTagAlreadyExistsException' }),
)

export type ImageTagAlreadyExistsException = v.InferOutput<
  typeof ImageTagAlreadyExistsExceptionSchema
>

export const ImageDigestDoesNotMatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImageDigestDoesNotMatchException' }),
)

export type ImageDigestDoesNotMatchException = v.InferOutput<
  typeof ImageDigestDoesNotMatchExceptionSchema
>

export const PutRegistryCatalogDataResponseSchema = v.pipe(
  v.object({
    registryCatalogData: v.intersect([
      RegistryCatalogDataSchema,
      v.pipe(v.any(), v.description('The catalog data for the public registry.')),
    ]),
  }),
  v.metadata({ ref: 'PutRegistryCatalogDataResponse' }),
)

export type PutRegistryCatalogDataResponse = v.InferOutput<
  typeof PutRegistryCatalogDataResponseSchema
>

export const PutRegistryCatalogDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.intersect([
        RegistryDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The display name for a public registry. The display name is shown as the repository author in the Amazon ECR Public Gallery.</p> <note> <p>The registry display name is only publicly visible in the Amazon ECR Public Gallery for verified accounts.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutRegistryCatalogDataRequest' }),
)

export type PutRegistryCatalogDataRequest = v.InferOutput<
  typeof PutRegistryCatalogDataRequestSchema
>

export const PutRepositoryCatalogDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      catalogData: v.intersect([
        RepositoryCatalogDataSchema,
        v.pipe(v.any(), v.description('The catalog data for the repository.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutRepositoryCatalogDataResponse' }),
)

export type PutRepositoryCatalogDataResponse = v.InferOutput<
  typeof PutRepositoryCatalogDataResponseSchema
>

export const PutRepositoryCatalogDataRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the public registry the repository is in. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository to create or update the catalog data for.'),
      ),
    ]),
    catalogData: v.intersect([
      RepositoryCatalogDataInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object containing the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutRepositoryCatalogDataRequest' }),
)

export type PutRepositoryCatalogDataRequest = v.InferOutput<
  typeof PutRepositoryCatalogDataRequestSchema
>

export const SetRepositoryPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description("The registry ID that's associated with the request.")),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description("The repository name that's associated with the request.")),
      ]),
      policyText: v.intersect([
        RepositoryPolicyTextSchema,
        v.pipe(
          v.any(),
          v.description("The JSON repository policy text that's applied to the repository."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SetRepositoryPolicyResponse' }),
)

export type SetRepositoryPolicyResponse = v.InferOutput<typeof SetRepositoryPolicyResponseSchema>

export const SetRepositoryPolicyRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID that's associated with the registry that contains the repository. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository to receive the policy.')),
    ]),
    policyText: v.intersect([
      RepositoryPolicyTextSchema,
      v.pipe(
        v.any(),
        v.description(
          'The JSON repository policy text to apply to the repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Amazon ECR Repository Policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
        ),
      ),
    ]),
    force: v.optional(
      v.intersect([
        ForceFlagSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the policy that you want to set on a repository policy would prevent you from setting another policy in the future, you must force the <a>SetRepositoryPolicy</a> operation. This prevents accidental repository lockouts.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SetRepositoryPolicyRequest' }),
)

export type SetRepositoryPolicyRequest = v.InferOutput<typeof SetRepositoryPolicyRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported resource is an Amazon ECR Public repository.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resource is an Amazon ECR Public repository.',
        ),
      ),
    ]),
    tagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The keys of the tags to be removed.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UploadLayerPartResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description("The registry ID that's associated with the request.")),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description("The repository name that's associated with the request.")),
      ]),
      uploadId: v.intersect([
        UploadIdSchema,
        v.pipe(v.any(), v.description("The upload ID that's associated with the request.")),
      ]),
      lastByteReceived: v.intersect([
        PartSizeSchema,
        v.pipe(
          v.any(),
          v.description("The integer value of the last byte that's received in the request."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UploadLayerPartResponse' }),
)

export type UploadLayerPartResponse = v.InferOutput<typeof UploadLayerPartResponseSchema>

export const LayerPartBlobSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20971520)),
  v.metadata({ ref: 'LayerPartBlob' }),
)

export type LayerPartBlob = v.InferOutput<typeof LayerPartBlobSchema>

export const UploadLayerPartRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdOrAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID, or registry alias, that's associated with the registry that you're uploading layer parts to. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description("The name of the repository that you're uploading layer parts to."),
      ),
    ]),
    uploadId: v.intersect([
      UploadIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the layer part upload.',
        ),
      ),
    ]),
    partFirstByte: v.intersect([
      PartSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The position of the first byte of the layer part witin the overall image layer.',
        ),
      ),
    ]),
    partLastByte: v.intersect([
      PartSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The position of the last byte of the layer part within the overall image layer.',
        ),
      ),
    ]),
    layerPartBlob: v.intersect([
      LayerPartBlobSchema,
      v.pipe(v.any(), v.description('The base64-encoded layer part payload.')),
    ]),
  }),
  v.metadata({ ref: 'UploadLayerPartRequest' }),
)

export type UploadLayerPartRequest = v.InferOutput<typeof UploadLayerPartRequestSchema>

export const InvalidLayerPartExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLayerPartException' }),
)

export type InvalidLayerPartException = v.InferOutput<typeof InvalidLayerPartExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
