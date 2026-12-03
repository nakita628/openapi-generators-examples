import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LayerDigestSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+/))

export type LayerDigest = v.InferOutput<typeof LayerDigestSchema>

export const LayerAvailabilitySchema = v.picklist(['AVAILABLE', 'UNAVAILABLE'])

export type LayerAvailability = v.InferOutput<typeof LayerAvailabilitySchema>

export const LayerSizeInBytesSchema = v.pipe(v.number(), v.integer())

export type LayerSizeInBytes = v.InferOutput<typeof LayerSizeInBytesSchema>

export const MediaTypeSchema = v.string()

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const LayerSchema = v.pipe(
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
  v.description('An object representing an Amazon ECR image layer.'),
)

export type Layer = v.InferOutput<typeof LayerSchema>

export const LayerListSchema = v.array(LayerSchema)

export type LayerList = v.InferOutput<typeof LayerListSchema>

export const BatchedOperationLayerDigestSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1000),
)

export type BatchedOperationLayerDigest = v.InferOutput<typeof BatchedOperationLayerDigestSchema>

export const LayerFailureCodeSchema = v.picklist(['InvalidLayerDigest', 'MissingLayerDigest'])

export type LayerFailureCode = v.InferOutput<typeof LayerFailureCodeSchema>

export const LayerFailureReasonSchema = v.string()

export type LayerFailureReason = v.InferOutput<typeof LayerFailureReasonSchema>

export const LayerFailureSchema = v.pipe(
  v.partial(
    v.object({
      layerDigest: v.intersect([
        BatchedOperationLayerDigestSchema,
        v.pipe(v.any(), v.description('The layer digest associated with the failure.')),
      ]),
      failureCode: v.intersect([
        LayerFailureCodeSchema,
        v.pipe(v.any(), v.description('The failure code associated with the failure.')),
      ]),
      failureReason: v.intersect([
        LayerFailureReasonSchema,
        v.pipe(v.any(), v.description('The reason for the failure.')),
      ]),
    }),
  ),
  v.description('An object representing an Amazon ECR image layer failure.'),
)

export type LayerFailure = v.InferOutput<typeof LayerFailureSchema>

export const LayerFailureListSchema = v.array(LayerFailureSchema)

export type LayerFailureList = v.InferOutput<typeof LayerFailureListSchema>

export const BatchCheckLayerAvailabilityResponseSchema = v.partial(
  v.object({
    layers: v.intersect([
      LayerListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of image layer objects corresponding to the image layer references in the request.',
        ),
      ),
    ]),
    failures: v.intersect([
      LayerFailureListSchema,
      v.pipe(v.any(), v.description('Any failures associated with the call.')),
    ]),
  }),
)

export type BatchCheckLayerAvailabilityResponse = v.InferOutput<
  typeof BatchCheckLayerAvailabilityResponseSchema
>

export const RegistryIdSchema = v.pipe(v.string(), v.regex(/[0-9]{12}/))

export type RegistryId = v.InferOutput<typeof RegistryIdSchema>

export const RepositoryNameSchema = v.pipe(
  v.string(),
  v.regex(/(?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*/),
  v.minCodePoints(2),
  v.maxCodePoints(256),
)

export type RepositoryName = v.InferOutput<typeof RepositoryNameSchema>

export const BatchedOperationLayerDigestListSchema = v.pipe(
  v.array(BatchedOperationLayerDigestSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type BatchedOperationLayerDigestList = v.InferOutput<
  typeof BatchedOperationLayerDigestListSchema
>

export const BatchCheckLayerAvailabilityRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the image layers to check. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository that is associated with the image layers to check.',
      ),
    ),
  ]),
  layerDigests: v.intersect([
    BatchedOperationLayerDigestListSchema,
    v.pipe(v.any(), v.description('The digests of the image layers to check.')),
  ]),
})

export type BatchCheckLayerAvailabilityRequest = v.InferOutput<
  typeof BatchCheckLayerAvailabilityRequestSchema
>

export const RepositoryNotFoundExceptionSchema = v.any()

export type RepositoryNotFoundException = v.InferOutput<typeof RepositoryNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ServerExceptionSchema = v.any()

export type ServerException = v.InferOutput<typeof ServerExceptionSchema>

export const ImageDigestSchema = v.string()

export type ImageDigest = v.InferOutput<typeof ImageDigestSchema>

export const ImageTagSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type ImageTag = v.InferOutput<typeof ImageTagSchema>

export const ImageIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      imageDigest: v.intersect([
        ImageDigestSchema,
        v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image manifest.')),
      ]),
      imageTag: v.intersect([
        ImageTagSchema,
        v.pipe(v.any(), v.description('The tag used for the image.')),
      ]),
    }),
  ),
  v.description('An object with identifying information for an image in an Amazon ECR repository.'),
)

export type ImageIdentifier = v.InferOutput<typeof ImageIdentifierSchema>

export const ImageIdentifierListSchema = v.pipe(
  v.array(ImageIdentifierSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ImageIdentifierList = v.InferOutput<typeof ImageIdentifierListSchema>

export const ImageFailureCodeSchema = v.picklist([
  'InvalidImageDigest',
  'InvalidImageTag',
  'ImageTagDoesNotMatchDigest',
  'ImageNotFound',
  'MissingDigestAndTag',
  'ImageReferencedByManifestList',
  'KmsError',
])

export type ImageFailureCode = v.InferOutput<typeof ImageFailureCodeSchema>

export const ImageFailureReasonSchema = v.string()

export type ImageFailureReason = v.InferOutput<typeof ImageFailureReasonSchema>

export const ImageFailureSchema = v.pipe(
  v.partial(
    v.object({
      imageId: v.intersect([
        ImageIdentifierSchema,
        v.pipe(v.any(), v.description('The image ID associated with the failure.')),
      ]),
      failureCode: v.intersect([
        ImageFailureCodeSchema,
        v.pipe(v.any(), v.description('The code associated with the failure.')),
      ]),
      failureReason: v.intersect([
        ImageFailureReasonSchema,
        v.pipe(v.any(), v.description('The reason for the failure.')),
      ]),
    }),
  ),
  v.description('An object representing an Amazon ECR image failure.'),
)

export type ImageFailure = v.InferOutput<typeof ImageFailureSchema>

export const ImageFailureListSchema = v.array(ImageFailureSchema)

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
  v.metadata({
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
  }),
)

export type BatchDeleteImageResponse = v.InferOutput<typeof BatchDeleteImageResponseSchema>

export const BatchDeleteImageRequestSchema = v.pipe(
  v.object({
    registryId: v.optional(
      v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID associated with the registry that contains the image to delete. If you do not specify a registry, the default registry is assumed.',
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository that contains the image to delete.')),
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
  v.description(
    'Deletes specified images within a specified repository. Images are specified with either the <code>imageTag</code> or <code>imageDigest</code>.',
  ),
)

export type BatchDeleteImageRequest = v.InferOutput<typeof BatchDeleteImageRequestSchema>

export const ImageManifestSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4194304))

export type ImageManifest = v.InferOutput<typeof ImageManifestSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID associated with the registry containing the image.',
          ),
        ),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository associated with the image.')),
      ]),
      imageId: v.intersect([
        ImageIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object containing the image tag and image digest associated with an image.',
          ),
        ),
      ]),
      imageManifest: v.intersect([
        ImageManifestSchema,
        v.pipe(v.any(), v.description('The image manifest associated with the image.')),
      ]),
      imageManifestMediaType: v.intersect([
        MediaTypeSchema,
        v.pipe(v.any(), v.description('The manifest media type of the image.')),
      ]),
    }),
  ),
  v.description('An object representing an Amazon ECR image.'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ImageListSchema = v.array(ImageSchema)

export type ImageList = v.InferOutput<typeof ImageListSchema>

export const BatchGetImageResponseSchema = v.pipe(
  v.partial(
    v.object({
      images: v.intersect([
        ImageListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of image objects corresponding to the image references in the request.',
          ),
        ),
      ]),
      failures: v.intersect([
        ImageFailureListSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchGetImageResponse = v.InferOutput<typeof BatchGetImageResponseSchema>

export const MediaTypeListSchema = v.pipe(
  v.array(MediaTypeSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type MediaTypeList = v.InferOutput<typeof MediaTypeListSchema>

export const BatchGetImageRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the images to describe. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The repository that contains the images to describe.')),
  ]),
  imageIds: v.intersect([
    ImageIdentifierListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of image ID references that correspond to images to describe. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
      ),
    ),
  ]),
  acceptedMediaTypes: v.optional(
    v.intersect([
      MediaTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The accepted media types for the request.</p> <p>Valid values: <code>application/vnd.docker.distribution.manifest.v1+json</code> | <code>application/vnd.docker.distribution.manifest.v2+json</code> | <code>application/vnd.oci.image.manifest.v1+json</code> </p>',
        ),
      ),
    ]),
  ),
})

export type BatchGetImageRequest = v.InferOutput<typeof BatchGetImageRequestSchema>

export const ArnSchema = v.string()

export type Arn = v.InferOutput<typeof ArnSchema>

export const ScanOnPushFlagSchema = v.boolean()

export type ScanOnPushFlag = v.InferOutput<typeof ScanOnPushFlagSchema>

export const ScanFrequencySchema = v.picklist(['SCAN_ON_PUSH', 'CONTINUOUS_SCAN', 'MANUAL'])

export type ScanFrequency = v.InferOutput<typeof ScanFrequencySchema>

export const ScanningRepositoryFilterValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9*](?:[._\-\/a-z0-9*]?[a-z0-9*]+)*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ScanningRepositoryFilterValue = v.InferOutput<
  typeof ScanningRepositoryFilterValueSchema
>

export const ScanningRepositoryFilterTypeSchema = v.literal('WILDCARD')

export type ScanningRepositoryFilterType = v.InferOutput<typeof ScanningRepositoryFilterTypeSchema>

export const ScanningRepositoryFilterSchema = v.pipe(
  v.object({
    filter: v.intersect([
      ScanningRepositoryFilterValueSchema,
      v.pipe(v.any(), v.description('The filter to use when scanning.')),
    ]),
    filterType: v.intersect([
      ScanningRepositoryFilterTypeSchema,
      v.pipe(v.any(), v.description('The type associated with the filter.')),
    ]),
  }),
  v.description(
    'The details of a scanning repository filter. For more information on how to use filters, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html#image-scanning-filters">Using filters</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
  ),
)

export type ScanningRepositoryFilter = v.InferOutput<typeof ScanningRepositoryFilterSchema>

export const ScanningRepositoryFilterListSchema = v.pipe(
  v.array(ScanningRepositoryFilterSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ScanningRepositoryFilterList = v.InferOutput<typeof ScanningRepositoryFilterListSchema>

export const RepositoryScanningConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      repositoryArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the repository.')),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository.')),
      ]),
      scanOnPush: v.intersect([
        ScanOnPushFlagSchema,
        v.pipe(
          v.any(),
          v.description('Whether or not scan on push is configured for the repository.'),
        ),
      ]),
      scanFrequency: v.intersect([
        ScanFrequencySchema,
        v.pipe(v.any(), v.description('The scan frequency for the repository.')),
      ]),
      appliedScanFilters: v.intersect([
        ScanningRepositoryFilterListSchema,
        v.pipe(v.any(), v.description('The scan filters applied to the repository.')),
      ]),
    }),
  ),
  v.description('The details of the scanning configuration for a repository.'),
)

export type RepositoryScanningConfiguration = v.InferOutput<
  typeof RepositoryScanningConfigurationSchema
>

export const RepositoryScanningConfigurationListSchema = v.array(
  RepositoryScanningConfigurationSchema,
)

export type RepositoryScanningConfigurationList = v.InferOutput<
  typeof RepositoryScanningConfigurationListSchema
>

export const ScanningConfigurationFailureCodeSchema = v.literal('REPOSITORY_NOT_FOUND')

export type ScanningConfigurationFailureCode = v.InferOutput<
  typeof ScanningConfigurationFailureCodeSchema
>

export const ScanningConfigurationFailureReasonSchema = v.string()

