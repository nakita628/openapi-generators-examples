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
  { ref: 'Layer', description: 'An object representing an Amazon ECR image layer.' },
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
        Type.Any({ description: 'The layer digest associated with the failure.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        LayerFailureCodeSchema,
        Type.Any({ description: 'The failure code associated with the failure.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        LayerFailureReasonSchema,
        Type.Any({ description: 'The reason for the failure.' }),
      ]),
    ),
  },
  { ref: 'LayerFailure', description: 'An object representing an Amazon ECR image layer failure.' },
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
            'A list of image layer objects corresponding to the image layer references in the request.',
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

export const RegistryIdSchema = Type.String({ ref: 'RegistryId', pattern: '[0-9]{12}' })

export type RegistryId = Static<typeof RegistryIdSchema>

export const RepositoryNameSchema = Type.String({
  ref: 'RepositoryName',
  pattern: '(?:[a-z0-9]+(?:[._-][a-z0-9]+)*/)*[a-z0-9]+(?:[._-][a-z0-9]+)*',
  minLength: 2,
  maxLength: 256,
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
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the image layers to check. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name of the repository that is associated with the image layers to check.',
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
      Type.Intersect([ImageTagSchema, Type.Any({ description: 'The tag used for the image.' })]),
    ),
  },
  {
    ref: 'ImageIdentifier',
    description: 'An object with identifying information for an image in an Amazon ECR repository.',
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
        Type.Any({ description: 'The image ID associated with the failure.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        ImageFailureCodeSchema,
        Type.Any({ description: 'The code associated with the failure.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        ImageFailureReasonSchema,
        Type.Any({ description: 'The reason for the failure.' }),
      ]),
    ),
  },
  { ref: 'ImageFailure', description: 'An object representing an Amazon ECR image failure.' },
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
  {
    ref: 'BatchDeleteImageResponse',
    examples: [
      {
        failures: [],
        imageIds: [
          {
            imageDigest: 'sha256:examplee6d1e504117a17000003d3753086354a38375961f2e665416ef4b1b2f',
            imageTag: 'precise',
          },
        ],
      },
    ],
  },
)

export type BatchDeleteImageResponse = Static<typeof BatchDeleteImageResponseSchema>

export const BatchDeleteImageRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the image to delete. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository that contains the image to delete.' }),
    ]),
    imageIds: Type.Intersect([
      ImageIdentifierListSchema,
      Type.Any({
        description:
          'A list of image ID references that correspond to images to delete. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
      }),
    ]),
  },
  {
    ref: 'BatchDeleteImageRequest',
    description:
      'Deletes specified images within a specified repository. Images are specified with either the <code>imageTag</code> or <code>imageDigest</code>.',
  },
)

export type BatchDeleteImageRequest = Static<typeof BatchDeleteImageRequestSchema>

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
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry containing the image.',
        }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository associated with the image.' }),
      ]),
    ),
    imageId: Type.Optional(
      Type.Intersect([
        ImageIdentifierSchema,
        Type.Any({
          description:
            'An object containing the image tag and image digest associated with an image.',
        }),
      ]),
    ),
    imageManifest: Type.Optional(
      Type.Intersect([
        ImageManifestSchema,
        Type.Any({ description: 'The image manifest associated with the image.' }),
      ]),
    ),
    imageManifestMediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({ description: 'The manifest media type of the image.' }),
      ]),
    ),
  },
  { ref: 'Image', description: 'An object representing an Amazon ECR image.' },
)

export type Image = Static<typeof ImageSchema>

export const ImageListSchema = Type.Array(ImageSchema, { ref: 'ImageList' })

export type ImageList = Static<typeof ImageListSchema>

export const BatchGetImageResponseSchema = Type.Object(
  {
    images: Type.Optional(
      Type.Intersect([
        ImageListSchema,
        Type.Any({
          description:
            'A list of image objects corresponding to the image references in the request.',
        }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        ImageFailureListSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  {
    ref: 'BatchGetImageResponse',
    examples: [
      {
        failures: [],
        images: [
          {
            imageId: {
              imageDigest:
                'sha256:example76bdff6d83a09ba2a818f0d00000063724a9ac3ba5019c56f74ebf42a',
              imageTag: 'precise',
            },
            imageManifest: '{\n "schemaVersion": 1,\n "name": "ubuntu",\n "tag": "precise",\n...',
            registryId: '244698725403',
            repositoryName: 'ubuntu',
          },
        ],
      },
    ],
  },
)

export type BatchGetImageResponse = Static<typeof BatchGetImageResponseSchema>

export const MediaTypeListSchema = Type.Array(MediaTypeSchema, {
  ref: 'MediaTypeList',
  minItems: 1,
  maxItems: 100,
})

export type MediaTypeList = Static<typeof MediaTypeListSchema>

export const BatchGetImageRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the images to describe. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository that contains the images to describe.' }),
    ]),
    imageIds: Type.Intersect([
      ImageIdentifierListSchema,
      Type.Any({
        description:
          'A list of image ID references that correspond to images to describe. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
      }),
    ]),
    acceptedMediaTypes: Type.Optional(
      Type.Intersect([
        MediaTypeListSchema,
        Type.Any({
          description:
            '<p>The accepted media types for the request.</p> <p>Valid values: <code>application/vnd.docker.distribution.manifest.v1+json</code> | <code>application/vnd.docker.distribution.manifest.v2+json</code> | <code>application/vnd.oci.image.manifest.v1+json</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetImageRequest' },
)

export type BatchGetImageRequest = Static<typeof BatchGetImageRequestSchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const ScanOnPushFlagSchema = Type.Boolean({ ref: 'ScanOnPushFlag' })

export type ScanOnPushFlag = Static<typeof ScanOnPushFlagSchema>

export const ScanFrequencySchema = Type.Union(
  [Type.Literal('SCAN_ON_PUSH'), Type.Literal('CONTINUOUS_SCAN'), Type.Literal('MANUAL')],
  { ref: 'ScanFrequency' },
)

export type ScanFrequency = Static<typeof ScanFrequencySchema>

export const ScanningRepositoryFilterValueSchema = Type.String({
  ref: 'ScanningRepositoryFilterValue',
  pattern: '^[a-z0-9*](?:[._\\-/a-z0-9*]?[a-z0-9*]+)*$',
  minLength: 1,
  maxLength: 255,
})

export type ScanningRepositoryFilterValue = Static<typeof ScanningRepositoryFilterValueSchema>

export const ScanningRepositoryFilterTypeSchema = Type.Literal('WILDCARD', {
  ref: 'ScanningRepositoryFilterType',
})

export type ScanningRepositoryFilterType = Static<typeof ScanningRepositoryFilterTypeSchema>

export const ScanningRepositoryFilterSchema = Type.Object(
  {
    filter: Type.Intersect([
      ScanningRepositoryFilterValueSchema,
      Type.Any({ description: 'The filter to use when scanning.' }),
    ]),
    filterType: Type.Intersect([
      ScanningRepositoryFilterTypeSchema,
      Type.Any({ description: 'The type associated with the filter.' }),
    ]),
  },
  {
    ref: 'ScanningRepositoryFilter',
    description:
      'The details of a scanning repository filter. For more information on how to use filters, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html#image-scanning-filters">Using filters</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
  },
)

export type ScanningRepositoryFilter = Static<typeof ScanningRepositoryFilterSchema>

export const ScanningRepositoryFilterListSchema = Type.Array(ScanningRepositoryFilterSchema, {
  ref: 'ScanningRepositoryFilterList',
  minItems: 0,
  maxItems: 100,
})

export type ScanningRepositoryFilterList = Static<typeof ScanningRepositoryFilterListSchema>

export const RepositoryScanningConfigurationSchema = Type.Object(
  {
    repositoryArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the repository.' })]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository.' }),
      ]),
    ),
    scanOnPush: Type.Optional(
      Type.Intersect([
        ScanOnPushFlagSchema,
        Type.Any({ description: 'Whether or not scan on push is configured for the repository.' }),
      ]),
    ),
    scanFrequency: Type.Optional(
      Type.Intersect([
        ScanFrequencySchema,
        Type.Any({ description: 'The scan frequency for the repository.' }),
      ]),
    ),
    appliedScanFilters: Type.Optional(
      Type.Intersect([
        ScanningRepositoryFilterListSchema,
        Type.Any({ description: 'The scan filters applied to the repository.' }),
      ]),
    ),
  },
  {
    ref: 'RepositoryScanningConfiguration',
    description: 'The details of the scanning configuration for a repository.',
  },
)

export type RepositoryScanningConfiguration = Static<typeof RepositoryScanningConfigurationSchema>

export const RepositoryScanningConfigurationListSchema = Type.Array(
  RepositoryScanningConfigurationSchema,
  { ref: 'RepositoryScanningConfigurationList' },
)

export type RepositoryScanningConfigurationList = Static<
  typeof RepositoryScanningConfigurationListSchema
>

export const ScanningConfigurationFailureCodeSchema = Type.Literal('REPOSITORY_NOT_FOUND', {
  ref: 'ScanningConfigurationFailureCode',
})

export type ScanningConfigurationFailureCode = Static<typeof ScanningConfigurationFailureCodeSchema>

export const ScanningConfigurationFailureReasonSchema = Type.String({
  ref: 'ScanningConfigurationFailureReason',
})

export type ScanningConfigurationFailureReason = Static<
  typeof ScanningConfigurationFailureReasonSchema
>

export const RepositoryScanningConfigurationFailureSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        ScanningConfigurationFailureCodeSchema,
        Type.Any({ description: 'The failure code.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        ScanningConfigurationFailureReasonSchema,
        Type.Any({ description: 'The reason for the failure.' }),
      ]),
    ),
  },
  {
    ref: 'RepositoryScanningConfigurationFailure',
    description:
      'The details about any failures associated with the scanning configuration of a repository.',
  },
)

export type RepositoryScanningConfigurationFailure = Static<
  typeof RepositoryScanningConfigurationFailureSchema
>

export const RepositoryScanningConfigurationFailureListSchema = Type.Array(
  RepositoryScanningConfigurationFailureSchema,
  { ref: 'RepositoryScanningConfigurationFailureList' },
)

export type RepositoryScanningConfigurationFailureList = Static<
  typeof RepositoryScanningConfigurationFailureListSchema
>

