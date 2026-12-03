import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LayerDigestSchema = z.string().regex(/[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+/)

export type LayerDigest = z.infer<typeof LayerDigestSchema>

export const LayerAvailabilitySchema = z.enum(['AVAILABLE', 'UNAVAILABLE'])

export type LayerAvailability = z.infer<typeof LayerAvailabilitySchema>

export const LayerSizeInBytesSchema = z.int()

export type LayerSizeInBytes = z.infer<typeof LayerSizeInBytesSchema>

export const MediaTypeSchema = z.string()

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
  .meta({ description: 'An object representing an Amazon ECR image layer.' })

export type Layer = z.infer<typeof LayerSchema>

export const LayerListSchema = z.array(LayerSchema)

export type LayerList = z.infer<typeof LayerListSchema>

export const BatchedOperationLayerDigestSchema = z.string().min(0).max(1000)

export type BatchedOperationLayerDigest = z.infer<typeof BatchedOperationLayerDigestSchema>

export const LayerFailureCodeSchema = z.enum(['InvalidLayerDigest', 'MissingLayerDigest'])

export type LayerFailureCode = z.infer<typeof LayerFailureCodeSchema>

export const LayerFailureReasonSchema = z.string()

export type LayerFailureReason = z.infer<typeof LayerFailureReasonSchema>

export const LayerFailureSchema = z
  .object({
    layerDigest: z
      .intersection(
        BatchedOperationLayerDigestSchema,
        z.any().meta({ description: 'The layer digest associated with the failure.' }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        LayerFailureCodeSchema,
        z.any().meta({ description: 'The failure code associated with the failure.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        LayerFailureReasonSchema,
        z.any().meta({ description: 'The reason for the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Amazon ECR image layer failure.' })

export type LayerFailure = z.infer<typeof LayerFailureSchema>

export const LayerFailureListSchema = z.array(LayerFailureSchema)

export type LayerFailureList = z.infer<typeof LayerFailureListSchema>

export const BatchCheckLayerAvailabilityResponseSchema = z.object({
  layers: z
    .intersection(
      LayerListSchema,
      z
        .any()
        .meta({
          description:
            'A list of image layer objects corresponding to the image layer references in the request.',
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

export type BatchCheckLayerAvailabilityResponse = z.infer<
  typeof BatchCheckLayerAvailabilityResponseSchema
>

export const RegistryIdSchema = z.string().regex(/[0-9]{12}/)

export type RegistryId = z.infer<typeof RegistryIdSchema>

export const RepositoryNameSchema = z
  .string()
  .regex(/(?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*/)
  .min(2)
  .max(256)

export type RepositoryName = z.infer<typeof RepositoryNameSchema>

export const BatchedOperationLayerDigestListSchema = z
  .array(BatchedOperationLayerDigestSchema)
  .min(1)
  .max(100)

export type BatchedOperationLayerDigestList = z.infer<typeof BatchedOperationLayerDigestListSchema>

export const BatchCheckLayerAvailabilityRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the image layers to check. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the repository that is associated with the image layers to check.',
      }),
  ),
  layerDigests: z.intersection(
    BatchedOperationLayerDigestListSchema,
    z.any().meta({ description: 'The digests of the image layers to check.' }),
  ),
})

export type BatchCheckLayerAvailabilityRequest = z.infer<
  typeof BatchCheckLayerAvailabilityRequestSchema
>

export const RepositoryNotFoundExceptionSchema = z.any()

export type RepositoryNotFoundException = z.infer<typeof RepositoryNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ServerExceptionSchema = z.any()

export type ServerException = z.infer<typeof ServerExceptionSchema>

export const ImageDigestSchema = z.string()

export type ImageDigest = z.infer<typeof ImageDigestSchema>

export const ImageTagSchema = z.string().min(1).max(300)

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
      .intersection(ImageTagSchema, z.any().meta({ description: 'The tag used for the image.' }))
      .exactOptional(),
  })
  .meta({
    description: 'An object with identifying information for an image in an Amazon ECR repository.',
  })

export type ImageIdentifier = z.infer<typeof ImageIdentifierSchema>

export const ImageIdentifierListSchema = z.array(ImageIdentifierSchema).min(1).max(100)

export type ImageIdentifierList = z.infer<typeof ImageIdentifierListSchema>

export const ImageFailureCodeSchema = z.enum([
  'InvalidImageDigest',
  'InvalidImageTag',
  'ImageTagDoesNotMatchDigest',
  'ImageNotFound',
  'MissingDigestAndTag',
  'ImageReferencedByManifestList',
  'KmsError',
])

export type ImageFailureCode = z.infer<typeof ImageFailureCodeSchema>

export const ImageFailureReasonSchema = z.string()

export type ImageFailureReason = z.infer<typeof ImageFailureReasonSchema>

export const ImageFailureSchema = z
  .object({
    imageId: z
      .intersection(
        ImageIdentifierSchema,
        z.any().meta({ description: 'The image ID associated with the failure.' }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        ImageFailureCodeSchema,
        z.any().meta({ description: 'The code associated with the failure.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        ImageFailureReasonSchema,
        z.any().meta({ description: 'The reason for the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Amazon ECR image failure.' })

export type ImageFailure = z.infer<typeof ImageFailureSchema>

export const ImageFailureListSchema = z.array(ImageFailureSchema)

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
  .meta({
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
  })

export type BatchDeleteImageResponse = z.infer<typeof BatchDeleteImageResponseSchema>

export const BatchDeleteImageRequestSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID associated with the registry that contains the image to delete. If you do not specify a registry, the default registry is assumed.',
          }),
      )
      .exactOptional(),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository that contains the image to delete.' }),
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
  .meta({
    description:
      'Deletes specified images within a specified repository. Images are specified with either the <code>imageTag</code> or <code>imageDigest</code>.',
  })

export type BatchDeleteImageRequest = z.infer<typeof BatchDeleteImageRequestSchema>

export const ImageManifestSchema = z.string().min(1).max(4194304)

export type ImageManifest = z.infer<typeof ImageManifestSchema>

export const ImageSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID associated with the registry containing the image.',
          }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name of the repository associated with the image.' }),
      )
      .exactOptional(),
    imageId: z
      .intersection(
        ImageIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'An object containing the image tag and image digest associated with an image.',
          }),
      )
      .exactOptional(),
    imageManifest: z
      .intersection(
        ImageManifestSchema,
        z.any().meta({ description: 'The image manifest associated with the image.' }),
      )
      .exactOptional(),
    imageManifestMediaType: z
      .intersection(
        MediaTypeSchema,
        z.any().meta({ description: 'The manifest media type of the image.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Amazon ECR image.' })

export type Image = z.infer<typeof ImageSchema>

export const ImageListSchema = z.array(ImageSchema)

export type ImageList = z.infer<typeof ImageListSchema>

export const BatchGetImageResponseSchema = z
  .object({
    images: z
      .intersection(
        ImageListSchema,
        z
          .any()
          .meta({
            description:
              'A list of image objects corresponding to the image references in the request.',
          }),
      )
      .exactOptional(),
    failures: z
      .intersection(
        ImageFailureListSchema,
        z.any().meta({ description: 'Any failures associated with the call.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchGetImageResponse = z.infer<typeof BatchGetImageResponseSchema>

export const MediaTypeListSchema = z.array(MediaTypeSchema).min(1).max(100)

export type MediaTypeList = z.infer<typeof MediaTypeListSchema>

export const BatchGetImageRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the images to describe. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The repository that contains the images to describe.' }),
  ),
  imageIds: z.intersection(
    ImageIdentifierListSchema,
    z
      .any()
      .meta({
        description:
          'A list of image ID references that correspond to images to describe. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
      }),
  ),
  acceptedMediaTypes: z
    .intersection(
      MediaTypeListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The accepted media types for the request.</p> <p>Valid values: <code>application/vnd.docker.distribution.manifest.v1+json</code> | <code>application/vnd.docker.distribution.manifest.v2+json</code> | <code>application/vnd.oci.image.manifest.v1+json</code> </p>',
        }),
    )
    .exactOptional(),
})

export type BatchGetImageRequest = z.infer<typeof BatchGetImageRequestSchema>

export const ArnSchema = z.string()

export type Arn = z.infer<typeof ArnSchema>

export const ScanOnPushFlagSchema = z.boolean()

export type ScanOnPushFlag = z.infer<typeof ScanOnPushFlagSchema>

export const ScanFrequencySchema = z.enum(['SCAN_ON_PUSH', 'CONTINUOUS_SCAN', 'MANUAL'])

export type ScanFrequency = z.infer<typeof ScanFrequencySchema>

export const ScanningRepositoryFilterValueSchema = z
  .string()
  .regex(/^[a-z0-9*](?:[._\-\/a-z0-9*]?[a-z0-9*]+)*$/)
  .min(1)
  .max(255)

export type ScanningRepositoryFilterValue = z.infer<typeof ScanningRepositoryFilterValueSchema>

export const ScanningRepositoryFilterTypeSchema = z.literal('WILDCARD')

export type ScanningRepositoryFilterType = z.infer<typeof ScanningRepositoryFilterTypeSchema>

export const ScanningRepositoryFilterSchema = z
  .object({
    filter: z.intersection(
      ScanningRepositoryFilterValueSchema,
      z.any().meta({ description: 'The filter to use when scanning.' }),
    ),
    filterType: z.intersection(
      ScanningRepositoryFilterTypeSchema,
      z.any().meta({ description: 'The type associated with the filter.' }),
    ),
  })
  .meta({
    description:
      'The details of a scanning repository filter. For more information on how to use filters, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html#image-scanning-filters">Using filters</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
  })

export type ScanningRepositoryFilter = z.infer<typeof ScanningRepositoryFilterSchema>

export const ScanningRepositoryFilterListSchema = z
  .array(ScanningRepositoryFilterSchema)
  .min(0)
  .max(100)

export type ScanningRepositoryFilterList = z.infer<typeof ScanningRepositoryFilterListSchema>

export const RepositoryScanningConfigurationSchema = z
  .object({
    repositoryArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the repository.' }))
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name of the repository.' }),
      )
      .exactOptional(),
    scanOnPush: z
      .intersection(
        ScanOnPushFlagSchema,
        z
          .any()
          .meta({ description: 'Whether or not scan on push is configured for the repository.' }),
      )
      .exactOptional(),
    scanFrequency: z
      .intersection(
        ScanFrequencySchema,
        z.any().meta({ description: 'The scan frequency for the repository.' }),
      )
      .exactOptional(),
    appliedScanFilters: z
      .intersection(
        ScanningRepositoryFilterListSchema,
        z.any().meta({ description: 'The scan filters applied to the repository.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the scanning configuration for a repository.' })

export type RepositoryScanningConfiguration = z.infer<typeof RepositoryScanningConfigurationSchema>

export const RepositoryScanningConfigurationListSchema = z.array(
  RepositoryScanningConfigurationSchema,
)

export type RepositoryScanningConfigurationList = z.infer<
  typeof RepositoryScanningConfigurationListSchema
>

export const ScanningConfigurationFailureCodeSchema = z.literal('REPOSITORY_NOT_FOUND')

export type ScanningConfigurationFailureCode = z.infer<
  typeof ScanningConfigurationFailureCodeSchema
>

export const ScanningConfigurationFailureReasonSchema = z.string()

export type ScanningConfigurationFailureReason = z.infer<
  typeof ScanningConfigurationFailureReasonSchema
>

export const RepositoryScanningConfigurationFailureSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name of the repository.' }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        ScanningConfigurationFailureCodeSchema,
        z.any().meta({ description: 'The failure code.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        ScanningConfigurationFailureReasonSchema,
        z.any().meta({ description: 'The reason for the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details about any failures associated with the scanning configuration of a repository.',
  })

export type RepositoryScanningConfigurationFailure = z.infer<
  typeof RepositoryScanningConfigurationFailureSchema
>

export const RepositoryScanningConfigurationFailureListSchema = z.array(
  RepositoryScanningConfigurationFailureSchema,
)

export type RepositoryScanningConfigurationFailureList = z.infer<
  typeof RepositoryScanningConfigurationFailureListSchema
>

export const BatchGetRepositoryScanningConfigurationResponseSchema = z.object({
  scanningConfigurations: z
    .intersection(
      RepositoryScanningConfigurationListSchema,
      z.any().meta({ description: 'The scanning configuration for the requested repositories.' }),
    )
    .exactOptional(),
  failures: z
    .intersection(
      RepositoryScanningConfigurationFailureListSchema,
      z.any().meta({ description: 'Any failures associated with the call.' }),
    )
    .exactOptional(),
})

export type BatchGetRepositoryScanningConfigurationResponse = z.infer<
  typeof BatchGetRepositoryScanningConfigurationResponseSchema
>

export const ScanningConfigurationRepositoryNameListSchema = z
  .array(RepositoryNameSchema)
  .min(1)
  .max(25)

export type ScanningConfigurationRepositoryNameList = z.infer<
  typeof ScanningConfigurationRepositoryNameListSchema
>

export const BatchGetRepositoryScanningConfigurationRequestSchema = z.object({
  repositoryNames: z.intersection(
    ScanningConfigurationRepositoryNameListSchema,
    z
      .any()
      .meta({ description: 'One or more repository names to get the scanning configuration for.' }),
  ),
})

export type BatchGetRepositoryScanningConfigurationRequest = z.infer<
  typeof BatchGetRepositoryScanningConfigurationRequestSchema
>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const UploadIdSchema = z
  .string()
  .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)

export type UploadId = z.infer<typeof UploadIdSchema>

export const CompleteLayerUploadResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  uploadId: z
    .intersection(
      UploadIdSchema,
      z.any().meta({ description: 'The upload ID associated with the layer.' }),
    )
    .exactOptional(),
  layerDigest: z
    .intersection(
      LayerDigestSchema,
      z.any().meta({ description: 'The <code>sha256</code> digest of the image layer.' }),
    )
    .exactOptional(),
})

export type CompleteLayerUploadResponse = z.infer<typeof CompleteLayerUploadResponseSchema>

export const LayerDigestListSchema = z.array(LayerDigestSchema).min(1).max(100)

export type LayerDigestList = z.infer<typeof LayerDigestListSchema>

export const CompleteLayerUploadRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry to which to upload layers. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository to associate with the image layer.' }),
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

export type CompleteLayerUploadRequest = z.infer<typeof CompleteLayerUploadRequestSchema>

export const UploadNotFoundExceptionSchema = z.any()

export type UploadNotFoundException = z.infer<typeof UploadNotFoundExceptionSchema>

export const InvalidLayerExceptionSchema = z.any()

export type InvalidLayerException = z.infer<typeof InvalidLayerExceptionSchema>

export const LayerPartTooSmallExceptionSchema = z.any()

export type LayerPartTooSmallException = z.infer<typeof LayerPartTooSmallExceptionSchema>

export const LayerAlreadyExistsExceptionSchema = z.any()

export type LayerAlreadyExistsException = z.infer<typeof LayerAlreadyExistsExceptionSchema>

export const EmptyUploadExceptionSchema = z.any()

export type EmptyUploadException = z.infer<typeof EmptyUploadExceptionSchema>

export const KmsExceptionSchema = z.any()

export type KmsException = z.infer<typeof KmsExceptionSchema>

export const PullThroughCacheRuleRepositoryPrefixSchema = z
  .string()
  .regex(/[a-z0-9]+(?:[._-][a-z0-9]+)*/)
  .min(2)
  .max(20)

export type PullThroughCacheRuleRepositoryPrefix = z.infer<
  typeof PullThroughCacheRuleRepositoryPrefixSchema
>

export const UrlSchema = z.string()

export type Url = z.infer<typeof UrlSchema>

export const CreationTimestampSchema = z.iso.datetime({ offset: true })

export type CreationTimestamp = z.infer<typeof CreationTimestampSchema>

export const CreatePullThroughCacheRuleResponseSchema = z.object({
  ecrRepositoryPrefix: z
    .intersection(
      PullThroughCacheRuleRepositoryPrefixSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon ECR repository prefix associated with the pull through cache rule.',
        }),
    )
    .exactOptional(),
  upstreamRegistryUrl: z
    .intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description: 'The upstream registry URL associated with the pull through cache rule.',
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
            'The date and time, in JavaScript date format, when the pull through cache rule was created.',
        }),
    )
    .exactOptional(),
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
})

export type CreatePullThroughCacheRuleResponse = z.infer<
  typeof CreatePullThroughCacheRuleResponseSchema
>

export const CreatePullThroughCacheRuleRequestSchema = z.object({
  ecrRepositoryPrefix: z.intersection(
    PullThroughCacheRuleRepositoryPrefixSchema,
    z
      .any()
      .meta({
        description:
          'The repository name prefix to use when caching images from the source registry.',
      }),
  ),
  upstreamRegistryUrl: z.intersection(
    UrlSchema,
    z
      .any()
      .meta({
        description:
          'The registry URL of the upstream public registry to use as the source for the pull through cache rule.',
      }),
  ),
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry to create the pull through cache rule for. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
})

export type CreatePullThroughCacheRuleRequest = z.infer<
  typeof CreatePullThroughCacheRuleRequestSchema
>

export const PullThroughCacheRuleAlreadyExistsExceptionSchema = z.any()

export type PullThroughCacheRuleAlreadyExistsException = z.infer<
  typeof PullThroughCacheRuleAlreadyExistsExceptionSchema
>

export const UnsupportedUpstreamRegistryExceptionSchema = z.any()

export type UnsupportedUpstreamRegistryException = z.infer<
  typeof UnsupportedUpstreamRegistryExceptionSchema
>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ImageTagMutabilitySchema = z.enum(['MUTABLE', 'IMMUTABLE'])

export type ImageTagMutability = z.infer<typeof ImageTagMutabilitySchema>

export const ImageScanningConfigurationSchema = z
  .object({
    scanOnPush: z
      .intersection(
        ScanOnPushFlagSchema,
        z
          .any()
          .meta({
            description:
              'The setting that determines whether images are scanned after being pushed to a repository. If set to <code>true</code>, images will be scanned after being pushed. If this parameter is not specified, it will default to <code>false</code> and images will not be scanned unless a scan is manually started with the <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_StartImageScan.html">API_StartImageScan</a> API.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The image scanning configuration for a repository.' })

export type ImageScanningConfiguration = z.infer<typeof ImageScanningConfigurationSchema>

export const EncryptionTypeSchema = z.enum(['AES256', 'KMS'])

export type EncryptionType = z.infer<typeof EncryptionTypeSchema>

export const KmsKeySchema = z.string().min(1).max(2048)

export type KmsKey = z.infer<typeof KmsKeySchema>

export const EncryptionConfigurationSchema = z
  .object({
    encryptionType: z.intersection(
      EncryptionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The encryption type to use.</p> <p>If you use the <code>KMS</code> encryption type, the contents of the repository will be encrypted using server-side encryption with Key Management Service key stored in KMS. When you use KMS to encrypt your data, you can either use the default Amazon Web Services managed KMS key for Amazon ECR, or specify your own KMS key, which you already created. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingKMSEncryption.html">Protecting data using server-side encryption with an KMS key stored in Key Management Service (SSE-KMS)</a> in the <i>Amazon Simple Storage Service Console Developer Guide</i>.</p> <p>If you use the <code>AES256</code> encryption type, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts the images in the repository using an AES-256 encryption algorithm. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingServerSideEncryption.html">Protecting data using server-side encryption with Amazon S3-managed encryption keys (SSE-S3)</a> in the <i>Amazon Simple Storage Service Console Developer Guide</i>.</p>',
        }),
    ),
    kmsKey: z
      .intersection(
        KmsKeySchema,
        z
          .any()
          .meta({
            description:
              'If you use the <code>KMS</code> encryption type, specify the KMS key to use for encryption. The alias, key ID, or full ARN of the KMS key can be specified. The key must exist in the same Region as the repository. If no key is specified, the default Amazon Web Services managed KMS key for Amazon ECR will be used.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.</p> <p>By default, when no encryption configuration is set or the <code>AES256</code> encryption type is used, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts your data at rest using an AES-256 encryption algorithm. This does not require any action on your part.</p> <p>For more control over the encryption of the contents of your repository, you can use server-side encryption with Key Management Service key stored in Key Management Service (KMS) to encrypt your images. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html">Amazon ECR encryption at rest</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
  })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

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
              'The Amazon Web Services account ID associated with the registry that contains the repository.',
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
    imageTagMutability: z
      .intersection(
        ImageTagMutabilitySchema,
        z.any().meta({ description: 'The tag mutability setting for the repository.' }),
      )
      .exactOptional(),
    imageScanningConfiguration: ImageScanningConfigurationSchema.exactOptional(),
    encryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing a repository.' })

export type Repository = z.infer<typeof RepositorySchema>

export const CreateRepositoryResponseSchema = z
  .object({
    repository: z
      .intersection(
        RepositorySchema,
        z.any().meta({ description: 'The repository that was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        repository: {
          registryId: 12345678901,
          repositoryArn: 'arn:aws:ecr:us-west-2:012345678901:repository/project-a/nginx-web-app',
          repositoryName: 'project-a/nginx-web-app',
        },
      },
    ],
  })

export type CreateRepositoryResponse = z.infer<typeof CreateRepositoryResponseSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string()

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
            description: 'A <code>value</code> acts as a descriptor within a tag category (key).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata to apply to a resource to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CreateRepositoryRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry to create the repository. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({
        description:
          'The name to use for the repository. The repository name may be specified on its own (such as <code>nginx-web-app</code>) or it can be prepended with a namespace to group the repository into a category (such as <code>project-a/nginx-web-app</code>).',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The metadata that you apply to the repository to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
    )
    .exactOptional(),
  imageTagMutability: z
    .intersection(
      ImageTagMutabilitySchema,
      z
        .any()
        .meta({
          description:
            'The tag mutability setting for the repository. If this parameter is omitted, the default setting of <code>MUTABLE</code> will be used which will allow image tags to be overwritten. If <code>IMMUTABLE</code> is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.',
        }),
    )
    .exactOptional(),
  imageScanningConfiguration: z
    .intersection(
      ImageScanningConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The image scanning configuration for the repository. This determines whether images are scanned for known vulnerabilities after being pushed to the repository.',
        }),
    )
    .exactOptional(),
  encryptionConfiguration: z
    .intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.',
        }),
    )
    .exactOptional(),
})