export type ScanningConfigurationFailureReason = v.InferOutput<
  typeof ScanningConfigurationFailureReasonSchema
>

export const RepositoryScanningConfigurationFailureSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository.')),
      ]),
      failureCode: v.intersect([
        ScanningConfigurationFailureCodeSchema,
        v.pipe(v.any(), v.description('The failure code.')),
      ]),
      failureReason: v.intersect([
        ScanningConfigurationFailureReasonSchema,
        v.pipe(v.any(), v.description('The reason for the failure.')),
      ]),
    }),
  ),
  v.description(
    'The details about any failures associated with the scanning configuration of a repository.',
  ),
)

export type RepositoryScanningConfigurationFailure = v.InferOutput<
  typeof RepositoryScanningConfigurationFailureSchema
>

export const RepositoryScanningConfigurationFailureListSchema = v.array(
  RepositoryScanningConfigurationFailureSchema,
)

export type RepositoryScanningConfigurationFailureList = v.InferOutput<
  typeof RepositoryScanningConfigurationFailureListSchema
>

export const BatchGetRepositoryScanningConfigurationResponseSchema = v.partial(
  v.object({
    scanningConfigurations: v.intersect([
      RepositoryScanningConfigurationListSchema,
      v.pipe(v.any(), v.description('The scanning configuration for the requested repositories.')),
    ]),
    failures: v.intersect([
      RepositoryScanningConfigurationFailureListSchema,
      v.pipe(v.any(), v.description('Any failures associated with the call.')),
    ]),
  }),
)

export type BatchGetRepositoryScanningConfigurationResponse = v.InferOutput<
  typeof BatchGetRepositoryScanningConfigurationResponseSchema
>

export const ScanningConfigurationRepositoryNameListSchema = v.pipe(
  v.array(RepositoryNameSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type ScanningConfigurationRepositoryNameList = v.InferOutput<
  typeof ScanningConfigurationRepositoryNameListSchema
>

export const BatchGetRepositoryScanningConfigurationRequestSchema = v.object({
  repositoryNames: v.intersect([
    ScanningConfigurationRepositoryNameListSchema,
    v.pipe(
      v.any(),
      v.description('One or more repository names to get the scanning configuration for.'),
    ),
  ]),
})

export type BatchGetRepositoryScanningConfigurationRequest = v.InferOutput<
  typeof BatchGetRepositoryScanningConfigurationRequestSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const UploadIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
)

export type UploadId = v.InferOutput<typeof UploadIdSchema>

export const CompleteLayerUploadResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    uploadId: v.intersect([
      UploadIdSchema,
      v.pipe(v.any(), v.description('The upload ID associated with the layer.')),
    ]),
    layerDigest: v.intersect([
      LayerDigestSchema,
      v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image layer.')),
    ]),
  }),
)

export type CompleteLayerUploadResponse = v.InferOutput<typeof CompleteLayerUploadResponseSchema>

export const LayerDigestListSchema = v.pipe(
  v.array(LayerDigestSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type LayerDigestList = v.InferOutput<typeof LayerDigestListSchema>

export const CompleteLayerUploadRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry to which to upload layers. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository to associate with the image layer.')),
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
})

export type CompleteLayerUploadRequest = v.InferOutput<typeof CompleteLayerUploadRequestSchema>

export const UploadNotFoundExceptionSchema = v.any()

export type UploadNotFoundException = v.InferOutput<typeof UploadNotFoundExceptionSchema>

export const InvalidLayerExceptionSchema = v.any()

export type InvalidLayerException = v.InferOutput<typeof InvalidLayerExceptionSchema>

export const LayerPartTooSmallExceptionSchema = v.any()

export type LayerPartTooSmallException = v.InferOutput<typeof LayerPartTooSmallExceptionSchema>

export const LayerAlreadyExistsExceptionSchema = v.any()

export type LayerAlreadyExistsException = v.InferOutput<typeof LayerAlreadyExistsExceptionSchema>

export const EmptyUploadExceptionSchema = v.any()

export type EmptyUploadException = v.InferOutput<typeof EmptyUploadExceptionSchema>

export const KmsExceptionSchema = v.any()

export type KmsException = v.InferOutput<typeof KmsExceptionSchema>

export const PullThroughCacheRuleRepositoryPrefixSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9]+(?:[._-][a-z0-9]+)*/),
  v.minCodePoints(2),
  v.maxCodePoints(20),
)

export type PullThroughCacheRuleRepositoryPrefix = v.InferOutput<
  typeof PullThroughCacheRuleRepositoryPrefixSchema
>

export const UrlSchema = v.string()

export type Url = v.InferOutput<typeof UrlSchema>

export const CreationTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationTimestamp = v.InferOutput<typeof CreationTimestampSchema>

export const CreatePullThroughCacheRuleResponseSchema = v.partial(
  v.object({
    ecrRepositoryPrefix: v.intersect([
      PullThroughCacheRuleRepositoryPrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon ECR repository prefix associated with the pull through cache rule.',
        ),
      ),
    ]),
    upstreamRegistryUrl: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description('The upstream registry URL associated with the pull through cache rule.'),
      ),
    ]),
    createdAt: v.intersect([
      CreationTimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in JavaScript date format, when the pull through cache rule was created.',
        ),
      ),
    ]),
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
  }),
)

export type CreatePullThroughCacheRuleResponse = v.InferOutput<
  typeof CreatePullThroughCacheRuleResponseSchema
>

export const CreatePullThroughCacheRuleRequestSchema = v.object({
  ecrRepositoryPrefix: v.intersect([
    PullThroughCacheRuleRepositoryPrefixSchema,
    v.pipe(
      v.any(),
      v.description(
        'The repository name prefix to use when caching images from the source registry.',
      ),
    ),
  ]),
  upstreamRegistryUrl: v.intersect([
    UrlSchema,
    v.pipe(
      v.any(),
      v.description(
        'The registry URL of the upstream public registry to use as the source for the pull through cache rule.',
      ),
    ),
  ]),
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry to create the pull through cache rule for. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
})

export type CreatePullThroughCacheRuleRequest = v.InferOutput<
  typeof CreatePullThroughCacheRuleRequestSchema
>

export const PullThroughCacheRuleAlreadyExistsExceptionSchema = v.any()

export type PullThroughCacheRuleAlreadyExistsException = v.InferOutput<
  typeof PullThroughCacheRuleAlreadyExistsExceptionSchema
>

export const UnsupportedUpstreamRegistryExceptionSchema = v.any()

export type UnsupportedUpstreamRegistryException = v.InferOutput<
  typeof UnsupportedUpstreamRegistryExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ImageTagMutabilitySchema = v.picklist(['MUTABLE', 'IMMUTABLE'])

export type ImageTagMutability = v.InferOutput<typeof ImageTagMutabilitySchema>

export const ImageScanningConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      scanOnPush: v.intersect([
        ScanOnPushFlagSchema,
        v.pipe(
          v.any(),
          v.description(
            'The setting that determines whether images are scanned after being pushed to a repository. If set to <code>true</code>, images will be scanned after being pushed. If this parameter is not specified, it will default to <code>false</code> and images will not be scanned unless a scan is manually started with the <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_StartImageScan.html">API_StartImageScan</a> API.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The image scanning configuration for a repository.'),
)

export type ImageScanningConfiguration = v.InferOutput<typeof ImageScanningConfigurationSchema>

export const EncryptionTypeSchema = v.picklist(['AES256', 'KMS'])

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const KmsKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type KmsKey = v.InferOutput<typeof KmsKeySchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.object({
    encryptionType: v.intersect([
      EncryptionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The encryption type to use.</p> <p>If you use the <code>KMS</code> encryption type, the contents of the repository will be encrypted using server-side encryption with Key Management Service key stored in KMS. When you use KMS to encrypt your data, you can either use the default Amazon Web Services managed KMS key for Amazon ECR, or specify your own KMS key, which you already created. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingKMSEncryption.html">Protecting data using server-side encryption with an KMS key stored in Key Management Service (SSE-KMS)</a> in the <i>Amazon Simple Storage Service Console Developer Guide</i>.</p> <p>If you use the <code>AES256</code> encryption type, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts the images in the repository using an AES-256 encryption algorithm. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingServerSideEncryption.html">Protecting data using server-side encryption with Amazon S3-managed encryption keys (SSE-S3)</a> in the <i>Amazon Simple Storage Service Console Developer Guide</i>.</p>',
        ),
      ),
    ]),
    kmsKey: v.optional(
      v.intersect([
        KmsKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'If you use the <code>KMS</code> encryption type, specify the KMS key to use for encryption. The alias, key ID, or full ARN of the KMS key can be specified. The key must exist in the same Region as the repository. If no key is specified, the default Amazon Web Services managed KMS key for Amazon ECR will be used.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.</p> <p>By default, when no encryption configuration is set or the <code>AES256</code> encryption type is used, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts your data at rest using an AES-256 encryption algorithm. This does not require any action on your part.</p> <p>For more control over the encryption of the contents of your repository, you can use server-side encryption with Key Management Service key stored in Key Management Service (KMS) to encrypt your images. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html">Amazon ECR encryption at rest</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
  ),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const RepositorySchema = v.pipe(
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
            'The Amazon Web Services account ID associated with the registry that contains the repository.',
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
      imageTagMutability: v.intersect([
        ImageTagMutabilitySchema,
        v.pipe(v.any(), v.description('The tag mutability setting for the repository.')),
      ]),
      imageScanningConfiguration: ImageScanningConfigurationSchema,
      encryptionConfiguration: v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing a repository.'),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const CreateRepositoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      repository: v.intersect([
        RepositorySchema,
        v.pipe(v.any(), v.description('The repository that was created.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        repository: {
          registryId: 12345678901,
          repositoryArn: 'arn:aws:ecr:us-west-2:012345678901:repository/project-a/nginx-web-app',
          repositoryName: 'project-a/nginx-web-app',
        },
      },
    ],
  }),
)

export type CreateRepositoryResponse = v.InferOutput<typeof CreateRepositoryResponseSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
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
          v.description('A <code>value</code> acts as a descriptor within a tag category (key).'),
        ),
      ]),
    }),
  ),
  v.description(
    'The metadata to apply to a resource to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateRepositoryRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry to create the repository. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name to use for the repository. The repository name may be specified on its own (such as <code>nginx-web-app</code>) or it can be prepended with a namespace to group the repository into a category (such as <code>project-a/nginx-web-app</code>).',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata that you apply to the repository to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      ),
    ]),
  ),
  imageTagMutability: v.optional(
    v.intersect([
      ImageTagMutabilitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The tag mutability setting for the repository. If this parameter is omitted, the default setting of <code>MUTABLE</code> will be used which will allow image tags to be overwritten. If <code>IMMUTABLE</code> is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.',
        ),
      ),
    ]),
  ),
  imageScanningConfiguration: v.optional(
    v.intersect([
      ImageScanningConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The image scanning configuration for the repository. This determines whether images are scanned for known vulnerabilities after being pushed to the repository.',
        ),
      ),
    ]),
  ),
  encryptionConfiguration: v.optional(
    v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.',
        ),
      ),
    ]),
  ),
})

export type CreateRepositoryRequest = v.InferOutput<typeof CreateRepositoryRequestSchema>

export const InvalidTagParameterExceptionSchema = v.any()

export type InvalidTagParameterException = v.InferOutput<typeof InvalidTagParameterExceptionSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const RepositoryAlreadyExistsExceptionSchema = v.any()

export type RepositoryAlreadyExistsException = v.InferOutput<
  typeof RepositoryAlreadyExistsExceptionSchema
>

export const LifecyclePolicyTextSchema = v.pipe(
  v.string(),
  v.minCodePoints(100),
  v.maxCodePoints(30720),
)

export type LifecyclePolicyText = v.InferOutput<typeof LifecyclePolicyTextSchema>

export const EvaluationTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EvaluationTimestamp = v.InferOutput<typeof EvaluationTimestampSchema>

export const DeleteLifecyclePolicyResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    lifecyclePolicyText: v.intersect([
      LifecyclePolicyTextSchema,
      v.pipe(v.any(), v.description('The JSON lifecycle policy text.')),
    ]),
    lastEvaluatedAt: v.intersect([
      EvaluationTimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time stamp of the last time that the lifecycle policy was run.'),
      ),
    ]),
  }),
)

export type DeleteLifecyclePolicyResponse = v.InferOutput<
  typeof DeleteLifecyclePolicyResponseSchema
>

export const DeleteLifecyclePolicyRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository.')),
  ]),
})

export type DeleteLifecyclePolicyRequest = v.InferOutput<typeof DeleteLifecyclePolicyRequestSchema>

export const LifecyclePolicyNotFoundExceptionSchema = v.any()

export type LifecyclePolicyNotFoundException = v.InferOutput<
  typeof LifecyclePolicyNotFoundExceptionSchema
>

export const DeletePullThroughCacheRuleResponseSchema = v.partial(
  v.object({
    ecrRepositoryPrefix: v.intersect([
      PullThroughCacheRuleRepositoryPrefixSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon ECR repository prefix associated with the request.'),
      ),
    ]),
    upstreamRegistryUrl: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description('The upstream registry URL associated with the pull through cache rule.'),
      ),
    ]),
    createdAt: v.intersect([
      CreationTimestampSchema,
      v.pipe(v.any(), v.description('The timestamp associated with the pull through cache rule.')),
    ]),
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
  }),
)

export type DeletePullThroughCacheRuleResponse = v.InferOutput<
  typeof DeletePullThroughCacheRuleResponseSchema
>

export const DeletePullThroughCacheRuleRequestSchema = v.object({
  ecrRepositoryPrefix: v.intersect([
    PullThroughCacheRuleRepositoryPrefixSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon ECR repository prefix associated with the pull through cache rule to delete.',
      ),
    ),
  ]),
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the pull through cache rule. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
})

export type DeletePullThroughCacheRuleRequest = v.InferOutput<
  typeof DeletePullThroughCacheRuleRequestSchema
>

export const PullThroughCacheRuleNotFoundExceptionSchema = v.any()

export type PullThroughCacheRuleNotFoundException = v.InferOutput<
  typeof PullThroughCacheRuleNotFoundExceptionSchema
>

export const RegistryPolicyTextSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(10240),
)

export type RegistryPolicyText = v.InferOutput<typeof RegistryPolicyTextSchema>

export const DeleteRegistryPolicyResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    policyText: v.intersect([
      RegistryPolicyTextSchema,
      v.pipe(
        v.any(),
        v.description('The contents of the registry permissions policy that was deleted.'),
      ),
    ]),
  }),
)

export type DeleteRegistryPolicyResponse = v.InferOutput<typeof DeleteRegistryPolicyResponseSchema>

export const DeleteRegistryPolicyRequestSchema = v.partial(v.object({}))

export type DeleteRegistryPolicyRequest = v.InferOutput<typeof DeleteRegistryPolicyRequestSchema>

export const RegistryPolicyNotFoundExceptionSchema = v.any()

export type RegistryPolicyNotFoundException = v.InferOutput<
  typeof RegistryPolicyNotFoundExceptionSchema
>

export const DeleteRepositoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      repository: v.intersect([
        RepositorySchema,
        v.pipe(v.any(), v.description('The repository that was deleted.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        repository: {
          registryId: 12345678901,
          repositoryArn: 'arn:aws:ecr:us-west-2:012345678901:repository/ubuntu',
          repositoryName: 'ubuntu',
        },
      },
    ],
  }),
)

export type DeleteRepositoryResponse = v.InferOutput<typeof DeleteRepositoryResponseSchema>

export const ForceFlagSchema = v.boolean()

export type ForceFlag = v.InferOutput<typeof ForceFlagSchema>

export const DeleteRepositoryRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository to delete. If you do not specify a registry, the default registry is assumed.',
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
      v.pipe(v.any(), v.description(' If a repository contains images, forces the deletion.')),
    ]),
  ),
})

export type DeleteRepositoryRequest = v.InferOutput<typeof DeleteRepositoryRequestSchema>

export const RepositoryNotEmptyExceptionSchema = v.any()

export type RepositoryNotEmptyException = v.InferOutput<typeof RepositoryNotEmptyExceptionSchema>

export const RepositoryPolicyTextSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(10240),
)

export type RepositoryPolicyText = v.InferOutput<typeof RepositoryPolicyTextSchema>

export const DeleteRepositoryPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description('The registry ID associated with the request.')),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The repository name associated with the request.')),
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
  v.metadata({
    examples: [{ policyText: '{ ... }', registryId: 12345678901, repositoryName: 'ubuntu' }],
  }),
)

export type DeleteRepositoryPolicyResponse = v.InferOutput<
  typeof DeleteRepositoryPolicyResponseSchema
>

export const DeleteRepositoryPolicyRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository policy to delete. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository that is associated with the repository policy to delete.',
      ),
    ),
  ]),
})

export type DeleteRepositoryPolicyRequest = v.InferOutput<
  typeof DeleteRepositoryPolicyRequestSchema
>

export const RepositoryPolicyNotFoundExceptionSchema = v.any()

export type RepositoryPolicyNotFoundException = v.InferOutput<
  typeof RepositoryPolicyNotFoundExceptionSchema
>

export const RegionSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-z-]{2,25}/),
  v.minCodePoints(2),
  v.maxCodePoints(25),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const ReplicationStatusSchema = v.picklist(['IN_PROGRESS', 'COMPLETE', 'FAILED'])

export type ReplicationStatus = v.InferOutput<typeof ReplicationStatusSchema>

export const ReplicationErrorSchema = v.string()

export type ReplicationError = v.InferOutput<typeof ReplicationErrorSchema>

export const ImageReplicationStatusSchema = v.pipe(
  v.partial(
    v.object({
      region: v.intersect([
        RegionSchema,
        v.pipe(v.any(), v.description('The destination Region for the image replication.')),
      ]),
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID associated with the registry to which the image belongs.',
          ),
        ),
      ]),
      status: v.intersect([
        ReplicationStatusSchema,
        v.pipe(v.any(), v.description('The image replication status.')),
      ]),
      failureCode: v.intersect([
        ReplicationErrorSchema,
        v.pipe(v.any(), v.description('The failure code for a replication that has failed.')),
      ]),
    }),
  ),
  v.description('The status of the replication process for an image.'),
)

export type ImageReplicationStatus = v.InferOutput<typeof ImageReplicationStatusSchema>

export const ImageReplicationStatusListSchema = v.array(ImageReplicationStatusSchema)

export type ImageReplicationStatusList = v.InferOutput<typeof ImageReplicationStatusListSchema>

export const DescribeImageReplicationStatusResponseSchema = v.partial(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    imageId: ImageIdentifierSchema,
    replicationStatuses: v.intersect([
      ImageReplicationStatusListSchema,
      v.pipe(
        v.any(),
        v.description('The replication status details for the images in the specified repository.'),
      ),
    ]),
  }),
)

export type DescribeImageReplicationStatusResponse = v.InferOutput<
  typeof DescribeImageReplicationStatusResponseSchema
>

export const DescribeImageReplicationStatusRequestSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository that the image is in.')),
  ]),
  imageId: ImageIdentifierSchema,
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
})

export type DescribeImageReplicationStatusRequest = v.InferOutput<
  typeof DescribeImageReplicationStatusRequestSchema
>

export const ImageNotFoundExceptionSchema = v.any()

export type ImageNotFoundException = v.InferOutput<typeof ImageNotFoundExceptionSchema>

export const ScanStatusSchema = v.picklist([
  'IN_PROGRESS',
  'COMPLETE',
  'FAILED',
  'UNSUPPORTED_IMAGE',
  'ACTIVE',
  'PENDING',
  'SCAN_ELIGIBILITY_EXPIRED',
  'FINDINGS_UNAVAILABLE',
])

export type ScanStatus = v.InferOutput<typeof ScanStatusSchema>

export const ScanStatusDescriptionSchema = v.string()

export type ScanStatusDescription = v.InferOutput<typeof ScanStatusDescriptionSchema>

export const ImageScanStatusSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        ScanStatusSchema,
        v.pipe(v.any(), v.description('The current state of an image scan.')),
      ]),
      description: v.intersect([
        ScanStatusDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the image scan status.')),
      ]),
    }),
  ),
  v.description('The current status of an image scan.'),
)

export type ImageScanStatus = v.InferOutput<typeof ImageScanStatusSchema>

export const ScanTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ScanTimestamp = v.InferOutput<typeof ScanTimestampSchema>

export const VulnerabilitySourceUpdateTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type VulnerabilitySourceUpdateTimestamp = v.InferOutput<
  typeof VulnerabilitySourceUpdateTimestampSchema
>

export const SeverityCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type SeverityCount = v.InferOutput<typeof SeverityCountSchema>

export const FindingSeverityCountsSchema = v.record(v.string(), SeverityCountSchema)

export type FindingSeverityCounts = v.InferOutput<typeof FindingSeverityCountsSchema>

export const FindingNameSchema = v.string()

export type FindingName = v.InferOutput<typeof FindingNameSchema>

export const FindingDescriptionSchema = v.string()

export type FindingDescription = v.InferOutput<typeof FindingDescriptionSchema>

export const FindingSeveritySchema = v.picklist([
  'INFORMATIONAL',
  'LOW',
  'MEDIUM',
  'HIGH',
  'CRITICAL',
  'UNDEFINED',
])

export type FindingSeverity = v.InferOutput<typeof FindingSeveritySchema>

export const AttributeKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type AttributeKey = v.InferOutput<typeof AttributeKeySchema>

export const AttributeValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributeSchema = v.pipe(
  v.object({
    key: v.intersect([AttributeKeySchema, v.pipe(v.any(), v.description('The attribute key.'))]),
    value: v.optional(
      v.intersect([
        AttributeValueSchema,
        v.pipe(v.any(), v.description('The value assigned to the attribute key.')),
      ]),
    ),
  }),
  v.description('This data type is used in the <a>ImageScanFinding</a> data type.'),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributeListSchema = v.pipe(v.array(AttributeSchema), v.minLength(0), v.maxLength(50))

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const ImageScanFindingSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        FindingNameSchema,
        v.pipe(
          v.any(),
          v.description('The name associated with the finding, usually a CVE number.'),
        ),
      ]),
      description: v.intersect([
        FindingDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the finding.')),
      ]),
      uri: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description('A link containing additional details about the security vulnerability.'),
        ),
      ]),
      severity: v.intersect([
        FindingSeveritySchema,
        v.pipe(v.any(), v.description('The finding severity.')),
      ]),
      attributes: v.intersect([
        AttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of attributes of the host from which the finding is generated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about an image scan finding.'),
)

export type ImageScanFinding = v.InferOutput<typeof ImageScanFindingSchema>

export const ImageScanFindingListSchema = v.array(ImageScanFindingSchema)

export type ImageScanFindingList = v.InferOutput<typeof ImageScanFindingListSchema>

export const FindingArnSchema = v.string()

export type FindingArn = v.InferOutput<typeof FindingArnSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const BaseScoreSchema = v.number()

export type BaseScore = v.InferOutput<typeof BaseScoreSchema>

export const ScoringVectorSchema = v.string()

export type ScoringVector = v.InferOutput<typeof ScoringVectorSchema>

export const SourceSchema = v.string()

export type Source = v.InferOutput<typeof SourceSchema>

export const VersionSchema = v.string()

export type Version = v.InferOutput<typeof VersionSchema>

export const CvssScoreSchema = v.pipe(
  v.partial(
    v.object({
      baseScore: v.intersect([
        BaseScoreSchema,
        v.pipe(v.any(), v.description('The base CVSS score used for the finding.')),
      ]),
      scoringVector: v.intersect([
        ScoringVectorSchema,
        v.pipe(v.any(), v.description('The vector string of the CVSS score.')),
      ]),
      source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The source of the CVSS score.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of CVSS used for the score.')),
      ]),
    }),
  ),
  v.description('The CVSS score for a finding.'),
)

export type CvssScore = v.InferOutput<typeof CvssScoreSchema>

