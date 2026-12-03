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

export const LayerDigestSchema = Type.String({
  ref: 'LayerDigest',
  pattern: '[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+',
})

export type LayerDigest = Static<typeof LayerDigestSchema>

export const LayerAvailabilitySchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('UNAVAILABLE')],
  { ref: 'LayerAvailability' },
)

export type LayerAvailability = Static<typeof LayerAvailabilitySchema>

export const LayerSizeInBytesSchema = Type.Integer({ ref: 'LayerSizeInBytes' })

export type LayerSizeInBytes = Static<typeof LayerSizeInBytesSchema>

export const MediaTypeSchema = Type.String({ ref: 'MediaType' })

export type MediaType = Static<typeof MediaTypeSchema>

export const LayerSchema = Type.Object(
  {
    layerDigest: Type.Optional(
      Type.Intersect([
        LayerDigestSchema,
        Type.Any({ description: 'The <code>sha256</code> digest of the image layer.' }),
      ]),
    ),
    layerAvailability: Type.Optional(
      Type.Intersect([
        LayerAvailabilitySchema,
        Type.Any({ description: 'The availability status of the image layer.' }),
      ]),
    ),
    layerSize: Type.Optional(
      Type.Intersect([
        LayerSizeInBytesSchema,
        Type.Any({ description: 'The size, in bytes, of the image layer.' }),
      ]),
    ),
    mediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({
          description:
            'The media type of the layer, such as <code>application/vnd.docker.image.rootfs.diff.tar.gzip</code> or <code>application/vnd.oci.image.layer.v1.tar+gzip</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Layer', description: 'An object that represents an Amazon ECR image layer.' },
)

export type Layer = Static<typeof LayerSchema>

export const LayerListSchema = Type.Array(LayerSchema, { ref: 'LayerList' })

export type LayerList = Static<typeof LayerListSchema>

export const BatchedOperationLayerDigestSchema = Type.String({
  ref: 'BatchedOperationLayerDigest',
  minLength: 0,
  maxLength: 1000,
})

export type BatchedOperationLayerDigest = Static<typeof BatchedOperationLayerDigestSchema>

export const LayerFailureCodeSchema = Type.Union(
  [Type.Literal('InvalidLayerDigest'), Type.Literal('MissingLayerDigest')],
  { ref: 'LayerFailureCode' },
)

export type LayerFailureCode = Static<typeof LayerFailureCodeSchema>

export const LayerFailureReasonSchema = Type.String({ ref: 'LayerFailureReason' })

export type LayerFailureReason = Static<typeof LayerFailureReasonSchema>

export const LayerFailureSchema = Type.Object(
  {
    layerDigest: Type.Optional(
      Type.Intersect([
        BatchedOperationLayerDigestSchema,
        Type.Any({ description: "The layer digest that's associated with the failure." }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        LayerFailureCodeSchema,
        Type.Any({ description: "The failure code that's associated with the failure." }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        LayerFailureReasonSchema,
        Type.Any({ description: 'The reason for the failure.' }),
      ]),
    ),
  },
  {
    ref: 'LayerFailure',
    description: 'An object that represents an Amazon ECR image layer failure.',
  },
)

export type LayerFailure = Static<typeof LayerFailureSchema>

export const LayerFailureListSchema = Type.Array(LayerFailureSchema, { ref: 'LayerFailureList' })

export type LayerFailureList = Static<typeof LayerFailureListSchema>

export const BatchCheckLayerAvailabilityResponseSchema = Type.Object(
  {
    layers: Type.Optional(
      Type.Intersect([
        LayerListSchema,
        Type.Any({
          description:
            'A list of image layer objects that correspond to the image layer references in the request.',
        }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        LayerFailureListSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  { ref: 'BatchCheckLayerAvailabilityResponse' },
)

export type BatchCheckLayerAvailabilityResponse = Static<
  typeof BatchCheckLayerAvailabilityResponseSchema
>

export const RegistryIdOrAliasSchema = Type.String({
  ref: 'RegistryIdOrAlias',
  minLength: 2,
  maxLength: 50,
})

export type RegistryIdOrAlias = Static<typeof RegistryIdOrAliasSchema>

export const RepositoryNameSchema = Type.String({
  ref: 'RepositoryName',
  pattern: '(?:[a-z0-9]+(?:[._-][a-z0-9]+)*/)*[a-z0-9]+(?:[._-][a-z0-9]+)*',
  minLength: 2,
  maxLength: 205,
})

export type RepositoryName = Static<typeof RepositoryNameSchema>

export const BatchedOperationLayerDigestListSchema = Type.Array(BatchedOperationLayerDigestSchema, {
  ref: 'BatchedOperationLayerDigestList',
  minItems: 1,
  maxItems: 100,
})

export type BatchedOperationLayerDigestList = Static<typeof BatchedOperationLayerDigestListSchema>

export const BatchCheckLayerAvailabilityRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdOrAliasSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID, or registry alias, associated with the public registry that contains the image layers to check. If you do not specify a registry, the default public registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: "The name of the repository that's associated with the image layers to check.",
      }),
    ]),
    layerDigests: Type.Intersect([
      BatchedOperationLayerDigestListSchema,
      Type.Any({ description: 'The digests of the image layers to check.' }),
    ]),
  },
  { ref: 'BatchCheckLayerAvailabilityRequest' },
)

export type BatchCheckLayerAvailabilityRequest = Static<
  typeof BatchCheckLayerAvailabilityRequestSchema
>

export const RepositoryNotFoundExceptionSchema = Type.Any({ ref: 'RepositoryNotFoundException' })

export type RepositoryNotFoundException = Static<typeof RepositoryNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ServerExceptionSchema = Type.Any({ ref: 'ServerException' })

export type ServerException = Static<typeof ServerExceptionSchema>

export const RegistryNotFoundExceptionSchema = Type.Any({ ref: 'RegistryNotFoundException' })

export type RegistryNotFoundException = Static<typeof RegistryNotFoundExceptionSchema>

export const UnsupportedCommandExceptionSchema = Type.Any({ ref: 'UnsupportedCommandException' })

export type UnsupportedCommandException = Static<typeof UnsupportedCommandExceptionSchema>

export const ImageDigestSchema = Type.String({ ref: 'ImageDigest' })

export type ImageDigest = Static<typeof ImageDigestSchema>

export const ImageTagSchema = Type.String({ ref: 'ImageTag', minLength: 1, maxLength: 300 })

export type ImageTag = Static<typeof ImageTagSchema>

export const ImageIdentifierSchema = Type.Object(
  {
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({ description: 'The <code>sha256</code> digest of the image manifest.' }),
      ]),
    ),
    imageTag: Type.Optional(
      Type.Intersect([
        ImageTagSchema,
        Type.Any({ description: "The tag that's used for the image." }),
      ]),
    ),
  },
  {
    ref: 'ImageIdentifier',
    description: 'An object with identifying information for an Amazon ECR image.',
  },
)