export const BatchGetRepositoryScanningConfigurationResponseSchema = Type.Object(
  {
    scanningConfigurations: Type.Optional(
      Type.Intersect([
        RepositoryScanningConfigurationListSchema,
        Type.Any({ description: 'The scanning configuration for the requested repositories.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Intersect([
        RepositoryScanningConfigurationFailureListSchema,
        Type.Any({ description: 'Any failures associated with the call.' }),
      ]),
    ),
  },
  { ref: 'BatchGetRepositoryScanningConfigurationResponse' },
)

export type BatchGetRepositoryScanningConfigurationResponse = Static<
  typeof BatchGetRepositoryScanningConfigurationResponseSchema
>

export const ScanningConfigurationRepositoryNameListSchema = Type.Array(RepositoryNameSchema, {
  ref: 'ScanningConfigurationRepositoryNameList',
  minItems: 1,
  maxItems: 25,
})

export type ScanningConfigurationRepositoryNameList = Static<
  typeof ScanningConfigurationRepositoryNameListSchema
>

export const BatchGetRepositoryScanningConfigurationRequestSchema = Type.Object(
  {
    repositoryNames: Type.Intersect([
      ScanningConfigurationRepositoryNameListSchema,
      Type.Any({
        description: 'One or more repository names to get the scanning configuration for.',
      }),
    ]),
  },
  { ref: 'BatchGetRepositoryScanningConfigurationRequest' },
)

export type BatchGetRepositoryScanningConfigurationRequest = Static<
  typeof BatchGetRepositoryScanningConfigurationRequestSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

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
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    uploadId: Type.Optional(
      Type.Intersect([
        UploadIdSchema,
        Type.Any({ description: 'The upload ID associated with the layer.' }),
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
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry to which to upload layers. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to associate with the image layer.' }),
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

export const KmsExceptionSchema = Type.Any({ ref: 'KmsException' })

export type KmsException = Static<typeof KmsExceptionSchema>

export const PullThroughCacheRuleRepositoryPrefixSchema = Type.String({
  ref: 'PullThroughCacheRuleRepositoryPrefix',
  pattern: '[a-z0-9]+(?:[._-][a-z0-9]+)*',
  minLength: 2,
  maxLength: 20,
})

export type PullThroughCacheRuleRepositoryPrefix = Static<
  typeof PullThroughCacheRuleRepositoryPrefixSchema
>

export const UrlSchema = Type.String({ ref: 'Url' })

export type Url = Static<typeof UrlSchema>

export const CreationTimestampSchema = Type.String({
  ref: 'CreationTimestamp',
  format: 'date-time',
})

export type CreationTimestamp = Static<typeof CreationTimestampSchema>

export const CreatePullThroughCacheRuleResponseSchema = Type.Object(
  {
    ecrRepositoryPrefix: Type.Optional(
      Type.Intersect([
        PullThroughCacheRuleRepositoryPrefixSchema,
        Type.Any({
          description:
            'The Amazon ECR repository prefix associated with the pull through cache rule.',
        }),
      ]),
    ),
    upstreamRegistryUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'The upstream registry URL associated with the pull through cache rule.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreationTimestampSchema,
        Type.Any({
          description:
            'The date and time, in JavaScript date format, when the pull through cache rule was created.',
        }),
      ]),
    ),
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
  },
  { ref: 'CreatePullThroughCacheRuleResponse' },
)

export type CreatePullThroughCacheRuleResponse = Static<
  typeof CreatePullThroughCacheRuleResponseSchema
>

export const CreatePullThroughCacheRuleRequestSchema = Type.Object(
  {
    ecrRepositoryPrefix: Type.Intersect([
      PullThroughCacheRuleRepositoryPrefixSchema,
      Type.Any({
        description:
          'The repository name prefix to use when caching images from the source registry.',
      }),
    ]),
    upstreamRegistryUrl: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The registry URL of the upstream public registry to use as the source for the pull through cache rule.',
      }),
    ]),
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry to create the pull through cache rule for. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePullThroughCacheRuleRequest' },
)

export type CreatePullThroughCacheRuleRequest = Static<
  typeof CreatePullThroughCacheRuleRequestSchema
>

export const PullThroughCacheRuleAlreadyExistsExceptionSchema = Type.Any({
  ref: 'PullThroughCacheRuleAlreadyExistsException',
})

export type PullThroughCacheRuleAlreadyExistsException = Static<
  typeof PullThroughCacheRuleAlreadyExistsExceptionSchema
>

export const UnsupportedUpstreamRegistryExceptionSchema = Type.Any({
  ref: 'UnsupportedUpstreamRegistryException',
})

export type UnsupportedUpstreamRegistryException = Static<
  typeof UnsupportedUpstreamRegistryExceptionSchema
>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ImageTagMutabilitySchema = Type.Union(
  [Type.Literal('MUTABLE'), Type.Literal('IMMUTABLE')],
  { ref: 'ImageTagMutability' },
)

export type ImageTagMutability = Static<typeof ImageTagMutabilitySchema>

export const ImageScanningConfigurationSchema = Type.Object(
  {
    scanOnPush: Type.Optional(
      Type.Intersect([
        ScanOnPushFlagSchema,
        Type.Any({
          description:
            'The setting that determines whether images are scanned after being pushed to a repository. If set to <code>true</code>, images will be scanned after being pushed. If this parameter is not specified, it will default to <code>false</code> and images will not be scanned unless a scan is manually started with the <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_StartImageScan.html">API_StartImageScan</a> API.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImageScanningConfiguration',
    description: 'The image scanning configuration for a repository.',
  },
)

export type ImageScanningConfiguration = Static<typeof ImageScanningConfigurationSchema>

export const EncryptionTypeSchema = Type.Union([Type.Literal('AES256'), Type.Literal('KMS')], {
  ref: 'EncryptionType',
})

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const KmsKeySchema = Type.String({ ref: 'KmsKey', minLength: 1, maxLength: 2048 })

export type KmsKey = Static<typeof KmsKeySchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    encryptionType: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({
        description:
          '<p>The encryption type to use.</p> <p>If you use the <code>KMS</code> encryption type, the contents of the repository will be encrypted using server-side encryption with Key Management Service key stored in KMS. When you use KMS to encrypt your data, you can either use the default Amazon Web Services managed KMS key for Amazon ECR, or specify your own KMS key, which you already created. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingKMSEncryption.html">Protecting data using server-side encryption with an KMS key stored in Key Management Service (SSE-KMS)</a> in the <i>Amazon Simple Storage Service Console Developer Guide</i>.</p> <p>If you use the <code>AES256</code> encryption type, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts the images in the repository using an AES-256 encryption algorithm. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingServerSideEncryption.html">Protecting data using server-side encryption with Amazon S3-managed encryption keys (SSE-S3)</a> in the <i>Amazon Simple Storage Service Console Developer Guide</i>.</p>',
      }),
    ]),
    kmsKey: Type.Optional(
      Type.Intersect([
        KmsKeySchema,
        Type.Any({
          description:
            'If you use the <code>KMS</code> encryption type, specify the KMS key to use for encryption. The alias, key ID, or full ARN of the KMS key can be specified. The key must exist in the same Region as the repository. If no key is specified, the default Amazon Web Services managed KMS key for Amazon ECR will be used.',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionConfiguration',
    description:
      '<p>The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.</p> <p>By default, when no encryption configuration is set or the <code>AES256</code> encryption type is used, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts your data at rest using an AES-256 encryption algorithm. This does not require any action on your part.</p> <p>For more control over the encryption of the contents of your repository, you can use server-side encryption with Key Management Service key stored in Key Management Service (KMS) to encrypt your images. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html">Amazon ECR encryption at rest</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
  },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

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
            'The Amazon Web Services account ID associated with the registry that contains the repository.',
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
    imageTagMutability: Type.Optional(
      Type.Intersect([
        ImageTagMutabilitySchema,
        Type.Any({ description: 'The tag mutability setting for the repository.' }),
      ]),
    ),
    imageScanningConfiguration: Type.Optional(ImageScanningConfigurationSchema),
    encryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.',
        }),
      ]),
    ),
  },
  { ref: 'Repository', description: 'An object representing a repository.' },
)

export type Repository = Static<typeof RepositorySchema>

export const CreateRepositoryResponseSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositorySchema,
        Type.Any({ description: 'The repository that was created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateRepositoryResponse',
    examples: [
      {
        repository: {
          registryId: 12345678901,
          repositoryArn: 'arn:aws:ecr:us-west-2:012345678901:repository/project-a/nginx-web-app',
          repositoryName: 'project-a/nginx-web-app',
        },
      },
    ],
  },
)

export type CreateRepositoryResponse = Static<typeof CreateRepositoryResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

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
          description: 'A <code>value</code> acts as a descriptor within a tag category (key).',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'The metadata to apply to a resource to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CreateRepositoryRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry to create the repository. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name to use for the repository. The repository name may be specified on its own (such as <code>nginx-web-app</code>) or it can be prepended with a namespace to group the repository into a category (such as <code>project-a/nginx-web-app</code>).',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The metadata that you apply to the repository to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
    imageTagMutability: Type.Optional(
      Type.Intersect([
        ImageTagMutabilitySchema,
        Type.Any({
          description:
            'The tag mutability setting for the repository. If this parameter is omitted, the default setting of <code>MUTABLE</code> will be used which will allow image tags to be overwritten. If <code>IMMUTABLE</code> is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.',
        }),
      ]),
    ),
    imageScanningConfiguration: Type.Optional(
      Type.Intersect([
        ImageScanningConfigurationSchema,
        Type.Any({
          description:
            'The image scanning configuration for the repository. This determines whether images are scanned for known vulnerabilities after being pushed to the repository.',
        }),
      ]),
    ),
    encryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.',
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

export const LifecyclePolicyTextSchema = Type.String({
  ref: 'LifecyclePolicyText',
  minLength: 100,
  maxLength: 30720,
})

export type LifecyclePolicyText = Static<typeof LifecyclePolicyTextSchema>

export const EvaluationTimestampSchema = Type.String({
  ref: 'EvaluationTimestamp',
  format: 'date-time',
})

export type EvaluationTimestamp = Static<typeof EvaluationTimestampSchema>

export const DeleteLifecyclePolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    lifecyclePolicyText: Type.Optional(
      Type.Intersect([
        LifecyclePolicyTextSchema,
        Type.Any({ description: 'The JSON lifecycle policy text.' }),
      ]),
    ),
    lastEvaluatedAt: Type.Optional(
      Type.Intersect([
        EvaluationTimestampSchema,
        Type.Any({
          description: 'The time stamp of the last time that the lifecycle policy was run.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteLifecyclePolicyResponse' },
)

export type DeleteLifecyclePolicyResponse = Static<typeof DeleteLifecyclePolicyResponseSchema>

export const DeleteLifecyclePolicyRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository.' }),
    ]),
  },
  { ref: 'DeleteLifecyclePolicyRequest' },
)

export type DeleteLifecyclePolicyRequest = Static<typeof DeleteLifecyclePolicyRequestSchema>

export const LifecyclePolicyNotFoundExceptionSchema = Type.Any({
  ref: 'LifecyclePolicyNotFoundException',
})

export type LifecyclePolicyNotFoundException = Static<typeof LifecyclePolicyNotFoundExceptionSchema>

export const DeletePullThroughCacheRuleResponseSchema = Type.Object(
  {
    ecrRepositoryPrefix: Type.Optional(
      Type.Intersect([
        PullThroughCacheRuleRepositoryPrefixSchema,
        Type.Any({ description: 'The Amazon ECR repository prefix associated with the request.' }),
      ]),
    ),
    upstreamRegistryUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'The upstream registry URL associated with the pull through cache rule.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreationTimestampSchema,
        Type.Any({ description: 'The timestamp associated with the pull through cache rule.' }),
      ]),
    ),
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
  },
  { ref: 'DeletePullThroughCacheRuleResponse' },
)

export type DeletePullThroughCacheRuleResponse = Static<
  typeof DeletePullThroughCacheRuleResponseSchema
>

export const DeletePullThroughCacheRuleRequestSchema = Type.Object(
  {
    ecrRepositoryPrefix: Type.Intersect([
      PullThroughCacheRuleRepositoryPrefixSchema,
      Type.Any({
        description:
          'The Amazon ECR repository prefix associated with the pull through cache rule to delete.',
      }),
    ]),
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the pull through cache rule. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
  },
  { ref: 'DeletePullThroughCacheRuleRequest' },
)

export type DeletePullThroughCacheRuleRequest = Static<
  typeof DeletePullThroughCacheRuleRequestSchema
>

export const PullThroughCacheRuleNotFoundExceptionSchema = Type.Any({
  ref: 'PullThroughCacheRuleNotFoundException',
})

export type PullThroughCacheRuleNotFoundException = Static<
  typeof PullThroughCacheRuleNotFoundExceptionSchema
>

export const RegistryPolicyTextSchema = Type.String({
  ref: 'RegistryPolicyText',
  minLength: 0,
  maxLength: 10240,
})