export const CvssScoreListSchema = v.array(CvssScoreSchema)

export type CvssScoreList = v.InferOutput<typeof CvssScoreListSchema>

export const ReferenceUrlsListSchema = v.array(UrlSchema)

export type ReferenceUrlsList = v.InferOutput<typeof ReferenceUrlsListSchema>

export const RelatedVulnerabilitySchema = v.string()

export type RelatedVulnerability = v.InferOutput<typeof RelatedVulnerabilitySchema>

export const RelatedVulnerabilitiesListSchema = v.array(RelatedVulnerabilitySchema)

export type RelatedVulnerabilitiesList = v.InferOutput<typeof RelatedVulnerabilitiesListSchema>

export const SeveritySchema = v.string()

export type Severity = v.InferOutput<typeof SeveritySchema>

export const VulnerabilityIdSchema = v.string()

export type VulnerabilityId = v.InferOutput<typeof VulnerabilityIdSchema>

export const ArchSchema = v.string()

export type Arch = v.InferOutput<typeof ArchSchema>

export const EpochSchema = v.pipe(v.number(), v.integer())

export type Epoch = v.InferOutput<typeof EpochSchema>

export const FilePathSchema = v.string()

export type FilePath = v.InferOutput<typeof FilePathSchema>

export const VulnerablePackageNameSchema = v.string()

export type VulnerablePackageName = v.InferOutput<typeof VulnerablePackageNameSchema>

export const PackageManagerSchema = v.string()

export type PackageManager = v.InferOutput<typeof PackageManagerSchema>

export const ReleaseSchema = v.string()

export type Release = v.InferOutput<typeof ReleaseSchema>

export const SourceLayerHashSchema = v.string()

export type SourceLayerHash = v.InferOutput<typeof SourceLayerHashSchema>

export const VulnerablePackageSchema = v.pipe(
  v.partial(
    v.object({
      arch: v.intersect([
        ArchSchema,
        v.pipe(v.any(), v.description('The architecture of the vulnerable package.')),
      ]),
      epoch: v.intersect([
        EpochSchema,
        v.pipe(v.any(), v.description('The epoch of the vulnerable package.')),
      ]),
      filePath: v.intersect([
        FilePathSchema,
        v.pipe(v.any(), v.description('The file path of the vulnerable package.')),
      ]),
      name: v.intersect([
        VulnerablePackageNameSchema,
        v.pipe(v.any(), v.description('The name of the vulnerable package.')),
      ]),
      packageManager: v.intersect([
        PackageManagerSchema,
        v.pipe(v.any(), v.description('The package manager of the vulnerable package.')),
      ]),
      release: v.intersect([
        ReleaseSchema,
        v.pipe(v.any(), v.description('The release of the vulnerable package.')),
      ]),
      sourceLayerHash: v.intersect([
        SourceLayerHashSchema,
        v.pipe(v.any(), v.description('The source layer hash of the vulnerable package.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the vulnerable package.')),
      ]),
    }),
  ),
  v.description('Information on the vulnerable package identified by a finding.'),
)

export type VulnerablePackage = v.InferOutput<typeof VulnerablePackageSchema>

export const VulnerablePackagesListSchema = v.array(VulnerablePackageSchema)

export type VulnerablePackagesList = v.InferOutput<typeof VulnerablePackagesListSchema>

export const PackageVulnerabilityDetailsSchema = v.pipe(
  v.partial(
    v.object({
      cvss: v.intersect([
        CvssScoreListSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains details about the CVSS score of a finding.'),
        ),
      ]),
      referenceUrls: v.intersect([
        ReferenceUrlsListSchema,
        v.pipe(
          v.any(),
          v.description('One or more URLs that contain details about this vulnerability type.'),
        ),
      ]),
      relatedVulnerabilities: v.intersect([
        RelatedVulnerabilitiesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more vulnerabilities related to the one identified in this finding.',
          ),
        ),
      ]),
      source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The source of the vulnerability information.')),
      ]),
      sourceUrl: v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description('A URL to the source of the vulnerability information.')),
      ]),
      vendorCreatedAt: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time that this vulnerability was first added to the vendor's database.",
          ),
        ),
      ]),
      vendorSeverity: v.intersect([
        SeveritySchema,
        v.pipe(
          v.any(),
          v.description('The severity the vendor has given to this vulnerability type.'),
        ),
      ]),
      vendorUpdatedAt: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time the vendor last updated this vulnerability in their database.',
          ),
        ),
      ]),
      vulnerabilityId: v.intersect([
        VulnerabilityIdSchema,
        v.pipe(v.any(), v.description('The ID given to this vulnerability.')),
      ]),
      vulnerablePackages: v.intersect([
        VulnerablePackagesListSchema,
        v.pipe(v.any(), v.description('The packages impacted by this vulnerability.')),
      ]),
    }),
  ),
  v.description('Information about a package vulnerability finding.'),
)

export type PackageVulnerabilityDetails = v.InferOutput<typeof PackageVulnerabilityDetailsSchema>

export const RecommendationTextSchema = v.string()

export type RecommendationText = v.InferOutput<typeof RecommendationTextSchema>

export const RecommendationSchema = v.pipe(
  v.partial(
    v.object({
      url: v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description('The URL address to the CVE remediation recommendations.')),
      ]),
      text: v.intersect([
        RecommendationTextSchema,
        v.pipe(
          v.any(),
          v.description('The recommended course of action to remediate the finding.'),
        ),
      ]),
    }),
  ),
  v.description('Details about the recommended course of action to remediate the finding.'),
)

export type Recommendation = v.InferOutput<typeof RecommendationSchema>

export const RemediationSchema = v.pipe(
  v.partial(
    v.object({
      recommendation: v.intersect([
        RecommendationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the recommended course of action to remediate the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information on how to remediate a finding.'),
)

export type Remediation = v.InferOutput<typeof RemediationSchema>

export const AuthorSchema = v.string()

export type Author = v.InferOutput<typeof AuthorSchema>

export const ImageTagsListSchema = v.array(ImageTagSchema)

export type ImageTagsList = v.InferOutput<typeof ImageTagsListSchema>

export const PlatformSchema = v.string()

export type Platform = v.InferOutput<typeof PlatformSchema>

export const AwsEcrContainerImageDetailsSchema = v.pipe(
  v.partial(
    v.object({
      architecture: v.intersect([
        ArchSchema,
        v.pipe(v.any(), v.description('The architecture of the Amazon ECR container image.')),
      ]),
      author: v.intersect([
        AuthorSchema,
        v.pipe(v.any(), v.description('The image author of the Amazon ECR container image.')),
      ]),
      imageHash: v.intersect([
        ImageDigestSchema,
        v.pipe(v.any(), v.description('The image hash of the Amazon ECR container image.')),
      ]),
      imageTags: v.intersect([
        ImageTagsListSchema,
        v.pipe(
          v.any(),
          v.description('The image tags attached to the Amazon ECR container image.'),
        ),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The platform of the Amazon ECR container image.')),
      ]),
      pushedAt: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the Amazon ECR container image was pushed.'),
        ),
      ]),
      registry: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description('The registry the Amazon ECR container image belongs to.')),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository the Amazon ECR container image resides in.'),
        ),
      ]),
    }),
  ),
  v.description('The image details of the Amazon ECR container image.'),
)

export type AwsEcrContainerImageDetails = v.InferOutput<typeof AwsEcrContainerImageDetailsSchema>

export const ResourceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      awsEcrContainerImage: v.intersect([
        AwsEcrContainerImageDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains details about the Amazon ECR container image involved in the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains details about the resource involved in the finding.'),
)

export type ResourceDetails = v.InferOutput<typeof ResourceDetailsSchema>

export const ResourceIdSchema = v.string()

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const TagsSchema = v.record(v.string(), TagValueSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const TypeSchema = v.string()

export type Type = v.InferOutput<typeof TypeSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      details: v.intersect([
        ResourceDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains details about the resource involved in a finding.',
          ),
        ),
      ]),
      id: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the resource.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags attached to the resource.')),
      ]),
      type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of resource.'))]),
    }),
  ),
  v.description('Details about the resource involved in a finding.'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceListSchema = v.array(ResourceSchema)

export type ResourceList = v.InferOutput<typeof ResourceListSchema>

export const ScoreSchema = v.number()

export type Score = v.InferOutput<typeof ScoreSchema>

export const MetricSchema = v.string()

export type Metric = v.InferOutput<typeof MetricSchema>

export const ReasonSchema = v.string()

export type Reason = v.InferOutput<typeof ReasonSchema>

export const CvssScoreAdjustmentSchema = v.pipe(
  v.partial(
    v.object({
      metric: v.intersect([
        MetricSchema,
        v.pipe(v.any(), v.description('The metric used to adjust the CVSS score.')),
      ]),
      reason: v.intersect([
        ReasonSchema,
        v.pipe(v.any(), v.description('The reason the CVSS score has been adjustment.')),
      ]),
    }),
  ),
  v.description('Details on adjustments Amazon Inspector made to the CVSS score for a finding.'),
)

export type CvssScoreAdjustment = v.InferOutput<typeof CvssScoreAdjustmentSchema>

export const CvssScoreAdjustmentListSchema = v.array(CvssScoreAdjustmentSchema)

export type CvssScoreAdjustmentList = v.InferOutput<typeof CvssScoreAdjustmentListSchema>

export const CvssScoreDetailsSchema = v.pipe(
  v.partial(
    v.object({
      adjustments: v.intersect([
        CvssScoreAdjustmentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains details about adjustment Amazon Inspector made to the CVSS score.',
          ),
        ),
      ]),
      score: v.intersect([ScoreSchema, v.pipe(v.any(), v.description('The CVSS score.'))]),
      scoreSource: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The source for the CVSS score.')),
      ]),
      scoringVector: v.intersect([
        ScoringVectorSchema,
        v.pipe(v.any(), v.description('The vector for the CVSS score.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The CVSS version used in scoring.')),
      ]),
    }),
  ),
  v.description('Information about the CVSS score.'),
)

export type CvssScoreDetails = v.InferOutput<typeof CvssScoreDetailsSchema>

export const ScoreDetailsSchema = v.pipe(
  v.partial(
    v.object({
      cvss: v.intersect([
        CvssScoreDetailsSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains details about the CVSS score given to a finding.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the Amazon Inspector score given to a finding.'),
)

export type ScoreDetails = v.InferOutput<typeof ScoreDetailsSchema>

export const StatusSchema = v.string()

export type Status = v.InferOutput<typeof StatusSchema>

export const TitleSchema = v.string()

export type Title = v.InferOutput<typeof TitleSchema>

export const EnhancedImageScanFindingSchema = v.pipe(
  v.partial(
    v.object({
      awsAccountId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID associated with the image.'),
        ),
      ]),
      description: v.intersect([
        FindingDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the finding.')),
      ]),
      findingArn: v.intersect([
        FindingArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the finding.')),
      ]),
      firstObservedAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the finding was first observed.')),
      ]),
      lastObservedAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the finding was last observed.')),
      ]),
      packageVulnerabilityDetails: v.intersect([
        PackageVulnerabilityDetailsSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains the details of a package vulnerability finding.'),
        ),
      ]),
      remediation: v.intersect([
        RemediationSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains the details about how to remediate a finding.'),
        ),
      ]),
      resources: v.intersect([
        ResourceListSchema,
        v.pipe(
          v.any(),
          v.description('Contains information on the resources involved in a finding.'),
        ),
      ]),
      score: v.intersect([
        ScoreSchema,
        v.pipe(v.any(), v.description('The Amazon Inspector score given to the finding.')),
      ]),
      scoreDetails: v.intersect([
        ScoreDetailsSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains details of the Amazon Inspector score.'),
        ),
      ]),
      severity: v.intersect([
        SeveritySchema,
        v.pipe(v.any(), v.description('The severity of the finding.')),
      ]),
      status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the finding.')),
      ]),
      title: v.intersect([
        TitleSchema,
        v.pipe(v.any(), v.description('The title of the finding.')),
      ]),
      type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of the finding.'))]),
      updatedAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time the finding was last updated at.')),
      ]),
    }),
  ),
  v.description(
    'The details of an enhanced image scan. This is returned when enhanced scanning is enabled for your private registry.',
  ),
)