export type ImageIdentifier = Static<typeof ImageIdentifierSchema>

export const ImageIdentifierListSchema = Type.Array(ImageIdentifierSchema, {
  ref: 'ImageIdentifierList',
  minItems: 1,
  maxItems: 100,
})

export type ImageIdentifierList = Static<typeof ImageIdentifierListSchema>

export const ImageFailureCodeSchema = Type.Union(
  [
    Type.Literal('InvalidImageDigest'),
    Type.Literal('InvalidImageTag'),
    Type.Literal('ImageTagDoesNotMatchDigest'),
    Type.Literal('ImageNotFound'),
    Type.Literal('MissingDigestAndTag'),
    Type.Literal('ImageReferencedByManifestList'),
    Type.Literal('KmsError'),
  ],
  { ref: 'ImageFailureCode' },
)

export type ImageFailureCode = Static<typeof ImageFailureCodeSchema>

export const ImageFailureReasonSchema = Type.String({ ref: 'ImageFailureReason' })

export type ImageFailureReason = Static<typeof ImageFailureReasonSchema>

export const ImageFailureSchema = Type.Object(
  {
    imageId: Type.Optional(
      Type.Intersect([
        ImageIdentifierSchema,
        Type.Any({ description: "The image ID that's associated with the failure." }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        ImageFailureCodeSchema,
        Type.Any({ description: "The code that's associated with the failure." }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        ImageFailureReasonSchema,
        Type.Any({ description: 'The reason for the failure.' }),
      ]),
    ),
  },
  { ref: 'ImageFailure', description: 'An object that represents an Amazon ECR image failure.' },
)

export type ImageFailure = Static<typeof ImageFailureSchema>

export const ImageFailureListSchema = Type.Array(ImageFailureSchema, { ref: 'ImageFailureList' })

export type ImageFailureList = Static<typeof ImageFailureListSchema>

export const BatchDeleteImageResponseSchema = Type.Object(
  {
    imageIds: Type.Optional(
      Type.Intersect([
        ImageIdentifierListSchema,
        Type.Any({ description: 'The image IDs of the deleted images.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        ImageFailureListSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  { ref: 'BatchDeleteImageResponse' },
)

export type BatchDeleteImageResponse = Static<typeof BatchDeleteImageResponseSchema>

export const BatchDeleteImageRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdOrAliasSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID, or registry alias, that's associated with the registry that contains the image to delete. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The repository in a public registry that contains the image to delete.',
      }),
    ]),
    imageIds: Type.Intersect([
      ImageIdentifierListSchema,
      Type.Any({
        description:
          'A list of image ID references that correspond to images to delete. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
      }),
    ]),
  },
  { ref: 'BatchDeleteImageRequest' },
)

export type BatchDeleteImageRequest = Static<typeof BatchDeleteImageRequestSchema>

export const RegistryIdSchema = Type.String({ ref: 'RegistryId', pattern: '[0-9]{12}' })

export type RegistryId = Static<typeof RegistryIdSchema>

export const UploadIdSchema = Type.String({
  ref: 'UploadId',
  pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
})

export type UploadId = Static<typeof UploadIdSchema>

export const CompleteLayerUploadResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: "The public registry ID that's associated with the request." }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: "The repository name that's associated with the request." }),
      ]),
    ),
    uploadId: Type.Optional(
      Type.Intersect([
        UploadIdSchema,
        Type.Any({ description: "The upload ID that's associated with the layer." }),
      ]),
    ),
    layerDigest: Type.Optional(
      Type.Intersect([
        LayerDigestSchema,
        Type.Any({ description: 'The <code>sha256</code> digest of the image layer.' }),
      ]),
    ),
  },
  { ref: 'CompleteLayerUploadResponse' },
)

export type CompleteLayerUploadResponse = Static<typeof CompleteLayerUploadResponseSchema>

export const LayerDigestListSchema = Type.Array(LayerDigestSchema, {
  ref: 'LayerDigestList',
  minItems: 1,
  maxItems: 100,
})

export type LayerDigestList = Static<typeof LayerDigestListSchema>

export const CompleteLayerUploadRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdOrAliasSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID, or registry alias, associated with the registry where layers are uploaded. If you do not specify a registry, the default public registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name of the repository in a public registry to associate with the image layer.',
      }),
    ]),
    uploadId: Type.Intersect([
      UploadIdSchema,
      Type.Any({
        description:
          'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the image layer.',
      }),
    ]),
    layerDigests: Type.Intersect([
      LayerDigestListSchema,
      Type.Any({ description: 'The <code>sha256</code> digest of the image layer.' }),
    ]),
  },
  { ref: 'CompleteLayerUploadRequest' },
)

export type CompleteLayerUploadRequest = Static<typeof CompleteLayerUploadRequestSchema>

export const UploadNotFoundExceptionSchema = Type.Any({ ref: 'UploadNotFoundException' })

export type UploadNotFoundException = Static<typeof UploadNotFoundExceptionSchema>

export const InvalidLayerExceptionSchema = Type.Any({ ref: 'InvalidLayerException' })

export type InvalidLayerException = Static<typeof InvalidLayerExceptionSchema>

export const LayerPartTooSmallExceptionSchema = Type.Any({ ref: 'LayerPartTooSmallException' })

export type LayerPartTooSmallException = Static<typeof LayerPartTooSmallExceptionSchema>

export const LayerAlreadyExistsExceptionSchema = Type.Any({ ref: 'LayerAlreadyExistsException' })

export type LayerAlreadyExistsException = Static<typeof LayerAlreadyExistsExceptionSchema>

export const EmptyUploadExceptionSchema = Type.Any({ ref: 'EmptyUploadException' })

export type EmptyUploadException = Static<typeof EmptyUploadExceptionSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 1, maxLength: 2048 })

export type Arn = Static<typeof ArnSchema>