export type CreateRepositoryRequest = z.infer<typeof CreateRepositoryRequestSchema>

export const InvalidTagParameterExceptionSchema = z.any()

export type InvalidTagParameterException = z.infer<typeof InvalidTagParameterExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const RepositoryAlreadyExistsExceptionSchema = z.any()

export type RepositoryAlreadyExistsException = z.infer<
  typeof RepositoryAlreadyExistsExceptionSchema
>

export const LifecyclePolicyTextSchema = z.string().min(100).max(30720)

export type LifecyclePolicyText = z.infer<typeof LifecyclePolicyTextSchema>

export const EvaluationTimestampSchema = z.iso.datetime({ offset: true })

export type EvaluationTimestamp = z.infer<typeof EvaluationTimestampSchema>

export const DeleteLifecyclePolicyResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  lifecyclePolicyText: z
    .intersection(
      LifecyclePolicyTextSchema,
      z.any().meta({ description: 'The JSON lifecycle policy text.' }),
    )
    .exactOptional(),
  lastEvaluatedAt: z
    .intersection(
      EvaluationTimestampSchema,
      z
        .any()
        .meta({
          description: 'The time stamp of the last time that the lifecycle policy was run.',
        }),
    )
    .exactOptional(),
})

export type DeleteLifecyclePolicyResponse = z.infer<typeof DeleteLifecyclePolicyResponseSchema>

export const DeleteLifecyclePolicyRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository.' }),
  ),
})