export type EnhancedImageScanFinding = v.InferOutput<typeof EnhancedImageScanFindingSchema>

export const EnhancedImageScanFindingListSchema = v.array(EnhancedImageScanFindingSchema)

export type EnhancedImageScanFindingList = v.InferOutput<typeof EnhancedImageScanFindingListSchema>

export const ImageScanFindingsSchema = v.pipe(
  v.partial(
    v.object({
      imageScanCompletedAt: v.intersect([
        ScanTimestampSchema,
        v.pipe(v.any(), v.description('The time of the last completed image scan.')),
      ]),
      vulnerabilitySourceUpdatedAt: v.intersect([
        VulnerabilitySourceUpdateTimestampSchema,
        v.pipe(v.any(), v.description('The time when the vulnerability data was last scanned.')),
      ]),
      findingSeverityCounts: v.intersect([
        FindingSeverityCountsSchema,
        v.pipe(v.any(), v.description('The image vulnerability counts, sorted by severity.')),
      ]),
      findings: v.intersect([
        ImageScanFindingListSchema,
        v.pipe(v.any(), v.description('The findings from the image scan.')),
      ]),
      enhancedFindings: v.intersect([
        EnhancedImageScanFindingListSchema,
        v.pipe(
          v.any(),
          v.description('Details about the enhanced scan findings from Amazon Inspector.'),
        ),
      ]),
    }),
  ),
  v.description('The details of an image scan.'),
)

export type ImageScanFindings = v.InferOutput<typeof ImageScanFindingsSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeImageScanFindingsResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    imageId: ImageIdentifierSchema,
    imageScanStatus: v.intersect([
      ImageScanStatusSchema,
      v.pipe(v.any(), v.description('The current state of the scan.')),
    ]),
    imageScanFindings: v.intersect([
      ImageScanFindingsSchema,
      v.pipe(v.any(), v.description('The information contained in the image scan findings.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>DescribeImageScanFindings</code> request. When the results of a <code>DescribeImageScanFindings</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeImageScanFindingsResponse = v.InferOutput<
  typeof DescribeImageScanFindingsResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeImageScanFindingsRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe the image scan findings for. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The repository for the image for which to describe the scan findings.'),
    ),
  ]),
  imageId: ImageIdentifierSchema,
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value returned from a previous paginated <code>DescribeImageScanFindings</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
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
          'The maximum number of image scan results returned by <code>DescribeImageScanFindings</code> in paginated output. When this parameter is used, <code>DescribeImageScanFindings</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeImageScanFindings</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeImageScanFindings</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        ),
      ),
    ]),
  ),
})

export type DescribeImageScanFindingsRequest = v.InferOutput<
  typeof DescribeImageScanFindingsRequestSchema
>

export const ScanNotFoundExceptionSchema = v.any()

export type ScanNotFoundException = v.InferOutput<typeof ScanNotFoundExceptionSchema>

export const ImageTagListSchema = v.array(ImageTagSchema)

export type ImageTagList = v.InferOutput<typeof ImageTagListSchema>

export const ImageSizeInBytesSchema = v.pipe(v.number(), v.integer())

export type ImageSizeInBytes = v.InferOutput<typeof ImageSizeInBytesSchema>

export const PushTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type PushTimestamp = v.InferOutput<typeof PushTimestampSchema>

export const ImageScanFindingsSummarySchema = v.pipe(
  v.partial(
    v.object({
      imageScanCompletedAt: v.intersect([
        ScanTimestampSchema,
        v.pipe(v.any(), v.description('The time of the last completed image scan.')),
      ]),
      vulnerabilitySourceUpdatedAt: v.intersect([
        VulnerabilitySourceUpdateTimestampSchema,
        v.pipe(v.any(), v.description('The time when the vulnerability data was last scanned.')),
      ]),
      findingSeverityCounts: v.intersect([
        FindingSeverityCountsSchema,
        v.pipe(v.any(), v.description('The image vulnerability counts, sorted by severity.')),
      ]),
    }),
  ),
  v.description('A summary of the last completed image scan.'),
)

export type ImageScanFindingsSummary = v.InferOutput<typeof ImageScanFindingsSummarySchema>

export const RecordedPullTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type RecordedPullTimestamp = v.InferOutput<typeof RecordedPullTimestampSchema>

export const ImageDetailSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID associated with the registry to which this image belongs.',
          ),
        ),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository to which this image belongs.')),
      ]),
      imageDigest: v.intersect([
        ImageDigestSchema,
        v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image manifest.')),
      ]),
      imageTags: v.intersect([
        ImageTagListSchema,
        v.pipe(v.any(), v.description('The list of tags associated with this image.')),
      ]),
      imageSizeInBytes: v.intersect([
        ImageSizeInBytesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this will be the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it may return a larger image size than the image sizes returned by <a>DescribeImages</a>.</p> </note>',
          ),
        ),
      ]),
      imagePushedAt: v.intersect([
        PushTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository. ',
          ),
        ),
      ]),
      imageScanStatus: v.intersect([
        ImageScanStatusSchema,
        v.pipe(v.any(), v.description('The current state of the scan.')),
      ]),
      imageScanFindingsSummary: v.intersect([
        ImageScanFindingsSummarySchema,
        v.pipe(v.any(), v.description('A summary of the last completed image scan.')),
      ]),
      imageManifestMediaType: v.intersect([
        MediaTypeSchema,
        v.pipe(v.any(), v.description('The media type of the image manifest.')),
      ]),
      artifactMediaType: v.intersect([
        MediaTypeSchema,
        v.pipe(v.any(), v.description('The artifact media type of the image.')),
      ]),
      lastRecordedPullTime: v.intersect([
        RecordedPullTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, expressed in standard JavaScript date format, when Amazon ECR recorded the last image pull.</p> <note> <p>Amazon ECR refreshes the last image pull timestamp at least once every 24 hours. For example, if you pull an image once a day then the <code>lastRecordedPullTime</code> timestamp will indicate the exact time that the image was last pulled. However, if you pull an image once an hour, because Amazon ECR refreshes the <code>lastRecordedPullTime</code> timestamp at least once every 24 hours, the result may not be the exact time that the image was last pulled.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that describes an image returned by a <a>DescribeImages</a> operation.'),
)

export type ImageDetail = v.InferOutput<typeof ImageDetailSchema>

export const ImageDetailListSchema = v.array(ImageDetailSchema)

export type ImageDetailList = v.InferOutput<typeof ImageDetailListSchema>

export const DescribeImagesResponseSchema = v.partial(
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
          'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeImagesResponse = v.InferOutput<typeof DescribeImagesResponseSchema>

export const TagStatusSchema = v.picklist(['TAGGED', 'UNTAGGED', 'ANY'])

export type TagStatus = v.InferOutput<typeof TagStatusSchema>

export const DescribeImagesFilterSchema = v.pipe(
  v.partial(
    v.object({
      tagStatus: v.intersect([
        TagStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag status with which to filter your <a>DescribeImages</a> results. You can filter results based on whether they are <code>TAGGED</code> or <code>UNTAGGED</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing a filter on a <a>DescribeImages</a> operation.'),
)

export type DescribeImagesFilter = v.InferOutput<typeof DescribeImagesFilterSchema>

export const DescribeImagesRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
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
          'The <code>nextToken</code> value returned from a previous paginated <code>DescribeImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return. This option cannot be used when you specify images with <code>imageIds</code>.',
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
          'The maximum number of repository results returned by <code>DescribeImages</code> in paginated output. When this parameter is used, <code>DescribeImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. This option cannot be used when you specify images with <code>imageIds</code>.',
        ),
      ),
    ]),
  ),
  filter: v.optional(
    v.intersect([
      DescribeImagesFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filter key and value with which to filter your <code>DescribeImages</code> results.',
        ),
      ),
    ]),
  ),
})

export type DescribeImagesRequest = v.InferOutput<typeof DescribeImagesRequestSchema>

export const PullThroughCacheRuleSchema = v.pipe(
  v.partial(
    v.object({
      ecrRepositoryPrefix: v.intersect([
        PullThroughCacheRuleRepositoryPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon ECR repository prefix associated with the pull through cache rule.',
          ),
        ),
      ]),
      upstreamRegistryUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description('The upstream registry URL associated with the pull through cache rule.'),
        ),
      ]),
      createdAt: v.intersect([
        CreationTimestampSchema,
        v.pipe(v.any(), v.description('The date and time the pull through cache was created.')),
      ]),
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID associated with the registry the pull through cache rule is associated with.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The details of a pull through cache rule.'),
)

export type PullThroughCacheRule = v.InferOutput<typeof PullThroughCacheRuleSchema>

export const PullThroughCacheRuleListSchema = v.array(PullThroughCacheRuleSchema)

export type PullThroughCacheRuleList = v.InferOutput<typeof PullThroughCacheRuleListSchema>

export const DescribePullThroughCacheRulesResponseSchema = v.partial(
  v.object({
    pullThroughCacheRules: v.intersect([
      PullThroughCacheRuleListSchema,
      v.pipe(v.any(), v.description('The details of the pull through cache rules.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>DescribePullThroughCacheRulesRequest</code> request. When the results of a <code>DescribePullThroughCacheRulesRequest</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribePullThroughCacheRulesResponse = v.InferOutput<
  typeof DescribePullThroughCacheRulesResponseSchema
>

export const PullThroughCacheRuleRepositoryPrefixListSchema = v.pipe(
  v.array(PullThroughCacheRuleRepositoryPrefixSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type PullThroughCacheRuleRepositoryPrefixList = v.InferOutput<
  typeof PullThroughCacheRuleRepositoryPrefixListSchema
>

export const DescribePullThroughCacheRulesRequestSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
    ecrRepositoryPrefixes: v.intersect([
      PullThroughCacheRuleRepositoryPrefixListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value returned from a previous paginated <code>DescribePullThroughCacheRulesRequest</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of pull through cache rules returned by <code>DescribePullThroughCacheRulesRequest</code> in paginated output. When this parameter is used, <code>DescribePullThroughCacheRulesRequest</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribePullThroughCacheRulesRequest</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribePullThroughCacheRulesRequest</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        ),
      ),
    ]),
  }),
)

export type DescribePullThroughCacheRulesRequest = v.InferOutput<
  typeof DescribePullThroughCacheRulesRequestSchema
>

export const ReplicationDestinationSchema = v.pipe(
  v.object({
    region: v.intersect([
      RegionSchema,
      v.pipe(v.any(), v.description('The Region to replicate to.')),
    ]),
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID of the Amazon ECR private registry to replicate to. When configuring cross-Region replication within your own registry, specify your own account ID.',
        ),
      ),
    ]),
  }),
  v.description('An array of objects representing the destination for a replication rule.'),
)

export type ReplicationDestination = v.InferOutput<typeof ReplicationDestinationSchema>

export const ReplicationDestinationListSchema = v.pipe(
  v.array(ReplicationDestinationSchema),
  v.minLength(0),
  v.maxLength(25),
)

export type ReplicationDestinationList = v.InferOutput<typeof ReplicationDestinationListSchema>

export const RepositoryFilterValueSchema = v.pipe(
  v.string(),
  v.regex(/^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$/),
  v.minCodePoints(2),
  v.maxCodePoints(256),
)

export type RepositoryFilterValue = v.InferOutput<typeof RepositoryFilterValueSchema>

export const RepositoryFilterTypeSchema = v.literal('PREFIX_MATCH')

export type RepositoryFilterType = v.InferOutput<typeof RepositoryFilterTypeSchema>

export const RepositoryFilterSchema = v.pipe(
  v.object({
    filter: v.intersect([
      RepositoryFilterValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The repository filter details. When the <code>PREFIX_MATCH</code> filter type is specified, this value is required and should be the repository name prefix to configure replication for.',
        ),
      ),
    ]),
    filterType: v.intersect([
      RepositoryFilterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The repository filter type. The only supported value is <code>PREFIX_MATCH</code>, which is a repository name prefix specified with the <code>filter</code> parameter.',
        ),
      ),
    ]),
  }),
  v.description(
    'The filter settings used with image replication. Specifying a repository filter to a replication rule provides a method for controlling which repositories in a private registry are replicated. If no repository filter is specified, all images in the repository are replicated.',
  ),
)