export const UrlSchema = Type.String({ ref: 'Url' })

export type Url = Static<typeof UrlSchema>

export const CreationTimestampSchema = Type.String({
  ref: 'CreationTimestamp',
  format: 'date-time',
})

export type CreationTimestamp = Static<typeof CreationTimestampSchema>

export const RepositorySchema = Type.Object(
  {
    repositoryArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies the repository. The ARN contains the <code>arn:aws:ecr</code> namespace, followed by the region of the repository, Amazon Web Services account ID of the repository owner, repository namespace, and repository name. For example, <code>arn:aws:ecr:region:012345678910:repository/test</code>.',
        }),
      ]),
    ),
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository.",
        }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository.' }),
      ]),
    ),
    repositoryUri: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URI for the repository. You can use this URI for container image <code>push</code> and <code>pull</code> operations.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreationTimestampSchema,
        Type.Any({
          description:
            'The date and time, in JavaScript date format, when the repository was created.',
        }),
      ]),
    ),
  },
  { ref: 'Repository', description: 'An object representing a repository.' },
)

export type Repository = Static<typeof RepositorySchema>

export const RepositoryDescriptionSchema = Type.String({
  ref: 'RepositoryDescription',
  maxLength: 1024,
})

export type RepositoryDescription = Static<typeof RepositoryDescriptionSchema>

export const ArchitectureSchema = Type.String({ ref: 'Architecture', minLength: 1, maxLength: 50 })

export type Architecture = Static<typeof ArchitectureSchema>

export const ArchitectureListSchema = Type.Array(ArchitectureSchema, {
  ref: 'ArchitectureList',
  maxItems: 50,
})

export type ArchitectureList = Static<typeof ArchitectureListSchema>

export const OperatingSystemSchema = Type.String({
  ref: 'OperatingSystem',
  minLength: 1,
  maxLength: 50,
})

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const OperatingSystemListSchema = Type.Array(OperatingSystemSchema, {
  ref: 'OperatingSystemList',
  maxItems: 50,
})

export type OperatingSystemList = Static<typeof OperatingSystemListSchema>

export const ResourceUrlSchema = Type.String({ ref: 'ResourceUrl', maxLength: 2048 })

export type ResourceUrl = Static<typeof ResourceUrlSchema>

export const AboutTextSchema = Type.String({ ref: 'AboutText', maxLength: 25600 })

export type AboutText = Static<typeof AboutTextSchema>

export const UsageTextSchema = Type.String({ ref: 'UsageText', maxLength: 25600 })

export type UsageText = Static<typeof UsageTextSchema>

export const MarketplaceCertifiedSchema = Type.Boolean({ ref: 'MarketplaceCertified' })

export type MarketplaceCertified = Static<typeof MarketplaceCertifiedSchema>

export const RepositoryCatalogDataSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({ description: 'The short description of the repository.' }),
      ]),
    ),
    architectures: Type.Optional(
      Type.Intersect([
        ArchitectureListSchema,
        Type.Any({
          description:
            '<p>The architecture tags that are associated with the repository.</p> <note> <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see <a>RepositoryCatalogDataInput</a>.</p> </note>',
        }),
      ]),
    ),
    operatingSystems: Type.Optional(
      Type.Intersect([
        OperatingSystemListSchema,
        Type.Any({
          description:
            '<p>The operating system tags that are associated with the repository.</p> <note> <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see <a>RepositoryCatalogDataInput</a>.</p> </note>',
        }),
      ]),
    ),
    logoUrl: Type.Optional(
      Type.Intersect([
        ResourceUrlSchema,
        Type.Any({
          description: "The URL that contains the logo that's associated with the repository.",
        }),
      ]),
    ),
    aboutText: Type.Optional(
      Type.Intersect([
        AboutTextSchema,
        Type.Any({
          description:
            'The longform description of the contents of the repository. This text appears in the repository details on the Amazon ECR Public Gallery.',
        }),
      ]),
    ),
    usageText: Type.Optional(
      Type.Intersect([
        UsageTextSchema,
        Type.Any({
          description:
            'The longform usage details of the contents of the repository. The usage text provides context for users of the repository.',
        }),
      ]),
    ),
    marketplaceCertified: Type.Optional(
      Type.Intersect([
        MarketplaceCertifiedSchema,
        Type.Any({
          description:
            'Indicates whether the repository is certified by Amazon Web Services Marketplace.',
        }),
      ]),
    ),
  },
  {
    ref: 'RepositoryCatalogData',
    description:
      'The catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
  },
)

export type RepositoryCatalogData = Static<typeof RepositoryCatalogDataSchema>

export const CreateRepositoryResponseSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositorySchema,
        Type.Any({ description: 'The repository that was created.' }),
      ]),
    ),
    catalogData: Type.Optional(RepositoryCatalogDataSchema),
  },
  { ref: 'CreateRepositoryResponse' },
)

export type CreateRepositoryResponse = Static<typeof CreateRepositoryResponseSchema>

export const LogoImageBlobSchema = Type.String({
  ref: 'LogoImageBlob',
  minLength: 0,
  maxLength: 512000,
})

export type LogoImageBlob = Static<typeof LogoImageBlobSchema>

export const RepositoryCatalogDataInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description:
            'A short description of the contents of the repository. This text appears in both the image details and also when searching for repositories on the Amazon ECR Public Gallery.',
        }),
      ]),
    ),
    architectures: Type.Optional(
      Type.Intersect([
        ArchitectureListSchema,
        Type.Any({
          description:
            "<p>The system architecture that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported architectures appear as badges on the repository and are used as search filters.</p> <note> <p>If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.</p> </note> <ul> <li> <p> <code>ARM</code> </p> </li> <li> <p> <code>ARM 64</code> </p> </li> <li> <p> <code>x86</code> </p> </li> <li> <p> <code>x86-64</code> </p> </li> </ul>",
        }),
      ]),
    ),
    operatingSystems: Type.Optional(
      Type.Intersect([
        OperatingSystemListSchema,
        Type.Any({
          description:
            "<p>The operating systems that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported operating systems appear as badges on the repository and are used as search filters.</p> <note> <p>If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.</p> </note> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul>",
        }),
      ]),
    ),
    logoImageBlob: Type.Optional(
      Type.Intersect([
        LogoImageBlobSchema,
        Type.Any({
          description:
            '<p>The base64-encoded repository logo payload.</p> <note> <p>The repository logo is only publicly visible in the Amazon ECR Public Gallery for verified accounts.</p> </note>',
        }),
      ]),
    ),
    aboutText: Type.Optional(
      Type.Intersect([
        AboutTextSchema,
        Type.Any({
          description:
            "A detailed description of the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The text must be in markdown format.",
        }),
      ]),
    ),
    usageText: Type.Optional(
      Type.Intersect([
        UsageTextSchema,
        Type.Any({
          description:
            "Detailed information about how to use the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The usage text provides context, support information, and additional usage details for users of the repository. The text must be in markdown format.",
        }),
      ]),
    ),
  },
  {
    ref: 'RepositoryCatalogDataInput',
    description:
      'An object that contains the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
  },
)