export type DeleteLifecyclePolicyRequest = z.infer<typeof DeleteLifecyclePolicyRequestSchema>

export const LifecyclePolicyNotFoundExceptionSchema = z.any()

export type LifecyclePolicyNotFoundException = z.infer<
  typeof LifecyclePolicyNotFoundExceptionSchema
>

export const DeletePullThroughCacheRuleResponseSchema = z.object({
  ecrRepositoryPrefix: z
    .intersection(
      PullThroughCacheRuleRepositoryPrefixSchema,
      z
        .any()
        .meta({ description: 'The Amazon ECR repository prefix associated with the request.' }),
    )
    .exactOptional(),
  upstreamRegistryUrl: z
    .intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description: 'The upstream registry URL associated with the pull through cache rule.',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreationTimestampSchema,
      z.any().meta({ description: 'The timestamp associated with the pull through cache rule.' }),
    )
    .exactOptional(),
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
})

export type DeletePullThroughCacheRuleResponse = z.infer<
  typeof DeletePullThroughCacheRuleResponseSchema
>

export const DeletePullThroughCacheRuleRequestSchema = z.object({
  ecrRepositoryPrefix: z.intersection(
    PullThroughCacheRuleRepositoryPrefixSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon ECR repository prefix associated with the pull through cache rule to delete.',
      }),
  ),
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the pull through cache rule. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
})

export type DeletePullThroughCacheRuleRequest = z.infer<
  typeof DeletePullThroughCacheRuleRequestSchema
>

export const PullThroughCacheRuleNotFoundExceptionSchema = z.any()

export type PullThroughCacheRuleNotFoundException = z.infer<
  typeof PullThroughCacheRuleNotFoundExceptionSchema
>

export const RegistryPolicyTextSchema = z.string().min(0).max(10240)

export type RegistryPolicyText = z.infer<typeof RegistryPolicyTextSchema>

export const DeleteRegistryPolicyResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  policyText: z
    .intersection(
      RegistryPolicyTextSchema,
      z
        .any()
        .meta({ description: 'The contents of the registry permissions policy that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteRegistryPolicyResponse = z.infer<typeof DeleteRegistryPolicyResponseSchema>

export const DeleteRegistryPolicyRequestSchema = z.object({})

export type DeleteRegistryPolicyRequest = z.infer<typeof DeleteRegistryPolicyRequestSchema>

export const RegistryPolicyNotFoundExceptionSchema = z.any()

export type RegistryPolicyNotFoundException = z.infer<typeof RegistryPolicyNotFoundExceptionSchema>

export const DeleteRepositoryResponseSchema = z
  .object({
    repository: z
      .intersection(
        RepositorySchema,
        z.any().meta({ description: 'The repository that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        repository: {
          registryId: 12345678901,
          repositoryArn: 'arn:aws:ecr:us-west-2:012345678901:repository/ubuntu',
          repositoryName: 'ubuntu',
        },
      },
    ],
  })

export type DeleteRepositoryResponse = z.infer<typeof DeleteRepositoryResponseSchema>

export const ForceFlagSchema = z.boolean()

export type ForceFlag = z.infer<typeof ForceFlagSchema>

export const DeleteRepositoryRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository to delete. If you do not specify a registry, the default registry is assumed.',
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
      z.any().meta({ description: ' If a repository contains images, forces the deletion.' }),
    )
    .exactOptional(),
})

export type DeleteRepositoryRequest = z.infer<typeof DeleteRepositoryRequestSchema>

export const RepositoryNotEmptyExceptionSchema = z.any()

export type RepositoryNotEmptyException = z.infer<typeof RepositoryNotEmptyExceptionSchema>

export const RepositoryPolicyTextSchema = z.string().min(0).max(10240)

export type RepositoryPolicyText = z.infer<typeof RepositoryPolicyTextSchema>

export const DeleteRepositoryPolicyResponseSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z.any().meta({ description: 'The registry ID associated with the request.' }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The repository name associated with the request.' }),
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
  .meta({
    examples: [{ policyText: '{ ... }', registryId: 12345678901, repositoryName: 'ubuntu' }],
  })

export type DeleteRepositoryPolicyResponse = z.infer<typeof DeleteRepositoryPolicyResponseSchema>

export const DeleteRepositoryPolicyRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository policy to delete. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the repository that is associated with the repository policy to delete.',
      }),
  ),
})

export type DeleteRepositoryPolicyRequest = z.infer<typeof DeleteRepositoryPolicyRequestSchema>

export const RepositoryPolicyNotFoundExceptionSchema = z.any()

export type RepositoryPolicyNotFoundException = z.infer<
  typeof RepositoryPolicyNotFoundExceptionSchema
>

export const RegionSchema = z
  .string()
  .regex(/[0-9a-z-]{2,25}/)
  .min(2)
  .max(25)

export type Region = z.infer<typeof RegionSchema>

export const ReplicationStatusSchema = z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILED'])

export type ReplicationStatus = z.infer<typeof ReplicationStatusSchema>

export const ReplicationErrorSchema = z.string()

export type ReplicationError = z.infer<typeof ReplicationErrorSchema>

