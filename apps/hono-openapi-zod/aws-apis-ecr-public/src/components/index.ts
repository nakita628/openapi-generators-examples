import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const LayerDigestSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+/)
  .meta({ ref: 'LayerDigest' })

export type LayerDigest = z.infer<typeof LayerDigestSchema>

export const LayerAvailabilitySchema = z
  .enum(['AVAILABLE', 'UNAVAILABLE'])
  .meta({ ref: 'LayerAvailability' })

export type LayerAvailability = z.infer<typeof LayerAvailabilitySchema>

export const LayerSizeInBytesSchema = z.int().meta({ ref: 'LayerSizeInBytes' })

export type LayerSizeInBytes = z.infer<typeof LayerSizeInBytesSchema>

export const MediaTypeSchema = z.string().meta({ ref: 'MediaType' })

export type MediaType = z.infer<typeof MediaTypeSchema>

export const LayerSchema = z
  .object({
    layerDigest: z
      .intersection(
        LayerDigestSchema,
        z.any().meta({ description: 'The <code>sha256</code> digest of the image layer.' }),
      )
      .exactOptional(),
    layerAvailability: z
      .intersection(
        LayerAvailabilitySchema,
        z.any().meta({ description: 'The availability status of the image layer.' }),
      )
      .exactOptional(),
    layerSize: z
      .intersection(
        LayerSizeInBytesSchema,
        z.any().meta({ description: 'The size, in bytes, of the image layer.' }),
      )
      .exactOptional(),
    mediaType: z
      .intersection(
        MediaTypeSchema,
        z
          .any()
          .meta({
            description:
              'The media type of the layer, such as <code>application/vnd.docker.image.rootfs.diff.tar.gzip</code> or <code>application/vnd.oci.image.layer.v1.tar+gzip</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents an Amazon ECR image layer.' })
  .meta({ ref: 'Layer' })

export type Layer = z.infer<typeof LayerSchema>

export const LayerListSchema = z.array(LayerSchema).meta({ ref: 'LayerList' })

export type LayerList = z.infer<typeof LayerListSchema>

export const BatchedOperationLayerDigestSchema = z
  .string()
  .min(0)
  .max(1000)
  .meta({ ref: 'BatchedOperationLayerDigest' })

export type BatchedOperationLayerDigest = z.infer<typeof BatchedOperationLayerDigestSchema>

export const LayerFailureCodeSchema = z
  .enum(['InvalidLayerDigest', 'MissingLayerDigest'])
  .meta({ ref: 'LayerFailureCode' })

export type LayerFailureCode = z.infer<typeof LayerFailureCodeSchema>

export const LayerFailureReasonSchema = z.string().meta({ ref: 'LayerFailureReason' })

export type LayerFailureReason = z.infer<typeof LayerFailureReasonSchema>

export const LayerFailureSchema = z
  .object({
    layerDigest: z
      .intersection(
        BatchedOperationLayerDigestSchema,
        z.any().meta({ description: "The layer digest that's associated with the failure." }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        LayerFailureCodeSchema,
        z.any().meta({ description: "The failure code that's associated with the failure." }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        LayerFailureReasonSchema,
        z.any().meta({ description: 'The reason for the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents an Amazon ECR image layer failure.' })
  .meta({ ref: 'LayerFailure' })

export type LayerFailure = z.infer<typeof LayerFailureSchema>

export const LayerFailureListSchema = z.array(LayerFailureSchema).meta({ ref: 'LayerFailureList' })

export type LayerFailureList = z.infer<typeof LayerFailureListSchema>

export const BatchCheckLayerAvailabilityResponseSchema = z
  .object({
    layers: z
      .intersection(
        LayerListSchema,
        z
          .any()
          .meta({
            description:
              'A list of image layer objects that correspond to the image layer references in the request.',
          }),
      )
      .exactOptional(),
    failures: z
      .intersection(
        LayerFailureListSchema,
        z.any().meta({ description: 'Any failures associated with the call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchCheckLayerAvailabilityResponse' })

export type BatchCheckLayerAvailabilityResponse = z.infer<
  typeof BatchCheckLayerAvailabilityResponseSchema
>

export const RegistryIdOrAliasSchema = z.string().min(2).max(50).meta({ ref: 'RegistryIdOrAlias' })

export type RegistryIdOrAlias = z.infer<typeof RegistryIdOrAliasSchema>

export const RepositoryNameSchema = z
  .string()
  .regex(/(?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*/)
  .min(2)
  .max(205)
  .meta({ ref: 'RepositoryName' })

export type RepositoryName = z.infer<typeof RepositoryNameSchema>

export const BatchedOperationLayerDigestListSchema = z
  .array(BatchedOperationLayerDigestSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'BatchedOperationLayerDigestList' })

export type BatchedOperationLayerDigestList = z.infer<typeof BatchedOperationLayerDigestListSchema>

export const BatchCheckLayerAvailabilityRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdOrAliasSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID, or registry alias, associated with the public registry that contains the image layers to check. If you do not specify a registry, the default public registry is assumed.',
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the repository that's associated with the image layers to check.",
        }),
    ),
    layerDigests: z.intersection(
      BatchedOperationLayerDigestListSchema,
      z.any().meta({ description: 'The digests of the image layers to check.' }),
    ),
  })
  .meta({ ref: 'BatchCheckLayerAvailabilityRequest' })

export type BatchCheckLayerAvailabilityRequest = z.infer<
  typeof BatchCheckLayerAvailabilityRequestSchema
>

export const RepositoryNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryNotFoundException' })

export type RepositoryNotFoundException = z.infer<typeof RepositoryNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = z.any().meta({ ref: 'InvalidParameterException' })

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ServerExceptionSchema = z.any().meta({ ref: 'ServerException' })

export type ServerException = z.infer<typeof ServerExceptionSchema>

export const RegistryNotFoundExceptionSchema = z.any().meta({ ref: 'RegistryNotFoundException' })

export type RegistryNotFoundException = z.infer<typeof RegistryNotFoundExceptionSchema>

export const UnsupportedCommandExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedCommandException' })

export type UnsupportedCommandException = z.infer<typeof UnsupportedCommandExceptionSchema>

export const ImageDigestSchema = z.string().meta({ ref: 'ImageDigest' })

export type ImageDigest = z.infer<typeof ImageDigestSchema>

export const ImageTagSchema = z.string().min(1).max(300).meta({ ref: 'ImageTag' })

export type ImageTag = z.infer<typeof ImageTagSchema>

export const ImageIdentifierSchema = z
  .object({
    imageDigest: z
      .intersection(
        ImageDigestSchema,
        z.any().meta({ description: 'The <code>sha256</code> digest of the image manifest.' }),
      )
      .exactOptional(),
    imageTag: z
      .intersection(
        ImageTagSchema,
        z.any().meta({ description: "The tag that's used for the image." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object with identifying information for an Amazon ECR image.' })
  .meta({ ref: 'ImageIdentifier' })

export type ImageIdentifier = z.infer<typeof ImageIdentifierSchema>

export const ImageIdentifierListSchema = z
  .array(ImageIdentifierSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'ImageIdentifierList' })

export type ImageIdentifierList = z.infer<typeof ImageIdentifierListSchema>

export const ImageFailureCodeSchema = z
  .enum([
    'InvalidImageDigest',
    'InvalidImageTag',
    'ImageTagDoesNotMatchDigest',
    'ImageNotFound',
    'MissingDigestAndTag',
    'ImageReferencedByManifestList',
    'KmsError',
  ])
  .meta({ ref: 'ImageFailureCode' })

export type ImageFailureCode = z.infer<typeof ImageFailureCodeSchema>

export const ImageFailureReasonSchema = z.string().meta({ ref: 'ImageFailureReason' })

export type ImageFailureReason = z.infer<typeof ImageFailureReasonSchema>

export const ImageFailureSchema = z
  .object({
    imageId: z
      .intersection(
        ImageIdentifierSchema,
        z.any().meta({ description: "The image ID that's associated with the failure." }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        ImageFailureCodeSchema,
        z.any().meta({ description: "The code that's associated with the failure." }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        ImageFailureReasonSchema,
        z.any().meta({ description: 'The reason for the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents an Amazon ECR image failure.' })
  .meta({ ref: 'ImageFailure' })

export type ImageFailure = z.infer<typeof ImageFailureSchema>

export const ImageFailureListSchema = z.array(ImageFailureSchema).meta({ ref: 'ImageFailureList' })

export type ImageFailureList = z.infer<typeof ImageFailureListSchema>

export const BatchDeleteImageResponseSchema = z
  .object({
    imageIds: z
      .intersection(
        ImageIdentifierListSchema,
        z.any().meta({ description: 'The image IDs of the deleted images.' }),
      )
      .exactOptional(),
    failures: z
      .intersection(
        ImageFailureListSchema,
        z.any().meta({ description: 'Any failures associated with the call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDeleteImageResponse' })

export type BatchDeleteImageResponse = z.infer<typeof BatchDeleteImageResponseSchema>

export const BatchDeleteImageRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdOrAliasSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID, or registry alias, that's associated with the registry that contains the image to delete. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The repository in a public registry that contains the image to delete.',
        }),
    ),
    imageIds: z.intersection(
      ImageIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'A list of image ID references that correspond to images to delete. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
        }),
    ),
  })
  .meta({ ref: 'BatchDeleteImageRequest' })

export type BatchDeleteImageRequest = z.infer<typeof BatchDeleteImageRequestSchema>

export const RegistryIdSchema = z
  .string()
  .regex(/[0-9]{12}/)
  .meta({ ref: 'RegistryId' })

export type RegistryId = z.infer<typeof RegistryIdSchema>

export const UploadIdSchema = z
  .string()
  .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
  .meta({ ref: 'UploadId' })

export type UploadId = z.infer<typeof UploadIdSchema>

export const CompleteLayerUploadResponseSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z.any().meta({ description: "The public registry ID that's associated with the request." }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: "The repository name that's associated with the request." }),
      )
      .exactOptional(),
    uploadId: z
      .intersection(
        UploadIdSchema,
        z.any().meta({ description: "The upload ID that's associated with the layer." }),
      )
      .exactOptional(),
    layerDigest: z
      .intersection(
        LayerDigestSchema,
        z.any().meta({ description: 'The <code>sha256</code> digest of the image layer.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CompleteLayerUploadResponse' })

export type CompleteLayerUploadResponse = z.infer<typeof CompleteLayerUploadResponseSchema>

export const LayerDigestListSchema = z
  .array(LayerDigestSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'LayerDigestList' })

export type LayerDigestList = z.infer<typeof LayerDigestListSchema>

export const CompleteLayerUploadRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdOrAliasSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID, or registry alias, associated with the registry where layers are uploaded. If you do not specify a registry, the default public registry is assumed.',
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository in a public registry to associate with the image layer.',
        }),
    ),
    uploadId: z.intersection(
      UploadIdSchema,
      z
        .any()
        .meta({
          description:
            'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the image layer.',
        }),
    ),
    layerDigests: z.intersection(
      LayerDigestListSchema,
      z.any().meta({ description: 'The <code>sha256</code> digest of the image layer.' }),
    ),
  })
  .meta({ ref: 'CompleteLayerUploadRequest' })

export type CompleteLayerUploadRequest = z.infer<typeof CompleteLayerUploadRequestSchema>

export const UploadNotFoundExceptionSchema = z.any().meta({ ref: 'UploadNotFoundException' })

export type UploadNotFoundException = z.infer<typeof UploadNotFoundExceptionSchema>

export const InvalidLayerExceptionSchema = z.any().meta({ ref: 'InvalidLayerException' })

export type InvalidLayerException = z.infer<typeof InvalidLayerExceptionSchema>

export const LayerPartTooSmallExceptionSchema = z.any().meta({ ref: 'LayerPartTooSmallException' })

export type LayerPartTooSmallException = z.infer<typeof LayerPartTooSmallExceptionSchema>

export const LayerAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'LayerAlreadyExistsException' })

export type LayerAlreadyExistsException = z.infer<typeof LayerAlreadyExistsExceptionSchema>

export const EmptyUploadExceptionSchema = z.any().meta({ ref: 'EmptyUploadException' })

export type EmptyUploadException = z.infer<typeof EmptyUploadExceptionSchema>

export const ArnSchema = z.string().min(1).max(2048).meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const UrlSchema = z.string().meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const CreationTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'CreationTimestamp' })