export type RepositoryCatalogDataInput = Static<typeof RepositoryCatalogDataInputSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define both. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateRepositoryRequestSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name to use for the repository. This appears publicly in the Amazon ECR Public Gallery. The repository name can be specified on its own (for example <code>nginx-web-app</code>) or prepended with a namespace to group the repository into a category (for example <code>project-a/nginx-web-app</code>).',
      }),
    ]),
    catalogData: Type.Optional(
      Type.Intersect([
        RepositoryCatalogDataInputSchema,
        Type.Any({
          description:
            'The details about the repository that are publicly visible in the Amazon ECR Public Gallery.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The metadata that you apply to each repository to help categorize and organize your repositories. Each tag consists of a key and an optional value. You define both of them. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRepositoryRequest' },
)

export type CreateRepositoryRequest = Static<typeof CreateRepositoryRequestSchema>

export const InvalidTagParameterExceptionSchema = Type.Any({ ref: 'InvalidTagParameterException' })

export type InvalidTagParameterException = Static<typeof InvalidTagParameterExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const RepositoryAlreadyExistsExceptionSchema = Type.Any({
  ref: 'RepositoryAlreadyExistsException',
})

export type RepositoryAlreadyExistsException = Static<typeof RepositoryAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DeleteRepositoryResponseSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositorySchema,
        Type.Any({ description: 'The repository that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteRepositoryResponse' },
)

export type DeleteRepositoryResponse = Static<typeof DeleteRepositoryResponseSchema>

export const ForceFlagSchema = Type.Boolean({ ref: 'ForceFlag' })

export type ForceFlag = Static<typeof ForceFlagSchema>

export const DeleteRepositoryRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository to delete. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to delete.' }),
    ]),
    force: Type.Optional(
      Type.Intersect([
        ForceFlagSchema,
        Type.Any({
          description:
            ' The force option can be used to delete a repository that contains images. If the force option is not used, the repository must be empty prior to deletion.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRepositoryRequest' },
)

export type DeleteRepositoryRequest = Static<typeof DeleteRepositoryRequestSchema>

export const RepositoryNotEmptyExceptionSchema = Type.Any({ ref: 'RepositoryNotEmptyException' })

export type RepositoryNotEmptyException = Static<typeof RepositoryNotEmptyExceptionSchema>

export const RepositoryPolicyTextSchema = Type.String({
  ref: 'RepositoryPolicyText',
  minLength: 0,
  maxLength: 10240,
})

export type RepositoryPolicyText = Static<typeof RepositoryPolicyTextSchema>

export const DeleteRepositoryPolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: "The registry ID that's associated with the request." }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: "The repository name that's associated with the request." }),
      ]),
    ),
    policyText: Type.Optional(
      Type.Intersect([
        RepositoryPolicyTextSchema,
        Type.Any({
          description: 'The JSON repository policy that was deleted from the repository.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRepositoryPolicyResponse' },
)

export type DeleteRepositoryPolicyResponse = Static<typeof DeleteRepositoryPolicyResponseSchema>

export const DeleteRepositoryPolicyRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository policy to delete. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          "The name of the repository that's associated with the repository policy to delete.",
      }),
    ]),
  },
  { ref: 'DeleteRepositoryPolicyRequest' },
)

export type DeleteRepositoryPolicyRequest = Static<typeof DeleteRepositoryPolicyRequestSchema>

export const RepositoryPolicyNotFoundExceptionSchema = Type.Any({
  ref: 'RepositoryPolicyNotFoundException',
})

export type RepositoryPolicyNotFoundException = Static<
  typeof RepositoryPolicyNotFoundExceptionSchema
>

export const ImageSizeInBytesSchema = Type.Integer({ ref: 'ImageSizeInBytes' })

export type ImageSizeInBytes = Static<typeof ImageSizeInBytesSchema>

export const PushTimestampSchema = Type.String({ ref: 'PushTimestamp', format: 'date-time' })

export type PushTimestamp = Static<typeof PushTimestampSchema>

export const ReferencedImageDetailSchema = Type.Object(
  {
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({ description: 'The <code>sha256</code> digest of the image manifest.' }),
      ]),
    ),
    imageSizeInBytes: Type.Optional(
      Type.Intersect([
        ImageSizeInBytesSchema,
        Type.Any({
          description:
            '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this is the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>',
        }),
      ]),
    ),
    imagePushedAt: Type.Optional(
      Type.Intersect([
        PushTimestampSchema,
        Type.Any({
          description:
            'The date and time, expressed in standard JavaScript date format, which the current image tag was pushed to the repository at.',
        }),
      ]),
    ),
    imageManifestMediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({ description: 'The media type of the image manifest.' }),
      ]),
    ),
    artifactMediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({ description: 'The artifact media type of the image.' }),
      ]),
    ),
  },
  {
    ref: 'ReferencedImageDetail',
    description:
      'An object that describes the image tag details that are returned by a <a>DescribeImageTags</a> action.',
  },
)

export type ReferencedImageDetail = Static<typeof ReferencedImageDetailSchema>