export type RegistryPolicyText = Static<typeof RegistryPolicyTextSchema>

export const DeleteRegistryPolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    policyText: Type.Optional(
      Type.Intersect([
        RegistryPolicyTextSchema,
        Type.Any({
          description: 'The contents of the registry permissions policy that was deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRegistryPolicyResponse' },
)

export type DeleteRegistryPolicyResponse = Static<typeof DeleteRegistryPolicyResponseSchema>

export const DeleteRegistryPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRegistryPolicyRequest' },
)

export type DeleteRegistryPolicyRequest = Static<typeof DeleteRegistryPolicyRequestSchema>

export const RegistryPolicyNotFoundExceptionSchema = Type.Any({
  ref: 'RegistryPolicyNotFoundException',
})

export type RegistryPolicyNotFoundException = Static<typeof RegistryPolicyNotFoundExceptionSchema>

export const DeleteRepositoryResponseSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositorySchema,
        Type.Any({ description: 'The repository that was deleted.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteRepositoryResponse',
    examples: [
      {
        repository: {
          registryId: 12345678901,
          repositoryArn: 'arn:aws:ecr:us-west-2:012345678901:repository/ubuntu',
          repositoryName: 'ubuntu',
        },
      },
    ],
  },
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
            'The Amazon Web Services account ID associated with the registry that contains the repository to delete. If you do not specify a registry, the default registry is assumed.',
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
        Type.Any({ description: ' If a repository contains images, forces the deletion.' }),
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
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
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
  {
    ref: 'DeleteRepositoryPolicyResponse',
    examples: [{ policyText: '{ ... }', registryId: 12345678901, repositoryName: 'ubuntu' }],
  },
)

export type DeleteRepositoryPolicyResponse = Static<typeof DeleteRepositoryPolicyResponseSchema>

export const DeleteRepositoryPolicyRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository policy to delete. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name of the repository that is associated with the repository policy to delete.',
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

export const RegionSchema = Type.String({
  ref: 'Region',
  pattern: '[0-9a-z-]{2,25}',
  minLength: 2,
  maxLength: 25,
})

export type Region = Static<typeof RegionSchema>

export const ReplicationStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETE'), Type.Literal('FAILED')],
  { ref: 'ReplicationStatus' },
)

export type ReplicationStatus = Static<typeof ReplicationStatusSchema>

export const ReplicationErrorSchema = Type.String({ ref: 'ReplicationError' })

export type ReplicationError = Static<typeof ReplicationErrorSchema>

export const ImageReplicationStatusSchema = Type.Object(
  {
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: 'The destination Region for the image replication.' }),
      ]),
    ),
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry to which the image belongs.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ReplicationStatusSchema,
        Type.Any({ description: 'The image replication status.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        ReplicationErrorSchema,
        Type.Any({ description: 'The failure code for a replication that has failed.' }),
      ]),
    ),
  },
  {
    ref: 'ImageReplicationStatus',
    description: 'The status of the replication process for an image.',
  },
)

export type ImageReplicationStatus = Static<typeof ImageReplicationStatusSchema>

export const ImageReplicationStatusListSchema = Type.Array(ImageReplicationStatusSchema, {
  ref: 'ImageReplicationStatusList',
})

export type ImageReplicationStatusList = Static<typeof ImageReplicationStatusListSchema>

export const DescribeImageReplicationStatusResponseSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    imageId: Type.Optional(ImageIdentifierSchema),
    replicationStatuses: Type.Optional(
      Type.Intersect([
        ImageReplicationStatusListSchema,
        Type.Any({
          description: 'The replication status details for the images in the specified repository.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImageReplicationStatusResponse' },
)

export type DescribeImageReplicationStatusResponse = Static<
  typeof DescribeImageReplicationStatusResponseSchema
>

export const DescribeImageReplicationStatusRequestSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository that the image is in.' }),
    ]),
    imageId: ImageIdentifierSchema,
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImageReplicationStatusRequest' },
)

export type DescribeImageReplicationStatusRequest = Static<
  typeof DescribeImageReplicationStatusRequestSchema
>

export const ImageNotFoundExceptionSchema = Type.Any({ ref: 'ImageNotFoundException' })

export type ImageNotFoundException = Static<typeof ImageNotFoundExceptionSchema>

export const ScanStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETE'),
    Type.Literal('FAILED'),
    Type.Literal('UNSUPPORTED_IMAGE'),
    Type.Literal('ACTIVE'),
    Type.Literal('PENDING'),
    Type.Literal('SCAN_ELIGIBILITY_EXPIRED'),
    Type.Literal('FINDINGS_UNAVAILABLE'),
  ],
  { ref: 'ScanStatus' },
)

export type ScanStatus = Static<typeof ScanStatusSchema>

export const ScanStatusDescriptionSchema = Type.String({ ref: 'ScanStatusDescription' })

export type ScanStatusDescription = Static<typeof ScanStatusDescriptionSchema>

export const ImageScanStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        ScanStatusSchema,
        Type.Any({ description: 'The current state of an image scan.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ScanStatusDescriptionSchema,
        Type.Any({ description: 'The description of the image scan status.' }),
      ]),
    ),
  },
  { ref: 'ImageScanStatus', description: 'The current status of an image scan.' },
)

export type ImageScanStatus = Static<typeof ImageScanStatusSchema>

export const ScanTimestampSchema = Type.String({ ref: 'ScanTimestamp', format: 'date-time' })

export type ScanTimestamp = Static<typeof ScanTimestampSchema>

export const VulnerabilitySourceUpdateTimestampSchema = Type.String({
  ref: 'VulnerabilitySourceUpdateTimestamp',
  format: 'date-time',
})

export type VulnerabilitySourceUpdateTimestamp = Static<
  typeof VulnerabilitySourceUpdateTimestampSchema
>

export const SeverityCountSchema = Type.Integer({ ref: 'SeverityCount', minimum: 0 })

export type SeverityCount = Static<typeof SeverityCountSchema>

export const FindingSeverityCountsSchema = Type.Record(Type.String(), SeverityCountSchema, {
  ref: 'FindingSeverityCounts',
})

export type FindingSeverityCounts = Static<typeof FindingSeverityCountsSchema>

export const FindingNameSchema = Type.String({ ref: 'FindingName' })

export type FindingName = Static<typeof FindingNameSchema>

export const FindingDescriptionSchema = Type.String({ ref: 'FindingDescription' })

export type FindingDescription = Static<typeof FindingDescriptionSchema>

export const FindingSeveritySchema = Type.Union(
  [
    Type.Literal('INFORMATIONAL'),
    Type.Literal('LOW'),
    Type.Literal('MEDIUM'),
    Type.Literal('HIGH'),
    Type.Literal('CRITICAL'),
    Type.Literal('UNDEFINED'),
  ],
  { ref: 'FindingSeverity' },
)

export type FindingSeverity = Static<typeof FindingSeveritySchema>

export const AttributeKeySchema = Type.String({ ref: 'AttributeKey', minLength: 1, maxLength: 128 })

export type AttributeKey = Static<typeof AttributeKeySchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  minLength: 1,
  maxLength: 256,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributeSchema = Type.Object(
  {
    key: Type.Intersect([AttributeKeySchema, Type.Any({ description: 'The attribute key.' })]),
    value: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The value assigned to the attribute key.' }),
      ]),
    ),
  },
  {
    ref: 'Attribute',
    description: 'This data type is used in the <a>ImageScanFinding</a> data type.',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributeListSchema = Type.Array(AttributeSchema, {
  ref: 'AttributeList',
  minItems: 0,
  maxItems: 50,
})

export type AttributeList = Static<typeof AttributeListSchema>

export const ImageScanFindingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FindingNameSchema,
        Type.Any({ description: 'The name associated with the finding, usually a CVE number.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        FindingDescriptionSchema,
        Type.Any({ description: 'The description of the finding.' }),
      ]),
    ),
    uri: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'A link containing additional details about the security vulnerability.',
        }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([FindingSeveritySchema, Type.Any({ description: 'The finding severity.' })]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        AttributeListSchema,
        Type.Any({
          description:
            'A collection of attributes of the host from which the finding is generated.',
        }),
      ]),
    ),
  },
  { ref: 'ImageScanFinding', description: 'Contains information about an image scan finding.' },
)

export type ImageScanFinding = Static<typeof ImageScanFindingSchema>

export const ImageScanFindingListSchema = Type.Array(ImageScanFindingSchema, {
  ref: 'ImageScanFindingList',
})

export type ImageScanFindingList = Static<typeof ImageScanFindingListSchema>

export const FindingArnSchema = Type.String({ ref: 'FindingArn' })

export type FindingArn = Static<typeof FindingArnSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const BaseScoreSchema = Type.Number({ ref: 'BaseScore' })

export type BaseScore = Static<typeof BaseScoreSchema>

export const ScoringVectorSchema = Type.String({ ref: 'ScoringVector' })

export type ScoringVector = Static<typeof ScoringVectorSchema>

export const SourceSchema = Type.String({ ref: 'Source' })

export type Source = Static<typeof SourceSchema>

export const VersionSchema = Type.String({ ref: 'Version' })

export type Version = Static<typeof VersionSchema>