export const ImageReplicationStatusSchema = z
  .object({
    region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The destination Region for the image replication.' }),
      )
      .exactOptional(),
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID associated with the registry to which the image belongs.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ReplicationStatusSchema,
        z.any().meta({ description: 'The image replication status.' }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        ReplicationErrorSchema,
        z.any().meta({ description: 'The failure code for a replication that has failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of the replication process for an image.' })

export type ImageReplicationStatus = z.infer<typeof ImageReplicationStatusSchema>

export const ImageReplicationStatusListSchema = z.array(ImageReplicationStatusSchema)

export type ImageReplicationStatusList = z.infer<typeof ImageReplicationStatusListSchema>

export const DescribeImageReplicationStatusResponseSchema = z.object({
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  imageId: ImageIdentifierSchema.exactOptional(),
  replicationStatuses: z
    .intersection(
      ImageReplicationStatusListSchema,
      z
        .any()
        .meta({
          description: 'The replication status details for the images in the specified repository.',
        }),
    )
    .exactOptional(),
})

export type DescribeImageReplicationStatusResponse = z.infer<
  typeof DescribeImageReplicationStatusResponseSchema
>

export const DescribeImageReplicationStatusRequestSchema = z.object({
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository that the image is in.' }),
  ),
  imageId: ImageIdentifierSchema,
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
})

export type DescribeImageReplicationStatusRequest = z.infer<
  typeof DescribeImageReplicationStatusRequestSchema
>

export const ImageNotFoundExceptionSchema = z.any()

export type ImageNotFoundException = z.infer<typeof ImageNotFoundExceptionSchema>

export const ScanStatusSchema = z.enum([
  'IN_PROGRESS',
  'COMPLETE',
  'FAILED',
  'UNSUPPORTED_IMAGE',
  'ACTIVE',
  'PENDING',
  'SCAN_ELIGIBILITY_EXPIRED',
  'FINDINGS_UNAVAILABLE',
])

export type ScanStatus = z.infer<typeof ScanStatusSchema>

export const ScanStatusDescriptionSchema = z.string()

export type ScanStatusDescription = z.infer<typeof ScanStatusDescriptionSchema>

export const ImageScanStatusSchema = z
  .object({
    status: z
      .intersection(
        ScanStatusSchema,
        z.any().meta({ description: 'The current state of an image scan.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ScanStatusDescriptionSchema,
        z.any().meta({ description: 'The description of the image scan status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The current status of an image scan.' })

export type ImageScanStatus = z.infer<typeof ImageScanStatusSchema>

export const ScanTimestampSchema = z.iso.datetime({ offset: true })

export type ScanTimestamp = z.infer<typeof ScanTimestampSchema>

export const VulnerabilitySourceUpdateTimestampSchema = z.iso.datetime({ offset: true })

export type VulnerabilitySourceUpdateTimestamp = z.infer<
  typeof VulnerabilitySourceUpdateTimestampSchema
>

export const SeverityCountSchema = z.int().min(0)

export type SeverityCount = z.infer<typeof SeverityCountSchema>

export const FindingSeverityCountsSchema = z.record(z.string(), SeverityCountSchema)

export type FindingSeverityCounts = z.infer<typeof FindingSeverityCountsSchema>

export const FindingNameSchema = z.string()

export type FindingName = z.infer<typeof FindingNameSchema>

export const FindingDescriptionSchema = z.string()

export type FindingDescription = z.infer<typeof FindingDescriptionSchema>

export const FindingSeveritySchema = z.enum([
  'INFORMATIONAL',
  'LOW',
  'MEDIUM',
  'HIGH',
  'CRITICAL',
  'UNDEFINED',
])

export type FindingSeverity = z.infer<typeof FindingSeveritySchema>

export const AttributeKeySchema = z.string().min(1).max(128)

export type AttributeKey = z.infer<typeof AttributeKeySchema>

export const AttributeValueSchema = z.string().min(1).max(256)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributeSchema = z
  .object({
    key: z.intersection(AttributeKeySchema, z.any().meta({ description: 'The attribute key.' })),
    value: z
      .intersection(
        AttributeValueSchema,
        z.any().meta({ description: 'The value assigned to the attribute key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This data type is used in the <a>ImageScanFinding</a> data type.' })

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributeListSchema = z.array(AttributeSchema).min(0).max(50)

export type AttributeList = z.infer<typeof AttributeListSchema>

export const ImageScanFindingSchema = z
  .object({
    name: z
      .intersection(
        FindingNameSchema,
        z
          .any()
          .meta({ description: 'The name associated with the finding, usually a CVE number.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        FindingDescriptionSchema,
        z.any().meta({ description: 'The description of the finding.' }),
      )
      .exactOptional(),
    uri: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description: 'A link containing additional details about the security vulnerability.',
          }),
      )
      .exactOptional(),
    severity: z
      .intersection(FindingSeveritySchema, z.any().meta({ description: 'The finding severity.' }))
      .exactOptional(),
    attributes: z
      .intersection(
        AttributeListSchema,
        z
          .any()
          .meta({
            description:
              'A collection of attributes of the host from which the finding is generated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an image scan finding.' })

export type ImageScanFinding = z.infer<typeof ImageScanFindingSchema>

export const ImageScanFindingListSchema = z.array(ImageScanFindingSchema)

export type ImageScanFindingList = z.infer<typeof ImageScanFindingListSchema>

export const FindingArnSchema = z.string()

export type FindingArn = z.infer<typeof FindingArnSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const BaseScoreSchema = z.number()

export type BaseScore = z.infer<typeof BaseScoreSchema>

export const ScoringVectorSchema = z.string()

export type ScoringVector = z.infer<typeof ScoringVectorSchema>

export const SourceSchema = z.string()

export type Source = z.infer<typeof SourceSchema>

export const VersionSchema = z.string()

export type Version = z.infer<typeof VersionSchema>

export const CvssScoreSchema = z
  .object({
    baseScore: z
      .intersection(
        BaseScoreSchema,
        z.any().meta({ description: 'The base CVSS score used for the finding.' }),
      )
      .exactOptional(),
    scoringVector: z
      .intersection(
        ScoringVectorSchema,
        z.any().meta({ description: 'The vector string of the CVSS score.' }),
      )
      .exactOptional(),
    source: z
      .intersection(SourceSchema, z.any().meta({ description: 'The source of the CVSS score.' }))
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of CVSS used for the score.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The CVSS score for a finding.' })

export type CvssScore = z.infer<typeof CvssScoreSchema>

export const CvssScoreListSchema = z.array(CvssScoreSchema)

export type CvssScoreList = z.infer<typeof CvssScoreListSchema>

export const ReferenceUrlsListSchema = z.array(UrlSchema)

export type ReferenceUrlsList = z.infer<typeof ReferenceUrlsListSchema>

export const RelatedVulnerabilitySchema = z.string()

export type RelatedVulnerability = z.infer<typeof RelatedVulnerabilitySchema>

export const RelatedVulnerabilitiesListSchema = z.array(RelatedVulnerabilitySchema)

export type RelatedVulnerabilitiesList = z.infer<typeof RelatedVulnerabilitiesListSchema>

export const SeveritySchema = z.string()

export type Severity = z.infer<typeof SeveritySchema>

export const VulnerabilityIdSchema = z.string()

export type VulnerabilityId = z.infer<typeof VulnerabilityIdSchema>

export const ArchSchema = z.string()

export type Arch = z.infer<typeof ArchSchema>

export const EpochSchema = z.int()

export type Epoch = z.infer<typeof EpochSchema>

export const FilePathSchema = z.string()

export type FilePath = z.infer<typeof FilePathSchema>

export const VulnerablePackageNameSchema = z.string()

export type VulnerablePackageName = z.infer<typeof VulnerablePackageNameSchema>

export const PackageManagerSchema = z.string()

export type PackageManager = z.infer<typeof PackageManagerSchema>

export const ReleaseSchema = z.string()

export type Release = z.infer<typeof ReleaseSchema>

export const SourceLayerHashSchema = z.string()

export type SourceLayerHash = z.infer<typeof SourceLayerHashSchema>

export const VulnerablePackageSchema = z
  .object({
    arch: z
      .intersection(
        ArchSchema,
        z.any().meta({ description: 'The architecture of the vulnerable package.' }),
      )
      .exactOptional(),
    epoch: z
      .intersection(
        EpochSchema,
        z.any().meta({ description: 'The epoch of the vulnerable package.' }),
      )
      .exactOptional(),
    filePath: z
      .intersection(
        FilePathSchema,
        z.any().meta({ description: 'The file path of the vulnerable package.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        VulnerablePackageNameSchema,
        z.any().meta({ description: 'The name of the vulnerable package.' }),
      )
      .exactOptional(),
    packageManager: z
      .intersection(
        PackageManagerSchema,
        z.any().meta({ description: 'The package manager of the vulnerable package.' }),
      )
      .exactOptional(),
    release: z
      .intersection(
        ReleaseSchema,
        z.any().meta({ description: 'The release of the vulnerable package.' }),
      )
      .exactOptional(),
    sourceLayerHash: z
      .intersection(
        SourceLayerHashSchema,
        z.any().meta({ description: 'The source layer hash of the vulnerable package.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the vulnerable package.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information on the vulnerable package identified by a finding.' })

export type VulnerablePackage = z.infer<typeof VulnerablePackageSchema>

export const VulnerablePackagesListSchema = z.array(VulnerablePackageSchema)

export type VulnerablePackagesList = z.infer<typeof VulnerablePackagesListSchema>

export const PackageVulnerabilityDetailsSchema = z
  .object({
    cvss: z
      .intersection(
        CvssScoreListSchema,
        z
          .any()
          .meta({
            description: 'An object that contains details about the CVSS score of a finding.',
          }),
      )
      .exactOptional(),
    referenceUrls: z
      .intersection(
        ReferenceUrlsListSchema,
        z
          .any()
          .meta({
            description: 'One or more URLs that contain details about this vulnerability type.',
          }),
      )
      .exactOptional(),
    relatedVulnerabilities: z
      .intersection(
        RelatedVulnerabilitiesListSchema,
        z
          .any()
          .meta({
            description:
              'One or more vulnerabilities related to the one identified in this finding.',
          }),
      )
      .exactOptional(),
    source: z
      .intersection(
        SourceSchema,
        z.any().meta({ description: 'The source of the vulnerability information.' }),
      )
      .exactOptional(),
    sourceUrl: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: 'A URL to the source of the vulnerability information.' }),
      )
      .exactOptional(),
    vendorCreatedAt: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              "The date and time that this vulnerability was first added to the vendor's database.",
          }),
      )
      .exactOptional(),
    vendorSeverity: z
      .intersection(
        SeveritySchema,
        z
          .any()
          .meta({ description: 'The severity the vendor has given to this vulnerability type.' }),
      )
      .exactOptional(),
    vendorUpdatedAt: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the vendor last updated this vulnerability in their database.',
          }),
      )
      .exactOptional(),
    vulnerabilityId: z
      .intersection(
        VulnerabilityIdSchema,
        z.any().meta({ description: 'The ID given to this vulnerability.' }),
      )
      .exactOptional(),
    vulnerablePackages: z
      .intersection(
        VulnerablePackagesListSchema,
        z.any().meta({ description: 'The packages impacted by this vulnerability.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a package vulnerability finding.' })

export type PackageVulnerabilityDetails = z.infer<typeof PackageVulnerabilityDetailsSchema>

export const RecommendationTextSchema = z.string()

export type RecommendationText = z.infer<typeof RecommendationTextSchema>

export const RecommendationSchema = z
  .object({
    url: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: 'The URL address to the CVE remediation recommendations.' }),
      )
      .exactOptional(),
    text: z
      .intersection(
        RecommendationTextSchema,
        z.any().meta({ description: 'The recommended course of action to remediate the finding.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the recommended course of action to remediate the finding.' })

export type Recommendation = z.infer<typeof RecommendationSchema>

export const RemediationSchema = z
  .object({
    recommendation: z
      .intersection(
        RecommendationSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the recommended course of action to remediate the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information on how to remediate a finding.' })

export type Remediation = z.infer<typeof RemediationSchema>

export const AuthorSchema = z.string()

export type Author = z.infer<typeof AuthorSchema>

export const ImageTagsListSchema = z.array(ImageTagSchema)

export type ImageTagsList = z.infer<typeof ImageTagsListSchema>

export const PlatformSchema = z.string()

export type Platform = z.infer<typeof PlatformSchema>

export const AwsEcrContainerImageDetailsSchema = z
  .object({
    architecture: z
      .intersection(
        ArchSchema,
        z.any().meta({ description: 'The architecture of the Amazon ECR container image.' }),
      )
      .exactOptional(),
    author: z
      .intersection(
        AuthorSchema,
        z.any().meta({ description: 'The image author of the Amazon ECR container image.' }),
      )
      .exactOptional(),
    imageHash: z
      .intersection(
        ImageDigestSchema,
        z.any().meta({ description: 'The image hash of the Amazon ECR container image.' }),
      )
      .exactOptional(),
    imageTags: z
      .intersection(
        ImageTagsListSchema,
        z.any().meta({ description: 'The image tags attached to the Amazon ECR container image.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The platform of the Amazon ECR container image.' }),
      )
      .exactOptional(),
    pushedAt: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time the Amazon ECR container image was pushed.' }),
      )
      .exactOptional(),
    registry: z
      .intersection(
        RegistryIdSchema,
        z.any().meta({ description: 'The registry the Amazon ECR container image belongs to.' }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the repository the Amazon ECR container image resides in.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The image details of the Amazon ECR container image.' })

export type AwsEcrContainerImageDetails = z.infer<typeof AwsEcrContainerImageDetailsSchema>

export const ResourceDetailsSchema = z
  .object({
    awsEcrContainerImage: z
      .intersection(
        AwsEcrContainerImageDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains details about the Amazon ECR container image involved in the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the resource involved in the finding.' })

export type ResourceDetails = z.infer<typeof ResourceDetailsSchema>

export const ResourceIdSchema = z.string()

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const TypeSchema = z.string()

export type Type = z.infer<typeof TypeSchema>

export const ResourceSchema = z
  .object({
    details: z
      .intersection(
        ResourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains details about the resource involved in a finding.',
          }),
      )
      .exactOptional(),
    id: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the resource.' }))
      .exactOptional(),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'The tags attached to the resource.' }))
      .exactOptional(),
    type: z
      .intersection(TypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details about the resource involved in a finding.' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourceListSchema = z.array(ResourceSchema)

export type ResourceList = z.infer<typeof ResourceListSchema>

export const ScoreSchema = z.number()

export type Score = z.infer<typeof ScoreSchema>

export const MetricSchema = z.string()

export type Metric = z.infer<typeof MetricSchema>

export const ReasonSchema = z.string()

export type Reason = z.infer<typeof ReasonSchema>

export const CvssScoreAdjustmentSchema = z
  .object({
    metric: z
      .intersection(
        MetricSchema,
        z.any().meta({ description: 'The metric used to adjust the CVSS score.' }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        ReasonSchema,
        z.any().meta({ description: 'The reason the CVSS score has been adjustment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details on adjustments Amazon Inspector made to the CVSS score for a finding.',
  })

export type CvssScoreAdjustment = z.infer<typeof CvssScoreAdjustmentSchema>

export const CvssScoreAdjustmentListSchema = z.array(CvssScoreAdjustmentSchema)

export type CvssScoreAdjustmentList = z.infer<typeof CvssScoreAdjustmentListSchema>

export const CvssScoreDetailsSchema = z
  .object({
    adjustments: z
      .intersection(
        CvssScoreAdjustmentListSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains details about adjustment Amazon Inspector made to the CVSS score.',
          }),
      )
      .exactOptional(),
    score: z
      .intersection(ScoreSchema, z.any().meta({ description: 'The CVSS score.' }))
      .exactOptional(),
    scoreSource: z
      .intersection(SourceSchema, z.any().meta({ description: 'The source for the CVSS score.' }))
      .exactOptional(),
    scoringVector: z
      .intersection(
        ScoringVectorSchema,
        z.any().meta({ description: 'The vector for the CVSS score.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The CVSS version used in scoring.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the CVSS score.' })

export type CvssScoreDetails = z.infer<typeof CvssScoreDetailsSchema>

export const ScoreDetailsSchema = z
  .object({
    cvss: z
      .intersection(
        CvssScoreDetailsSchema,
        z
          .any()
          .meta({
            description: 'An object that contains details about the CVSS score given to a finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the Amazon Inspector score given to a finding.' })

export type ScoreDetails = z.infer<typeof ScoreDetailsSchema>

export const StatusSchema = z.string()

export type Status = z.infer<typeof StatusSchema>

export const TitleSchema = z.string()

export type Title = z.infer<typeof TitleSchema>

export const EnhancedImageScanFindingSchema = z
  .object({
    awsAccountId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services account ID associated with the image.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        FindingDescriptionSchema,
        z.any().meta({ description: 'The description of the finding.' }),
      )
      .exactOptional(),
    findingArn: z
      .intersection(
        FindingArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the finding.' }),
      )
      .exactOptional(),
    firstObservedAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the finding was first observed.' }),
      )
      .exactOptional(),
    lastObservedAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the finding was last observed.' }),
      )
      .exactOptional(),
    packageVulnerabilityDetails: z
      .intersection(
        PackageVulnerabilityDetailsSchema,
        z
          .any()
          .meta({
            description: 'An object that contains the details of a package vulnerability finding.',
          }),
      )
      .exactOptional(),
    remediation: z
      .intersection(
        RemediationSchema,
        z
          .any()
          .meta({
            description: 'An object that contains the details about how to remediate a finding.',
          }),
      )
      .exactOptional(),
    resources: z
      .intersection(
        ResourceListSchema,
        z
          .any()
          .meta({ description: 'Contains information on the resources involved in a finding.' }),
      )
      .exactOptional(),
    score: z
      .intersection(
        ScoreSchema,
        z.any().meta({ description: 'The Amazon Inspector score given to the finding.' }),
      )
      .exactOptional(),
    scoreDetails: z
      .intersection(
        ScoreDetailsSchema,
        z
          .any()
          .meta({ description: 'An object that contains details of the Amazon Inspector score.' }),
      )
      .exactOptional(),
    severity: z
      .intersection(SeveritySchema, z.any().meta({ description: 'The severity of the finding.' }))
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The status of the finding.' }))
      .exactOptional(),
    title: z
      .intersection(TitleSchema, z.any().meta({ description: 'The title of the finding.' }))
      .exactOptional(),
    type: z
      .intersection(TypeSchema, z.any().meta({ description: 'The type of the finding.' }))
      .exactOptional(),
    updatedAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time the finding was last updated at.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of an enhanced image scan. This is returned when enhanced scanning is enabled for your private registry.',
  })

export type EnhancedImageScanFinding = z.infer<typeof EnhancedImageScanFindingSchema>

export const EnhancedImageScanFindingListSchema = z.array(EnhancedImageScanFindingSchema)

export type EnhancedImageScanFindingList = z.infer<typeof EnhancedImageScanFindingListSchema>

export const ImageScanFindingsSchema = z
  .object({
    imageScanCompletedAt: z
      .intersection(
        ScanTimestampSchema,
        z.any().meta({ description: 'The time of the last completed image scan.' }),
      )
      .exactOptional(),
    vulnerabilitySourceUpdatedAt: z
      .intersection(
        VulnerabilitySourceUpdateTimestampSchema,
        z.any().meta({ description: 'The time when the vulnerability data was last scanned.' }),
      )
      .exactOptional(),
    findingSeverityCounts: z
      .intersection(
        FindingSeverityCountsSchema,
        z.any().meta({ description: 'The image vulnerability counts, sorted by severity.' }),
      )
      .exactOptional(),
    findings: z
      .intersection(
        ImageScanFindingListSchema,
        z.any().meta({ description: 'The findings from the image scan.' }),
      )
      .exactOptional(),
    enhancedFindings: z
      .intersection(
        EnhancedImageScanFindingListSchema,
        z
          .any()
          .meta({ description: 'Details about the enhanced scan findings from Amazon Inspector.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of an image scan.' })

export type ImageScanFindings = z.infer<typeof ImageScanFindingsSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeImageScanFindingsResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  imageId: ImageIdentifierSchema.exactOptional(),
  imageScanStatus: z
    .intersection(
      ImageScanStatusSchema,
      z.any().meta({ description: 'The current state of the scan.' }),
    )
    .exactOptional(),
  imageScanFindings: z
    .intersection(
      ImageScanFindingsSchema,
      z.any().meta({ description: 'The information contained in the image scan findings.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeImageScanFindings</code> request. When the results of a <code>DescribeImageScanFindings</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeImageScanFindingsResponse = z.infer<
  typeof DescribeImageScanFindingsResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeImageScanFindingsRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe the image scan findings for. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({
        description: 'The repository for the image for which to describe the scan findings.',
      }),
  ),
  imageId: ImageIdentifierSchema,
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value returned from a previous paginated <code>DescribeImageScanFindings</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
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
            'The maximum number of image scan results returned by <code>DescribeImageScanFindings</code> in paginated output. When this parameter is used, <code>DescribeImageScanFindings</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeImageScanFindings</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeImageScanFindings</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        }),
    )
    .exactOptional(),
})

export type DescribeImageScanFindingsRequest = z.infer<
  typeof DescribeImageScanFindingsRequestSchema
>

export const ScanNotFoundExceptionSchema = z.any()

export type ScanNotFoundException = z.infer<typeof ScanNotFoundExceptionSchema>

export const ImageTagListSchema = z.array(ImageTagSchema)

export type ImageTagList = z.infer<typeof ImageTagListSchema>

export const ImageSizeInBytesSchema = z.int()

export type ImageSizeInBytes = z.infer<typeof ImageSizeInBytesSchema>

export const PushTimestampSchema = z.iso.datetime({ offset: true })

export type PushTimestamp = z.infer<typeof PushTimestampSchema>

export const ImageScanFindingsSummarySchema = z
  .object({
    imageScanCompletedAt: z
      .intersection(
        ScanTimestampSchema,
        z.any().meta({ description: 'The time of the last completed image scan.' }),
      )
      .exactOptional(),
    vulnerabilitySourceUpdatedAt: z
      .intersection(
        VulnerabilitySourceUpdateTimestampSchema,
        z.any().meta({ description: 'The time when the vulnerability data was last scanned.' }),
      )
      .exactOptional(),
    findingSeverityCounts: z
      .intersection(
        FindingSeverityCountsSchema,
        z.any().meta({ description: 'The image vulnerability counts, sorted by severity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of the last completed image scan.' })

export type ImageScanFindingsSummary = z.infer<typeof ImageScanFindingsSummarySchema>

export const RecordedPullTimestampSchema = z.iso.datetime({ offset: true })

export type RecordedPullTimestamp = z.infer<typeof RecordedPullTimestampSchema>

export const ImageDetailSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID associated with the registry to which this image belongs.',
          }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name of the repository to which this image belongs.' }),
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
        z.any().meta({ description: 'The list of tags associated with this image.' }),
      )
      .exactOptional(),
    imageSizeInBytes: z
      .intersection(
        ImageSizeInBytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this will be the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it may return a larger image size than the image sizes returned by <a>DescribeImages</a>.</p> </note>',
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
              'The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository. ',
          }),
      )
      .exactOptional(),
    imageScanStatus: z
      .intersection(
        ImageScanStatusSchema,
        z.any().meta({ description: 'The current state of the scan.' }),
      )
      .exactOptional(),
    imageScanFindingsSummary: z
      .intersection(
        ImageScanFindingsSummarySchema,
        z.any().meta({ description: 'A summary of the last completed image scan.' }),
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
    lastRecordedPullTime: z
      .intersection(
        RecordedPullTimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, expressed in standard JavaScript date format, when Amazon ECR recorded the last image pull.</p> <note> <p>Amazon ECR refreshes the last image pull timestamp at least once every 24 hours. For example, if you pull an image once a day then the <code>lastRecordedPullTime</code> timestamp will indicate the exact time that the image was last pulled. However, if you pull an image once an hour, because Amazon ECR refreshes the <code>lastRecordedPullTime</code> timestamp at least once every 24 hours, the result may not be the exact time that the image was last pulled.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that describes an image returned by a <a>DescribeImages</a> operation.',
  })

export type ImageDetail = z.infer<typeof ImageDetailSchema>

export const ImageDetailListSchema = z.array(ImageDetailSchema)

export type ImageDetailList = z.infer<typeof ImageDetailListSchema>

export const DescribeImagesResponseSchema = z.object({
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
            'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeImagesResponse = z.infer<typeof DescribeImagesResponseSchema>

export const TagStatusSchema = z.enum(['TAGGED', 'UNTAGGED', 'ANY'])

export type TagStatus = z.infer<typeof TagStatusSchema>

export const DescribeImagesFilterSchema = z
  .object({
    tagStatus: z
      .intersection(
        TagStatusSchema,
        z
          .any()
          .meta({
            description:
              'The tag status with which to filter your <a>DescribeImages</a> results. You can filter results based on whether they are <code>TAGGED</code> or <code>UNTAGGED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing a filter on a <a>DescribeImages</a> operation.' })

export type DescribeImagesFilter = z.infer<typeof DescribeImagesFilterSchema>

export const DescribeImagesRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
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
            'The <code>nextToken</code> value returned from a previous paginated <code>DescribeImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return. This option cannot be used when you specify images with <code>imageIds</code>.',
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
            'The maximum number of repository results returned by <code>DescribeImages</code> in paginated output. When this parameter is used, <code>DescribeImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. This option cannot be used when you specify images with <code>imageIds</code>.',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      DescribeImagesFilterSchema,
      z
        .any()
        .meta({
          description:
            'The filter key and value with which to filter your <code>DescribeImages</code> results.',
        }),
    )
    .exactOptional(),
})

export type DescribeImagesRequest = z.infer<typeof DescribeImagesRequestSchema>

export const PullThroughCacheRuleSchema = z
  .object({
    ecrRepositoryPrefix: z
      .intersection(
        PullThroughCacheRuleRepositoryPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon ECR repository prefix associated with the pull through cache rule.',
          }),
      )
      .exactOptional(),
    upstreamRegistryUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description: 'The upstream registry URL associated with the pull through cache rule.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreationTimestampSchema,
        z.any().meta({ description: 'The date and time the pull through cache was created.' }),
      )
      .exactOptional(),
    registryId: z
      .intersection(
        RegistryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID associated with the registry the pull through cache rule is associated with.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a pull through cache rule.' })

export type PullThroughCacheRule = z.infer<typeof PullThroughCacheRuleSchema>

export const PullThroughCacheRuleListSchema = z.array(PullThroughCacheRuleSchema)

export type PullThroughCacheRuleList = z.infer<typeof PullThroughCacheRuleListSchema>

export const DescribePullThroughCacheRulesResponseSchema = z.object({
  pullThroughCacheRules: z
    .intersection(
      PullThroughCacheRuleListSchema,
      z.any().meta({ description: 'The details of the pull through cache rules.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribePullThroughCacheRulesRequest</code> request. When the results of a <code>DescribePullThroughCacheRulesRequest</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribePullThroughCacheRulesResponse = z.infer<
  typeof DescribePullThroughCacheRulesResponseSchema
>

export const PullThroughCacheRuleRepositoryPrefixListSchema = z
  .array(PullThroughCacheRuleRepositoryPrefixSchema)
  .min(1)
  .max(100)

export type PullThroughCacheRuleRepositoryPrefixList = z.infer<
  typeof PullThroughCacheRuleRepositoryPrefixListSchema
>

export const DescribePullThroughCacheRulesRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  ecrRepositoryPrefixes: z
    .intersection(
      PullThroughCacheRuleRepositoryPrefixListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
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
            'The <code>nextToken</code> value returned from a previous paginated <code>DescribePullThroughCacheRulesRequest</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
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
            'The maximum number of pull through cache rules returned by <code>DescribePullThroughCacheRulesRequest</code> in paginated output. When this parameter is used, <code>DescribePullThroughCacheRulesRequest</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribePullThroughCacheRulesRequest</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribePullThroughCacheRulesRequest</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        }),
    )
    .exactOptional(),
})

export type DescribePullThroughCacheRulesRequest = z.infer<
  typeof DescribePullThroughCacheRulesRequestSchema
>

export const ReplicationDestinationSchema = z
  .object({
    region: z.intersection(
      RegionSchema,
      z.any().meta({ description: 'The Region to replicate to.' }),
    ),
    registryId: z.intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID of the Amazon ECR private registry to replicate to. When configuring cross-Region replication within your own registry, specify your own account ID.',
        }),
    ),
  })
  .meta({ description: 'An array of objects representing the destination for a replication rule.' })

export type ReplicationDestination = z.infer<typeof ReplicationDestinationSchema>

export const ReplicationDestinationListSchema = z.array(ReplicationDestinationSchema).min(0).max(25)

export type ReplicationDestinationList = z.infer<typeof ReplicationDestinationListSchema>

export const RepositoryFilterValueSchema = z
  .string()
  .regex(/^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$/)
  .min(2)
  .max(256)

export type RepositoryFilterValue = z.infer<typeof RepositoryFilterValueSchema>

export const RepositoryFilterTypeSchema = z.literal('PREFIX_MATCH')

export type RepositoryFilterType = z.infer<typeof RepositoryFilterTypeSchema>

export const RepositoryFilterSchema = z
  .object({
    filter: z.intersection(
      RepositoryFilterValueSchema,
      z
        .any()
        .meta({
          description:
            'The repository filter details. When the <code>PREFIX_MATCH</code> filter type is specified, this value is required and should be the repository name prefix to configure replication for.',
        }),
    ),
    filterType: z.intersection(
      RepositoryFilterTypeSchema,
      z
        .any()
        .meta({
          description:
            'The repository filter type. The only supported value is <code>PREFIX_MATCH</code>, which is a repository name prefix specified with the <code>filter</code> parameter.',
        }),
    ),
  })
  .meta({
    description:
      'The filter settings used with image replication. Specifying a repository filter to a replication rule provides a method for controlling which repositories in a private registry are replicated. If no repository filter is specified, all images in the repository are replicated.',
  })

export type RepositoryFilter = z.infer<typeof RepositoryFilterSchema>

export const RepositoryFilterListSchema = z.array(RepositoryFilterSchema).min(1).max(100)

export type RepositoryFilterList = z.infer<typeof RepositoryFilterListSchema>

export const ReplicationRuleSchema = z
  .object({
    destinations: z.intersection(
      ReplicationDestinationListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects representing the destination for a replication rule.',
        }),
    ),
    repositoryFilters: z
      .intersection(
        RepositoryFilterListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects representing the filters for a replication rule. Specifying a repository filter for a replication rule provides a method for controlling which repositories in a private registry are replicated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An array of objects representing the replication destinations and repository filters for a replication configuration.',
  })

export type ReplicationRule = z.infer<typeof ReplicationRuleSchema>

export const ReplicationRuleListSchema = z.array(ReplicationRuleSchema).min(0).max(10)

export type ReplicationRuleList = z.infer<typeof ReplicationRuleListSchema>

export const ReplicationConfigurationSchema = z
  .object({
    rules: z.intersection(
      ReplicationRuleListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects representing the replication destinations and repository filters for a replication configuration.',
        }),
    ),
  })
  .meta({ description: 'The replication configuration for a registry.' })

export type ReplicationConfiguration = z.infer<typeof ReplicationConfigurationSchema>

export const DescribeRegistryResponseSchema = z.object({
  registryId: z
    .intersection(RegistryIdSchema, z.any().meta({ description: 'The ID of the registry.' }))
    .exactOptional(),
  replicationConfiguration: z
    .intersection(
      ReplicationConfigurationSchema,
      z.any().meta({ description: 'The replication configuration for the registry.' }),
    )
    .exactOptional(),
})

export type DescribeRegistryResponse = z.infer<typeof DescribeRegistryResponseSchema>

export const DescribeRegistryRequestSchema = z.object({})

export type DescribeRegistryRequest = z.infer<typeof DescribeRegistryRequestSchema>

export const RepositoryListSchema = z.array(RepositorySchema)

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
              'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. When the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeRepositoriesResponse = z.infer<typeof DescribeRepositoriesResponseSchema>

export const RepositoryNameListSchema = z.array(RepositoryNameSchema).min(1).max(100)

export type RepositoryNameList = z.infer<typeof RepositoryNameListSchema>

export const DescribeRepositoriesRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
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
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return. This option cannot be used when you specify repositories with <code>repositoryNames</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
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
            'The maximum number of repository results returned by <code>DescribeRepositories</code> in paginated output. When this parameter is used, <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeRepositories</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeRepositories</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. This option cannot be used when you specify repositories with <code>repositoryNames</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeRepositoriesRequest = z.infer<typeof DescribeRepositoriesRequestSchema>

export const Base64Schema = z.string().regex(/^\S+$/)

export type Base64 = z.infer<typeof Base64Schema>

export const ExpirationTimestampSchema = z.iso.datetime({ offset: true })

export type ExpirationTimestamp = z.infer<typeof ExpirationTimestampSchema>

export const ProxyEndpointSchema = z.string()

export type ProxyEndpoint = z.infer<typeof ProxyEndpointSchema>

export const AuthorizationDataSchema = z
  .object({
    authorizationToken: z
      .intersection(
        Base64Schema,
        z
          .any()
          .meta({
            description:
              'A base64-encoded string that contains authorization data for the specified Amazon ECR registry. When the string is decoded, it is presented in the format <code>user:password</code> for private registry authentication using <code>docker login</code>.',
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
    proxyEndpoint: z
      .intersection(
        ProxyEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The registry URL to use for this authorization token in a <code>docker login</code> command. The Amazon ECR registry URL format is <code>https://aws_account_id.dkr.ecr.region.amazonaws.com</code>. For example, <code>https://012345678910.dkr.ecr.us-east-1.amazonaws.com</code>.. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing authorization data for an Amazon ECR registry.' })

export type AuthorizationData = z.infer<typeof AuthorizationDataSchema>

export const AuthorizationDataListSchema = z.array(AuthorizationDataSchema)

export type AuthorizationDataList = z.infer<typeof AuthorizationDataListSchema>

export const GetAuthorizationTokenResponseSchema = z
  .object({
    authorizationData: z
      .intersection(
        AuthorizationDataListSchema,
        z
          .any()
          .meta({
            description:
              'A list of authorization token data objects that correspond to the <code>registryIds</code> values in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type GetAuthorizationTokenResponse = z.infer<typeof GetAuthorizationTokenResponseSchema>

export const GetAuthorizationTokenRegistryIdListSchema = z.array(RegistryIdSchema).min(1).max(10)

export type GetAuthorizationTokenRegistryIdList = z.infer<
  typeof GetAuthorizationTokenRegistryIdListSchema
>

export const GetAuthorizationTokenRequestSchema = z.object({
  registryIds: z
    .intersection(
      GetAuthorizationTokenRegistryIdListSchema,
      z
        .any()
        .meta({
          description:
            "A list of Amazon Web Services account IDs that are associated with the registries for which to get AuthorizationData objects. If you do not specify a registry, the default registry is assumed.This field is deprecated. The returned authorization token can be used to access any Amazon ECR registry that the IAM principal has access to, specifying a registry ID doesn't change the permissions scope of the authorization token.",
          deprecated: true,
        }),
    )
    .exactOptional(),
})

export type GetAuthorizationTokenRequest = z.infer<typeof GetAuthorizationTokenRequestSchema>

export const GetDownloadUrlForLayerResponseSchema = z.object({
  downloadUrl: z
    .intersection(
      UrlSchema,
      z
        .any()
        .meta({ description: 'The pre-signed Amazon S3 download URL for the requested layer.' }),
    )
    .exactOptional(),
  layerDigest: z
    .intersection(
      LayerDigestSchema,
      z.any().meta({ description: 'The digest of the image layer to download.' }),
    )
    .exactOptional(),
})

export type GetDownloadUrlForLayerResponse = z.infer<typeof GetDownloadUrlForLayerResponseSchema>

export const GetDownloadUrlForLayerRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the image layer to download. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the repository that is associated with the image layer to download.',
      }),
  ),
  layerDigest: z.intersection(
    LayerDigestSchema,
    z.any().meta({ description: 'The digest of the image layer to download.' }),
  ),
})

export type GetDownloadUrlForLayerRequest = z.infer<typeof GetDownloadUrlForLayerRequestSchema>

export const LayersNotFoundExceptionSchema = z.any()

export type LayersNotFoundException = z.infer<typeof LayersNotFoundExceptionSchema>

export const LayerInaccessibleExceptionSchema = z.any()

export type LayerInaccessibleException = z.infer<typeof LayerInaccessibleExceptionSchema>

export const GetLifecyclePolicyResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  lifecyclePolicyText: z
    .intersection(
      LifecyclePolicyTextSchema,
      z.any().meta({ description: 'The JSON lifecycle policy text.' }),
    )
    .exactOptional(),
  lastEvaluatedAt: z
    .intersection(
      EvaluationTimestampSchema,
      z
        .any()
        .meta({
          description: 'The time stamp of the last time that the lifecycle policy was run.',
        }),
    )
    .exactOptional(),
})

export type GetLifecyclePolicyResponse = z.infer<typeof GetLifecyclePolicyResponseSchema>

export const GetLifecyclePolicyRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository.' }),
  ),
})

export type GetLifecyclePolicyRequest = z.infer<typeof GetLifecyclePolicyRequestSchema>

export const LifecyclePolicyPreviewStatusSchema = z.enum([
  'IN_PROGRESS',
  'COMPLETE',
  'EXPIRED',
  'FAILED',
])

export type LifecyclePolicyPreviewStatus = z.infer<typeof LifecyclePolicyPreviewStatusSchema>

export const ImageActionTypeSchema = z.literal('EXPIRE')

export type ImageActionType = z.infer<typeof ImageActionTypeSchema>

export const LifecyclePolicyRuleActionSchema = z
  .object({
    type: z
      .intersection(
        ImageActionTypeSchema,
        z.any().meta({ description: 'The type of action to be taken.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The type of action to be taken.' })

export type LifecyclePolicyRuleAction = z.infer<typeof LifecyclePolicyRuleActionSchema>

export const LifecyclePolicyRulePrioritySchema = z.int().min(1)

export type LifecyclePolicyRulePriority = z.infer<typeof LifecyclePolicyRulePrioritySchema>

export const LifecyclePolicyPreviewResultSchema = z
  .object({
    imageTags: z
      .intersection(
        ImageTagListSchema,
        z.any().meta({ description: 'The list of tags associated with this image.' }),
      )
      .exactOptional(),
    imageDigest: z
      .intersection(
        ImageDigestSchema,
        z.any().meta({ description: 'The <code>sha256</code> digest of the image manifest.' }),
      )
      .exactOptional(),
    imagePushedAt: z
      .intersection(
        PushTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository.',
          }),
      )
      .exactOptional(),
    action: z
      .intersection(
        LifecyclePolicyRuleActionSchema,
        z.any().meta({ description: 'The type of action to be taken.' }),
      )
      .exactOptional(),
    appliedRulePriority: z
      .intersection(
        LifecyclePolicyRulePrioritySchema,
        z.any().meta({ description: 'The priority of the applied rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of the lifecycle policy preview.' })

export type LifecyclePolicyPreviewResult = z.infer<typeof LifecyclePolicyPreviewResultSchema>

export const LifecyclePolicyPreviewResultListSchema = z.array(LifecyclePolicyPreviewResultSchema)

export type LifecyclePolicyPreviewResultList = z.infer<
  typeof LifecyclePolicyPreviewResultListSchema
>

export const ImageCountSchema = z.int().min(0)

export type ImageCount = z.infer<typeof ImageCountSchema>

export const LifecyclePolicyPreviewSummarySchema = z
  .object({
    expiringImageTotalCount: z
      .intersection(
        ImageCountSchema,
        z.any().meta({ description: 'The number of expiring images.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of the lifecycle policy preview request.' })

export type LifecyclePolicyPreviewSummary = z.infer<typeof LifecyclePolicyPreviewSummarySchema>

export const GetLifecyclePolicyPreviewResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  lifecyclePolicyText: z
    .intersection(
      LifecyclePolicyTextSchema,
      z.any().meta({ description: 'The JSON lifecycle policy text.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      LifecyclePolicyPreviewStatusSchema,
      z.any().meta({ description: 'The status of the lifecycle policy preview request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>GetLifecyclePolicyPreview</code> request. When the results of a <code>GetLifecyclePolicyPreview</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
  previewResults: z
    .intersection(
      LifecyclePolicyPreviewResultListSchema,
      z.any().meta({ description: 'The results of the lifecycle policy preview request.' }),
    )
    .exactOptional(),
  summary: z
    .intersection(
      LifecyclePolicyPreviewSummarySchema,
      z
        .any()
        .meta({ description: 'The list of images that is returned as a result of the action.' }),
    )
    .exactOptional(),
})

export type GetLifecyclePolicyPreviewResponse = z.infer<
  typeof GetLifecyclePolicyPreviewResponseSchema
>

export const LifecyclePreviewMaxResultsSchema = z.int().min(1).max(100)

export type LifecyclePreviewMaxResults = z.infer<typeof LifecyclePreviewMaxResultsSchema>

export const LifecyclePolicyPreviewFilterSchema = z
  .object({
    tagStatus: z
      .intersection(TagStatusSchema, z.any().meta({ description: 'The tag status of the image.' }))
      .exactOptional(),
  })
  .meta({ description: 'The filter for the lifecycle policy preview.' })

export type LifecyclePolicyPreviewFilter = z.infer<typeof LifecyclePolicyPreviewFilterSchema>

export const GetLifecyclePolicyPreviewRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository.' }),
  ),
  imageIds: z
    .intersection(
      ImageIdentifierListSchema,
      z.any().meta({ description: 'The list of imageIDs to be included.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value returned from a previous paginated&#x2028; <code>GetLifecyclePolicyPreviewRequest</code> request where <code>maxResults</code> was used and the&#x2028; results exceeded the value of that parameter. Pagination continues from the end of the&#x2028; previous results that returned the <code>nextToken</code> value. This value is&#x2028; <code>null</code> when there are no more results to return. This option cannot be used when you specify images with <code>imageIds</code>.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      LifecyclePreviewMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of repository results returned by <code>GetLifecyclePolicyPreviewRequest</code> in&#x2028; paginated output. When this parameter is used, <code>GetLifecyclePolicyPreviewRequest</code> only returns&#x2028; <code>maxResults</code> results in a single page along with a <code>nextToken</code>&#x2028; response element. The remaining results of the initial request can be seen by sending&#x2028; another <code>GetLifecyclePolicyPreviewRequest</code> request with the returned <code>nextToken</code>&#x2028; value. This value can be between 1 and 1000. If this&#x2028; parameter is not used, then <code>GetLifecyclePolicyPreviewRequest</code> returns up to&#x2028; 100 results and a <code>nextToken</code> value, if&#x2028; applicable. This option cannot be used when you specify images with <code>imageIds</code>.',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      LifecyclePolicyPreviewFilterSchema,
      z
        .any()
        .meta({
          description:
            'An optional parameter that filters results based on image tag status and all tags, if tagged.',
        }),
    )
    .exactOptional(),
})

export type GetLifecyclePolicyPreviewRequest = z.infer<
  typeof GetLifecyclePolicyPreviewRequestSchema
>

export const LifecyclePolicyPreviewNotFoundExceptionSchema = z.any()

export type LifecyclePolicyPreviewNotFoundException = z.infer<
  typeof LifecyclePolicyPreviewNotFoundExceptionSchema
>

export const GetRegistryPolicyResponseSchema = z.object({
  registryId: z
    .intersection(RegistryIdSchema, z.any().meta({ description: 'The ID of the registry.' }))
    .exactOptional(),
  policyText: z
    .intersection(
      RegistryPolicyTextSchema,
      z.any().meta({ description: 'The JSON text of the permissions policy for a registry.' }),
    )
    .exactOptional(),
})

export type GetRegistryPolicyResponse = z.infer<typeof GetRegistryPolicyResponseSchema>

export const GetRegistryPolicyRequestSchema = z.object({})

export type GetRegistryPolicyRequest = z.infer<typeof GetRegistryPolicyRequestSchema>

export const ScanTypeSchema = z.enum(['BASIC', 'ENHANCED'])

export type ScanType = z.infer<typeof ScanTypeSchema>

export const RegistryScanningRuleSchema = z
  .object({
    scanFrequency: z.intersection(
      ScanFrequencySchema,
      z
        .any()
        .meta({
          description:
            'The frequency that scans are performed at for a private registry. When the <code>ENHANCED</code> scan type is specified, the supported scan frequencies are <code>CONTINUOUS_SCAN</code> and <code>SCAN_ON_PUSH</code>. When the <code>BASIC</code> scan type is specified, the <code>SCAN_ON_PUSH</code> and <code>MANUAL</code> scan frequencies are supported.',
        }),
    ),
    repositoryFilters: z.intersection(
      ScanningRepositoryFilterListSchema,
      z
        .any()
        .meta({
          description:
            'The repository filters associated with the scanning configuration for a private registry.',
        }),
    ),
  })
  .meta({ description: 'The details of a scanning rule for a private registry.' })

export type RegistryScanningRule = z.infer<typeof RegistryScanningRuleSchema>

export const RegistryScanningRuleListSchema = z.array(RegistryScanningRuleSchema).min(0).max(2)

export type RegistryScanningRuleList = z.infer<typeof RegistryScanningRuleListSchema>

export const RegistryScanningConfigurationSchema = z
  .object({
    scanType: z
      .intersection(
        ScanTypeSchema,
        z.any().meta({ description: 'The type of scanning configured for the registry.' }),
      )
      .exactOptional(),
    rules: z
      .intersection(
        RegistryScanningRuleListSchema,
        z.any().meta({ description: 'The scanning rules associated with the registry.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The scanning configuration for a private registry.' })

export type RegistryScanningConfiguration = z.infer<typeof RegistryScanningConfigurationSchema>

export const GetRegistryScanningConfigurationResponseSchema = z.object({
  registryId: z
    .intersection(RegistryIdSchema, z.any().meta({ description: 'The ID of the registry.' }))
    .exactOptional(),
  scanningConfiguration: z
    .intersection(
      RegistryScanningConfigurationSchema,
      z.any().meta({ description: 'The scanning configuration for the registry.' }),
    )
    .exactOptional(),
})

export type GetRegistryScanningConfigurationResponse = z.infer<
  typeof GetRegistryScanningConfigurationResponseSchema
>

export const GetRegistryScanningConfigurationRequestSchema = z.object({})

export type GetRegistryScanningConfigurationRequest = z.infer<
  typeof GetRegistryScanningConfigurationRequestSchema
>

export const GetRepositoryPolicyResponseSchema = z
  .object({
    registryId: z
      .intersection(
        RegistryIdSchema,
        z.any().meta({ description: 'The registry ID associated with the request.' }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The repository name associated with the request.' }),
      )
      .exactOptional(),
    policyText: z
      .intersection(
        RepositoryPolicyTextSchema,
        z
          .any()
          .meta({ description: 'The JSON repository policy text associated with the repository.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        policyText:
          '{\n  "Version" : "2008-10-17",\n  "Statement" : [ {\n    "Sid" : "new statement",\n    "Effect" : "Allow",\n    "Principal" : {\n     "AWS" : "arn:aws:iam::012345678901:role/CodeDeployDemo"\n    },\n"Action" : [ "ecr:GetDownloadUrlForLayer", "ecr:BatchGetImage", "ecr:BatchCheckLayerAvailability" ]\n } ]\n}',
        registryId: 12345678901,
        repositoryName: 'ubuntu',
      },
    ],
  })

export type GetRepositoryPolicyResponse = z.infer<typeof GetRepositoryPolicyResponseSchema>

export const GetRepositoryPolicyRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository with the policy to retrieve.' }),
  ),
})

export type GetRepositoryPolicyRequest = z.infer<typeof GetRepositoryPolicyRequestSchema>

export const PartSizeSchema = z.int().min(0)

export type PartSize = z.infer<typeof PartSizeSchema>

export const InitiateLayerUploadResponseSchema = z.object({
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

export type InitiateLayerUploadResponse = z.infer<typeof InitiateLayerUploadResponseSchema>

export const InitiateLayerUploadRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry to which you intend to upload layers. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({ description: 'The name of the repository to which you intend to upload layers.' }),
  ),
})

export type InitiateLayerUploadRequest = z.infer<typeof InitiateLayerUploadRequestSchema>

export const ListImagesResponseSchema = z
  .object({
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
              'The <code>nextToken</code> value to include in a future <code>ListImages</code> request. When the results of a <code>ListImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListImagesResponse = z.infer<typeof ListImagesResponseSchema>

export const ListImagesFilterSchema = z
  .object({
    tagStatus: z
      .intersection(
        TagStatusSchema,
        z
          .any()
          .meta({
            description:
              'The tag status with which to filter your <a>ListImages</a> results. You can filter results based on whether they are <code>TAGGED</code> or <code>UNTAGGED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing a filter on a <a>ListImages</a> operation.' })

export type ListImagesFilter = z.infer<typeof ListImagesFilterSchema>

export const ListImagesRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to list images. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The repository with image IDs to be listed.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>ListImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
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
            'The maximum number of image results returned by <code>ListImages</code> in paginated output. When this parameter is used, <code>ListImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      ListImagesFilterSchema,
      z
        .any()
        .meta({
          description:
            'The filter key and value with which to filter your <code>ListImages</code> results.',
        }),
    )
    .exactOptional(),
})

export type ListImagesRequest = z.infer<typeof ListImagesRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the resource.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the only supported resource is an Amazon ECR repository.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutImageResponseSchema = z.object({
  image: z
    .intersection(ImageSchema, z.any().meta({ description: 'Details of the image uploaded.' }))
    .exactOptional(),
})

export type PutImageResponse = z.infer<typeof PutImageResponseSchema>

export const PutImageRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to put the image. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository in which to put the image.' }),
  ),
  imageManifest: z.intersection(
    ImageManifestSchema,
    z.any().meta({ description: 'The image manifest corresponding to the image to be uploaded.' }),
  ),
  imageManifestMediaType: z
    .intersection(
      MediaTypeSchema,
      z
        .any()
        .meta({
          description:
            'The media type of the image manifest. If you push an image manifest that does not contain the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code> in the request.',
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
          description: 'The image digest of the image manifest corresponding to the image.',
        }),
    )
    .exactOptional(),
})

export type PutImageRequest = z.infer<typeof PutImageRequestSchema>

export const ImageAlreadyExistsExceptionSchema = z.any()

export type ImageAlreadyExistsException = z.infer<typeof ImageAlreadyExistsExceptionSchema>

export const ReferencedImagesNotFoundExceptionSchema = z.any()

export type ReferencedImagesNotFoundException = z.infer<
  typeof ReferencedImagesNotFoundExceptionSchema
>

export const ImageTagAlreadyExistsExceptionSchema = z.any()

export type ImageTagAlreadyExistsException = z.infer<typeof ImageTagAlreadyExistsExceptionSchema>

export const ImageDigestDoesNotMatchExceptionSchema = z.any()

export type ImageDigestDoesNotMatchException = z.infer<
  typeof ImageDigestDoesNotMatchExceptionSchema
>

export const PutImageScanningConfigurationResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  imageScanningConfiguration: z
    .intersection(
      ImageScanningConfigurationSchema,
      z.any().meta({ description: 'The image scanning configuration setting for the repository.' }),
    )
    .exactOptional(),
})

export type PutImageScanningConfigurationResponse = z.infer<
  typeof PutImageScanningConfigurationResponseSchema
>

export const PutImageScanningConfigurationRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to update the image scanning configuration setting. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the repository in which to update the image scanning configuration setting.',
      }),
  ),
  imageScanningConfiguration: z.intersection(
    ImageScanningConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The image scanning configuration for the repository. This setting determines whether images are scanned for known vulnerabilities after being pushed to the repository.',
      }),
  ),
})

export type PutImageScanningConfigurationRequest = z.infer<
  typeof PutImageScanningConfigurationRequestSchema
>

export const PutImageTagMutabilityResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  imageTagMutability: z
    .intersection(
      ImageTagMutabilitySchema,
      z.any().meta({ description: 'The image tag mutability setting for the repository.' }),
    )
    .exactOptional(),
})

export type PutImageTagMutabilityResponse = z.infer<typeof PutImageTagMutabilityResponseSchema>

export const PutImageTagMutabilityRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to update the image tag mutability settings. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the repository in which to update the image tag mutability settings.',
      }),
  ),
  imageTagMutability: z.intersection(
    ImageTagMutabilitySchema,
    z
      .any()
      .meta({
        description:
          'The tag mutability setting for the repository. If <code>MUTABLE</code> is specified, image tags can be overwritten. If <code>IMMUTABLE</code> is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.',
      }),
  ),
})

export type PutImageTagMutabilityRequest = z.infer<typeof PutImageTagMutabilityRequestSchema>

export const PutLifecyclePolicyResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  lifecyclePolicyText: z
    .intersection(
      LifecyclePolicyTextSchema,
      z.any().meta({ description: 'The JSON repository policy text.' }),
    )
    .exactOptional(),
})

export type PutLifecyclePolicyResponse = z.infer<typeof PutLifecyclePolicyResponseSchema>

export const PutLifecyclePolicyRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do&#x2028; not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository to receive the policy.' }),
  ),
  lifecyclePolicyText: z.intersection(
    LifecyclePolicyTextSchema,
    z.any().meta({ description: 'The JSON repository policy text to apply to the repository.' }),
  ),
})

export type PutLifecyclePolicyRequest = z.infer<typeof PutLifecyclePolicyRequestSchema>

export const PutRegistryPolicyResponseSchema = z.object({
  registryId: z
    .intersection(RegistryIdSchema, z.any().meta({ description: 'The registry ID.' }))
    .exactOptional(),
  policyText: z
    .intersection(
      RegistryPolicyTextSchema,
      z.any().meta({ description: 'The JSON policy text for your registry.' }),
    )
    .exactOptional(),
})

export type PutRegistryPolicyResponse = z.infer<typeof PutRegistryPolicyResponseSchema>

export const PutRegistryPolicyRequestSchema = z.object({
  policyText: z.intersection(
    RegistryPolicyTextSchema,
    z
      .any()
      .meta({
        description:
          'The JSON policy text to apply to your registry. The policy text follows the same format as IAM policy text. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html">Registry permissions</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      }),
  ),
})

export type PutRegistryPolicyRequest = z.infer<typeof PutRegistryPolicyRequestSchema>

export const PutRegistryScanningConfigurationResponseSchema = z.object({
  registryScanningConfiguration: z
    .intersection(
      RegistryScanningConfigurationSchema,
      z.any().meta({ description: 'The scanning configuration for your registry.' }),
    )
    .exactOptional(),
})

export type PutRegistryScanningConfigurationResponse = z.infer<
  typeof PutRegistryScanningConfigurationResponseSchema
>

export const PutRegistryScanningConfigurationRequestSchema = z.object({
  scanType: z
    .intersection(
      ScanTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scanning type to set for the registry.</p> <p>When a registry scanning configuration is not defined, by default the <code>BASIC</code> scan type is used. When basic scanning is used, you may specify filters to determine which individual repositories, or all repositories, are scanned when new images are pushed to those repositories. Alternatively, you can do manual scans of images with basic scanning.</p> <p>When the <code>ENHANCED</code> scan type is set, Amazon Inspector provides automated vulnerability scanning. You may choose between continuous scanning or scan on push and you may specify filters to determine which individual repositories, or all repositories, are scanned.</p>',
        }),
    )
    .exactOptional(),
  rules: z
    .intersection(
      RegistryScanningRuleListSchema,
      z
        .any()
        .meta({
          description:
            'The scanning rules to use for the registry. A scanning rule is used to determine which repository filters are used and at what frequency scanning will occur.',
        }),
    )
    .exactOptional(),
})

export type PutRegistryScanningConfigurationRequest = z.infer<
  typeof PutRegistryScanningConfigurationRequestSchema
>

export const PutReplicationConfigurationResponseSchema = z.object({
  replicationConfiguration: z
    .intersection(
      ReplicationConfigurationSchema,
      z
        .any()
        .meta({ description: 'The contents of the replication configuration for the registry.' }),
    )
    .exactOptional(),
})

export type PutReplicationConfigurationResponse = z.infer<
  typeof PutReplicationConfigurationResponseSchema
>

export const PutReplicationConfigurationRequestSchema = z.object({
  replicationConfiguration: z.intersection(
    ReplicationConfigurationSchema,
    z
      .any()
      .meta({
        description: 'An object representing the replication configuration for a registry.',
      }),
  ),
})

export type PutReplicationConfigurationRequest = z.infer<
  typeof PutReplicationConfigurationRequestSchema
>

export const SetRepositoryPolicyResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  policyText: z
    .intersection(
      RepositoryPolicyTextSchema,
      z.any().meta({ description: 'The JSON repository policy text applied to the repository.' }),
    )
    .exactOptional(),
})

export type SetRepositoryPolicyResponse = z.infer<typeof SetRepositoryPolicyResponseSchema>

export const SetRepositoryPolicyRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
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
          'The JSON repository policy text to apply to the repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Amazon ECR repository policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      }),
  ),
  force: z
    .intersection(
      ForceFlagSchema,
      z
        .any()
        .meta({
          description:
            'If the policy you are attempting to set on a repository policy would prevent you from setting another policy in the future, you must force the <a>SetRepositoryPolicy</a> operation. This is intended to prevent accidental repository lock outs.',
        }),
    )
    .exactOptional(),
})

export type SetRepositoryPolicyRequest = z.infer<typeof SetRepositoryPolicyRequestSchema>

export const StartImageScanResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  imageId: ImageIdentifierSchema.exactOptional(),
  imageScanStatus: z
    .intersection(
      ImageScanStatusSchema,
      z.any().meta({ description: 'The current state of the scan.' }),
    )
    .exactOptional(),
})

export type StartImageScanResponse = z.infer<typeof StartImageScanResponseSchema>

export const StartImageScanRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to start an image scan request. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository that contains the images to scan.' }),
  ),
  imageId: ImageIdentifierSchema,
})

export type StartImageScanRequest = z.infer<typeof StartImageScanRequestSchema>

export const UnsupportedImageTypeExceptionSchema = z.any()

export type UnsupportedImageTypeException = z.infer<typeof UnsupportedImageTypeExceptionSchema>

export const StartLifecyclePolicyPreviewResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  lifecyclePolicyText: z
    .intersection(
      LifecyclePolicyTextSchema,
      z.any().meta({ description: 'The JSON repository policy text.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      LifecyclePolicyPreviewStatusSchema,
      z.any().meta({ description: 'The status of the lifecycle policy preview request.' }),
    )
    .exactOptional(),
})

export type StartLifecyclePolicyPreviewResponse = z.infer<
  typeof StartLifecyclePolicyPreviewResponseSchema
>

export const StartLifecyclePolicyPreviewRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository to be evaluated.' }),
  ),
  lifecyclePolicyText: z
    .intersection(
      LifecyclePolicyTextSchema,
      z
        .any()
        .meta({
          description:
            'The policy to be evaluated against. If you do not specify a policy, the current policy for the repository is used.',
        }),
    )
    .exactOptional(),
})