export const ImageTagDetailSchema = Type.Object(
  {
    imageTag: Type.Optional(
      Type.Intersect([
        ImageTagSchema,
        Type.Any({ description: "The tag that's associated with the image." }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreationTimestampSchema,
        Type.Any({ description: 'The time stamp that indicates when the image tag was created.' }),
      ]),
    ),
    imageDetail: Type.Optional(
      Type.Intersect([
        ReferencedImageDetailSchema,
        Type.Any({ description: 'An object that describes the details of an image.' }),
      ]),
    ),
  },
  {
    ref: 'ImageTagDetail',
    description: 'An object that represents the image tag details for an image.',
  },
)

export type ImageTagDetail = Static<typeof ImageTagDetailSchema>

export const ImageTagDetailListSchema = Type.Array(ImageTagDetailSchema, {
  ref: 'ImageTagDetailList',
})

export type ImageTagDetailList = Static<typeof ImageTagDetailListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeImageTagsResponseSchema = Type.Object(
  {
    imageTagDetails: Type.Optional(
      Type.Intersect([
        ImageTagDetailListSchema,
        Type.Any({
          description: 'The image tag details for the images in the requested repository.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeImageTags</code> request. When the results of a <code>DescribeImageTags</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImageTagsResponse' },
)

export type DescribeImageTagsResponse = Static<typeof DescribeImageTagsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeImageTagsRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository that contains the image tag details to describe.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeImageTags</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify images with <code>imageIds</code>, you can't use this option.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of repository results that's returned by <code>DescribeImageTags</code> in paginated output. When this parameter is used, <code>DescribeImageTags</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeImageTags</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeImageTags</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify images with <code>imageIds</code>, you can't use this option.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeImageTagsRequest' },
)

export type DescribeImageTagsRequest = Static<typeof DescribeImageTagsRequestSchema>

export const ImageTagListSchema = Type.Array(ImageTagSchema, { ref: 'ImageTagList' })

export type ImageTagList = Static<typeof ImageTagListSchema>

export const ImageDetailSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the public registry where this image belongs.",
        }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository where this image belongs.' }),
      ]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({ description: 'The <code>sha256</code> digest of the image manifest.' }),
      ]),
    ),
    imageTags: Type.Optional(
      Type.Intersect([
        ImageTagListSchema,
        Type.Any({ description: "The list of tags that's associated with this image." }),
      ]),
    ),
    imageSizeInBytes: Type.Optional(
      Type.Intersect([
        ImageSizeInBytesSchema,
        Type.Any({
          description:
            '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this is the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>',
        }),
      ]),
    ),
    imagePushedAt: Type.Optional(
      Type.Intersect([
        PushTimestampSchema,
        Type.Any({
          description:
            'The date and time, expressed in standard JavaScript date format, that the current image was pushed to the repository at. ',
        }),
      ]),
    ),
    imageManifestMediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({ description: 'The media type of the image manifest.' }),
      ]),
    ),
    artifactMediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({ description: 'The artifact media type of the image.' }),
      ]),
    ),
  },
  {
    ref: 'ImageDetail',
    description:
      "An object that describes an image that's returned by a <a>DescribeImages</a> operation.",
  },
)

export type ImageDetail = Static<typeof ImageDetailSchema>

export const ImageDetailListSchema = Type.Array(ImageDetailSchema, { ref: 'ImageDetailList' })

export type ImageDetailList = Static<typeof ImageDetailListSchema>

export const DescribeImagesResponseSchema = Type.Object(
  {
    imageDetails: Type.Optional(
      Type.Intersect([
        ImageDetailListSchema,
        Type.Any({
          description: 'A list of <a>ImageDetail</a> objects that contain data about the image.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImagesResponse' },
)

export type DescribeImagesResponse = Static<typeof DescribeImagesResponseSchema>

export const DescribeImagesRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository that contains the images to describe.' }),
    ]),
    imageIds: Type.Optional(
      Type.Intersect([
        ImageIdentifierListSchema,
        Type.Any({ description: 'The list of image IDs for the requested repository.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify images with <code>imageIds</code>, you can't use this option.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of repository results that's returned by <code>DescribeImages</code> in paginated output. When this parameter is used, <code>DescribeImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify images with <code>imageIds</code>, you can't use this option.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeImagesRequest' },
)

export type DescribeImagesRequest = Static<typeof DescribeImagesRequestSchema>

export const ImageNotFoundExceptionSchema = Type.Any({ ref: 'ImageNotFoundException' })

export type ImageNotFoundException = Static<typeof ImageNotFoundExceptionSchema>

export const RegistryVerifiedSchema = Type.Boolean({ ref: 'RegistryVerified' })

export type RegistryVerified = Static<typeof RegistryVerifiedSchema>

export const RegistryAliasNameSchema = Type.String({
  ref: 'RegistryAliasName',
  pattern: '[a-z][a-z0-9]+(?:[._-][a-z0-9]+)*',
  minLength: 2,
  maxLength: 50,
})

export type RegistryAliasName = Static<typeof RegistryAliasNameSchema>

export const RegistryAliasStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('PENDING'), Type.Literal('REJECTED')],
  { ref: 'RegistryAliasStatus' },
)

export type RegistryAliasStatus = Static<typeof RegistryAliasStatusSchema>

export const PrimaryRegistryAliasFlagSchema = Type.Boolean({ ref: 'PrimaryRegistryAliasFlag' })

export type PrimaryRegistryAliasFlag = Static<typeof PrimaryRegistryAliasFlagSchema>

export const DefaultRegistryAliasFlagSchema = Type.Boolean({ ref: 'DefaultRegistryAliasFlag' })

export type DefaultRegistryAliasFlag = Static<typeof DefaultRegistryAliasFlagSchema>

export const RegistryAliasSchema = Type.Object(
  {
    name: Type.Intersect([
      RegistryAliasNameSchema,
      Type.Any({ description: 'The name of the registry alias.' }),
    ]),
    status: Type.Intersect([
      RegistryAliasStatusSchema,
      Type.Any({ description: 'The status of the registry alias.' }),
    ]),
    primaryRegistryAlias: Type.Intersect([
      PrimaryRegistryAliasFlagSchema,
      Type.Any({
        description:
          "<p>Indicates whether the registry alias is the primary alias for the registry. If true, the alias is the primary registry alias and is displayed in both the repository URL and the image URI used in the <code>docker pull</code> commands on the Amazon ECR Public Gallery.</p> <note> <p>A registry alias that isn't the primary registry alias can be used in the repository URI in a <code>docker pull</code> command.</p> </note>",
      }),
    ]),
    defaultRegistryAlias: Type.Intersect([
      DefaultRegistryAliasFlagSchema,
      Type.Any({
        description:
          'Indicates whether the registry alias is the default alias for the registry. When the first public repository is created, your public registry is assigned a default registry alias.',
      }),
    ]),
  },
  {
    ref: 'RegistryAlias',
    description:
      'An object representing the aliases for a public registry. A public registry is given an alias when it\'s created. However, a custom alias can be set using the Amazon ECR console. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html">Registries</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
  },
)

export type RegistryAlias = Static<typeof RegistryAliasSchema>

export const RegistryAliasListSchema = Type.Array(RegistryAliasSchema, { ref: 'RegistryAliasList' })

export type RegistryAliasList = Static<typeof RegistryAliasListSchema>

export const RegistrySchema = Type.Object(
  {
    registryId: Type.Intersect([
      RegistryIdSchema,
      Type.Any({
        description:
          "The Amazon Web Services account ID that's associated with the registry. If you do not specify a registry, the default public registry is assumed.",
      }),
    ]),
    registryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the public registry.' }),
    ]),
    registryUri: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URI of a public registry. The URI contains a universal prefix and the registry alias.',
      }),
    ]),
    verified: Type.Intersect([
      RegistryVerifiedSchema,
      Type.Any({
        description:
          'Indicates whether the account is a verified Amazon Web Services Marketplace vendor. If an account is verified, each public repository receives a verified account badge on the Amazon ECR Public Gallery.',
      }),
    ]),
    aliases: Type.Intersect([
      RegistryAliasListSchema,
      Type.Any({
        description: 'An array of objects that represents the aliases for a public registry.',
      }),
    ]),
  },
  { ref: 'Registry', description: 'The details of a public registry.' },
)