export const CvssScoreSchema = Type.Object(
  {
    baseScore: Type.Optional(
      Type.Intersect([
        BaseScoreSchema,
        Type.Any({ description: 'The base CVSS score used for the finding.' }),
      ]),
    ),
    scoringVector: Type.Optional(
      Type.Intersect([
        ScoringVectorSchema,
        Type.Any({ description: 'The vector string of the CVSS score.' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([SourceSchema, Type.Any({ description: 'The source of the CVSS score.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of CVSS used for the score.' }),
      ]),
    ),
  },
  { ref: 'CvssScore', description: 'The CVSS score for a finding.' },
)

export type CvssScore = Static<typeof CvssScoreSchema>

export const CvssScoreListSchema = Type.Array(CvssScoreSchema, { ref: 'CvssScoreList' })

export type CvssScoreList = Static<typeof CvssScoreListSchema>

export const ReferenceUrlsListSchema = Type.Array(UrlSchema, { ref: 'ReferenceUrlsList' })

export type ReferenceUrlsList = Static<typeof ReferenceUrlsListSchema>

export const RelatedVulnerabilitySchema = Type.String({ ref: 'RelatedVulnerability' })

export type RelatedVulnerability = Static<typeof RelatedVulnerabilitySchema>

export const RelatedVulnerabilitiesListSchema = Type.Array(RelatedVulnerabilitySchema, {
  ref: 'RelatedVulnerabilitiesList',
})

export type RelatedVulnerabilitiesList = Static<typeof RelatedVulnerabilitiesListSchema>

export const SeveritySchema = Type.String({ ref: 'Severity' })

export type Severity = Static<typeof SeveritySchema>

export const VulnerabilityIdSchema = Type.String({ ref: 'VulnerabilityId' })

export type VulnerabilityId = Static<typeof VulnerabilityIdSchema>

export const ArchSchema = Type.String({ ref: 'Arch' })

export type Arch = Static<typeof ArchSchema>

export const EpochSchema = Type.Integer({ ref: 'Epoch' })

export type Epoch = Static<typeof EpochSchema>

export const FilePathSchema = Type.String({ ref: 'FilePath' })

export type FilePath = Static<typeof FilePathSchema>

export const VulnerablePackageNameSchema = Type.String({ ref: 'VulnerablePackageName' })

export type VulnerablePackageName = Static<typeof VulnerablePackageNameSchema>

export const PackageManagerSchema = Type.String({ ref: 'PackageManager' })

export type PackageManager = Static<typeof PackageManagerSchema>

export const ReleaseSchema = Type.String({ ref: 'Release' })

export type Release = Static<typeof ReleaseSchema>

export const SourceLayerHashSchema = Type.String({ ref: 'SourceLayerHash' })

export type SourceLayerHash = Static<typeof SourceLayerHashSchema>

export const VulnerablePackageSchema = Type.Object(
  {
    arch: Type.Optional(
      Type.Intersect([
        ArchSchema,
        Type.Any({ description: 'The architecture of the vulnerable package.' }),
      ]),
    ),
    epoch: Type.Optional(
      Type.Intersect([
        EpochSchema,
        Type.Any({ description: 'The epoch of the vulnerable package.' }),
      ]),
    ),
    filePath: Type.Optional(
      Type.Intersect([
        FilePathSchema,
        Type.Any({ description: 'The file path of the vulnerable package.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        VulnerablePackageNameSchema,
        Type.Any({ description: 'The name of the vulnerable package.' }),
      ]),
    ),
    packageManager: Type.Optional(
      Type.Intersect([
        PackageManagerSchema,
        Type.Any({ description: 'The package manager of the vulnerable package.' }),
      ]),
    ),
    release: Type.Optional(
      Type.Intersect([
        ReleaseSchema,
        Type.Any({ description: 'The release of the vulnerable package.' }),
      ]),
    ),
    sourceLayerHash: Type.Optional(
      Type.Intersect([
        SourceLayerHashSchema,
        Type.Any({ description: 'The source layer hash of the vulnerable package.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the vulnerable package.' }),
      ]),
    ),
  },
  {
    ref: 'VulnerablePackage',
    description: 'Information on the vulnerable package identified by a finding.',
  },
)

export type VulnerablePackage = Static<typeof VulnerablePackageSchema>

export const VulnerablePackagesListSchema = Type.Array(VulnerablePackageSchema, {
  ref: 'VulnerablePackagesList',
})

export type VulnerablePackagesList = Static<typeof VulnerablePackagesListSchema>

export const PackageVulnerabilityDetailsSchema = Type.Object(
  {
    cvss: Type.Optional(
      Type.Intersect([
        CvssScoreListSchema,
        Type.Any({
          description: 'An object that contains details about the CVSS score of a finding.',
        }),
      ]),
    ),
    referenceUrls: Type.Optional(
      Type.Intersect([
        ReferenceUrlsListSchema,
        Type.Any({
          description: 'One or more URLs that contain details about this vulnerability type.',
        }),
      ]),
    ),
    relatedVulnerabilities: Type.Optional(
      Type.Intersect([
        RelatedVulnerabilitiesListSchema,
        Type.Any({
          description: 'One or more vulnerabilities related to the one identified in this finding.',
        }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({ description: 'The source of the vulnerability information.' }),
      ]),
    ),
    sourceUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: 'A URL to the source of the vulnerability information.' }),
      ]),
    ),
    vendorCreatedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            "The date and time that this vulnerability was first added to the vendor's database.",
        }),
      ]),
    ),
    vendorSeverity: Type.Optional(
      Type.Intersect([
        SeveritySchema,
        Type.Any({ description: 'The severity the vendor has given to this vulnerability type.' }),
      ]),
    ),
    vendorUpdatedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time the vendor last updated this vulnerability in their database.',
        }),
      ]),
    ),
    vulnerabilityId: Type.Optional(
      Type.Intersect([
        VulnerabilityIdSchema,
        Type.Any({ description: 'The ID given to this vulnerability.' }),
      ]),
    ),
    vulnerablePackages: Type.Optional(
      Type.Intersect([
        VulnerablePackagesListSchema,
        Type.Any({ description: 'The packages impacted by this vulnerability.' }),
      ]),
    ),
  },
  {
    ref: 'PackageVulnerabilityDetails',
    description: 'Information about a package vulnerability finding.',
  },
)

export type PackageVulnerabilityDetails = Static<typeof PackageVulnerabilityDetailsSchema>

export const RecommendationTextSchema = Type.String({ ref: 'RecommendationText' })

export type RecommendationText = Static<typeof RecommendationTextSchema>

export const RecommendationSchema = Type.Object(
  {
    url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: 'The URL address to the CVE remediation recommendations.' }),
      ]),
    ),
    text: Type.Optional(
      Type.Intersect([
        RecommendationTextSchema,
        Type.Any({ description: 'The recommended course of action to remediate the finding.' }),
      ]),
    ),
  },
  {
    ref: 'Recommendation',
    description: 'Details about the recommended course of action to remediate the finding.',
  },
)

export type Recommendation = Static<typeof RecommendationSchema>

export const RemediationSchema = Type.Object(
  {
    recommendation: Type.Optional(
      Type.Intersect([
        RecommendationSchema,
        Type.Any({
          description:
            'An object that contains information about the recommended course of action to remediate the finding.',
        }),
      ]),
    ),
  },
  { ref: 'Remediation', description: 'Information on how to remediate a finding.' },
)

export type Remediation = Static<typeof RemediationSchema>

export const AuthorSchema = Type.String({ ref: 'Author' })

export type Author = Static<typeof AuthorSchema>

export const ImageTagsListSchema = Type.Array(ImageTagSchema, { ref: 'ImageTagsList' })

export type ImageTagsList = Static<typeof ImageTagsListSchema>

export const PlatformSchema = Type.String({ ref: 'Platform' })

export type Platform = Static<typeof PlatformSchema>

export const AwsEcrContainerImageDetailsSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.Intersect([
        ArchSchema,
        Type.Any({ description: 'The architecture of the Amazon ECR container image.' }),
      ]),
    ),
    author: Type.Optional(
      Type.Intersect([
        AuthorSchema,
        Type.Any({ description: 'The image author of the Amazon ECR container image.' }),
      ]),
    ),
    imageHash: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({ description: 'The image hash of the Amazon ECR container image.' }),
      ]),
    ),
    imageTags: Type.Optional(
      Type.Intersect([
        ImageTagsListSchema,
        Type.Any({ description: 'The image tags attached to the Amazon ECR container image.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The platform of the Amazon ECR container image.' }),
      ]),
    ),
    pushedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time the Amazon ECR container image was pushed.' }),
      ]),
    ),
    registry: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry the Amazon ECR container image belongs to.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({
          description: 'The name of the repository the Amazon ECR container image resides in.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsEcrContainerImageDetails',
    description: 'The image details of the Amazon ECR container image.',
  },
)

export type AwsEcrContainerImageDetails = Static<typeof AwsEcrContainerImageDetailsSchema>