export type StartLifecyclePolicyPreviewRequest = z.infer<
  typeof StartLifecyclePolicyPreviewRequestSchema
>

export const LifecyclePolicyPreviewInProgressExceptionSchema = z.any()

export type LifecyclePolicyPreviewInProgressException = z.infer<
  typeof LifecyclePolicyPreviewInProgressExceptionSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the the resource to which to add tags. Currently, the only supported resource is an Amazon ECR repository.',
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

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource from which to remove tags. Currently, the only supported resource is an Amazon ECR repository.',
      }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The keys of the tags to be removed.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UploadLayerPartResponseSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z.any().meta({ description: 'The registry ID associated with the request.' }),
    )
    .exactOptional(),
  repositoryName: z
    .intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name associated with the request.' }),
    )
    .exactOptional(),
  uploadId: z
    .intersection(
      UploadIdSchema,
      z.any().meta({ description: 'The upload ID associated with the request.' }),
    )
    .exactOptional(),
  lastByteReceived: z
    .intersection(
      PartSizeSchema,
      z.any().meta({ description: 'The integer value of the last byte received in the request.' }),
    )
    .exactOptional(),
})

export type UploadLayerPartResponse = z.infer<typeof UploadLayerPartResponseSchema>

export const LayerPartBlobSchema = z.string().min(0).max(20971520)