export type Registry = Static<typeof RegistrySchema>

export const RegistryListSchema = Type.Array(RegistrySchema, { ref: 'RegistryList' })

export type RegistryList = Static<typeof RegistryListSchema>

export const DescribeRegistriesResponseSchema = Type.Object(
  {
    registries: Type.Intersect([
      RegistryListSchema,
      Type.Any({ description: 'An object that contains the details for a public registry.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. If the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. If there are no more results, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRegistriesResponse' },
)

export type DescribeRegistriesResponse = Static<typeof DescribeRegistriesResponseSchema>

export const DescribeRegistriesRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeRegistries</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of repository results that's returned by <code>DescribeRegistries</code> in paginated output. When this parameter is used, <code>DescribeRegistries</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeRegistries</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeRegistries</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeRegistriesRequest' },
)

export type DescribeRegistriesRequest = Static<typeof DescribeRegistriesRequestSchema>

export const RepositoryListSchema = Type.Array(RepositorySchema, { ref: 'RepositoryList' })

export type RepositoryList = Static<typeof RepositoryListSchema>

export const DescribeRepositoriesResponseSchema = Type.Object(
  {
    repositories: Type.Optional(
      Type.Intersect([
        RepositoryListSchema,
        Type.Any({
          description: 'A list of repository objects corresponding to valid repositories.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. When the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. If there are no more results to return, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRepositoriesResponse' },
)

export type DescribeRepositoriesResponse = Static<typeof DescribeRepositoriesResponseSchema>

export const RepositoryNameListSchema = Type.Array(RepositoryNameSchema, {
  ref: 'RepositoryNameList',
  minItems: 1,
  maxItems: 100,
})

export type RepositoryNameList = Static<typeof RepositoryNameListSchema>

export const DescribeRepositoriesRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryNames: Type.Optional(
      Type.Intersect([
        RepositoryNameListSchema,
        Type.Any({
          description:
            'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. If there are no more results to return, this value is <code>null</code>. If you specify repositories with <code>repositoryNames</code>, you can't use this option.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of repository results that's returned by <code>DescribeRepositories</code> in paginated output. When this parameter is used, <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>DescribeRepositories</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter isn't used, then <code>DescribeRepositories</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. If you specify repositories with <code>repositoryNames</code>, you can't use this option.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeRepositoriesRequest' },
)

export type DescribeRepositoriesRequest = Static<typeof DescribeRepositoriesRequestSchema>

export const Base64Schema = Type.String({ ref: 'Base64', pattern: '^\\S+$' })

export type Base64 = Static<typeof Base64Schema>

export const ExpirationTimestampSchema = Type.String({
  ref: 'ExpirationTimestamp',
  format: 'date-time',
})

export type ExpirationTimestamp = Static<typeof ExpirationTimestampSchema>

export const AuthorizationDataSchema = Type.Object(
  {
    authorizationToken: Type.Optional(
      Type.Intersect([
        Base64Schema,
        Type.Any({
          description:
            "A base64-encoded string that contains authorization data for a public Amazon ECR registry. When the string is decoded, it's presented in the format <code>user:password</code> for public registry authentication using <code>docker login</code>.",
        }),
      ]),
    ),
    expiresAt: Type.Optional(
      Type.Intersect([
        ExpirationTimestampSchema,
        Type.Any({
          description:
            'The Unix time in seconds and milliseconds when the authorization token expires. Authorization tokens are valid for 12 hours.',
        }),
      ]),
    ),
  },
  {
    ref: 'AuthorizationData',
    description: 'An authorization token data object that corresponds to a public registry.',
  },
)

export type AuthorizationData = Static<typeof AuthorizationDataSchema>

export const GetAuthorizationTokenResponseSchema = Type.Object(
  {
    authorizationData: Type.Optional(
      Type.Intersect([
        AuthorizationDataSchema,
        Type.Any({
          description: 'An authorization token data object that corresponds to a public registry.',
        }),
      ]),
    ),
  },
  { ref: 'GetAuthorizationTokenResponse' },
)

export type GetAuthorizationTokenResponse = Static<typeof GetAuthorizationTokenResponseSchema>

export const GetAuthorizationTokenRequestSchema = Type.Object(
  {},
  { ref: 'GetAuthorizationTokenRequest' },
)

export type GetAuthorizationTokenRequest = Static<typeof GetAuthorizationTokenRequestSchema>

export const RegistryDisplayNameSchema = Type.String({
  ref: 'RegistryDisplayName',
  minLength: 0,
  maxLength: 100,
})

export type RegistryDisplayName = Static<typeof RegistryDisplayNameSchema>

export const RegistryCatalogDataSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.Intersect([
        RegistryDisplayNameSchema,
        Type.Any({
          description:
            '<p>The display name for a public registry. This appears on the Amazon ECR Public Gallery.</p> <important> <p>Only accounts that have the verified account badge can have a registry display name.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'RegistryCatalogData', description: 'The metadata for a public registry.' },
)

export type RegistryCatalogData = Static<typeof RegistryCatalogDataSchema>

export const GetRegistryCatalogDataResponseSchema = Type.Object(
  {
    registryCatalogData: Type.Intersect([
      RegistryCatalogDataSchema,
      Type.Any({ description: 'The catalog metadata for the public registry.' }),
    ]),
  },
  { ref: 'GetRegistryCatalogDataResponse' },
)

export type GetRegistryCatalogDataResponse = Static<typeof GetRegistryCatalogDataResponseSchema>

export const GetRegistryCatalogDataRequestSchema = Type.Object(
  {},
  { ref: 'GetRegistryCatalogDataRequest' },
)

export type GetRegistryCatalogDataRequest = Static<typeof GetRegistryCatalogDataRequestSchema>

export const GetRepositoryCatalogDataResponseSchema = Type.Object(
  {
    catalogData: Type.Optional(
      Type.Intersect([
        RepositoryCatalogDataSchema,
        Type.Any({ description: 'The catalog metadata for the repository.' }),
      ]),
    ),
  },
  { ref: 'GetRepositoryCatalogDataResponse' },
)

export type GetRepositoryCatalogDataResponse = Static<typeof GetRepositoryCatalogDataResponseSchema>

export const GetRepositoryCatalogDataRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to retrieve the catalog metadata for.' }),
    ]),
  },
  { ref: 'GetRepositoryCatalogDataRequest' },
)

export type GetRepositoryCatalogDataRequest = Static<typeof GetRepositoryCatalogDataRequestSchema>

export const RepositoryCatalogDataNotFoundExceptionSchema = Type.Any({
  ref: 'RepositoryCatalogDataNotFoundException',
})

export type RepositoryCatalogDataNotFoundException = Static<
  typeof RepositoryCatalogDataNotFoundExceptionSchema
>

export const GetRepositoryPolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: "The registry ID that's associated with the request." }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: "The repository name that's associated with the request." }),
      ]),
    ),
    policyText: Type.Optional(
      Type.Intersect([
        RepositoryPolicyTextSchema,
        Type.Any({
          description:
            "The repository policy text that's associated with the repository. The policy text will be in JSON format.",
        }),
      ]),
    ),
  },
  { ref: 'GetRepositoryPolicyResponse' },
)

export type GetRepositoryPolicyResponse = Static<typeof GetRepositoryPolicyResponseSchema>

export const GetRepositoryPolicyRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository with the policy to retrieve.' }),
    ]),
  },
  { ref: 'GetRepositoryPolicyRequest' },
)