export const ResourceDetailsSchema = Type.Object(
  {
    awsEcrContainerImage: Type.Optional(
      Type.Intersect([
        AwsEcrContainerImageDetailsSchema,
        Type.Any({
          description:
            'An object that contains details about the Amazon ECR container image involved in the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceDetails',
    description: 'Contains details about the resource involved in the finding.',
  },
)

export type ResourceDetails = Static<typeof ResourceDetailsSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const TypeSchema = Type.String({ ref: 'Type' })

export type TypeType = Static<typeof TypeSchema>

export const ResourceSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Intersect([
        ResourceDetailsSchema,
        Type.Any({
          description: 'An object that contains details about the resource involved in a finding.',
        }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the resource.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags attached to the resource.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([TypeSchema, Type.Any({ description: 'The type of resource.' })]),
    ),
  },
  { ref: 'Resource', description: 'Details about the resource involved in a finding.' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourceListSchema = Type.Array(ResourceSchema, { ref: 'ResourceList' })

export type ResourceList = Static<typeof ResourceListSchema>

export const ScoreSchema = Type.Number({ ref: 'Score' })

export type Score = Static<typeof ScoreSchema>

export const MetricSchema = Type.String({ ref: 'Metric' })

export type Metric = Static<typeof MetricSchema>

export const ReasonSchema = Type.String({ ref: 'Reason' })

export type Reason = Static<typeof ReasonSchema>

export const CvssScoreAdjustmentSchema = Type.Object(
  {
    metric: Type.Optional(
      Type.Intersect([
        MetricSchema,
        Type.Any({ description: 'The metric used to adjust the CVSS score.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({ description: 'The reason the CVSS score has been adjustment.' }),
      ]),
    ),
  },
  {
    ref: 'CvssScoreAdjustment',
    description: 'Details on adjustments Amazon Inspector made to the CVSS score for a finding.',
  },
)

export type CvssScoreAdjustment = Static<typeof CvssScoreAdjustmentSchema>

export const CvssScoreAdjustmentListSchema = Type.Array(CvssScoreAdjustmentSchema, {
  ref: 'CvssScoreAdjustmentList',
})

export type CvssScoreAdjustmentList = Static<typeof CvssScoreAdjustmentListSchema>

export const CvssScoreDetailsSchema = Type.Object(
  {
    adjustments: Type.Optional(
      Type.Intersect([
        CvssScoreAdjustmentListSchema,
        Type.Any({
          description:
            'An object that contains details about adjustment Amazon Inspector made to the CVSS score.',
        }),
      ]),
    ),
    score: Type.Optional(
      Type.Intersect([ScoreSchema, Type.Any({ description: 'The CVSS score.' })]),
    ),
    scoreSource: Type.Optional(
      Type.Intersect([SourceSchema, Type.Any({ description: 'The source for the CVSS score.' })]),
    ),
    scoringVector: Type.Optional(
      Type.Intersect([
        ScoringVectorSchema,
        Type.Any({ description: 'The vector for the CVSS score.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The CVSS version used in scoring.' }),
      ]),
    ),
  },
  { ref: 'CvssScoreDetails', description: 'Information about the CVSS score.' },
)

export type CvssScoreDetails = Static<typeof CvssScoreDetailsSchema>

export const ScoreDetailsSchema = Type.Object(
  {
    cvss: Type.Optional(
      Type.Intersect([
        CvssScoreDetailsSchema,
        Type.Any({
          description: 'An object that contains details about the CVSS score given to a finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScoreDetails',
    description: 'Information about the Amazon Inspector score given to a finding.',
  },
)

export type ScoreDetails = Static<typeof ScoreDetailsSchema>

export const StatusSchema = Type.String({ ref: 'Status' })

export type Status = Static<typeof StatusSchema>

export const TitleSchema = Type.String({ ref: 'Title' })

export type Title = Static<typeof TitleSchema>

export const EnhancedImageScanFindingSchema = Type.Object(
  {
    awsAccountId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID associated with the image.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        FindingDescriptionSchema,
        Type.Any({ description: 'The description of the finding.' }),
      ]),
    ),
    findingArn: Type.Optional(
      Type.Intersect([
        FindingArnSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the finding.' }),
      ]),
    ),
    firstObservedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the finding was first observed.' }),
      ]),
    ),
    lastObservedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the finding was last observed.' }),
      ]),
    ),
    packageVulnerabilityDetails: Type.Optional(
      Type.Intersect([
        PackageVulnerabilityDetailsSchema,
        Type.Any({
          description: 'An object that contains the details of a package vulnerability finding.',
        }),
      ]),
    ),
    remediation: Type.Optional(
      Type.Intersect([
        RemediationSchema,
        Type.Any({
          description: 'An object that contains the details about how to remediate a finding.',
        }),
      ]),
    ),
    resources: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({ description: 'Contains information on the resources involved in a finding.' }),
      ]),
    ),
    score: Type.Optional(
      Type.Intersect([
        ScoreSchema,
        Type.Any({ description: 'The Amazon Inspector score given to the finding.' }),
      ]),
    ),
    scoreDetails: Type.Optional(
      Type.Intersect([
        ScoreDetailsSchema,
        Type.Any({ description: 'An object that contains details of the Amazon Inspector score.' }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([SeveritySchema, Type.Any({ description: 'The severity of the finding.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the finding.' })]),
    ),
    title: Type.Optional(
      Type.Intersect([TitleSchema, Type.Any({ description: 'The title of the finding.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([TypeSchema, Type.Any({ description: 'The type of the finding.' })]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time the finding was last updated at.' }),
      ]),
    ),
  },
  {
    ref: 'EnhancedImageScanFinding',
    description:
      'The details of an enhanced image scan. This is returned when enhanced scanning is enabled for your private registry.',
  },
)

export type EnhancedImageScanFinding = Static<typeof EnhancedImageScanFindingSchema>

export const EnhancedImageScanFindingListSchema = Type.Array(EnhancedImageScanFindingSchema, {
  ref: 'EnhancedImageScanFindingList',
})

export type EnhancedImageScanFindingList = Static<typeof EnhancedImageScanFindingListSchema>

export const ImageScanFindingsSchema = Type.Object(
  {
    imageScanCompletedAt: Type.Optional(
      Type.Intersect([
        ScanTimestampSchema,
        Type.Any({ description: 'The time of the last completed image scan.' }),
      ]),
    ),
    vulnerabilitySourceUpdatedAt: Type.Optional(
      Type.Intersect([
        VulnerabilitySourceUpdateTimestampSchema,
        Type.Any({ description: 'The time when the vulnerability data was last scanned.' }),
      ]),
    ),
    findingSeverityCounts: Type.Optional(
      Type.Intersect([
        FindingSeverityCountsSchema,
        Type.Any({ description: 'The image vulnerability counts, sorted by severity.' }),
      ]),
    ),
    findings: Type.Optional(
      Type.Intersect([
        ImageScanFindingListSchema,
        Type.Any({ description: 'The findings from the image scan.' }),
      ]),
    ),
    enhancedFindings: Type.Optional(
      Type.Intersect([
        EnhancedImageScanFindingListSchema,
        Type.Any({
          description: 'Details about the enhanced scan findings from Amazon Inspector.',
        }),
      ]),
    ),
  },
  { ref: 'ImageScanFindings', description: 'The details of an image scan.' },
)

export type ImageScanFindings = Static<typeof ImageScanFindingsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeImageScanFindingsResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    imageId: Type.Optional(ImageIdentifierSchema),
    imageScanStatus: Type.Optional(
      Type.Intersect([
        ImageScanStatusSchema,
        Type.Any({ description: 'The current state of the scan.' }),
      ]),
    ),
    imageScanFindings: Type.Optional(
      Type.Intersect([
        ImageScanFindingsSchema,
        Type.Any({ description: 'The information contained in the image scan findings.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeImageScanFindings</code> request. When the results of a <code>DescribeImageScanFindings</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImageScanFindingsResponse' },
)

export type DescribeImageScanFindingsResponse = Static<
  typeof DescribeImageScanFindingsResponseSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeImageScanFindingsRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe the image scan findings for. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The repository for the image for which to describe the scan findings.',
      }),
    ]),
    imageId: ImageIdentifierSchema,
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value returned from a previous paginated <code>DescribeImageScanFindings</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of image scan results returned by <code>DescribeImageScanFindings</code> in paginated output. When this parameter is used, <code>DescribeImageScanFindings</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeImageScanFindings</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeImageScanFindings</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImageScanFindingsRequest' },
)

export type DescribeImageScanFindingsRequest = Static<typeof DescribeImageScanFindingsRequestSchema>

export const ScanNotFoundExceptionSchema = Type.Any({ ref: 'ScanNotFoundException' })

export type ScanNotFoundException = Static<typeof ScanNotFoundExceptionSchema>

export const ImageTagListSchema = Type.Array(ImageTagSchema, { ref: 'ImageTagList' })

export type ImageTagList = Static<typeof ImageTagListSchema>

export const ImageSizeInBytesSchema = Type.Integer({ ref: 'ImageSizeInBytes' })

export type ImageSizeInBytes = Static<typeof ImageSizeInBytesSchema>

export const PushTimestampSchema = Type.String({ ref: 'PushTimestamp', format: 'date-time' })

export type PushTimestamp = Static<typeof PushTimestampSchema>

export const ImageScanFindingsSummarySchema = Type.Object(
  {
    imageScanCompletedAt: Type.Optional(
      Type.Intersect([
        ScanTimestampSchema,
        Type.Any({ description: 'The time of the last completed image scan.' }),
      ]),
    ),
    vulnerabilitySourceUpdatedAt: Type.Optional(
      Type.Intersect([
        VulnerabilitySourceUpdateTimestampSchema,
        Type.Any({ description: 'The time when the vulnerability data was last scanned.' }),
      ]),
    ),
    findingSeverityCounts: Type.Optional(
      Type.Intersect([
        FindingSeverityCountsSchema,
        Type.Any({ description: 'The image vulnerability counts, sorted by severity.' }),
      ]),
    ),
  },
  { ref: 'ImageScanFindingsSummary', description: 'A summary of the last completed image scan.' },
)

export type ImageScanFindingsSummary = Static<typeof ImageScanFindingsSummarySchema>

export const RecordedPullTimestampSchema = Type.String({
  ref: 'RecordedPullTimestamp',
  format: 'date-time',
})

export type RecordedPullTimestamp = Static<typeof RecordedPullTimestampSchema>

export const ImageDetailSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry to which this image belongs.',
        }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository to which this image belongs.' }),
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
        Type.Any({ description: 'The list of tags associated with this image.' }),
      ]),
    ),
    imageSizeInBytes: Type.Optional(
      Type.Intersect([
        ImageSizeInBytesSchema,
        Type.Any({
          description:
            '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this will be the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it may return a larger image size than the image sizes returned by <a>DescribeImages</a>.</p> </note>',
        }),
      ]),
    ),
    imagePushedAt: Type.Optional(
      Type.Intersect([
        PushTimestampSchema,
        Type.Any({
          description:
            'The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository. ',
        }),
      ]),
    ),
    imageScanStatus: Type.Optional(
      Type.Intersect([
        ImageScanStatusSchema,
        Type.Any({ description: 'The current state of the scan.' }),
      ]),
    ),
    imageScanFindingsSummary: Type.Optional(
      Type.Intersect([
        ImageScanFindingsSummarySchema,
        Type.Any({ description: 'A summary of the last completed image scan.' }),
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
    lastRecordedPullTime: Type.Optional(
      Type.Intersect([
        RecordedPullTimestampSchema,
        Type.Any({
          description:
            '<p>The date and time, expressed in standard JavaScript date format, when Amazon ECR recorded the last image pull.</p> <note> <p>Amazon ECR refreshes the last image pull timestamp at least once every 24 hours. For example, if you pull an image once a day then the <code>lastRecordedPullTime</code> timestamp will indicate the exact time that the image was last pulled. However, if you pull an image once an hour, because Amazon ECR refreshes the <code>lastRecordedPullTime</code> timestamp at least once every 24 hours, the result may not be the exact time that the image was last pulled.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ImageDetail',
    description: 'An object that describes an image returned by a <a>DescribeImages</a> operation.',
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
            'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImagesResponse' },
)

export type DescribeImagesResponse = Static<typeof DescribeImagesResponseSchema>

export const TagStatusSchema = Type.Union(
  [Type.Literal('TAGGED'), Type.Literal('UNTAGGED'), Type.Literal('ANY')],
  { ref: 'TagStatus' },
)

export type TagStatus = Static<typeof TagStatusSchema>

export const DescribeImagesFilterSchema = Type.Object(
  {
    tagStatus: Type.Optional(
      Type.Intersect([
        TagStatusSchema,
        Type.Any({
          description:
            'The tag status with which to filter your <a>DescribeImages</a> results. You can filter results based on whether they are <code>TAGGED</code> or <code>UNTAGGED</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeImagesFilter',
    description: 'An object representing a filter on a <a>DescribeImages</a> operation.',
  },
)

export type DescribeImagesFilter = Static<typeof DescribeImagesFilterSchema>

export const DescribeImagesRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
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
            'The <code>nextToken</code> value returned from a previous paginated <code>DescribeImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return. This option cannot be used when you specify images with <code>imageIds</code>.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of repository results returned by <code>DescribeImages</code> in paginated output. When this parameter is used, <code>DescribeImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. This option cannot be used when you specify images with <code>imageIds</code>.',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        DescribeImagesFilterSchema,
        Type.Any({
          description:
            'The filter key and value with which to filter your <code>DescribeImages</code> results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImagesRequest' },
)

export type DescribeImagesRequest = Static<typeof DescribeImagesRequestSchema>

export const PullThroughCacheRuleSchema = Type.Object(
  {
    ecrRepositoryPrefix: Type.Optional(
      Type.Intersect([
        PullThroughCacheRuleRepositoryPrefixSchema,
        Type.Any({
          description:
            'The Amazon ECR repository prefix associated with the pull through cache rule.',
        }),
      ]),
    ),
    upstreamRegistryUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'The upstream registry URL associated with the pull through cache rule.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreationTimestampSchema,
        Type.Any({ description: 'The date and time the pull through cache was created.' }),
      ]),
    ),
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry the pull through cache rule is associated with.',
        }),
      ]),
    ),
  },
  { ref: 'PullThroughCacheRule', description: 'The details of a pull through cache rule.' },
)

export type PullThroughCacheRule = Static<typeof PullThroughCacheRuleSchema>

export const PullThroughCacheRuleListSchema = Type.Array(PullThroughCacheRuleSchema, {
  ref: 'PullThroughCacheRuleList',
})

export type PullThroughCacheRuleList = Static<typeof PullThroughCacheRuleListSchema>

export const DescribePullThroughCacheRulesResponseSchema = Type.Object(
  {
    pullThroughCacheRules: Type.Optional(
      Type.Intersect([
        PullThroughCacheRuleListSchema,
        Type.Any({ description: 'The details of the pull through cache rules.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribePullThroughCacheRulesRequest</code> request. When the results of a <code>DescribePullThroughCacheRulesRequest</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePullThroughCacheRulesResponse' },
)

export type DescribePullThroughCacheRulesResponse = Static<
  typeof DescribePullThroughCacheRulesResponseSchema
>

export const PullThroughCacheRuleRepositoryPrefixListSchema = Type.Array(
  PullThroughCacheRuleRepositoryPrefixSchema,
  { ref: 'PullThroughCacheRuleRepositoryPrefixList', minItems: 1, maxItems: 100 },
)

export type PullThroughCacheRuleRepositoryPrefixList = Static<
  typeof PullThroughCacheRuleRepositoryPrefixListSchema
>

export const DescribePullThroughCacheRulesRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    ecrRepositoryPrefixes: Type.Optional(
      Type.Intersect([
        PullThroughCacheRuleRepositoryPrefixListSchema,
        Type.Any({
          description:
            'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value returned from a previous paginated <code>DescribePullThroughCacheRulesRequest</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of pull through cache rules returned by <code>DescribePullThroughCacheRulesRequest</code> in paginated output. When this parameter is used, <code>DescribePullThroughCacheRulesRequest</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribePullThroughCacheRulesRequest</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribePullThroughCacheRulesRequest</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePullThroughCacheRulesRequest' },
)

export type DescribePullThroughCacheRulesRequest = Static<
  typeof DescribePullThroughCacheRulesRequestSchema
>

export const ReplicationDestinationSchema = Type.Object(
  {
    region: Type.Intersect([
      RegionSchema,
      Type.Any({ description: 'The Region to replicate to.' }),
    ]),
    registryId: Type.Intersect([
      RegistryIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services account ID of the Amazon ECR private registry to replicate to. When configuring cross-Region replication within your own registry, specify your own account ID.',
      }),
    ]),
  },
  {
    ref: 'ReplicationDestination',
    description: 'An array of objects representing the destination for a replication rule.',
  },
)

export type ReplicationDestination = Static<typeof ReplicationDestinationSchema>

export const ReplicationDestinationListSchema = Type.Array(ReplicationDestinationSchema, {
  ref: 'ReplicationDestinationList',
  minItems: 0,
  maxItems: 25,
})

export type ReplicationDestinationList = Static<typeof ReplicationDestinationListSchema>

export const RepositoryFilterValueSchema = Type.String({
  ref: 'RepositoryFilterValue',
  pattern: '^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$',
  minLength: 2,
  maxLength: 256,
})

export type RepositoryFilterValue = Static<typeof RepositoryFilterValueSchema>

export const RepositoryFilterTypeSchema = Type.Literal('PREFIX_MATCH', {
  ref: 'RepositoryFilterType',
})

export type RepositoryFilterType = Static<typeof RepositoryFilterTypeSchema>

export const RepositoryFilterSchema = Type.Object(
  {
    filter: Type.Intersect([
      RepositoryFilterValueSchema,
      Type.Any({
        description:
          'The repository filter details. When the <code>PREFIX_MATCH</code> filter type is specified, this value is required and should be the repository name prefix to configure replication for.',
      }),
    ]),
    filterType: Type.Intersect([
      RepositoryFilterTypeSchema,
      Type.Any({
        description:
          'The repository filter type. The only supported value is <code>PREFIX_MATCH</code>, which is a repository name prefix specified with the <code>filter</code> parameter.',
      }),
    ]),
  },
  {
    ref: 'RepositoryFilter',
    description:
      'The filter settings used with image replication. Specifying a repository filter to a replication rule provides a method for controlling which repositories in a private registry are replicated. If no repository filter is specified, all images in the repository are replicated.',
  },
)

export type RepositoryFilter = Static<typeof RepositoryFilterSchema>

export const RepositoryFilterListSchema = Type.Array(RepositoryFilterSchema, {
  ref: 'RepositoryFilterList',
  minItems: 1,
  maxItems: 100,
})

export type RepositoryFilterList = Static<typeof RepositoryFilterListSchema>

export const ReplicationRuleSchema = Type.Object(
  {
    destinations: Type.Intersect([
      ReplicationDestinationListSchema,
      Type.Any({
        description: 'An array of objects representing the destination for a replication rule.',
      }),
    ]),
    repositoryFilters: Type.Optional(
      Type.Intersect([
        RepositoryFilterListSchema,
        Type.Any({
          description:
            'An array of objects representing the filters for a replication rule. Specifying a repository filter for a replication rule provides a method for controlling which repositories in a private registry are replicated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationRule',
    description:
      'An array of objects representing the replication destinations and repository filters for a replication configuration.',
  },
)

export type ReplicationRule = Static<typeof ReplicationRuleSchema>

export const ReplicationRuleListSchema = Type.Array(ReplicationRuleSchema, {
  ref: 'ReplicationRuleList',
  minItems: 0,
  maxItems: 10,
})

export type ReplicationRuleList = Static<typeof ReplicationRuleListSchema>

export const ReplicationConfigurationSchema = Type.Object(
  {
    rules: Type.Intersect([
      ReplicationRuleListSchema,
      Type.Any({
        description:
          'An array of objects representing the replication destinations and repository filters for a replication configuration.',
      }),
    ]),
  },
  { ref: 'ReplicationConfiguration', description: 'The replication configuration for a registry.' },
)

export type ReplicationConfiguration = Static<typeof ReplicationConfigurationSchema>

export const DescribeRegistryResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([RegistryIdSchema, Type.Any({ description: 'The ID of the registry.' })]),
    ),
    replicationConfiguration: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationSchema,
        Type.Any({ description: 'The replication configuration for the registry.' }),
      ]),
    ),
  },
  { ref: 'DescribeRegistryResponse' },
)

export type DescribeRegistryResponse = Static<typeof DescribeRegistryResponseSchema>

export const DescribeRegistryRequestSchema = Type.Object({}, { ref: 'DescribeRegistryRequest' })

export type DescribeRegistryRequest = Static<typeof DescribeRegistryRequestSchema>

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
            'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. When the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeRepositoriesResponse',
    examples: [
      {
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
    ],
  },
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
            'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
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
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return. This option cannot be used when you specify repositories with <code>repositoryNames</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of repository results returned by <code>DescribeRepositories</code> in paginated output. When this parameter is used, <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeRepositories</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeRepositories</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. This option cannot be used when you specify repositories with <code>repositoryNames</code>.',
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

export const ProxyEndpointSchema = Type.String({ ref: 'ProxyEndpoint' })

export type ProxyEndpoint = Static<typeof ProxyEndpointSchema>

export const AuthorizationDataSchema = Type.Object(
  {
    authorizationToken: Type.Optional(
      Type.Intersect([
        Base64Schema,
        Type.Any({
          description:
            'A base64-encoded string that contains authorization data for the specified Amazon ECR registry. When the string is decoded, it is presented in the format <code>user:password</code> for private registry authentication using <code>docker login</code>.',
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
    proxyEndpoint: Type.Optional(
      Type.Intersect([
        ProxyEndpointSchema,
        Type.Any({
          description:
            'The registry URL to use for this authorization token in a <code>docker login</code> command. The Amazon ECR registry URL format is <code>https://aws_account_id.dkr.ecr.region.amazonaws.com</code>. For example, <code>https://012345678910.dkr.ecr.us-east-1.amazonaws.com</code>.. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AuthorizationData',
    description: 'An object representing authorization data for an Amazon ECR registry.',
  },
)

export type AuthorizationData = Static<typeof AuthorizationDataSchema>

export const AuthorizationDataListSchema = Type.Array(AuthorizationDataSchema, {
  ref: 'AuthorizationDataList',
})

export type AuthorizationDataList = Static<typeof AuthorizationDataListSchema>

export const GetAuthorizationTokenResponseSchema = Type.Object(
  {
    authorizationData: Type.Optional(
      Type.Intersect([
        AuthorizationDataListSchema,
        Type.Any({
          description:
            'A list of authorization token data objects that correspond to the <code>registryIds</code> values in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetAuthorizationTokenResponse',
    examples: [
      {
        authorizationData: [
          {
            authorizationToken: 'QVdTOkN...',
            expiresAt: '1470951892432',
            proxyEndpoint: 'https://012345678901.dkr.ecr.us-west-2.amazonaws.com',
          },
        ],
      },
    ],
  },
)

export type GetAuthorizationTokenResponse = Static<typeof GetAuthorizationTokenResponseSchema>

export const GetAuthorizationTokenRegistryIdListSchema = Type.Array(RegistryIdSchema, {
  ref: 'GetAuthorizationTokenRegistryIdList',
  minItems: 1,
  maxItems: 10,
})

export type GetAuthorizationTokenRegistryIdList = Static<
  typeof GetAuthorizationTokenRegistryIdListSchema
>

export const GetAuthorizationTokenRequestSchema = Type.Object(
  {
    registryIds: Type.Optional(
      Type.Intersect([
        GetAuthorizationTokenRegistryIdListSchema,
        Type.Any({
          description:
            "A list of Amazon Web Services account IDs that are associated with the registries for which to get AuthorizationData objects. If you do not specify a registry, the default registry is assumed.This field is deprecated. The returned authorization token can be used to access any Amazon ECR registry that the IAM principal has access to, specifying a registry ID doesn't change the permissions scope of the authorization token.",
          deprecated: true,
        }),
      ]),
    ),
  },
  { ref: 'GetAuthorizationTokenRequest' },
)

export type GetAuthorizationTokenRequest = Static<typeof GetAuthorizationTokenRequestSchema>

export const GetDownloadUrlForLayerResponseSchema = Type.Object(
  {
    downloadUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: 'The pre-signed Amazon S3 download URL for the requested layer.' }),
      ]),
    ),
    layerDigest: Type.Optional(
      Type.Intersect([
        LayerDigestSchema,
        Type.Any({ description: 'The digest of the image layer to download.' }),
      ]),
    ),
  },
  { ref: 'GetDownloadUrlForLayerResponse' },
)

export type GetDownloadUrlForLayerResponse = Static<typeof GetDownloadUrlForLayerResponseSchema>

export const GetDownloadUrlForLayerRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the image layer to download. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name of the repository that is associated with the image layer to download.',
      }),
    ]),
    layerDigest: Type.Intersect([
      LayerDigestSchema,
      Type.Any({ description: 'The digest of the image layer to download.' }),
    ]),
  },
  { ref: 'GetDownloadUrlForLayerRequest' },
)

export type GetDownloadUrlForLayerRequest = Static<typeof GetDownloadUrlForLayerRequestSchema>

export const LayersNotFoundExceptionSchema = Type.Any({ ref: 'LayersNotFoundException' })

export type LayersNotFoundException = Static<typeof LayersNotFoundExceptionSchema>

export const LayerInaccessibleExceptionSchema = Type.Any({ ref: 'LayerInaccessibleException' })

export type LayerInaccessibleException = Static<typeof LayerInaccessibleExceptionSchema>

export const GetLifecyclePolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    lifecyclePolicyText: Type.Optional(
      Type.Intersect([
        LifecyclePolicyTextSchema,
        Type.Any({ description: 'The JSON lifecycle policy text.' }),
      ]),
    ),
    lastEvaluatedAt: Type.Optional(
      Type.Intersect([
        EvaluationTimestampSchema,
        Type.Any({
          description: 'The time stamp of the last time that the lifecycle policy was run.',
        }),
      ]),
    ),
  },
  { ref: 'GetLifecyclePolicyResponse' },
)

export type GetLifecyclePolicyResponse = Static<typeof GetLifecyclePolicyResponseSchema>

export const GetLifecyclePolicyRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository.' }),
    ]),
  },
  { ref: 'GetLifecyclePolicyRequest' },
)

export type GetLifecyclePolicyRequest = Static<typeof GetLifecyclePolicyRequestSchema>

export const LifecyclePolicyPreviewStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETE'),
    Type.Literal('EXPIRED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'LifecyclePolicyPreviewStatus' },
)

export type LifecyclePolicyPreviewStatus = Static<typeof LifecyclePolicyPreviewStatusSchema>

export const ImageActionTypeSchema = Type.Literal('EXPIRE', { ref: 'ImageActionType' })

export type ImageActionType = Static<typeof ImageActionTypeSchema>

export const LifecyclePolicyRuleActionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        ImageActionTypeSchema,
        Type.Any({ description: 'The type of action to be taken.' }),
      ]),
    ),
  },
  { ref: 'LifecyclePolicyRuleAction', description: 'The type of action to be taken.' },
)

export type LifecyclePolicyRuleAction = Static<typeof LifecyclePolicyRuleActionSchema>

export const LifecyclePolicyRulePrioritySchema = Type.Integer({
  ref: 'LifecyclePolicyRulePriority',
  minimum: 1,
})

export type LifecyclePolicyRulePriority = Static<typeof LifecyclePolicyRulePrioritySchema>

export const LifecyclePolicyPreviewResultSchema = Type.Object(
  {
    imageTags: Type.Optional(
      Type.Intersect([
        ImageTagListSchema,
        Type.Any({ description: 'The list of tags associated with this image.' }),
      ]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({ description: 'The <code>sha256</code> digest of the image manifest.' }),
      ]),
    ),
    imagePushedAt: Type.Optional(
      Type.Intersect([
        PushTimestampSchema,
        Type.Any({
          description:
            'The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository.',
        }),
      ]),
    ),
    action: Type.Optional(
      Type.Intersect([
        LifecyclePolicyRuleActionSchema,
        Type.Any({ description: 'The type of action to be taken.' }),
      ]),
    ),
    appliedRulePriority: Type.Optional(
      Type.Intersect([
        LifecyclePolicyRulePrioritySchema,
        Type.Any({ description: 'The priority of the applied rule.' }),
      ]),
    ),
  },
  {
    ref: 'LifecyclePolicyPreviewResult',
    description: 'The result of the lifecycle policy preview.',
  },
)