export type CreationTimestamp = z.infer<typeof CreationTimestampSchema>

export const RepositorySchema = z
  .object({
    repositoryArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that identifies the repository. The ARN contains the <code>arn:aws:ecr</code> namespace, followed by the region of the repository, Amazon Web Services account ID of the repository owner, repository namespace, and repository name. For example, <code>arn:aws:ecr:region:012345678910:repository/test</code>.',
          }),
      )
      .exactOptional(),
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the public registry that contains the repository.",
          }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name of the repository.' }),
      )
      .exactOptional(),
    repositoryUri: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URI for the repository. You can use this URI for container image <code>push</code> and <code>pull</code> operations.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreationTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in JavaScript date format, when the repository was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing a repository.' })
  .meta({ ref: 'Repository' })

export type Repository = z.infer<typeof RepositorySchema>

export const RepositoryDescriptionSchema = z
  .string()
  .max(1024)
  .meta({ ref: 'RepositoryDescription' })

export type RepositoryDescription = z.infer<typeof RepositoryDescriptionSchema>

export const ArchitectureSchema = z.string().min(1).max(50).meta({ ref: 'Architecture' })

export type Architecture = z.infer<typeof ArchitectureSchema>

export const ArchitectureListSchema = z
  .array(ArchitectureSchema)
  .max(50)
  .meta({ ref: 'ArchitectureList' })