export type GetRepositoryPolicyRequest = Static<typeof GetRepositoryPolicyRequestSchema>

export const PartSizeSchema = Type.Integer({ ref: 'PartSize', minimum: 0 })

export type PartSize = Static<typeof PartSizeSchema>

export const InitiateLayerUploadResponseSchema = Type.Object(
  {
    uploadId: Type.Optional(
      Type.Intersect([
        UploadIdSchema,
        Type.Any({
          description:
            'The upload ID for the layer upload. This parameter is passed to further <a>UploadLayerPart</a> and <a>CompleteLayerUpload</a> operations.',
        }),
      ]),
    ),
    partSize: Type.Optional(
      Type.Intersect([
        PartSizeSchema,
        Type.Any({
          description:
            'The size, in bytes, that Amazon ECR expects future layer part uploads to be.',
        }),
      ]),
    ),
  },
  { ref: 'InitiateLayerUploadResponse' },
)

export type InitiateLayerUploadResponse = Static<typeof InitiateLayerUploadResponseSchema>

export const InitiateLayerUploadRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdOrAliasSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID, or registry alias, that's associated with the registry to which you intend to upload layers. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository that you want to upload layers to.' }),
    ]),
  },
  { ref: 'InitiateLayerUploadRequest' },
)

export type InitiateLayerUploadRequest = Static<typeof InitiateLayerUploadRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the supported resource is an Amazon ECR Public repository.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ImageManifestSchema = Type.String({
  ref: 'ImageManifest',
  minLength: 1,
  maxLength: 4194304,
})

export type ImageManifest = Static<typeof ImageManifestSchema>

export const ImageSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdOrAliasSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the registry containing the image.",
        }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: "The name of the repository that's associated with the image." }),
      ]),
    ),
    imageId: Type.Optional(
      Type.Intersect([
        ImageIdentifierSchema,
        Type.Any({
          description:
            'An object that contains the image tag and image digest associated with an image.',
        }),
      ]),
    ),
    imageManifest: Type.Optional(
      Type.Intersect([
        ImageManifestSchema,
        Type.Any({ description: "The image manifest that's associated with the image." }),
      ]),
    ),
    imageManifestMediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({ description: 'The manifest media type of the image.' }),
      ]),
    ),
  },
  { ref: 'Image', description: 'An object that represents an Amazon ECR image.' },
)

export type Image = Static<typeof ImageSchema>

export const PutImageResponseSchema = Type.Object(
  {
    image: Type.Optional(
      Type.Intersect([ImageSchema, Type.Any({ description: 'Details of the image uploaded.' })]),
    ),
  },
  { ref: 'PutImageResponse' },
)

export type PutImageResponse = Static<typeof PutImageResponseSchema>

export const PutImageRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdOrAliasSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID, or registry alias, that's associated with the public registry that contains the repository where the image is put. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository where the image is put.' }),
    ]),
    imageManifest: Type.Intersect([
      ImageManifestSchema,
      Type.Any({ description: 'The image manifest that corresponds to the image to be uploaded.' }),
    ]),
    imageManifestMediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({
          description:
            "The media type of the image manifest. If you push an image manifest that doesn't contain the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code> in the request.",
        }),
      ]),
    ),
    imageTag: Type.Optional(
      Type.Intersect([
        ImageTagSchema,
        Type.Any({
          description:
            'The tag to associate with the image. This parameter is required for images that use the Docker Image Manifest V2 Schema 2 or Open Container Initiative (OCI) formats.',
        }),
      ]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({
          description: 'The image digest of the image manifest that corresponds to the image.',
        }),
      ]),
    ),
  },
  { ref: 'PutImageRequest' },
)

export type PutImageRequest = Static<typeof PutImageRequestSchema>

export const ImageAlreadyExistsExceptionSchema = Type.Any({ ref: 'ImageAlreadyExistsException' })

export type ImageAlreadyExistsException = Static<typeof ImageAlreadyExistsExceptionSchema>

export const LayersNotFoundExceptionSchema = Type.Any({ ref: 'LayersNotFoundException' })