export type RepositoryFilter = v.InferOutput<typeof RepositoryFilterSchema>

export const RepositoryFilterListSchema = v.pipe(
  v.array(RepositoryFilterSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type RepositoryFilterList = v.InferOutput<typeof RepositoryFilterListSchema>

export const ReplicationRuleSchema = v.pipe(
  v.object({
    destinations: v.intersect([
      ReplicationDestinationListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects representing the destination for a replication rule.'),
      ),
    ]),
    repositoryFilters: v.optional(
      v.intersect([
        RepositoryFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects representing the filters for a replication rule. Specifying a repository filter for a replication rule provides a method for controlling which repositories in a private registry are replicated.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An array of objects representing the replication destinations and repository filters for a replication configuration.',
  ),
)

export type ReplicationRule = v.InferOutput<typeof ReplicationRuleSchema>

export const ReplicationRuleListSchema = v.pipe(
  v.array(ReplicationRuleSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ReplicationRuleList = v.InferOutput<typeof ReplicationRuleListSchema>

export const ReplicationConfigurationSchema = v.pipe(
  v.object({
    rules: v.intersect([
      ReplicationRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects representing the replication destinations and repository filters for a replication configuration.',
        ),
      ),
    ]),
  }),
  v.description('The replication configuration for a registry.'),
)

export type ReplicationConfiguration = v.InferOutput<typeof ReplicationConfigurationSchema>

export const DescribeRegistryResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The ID of the registry.')),
    ]),
    replicationConfiguration: v.intersect([
      ReplicationConfigurationSchema,
      v.pipe(v.any(), v.description('The replication configuration for the registry.')),
    ]),
  }),
)

export type DescribeRegistryResponse = v.InferOutput<typeof DescribeRegistryResponseSchema>

export const DescribeRegistryRequestSchema = v.partial(v.object({}))

export type DescribeRegistryRequest = v.InferOutput<typeof DescribeRegistryRequestSchema>

export const RepositoryListSchema = v.array(RepositorySchema)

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
            'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. When the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeRepositoriesResponse = v.InferOutput<typeof DescribeRepositoriesResponseSchema>

export const RepositoryNameListSchema = v.pipe(
  v.array(RepositoryNameSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type RepositoryNameList = v.InferOutput<typeof RepositoryNameListSchema>

export const DescribeRepositoriesRequestSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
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
          '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return. This option cannot be used when you specify repositories with <code>repositoryNames</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of repository results returned by <code>DescribeRepositories</code> in paginated output. When this parameter is used, <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeRepositories</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeRepositories</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. This option cannot be used when you specify repositories with <code>repositoryNames</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeRepositoriesRequest = v.InferOutput<typeof DescribeRepositoriesRequestSchema>

export const Base64Schema = v.pipe(v.string(), v.regex(/^\S+$/))

export type Base64 = v.InferOutput<typeof Base64Schema>

export const ExpirationTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ExpirationTimestamp = v.InferOutput<typeof ExpirationTimestampSchema>

export const ProxyEndpointSchema = v.string()

export type ProxyEndpoint = v.InferOutput<typeof ProxyEndpointSchema>

export const AuthorizationDataSchema = v.pipe(
  v.partial(
    v.object({
      authorizationToken: v.intersect([
        Base64Schema,
        v.pipe(
          v.any(),
          v.description(
            'A base64-encoded string that contains authorization data for the specified Amazon ECR registry. When the string is decoded, it is presented in the format <code>user:password</code> for private registry authentication using <code>docker login</code>.',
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
      proxyEndpoint: v.intersect([
        ProxyEndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The registry URL to use for this authorization token in a <code>docker login</code> command. The Amazon ECR registry URL format is <code>https://aws_account_id.dkr.ecr.region.amazonaws.com</code>. For example, <code>https://012345678910.dkr.ecr.us-east-1.amazonaws.com</code>.. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing authorization data for an Amazon ECR registry.'),
)

export type AuthorizationData = v.InferOutput<typeof AuthorizationDataSchema>

export const AuthorizationDataListSchema = v.array(AuthorizationDataSchema)

export type AuthorizationDataList = v.InferOutput<typeof AuthorizationDataListSchema>

export const GetAuthorizationTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      authorizationData: v.intersect([
        AuthorizationDataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of authorization token data objects that correspond to the <code>registryIds</code> values in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetAuthorizationTokenResponse = v.InferOutput<
  typeof GetAuthorizationTokenResponseSchema
>

export const GetAuthorizationTokenRegistryIdListSchema = v.pipe(
  v.array(RegistryIdSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type GetAuthorizationTokenRegistryIdList = v.InferOutput<
  typeof GetAuthorizationTokenRegistryIdListSchema
>

export const GetAuthorizationTokenRequestSchema = v.partial(
  v.object({
    registryIds: v.intersect([
      GetAuthorizationTokenRegistryIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of Amazon Web Services account IDs that are associated with the registries for which to get AuthorizationData objects. If you do not specify a registry, the default registry is assumed.This field is deprecated. The returned authorization token can be used to access any Amazon ECR registry that the IAM principal has access to, specifying a registry ID doesn't change the permissions scope of the authorization token.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  }),
)

export type GetAuthorizationTokenRequest = v.InferOutput<typeof GetAuthorizationTokenRequestSchema>

export const GetDownloadUrlForLayerResponseSchema = v.partial(
  v.object({
    downloadUrl: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description('The pre-signed Amazon S3 download URL for the requested layer.'),
      ),
    ]),
    layerDigest: v.intersect([
      LayerDigestSchema,
      v.pipe(v.any(), v.description('The digest of the image layer to download.')),
    ]),
  }),
)

export type GetDownloadUrlForLayerResponse = v.InferOutput<
  typeof GetDownloadUrlForLayerResponseSchema
>

export const GetDownloadUrlForLayerRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the image layer to download. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository that is associated with the image layer to download.',
      ),
    ),
  ]),
  layerDigest: v.intersect([
    LayerDigestSchema,
    v.pipe(v.any(), v.description('The digest of the image layer to download.')),
  ]),
})

export type GetDownloadUrlForLayerRequest = v.InferOutput<
  typeof GetDownloadUrlForLayerRequestSchema
>

export const LayersNotFoundExceptionSchema = v.any()

export type LayersNotFoundException = v.InferOutput<typeof LayersNotFoundExceptionSchema>

export const LayerInaccessibleExceptionSchema = v.any()

export type LayerInaccessibleException = v.InferOutput<typeof LayerInaccessibleExceptionSchema>

export const GetLifecyclePolicyResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    lifecyclePolicyText: v.intersect([
      LifecyclePolicyTextSchema,
      v.pipe(v.any(), v.description('The JSON lifecycle policy text.')),
    ]),
    lastEvaluatedAt: v.intersect([
      EvaluationTimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time stamp of the last time that the lifecycle policy was run.'),
      ),
    ]),
  }),
)

export type GetLifecyclePolicyResponse = v.InferOutput<typeof GetLifecyclePolicyResponseSchema>

export const GetLifecyclePolicyRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository.')),
  ]),
})

export type GetLifecyclePolicyRequest = v.InferOutput<typeof GetLifecyclePolicyRequestSchema>

export const LifecyclePolicyPreviewStatusSchema = v.picklist([
  'IN_PROGRESS',
  'COMPLETE',
  'EXPIRED',
  'FAILED',
])

export type LifecyclePolicyPreviewStatus = v.InferOutput<typeof LifecyclePolicyPreviewStatusSchema>

export const ImageActionTypeSchema = v.literal('EXPIRE')

export type ImageActionType = v.InferOutput<typeof ImageActionTypeSchema>

export const LifecyclePolicyRuleActionSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        ImageActionTypeSchema,
        v.pipe(v.any(), v.description('The type of action to be taken.')),
      ]),
    }),
  ),
  v.description('The type of action to be taken.'),
)

export type LifecyclePolicyRuleAction = v.InferOutput<typeof LifecyclePolicyRuleActionSchema>

export const LifecyclePolicyRulePrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LifecyclePolicyRulePriority = v.InferOutput<typeof LifecyclePolicyRulePrioritySchema>

export const LifecyclePolicyPreviewResultSchema = v.pipe(
  v.partial(
    v.object({
      imageTags: v.intersect([
        ImageTagListSchema,
        v.pipe(v.any(), v.description('The list of tags associated with this image.')),
      ]),
      imageDigest: v.intersect([
        ImageDigestSchema,
        v.pipe(v.any(), v.description('The <code>sha256</code> digest of the image manifest.')),
      ]),
      imagePushedAt: v.intersect([
        PushTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository.',
          ),
        ),
      ]),
      action: v.intersect([
        LifecyclePolicyRuleActionSchema,
        v.pipe(v.any(), v.description('The type of action to be taken.')),
      ]),
      appliedRulePriority: v.intersect([
        LifecyclePolicyRulePrioritySchema,
        v.pipe(v.any(), v.description('The priority of the applied rule.')),
      ]),
    }),
  ),
  v.description('The result of the lifecycle policy preview.'),
)

export type LifecyclePolicyPreviewResult = v.InferOutput<typeof LifecyclePolicyPreviewResultSchema>

export const LifecyclePolicyPreviewResultListSchema = v.array(LifecyclePolicyPreviewResultSchema)

export type LifecyclePolicyPreviewResultList = v.InferOutput<
  typeof LifecyclePolicyPreviewResultListSchema
>

export const ImageCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type ImageCount = v.InferOutput<typeof ImageCountSchema>

export const LifecyclePolicyPreviewSummarySchema = v.pipe(
  v.partial(
    v.object({
      expiringImageTotalCount: v.intersect([
        ImageCountSchema,
        v.pipe(v.any(), v.description('The number of expiring images.')),
      ]),
    }),
  ),
  v.description('The summary of the lifecycle policy preview request.'),
)

export type LifecyclePolicyPreviewSummary = v.InferOutput<
  typeof LifecyclePolicyPreviewSummarySchema
>

export const GetLifecyclePolicyPreviewResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    lifecyclePolicyText: v.intersect([
      LifecyclePolicyTextSchema,
      v.pipe(v.any(), v.description('The JSON lifecycle policy text.')),
    ]),
    status: v.intersect([
      LifecyclePolicyPreviewStatusSchema,
      v.pipe(v.any(), v.description('The status of the lifecycle policy preview request.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>GetLifecyclePolicyPreview</code> request. When the results of a <code>GetLifecyclePolicyPreview</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
    previewResults: v.intersect([
      LifecyclePolicyPreviewResultListSchema,
      v.pipe(v.any(), v.description('The results of the lifecycle policy preview request.')),
    ]),
    summary: v.intersect([
      LifecyclePolicyPreviewSummarySchema,
      v.pipe(
        v.any(),
        v.description('The list of images that is returned as a result of the action.'),
      ),
    ]),
  }),
)

export type GetLifecyclePolicyPreviewResponse = v.InferOutput<
  typeof GetLifecyclePolicyPreviewResponseSchema
>

export const LifecyclePreviewMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type LifecyclePreviewMaxResults = v.InferOutput<typeof LifecyclePreviewMaxResultsSchema>

export const LifecyclePolicyPreviewFilterSchema = v.pipe(
  v.partial(
    v.object({
      tagStatus: v.intersect([
        TagStatusSchema,
        v.pipe(v.any(), v.description('The tag status of the image.')),
      ]),
    }),
  ),
  v.description('The filter for the lifecycle policy preview.'),
)

export type LifecyclePolicyPreviewFilter = v.InferOutput<typeof LifecyclePolicyPreviewFilterSchema>

export const GetLifecyclePolicyPreviewRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository.')),
  ]),
  imageIds: v.optional(
    v.intersect([
      ImageIdentifierListSchema,
      v.pipe(v.any(), v.description('The list of imageIDs to be included.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value returned from a previous paginated&#x2028; <code>GetLifecyclePolicyPreviewRequest</code> request where <code>maxResults</code> was used and the&#x2028; results exceeded the value of that parameter. Pagination continues from the end of the&#x2028; previous results that returned the <code>nextToken</code> value. This value is&#x2028; <code>null</code> when there are no more results to return. This option cannot be used when you specify images with <code>imageIds</code>.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      LifecyclePreviewMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of repository results returned by <code>GetLifecyclePolicyPreviewRequest</code> in&#x2028; paginated output. When this parameter is used, <code>GetLifecyclePolicyPreviewRequest</code> only returns&#x2028; <code>maxResults</code> results in a single page along with a <code>nextToken</code>&#x2028; response element. The remaining results of the initial request can be seen by sending&#x2028; another <code>GetLifecyclePolicyPreviewRequest</code> request with the returned <code>nextToken</code>&#x2028; value. This value can be between 1 and 1000. If this&#x2028; parameter is not used, then <code>GetLifecyclePolicyPreviewRequest</code> returns up to&#x2028; 100 results and a <code>nextToken</code> value, if&#x2028; applicable. This option cannot be used when you specify images with <code>imageIds</code>.',
        ),
      ),
    ]),
  ),
  filter: v.optional(
    v.intersect([
      LifecyclePolicyPreviewFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that filters results based on image tag status and all tags, if tagged.',
        ),
      ),
    ]),
  ),
})