export type ArchitectureList = z.infer<typeof ArchitectureListSchema>

export const OperatingSystemSchema = z.string().min(1).max(50).meta({ ref: 'OperatingSystem' })

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const OperatingSystemListSchema = z
  .array(OperatingSystemSchema)
  .max(50)
  .meta({ ref: 'OperatingSystemList' })

export type OperatingSystemList = z.infer<typeof OperatingSystemListSchema>

export const ResourceUrlSchema = z.string().max(2048).meta({ ref: 'ResourceUrl' })

export type ResourceUrl = z.infer<typeof ResourceUrlSchema>

export const AboutTextSchema = z.string().max(25600).meta({ ref: 'AboutText' })

export type AboutText = z.infer<typeof AboutTextSchema>

export const UsageTextSchema = z.string().max(25600).meta({ ref: 'UsageText' })

export type UsageText = z.infer<typeof UsageTextSchema>

export const MarketplaceCertifiedSchema = z.boolean().meta({ ref: 'MarketplaceCertified' })

export type MarketplaceCertified = z.infer<typeof MarketplaceCertifiedSchema>

export const RepositoryCatalogDataSchema = z
  .object({
    description: z
      .intersection(
        RepositoryDescriptionSchema,
        z.any().meta({ description: 'The short description of the repository.' }),
      )
      .exactOptional(),
    architectures: z
      .intersection(
        ArchitectureListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The architecture tags that are associated with the repository.</p> <note> <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see <a>RepositoryCatalogDataInput</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    operatingSystems: z
      .intersection(
        OperatingSystemListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The operating system tags that are associated with the repository.</p> <note> <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see <a>RepositoryCatalogDataInput</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    logoUrl: z
      .intersection(
        ResourceUrlSchema,
        z
          .any()
          .meta({
            description: "The URL that contains the logo that's associated with the repository.",
          }),
      )
      .exactOptional(),
    aboutText: z
      .intersection(
        AboutTextSchema,
        z
          .any()
          .meta({
            description:
              'The longform description of the contents of the repository. This text appears in the repository details on the Amazon ECR Public Gallery.',
          }),
      )
      .exactOptional(),
    usageText: z
      .intersection(
        UsageTextSchema,
        z
          .any()
          .meta({
            description:
              'The longform usage details of the contents of the repository. The usage text provides context for users of the repository.',
          }),
      )
      .exactOptional(),
    marketplaceCertified: z
      .intersection(
        MarketplaceCertifiedSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the repository is certified by Amazon Web Services Marketplace.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
  })
  .meta({ ref: 'RepositoryCatalogData' })

export type RepositoryCatalogData = z.infer<typeof RepositoryCatalogDataSchema>

export const CreateRepositoryResponseSchema = z
  .object({
    repository: z
      .intersection(
        RepositorySchema,
        z.any().meta({ description: 'The repository that was created.' }),
      )
      .exactOptional(),
    catalogData: RepositoryCatalogDataSchema.exactOptional(),
  })
  .meta({ ref: 'CreateRepositoryResponse' })

export type CreateRepositoryResponse = z.infer<typeof CreateRepositoryResponseSchema>

export const LogoImageBlobSchema = z.string().min(0).max(512000).meta({ ref: 'LogoImageBlob' })

export type LogoImageBlob = z.infer<typeof LogoImageBlobSchema>

export const RepositoryCatalogDataInputSchema = z
  .object({
    description: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A short description of the contents of the repository. This text appears in both the image details and also when searching for repositories on the Amazon ECR Public Gallery.',
          }),
      )
      .exactOptional(),
    architectures: z
      .intersection(
        ArchitectureListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The system architecture that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported architectures appear as badges on the repository and are used as search filters.</p> <note> <p>If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.</p> </note> <ul> <li> <p> <code>ARM</code> </p> </li> <li> <p> <code>ARM 64</code> </p> </li> <li> <p> <code>x86</code> </p> </li> <li> <p> <code>x86-64</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    operatingSystems: z
      .intersection(
        OperatingSystemListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The operating systems that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported operating systems appear as badges on the repository and are used as search filters.</p> <note> <p>If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.</p> </note> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    logoImageBlob: z
      .intersection(
        LogoImageBlobSchema,
        z
          .any()
          .meta({
            description:
              '<p>The base64-encoded repository logo payload.</p> <note> <p>The repository logo is only publicly visible in the Amazon ECR Public Gallery for verified accounts.</p> </note>',
          }),
      )
      .exactOptional(),
    aboutText: z
      .intersection(
        AboutTextSchema,
        z
          .any()
          .meta({
            description:
              "A detailed description of the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The text must be in markdown format.",
          }),
      )
      .exactOptional(),
    usageText: z
      .intersection(
        UsageTextSchema,
        z
          .any()
          .meta({
            description:
              "Detailed information about how to use the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The usage text provides context, support information, and additional usage details for users of the repository. The text must be in markdown format.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
  })
  .meta({ ref: 'RepositoryCatalogDataInput' })

export type RepositoryCatalogDataInput = z.infer<typeof RepositoryCatalogDataInputSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define both. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const CreateRepositoryRequestSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name to use for the repository. This appears publicly in the Amazon ECR Public Gallery. The repository name can be specified on its own (for example <code>nginx-web-app</code>) or prepended with a namespace to group the repository into a category (for example <code>project-a/nginx-web-app</code>).',
        }),
    ),
    catalogData: z
      .intersection(
        RepositoryCatalogDataInputSchema,
        z
          .any()
          .meta({
            description:
              'The details about the repository that are publicly visible in the Amazon ECR Public Gallery.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The metadata that you apply to each repository to help categorize and organize your repositories. Each tag consists of a key and an optional value. You define both of them. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRepositoryRequest' })

export type CreateRepositoryRequest = z.infer<typeof CreateRepositoryRequestSchema>

export const InvalidTagParameterExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidTagParameterException' })

export type InvalidTagParameterException = z.infer<typeof InvalidTagParameterExceptionSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const RepositoryAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryAlreadyExistsException' })

export type RepositoryAlreadyExistsException = z.infer<
  typeof RepositoryAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DeleteRepositoryResponseSchema = z
  .object({
    repository: z
      .intersection(
        RepositorySchema,
        z.any().meta({ description: 'The repository that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteRepositoryResponse' })

export type DeleteRepositoryResponse = z.infer<typeof DeleteRepositoryResponseSchema>

export const ForceFlagSchema = z.boolean().meta({ ref: 'ForceFlag' })

export type ForceFlag = z.infer<typeof ForceFlagSchema>

export const DeleteRepositoryRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the public registry that contains the repository to delete. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository to delete.' }),
    ),
    force: z
      .intersection(
        ForceFlagSchema,
        z
          .any()
          .meta({
            description:
              ' The force option can be used to delete a repository that contains images. If the force option is not used, the repository must be empty prior to deletion.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteRepositoryRequest' })

export type DeleteRepositoryRequest = z.infer<typeof DeleteRepositoryRequestSchema>

export const RepositoryNotEmptyExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryNotEmptyException' })

export type RepositoryNotEmptyException = z.infer<typeof RepositoryNotEmptyExceptionSchema>

export const RepositoryPolicyTextSchema = z
  .string()
  .min(0)
  .max(10240)
  .meta({ ref: 'RepositoryPolicyText' })

export type RepositoryPolicyText = z.infer<typeof RepositoryPolicyTextSchema>

export const DeleteRepositoryPolicyResponseSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z.any().meta({ description: "The registry ID that's associated with the request." }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: "The repository name that's associated with the request." }),
      )
      .exactOptional(),
    policyText: z
      .intersection(
        RepositoryPolicyTextSchema,
        z
          .any()
          .meta({
            description: 'The JSON repository policy that was deleted from the repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteRepositoryPolicyResponse' })

export type DeleteRepositoryPolicyResponse = z.infer<typeof DeleteRepositoryPolicyResponseSchema>

export const DeleteRepositoryPolicyRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the public registry that contains the repository policy to delete. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the repository that's associated with the repository policy to delete.",
        }),
    ),
  })
  .meta({ ref: 'DeleteRepositoryPolicyRequest' })