export type LifecyclePolicyPreviewResult = Static<typeof LifecyclePolicyPreviewResultSchema>

export const LifecyclePolicyPreviewResultListSchema = Type.Array(
  LifecyclePolicyPreviewResultSchema,
  { ref: 'LifecyclePolicyPreviewResultList' },
)

export type LifecyclePolicyPreviewResultList = Static<typeof LifecyclePolicyPreviewResultListSchema>

export const ImageCountSchema = Type.Integer({ ref: 'ImageCount', minimum: 0 })

export type ImageCount = Static<typeof ImageCountSchema>

export const LifecyclePolicyPreviewSummarySchema = Type.Object(
  {
    expiringImageTotalCount: Type.Optional(
      Type.Intersect([
        ImageCountSchema,
        Type.Any({ description: 'The number of expiring images.' }),
      ]),
    ),
  },
  {
    ref: 'LifecyclePolicyPreviewSummary',
    description: 'The summary of the lifecycle policy preview request.',
  },
)

export type LifecyclePolicyPreviewSummary = Static<typeof LifecyclePolicyPreviewSummarySchema>

export const GetLifecyclePolicyPreviewResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    lifecyclePolicyText: Type.Optional(
      Type.Intersect([
        LifecyclePolicyTextSchema,
        Type.Any({ description: 'The JSON lifecycle policy text.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        LifecyclePolicyPreviewStatusSchema,
        Type.Any({ description: 'The status of the lifecycle policy preview request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>GetLifecyclePolicyPreview</code> request. When the results of a <code>GetLifecyclePolicyPreview</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
    previewResults: Type.Optional(
      Type.Intersect([
        LifecyclePolicyPreviewResultListSchema,
        Type.Any({ description: 'The results of the lifecycle policy preview request.' }),
      ]),
    ),
    summary: Type.Optional(
      Type.Intersect([
        LifecyclePolicyPreviewSummarySchema,
        Type.Any({ description: 'The list of images that is returned as a result of the action.' }),
      ]),
    ),
  },
  { ref: 'GetLifecyclePolicyPreviewResponse' },
)

export type GetLifecyclePolicyPreviewResponse = Static<
  typeof GetLifecyclePolicyPreviewResponseSchema
>

export const LifecyclePreviewMaxResultsSchema = Type.Integer({
  ref: 'LifecyclePreviewMaxResults',
  minimum: 1,
  maximum: 100,
})

export type LifecyclePreviewMaxResults = Static<typeof LifecyclePreviewMaxResultsSchema>

export const LifecyclePolicyPreviewFilterSchema = Type.Object(
  {
    tagStatus: Type.Optional(
      Type.Intersect([TagStatusSchema, Type.Any({ description: 'The tag status of the image.' })]),
    ),
  },
  {
    ref: 'LifecyclePolicyPreviewFilter',
    description: 'The filter for the lifecycle policy preview.',
  },
)

export type LifecyclePolicyPreviewFilter = Static<typeof LifecyclePolicyPreviewFilterSchema>

export const GetLifecyclePolicyPreviewRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository.' }),
    ]),
    imageIds: Type.Optional(
      Type.Intersect([
        ImageIdentifierListSchema,
        Type.Any({ description: 'The list of imageIDs to be included.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value returned from a previous paginated&#x2028; <code>GetLifecyclePolicyPreviewRequest</code> request where <code>maxResults</code> was used and the&#x2028; results exceeded the value of that parameter. Pagination continues from the end of the&#x2028; previous results that returned the <code>nextToken</code> value. This value is&#x2028; <code>null</code> when there are no more results to return. This option cannot be used when you specify images with <code>imageIds</code>.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        LifecyclePreviewMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of repository results returned by <code>GetLifecyclePolicyPreviewRequest</code> in&#x2028; paginated output. When this parameter is used, <code>GetLifecyclePolicyPreviewRequest</code> only returns&#x2028; <code>maxResults</code> results in a single page along with a <code>nextToken</code>&#x2028; response element. The remaining results of the initial request can be seen by sending&#x2028; another <code>GetLifecyclePolicyPreviewRequest</code> request with the returned <code>nextToken</code>&#x2028; value. This value can be between 1 and 1000. If this&#x2028; parameter is not used, then <code>GetLifecyclePolicyPreviewRequest</code> returns up to&#x2028; 100 results and a <code>nextToken</code> value, if&#x2028; applicable. This option cannot be used when you specify images with <code>imageIds</code>.',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        LifecyclePolicyPreviewFilterSchema,
        Type.Any({
          description:
            'An optional parameter that filters results based on image tag status and all tags, if tagged.',
        }),
      ]),
    ),
  },
  { ref: 'GetLifecyclePolicyPreviewRequest' },
)

export type GetLifecyclePolicyPreviewRequest = Static<typeof GetLifecyclePolicyPreviewRequestSchema>

export const LifecyclePolicyPreviewNotFoundExceptionSchema = Type.Any({
  ref: 'LifecyclePolicyPreviewNotFoundException',
})

export type LifecyclePolicyPreviewNotFoundException = Static<
  typeof LifecyclePolicyPreviewNotFoundExceptionSchema
>

export const GetRegistryPolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([RegistryIdSchema, Type.Any({ description: 'The ID of the registry.' })]),
    ),
    policyText: Type.Optional(
      Type.Intersect([
        RegistryPolicyTextSchema,
        Type.Any({ description: 'The JSON text of the permissions policy for a registry.' }),
      ]),
    ),
  },
  { ref: 'GetRegistryPolicyResponse' },
)