export type LayerPartBlob = z.infer<typeof LayerPartBlobSchema>

export const UploadLayerPartRequestSchema = z.object({
  registryId: z
    .intersection(
      RegistryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID associated with the registry to which you are uploading layer parts. If you do not specify a registry, the default registry is assumed.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({ description: 'The name of the repository to which you are uploading layer parts.' }),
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

export type UploadLayerPartRequest = z.infer<typeof UploadLayerPartRequestSchema>

export const InvalidLayerPartExceptionSchema = z.any()

export type InvalidLayerPartException = z.infer<typeof InvalidLayerPartExceptionSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability'),
    }),
    json: BatchCheckLayerAvailabilityRequestSchema,
    response: BatchCheckLayerAvailabilityResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage'),
    }),
    json: BatchDeleteImageRequestSchema,
    response: BatchDeleteImageResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.BatchGetImage'),
  }),
  json: BatchGetImageRequestSchema,
  response: BatchGetImageResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
      ),
    }),
    json: BatchGetRepositoryScanningConfigurationRequestSchema,
    response: BatchGetRepositoryScanningConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload'),
    }),
    json: CompleteLayerUploadRequestSchema,
    response: CompleteLayerUploadResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule'),
    }),
    json: CreatePullThroughCacheRuleRequestSchema,
    response: CreatePullThroughCacheRuleResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.CreateRepository'),
    }),
    json: CreateRepositoryRequestSchema,
    response: CreateRepositoryResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy'),
    }),
    json: DeleteLifecyclePolicyRequestSchema,
    response: DeleteLifecyclePolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule'),
    }),
    json: DeletePullThroughCacheRuleRequestSchema,
    response: DeletePullThroughCacheRuleResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy'),
    }),
    json: DeleteRegistryPolicyRequestSchema,
    response: DeleteRegistryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DeleteRepository'),
    }),
    json: DeleteRepositoryRequestSchema,
    response: DeleteRepositoryResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy'),
    }),
    json: DeleteRepositoryPolicyRequestSchema,
    response: DeleteRepositoryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
      ),
    }),
    json: DescribeImageReplicationStatusRequestSchema,
    response: DescribeImageReplicationStatusResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings'),
    }),
    json: DescribeImageScanFindingsRequestSchema,
    response: DescribeImageScanFindingsResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesHandler = defineHandler(
  {
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DescribeImages'),
    }),
    json: DescribeImagesRequestSchema,
    response: DescribeImagesResponseSchema,
  },
)

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
      ),
    }),
    json: DescribePullThroughCacheRulesRequestSchema,
    response: DescribePullThroughCacheRulesResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DescribeRegistry'),
    }),
    json: DescribeRegistryRequestSchema,
    response: DescribeRegistryResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.DescribeRepositories'),
    }),
    json: DescribeRepositoriesRequestSchema,
    response: DescribeRepositoriesResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken'),
    }),
    json: GetAuthorizationTokenRequestSchema,
    response: GetAuthorizationTokenResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer'),
    }),
    json: GetDownloadUrlForLayerRequestSchema,
    response: GetDownloadUrlForLayerResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy'),
    }),
    json: GetLifecyclePolicyRequestSchema,
    response: GetLifecyclePolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview'),
    }),
    json: GetLifecyclePolicyPreviewRequestSchema,
    response: GetLifecyclePolicyPreviewResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy'),
    }),
    json: GetRegistryPolicyRequestSchema,
    response: GetRegistryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
      ),
    }),
    json: GetRegistryScanningConfigurationRequestSchema,
    response: GetRegistryScanningConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy'),
    }),
    json: GetRepositoryPolicyRequestSchema,
    response: GetRepositoryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload'),
    }),
    json: InitiateLayerUploadRequestSchema,
    response: InitiateLayerUploadResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.ListImages'),
  }),
  json: ListImagesRequestSchema,
  response: ListImagesResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.ListTagsForResource'),
    }),
    json: ListTagsForResourceRequestSchema,
    response: ListTagsForResourceResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.PutImage'),
  }),
  json: PutImageRequestSchema,
  response: PutImageResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
      ),
    }),
    json: PutImageScanningConfigurationRequestSchema,
    response: PutImageScanningConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability'),
    }),
    json: PutImageTagMutabilityRequestSchema,
    response: PutImageTagMutabilityResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy'),
    }),
    json: PutLifecyclePolicyRequestSchema,
    response: PutLifecyclePolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy'),
    }),
    json: PutRegistryPolicyRequestSchema,
    response: PutRegistryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
      ),
    }),
    json: PutRegistryScanningConfigurationRequestSchema,
    response: PutRegistryScanningConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration'),
    }),
    json: PutReplicationConfigurationRequestSchema,
    response: PutReplicationConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy'),
    }),
    json: SetRepositoryPolicyRequestSchema,
    response: SetRepositoryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.StartImageScan'),
    }),
    json: StartImageScanRequestSchema,
    response: StartImageScanResponseSchema,
  },
)

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview'),
    }),
    json: StartLifecyclePolicyPreviewRequestSchema,
    response: StartLifecyclePolicyPreviewResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.UploadLayerPart'),
    }),
    json: UploadLayerPartRequestSchema,
    response: UploadLayerPartResponseSchema,
  })