export type DeleteRepositoryPolicyRequest = z.infer<typeof DeleteRepositoryPolicyRequestSchema>

export const RepositoryPolicyNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryPolicyNotFoundException' })

export type RepositoryPolicyNotFoundException = z.infer<
  typeof RepositoryPolicyNotFoundExceptionSchema
>

export const ImageSizeInBytesSchema = z.int().meta({ ref: 'ImageSizeInBytes' })

export type ImageSizeInBytes = z.infer<typeof ImageSizeInBytesSchema>

export const PushTimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'PushTimestamp' })

export type PushTimestamp = z.infer<typeof PushTimestampSchema>

export const ReferencedImageDetailSchema = z
  .object({
    imageDigest: z
      .intersection(
        ImageDigestSchema,
        z.any().meta({ description: 'The <code>sha256</code> digest of the image manifest.' }),
      )
      .exactOptional(),
    imageSizeInBytes: z
      .intersection(
        ImageSizeInBytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this is the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    imagePushedAt: z
      .intersection(
        PushTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, expressed in standard JavaScript date format, which the current image tag was pushed to the repository at.',
          }),
      )
      .exactOptional(),
    imageManifestMediaType: z
      .intersection(
        MediaTypeSchema,
        z.any().meta({ description: 'The media type of the image manifest.' }),
      )
      .exactOptional(),
    artifactMediaType: z
      .intersection(
        MediaTypeSchema,
        z.any().meta({ description: 'The artifact media type of the image.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that describes the image tag details that are returned by a <a>DescribeImageTags</a> action.',
  })
  .meta({ ref: 'ReferencedImageDetail' })

export type ReferencedImageDetail = z.infer<typeof ReferencedImageDetailSchema>

export const ImageTagDetailSchema = z
  .object({
    imageTag: z
      .intersection(
        ImageTagSchema,
        z.any().meta({ description: "The tag that's associated with the image." }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreationTimestampSchema,
        z
          .any()
          .meta({ description: 'The time stamp that indicates when the image tag was created.' }),
      )
      .exactOptional(),
    imageDetail: z
      .intersection(
        ReferencedImageDetailSchema,
        z.any().meta({ description: 'An object that describes the details of an image.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents the image tag details for an image.' })
  .meta({ ref: 'ImageTagDetail' })

export type ImageTagDetail = z.infer<typeof ImageTagDetailSchema>

export const ImageTagDetailListSchema = z
  .array(ImageTagDetailSchema)
  .meta({ ref: 'ImageTagDetailList' })

export type ImageTagDetailList = z.infer<typeof ImageTagDetailListSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeImageTagsResponseSchema = z
  .object({
    imageTagDetails: z
      .intersection(
        ImageTagDetailListSchema,
        z
          .any()
          .meta({
            description: 'The image tag details for the images in the requested repository.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>DescribeImageTags</code> request. When the results of a <code>DescribeImageTags</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImageTagsResponse' })

export type DescribeImageTagsResponse = z.infer<typeof DescribeImageTagsResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(1000).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeImageTagsRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository that contains the image tag details to describe.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeImageTags</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify images with <code>imageIds</code>, you can't use this option.",
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              "The maximum number of repository results that's returned by <code>DescribeImageTags</code> in paginated output. When this parameter is used, <code>DescribeImageTags</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeImageTags</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeImageTags</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify images with <code>imageIds</code>, you can't use this option.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImageTagsRequest' })

export type DescribeImageTagsRequest = z.infer<typeof DescribeImageTagsRequestSchema>

export const ImageTagListSchema = z.array(ImageTagSchema).meta({ ref: 'ImageTagList' })

export type ImageTagList = z.infer<typeof ImageTagListSchema>

export const ImageDetailSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the public registry where this image belongs.",
          }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name of the repository where this image belongs.' }),
      )
      .exactOptional(),
    imageDigest: z
      .intersection(
        ImageDigestSchema,
        z.any().meta({ description: 'The <code>sha256</code> digest of the image manifest.' }),
      )
      .exactOptional(),
    imageTags: z
      .intersection(
        ImageTagListSchema,
        z.any().meta({ description: "The list of tags that's associated with this image." }),
      )
      .exactOptional(),
    imageSizeInBytes: z
      .intersection(
        ImageSizeInBytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this is the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    imagePushedAt: z
      .intersection(
        PushTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, expressed in standard JavaScript date format, that the current image was pushed to the repository at. ',
          }),
      )
      .exactOptional(),
    imageManifestMediaType: z
      .intersection(
        MediaTypeSchema,
        z.any().meta({ description: 'The media type of the image manifest.' }),
      )
      .exactOptional(),
    artifactMediaType: z
      .intersection(
        MediaTypeSchema,
        z.any().meta({ description: 'The artifact media type of the image.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object that describes an image that's returned by a <a>DescribeImages</a> operation.",
  })
  .meta({ ref: 'ImageDetail' })

export type ImageDetail = z.infer<typeof ImageDetailSchema>

export const ImageDetailListSchema = z.array(ImageDetailSchema).meta({ ref: 'ImageDetailList' })

export type ImageDetailList = z.infer<typeof ImageDetailListSchema>

export const DescribeImagesResponseSchema = z
  .object({
    imageDetails: z
      .intersection(
        ImageDetailListSchema,
        z
          .any()
          .meta({
            description: 'A list of <a>ImageDetail</a> objects that contain data about the image.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImagesResponse' })

export type DescribeImagesResponse = z.infer<typeof DescribeImagesResponseSchema>

export const DescribeImagesRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository that contains the images to describe.' }),
    ),
    imageIds: z
      .intersection(
        ImageIdentifierListSchema,
        z.any().meta({ description: 'The list of image IDs for the requested repository.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify images with <code>imageIds</code>, you can't use this option.",
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              "The maximum number of repository results that's returned by <code>DescribeImages</code> in paginated output. When this parameter is used, <code>DescribeImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify images with <code>imageIds</code>, you can't use this option.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImagesRequest' })

export type DescribeImagesRequest = z.infer<typeof DescribeImagesRequestSchema>

export const ImageNotFoundExceptionSchema = z.any().meta({ ref: 'ImageNotFoundException' })

export type ImageNotFoundException = z.infer<typeof ImageNotFoundExceptionSchema>

export const RegistryVerifiedSchema = z.boolean().meta({ ref: 'RegistryVerified' })

export type RegistryVerified = z.infer<typeof RegistryVerifiedSchema>

export const RegistryAliasNameSchema = z
  .string()
  .regex(/[a-z][a-z0-9]+(?:[._-][a-z0-9]+)*/)
  .min(2)
  .max(50)
  .meta({ ref: 'RegistryAliasName' })

export type RegistryAliasName = z.infer<typeof RegistryAliasNameSchema>

export const RegistryAliasStatusSchema = z
  .enum(['ACTIVE', 'PENDING', 'REJECTED'])
  .meta({ ref: 'RegistryAliasStatus' })

export type RegistryAliasStatus = z.infer<typeof RegistryAliasStatusSchema>

export const PrimaryRegistryAliasFlagSchema = z.boolean().meta({ ref: 'PrimaryRegistryAliasFlag' })

export type PrimaryRegistryAliasFlag = z.infer<typeof PrimaryRegistryAliasFlagSchema>

export const DefaultRegistryAliasFlagSchema = z.boolean().meta({ ref: 'DefaultRegistryAliasFlag' })

export type DefaultRegistryAliasFlag = z.infer<typeof DefaultRegistryAliasFlagSchema>

export const RegistryAliasSchema = z
  .object({
    name: z.intersection(
      RegistryAliasNameSchema,
      z.any().meta({ description: 'The name of the registry alias.' }),
    ),
    status: z.intersection(
      RegistryAliasStatusSchema,
      z.any().meta({ description: 'The status of the registry alias.' }),
    ),
    primaryRegistryAlias: z.intersection(
      PrimaryRegistryAliasFlagSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether the registry alias is the primary alias for the registry. If true, the alias is the primary registry alias and is displayed in both the repository URL and the image URI used in the <code>docker pull</code> commands on the Amazon ECR Public Gallery.</p> <note> <p>A registry alias that isn't the primary registry alias can be used in the repository URI in a <code>docker pull</code> command.</p> </note>",
        }),
    ),
    defaultRegistryAlias: z.intersection(
      DefaultRegistryAliasFlagSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the registry alias is the default alias for the registry. When the first public repository is created, your public registry is assigned a default registry alias.',
        }),
    ),
  })
  .meta({
    description:
      'An object representing the aliases for a public registry. A public registry is given an alias when it\'s created. However, a custom alias can be set using the Amazon ECR console. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html">Registries</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
  })
  .meta({ ref: 'RegistryAlias' })

export type RegistryAlias = z.infer<typeof RegistryAliasSchema>

export const RegistryAliasListSchema = z
  .array(RegistryAliasSchema)
  .meta({ ref: 'RegistryAliasList' })

export type RegistryAliasList = z.infer<typeof RegistryAliasListSchema>

export const RegistrySchema = z
  .object({
    registryId: z.intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Web Services account ID that's associated with the registry. If you do not specify a registry, the default public registry is assumed.",
        }),
    ),
    registryArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the public registry.' }),
    ),
    registryUri: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URI of a public registry. The URI contains a universal prefix and the registry alias.',
        }),
    ),
    verified: z.intersection(
      RegistryVerifiedSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the account is a verified Amazon Web Services Marketplace vendor. If an account is verified, each public repository receives a verified account badge on the Amazon ECR Public Gallery.',
        }),
    ),
    aliases: z.intersection(
      RegistryAliasListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that represents the aliases for a public registry.',
        }),
    ),
  })
  .meta({ description: 'The details of a public registry.' })
  .meta({ ref: 'Registry' })