export type GetRegistryPolicyResponse = Static<typeof GetRegistryPolicyResponseSchema>

export const GetRegistryPolicyRequestSchema = Type.Object({}, { ref: 'GetRegistryPolicyRequest' })

export type GetRegistryPolicyRequest = Static<typeof GetRegistryPolicyRequestSchema>

export const ScanTypeSchema = Type.Union([Type.Literal('BASIC'), Type.Literal('ENHANCED')], {
  ref: 'ScanType',
})

export type ScanType = Static<typeof ScanTypeSchema>

export const RegistryScanningRuleSchema = Type.Object(
  {
    scanFrequency: Type.Intersect([
      ScanFrequencySchema,
      Type.Any({
        description:
          'The frequency that scans are performed at for a private registry. When the <code>ENHANCED</code> scan type is specified, the supported scan frequencies are <code>CONTINUOUS_SCAN</code> and <code>SCAN_ON_PUSH</code>. When the <code>BASIC</code> scan type is specified, the <code>SCAN_ON_PUSH</code> and <code>MANUAL</code> scan frequencies are supported.',
      }),
    ]),
    repositoryFilters: Type.Intersect([
      ScanningRepositoryFilterListSchema,
      Type.Any({
        description:
          'The repository filters associated with the scanning configuration for a private registry.',
      }),
    ]),
  },
  {
    ref: 'RegistryScanningRule',
    description: 'The details of a scanning rule for a private registry.',
  },
)

export type RegistryScanningRule = Static<typeof RegistryScanningRuleSchema>

export const RegistryScanningRuleListSchema = Type.Array(RegistryScanningRuleSchema, {
  ref: 'RegistryScanningRuleList',
  minItems: 0,
  maxItems: 2,
})

export type RegistryScanningRuleList = Static<typeof RegistryScanningRuleListSchema>

export const RegistryScanningConfigurationSchema = Type.Object(
  {
    scanType: Type.Optional(
      Type.Intersect([
        ScanTypeSchema,
        Type.Any({ description: 'The type of scanning configured for the registry.' }),
      ]),
    ),
    rules: Type.Optional(
      Type.Intersect([
        RegistryScanningRuleListSchema,
        Type.Any({ description: 'The scanning rules associated with the registry.' }),
      ]),
    ),
  },
  {
    ref: 'RegistryScanningConfiguration',
    description: 'The scanning configuration for a private registry.',
  },
)

export type RegistryScanningConfiguration = Static<typeof RegistryScanningConfigurationSchema>

export const GetRegistryScanningConfigurationResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([RegistryIdSchema, Type.Any({ description: 'The ID of the registry.' })]),
    ),
    scanningConfiguration: Type.Optional(
      Type.Intersect([
        RegistryScanningConfigurationSchema,
        Type.Any({ description: 'The scanning configuration for the registry.' }),
      ]),
    ),
  },
  { ref: 'GetRegistryScanningConfigurationResponse' },
)

export type GetRegistryScanningConfigurationResponse = Static<
  typeof GetRegistryScanningConfigurationResponseSchema
>

export const GetRegistryScanningConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetRegistryScanningConfigurationRequest' },
)

export type GetRegistryScanningConfigurationRequest = Static<
  typeof GetRegistryScanningConfigurationRequestSchema
>

export const GetRepositoryPolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    policyText: Type.Optional(
      Type.Intersect([
        RepositoryPolicyTextSchema,
        Type.Any({
          description: 'The JSON repository policy text associated with the repository.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetRepositoryPolicyResponse',
    examples: [
      {
        policyText:
          '{\n  "Version" : "2008-10-17",\n  "Statement" : [ {\n    "Sid" : "new statement",\n    "Effect" : "Allow",\n    "Principal" : {\n     "AWS" : "arn:aws:iam::012345678901:role/CodeDeployDemo"\n    },\n"Action" : [ "ecr:GetDownloadUrlForLayer", "ecr:BatchGetImage", "ecr:BatchCheckLayerAvailability" ]\n } ]\n}',
        registryId: 12345678901,
        repositoryName: 'ubuntu',
      },
    ],
  },
)

export type GetRepositoryPolicyResponse = Static<typeof GetRepositoryPolicyResponseSchema>

export const GetRepositoryPolicyRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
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
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry to which you intend to upload layers. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to which you intend to upload layers.' }),
    ]),
  },
  { ref: 'InitiateLayerUploadRequest' },
)

export type InitiateLayerUploadRequest = Static<typeof InitiateLayerUploadRequestSchema>

export const ListImagesResponseSchema = Type.Object(
  {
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
            'The <code>nextToken</code> value to include in a future <code>ListImages</code> request. When the results of a <code>ListImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListImagesResponse',
    examples: [
      {
        imageIds: [
          {
            imageDigest: 'sha256:764f63476bdff6d83a09ba2a818f0d35757063724a9ac3ba5019c56f74ebf42a',
            imageTag: 'precise',
          },
        ],
      },
    ],
  },
)

export type ListImagesResponse = Static<typeof ListImagesResponseSchema>

export const ListImagesFilterSchema = Type.Object(
  {
    tagStatus: Type.Optional(
      Type.Intersect([
        TagStatusSchema,
        Type.Any({
          description:
            'The tag status with which to filter your <a>ListImages</a> results. You can filter results based on whether they are <code>TAGGED</code> or <code>UNTAGGED</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListImagesFilter',
    description: 'An object representing a filter on a <a>ListImages</a> operation.',
  },
)

export type ListImagesFilter = Static<typeof ListImagesFilterSchema>

export const ListImagesRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to list images. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository with image IDs to be listed.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>ListImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of image results returned by <code>ListImages</code> in paginated output. When this parameter is used, <code>ListImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        ListImagesFilterSchema,
        Type.Any({
          description:
            'The filter key and value with which to filter your <code>ListImages</code> results.',
        }),
      ]),
    ),
  },
  { ref: 'ListImagesRequest' },
)