export type LayersNotFoundException = Static<typeof LayersNotFoundExceptionSchema>

export const ReferencedImagesNotFoundExceptionSchema = Type.Any({
  ref: 'ReferencedImagesNotFoundException',
})

export type ReferencedImagesNotFoundException = Static<
  typeof ReferencedImagesNotFoundExceptionSchema
>

export const ImageTagAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ImageTagAlreadyExistsException',
})

export type ImageTagAlreadyExistsException = Static<typeof ImageTagAlreadyExistsExceptionSchema>

export const ImageDigestDoesNotMatchExceptionSchema = Type.Any({
  ref: 'ImageDigestDoesNotMatchException',
})

export type ImageDigestDoesNotMatchException = Static<typeof ImageDigestDoesNotMatchExceptionSchema>

export const PutRegistryCatalogDataResponseSchema = Type.Object(
  {
    registryCatalogData: Type.Intersect([
      RegistryCatalogDataSchema,
      Type.Any({ description: 'The catalog data for the public registry.' }),
    ]),
  },
  { ref: 'PutRegistryCatalogDataResponse' },
)

export type PutRegistryCatalogDataResponse = Static<typeof PutRegistryCatalogDataResponseSchema>

export const PutRegistryCatalogDataRequestSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.Intersect([
        RegistryDisplayNameSchema,
        Type.Any({
          description:
            '<p>The display name for a public registry. The display name is shown as the repository author in the Amazon ECR Public Gallery.</p> <note> <p>The registry display name is only publicly visible in the Amazon ECR Public Gallery for verified accounts.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'PutRegistryCatalogDataRequest' },
)

export type PutRegistryCatalogDataRequest = Static<typeof PutRegistryCatalogDataRequestSchema>

export const PutRepositoryCatalogDataResponseSchema = Type.Object(
  {
    catalogData: Type.Optional(
      Type.Intersect([
        RepositoryCatalogDataSchema,
        Type.Any({ description: 'The catalog data for the repository.' }),
      ]),
    ),
  },
  { ref: 'PutRepositoryCatalogDataResponse' },
)

export type PutRepositoryCatalogDataResponse = Static<typeof PutRepositoryCatalogDataResponseSchema>

export const PutRepositoryCatalogDataRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the public registry the repository is in. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository to create or update the catalog data for.',
      }),
    ]),
    catalogData: Type.Intersect([
      RepositoryCatalogDataInputSchema,
      Type.Any({
        description:
          'An object containing the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.',
      }),
    ]),
  },
  { ref: 'PutRepositoryCatalogDataRequest' },
)

export type PutRepositoryCatalogDataRequest = Static<typeof PutRepositoryCatalogDataRequestSchema>

export const SetRepositoryPolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: "The registry ID that's associated with the request." }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: "The repository name that's associated with the request." }),
      ]),
    ),
    policyText: Type.Optional(
      Type.Intersect([
        RepositoryPolicyTextSchema,
        Type.Any({
          description: "The JSON repository policy text that's applied to the repository.",
        }),
      ]),
    ),
  },
  { ref: 'SetRepositoryPolicyResponse' },
)

export type SetRepositoryPolicyResponse = Static<typeof SetRepositoryPolicyResponseSchema>

export const SetRepositoryPolicyRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID that's associated with the registry that contains the repository. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to receive the policy.' }),
    ]),
    policyText: Type.Intersect([
      RepositoryPolicyTextSchema,
      Type.Any({
        description:
          'The JSON repository policy text to apply to the repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Amazon ECR Repository Policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      }),
    ]),
    force: Type.Optional(
      Type.Intersect([
        ForceFlagSchema,
        Type.Any({
          description:
            'If the policy that you want to set on a repository policy would prevent you from setting another policy in the future, you must force the <a>SetRepositoryPolicy</a> operation. This prevents accidental repository lockouts.',
        }),
      ]),
    ),
  },
  { ref: 'SetRepositoryPolicyRequest' },
)

export type SetRepositoryPolicyRequest = Static<typeof SetRepositoryPolicyRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported resource is an Amazon ECR Public repository.',
      }),
    ]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resource is an Amazon ECR Public repository.',
      }),
    ]),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The keys of the tags to be removed.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UploadLayerPartResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: "The registry ID that's associated with the request." }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: "The repository name that's associated with the request." }),
      ]),
    ),
    uploadId: Type.Optional(
      Type.Intersect([
        UploadIdSchema,
        Type.Any({ description: "The upload ID that's associated with the request." }),
      ]),
    ),
    lastByteReceived: Type.Optional(
      Type.Intersect([
        PartSizeSchema,
        Type.Any({
          description: "The integer value of the last byte that's received in the request.",
        }),
      ]),
    ),
  },
  { ref: 'UploadLayerPartResponse' },
)

export type UploadLayerPartResponse = Static<typeof UploadLayerPartResponseSchema>

export const LayerPartBlobSchema = Type.String({
  ref: 'LayerPartBlob',
  minLength: 0,
  maxLength: 20971520,
})

export type LayerPartBlob = Static<typeof LayerPartBlobSchema>

export const UploadLayerPartRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdOrAliasSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID, or registry alias, that's associated with the registry that you're uploading layer parts to. If you do not specify a registry, the default public registry is assumed.",
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: "The name of the repository that you're uploading layer parts to." }),
    ]),
    uploadId: Type.Intersect([
      UploadIdSchema,
      Type.Any({
        description:
          'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the layer part upload.',
      }),
    ]),
    partFirstByte: Type.Intersect([
      PartSizeSchema,
      Type.Any({
        description:
          'The position of the first byte of the layer part witin the overall image layer.',
      }),
    ]),
    partLastByte: Type.Intersect([
      PartSizeSchema,
      Type.Any({
        description:
          'The position of the last byte of the layer part within the overall image layer.',
      }),
    ]),
    layerPartBlob: Type.Intersect([
      LayerPartBlobSchema,
      Type.Any({ description: 'The base64-encoded layer part payload.' }),
    ]),
  },
  { ref: 'UploadLayerPartRequest' },
)

export type UploadLayerPartRequest = Static<typeof UploadLayerPartRequestSchema>

export const InvalidLayerPartExceptionSchema = Type.Any({ ref: 'InvalidLayerPartException' })

export type InvalidLayerPartException = Static<typeof InvalidLayerPartExceptionSchema>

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