export type Registry = z.infer<typeof RegistrySchema>

export const RegistryListSchema = z.array(RegistrySchema).meta({ ref: 'RegistryList' })

export type RegistryList = z.infer<typeof RegistryListSchema>

export const DescribeRegistriesResponseSchema = z
  .object({
    registries: z.intersection(
      RegistryListSchema,
      z.any().meta({ description: 'An object that contains the details for a public registry.' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. If the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results, this value is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRegistriesResponse' })

export type DescribeRegistriesResponse = z.infer<typeof DescribeRegistriesResponseSchema>

export const DescribeRegistriesRequestSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeRegistries</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              "The maximum number of repository results that's returned by <code>DescribeRegistries</code> in paginated output. When this parameter is used, <code>DescribeRegistries</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeRegistries</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeRegistries</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRegistriesRequest' })

export type DescribeRegistriesRequest = z.infer<typeof DescribeRegistriesRequestSchema>

export const RepositoryListSchema = z.array(RepositorySchema).meta({ ref: 'RepositoryList' })

export type RepositoryList = z.infer<typeof RepositoryListSchema>

export const DescribeRepositoriesResponseSchema = z
  .object({
    repositories: z
      .intersection(
        RepositoryListSchema,
        z
          .any()
          .meta({
            description: 'A list of repository objects corresponding to valid repositories.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. When the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRepositoriesResponse' })

export type DescribeRepositoriesResponse = z.infer<typeof DescribeRepositoriesResponseSchema>

export const RepositoryNameListSchema = z
  .array(RepositoryNameSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'RepositoryNameList' })

export type RepositoryNameList = z.infer<typeof RepositoryNameListSchema>

export const DescribeRepositoriesRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryNames: z
      .intersection(
        RepositoryNameListSchema,
        z
          .any()
          .meta({
            description:
              'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify repositories with <code>repositoryNames</code>, you can't use this option.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              "The maximum number of repository results that's returned by <code>DescribeRepositories</code> in paginated output. When this parameter is used, <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeRepositories</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeRepositories</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify repositories with <code>repositoryNames</code>, you can't use this option.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRepositoriesRequest' })

export type DescribeRepositoriesRequest = z.infer<typeof DescribeRepositoriesRequestSchema>

export const Base64Schema = z.string().regex(/^\S+$/).meta({ ref: 'Base64' })

export type Base64 = z.infer<typeof Base64Schema>

export const ExpirationTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'ExpirationTimestamp' })

export type ExpirationTimestamp = z.infer<typeof ExpirationTimestampSchema>

export const AuthorizationDataSchema = z
  .object({
    authorizationToken: z
      .intersection(
        Base64Schema,
        z
          .any()
          .meta({
            description:
              "A base64-encoded string that contains authorization data for a public Amazon ECR registry. When the string is decoded, it's presented in the format <code>user:password</code> for public registry authentication using <code>docker login</code>.",
          }),
      )
      .exactOptional(),
    expiresAt: z
      .intersection(
        ExpirationTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Unix time in seconds and milliseconds when the authorization token expires. Authorization tokens are valid for 12 hours.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An authorization token data object that corresponds to a public registry.',
  })
  .meta({ ref: 'AuthorizationData' })

export type AuthorizationData = z.infer<typeof AuthorizationDataSchema>

export const GetAuthorizationTokenResponseSchema = z
  .object({
    authorizationData: z
      .intersection(
        AuthorizationDataSchema,
        z
          .any()
          .meta({
            description:
              'An authorization token data object that corresponds to a public registry.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAuthorizationTokenResponse' })

export type GetAuthorizationTokenResponse = z.infer<typeof GetAuthorizationTokenResponseSchema>

export const GetAuthorizationTokenRequestSchema = z
  .object({})
  .meta({ ref: 'GetAuthorizationTokenRequest' })

export type GetAuthorizationTokenRequest = z.infer<typeof GetAuthorizationTokenRequestSchema>

export const RegistryDisplayNameSchema = z
  .string()
  .min(0)
  .max(100)
  .meta({ ref: 'RegistryDisplayName' })

export type RegistryDisplayName = z.infer<typeof RegistryDisplayNameSchema>

export const RegistryCatalogDataSchema = z
  .object({
    displayName: z
      .intersection(
        RegistryDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The display name for a public registry. This appears on the Amazon ECR Public Gallery.</p> <important> <p>Only accounts that have the verified account badge can have a registry display name.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The metadata for a public registry.' })
  .meta({ ref: 'RegistryCatalogData' })

export type RegistryCatalogData = z.infer<typeof RegistryCatalogDataSchema>

export const GetRegistryCatalogDataResponseSchema = z
  .object({
    registryCatalogData: z.intersection(
      RegistryCatalogDataSchema,
      z.any().meta({ description: 'The catalog metadata for the public registry.' }),
    ),
  })
  .meta({ ref: 'GetRegistryCatalogDataResponse' })

export type GetRegistryCatalogDataResponse = z.infer<typeof GetRegistryCatalogDataResponseSchema>

export const GetRegistryCatalogDataRequestSchema = z
  .object({})
  .meta({ ref: 'GetRegistryCatalogDataRequest' })

export type GetRegistryCatalogDataRequest = z.infer<typeof GetRegistryCatalogDataRequestSchema>

export const GetRepositoryCatalogDataResponseSchema = z
  .object({
    catalogData: z
      .intersection(
        RepositoryCatalogDataSchema,
        z.any().meta({ description: 'The catalog metadata for the repository.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRepositoryCatalogDataResponse' })

export type GetRepositoryCatalogDataResponse = z.infer<
  typeof GetRepositoryCatalogDataResponseSchema
>

export const GetRepositoryCatalogDataRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository to retrieve the catalog metadata for.' }),
    ),
  })
  .meta({ ref: 'GetRepositoryCatalogDataRequest' })

export type GetRepositoryCatalogDataRequest = z.infer<typeof GetRepositoryCatalogDataRequestSchema>

export const RepositoryCatalogDataNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryCatalogDataNotFoundException' })

export type RepositoryCatalogDataNotFoundException = z.infer<
  typeof RepositoryCatalogDataNotFoundExceptionSchema
>

export const GetRepositoryPolicyResponseSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z.any().meta({ description: "The registry ID that's associated with the request." }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: "The repository name that's associated with the request." }),
      )
      .exactOptional(),
    policyText: z
      .intersection(
        RepositoryPolicyTextSchema,
        z
          .any()
          .meta({
            description:
              "The repository policy text that's associated with the repository. The policy text will be in JSON format.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRepositoryPolicyResponse' })

export type GetRepositoryPolicyResponse = z.infer<typeof GetRepositoryPolicyResponseSchema>

export const GetRepositoryPolicyRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the public registry that contains the repository. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository with the policy to retrieve.' }),
    ),
  })
  .meta({ ref: 'GetRepositoryPolicyRequest' })

export type GetRepositoryPolicyRequest = z.infer<typeof GetRepositoryPolicyRequestSchema>

export const PartSizeSchema = z.int().min(0).meta({ ref: 'PartSize' })

export type PartSize = z.infer<typeof PartSizeSchema>

export const InitiateLayerUploadResponseSchema = z
  .object({
    uploadId: z
      .intersection(
        UploadIdSchema,
        z
          .any()
          .meta({
            description:
              'The upload ID for the layer upload. This parameter is passed to further <a>UploadLayerPart</a> and <a>CompleteLayerUpload</a> operations.',
          }),
      )
      .exactOptional(),
    partSize: z
      .intersection(
        PartSizeSchema,
        z
          .any()
          .meta({
            description:
              'The size, in bytes, that Amazon ECR expects future layer part uploads to be.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'InitiateLayerUploadResponse' })

export type InitiateLayerUploadResponse = z.infer<typeof InitiateLayerUploadResponseSchema>

export const InitiateLayerUploadRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdOrAliasSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID, or registry alias, that's associated with the registry to which you intend to upload layers. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository that you want to upload layers to.' }),
    ),
  })
  .meta({ ref: 'InitiateLayerUploadRequest' })

export type InitiateLayerUploadRequest = z.infer<typeof InitiateLayerUploadRequestSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the supported resource is an Amazon ECR Public repository.',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ImageManifestSchema = z.string().min(1).max(4194304).meta({ ref: 'ImageManifest' })

export type ImageManifest = z.infer<typeof ImageManifestSchema>

export const ImageSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdOrAliasSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the registry containing the image.",
          }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({ description: "The name of the repository that's associated with the image." }),
      )
      .exactOptional(),
    imageId: z
      .intersection(
        ImageIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the image tag and image digest associated with an image.',
          }),
      )
      .exactOptional(),
    imageManifest: z
      .intersection(
        ImageManifestSchema,
        z.any().meta({ description: "The image manifest that's associated with the image." }),
      )
      .exactOptional(),
    imageManifestMediaType: z
      .intersection(
        MediaTypeSchema,
        z.any().meta({ description: 'The manifest media type of the image.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that represents an Amazon ECR image.' })
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const PutImageResponseSchema = z
  .object({
    image: z
      .intersection(ImageSchema, z.any().meta({ description: 'Details of the image uploaded.' }))
      .exactOptional(),
  })
  .meta({ ref: 'PutImageResponse' })

export type PutImageResponse = z.infer<typeof PutImageResponseSchema>

export const PutImageRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdOrAliasSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID, or registry alias, that's associated with the public registry that contains the repository where the image is put. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository where the image is put.' }),
    ),
    imageManifest: z.intersection(
      ImageManifestSchema,
      z
        .any()
        .meta({ description: 'The image manifest that corresponds to the image to be uploaded.' }),
    ),
    imageManifestMediaType: z
      .intersection(
        MediaTypeSchema,
        z
          .any()
          .meta({
            description:
              "The media type of the image manifest. If you push an image manifest that doesn't contain the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code> in the request.",
          }),
      )
      .exactOptional(),
    imageTag: z
      .intersection(
        ImageTagSchema,
        z
          .any()
          .meta({
            description:
              'The tag to associate with the image. This parameter is required for images that use the Docker Image Manifest V2 Schema 2 or Open Container Initiative (OCI) formats.',
          }),
      )
      .exactOptional(),
    imageDigest: z
      .intersection(
        ImageDigestSchema,
        z
          .any()
          .meta({
            description: 'The image digest of the image manifest that corresponds to the image.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutImageRequest' })

export type PutImageRequest = z.infer<typeof PutImageRequestSchema>

export const ImageAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ImageAlreadyExistsException' })

export type ImageAlreadyExistsException = z.infer<typeof ImageAlreadyExistsExceptionSchema>

export const LayersNotFoundExceptionSchema = z.any().meta({ ref: 'LayersNotFoundException' })

export type LayersNotFoundException = z.infer<typeof LayersNotFoundExceptionSchema>

export const ReferencedImagesNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'ReferencedImagesNotFoundException' })

export type ReferencedImagesNotFoundException = z.infer<
  typeof ReferencedImagesNotFoundExceptionSchema
>

export const ImageTagAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ImageTagAlreadyExistsException' })

export type ImageTagAlreadyExistsException = z.infer<typeof ImageTagAlreadyExistsExceptionSchema>

export const ImageDigestDoesNotMatchExceptionSchema = z
  .any()
  .meta({ ref: 'ImageDigestDoesNotMatchException' })

export type ImageDigestDoesNotMatchException = z.infer<
  typeof ImageDigestDoesNotMatchExceptionSchema
>

export const PutRegistryCatalogDataResponseSchema = z
  .object({
    registryCatalogData: z.intersection(
      RegistryCatalogDataSchema,
      z.any().meta({ description: 'The catalog data for the public registry.' }),
    ),
  })
  .meta({ ref: 'PutRegistryCatalogDataResponse' })

export type PutRegistryCatalogDataResponse = z.infer<typeof PutRegistryCatalogDataResponseSchema>

export const PutRegistryCatalogDataRequestSchema = z
  .object({
    displayName: z
      .intersection(
        RegistryDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The display name for a public registry. The display name is shown as the repository author in the Amazon ECR Public Gallery.</p> <note> <p>The registry display name is only publicly visible in the Amazon ECR Public Gallery for verified accounts.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutRegistryCatalogDataRequest' })

export type PutRegistryCatalogDataRequest = z.infer<typeof PutRegistryCatalogDataRequestSchema>

export const PutRepositoryCatalogDataResponseSchema = z
  .object({
    catalogData: z
      .intersection(
        RepositoryCatalogDataSchema,
        z.any().meta({ description: 'The catalog data for the repository.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutRepositoryCatalogDataResponse' })

export type PutRepositoryCatalogDataResponse = z.infer<
  typeof PutRepositoryCatalogDataResponseSchema
>

export const PutRepositoryCatalogDataRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the public registry the repository is in. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository to create or update the catalog data for.',
        }),
    ),
    catalogData: z.intersection(
      RepositoryCatalogDataInputSchema,
      z
        .any()
        .meta({
          description:
            'An object containing the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
        }),
    ),
  })
  .meta({ ref: 'PutRepositoryCatalogDataRequest' })

export type PutRepositoryCatalogDataRequest = z.infer<typeof PutRepositoryCatalogDataRequestSchema>

export const SetRepositoryPolicyResponseSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z.any().meta({ description: "The registry ID that's associated with the request." }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: "The repository name that's associated with the request." }),
      )
      .exactOptional(),
    policyText: z
      .intersection(
        RepositoryPolicyTextSchema,
        z
          .any()
          .meta({
            description: "The JSON repository policy text that's applied to the repository.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SetRepositoryPolicyResponse' })

export type SetRepositoryPolicyResponse = z.infer<typeof SetRepositoryPolicyResponseSchema>

export const SetRepositoryPolicyRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID that's associated with the registry that contains the repository. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository to receive the policy.' }),
    ),
    policyText: z.intersection(
      RepositoryPolicyTextSchema,
      z
        .any()
        .meta({
          description:
            'The JSON repository policy text to apply to the repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Amazon ECR Repository Policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
        }),
    ),
    force: z
      .intersection(
        ForceFlagSchema,
        z
          .any()
          .meta({
            description:
              'If the policy that you want to set on a repository policy would prevent you from setting another policy in the future, you must force the <a>SetRepositoryPolicy</a> operation. This prevents accidental repository lockouts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SetRepositoryPolicyRequest' })

export type SetRepositoryPolicyRequest = z.infer<typeof SetRepositoryPolicyRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported resource is an Amazon ECR Public repository.',
        }),
    ),
    tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resource is an Amazon ECR Public repository.',
        }),
    ),
    tagKeys: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The keys of the tags to be removed.' }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UploadLayerPartResponseSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z.any().meta({ description: "The registry ID that's associated with the request." }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: "The repository name that's associated with the request." }),
      )
      .exactOptional(),
    uploadId: z
      .intersection(
        UploadIdSchema,
        z.any().meta({ description: "The upload ID that's associated with the request." }),
      )
      .exactOptional(),
    lastByteReceived: z
      .intersection(
        PartSizeSchema,
        z
          .any()
          .meta({
            description: "The integer value of the last byte that's received in the request.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UploadLayerPartResponse' })

export type UploadLayerPartResponse = z.infer<typeof UploadLayerPartResponseSchema>

export const LayerPartBlobSchema = z.string().min(0).max(20971520).meta({ ref: 'LayerPartBlob' })

export type LayerPartBlob = z.infer<typeof LayerPartBlobSchema>

export const UploadLayerPartRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdOrAliasSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID, or registry alias, that's associated with the registry that you're uploading layer parts to. If you do not specify a registry, the default public registry is assumed.",
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: "The name of the repository that you're uploading layer parts to." }),
    ),
    uploadId: z.intersection(
      UploadIdSchema,
      z
        .any()
        .meta({
          description:
            'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the layer part upload.',
        }),
    ),
    partFirstByte: z.intersection(
      PartSizeSchema,
      z
        .any()
        .meta({
          description:
            'The position of the first byte of the layer part witin the overall image layer.',
        }),
    ),
    partLastByte: z.intersection(
      PartSizeSchema,
      z
        .any()
        .meta({
          description:
            'The position of the last byte of the layer part within the overall image layer.',
        }),
    ),
    layerPartBlob: z.intersection(
      LayerPartBlobSchema,
      z.any().meta({ description: 'The base64-encoded layer part payload.' }),
    ),
  })
  .meta({ ref: 'UploadLayerPartRequest' })

export type UploadLayerPartRequest = z.infer<typeof UploadLayerPartRequestSchema>

export const InvalidLayerPartExceptionSchema = z.any().meta({ ref: 'InvalidLayerPartException' })

export type InvalidLayerPartException = z.infer<typeof InvalidLayerPartExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