export type GetLifecyclePolicyPreviewRequest = v.InferOutput<
  typeof GetLifecyclePolicyPreviewRequestSchema
>

export const LifecyclePolicyPreviewNotFoundExceptionSchema = v.any()

export type LifecyclePolicyPreviewNotFoundException = v.InferOutput<
  typeof LifecyclePolicyPreviewNotFoundExceptionSchema
>

export const GetRegistryPolicyResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The ID of the registry.')),
    ]),
    policyText: v.intersect([
      RegistryPolicyTextSchema,
      v.pipe(v.any(), v.description('The JSON text of the permissions policy for a registry.')),
    ]),
  }),
)

export type GetRegistryPolicyResponse = v.InferOutput<typeof GetRegistryPolicyResponseSchema>

export const GetRegistryPolicyRequestSchema = v.partial(v.object({}))

export type GetRegistryPolicyRequest = v.InferOutput<typeof GetRegistryPolicyRequestSchema>

export const ScanTypeSchema = v.picklist(['BASIC', 'ENHANCED'])

export type ScanType = v.InferOutput<typeof ScanTypeSchema>

export const RegistryScanningRuleSchema = v.pipe(
  v.object({
    scanFrequency: v.intersect([
      ScanFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'The frequency that scans are performed at for a private registry. When the <code>ENHANCED</code> scan type is specified, the supported scan frequencies are <code>CONTINUOUS_SCAN</code> and <code>SCAN_ON_PUSH</code>. When the <code>BASIC</code> scan type is specified, the <code>SCAN_ON_PUSH</code> and <code>MANUAL</code> scan frequencies are supported.',
        ),
      ),
    ]),
    repositoryFilters: v.intersect([
      ScanningRepositoryFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The repository filters associated with the scanning configuration for a private registry.',
        ),
      ),
    ]),
  }),
  v.description('The details of a scanning rule for a private registry.'),
)

export type RegistryScanningRule = v.InferOutput<typeof RegistryScanningRuleSchema>

export const RegistryScanningRuleListSchema = v.pipe(
  v.array(RegistryScanningRuleSchema),
  v.minLength(0),
  v.maxLength(2),
)

export type RegistryScanningRuleList = v.InferOutput<typeof RegistryScanningRuleListSchema>

export const RegistryScanningConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      scanType: v.intersect([
        ScanTypeSchema,
        v.pipe(v.any(), v.description('The type of scanning configured for the registry.')),
      ]),
      rules: v.intersect([
        RegistryScanningRuleListSchema,
        v.pipe(v.any(), v.description('The scanning rules associated with the registry.')),
      ]),
    }),
  ),
  v.description('The scanning configuration for a private registry.'),
)

export type RegistryScanningConfiguration = v.InferOutput<
  typeof RegistryScanningConfigurationSchema
>

export const GetRegistryScanningConfigurationResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The ID of the registry.')),
    ]),
    scanningConfiguration: v.intersect([
      RegistryScanningConfigurationSchema,
      v.pipe(v.any(), v.description('The scanning configuration for the registry.')),
    ]),
  }),
)

export type GetRegistryScanningConfigurationResponse = v.InferOutput<
  typeof GetRegistryScanningConfigurationResponseSchema
>

export const GetRegistryScanningConfigurationRequestSchema = v.partial(v.object({}))

export type GetRegistryScanningConfigurationRequest = v.InferOutput<
  typeof GetRegistryScanningConfigurationRequestSchema
>

export const GetRepositoryPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description('The registry ID associated with the request.')),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The repository name associated with the request.')),
      ]),
      policyText: v.intersect([
        RepositoryPolicyTextSchema,
        v.pipe(
          v.any(),
          v.description('The JSON repository policy text associated with the repository.'),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        policyText:
          '{\n  "Version" : "2008-10-17",\n  "Statement" : [ {\n    "Sid" : "new statement",\n    "Effect" : "Allow",\n    "Principal" : {\n     "AWS" : "arn:aws:iam::012345678901:role/CodeDeployDemo"\n    },\n"Action" : [ "ecr:GetDownloadUrlForLayer", "ecr:BatchGetImage", "ecr:BatchCheckLayerAvailability" ]\n } ]\n}',
        registryId: 12345678901,
        repositoryName: 'ubuntu',
      },
    ],
  }),
)

export type GetRepositoryPolicyResponse = v.InferOutput<typeof GetRepositoryPolicyResponseSchema>

export const GetRepositoryPolicyRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository with the policy to retrieve.')),
  ]),
})

export type GetRepositoryPolicyRequest = v.InferOutput<typeof GetRepositoryPolicyRequestSchema>

export const PartSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type PartSize = v.InferOutput<typeof PartSizeSchema>

export const InitiateLayerUploadResponseSchema = v.partial(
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
)

export type InitiateLayerUploadResponse = v.InferOutput<typeof InitiateLayerUploadResponseSchema>

export const InitiateLayerUploadRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry to which you intend to upload layers. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository to which you intend to upload layers.'),
    ),
  ]),
})

export type InitiateLayerUploadRequest = v.InferOutput<typeof InitiateLayerUploadRequestSchema>

export const ListImagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      imageIds: v.intersect([
        ImageIdentifierListSchema,
        v.pipe(v.any(), v.description('The list of image IDs for the requested repository.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListImages</code> request. When the results of a <code>ListImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListImagesResponse = v.InferOutput<typeof ListImagesResponseSchema>

export const ListImagesFilterSchema = v.pipe(
  v.partial(
    v.object({
      tagStatus: v.intersect([
        TagStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag status with which to filter your <a>ListImages</a> results. You can filter results based on whether they are <code>TAGGED</code> or <code>UNTAGGED</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing a filter on a <a>ListImages</a> operation.'),
)

export type ListImagesFilter = v.InferOutput<typeof ListImagesFilterSchema>

export const ListImagesRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to list images. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The repository with image IDs to be listed.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>nextToken</code> value returned from a previous paginated <code>ListImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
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
          'The maximum number of image results returned by <code>ListImages</code> in paginated output. When this parameter is used, <code>ListImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
        ),
      ),
    ]),
  ),
  filter: v.optional(
    v.intersect([
      ListImagesFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filter key and value with which to filter your <code>ListImages</code> results.',
        ),
      ),
    ]),
  ),
})

export type ListImagesRequest = v.InferOutput<typeof ListImagesRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags for the resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the only supported resource is an Amazon ECR repository.',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutImageResponseSchema = v.partial(
  v.object({
    image: v.intersect([
      ImageSchema,
      v.pipe(v.any(), v.description('Details of the image uploaded.')),
    ]),
  }),
)

export type PutImageResponse = v.InferOutput<typeof PutImageResponseSchema>

export const PutImageRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to put the image. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository in which to put the image.')),
  ]),
  imageManifest: v.intersect([
    ImageManifestSchema,
    v.pipe(v.any(), v.description('The image manifest corresponding to the image to be uploaded.')),
  ]),
  imageManifestMediaType: v.optional(
    v.intersect([
      MediaTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The media type of the image manifest. If you push an image manifest that does not contain the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code> in the request.',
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
        v.description('The image digest of the image manifest corresponding to the image.'),
      ),
    ]),
  ),
})

export type PutImageRequest = v.InferOutput<typeof PutImageRequestSchema>

export const ImageAlreadyExistsExceptionSchema = v.any()

export type ImageAlreadyExistsException = v.InferOutput<typeof ImageAlreadyExistsExceptionSchema>

export const ReferencedImagesNotFoundExceptionSchema = v.any()

export type ReferencedImagesNotFoundException = v.InferOutput<
  typeof ReferencedImagesNotFoundExceptionSchema
>

export const ImageTagAlreadyExistsExceptionSchema = v.any()

export type ImageTagAlreadyExistsException = v.InferOutput<
  typeof ImageTagAlreadyExistsExceptionSchema
>

export const ImageDigestDoesNotMatchExceptionSchema = v.any()

export type ImageDigestDoesNotMatchException = v.InferOutput<
  typeof ImageDigestDoesNotMatchExceptionSchema
>

export const PutImageScanningConfigurationResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    imageScanningConfiguration: v.intersect([
      ImageScanningConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The image scanning configuration setting for the repository.'),
      ),
    ]),
  }),
)

export type PutImageScanningConfigurationResponse = v.InferOutput<
  typeof PutImageScanningConfigurationResponseSchema
>

export const PutImageScanningConfigurationRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to update the image scanning configuration setting. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository in which to update the image scanning configuration setting.',
      ),
    ),
  ]),
  imageScanningConfiguration: v.intersect([
    ImageScanningConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The image scanning configuration for the repository. This setting determines whether images are scanned for known vulnerabilities after being pushed to the repository.',
      ),
    ),
  ]),
})

export type PutImageScanningConfigurationRequest = v.InferOutput<
  typeof PutImageScanningConfigurationRequestSchema
>

export const PutImageTagMutabilityResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    imageTagMutability: v.intersect([
      ImageTagMutabilitySchema,
      v.pipe(v.any(), v.description('The image tag mutability setting for the repository.')),
    ]),
  }),
)

export type PutImageTagMutabilityResponse = v.InferOutput<
  typeof PutImageTagMutabilityResponseSchema
>

export const PutImageTagMutabilityRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to update the image tag mutability settings. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository in which to update the image tag mutability settings.',
      ),
    ),
  ]),
  imageTagMutability: v.intersect([
    ImageTagMutabilitySchema,
    v.pipe(
      v.any(),
      v.description(
        'The tag mutability setting for the repository. If <code>MUTABLE</code> is specified, image tags can be overwritten. If <code>IMMUTABLE</code> is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.',
      ),
    ),
  ]),
})

export type PutImageTagMutabilityRequest = v.InferOutput<typeof PutImageTagMutabilityRequestSchema>

export const PutLifecyclePolicyResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    lifecyclePolicyText: v.intersect([
      LifecyclePolicyTextSchema,
      v.pipe(v.any(), v.description('The JSON repository policy text.')),
    ]),
  }),
)

export type PutLifecyclePolicyResponse = v.InferOutput<typeof PutLifecyclePolicyResponseSchema>

export const PutLifecyclePolicyRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository. If you do&#x2028; not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository to receive the policy.')),
  ]),
  lifecyclePolicyText: v.intersect([
    LifecyclePolicyTextSchema,
    v.pipe(v.any(), v.description('The JSON repository policy text to apply to the repository.')),
  ]),
})

export type PutLifecyclePolicyRequest = v.InferOutput<typeof PutLifecyclePolicyRequestSchema>