export type ListImagesRequest = Static<typeof ListImagesRequestSchema>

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
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the only supported resource is an Amazon ECR repository.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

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
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to put the image. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository in which to put the image.' }),
    ]),
    imageManifest: Type.Intersect([
      ImageManifestSchema,
      Type.Any({ description: 'The image manifest corresponding to the image to be uploaded.' }),
    ]),
    imageManifestMediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({
          description:
            'The media type of the image manifest. If you push an image manifest that does not contain the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code> in the request.',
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
          description: 'The image digest of the image manifest corresponding to the image.',
        }),
      ]),
    ),
  },
  { ref: 'PutImageRequest' },
)

export type PutImageRequest = Static<typeof PutImageRequestSchema>

export const ImageAlreadyExistsExceptionSchema = Type.Any({ ref: 'ImageAlreadyExistsException' })

export type ImageAlreadyExistsException = Static<typeof ImageAlreadyExistsExceptionSchema>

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

export const PutImageScanningConfigurationResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    imageScanningConfiguration: Type.Optional(
      Type.Intersect([
        ImageScanningConfigurationSchema,
        Type.Any({ description: 'The image scanning configuration setting for the repository.' }),
      ]),
    ),
  },
  { ref: 'PutImageScanningConfigurationResponse' },
)

export type PutImageScanningConfigurationResponse = Static<
  typeof PutImageScanningConfigurationResponseSchema
>

export const PutImageScanningConfigurationRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to update the image scanning configuration setting. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name of the repository in which to update the image scanning configuration setting.',
      }),
    ]),
    imageScanningConfiguration: Type.Intersect([
      ImageScanningConfigurationSchema,
      Type.Any({
        description:
          'The image scanning configuration for the repository. This setting determines whether images are scanned for known vulnerabilities after being pushed to the repository.',
      }),
    ]),
  },
  { ref: 'PutImageScanningConfigurationRequest' },
)

export type PutImageScanningConfigurationRequest = Static<
  typeof PutImageScanningConfigurationRequestSchema
>

export const PutImageTagMutabilityResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    imageTagMutability: Type.Optional(
      Type.Intersect([
        ImageTagMutabilitySchema,
        Type.Any({ description: 'The image tag mutability setting for the repository.' }),
      ]),
    ),
  },
  { ref: 'PutImageTagMutabilityResponse' },
)

export type PutImageTagMutabilityResponse = Static<typeof PutImageTagMutabilityResponseSchema>

export const PutImageTagMutabilityRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to update the image tag mutability settings. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name of the repository in which to update the image tag mutability settings.',
      }),
    ]),
    imageTagMutability: Type.Intersect([
      ImageTagMutabilitySchema,
      Type.Any({
        description:
          'The tag mutability setting for the repository. If <code>MUTABLE</code> is specified, image tags can be overwritten. If <code>IMMUTABLE</code> is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.',
      }),
    ]),
  },
  { ref: 'PutImageTagMutabilityRequest' },
)

export type PutImageTagMutabilityRequest = Static<typeof PutImageTagMutabilityRequestSchema>

export const PutLifecyclePolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    lifecyclePolicyText: Type.Optional(
      Type.Intersect([
        LifecyclePolicyTextSchema,
        Type.Any({ description: 'The JSON repository policy text.' }),
      ]),
    ),
  },
  { ref: 'PutLifecyclePolicyResponse' },
)

export type PutLifecyclePolicyResponse = Static<typeof PutLifecyclePolicyResponseSchema>

export const PutLifecyclePolicyRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do&#x2028; not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to receive the policy.' }),
    ]),
    lifecyclePolicyText: Type.Intersect([
      LifecyclePolicyTextSchema,
      Type.Any({ description: 'The JSON repository policy text to apply to the repository.' }),
    ]),
  },
  { ref: 'PutLifecyclePolicyRequest' },
)

export type PutLifecyclePolicyRequest = Static<typeof PutLifecyclePolicyRequestSchema>

export const PutRegistryPolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([RegistryIdSchema, Type.Any({ description: 'The registry ID.' })]),
    ),
    policyText: Type.Optional(
      Type.Intersect([
        RegistryPolicyTextSchema,
        Type.Any({ description: 'The JSON policy text for your registry.' }),
      ]),
    ),
  },
  { ref: 'PutRegistryPolicyResponse' },
)

export type PutRegistryPolicyResponse = Static<typeof PutRegistryPolicyResponseSchema>

export const PutRegistryPolicyRequestSchema = Type.Object(
  {
    policyText: Type.Intersect([
      RegistryPolicyTextSchema,
      Type.Any({
        description:
          'The JSON policy text to apply to your registry. The policy text follows the same format as IAM policy text. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html">Registry permissions</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      }),
    ]),
  },
  { ref: 'PutRegistryPolicyRequest' },
)

export type PutRegistryPolicyRequest = Static<typeof PutRegistryPolicyRequestSchema>

export const PutRegistryScanningConfigurationResponseSchema = Type.Object(
  {
    registryScanningConfiguration: Type.Optional(
      Type.Intersect([
        RegistryScanningConfigurationSchema,
        Type.Any({ description: 'The scanning configuration for your registry.' }),
      ]),
    ),
  },
  { ref: 'PutRegistryScanningConfigurationResponse' },
)

export type PutRegistryScanningConfigurationResponse = Static<
  typeof PutRegistryScanningConfigurationResponseSchema
>

export const PutRegistryScanningConfigurationRequestSchema = Type.Object(
  {
    scanType: Type.Optional(
      Type.Intersect([
        ScanTypeSchema,
        Type.Any({
          description:
            '<p>The scanning type to set for the registry.</p> <p>When a registry scanning configuration is not defined, by default the <code>BASIC</code> scan type is used. When basic scanning is used, you may specify filters to determine which individual repositories, or all repositories, are scanned when new images are pushed to those repositories. Alternatively, you can do manual scans of images with basic scanning.</p> <p>When the <code>ENHANCED</code> scan type is set, Amazon Inspector provides automated vulnerability scanning. You may choose between continuous scanning or scan on push and you may specify filters to determine which individual repositories, or all repositories, are scanned.</p>',
        }),
      ]),
    ),
    rules: Type.Optional(
      Type.Intersect([
        RegistryScanningRuleListSchema,
        Type.Any({
          description:
            'The scanning rules to use for the registry. A scanning rule is used to determine which repository filters are used and at what frequency scanning will occur.',
        }),
      ]),
    ),
  },
  { ref: 'PutRegistryScanningConfigurationRequest' },
)

export type PutRegistryScanningConfigurationRequest = Static<
  typeof PutRegistryScanningConfigurationRequestSchema
>

export const PutReplicationConfigurationResponseSchema = Type.Object(
  {
    replicationConfiguration: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationSchema,
        Type.Any({
          description: 'The contents of the replication configuration for the registry.',
        }),
      ]),
    ),
  },
  { ref: 'PutReplicationConfigurationResponse' },
)

export type PutReplicationConfigurationResponse = Static<
  typeof PutReplicationConfigurationResponseSchema
>

export const PutReplicationConfigurationRequestSchema = Type.Object(
  {
    replicationConfiguration: Type.Intersect([
      ReplicationConfigurationSchema,
      Type.Any({
        description: 'An object representing the replication configuration for a registry.',
      }),
    ]),
  },
  { ref: 'PutReplicationConfigurationRequest' },
)

export type PutReplicationConfigurationRequest = Static<
  typeof PutReplicationConfigurationRequestSchema
>

export const SetRepositoryPolicyResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    policyText: Type.Optional(
      Type.Intersect([
        RepositoryPolicyTextSchema,
        Type.Any({ description: 'The JSON repository policy text applied to the repository.' }),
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
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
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
          'The JSON repository policy text to apply to the repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Amazon ECR repository policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      }),
    ]),
    force: Type.Optional(
      Type.Intersect([
        ForceFlagSchema,
        Type.Any({
          description:
            'If the policy you are attempting to set on a repository policy would prevent you from setting another policy in the future, you must force the <a>SetRepositoryPolicy</a> operation. This is intended to prevent accidental repository lock outs.',
        }),
      ]),
    ),
  },
  { ref: 'SetRepositoryPolicyRequest' },
)

export type SetRepositoryPolicyRequest = Static<typeof SetRepositoryPolicyRequestSchema>

export const StartImageScanResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    imageId: Type.Optional(ImageIdentifierSchema),
    imageScanStatus: Type.Optional(
      Type.Intersect([
        ImageScanStatusSchema,
        Type.Any({ description: 'The current state of the scan.' }),
      ]),
    ),
  },
  { ref: 'StartImageScanResponse' },
)

export type StartImageScanResponse = Static<typeof StartImageScanResponseSchema>

export const StartImageScanRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to start an image scan request. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository that contains the images to scan.' }),
    ]),
    imageId: ImageIdentifierSchema,
  },
  { ref: 'StartImageScanRequest' },
)

export type StartImageScanRequest = Static<typeof StartImageScanRequestSchema>

export const UnsupportedImageTypeExceptionSchema = Type.Any({
  ref: 'UnsupportedImageTypeException',
})

export type UnsupportedImageTypeException = Static<typeof UnsupportedImageTypeExceptionSchema>

export const StartLifecyclePolicyPreviewResponseSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    lifecyclePolicyText: Type.Optional(
      Type.Intersect([
        LifecyclePolicyTextSchema,
        Type.Any({ description: 'The JSON repository policy text.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        LifecyclePolicyPreviewStatusSchema,
        Type.Any({ description: 'The status of the lifecycle policy preview request.' }),
      ]),
    ),
  },
  { ref: 'StartLifecyclePolicyPreviewResponse' },
)

export type StartLifecyclePolicyPreviewResponse = Static<
  typeof StartLifecyclePolicyPreviewResponseSchema
>

export const StartLifecyclePolicyPreviewRequestSchema = Type.Object(
  {
    registryId: Type.Optional(
      Type.Intersect([
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to be evaluated.' }),
    ]),
    lifecyclePolicyText: Type.Optional(
      Type.Intersect([
        LifecyclePolicyTextSchema,
        Type.Any({
          description:
            'The policy to be evaluated against. If you do not specify a policy, the current policy for the repository is used.',
        }),
      ]),
    ),
  },
  { ref: 'StartLifecyclePolicyPreviewRequest' },
)

export type StartLifecyclePolicyPreviewRequest = Static<
  typeof StartLifecyclePolicyPreviewRequestSchema
>

export const LifecyclePolicyPreviewInProgressExceptionSchema = Type.Any({
  ref: 'LifecyclePolicyPreviewInProgressException',
})

export type LifecyclePolicyPreviewInProgressException = Static<
  typeof LifecyclePolicyPreviewInProgressExceptionSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the the resource to which to add tags. Currently, the only supported resource is an Amazon ECR repository.',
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

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource from which to remove tags. Currently, the only supported resource is an Amazon ECR repository.',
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
        Type.Any({ description: 'The registry ID associated with the request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The repository name associated with the request.' }),
      ]),
    ),
    uploadId: Type.Optional(
      Type.Intersect([
        UploadIdSchema,
        Type.Any({ description: 'The upload ID associated with the request.' }),
      ]),
    ),
    lastByteReceived: Type.Optional(
      Type.Intersect([
        PartSizeSchema,
        Type.Any({ description: 'The integer value of the last byte received in the request.' }),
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
        RegistryIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the registry to which you are uploading layer parts. If you do not specify a registry, the default registry is assumed.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository to which you are uploading layer parts.',
      }),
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