export const PutRegistryPolicyResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([RegistryIdSchema, v.pipe(v.any(), v.description('The registry ID.'))]),
    policyText: v.intersect([
      RegistryPolicyTextSchema,
      v.pipe(v.any(), v.description('The JSON policy text for your registry.')),
    ]),
  }),
)

export type PutRegistryPolicyResponse = v.InferOutput<typeof PutRegistryPolicyResponseSchema>

export const PutRegistryPolicyRequestSchema = v.object({
  policyText: v.intersect([
    RegistryPolicyTextSchema,
    v.pipe(
      v.any(),
      v.description(
        'The JSON policy text to apply to your registry. The policy text follows the same format as IAM policy text. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html">Registry permissions</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      ),
    ),
  ]),
})

export type PutRegistryPolicyRequest = v.InferOutput<typeof PutRegistryPolicyRequestSchema>

export const PutRegistryScanningConfigurationResponseSchema = v.partial(
  v.object({
    registryScanningConfiguration: v.intersect([
      RegistryScanningConfigurationSchema,
      v.pipe(v.any(), v.description('The scanning configuration for your registry.')),
    ]),
  }),
)

export type PutRegistryScanningConfigurationResponse = v.InferOutput<
  typeof PutRegistryScanningConfigurationResponseSchema
>

export const PutRegistryScanningConfigurationRequestSchema = v.partial(
  v.object({
    scanType: v.intersect([
      ScanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The scanning type to set for the registry.</p> <p>When a registry scanning configuration is not defined, by default the <code>BASIC</code> scan type is used. When basic scanning is used, you may specify filters to determine which individual repositories, or all repositories, are scanned when new images are pushed to those repositories. Alternatively, you can do manual scans of images with basic scanning.</p> <p>When the <code>ENHANCED</code> scan type is set, Amazon Inspector provides automated vulnerability scanning. You may choose between continuous scanning or scan on push and you may specify filters to determine which individual repositories, or all repositories, are scanned.</p>',
        ),
      ),
    ]),
    rules: v.intersect([
      RegistryScanningRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scanning rules to use for the registry. A scanning rule is used to determine which repository filters are used and at what frequency scanning will occur.',
        ),
      ),
    ]),
  }),
)

export type PutRegistryScanningConfigurationRequest = v.InferOutput<
  typeof PutRegistryScanningConfigurationRequestSchema
>

export const PutReplicationConfigurationResponseSchema = v.partial(
  v.object({
    replicationConfiguration: v.intersect([
      ReplicationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The contents of the replication configuration for the registry.'),
      ),
    ]),
  }),
)

export type PutReplicationConfigurationResponse = v.InferOutput<
  typeof PutReplicationConfigurationResponseSchema
>

export const PutReplicationConfigurationRequestSchema = v.object({
  replicationConfiguration: v.intersect([
    ReplicationConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('An object representing the replication configuration for a registry.'),
    ),
  ]),
})

export type PutReplicationConfigurationRequest = v.InferOutput<
  typeof PutReplicationConfigurationRequestSchema
>

export const SetRepositoryPolicyResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    policyText: v.intersect([
      RepositoryPolicyTextSchema,
      v.pipe(v.any(), v.description('The JSON repository policy text applied to the repository.')),
    ]),
  }),
)

export type SetRepositoryPolicyResponse = v.InferOutput<typeof SetRepositoryPolicyResponseSchema>

export const SetRepositoryPolicyRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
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
        'The JSON repository policy text to apply to the repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Amazon ECR repository policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      ),
    ),
  ]),
  force: v.optional(
    v.intersect([
      ForceFlagSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the policy you are attempting to set on a repository policy would prevent you from setting another policy in the future, you must force the <a>SetRepositoryPolicy</a> operation. This is intended to prevent accidental repository lock outs.',
        ),
      ),
    ]),
  ),
})

export type SetRepositoryPolicyRequest = v.InferOutput<typeof SetRepositoryPolicyRequestSchema>

export const StartImageScanResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    imageId: ImageIdentifierSchema,
    imageScanStatus: v.intersect([
      ImageScanStatusSchema,
      v.pipe(v.any(), v.description('The current state of the scan.')),
    ]),
  }),
)

export type StartImageScanResponse = v.InferOutput<typeof StartImageScanResponseSchema>

export const StartImageScanRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to start an image scan request. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository that contains the images to scan.')),
  ]),
  imageId: ImageIdentifierSchema,
})

export type StartImageScanRequest = v.InferOutput<typeof StartImageScanRequestSchema>

export const UnsupportedImageTypeExceptionSchema = v.any()

export type UnsupportedImageTypeException = v.InferOutput<
  typeof UnsupportedImageTypeExceptionSchema
>

export const StartLifecyclePolicyPreviewResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    lifecyclePolicyText: v.intersect([
      LifecyclePolicyTextSchema,
      v.pipe(v.any(), v.description('The JSON repository policy text.')),
    ]),
    status: v.intersect([
      LifecyclePolicyPreviewStatusSchema,
      v.pipe(v.any(), v.description('The status of the lifecycle policy preview request.')),
    ]),
  }),
)

export type StartLifecyclePolicyPreviewResponse = v.InferOutput<
  typeof StartLifecyclePolicyPreviewResponseSchema
>

export const StartLifecyclePolicyPreviewRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository to be evaluated.')),
  ]),
  lifecyclePolicyText: v.optional(
    v.intersect([
      LifecyclePolicyTextSchema,
      v.pipe(
        v.any(),
        v.description(
          'The policy to be evaluated against. If you do not specify a policy, the current policy for the repository is used.',
        ),
      ),
    ]),
  ),
})

export type StartLifecyclePolicyPreviewRequest = v.InferOutput<
  typeof StartLifecyclePolicyPreviewRequestSchema
>

export const LifecyclePolicyPreviewInProgressExceptionSchema = v.any()

export type LifecyclePolicyPreviewInProgressException = v.InferOutput<
  typeof LifecyclePolicyPreviewInProgressExceptionSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the the resource to which to add tags. Currently, the only supported resource is an Amazon ECR repository.',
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
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource from which to remove tags. Currently, the only supported resource is an Amazon ECR repository.',
      ),
    ),
  ]),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The keys of the tags to be removed.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UploadLayerPartResponseSchema = v.partial(
  v.object({
    registryId: v.intersect([
      RegistryIdSchema,
      v.pipe(v.any(), v.description('The registry ID associated with the request.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name associated with the request.')),
    ]),
    uploadId: v.intersect([
      UploadIdSchema,
      v.pipe(v.any(), v.description('The upload ID associated with the request.')),
    ]),
    lastByteReceived: v.intersect([
      PartSizeSchema,
      v.pipe(v.any(), v.description('The integer value of the last byte received in the request.')),
    ]),
  }),
)

export type UploadLayerPartResponse = v.InferOutput<typeof UploadLayerPartResponseSchema>

export const LayerPartBlobSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20971520))

export type LayerPartBlob = v.InferOutput<typeof LayerPartBlobSchema>

export const UploadLayerPartRequestSchema = v.object({
  registryId: v.optional(
    v.intersect([
      RegistryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID associated with the registry to which you are uploading layer parts. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
    ]),
  ),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository to which you are uploading layer parts.'),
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
})

export type UploadLayerPartRequest = v.InferOutput<typeof UploadLayerPartRequestSchema>

export const InvalidLayerPartExceptionSchema = v.any()

export type InvalidLayerPartException = v.InferOutput<typeof InvalidLayerPartExceptionSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailabilityHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability'),
    }),
    json: BatchCheckLayerAvailabilityRequestSchema,
    response: BatchCheckLayerAvailabilityResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImageHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage'),
    }),
    json: BatchDeleteImageRequestSchema,
    response: BatchDeleteImageResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.BatchGetImage'),
  }),
  json: BatchGetImageRequestSchema,
  response: BatchGetImageResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
      ),
    }),
    json: BatchGetRepositoryScanningConfigurationRequestSchema,
    response: BatchGetRepositoryScanningConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUploadHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload'),
    }),
    json: CompleteLayerUploadRequestSchema,
    response: CompleteLayerUploadResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule'),
    }),
    json: CreatePullThroughCacheRuleRequestSchema,
    response: CreatePullThroughCacheRuleResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.CreateRepository'),
    }),
    json: CreateRepositoryRequestSchema,
    response: CreateRepositoryResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy'),
    }),
    json: DeleteLifecyclePolicyRequestSchema,
    response: DeleteLifecyclePolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule'),
    }),
    json: DeletePullThroughCacheRuleRequestSchema,
    response: DeletePullThroughCacheRuleResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy'),
    }),
    json: DeleteRegistryPolicyRequestSchema,
    response: DeleteRegistryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DeleteRepository'),
    }),
    json: DeleteRepositoryRequestSchema,
    response: DeleteRepositoryResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy'),
    }),
    json: DeleteRepositoryPolicyRequestSchema,
    response: DeleteRepositoryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
      ),
    }),
    json: DescribeImageReplicationStatusRequestSchema,
    response: DescribeImageReplicationStatusResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings'),
    }),
    json: DescribeImageScanFindingsRequestSchema,
    response: DescribeImageScanFindingsResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesHandler = defineHandler(
  {
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DescribeImages'),
    }),
    json: DescribeImagesRequestSchema,
    response: DescribeImagesResponseSchema,
  },
)

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
      ),
    }),
    json: DescribePullThroughCacheRulesRequestSchema,
    response: DescribePullThroughCacheRulesResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DescribeRegistry'),
    }),
    json: DescribeRegistryRequestSchema,
    response: DescribeRegistryResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.DescribeRepositories'),
    }),
    json: DescribeRepositoriesRequestSchema,
    response: DescribeRepositoriesResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken'),
    }),
    json: GetAuthorizationTokenRequestSchema,
    response: GetAuthorizationTokenResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer'),
    }),
    json: GetDownloadUrlForLayerRequestSchema,
    response: GetDownloadUrlForLayerResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy'),
    }),
    json: GetLifecyclePolicyRequestSchema,
    response: GetLifecyclePolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview'),
    }),
    json: GetLifecyclePolicyPreviewRequestSchema,
    response: GetLifecyclePolicyPreviewResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy'),
    }),
    json: GetRegistryPolicyRequestSchema,
    response: GetRegistryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
      ),
    }),
    json: GetRegistryScanningConfigurationRequestSchema,
    response: GetRegistryScanningConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy'),
    }),
    json: GetRepositoryPolicyRequestSchema,
    response: GetRepositoryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUploadHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload'),
    }),
    json: InitiateLayerUploadRequestSchema,
    response: InitiateLayerUploadResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.ListImages'),
  }),
  json: ListImagesRequestSchema,
  response: ListImagesResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921ListTagsForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.ListTagsForResource'),
    }),
    json: ListTagsForResourceRequestSchema,
    response: ListTagsForResourceResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.PutImage'),
  }),
  json: PutImageRequestSchema,
  response: PutImageResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
      ),
    }),
    json: PutImageScanningConfigurationRequestSchema,
    response: PutImageScanningConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability'),
    }),
    json: PutImageTagMutabilityRequestSchema,
    response: PutImageTagMutabilityResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy'),
    }),
    json: PutLifecyclePolicyRequestSchema,
    response: PutLifecyclePolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy'),
    }),
    json: PutRegistryPolicyRequestSchema,
    response: PutRegistryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
      ),
    }),
    json: PutRegistryScanningConfigurationRequestSchema,
    response: PutRegistryScanningConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration'),
    }),
    json: PutReplicationConfigurationRequestSchema,
    response: PutReplicationConfigurationResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy'),
    }),
    json: SetRepositoryPolicyRequestSchema,
    response: SetRepositoryPolicyResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScanHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.StartImageScan'),
    }),
    json: StartImageScanRequestSchema,
    response: StartImageScanResponseSchema,
  },
)

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview'),
    }),
    json: StartLifecyclePolicyPreviewRequestSchema,
    response: StartLifecyclePolicyPreviewResponseSchema,
  })

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921UploadLayerPartHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.UploadLayerPart'),
    }),
    json: UploadLayerPartRequestSchema,
    response: UploadLayerPartResponseSchema,
  })
