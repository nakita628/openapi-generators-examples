import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const LayerDigestSchema = type('string')
  .and(/[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+/)
  .configure({ ref: 'LayerDigest' })

export type LayerDigest = typeof LayerDigestSchema.infer

export const LayerAvailabilitySchema = type("'AVAILABLE' | 'UNAVAILABLE'").configure({
  ref: 'LayerAvailability',
})

export type LayerAvailability = typeof LayerAvailabilitySchema.infer

export const LayerSizeInBytesSchema = type('number.integer').configure({ ref: 'LayerSizeInBytes' })

export type LayerSizeInBytes = typeof LayerSizeInBytesSchema.infer

export const MediaTypeSchema = type('string').configure({ ref: 'MediaType' })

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
})
  .describe('An object representing an Amazon ECR image layer.')
  .configure({ ref: 'Layer' })

export type Layer = typeof LayerSchema.infer

export const LayerListSchema = type(LayerSchema).array().configure({ ref: 'LayerList' })

export type LayerList = typeof LayerListSchema.infer

export const BatchedOperationLayerDigestSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'BatchedOperationLayerDigest' })

export type BatchedOperationLayerDigest = typeof BatchedOperationLayerDigestSchema.infer

export const LayerFailureCodeSchema = type("'InvalidLayerDigest' | 'MissingLayerDigest'").configure(
  { ref: 'LayerFailureCode' },
)

export type LayerFailureCode = typeof LayerFailureCodeSchema.infer

export const LayerFailureReasonSchema = type('string').configure({ ref: 'LayerFailureReason' })

export type LayerFailureReason = typeof LayerFailureReasonSchema.infer

export const LayerFailureSchema = type({
  'layerDigest?': type(BatchedOperationLayerDigestSchema).and(
    type('unknown').describe('The layer digest associated with the failure.'),
  ),
  'failureCode?': type(LayerFailureCodeSchema).and(
    type('unknown').describe('The failure code associated with the failure.'),
  ),
  'failureReason?': type(LayerFailureReasonSchema).and(
    type('unknown').describe('The reason for the failure.'),
  ),
})
  .describe('An object representing an Amazon ECR image layer failure.')
  .configure({ ref: 'LayerFailure' })

export type LayerFailure = typeof LayerFailureSchema.infer

export const LayerFailureListSchema = type(LayerFailureSchema)
  .array()
  .configure({ ref: 'LayerFailureList' })

export type LayerFailureList = typeof LayerFailureListSchema.infer

export const BatchCheckLayerAvailabilityResponseSchema = type({
  'layers?': type(LayerListSchema).and(
    type('unknown').describe(
      'A list of image layer objects corresponding to the image layer references in the request.',
    ),
  ),
  'failures?': type(LayerFailureListSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
}).configure({ ref: 'BatchCheckLayerAvailabilityResponse' })

export type BatchCheckLayerAvailabilityResponse =
  typeof BatchCheckLayerAvailabilityResponseSchema.infer

export const RegistryIdSchema = type('string')
  .and(/[0-9]{12}/)
  .configure({ ref: 'RegistryId' })

export type RegistryId = typeof RegistryIdSchema.infer

export const RepositoryNameSchema = type('string')
  .and(/(?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'RepositoryName' })

export type RepositoryName = typeof RepositoryNameSchema.infer

export const BatchedOperationLayerDigestListSchema = type(
  type(BatchedOperationLayerDigestSchema).array(),
)
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'BatchedOperationLayerDigestList' })

export type BatchedOperationLayerDigestList = typeof BatchedOperationLayerDigestListSchema.infer

export const BatchCheckLayerAvailabilityRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the image layers to check. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that is associated with the image layers to check.',
    ),
  ),
  layerDigests: type(BatchedOperationLayerDigestListSchema).and(
    type('unknown').describe('The digests of the image layers to check.'),
  ),
}).configure({ ref: 'BatchCheckLayerAvailabilityRequest' })

export type BatchCheckLayerAvailabilityRequest =
  typeof BatchCheckLayerAvailabilityRequestSchema.infer

export const RepositoryNotFoundExceptionSchema = type('unknown').configure({
  ref: 'RepositoryNotFoundException',
})

export type RepositoryNotFoundException = typeof RepositoryNotFoundExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown').configure({
  ref: 'InvalidParameterException',
})

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ServerExceptionSchema = type('unknown').configure({ ref: 'ServerException' })

export type ServerException = typeof ServerExceptionSchema.infer

export const ImageDigestSchema = type('string').configure({ ref: 'ImageDigest' })

export type ImageDigest = typeof ImageDigestSchema.infer

export const ImageTagSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'ImageTag' })

export type ImageTag = typeof ImageTagSchema.infer

export const ImageIdentifierSchema = type({
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image manifest.'),
  ),
  'imageTag?': type(ImageTagSchema).and(type('unknown').describe('The tag used for the image.')),
})
  .describe('An object with identifying information for an image in an Amazon ECR repository.')
  .configure({ ref: 'ImageIdentifier' })

export type ImageIdentifier = typeof ImageIdentifierSchema.infer

export const ImageIdentifierListSchema = type(type(ImageIdentifierSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'ImageIdentifierList' })

export type ImageIdentifierList = typeof ImageIdentifierListSchema.infer

export const ImageFailureCodeSchema = type(
  "'InvalidImageDigest' | 'InvalidImageTag' | 'ImageTagDoesNotMatchDigest' | 'ImageNotFound' | 'MissingDigestAndTag' | 'ImageReferencedByManifestList' | 'KmsError'",
).configure({ ref: 'ImageFailureCode' })

export type ImageFailureCode = typeof ImageFailureCodeSchema.infer

export const ImageFailureReasonSchema = type('string').configure({ ref: 'ImageFailureReason' })

export type ImageFailureReason = typeof ImageFailureReasonSchema.infer

export const ImageFailureSchema = type({
  'imageId?': type(ImageIdentifierSchema).and(
    type('unknown').describe('The image ID associated with the failure.'),
  ),
  'failureCode?': type(ImageFailureCodeSchema).and(
    type('unknown').describe('The code associated with the failure.'),
  ),
  'failureReason?': type(ImageFailureReasonSchema).and(
    type('unknown').describe('The reason for the failure.'),
  ),
})
  .describe('An object representing an Amazon ECR image failure.')
  .configure({ ref: 'ImageFailure' })

export type ImageFailure = typeof ImageFailureSchema.infer

export const ImageFailureListSchema = type(ImageFailureSchema)
  .array()
  .configure({ ref: 'ImageFailureList' })

export type ImageFailureList = typeof ImageFailureListSchema.infer

export const BatchDeleteImageResponseSchema = type({
  'imageIds?': type(ImageIdentifierListSchema).and(
    type('unknown').describe('The image IDs of the deleted images.'),
  ),
  'failures?': type(ImageFailureListSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
}).configure({ ref: 'BatchDeleteImageResponse' })

export type BatchDeleteImageResponse = typeof BatchDeleteImageResponseSchema.infer

export const BatchDeleteImageRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the image to delete. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository that contains the image to delete.'),
  ),
  imageIds: type(ImageIdentifierListSchema).and(
    type('unknown').describe(
      'A list of image ID references that correspond to images to delete. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
    ),
  ),
})
  .describe(
    'Deletes specified images within a specified repository. Images are specified with either the <code>imageTag</code> or <code>imageDigest</code>.',
  )
  .configure({ ref: 'BatchDeleteImageRequest' })

export type BatchDeleteImageRequest = typeof BatchDeleteImageRequestSchema.infer

export const ImageManifestSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'))
  .configure({ ref: 'ImageManifest' })

export type ImageManifest = typeof ImageManifestSchema.infer

export const ImageSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry containing the image.',
    ),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository associated with the image.'),
  ),
  'imageId?': type(ImageIdentifierSchema).and(
    type('unknown').describe(
      'An object containing the image tag and image digest associated with an image.',
    ),
  ),
  'imageManifest?': type(ImageManifestSchema).and(
    type('unknown').describe('The image manifest associated with the image.'),
  ),
  'imageManifestMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The manifest media type of the image.'),
  ),
})
  .describe('An object representing an Amazon ECR image.')
  .configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const ImageListSchema = type(ImageSchema).array().configure({ ref: 'ImageList' })

export type ImageList = typeof ImageListSchema.infer

export const BatchGetImageResponseSchema = type({
  'images?': type(ImageListSchema).and(
    type('unknown').describe(
      'A list of image objects corresponding to the image references in the request.',
    ),
  ),
  'failures?': type(ImageFailureListSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
}).configure({ ref: 'BatchGetImageResponse' })

export type BatchGetImageResponse = typeof BatchGetImageResponseSchema.infer

export const MediaTypeListSchema = type(type(MediaTypeSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'MediaTypeList' })

export type MediaTypeList = typeof MediaTypeListSchema.infer

export const BatchGetImageRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the images to describe. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository that contains the images to describe.'),
  ),
  imageIds: type(ImageIdentifierListSchema).and(
    type('unknown').describe(
      'A list of image ID references that correspond to images to describe. The format of the <code>imageIds</code> reference is <code>imageTag=tag</code> or <code>imageDigest=digest</code>.',
    ),
  ),
  'acceptedMediaTypes?': type(MediaTypeListSchema).and(
    type('unknown').describe(
      '<p>The accepted media types for the request.</p> <p>Valid values: <code>application/vnd.docker.distribution.manifest.v1+json</code> | <code>application/vnd.docker.distribution.manifest.v2+json</code> | <code>application/vnd.oci.image.manifest.v1+json</code> </p>',
    ),
  ),
}).configure({ ref: 'BatchGetImageRequest' })

export type BatchGetImageRequest = typeof BatchGetImageRequestSchema.infer

export const ArnSchema = type('string').configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const ScanOnPushFlagSchema = type('boolean').configure({ ref: 'ScanOnPushFlag' })

export type ScanOnPushFlag = typeof ScanOnPushFlagSchema.infer

export const ScanFrequencySchema = type("'SCAN_ON_PUSH' | 'CONTINUOUS_SCAN' | 'MANUAL'").configure({
  ref: 'ScanFrequency',
})

export type ScanFrequency = typeof ScanFrequencySchema.infer

export const ScanningRepositoryFilterValueSchema = type('string')
  .and(/^[a-z0-9*](?:[._\-\/a-z0-9*]?[a-z0-9*]+)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ScanningRepositoryFilterValue' })

export type ScanningRepositoryFilterValue = typeof ScanningRepositoryFilterValueSchema.infer

export const ScanningRepositoryFilterTypeSchema = type("'WILDCARD'").configure({
  ref: 'ScanningRepositoryFilterType',
})

export type ScanningRepositoryFilterType = typeof ScanningRepositoryFilterTypeSchema.infer

export const ScanningRepositoryFilterSchema = type({
  filter: type(ScanningRepositoryFilterValueSchema).and(
    type('unknown').describe('The filter to use when scanning.'),
  ),
  filterType: type(ScanningRepositoryFilterTypeSchema).and(
    type('unknown').describe('The type associated with the filter.'),
  ),
})
  .describe(
    'The details of a scanning repository filter. For more information on how to use filters, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html#image-scanning-filters">Using filters</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
  )
  .configure({ ref: 'ScanningRepositoryFilter' })

export type ScanningRepositoryFilter = typeof ScanningRepositoryFilterSchema.infer

export const ScanningRepositoryFilterListSchema = type(type(ScanningRepositoryFilterSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'ScanningRepositoryFilterList' })

export type ScanningRepositoryFilterList = typeof ScanningRepositoryFilterListSchema.infer

export const RepositoryScanningConfigurationSchema = type({
  'repositoryArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the repository.')),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository.'),
  ),
  'scanOnPush?': type(ScanOnPushFlagSchema).and(
    type('unknown').describe('Whether or not scan on push is configured for the repository.'),
  ),
  'scanFrequency?': type(ScanFrequencySchema).and(
    type('unknown').describe('The scan frequency for the repository.'),
  ),
  'appliedScanFilters?': type(ScanningRepositoryFilterListSchema).and(
    type('unknown').describe('The scan filters applied to the repository.'),
  ),
})
  .describe('The details of the scanning configuration for a repository.')
  .configure({ ref: 'RepositoryScanningConfiguration' })

export type RepositoryScanningConfiguration = typeof RepositoryScanningConfigurationSchema.infer

export const RepositoryScanningConfigurationListSchema = type(RepositoryScanningConfigurationSchema)
  .array()
  .configure({ ref: 'RepositoryScanningConfigurationList' })

export type RepositoryScanningConfigurationList =
  typeof RepositoryScanningConfigurationListSchema.infer

export const ScanningConfigurationFailureCodeSchema = type("'REPOSITORY_NOT_FOUND'").configure({
  ref: 'ScanningConfigurationFailureCode',
})

export type ScanningConfigurationFailureCode = typeof ScanningConfigurationFailureCodeSchema.infer

export const ScanningConfigurationFailureReasonSchema = type('string').configure({
  ref: 'ScanningConfigurationFailureReason',
})

export type ScanningConfigurationFailureReason =
  typeof ScanningConfigurationFailureReasonSchema.infer

export const RepositoryScanningConfigurationFailureSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository.'),
  ),
  'failureCode?': type(ScanningConfigurationFailureCodeSchema).and(
    type('unknown').describe('The failure code.'),
  ),
  'failureReason?': type(ScanningConfigurationFailureReasonSchema).and(
    type('unknown').describe('The reason for the failure.'),
  ),
})
  .describe(
    'The details about any failures associated with the scanning configuration of a repository.',
  )
  .configure({ ref: 'RepositoryScanningConfigurationFailure' })

export type RepositoryScanningConfigurationFailure =
  typeof RepositoryScanningConfigurationFailureSchema.infer

export const RepositoryScanningConfigurationFailureListSchema = type(
  RepositoryScanningConfigurationFailureSchema,
)
  .array()
  .configure({ ref: 'RepositoryScanningConfigurationFailureList' })

export type RepositoryScanningConfigurationFailureList =
  typeof RepositoryScanningConfigurationFailureListSchema.infer

export const BatchGetRepositoryScanningConfigurationResponseSchema = type({
  'scanningConfigurations?': type(RepositoryScanningConfigurationListSchema).and(
    type('unknown').describe('The scanning configuration for the requested repositories.'),
  ),
  'failures?': type(RepositoryScanningConfigurationFailureListSchema).and(
    type('unknown').describe('Any failures associated with the call.'),
  ),
}).configure({ ref: 'BatchGetRepositoryScanningConfigurationResponse' })

export type BatchGetRepositoryScanningConfigurationResponse =
  typeof BatchGetRepositoryScanningConfigurationResponseSchema.infer

export const ScanningConfigurationRepositoryNameListSchema = type(
  type(RepositoryNameSchema).array(),
)
  .and(type('1 <= unknown[] <= 25'))
  .configure({ ref: 'ScanningConfigurationRepositoryNameList' })

export type ScanningConfigurationRepositoryNameList =
  typeof ScanningConfigurationRepositoryNameListSchema.infer

export const BatchGetRepositoryScanningConfigurationRequestSchema = type({
  repositoryNames: type(ScanningConfigurationRepositoryNameListSchema).and(
    type('unknown').describe('One or more repository names to get the scanning configuration for.'),
  ),
}).configure({ ref: 'BatchGetRepositoryScanningConfigurationRequest' })

export type BatchGetRepositoryScanningConfigurationRequest =
  typeof BatchGetRepositoryScanningConfigurationRequestSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const UploadIdSchema = type('string')
  .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
  .configure({ ref: 'UploadId' })

export type UploadId = typeof UploadIdSchema.infer

export const CompleteLayerUploadResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'uploadId?': type(UploadIdSchema).and(
    type('unknown').describe('The upload ID associated with the layer.'),
  ),
  'layerDigest?': type(LayerDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image layer.'),
  ),
}).configure({ ref: 'CompleteLayerUploadResponse' })

export type CompleteLayerUploadResponse = typeof CompleteLayerUploadResponseSchema.infer

export const LayerDigestListSchema = type(type(LayerDigestSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'LayerDigestList' })

export type LayerDigestList = typeof LayerDigestListSchema.infer

export const CompleteLayerUploadRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry to which to upload layers. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to associate with the image layer.'),
  ),
  uploadId: type(UploadIdSchema).and(
    type('unknown').describe(
      'The upload ID from a previous <a>InitiateLayerUpload</a> operation to associate with the image layer.',
    ),
  ),
  layerDigests: type(LayerDigestListSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image layer.'),
  ),
}).configure({ ref: 'CompleteLayerUploadRequest' })

export type CompleteLayerUploadRequest = typeof CompleteLayerUploadRequestSchema.infer

export const UploadNotFoundExceptionSchema = type('unknown').configure({
  ref: 'UploadNotFoundException',
})

export type UploadNotFoundException = typeof UploadNotFoundExceptionSchema.infer

export const InvalidLayerExceptionSchema = type('unknown').configure({
  ref: 'InvalidLayerException',
})

export type InvalidLayerException = typeof InvalidLayerExceptionSchema.infer

export const LayerPartTooSmallExceptionSchema = type('unknown').configure({
  ref: 'LayerPartTooSmallException',
})

export type LayerPartTooSmallException = typeof LayerPartTooSmallExceptionSchema.infer

export const LayerAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'LayerAlreadyExistsException',
})

export type LayerAlreadyExistsException = typeof LayerAlreadyExistsExceptionSchema.infer

export const EmptyUploadExceptionSchema = type('unknown').configure({ ref: 'EmptyUploadException' })

export type EmptyUploadException = typeof EmptyUploadExceptionSchema.infer

export const KmsExceptionSchema = type('unknown').configure({ ref: 'KmsException' })

export type KmsException = typeof KmsExceptionSchema.infer

export const PullThroughCacheRuleRepositoryPrefixSchema = type('string')
  .and(/[a-z0-9]+(?:[._-][a-z0-9]+)*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .configure({ ref: 'PullThroughCacheRuleRepositoryPrefix' })

export type PullThroughCacheRuleRepositoryPrefix =
  typeof PullThroughCacheRuleRepositoryPrefixSchema.infer

export const UrlSchema = type('string').configure({ ref: 'Url' })

export type Url = typeof UrlSchema.infer

export const CreationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreationTimestamp' })

export type CreationTimestamp = typeof CreationTimestampSchema.infer

export const CreatePullThroughCacheRuleResponseSchema = type({
  'ecrRepositoryPrefix?': type(PullThroughCacheRuleRepositoryPrefixSchema).and(
    type('unknown').describe(
      'The Amazon ECR repository prefix associated with the pull through cache rule.',
    ),
  ),
  'upstreamRegistryUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The upstream registry URL associated with the pull through cache rule.',
    ),
  ),
  'createdAt?': type(CreationTimestampSchema).and(
    type('unknown').describe(
      'The date and time, in JavaScript date format, when the pull through cache rule was created.',
    ),
  ),
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
}).configure({ ref: 'CreatePullThroughCacheRuleResponse' })

export type CreatePullThroughCacheRuleResponse =
  typeof CreatePullThroughCacheRuleResponseSchema.infer

export const CreatePullThroughCacheRuleRequestSchema = type({
  ecrRepositoryPrefix: type(PullThroughCacheRuleRepositoryPrefixSchema).and(
    type('unknown').describe(
      'The repository name prefix to use when caching images from the source registry.',
    ),
  ),
  upstreamRegistryUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The registry URL of the upstream public registry to use as the source for the pull through cache rule.',
    ),
  ),
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry to create the pull through cache rule for. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
}).configure({ ref: 'CreatePullThroughCacheRuleRequest' })

export type CreatePullThroughCacheRuleRequest = typeof CreatePullThroughCacheRuleRequestSchema.infer

export const PullThroughCacheRuleAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'PullThroughCacheRuleAlreadyExistsException',
})

export type PullThroughCacheRuleAlreadyExistsException =
  typeof PullThroughCacheRuleAlreadyExistsExceptionSchema.infer

export const UnsupportedUpstreamRegistryExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedUpstreamRegistryException',
})

export type UnsupportedUpstreamRegistryException =
  typeof UnsupportedUpstreamRegistryExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ImageTagMutabilitySchema = type("'MUTABLE' | 'IMMUTABLE'").configure({
  ref: 'ImageTagMutability',
})

export type ImageTagMutability = typeof ImageTagMutabilitySchema.infer

export const ImageScanningConfigurationSchema = type({
  'scanOnPush?': type(ScanOnPushFlagSchema).and(
    type('unknown').describe(
      'The setting that determines whether images are scanned after being pushed to a repository. If set to <code>true</code>, images will be scanned after being pushed. If this parameter is not specified, it will default to <code>false</code> and images will not be scanned unless a scan is manually started with the <a href="https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_StartImageScan.html">API_StartImageScan</a> API.',
    ),
  ),
})
  .describe('The image scanning configuration for a repository.')
  .configure({ ref: 'ImageScanningConfiguration' })

export type ImageScanningConfiguration = typeof ImageScanningConfigurationSchema.infer

export const EncryptionTypeSchema = type("'AES256' | 'KMS'").configure({ ref: 'EncryptionType' })

export type EncryptionType = typeof EncryptionTypeSchema.infer

export const KmsKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'KmsKey' })

export type KmsKey = typeof KmsKeySchema.infer

export const EncryptionConfigurationSchema = type({
  encryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe(
      '<p>The encryption type to use.</p> <p>If you use the <code>KMS</code> encryption type, the contents of the repository will be encrypted using server-side encryption with Key Management Service key stored in KMS. When you use KMS to encrypt your data, you can either use the default Amazon Web Services managed KMS key for Amazon ECR, or specify your own KMS key, which you already created. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingKMSEncryption.html">Protecting data using server-side encryption with an KMS key stored in Key Management Service (SSE-KMS)</a> in the <i>Amazon Simple Storage Service Console Developer Guide</i>.</p> <p>If you use the <code>AES256</code> encryption type, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts the images in the repository using an AES-256 encryption algorithm. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingServerSideEncryption.html">Protecting data using server-side encryption with Amazon S3-managed encryption keys (SSE-S3)</a> in the <i>Amazon Simple Storage Service Console Developer Guide</i>.</p>',
    ),
  ),
  'kmsKey?': type(KmsKeySchema).and(
    type('unknown').describe(
      'If you use the <code>KMS</code> encryption type, specify the KMS key to use for encryption. The alias, key ID, or full ARN of the KMS key can be specified. The key must exist in the same Region as the repository. If no key is specified, the default Amazon Web Services managed KMS key for Amazon ECR will be used.',
    ),
  ),
})
  .describe(
    '<p>The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.</p> <p>By default, when no encryption configuration is set or the <code>AES256</code> encryption type is used, Amazon ECR uses server-side encryption with Amazon S3-managed encryption keys which encrypts your data at rest using an AES-256 encryption algorithm. This does not require any action on your part.</p> <p>For more control over the encryption of the contents of your repository, you can use server-side encryption with Key Management Service key stored in Key Management Service (KMS) to encrypt your images. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/encryption-at-rest.html">Amazon ECR encryption at rest</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
  )
  .configure({ ref: 'EncryptionConfiguration' })

export type EncryptionConfiguration = typeof EncryptionConfigurationSchema.infer

export const RepositorySchema = type({
  'repositoryArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the repository. The ARN contains the <code>arn:aws:ecr</code> namespace, followed by the region of the repository, Amazon Web Services account ID of the repository owner, repository namespace, and repository name. For example, <code>arn:aws:ecr:region:012345678910:repository/test</code>.',
    ),
  ),
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository.',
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
  'imageTagMutability?': type(ImageTagMutabilitySchema).and(
    type('unknown').describe('The tag mutability setting for the repository.'),
  ),
  'imageScanningConfiguration?': ImageScanningConfigurationSchema,
  'encryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.',
    ),
  ),
})
  .describe('An object representing a repository.')
  .configure({ ref: 'Repository' })

export type Repository = typeof RepositorySchema.infer

export const CreateRepositoryResponseSchema = type({
  'repository?': type(RepositorySchema).and(
    type('unknown').describe('The repository that was created.'),
  ),
}).configure({ ref: 'CreateRepositoryResponse' })

export type CreateRepositoryResponse = typeof CreateRepositoryResponseSchema.infer

export const TagKeySchema = type('string').configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string').configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that make up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'A <code>value</code> acts as a descriptor within a tag category (key).',
    ),
  ),
})
  .describe(
    'The metadata to apply to a resource to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array().configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const CreateRepositoryRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry to create the repository. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name to use for the repository. The repository name may be specified on its own (such as <code>nginx-web-app</code>) or it can be prepended with a namespace to group the repository into a category (such as <code>project-a/nginx-web-app</code>).',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The metadata that you apply to the repository to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  'imageTagMutability?': type(ImageTagMutabilitySchema).and(
    type('unknown').describe(
      'The tag mutability setting for the repository. If this parameter is omitted, the default setting of <code>MUTABLE</code> will be used which will allow image tags to be overwritten. If <code>IMMUTABLE</code> is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.',
    ),
  ),
  'imageScanningConfiguration?': type(ImageScanningConfigurationSchema).and(
    type('unknown').describe(
      'The image scanning configuration for the repository. This determines whether images are scanned for known vulnerabilities after being pushed to the repository.',
    ),
  ),
  'encryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration for the repository. This determines how the contents of your repository are encrypted at rest.',
    ),
  ),
}).configure({ ref: 'CreateRepositoryRequest' })

export type CreateRepositoryRequest = typeof CreateRepositoryRequestSchema.infer

export const InvalidTagParameterExceptionSchema = type('unknown').configure({
  ref: 'InvalidTagParameterException',
})

export type InvalidTagParameterException = typeof InvalidTagParameterExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const RepositoryAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'RepositoryAlreadyExistsException',
})

export type RepositoryAlreadyExistsException = typeof RepositoryAlreadyExistsExceptionSchema.infer

export const LifecyclePolicyTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 100 || ctx.mustBe('at least 100 characters'))
  .narrow((data, ctx) => [...data].length <= 30720 || ctx.mustBe('at most 30720 characters'))
  .configure({ ref: 'LifecyclePolicyText' })

export type LifecyclePolicyText = typeof LifecyclePolicyTextSchema.infer

export const EvaluationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'EvaluationTimestamp' })

export type EvaluationTimestamp = typeof EvaluationTimestampSchema.infer

export const DeleteLifecyclePolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'lifecyclePolicyText?': type(LifecyclePolicyTextSchema).and(
    type('unknown').describe('The JSON lifecycle policy text.'),
  ),
  'lastEvaluatedAt?': type(EvaluationTimestampSchema).and(
    type('unknown').describe('The time stamp of the last time that the lifecycle policy was run.'),
  ),
}).configure({ ref: 'DeleteLifecyclePolicyResponse' })

export type DeleteLifecyclePolicyResponse = typeof DeleteLifecyclePolicyResponseSchema.infer

export const DeleteLifecyclePolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository.'),
  ),
}).configure({ ref: 'DeleteLifecyclePolicyRequest' })

export type DeleteLifecyclePolicyRequest = typeof DeleteLifecyclePolicyRequestSchema.infer

export const LifecyclePolicyNotFoundExceptionSchema = type('unknown').configure({
  ref: 'LifecyclePolicyNotFoundException',
})

export type LifecyclePolicyNotFoundException = typeof LifecyclePolicyNotFoundExceptionSchema.infer

export const DeletePullThroughCacheRuleResponseSchema = type({
  'ecrRepositoryPrefix?': type(PullThroughCacheRuleRepositoryPrefixSchema).and(
    type('unknown').describe('The Amazon ECR repository prefix associated with the request.'),
  ),
  'upstreamRegistryUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The upstream registry URL associated with the pull through cache rule.',
    ),
  ),
  'createdAt?': type(CreationTimestampSchema).and(
    type('unknown').describe('The timestamp associated with the pull through cache rule.'),
  ),
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
}).configure({ ref: 'DeletePullThroughCacheRuleResponse' })

export type DeletePullThroughCacheRuleResponse =
  typeof DeletePullThroughCacheRuleResponseSchema.infer

export const DeletePullThroughCacheRuleRequestSchema = type({
  ecrRepositoryPrefix: type(PullThroughCacheRuleRepositoryPrefixSchema).and(
    type('unknown').describe(
      'The Amazon ECR repository prefix associated with the pull through cache rule to delete.',
    ),
  ),
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the pull through cache rule. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
}).configure({ ref: 'DeletePullThroughCacheRuleRequest' })

export type DeletePullThroughCacheRuleRequest = typeof DeletePullThroughCacheRuleRequestSchema.infer

export const PullThroughCacheRuleNotFoundExceptionSchema = type('unknown').configure({
  ref: 'PullThroughCacheRuleNotFoundException',
})

export type PullThroughCacheRuleNotFoundException =
  typeof PullThroughCacheRuleNotFoundExceptionSchema.infer

export const RegistryPolicyTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .configure({ ref: 'RegistryPolicyText' })

export type RegistryPolicyText = typeof RegistryPolicyTextSchema.infer

export const DeleteRegistryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'policyText?': type(RegistryPolicyTextSchema).and(
    type('unknown').describe('The contents of the registry permissions policy that was deleted.'),
  ),
}).configure({ ref: 'DeleteRegistryPolicyResponse' })

export type DeleteRegistryPolicyResponse = typeof DeleteRegistryPolicyResponseSchema.infer

export const DeleteRegistryPolicyRequestSchema = type({}).configure({
  ref: 'DeleteRegistryPolicyRequest',
})

export type DeleteRegistryPolicyRequest = typeof DeleteRegistryPolicyRequestSchema.infer

export const RegistryPolicyNotFoundExceptionSchema = type('unknown').configure({
  ref: 'RegistryPolicyNotFoundException',
})

export type RegistryPolicyNotFoundException = typeof RegistryPolicyNotFoundExceptionSchema.infer

export const DeleteRepositoryResponseSchema = type({
  'repository?': type(RepositorySchema).and(
    type('unknown').describe('The repository that was deleted.'),
  ),
}).configure({ ref: 'DeleteRepositoryResponse' })

export type DeleteRepositoryResponse = typeof DeleteRepositoryResponseSchema.infer

export const ForceFlagSchema = type('boolean').configure({ ref: 'ForceFlag' })

export type ForceFlag = typeof ForceFlagSchema.infer

export const DeleteRepositoryRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository to delete. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to delete.'),
  ),
  'force?': type(ForceFlagSchema).and(
    type('unknown').describe(' If a repository contains images, forces the deletion.'),
  ),
}).configure({ ref: 'DeleteRepositoryRequest' })

export type DeleteRepositoryRequest = typeof DeleteRepositoryRequestSchema.infer

export const RepositoryNotEmptyExceptionSchema = type('unknown').configure({
  ref: 'RepositoryNotEmptyException',
})

export type RepositoryNotEmptyException = typeof RepositoryNotEmptyExceptionSchema.infer

export const RepositoryPolicyTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .configure({ ref: 'RepositoryPolicyText' })

export type RepositoryPolicyText = typeof RepositoryPolicyTextSchema.infer

export const DeleteRepositoryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'policyText?': type(RepositoryPolicyTextSchema).and(
    type('unknown').describe('The JSON repository policy that was deleted from the repository.'),
  ),
}).configure({ ref: 'DeleteRepositoryPolicyResponse' })

export type DeleteRepositoryPolicyResponse = typeof DeleteRepositoryPolicyResponseSchema.infer

export const DeleteRepositoryPolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository policy to delete. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that is associated with the repository policy to delete.',
    ),
  ),
}).configure({ ref: 'DeleteRepositoryPolicyRequest' })

export type DeleteRepositoryPolicyRequest = typeof DeleteRepositoryPolicyRequestSchema.infer

export const RepositoryPolicyNotFoundExceptionSchema = type('unknown').configure({
  ref: 'RepositoryPolicyNotFoundException',
})

export type RepositoryPolicyNotFoundException = typeof RepositoryPolicyNotFoundExceptionSchema.infer

export const RegionSchema = type('string')
  .and(/[0-9a-z-]{2,25}/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const ReplicationStatusSchema = type("'IN_PROGRESS' | 'COMPLETE' | 'FAILED'").configure({
  ref: 'ReplicationStatus',
})

export type ReplicationStatus = typeof ReplicationStatusSchema.infer

export const ReplicationErrorSchema = type('string').configure({ ref: 'ReplicationError' })

export type ReplicationError = typeof ReplicationErrorSchema.infer

export const ImageReplicationStatusSchema = type({
  'region?': type(RegionSchema).and(
    type('unknown').describe('The destination Region for the image replication.'),
  ),
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry to which the image belongs.',
    ),
  ),
  'status?': type(ReplicationStatusSchema).and(
    type('unknown').describe('The image replication status.'),
  ),
  'failureCode?': type(ReplicationErrorSchema).and(
    type('unknown').describe('The failure code for a replication that has failed.'),
  ),
})
  .describe('The status of the replication process for an image.')
  .configure({ ref: 'ImageReplicationStatus' })

export type ImageReplicationStatus = typeof ImageReplicationStatusSchema.infer

export const ImageReplicationStatusListSchema = type(ImageReplicationStatusSchema)
  .array()
  .configure({ ref: 'ImageReplicationStatusList' })

export type ImageReplicationStatusList = typeof ImageReplicationStatusListSchema.infer

export const DescribeImageReplicationStatusResponseSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'imageId?': ImageIdentifierSchema,
  'replicationStatuses?': type(ImageReplicationStatusListSchema).and(
    type('unknown').describe(
      'The replication status details for the images in the specified repository.',
    ),
  ),
}).configure({ ref: 'DescribeImageReplicationStatusResponse' })

export type DescribeImageReplicationStatusResponse =
  typeof DescribeImageReplicationStatusResponseSchema.infer

export const DescribeImageReplicationStatusRequestSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that the image is in.'),
  ),
  imageId: ImageIdentifierSchema,
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
}).configure({ ref: 'DescribeImageReplicationStatusRequest' })

export type DescribeImageReplicationStatusRequest =
  typeof DescribeImageReplicationStatusRequestSchema.infer

export const ImageNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ImageNotFoundException',
})

export type ImageNotFoundException = typeof ImageNotFoundExceptionSchema.infer

export const ScanStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETE' | 'FAILED' | 'UNSUPPORTED_IMAGE' | 'ACTIVE' | 'PENDING' | 'SCAN_ELIGIBILITY_EXPIRED' | 'FINDINGS_UNAVAILABLE'",
).configure({ ref: 'ScanStatus' })

export type ScanStatus = typeof ScanStatusSchema.infer

export const ScanStatusDescriptionSchema = type('string').configure({
  ref: 'ScanStatusDescription',
})

export type ScanStatusDescription = typeof ScanStatusDescriptionSchema.infer

export const ImageScanStatusSchema = type({
  'status?': type(ScanStatusSchema).and(
    type('unknown').describe('The current state of an image scan.'),
  ),
  'description?': type(ScanStatusDescriptionSchema).and(
    type('unknown').describe('The description of the image scan status.'),
  ),
})
  .describe('The current status of an image scan.')
  .configure({ ref: 'ImageScanStatus' })

export type ImageScanStatus = typeof ImageScanStatusSchema.infer

export const ScanTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ScanTimestamp' })

export type ScanTimestamp = typeof ScanTimestampSchema.infer

export const VulnerabilitySourceUpdateTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'VulnerabilitySourceUpdateTimestamp' })

export type VulnerabilitySourceUpdateTimestamp =
  typeof VulnerabilitySourceUpdateTimestampSchema.infer

export const SeverityCountSchema = type('number.integer >= 0').configure({ ref: 'SeverityCount' })

export type SeverityCount = typeof SeverityCountSchema.infer

export const FindingSeverityCountsSchema = type({ '[string]': SeverityCountSchema }).configure({
  ref: 'FindingSeverityCounts',
})

export type FindingSeverityCounts = typeof FindingSeverityCountsSchema.infer

export const FindingNameSchema = type('string').configure({ ref: 'FindingName' })

export type FindingName = typeof FindingNameSchema.infer

export const FindingDescriptionSchema = type('string').configure({ ref: 'FindingDescription' })

export type FindingDescription = typeof FindingDescriptionSchema.infer

export const FindingSeveritySchema = type(
  "'INFORMATIONAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | 'UNDEFINED'",
).configure({ ref: 'FindingSeverity' })

export type FindingSeverity = typeof FindingSeveritySchema.infer

export const AttributeKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AttributeKey' })

export type AttributeKey = typeof AttributeKeySchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AttributeValue' })

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributeSchema = type({
  key: type(AttributeKeySchema).and(type('unknown').describe('The attribute key.')),
  'value?': type(AttributeValueSchema).and(
    type('unknown').describe('The value assigned to the attribute key.'),
  ),
})
  .describe('This data type is used in the <a>ImageScanFinding</a> data type.')
  .configure({ ref: 'Attribute' })

export type Attribute = typeof AttributeSchema.infer

export const AttributeListSchema = type(type(AttributeSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'AttributeList' })

export type AttributeList = typeof AttributeListSchema.infer

export const ImageScanFindingSchema = type({
  'name?': type(FindingNameSchema).and(
    type('unknown').describe('The name associated with the finding, usually a CVE number.'),
  ),
  'description?': type(FindingDescriptionSchema).and(
    type('unknown').describe('The description of the finding.'),
  ),
  'uri?': type(UrlSchema).and(
    type('unknown').describe(
      'A link containing additional details about the security vulnerability.',
    ),
  ),
  'severity?': type(FindingSeveritySchema).and(type('unknown').describe('The finding severity.')),
  'attributes?': type(AttributeListSchema).and(
    type('unknown').describe(
      'A collection of attributes of the host from which the finding is generated.',
    ),
  ),
})
  .describe('Contains information about an image scan finding.')
  .configure({ ref: 'ImageScanFinding' })

export type ImageScanFinding = typeof ImageScanFindingSchema.infer

export const ImageScanFindingListSchema = type(ImageScanFindingSchema)
  .array()
  .configure({ ref: 'ImageScanFindingList' })

export type ImageScanFindingList = typeof ImageScanFindingListSchema.infer

export const FindingArnSchema = type('string').configure({ ref: 'FindingArn' })

export type FindingArn = typeof FindingArnSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const BaseScoreSchema = type('number').configure({ ref: 'BaseScore' })

export type BaseScore = typeof BaseScoreSchema.infer

export const ScoringVectorSchema = type('string').configure({ ref: 'ScoringVector' })

export type ScoringVector = typeof ScoringVectorSchema.infer

export const SourceSchema = type('string').configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const VersionSchema = type('string').configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const CvssScoreSchema = type({
  'baseScore?': type(BaseScoreSchema).and(
    type('unknown').describe('The base CVSS score used for the finding.'),
  ),
  'scoringVector?': type(ScoringVectorSchema).and(
    type('unknown').describe('The vector string of the CVSS score.'),
  ),
  'source?': type(SourceSchema).and(type('unknown').describe('The source of the CVSS score.')),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of CVSS used for the score.'),
  ),
})
  .describe('The CVSS score for a finding.')
  .configure({ ref: 'CvssScore' })

export type CvssScore = typeof CvssScoreSchema.infer

export const CvssScoreListSchema = type(CvssScoreSchema).array().configure({ ref: 'CvssScoreList' })

export type CvssScoreList = typeof CvssScoreListSchema.infer

export const ReferenceUrlsListSchema = type(UrlSchema)
  .array()
  .configure({ ref: 'ReferenceUrlsList' })

export type ReferenceUrlsList = typeof ReferenceUrlsListSchema.infer

export const RelatedVulnerabilitySchema = type('string').configure({ ref: 'RelatedVulnerability' })

export type RelatedVulnerability = typeof RelatedVulnerabilitySchema.infer

export const RelatedVulnerabilitiesListSchema = type(RelatedVulnerabilitySchema)
  .array()
  .configure({ ref: 'RelatedVulnerabilitiesList' })

export type RelatedVulnerabilitiesList = typeof RelatedVulnerabilitiesListSchema.infer

export const SeveritySchema = type('string').configure({ ref: 'Severity' })

export type Severity = typeof SeveritySchema.infer

export const VulnerabilityIdSchema = type('string').configure({ ref: 'VulnerabilityId' })

export type VulnerabilityId = typeof VulnerabilityIdSchema.infer

export const ArchSchema = type('string').configure({ ref: 'Arch' })

export type Arch = typeof ArchSchema.infer

export const EpochSchema = type('number.integer').configure({ ref: 'Epoch' })

export type Epoch = typeof EpochSchema.infer

export const FilePathSchema = type('string').configure({ ref: 'FilePath' })

export type FilePath = typeof FilePathSchema.infer

export const VulnerablePackageNameSchema = type('string').configure({
  ref: 'VulnerablePackageName',
})

export type VulnerablePackageName = typeof VulnerablePackageNameSchema.infer

export const PackageManagerSchema = type('string').configure({ ref: 'PackageManager' })

export type PackageManager = typeof PackageManagerSchema.infer

export const ReleaseSchema = type('string').configure({ ref: 'Release' })

export type Release = typeof ReleaseSchema.infer

export const SourceLayerHashSchema = type('string').configure({ ref: 'SourceLayerHash' })

export type SourceLayerHash = typeof SourceLayerHashSchema.infer

export const VulnerablePackageSchema = type({
  'arch?': type(ArchSchema).and(
    type('unknown').describe('The architecture of the vulnerable package.'),
  ),
  'epoch?': type(EpochSchema).and(type('unknown').describe('The epoch of the vulnerable package.')),
  'filePath?': type(FilePathSchema).and(
    type('unknown').describe('The file path of the vulnerable package.'),
  ),
  'name?': type(VulnerablePackageNameSchema).and(
    type('unknown').describe('The name of the vulnerable package.'),
  ),
  'packageManager?': type(PackageManagerSchema).and(
    type('unknown').describe('The package manager of the vulnerable package.'),
  ),
  'release?': type(ReleaseSchema).and(
    type('unknown').describe('The release of the vulnerable package.'),
  ),
  'sourceLayerHash?': type(SourceLayerHashSchema).and(
    type('unknown').describe('The source layer hash of the vulnerable package.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the vulnerable package.'),
  ),
})
  .describe('Information on the vulnerable package identified by a finding.')
  .configure({ ref: 'VulnerablePackage' })

export type VulnerablePackage = typeof VulnerablePackageSchema.infer

export const VulnerablePackagesListSchema = type(VulnerablePackageSchema)
  .array()
  .configure({ ref: 'VulnerablePackagesList' })

export type VulnerablePackagesList = typeof VulnerablePackagesListSchema.infer

export const PackageVulnerabilityDetailsSchema = type({
  'cvss?': type(CvssScoreListSchema).and(
    type('unknown').describe('An object that contains details about the CVSS score of a finding.'),
  ),
  'referenceUrls?': type(ReferenceUrlsListSchema).and(
    type('unknown').describe(
      'One or more URLs that contain details about this vulnerability type.',
    ),
  ),
  'relatedVulnerabilities?': type(RelatedVulnerabilitiesListSchema).and(
    type('unknown').describe(
      'One or more vulnerabilities related to the one identified in this finding.',
    ),
  ),
  'source?': type(SourceSchema).and(
    type('unknown').describe('The source of the vulnerability information.'),
  ),
  'sourceUrl?': type(UrlSchema).and(
    type('unknown').describe('A URL to the source of the vulnerability information.'),
  ),
  'vendorCreatedAt?': type(DateSchema).and(
    type('unknown').describe(
      "The date and time that this vulnerability was first added to the vendor's database.",
    ),
  ),
  'vendorSeverity?': type(SeveritySchema).and(
    type('unknown').describe('The severity the vendor has given to this vulnerability type.'),
  ),
  'vendorUpdatedAt?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time the vendor last updated this vulnerability in their database.',
    ),
  ),
  'vulnerabilityId?': type(VulnerabilityIdSchema).and(
    type('unknown').describe('The ID given to this vulnerability.'),
  ),
  'vulnerablePackages?': type(VulnerablePackagesListSchema).and(
    type('unknown').describe('The packages impacted by this vulnerability.'),
  ),
})
  .describe('Information about a package vulnerability finding.')
  .configure({ ref: 'PackageVulnerabilityDetails' })

export type PackageVulnerabilityDetails = typeof PackageVulnerabilityDetailsSchema.infer

export const RecommendationTextSchema = type('string').configure({ ref: 'RecommendationText' })

export type RecommendationText = typeof RecommendationTextSchema.infer

export const RecommendationSchema = type({
  'url?': type(UrlSchema).and(
    type('unknown').describe('The URL address to the CVE remediation recommendations.'),
  ),
  'text?': type(RecommendationTextSchema).and(
    type('unknown').describe('The recommended course of action to remediate the finding.'),
  ),
})
  .describe('Details about the recommended course of action to remediate the finding.')
  .configure({ ref: 'Recommendation' })

export type Recommendation = typeof RecommendationSchema.infer

export const RemediationSchema = type({
  'recommendation?': type(RecommendationSchema).and(
    type('unknown').describe(
      'An object that contains information about the recommended course of action to remediate the finding.',
    ),
  ),
})
  .describe('Information on how to remediate a finding.')
  .configure({ ref: 'Remediation' })

export type Remediation = typeof RemediationSchema.infer

export const AuthorSchema = type('string').configure({ ref: 'Author' })

export type Author = typeof AuthorSchema.infer

export const ImageTagsListSchema = type(ImageTagSchema).array().configure({ ref: 'ImageTagsList' })

export type ImageTagsList = typeof ImageTagsListSchema.infer

export const PlatformSchema = type('string').configure({ ref: 'Platform' })

export type Platform = typeof PlatformSchema.infer

export const AwsEcrContainerImageDetailsSchema = type({
  'architecture?': type(ArchSchema).and(
    type('unknown').describe('The architecture of the Amazon ECR container image.'),
  ),
  'author?': type(AuthorSchema).and(
    type('unknown').describe('The image author of the Amazon ECR container image.'),
  ),
  'imageHash?': type(ImageDigestSchema).and(
    type('unknown').describe('The image hash of the Amazon ECR container image.'),
  ),
  'imageTags?': type(ImageTagsListSchema).and(
    type('unknown').describe('The image tags attached to the Amazon ECR container image.'),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The platform of the Amazon ECR container image.'),
  ),
  'pushedAt?': type(DateSchema).and(
    type('unknown').describe('The date and time the Amazon ECR container image was pushed.'),
  ),
  'registry?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry the Amazon ECR container image belongs to.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository the Amazon ECR container image resides in.',
    ),
  ),
})
  .describe('The image details of the Amazon ECR container image.')
  .configure({ ref: 'AwsEcrContainerImageDetails' })

export type AwsEcrContainerImageDetails = typeof AwsEcrContainerImageDetailsSchema.infer

export const ResourceDetailsSchema = type({
  'awsEcrContainerImage?': type(AwsEcrContainerImageDetailsSchema).and(
    type('unknown').describe(
      'An object that contains details about the Amazon ECR container image involved in the finding.',
    ),
  ),
})
  .describe('Contains details about the resource involved in the finding.')
  .configure({ ref: 'ResourceDetails' })

export type ResourceDetails = typeof ResourceDetailsSchema.infer

export const ResourceIdSchema = type('string').configure({ ref: 'ResourceId' })

export type ResourceId = typeof ResourceIdSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const TypeSchema = type('string').configure({ ref: 'Type' })

export type Type = typeof TypeSchema.infer

export const ResourceSchema = type({
  'details?': type(ResourceDetailsSchema).and(
    type('unknown').describe(
      'An object that contains details about the resource involved in a finding.',
    ),
  ),
  'id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the resource.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('The tags attached to the resource.')),
  'type?': type(TypeSchema).and(type('unknown').describe('The type of resource.')),
})
  .describe('Details about the resource involved in a finding.')
  .configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const ResourceListSchema = type(ResourceSchema).array().configure({ ref: 'ResourceList' })

export type ResourceList = typeof ResourceListSchema.infer

export const ScoreSchema = type('number').configure({ ref: 'Score' })

export type Score = typeof ScoreSchema.infer

export const MetricSchema = type('string').configure({ ref: 'Metric' })

export type Metric = typeof MetricSchema.infer

export const ReasonSchema = type('string').configure({ ref: 'Reason' })

export type Reason = typeof ReasonSchema.infer

export const CvssScoreAdjustmentSchema = type({
  'metric?': type(MetricSchema).and(
    type('unknown').describe('The metric used to adjust the CVSS score.'),
  ),
  'reason?': type(ReasonSchema).and(
    type('unknown').describe('The reason the CVSS score has been adjustment.'),
  ),
})
  .describe('Details on adjustments Amazon Inspector made to the CVSS score for a finding.')
  .configure({ ref: 'CvssScoreAdjustment' })

export type CvssScoreAdjustment = typeof CvssScoreAdjustmentSchema.infer

export const CvssScoreAdjustmentListSchema = type(CvssScoreAdjustmentSchema)
  .array()
  .configure({ ref: 'CvssScoreAdjustmentList' })

export type CvssScoreAdjustmentList = typeof CvssScoreAdjustmentListSchema.infer

export const CvssScoreDetailsSchema = type({
  'adjustments?': type(CvssScoreAdjustmentListSchema).and(
    type('unknown').describe(
      'An object that contains details about adjustment Amazon Inspector made to the CVSS score.',
    ),
  ),
  'score?': type(ScoreSchema).and(type('unknown').describe('The CVSS score.')),
  'scoreSource?': type(SourceSchema).and(
    type('unknown').describe('The source for the CVSS score.'),
  ),
  'scoringVector?': type(ScoringVectorSchema).and(
    type('unknown').describe('The vector for the CVSS score.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The CVSS version used in scoring.'),
  ),
})
  .describe('Information about the CVSS score.')
  .configure({ ref: 'CvssScoreDetails' })

export type CvssScoreDetails = typeof CvssScoreDetailsSchema.infer

export const ScoreDetailsSchema = type({
  'cvss?': type(CvssScoreDetailsSchema).and(
    type('unknown').describe(
      'An object that contains details about the CVSS score given to a finding.',
    ),
  ),
})
  .describe('Information about the Amazon Inspector score given to a finding.')
  .configure({ ref: 'ScoreDetails' })

export type ScoreDetails = typeof ScoreDetailsSchema.infer

export const StatusSchema = type('string').configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const TitleSchema = type('string').configure({ ref: 'Title' })

export type Title = typeof TitleSchema.infer

export const EnhancedImageScanFindingSchema = type({
  'awsAccountId?': type(RegistryIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID associated with the image.'),
  ),
  'description?': type(FindingDescriptionSchema).and(
    type('unknown').describe('The description of the finding.'),
  ),
  'findingArn?': type(FindingArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the finding.'),
  ),
  'firstObservedAt?': type(DateSchema).and(
    type('unknown').describe('The date and time that the finding was first observed.'),
  ),
  'lastObservedAt?': type(DateSchema).and(
    type('unknown').describe('The date and time that the finding was last observed.'),
  ),
  'packageVulnerabilityDetails?': type(PackageVulnerabilityDetailsSchema).and(
    type('unknown').describe(
      'An object that contains the details of a package vulnerability finding.',
    ),
  ),
  'remediation?': type(RemediationSchema).and(
    type('unknown').describe(
      'An object that contains the details about how to remediate a finding.',
    ),
  ),
  'resources?': type(ResourceListSchema).and(
    type('unknown').describe('Contains information on the resources involved in a finding.'),
  ),
  'score?': type(ScoreSchema).and(
    type('unknown').describe('The Amazon Inspector score given to the finding.'),
  ),
  'scoreDetails?': type(ScoreDetailsSchema).and(
    type('unknown').describe('An object that contains details of the Amazon Inspector score.'),
  ),
  'severity?': type(SeveritySchema).and(type('unknown').describe('The severity of the finding.')),
  'status?': type(StatusSchema).and(type('unknown').describe('The status of the finding.')),
  'title?': type(TitleSchema).and(type('unknown').describe('The title of the finding.')),
  'type?': type(TypeSchema).and(type('unknown').describe('The type of the finding.')),
  'updatedAt?': type(DateSchema).and(
    type('unknown').describe('The date and time the finding was last updated at.'),
  ),
})
  .describe(
    'The details of an enhanced image scan. This is returned when enhanced scanning is enabled for your private registry.',
  )
  .configure({ ref: 'EnhancedImageScanFinding' })

export type EnhancedImageScanFinding = typeof EnhancedImageScanFindingSchema.infer

export const EnhancedImageScanFindingListSchema = type(EnhancedImageScanFindingSchema)
  .array()
  .configure({ ref: 'EnhancedImageScanFindingList' })

export type EnhancedImageScanFindingList = typeof EnhancedImageScanFindingListSchema.infer

export const ImageScanFindingsSchema = type({
  'imageScanCompletedAt?': type(ScanTimestampSchema).and(
    type('unknown').describe('The time of the last completed image scan.'),
  ),
  'vulnerabilitySourceUpdatedAt?': type(VulnerabilitySourceUpdateTimestampSchema).and(
    type('unknown').describe('The time when the vulnerability data was last scanned.'),
  ),
  'findingSeverityCounts?': type(FindingSeverityCountsSchema).and(
    type('unknown').describe('The image vulnerability counts, sorted by severity.'),
  ),
  'findings?': type(ImageScanFindingListSchema).and(
    type('unknown').describe('The findings from the image scan.'),
  ),
  'enhancedFindings?': type(EnhancedImageScanFindingListSchema).and(
    type('unknown').describe('Details about the enhanced scan findings from Amazon Inspector.'),
  ),
})
  .describe('The details of an image scan.')
  .configure({ ref: 'ImageScanFindings' })

export type ImageScanFindings = typeof ImageScanFindingsSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const DescribeImageScanFindingsResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'imageId?': ImageIdentifierSchema,
  'imageScanStatus?': type(ImageScanStatusSchema).and(
    type('unknown').describe('The current state of the scan.'),
  ),
  'imageScanFindings?': type(ImageScanFindingsSchema).and(
    type('unknown').describe('The information contained in the image scan findings.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeImageScanFindings</code> request. When the results of a <code>DescribeImageScanFindings</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'DescribeImageScanFindingsResponse' })

export type DescribeImageScanFindingsResponse = typeof DescribeImageScanFindingsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeImageScanFindingsRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe the image scan findings for. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The repository for the image for which to describe the scan findings.',
    ),
  ),
  imageId: ImageIdentifierSchema,
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value returned from a previous paginated <code>DescribeImageScanFindings</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of image scan results returned by <code>DescribeImageScanFindings</code> in paginated output. When this parameter is used, <code>DescribeImageScanFindings</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeImageScanFindings</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeImageScanFindings</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
    ),
  ),
}).configure({ ref: 'DescribeImageScanFindingsRequest' })

export type DescribeImageScanFindingsRequest = typeof DescribeImageScanFindingsRequestSchema.infer

export const ScanNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ScanNotFoundException',
})

export type ScanNotFoundException = typeof ScanNotFoundExceptionSchema.infer

export const ImageTagListSchema = type(ImageTagSchema).array().configure({ ref: 'ImageTagList' })

export type ImageTagList = typeof ImageTagListSchema.infer

export const ImageSizeInBytesSchema = type('number.integer').configure({ ref: 'ImageSizeInBytes' })

export type ImageSizeInBytes = typeof ImageSizeInBytesSchema.infer

export const PushTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'PushTimestamp' })

export type PushTimestamp = typeof PushTimestampSchema.infer

export const ImageScanFindingsSummarySchema = type({
  'imageScanCompletedAt?': type(ScanTimestampSchema).and(
    type('unknown').describe('The time of the last completed image scan.'),
  ),
  'vulnerabilitySourceUpdatedAt?': type(VulnerabilitySourceUpdateTimestampSchema).and(
    type('unknown').describe('The time when the vulnerability data was last scanned.'),
  ),
  'findingSeverityCounts?': type(FindingSeverityCountsSchema).and(
    type('unknown').describe('The image vulnerability counts, sorted by severity.'),
  ),
})
  .describe('A summary of the last completed image scan.')
  .configure({ ref: 'ImageScanFindingsSummary' })

export type ImageScanFindingsSummary = typeof ImageScanFindingsSummarySchema.infer

export const RecordedPullTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'RecordedPullTimestamp' })

export type RecordedPullTimestamp = typeof RecordedPullTimestampSchema.infer

export const ImageDetailSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry to which this image belongs.',
    ),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to which this image belongs.'),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image manifest.'),
  ),
  'imageTags?': type(ImageTagListSchema).and(
    type('unknown').describe('The list of tags associated with this image.'),
  ),
  'imageSizeInBytes?': type(ImageSizeInBytesSchema).and(
    type('unknown').describe(
      '<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this will be the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it may return a larger image size than the image sizes returned by <a>DescribeImages</a>.</p> </note>',
    ),
  ),
  'imagePushedAt?': type(PushTimestampSchema).and(
    type('unknown').describe(
      'The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository. ',
    ),
  ),
  'imageScanStatus?': type(ImageScanStatusSchema).and(
    type('unknown').describe('The current state of the scan.'),
  ),
  'imageScanFindingsSummary?': type(ImageScanFindingsSummarySchema).and(
    type('unknown').describe('A summary of the last completed image scan.'),
  ),
  'imageManifestMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The media type of the image manifest.'),
  ),
  'artifactMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The artifact media type of the image.'),
  ),
  'lastRecordedPullTime?': type(RecordedPullTimestampSchema).and(
    type('unknown').describe(
      '<p>The date and time, expressed in standard JavaScript date format, when Amazon ECR recorded the last image pull.</p> <note> <p>Amazon ECR refreshes the last image pull timestamp at least once every 24 hours. For example, if you pull an image once a day then the <code>lastRecordedPullTime</code> timestamp will indicate the exact time that the image was last pulled. However, if you pull an image once an hour, because Amazon ECR refreshes the <code>lastRecordedPullTime</code> timestamp at least once every 24 hours, the result may not be the exact time that the image was last pulled.</p> </note>',
    ),
  ),
})
  .describe('An object that describes an image returned by a <a>DescribeImages</a> operation.')
  .configure({ ref: 'ImageDetail' })

export type ImageDetail = typeof ImageDetailSchema.infer

export const ImageDetailListSchema = type(ImageDetailSchema)
  .array()
  .configure({ ref: 'ImageDetailList' })

export type ImageDetailList = typeof ImageDetailListSchema.infer

export const DescribeImagesResponseSchema = type({
  'imageDetails?': type(ImageDetailListSchema).and(
    type('unknown').describe(
      'A list of <a>ImageDetail</a> objects that contain data about the image.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'DescribeImagesResponse' })

export type DescribeImagesResponse = typeof DescribeImagesResponseSchema.infer

export const TagStatusSchema = type("'TAGGED' | 'UNTAGGED' | 'ANY'").configure({ ref: 'TagStatus' })

export type TagStatus = typeof TagStatusSchema.infer

export const DescribeImagesFilterSchema = type({
  'tagStatus?': type(TagStatusSchema).and(
    type('unknown').describe(
      'The tag status with which to filter your <a>DescribeImages</a> results. You can filter results based on whether they are <code>TAGGED</code> or <code>UNTAGGED</code>.',
    ),
  ),
})
  .describe('An object representing a filter on a <a>DescribeImages</a> operation.')
  .configure({ ref: 'DescribeImagesFilter' })

export type DescribeImagesFilter = typeof DescribeImagesFilterSchema.infer

export const DescribeImagesRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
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
      'The <code>nextToken</code> value returned from a previous paginated <code>DescribeImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return. This option cannot be used when you specify images with <code>imageIds</code>.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of repository results returned by <code>DescribeImages</code> in paginated output. When this parameter is used, <code>DescribeImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. This option cannot be used when you specify images with <code>imageIds</code>.',
    ),
  ),
  'filter?': type(DescribeImagesFilterSchema).and(
    type('unknown').describe(
      'The filter key and value with which to filter your <code>DescribeImages</code> results.',
    ),
  ),
}).configure({ ref: 'DescribeImagesRequest' })

export type DescribeImagesRequest = typeof DescribeImagesRequestSchema.infer

export const PullThroughCacheRuleSchema = type({
  'ecrRepositoryPrefix?': type(PullThroughCacheRuleRepositoryPrefixSchema).and(
    type('unknown').describe(
      'The Amazon ECR repository prefix associated with the pull through cache rule.',
    ),
  ),
  'upstreamRegistryUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The upstream registry URL associated with the pull through cache rule.',
    ),
  ),
  'createdAt?': type(CreationTimestampSchema).and(
    type('unknown').describe('The date and time the pull through cache was created.'),
  ),
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry the pull through cache rule is associated with.',
    ),
  ),
})
  .describe('The details of a pull through cache rule.')
  .configure({ ref: 'PullThroughCacheRule' })

export type PullThroughCacheRule = typeof PullThroughCacheRuleSchema.infer

export const PullThroughCacheRuleListSchema = type(PullThroughCacheRuleSchema)
  .array()
  .configure({ ref: 'PullThroughCacheRuleList' })

export type PullThroughCacheRuleList = typeof PullThroughCacheRuleListSchema.infer

export const DescribePullThroughCacheRulesResponseSchema = type({
  'pullThroughCacheRules?': type(PullThroughCacheRuleListSchema).and(
    type('unknown').describe('The details of the pull through cache rules.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribePullThroughCacheRulesRequest</code> request. When the results of a <code>DescribePullThroughCacheRulesRequest</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'DescribePullThroughCacheRulesResponse' })

export type DescribePullThroughCacheRulesResponse =
  typeof DescribePullThroughCacheRulesResponseSchema.infer

export const PullThroughCacheRuleRepositoryPrefixListSchema = type(
  type(PullThroughCacheRuleRepositoryPrefixSchema).array(),
)
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'PullThroughCacheRuleRepositoryPrefixList' })

export type PullThroughCacheRuleRepositoryPrefixList =
  typeof PullThroughCacheRuleRepositoryPrefixListSchema.infer

export const DescribePullThroughCacheRulesRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  'ecrRepositoryPrefixes?': type(PullThroughCacheRuleRepositoryPrefixListSchema).and(
    type('unknown').describe(
      'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value returned from a previous paginated <code>DescribePullThroughCacheRulesRequest</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of pull through cache rules returned by <code>DescribePullThroughCacheRulesRequest</code> in paginated output. When this parameter is used, <code>DescribePullThroughCacheRulesRequest</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribePullThroughCacheRulesRequest</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribePullThroughCacheRulesRequest</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
    ),
  ),
}).configure({ ref: 'DescribePullThroughCacheRulesRequest' })

export type DescribePullThroughCacheRulesRequest =
  typeof DescribePullThroughCacheRulesRequestSchema.infer

export const ReplicationDestinationSchema = type({
  region: type(RegionSchema).and(type('unknown').describe('The Region to replicate to.')),
  registryId: type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the Amazon ECR private registry to replicate to. When configuring cross-Region replication within your own registry, specify your own account ID.',
    ),
  ),
})
  .describe('An array of objects representing the destination for a replication rule.')
  .configure({ ref: 'ReplicationDestination' })

export type ReplicationDestination = typeof ReplicationDestinationSchema.infer

export const ReplicationDestinationListSchema = type(type(ReplicationDestinationSchema).array())
  .and(type('0 <= unknown[] <= 25'))
  .configure({ ref: 'ReplicationDestinationList' })

export type ReplicationDestinationList = typeof ReplicationDestinationListSchema.infer

export const RepositoryFilterValueSchema = type('string')
  .and(/^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'RepositoryFilterValue' })

export type RepositoryFilterValue = typeof RepositoryFilterValueSchema.infer

export const RepositoryFilterTypeSchema = type("'PREFIX_MATCH'").configure({
  ref: 'RepositoryFilterType',
})

export type RepositoryFilterType = typeof RepositoryFilterTypeSchema.infer

export const RepositoryFilterSchema = type({
  filter: type(RepositoryFilterValueSchema).and(
    type('unknown').describe(
      'The repository filter details. When the <code>PREFIX_MATCH</code> filter type is specified, this value is required and should be the repository name prefix to configure replication for.',
    ),
  ),
  filterType: type(RepositoryFilterTypeSchema).and(
    type('unknown').describe(
      'The repository filter type. The only supported value is <code>PREFIX_MATCH</code>, which is a repository name prefix specified with the <code>filter</code> parameter.',
    ),
  ),
})
  .describe(
    'The filter settings used with image replication. Specifying a repository filter to a replication rule provides a method for controlling which repositories in a private registry are replicated. If no repository filter is specified, all images in the repository are replicated.',
  )
  .configure({ ref: 'RepositoryFilter' })

export type RepositoryFilter = typeof RepositoryFilterSchema.infer

export const RepositoryFilterListSchema = type(type(RepositoryFilterSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'RepositoryFilterList' })

export type RepositoryFilterList = typeof RepositoryFilterListSchema.infer

export const ReplicationRuleSchema = type({
  destinations: type(ReplicationDestinationListSchema).and(
    type('unknown').describe(
      'An array of objects representing the destination for a replication rule.',
    ),
  ),
  'repositoryFilters?': type(RepositoryFilterListSchema).and(
    type('unknown').describe(
      'An array of objects representing the filters for a replication rule. Specifying a repository filter for a replication rule provides a method for controlling which repositories in a private registry are replicated.',
    ),
  ),
})
  .describe(
    'An array of objects representing the replication destinations and repository filters for a replication configuration.',
  )
  .configure({ ref: 'ReplicationRule' })

export type ReplicationRule = typeof ReplicationRuleSchema.infer

export const ReplicationRuleListSchema = type(type(ReplicationRuleSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'ReplicationRuleList' })

export type ReplicationRuleList = typeof ReplicationRuleListSchema.infer

export const ReplicationConfigurationSchema = type({
  rules: type(ReplicationRuleListSchema).and(
    type('unknown').describe(
      'An array of objects representing the replication destinations and repository filters for a replication configuration.',
    ),
  ),
})
  .describe('The replication configuration for a registry.')
  .configure({ ref: 'ReplicationConfiguration' })

export type ReplicationConfiguration = typeof ReplicationConfigurationSchema.infer

export const DescribeRegistryResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(type('unknown').describe('The ID of the registry.')),
  'replicationConfiguration?': type(ReplicationConfigurationSchema).and(
    type('unknown').describe('The replication configuration for the registry.'),
  ),
}).configure({ ref: 'DescribeRegistryResponse' })

export type DescribeRegistryResponse = typeof DescribeRegistryResponseSchema.infer

export const DescribeRegistryRequestSchema = type({}).configure({ ref: 'DescribeRegistryRequest' })

export type DescribeRegistryRequest = typeof DescribeRegistryRequestSchema.infer

export const RepositoryListSchema = type(RepositorySchema)
  .array()
  .configure({ ref: 'RepositoryList' })

export type RepositoryList = typeof RepositoryListSchema.infer

export const DescribeRepositoriesResponseSchema = type({
  'repositories?': type(RepositoryListSchema).and(
    type('unknown').describe('A list of repository objects corresponding to valid repositories.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeRepositories</code> request. When the results of a <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'DescribeRepositoriesResponse' })

export type DescribeRepositoriesResponse = typeof DescribeRepositoriesResponseSchema.infer

export const RepositoryNameListSchema = type(type(RepositoryNameSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'RepositoryNameList' })

export type RepositoryNameList = typeof RepositoryNameListSchema.infer

export const DescribeRepositoriesRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  'repositoryNames?': type(RepositoryNameListSchema).and(
    type('unknown').describe(
      'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return. This option cannot be used when you specify repositories with <code>repositoryNames</code>.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of repository results returned by <code>DescribeRepositories</code> in paginated output. When this parameter is used, <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeRepositories</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>DescribeRepositories</code> returns up to 100 results and a <code>nextToken</code> value, if applicable. This option cannot be used when you specify repositories with <code>repositoryNames</code>.',
    ),
  ),
}).configure({ ref: 'DescribeRepositoriesRequest' })

export type DescribeRepositoriesRequest = typeof DescribeRepositoriesRequestSchema.infer

export const Base64Schema = type('string').and(/^\S+$/).configure({ ref: 'Base64' })

export type Base64 = typeof Base64Schema.infer

export const ExpirationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ExpirationTimestamp' })

export type ExpirationTimestamp = typeof ExpirationTimestampSchema.infer

export const ProxyEndpointSchema = type('string').configure({ ref: 'ProxyEndpoint' })

export type ProxyEndpoint = typeof ProxyEndpointSchema.infer

export const AuthorizationDataSchema = type({
  'authorizationToken?': type(Base64Schema).and(
    type('unknown').describe(
      'A base64-encoded string that contains authorization data for the specified Amazon ECR registry. When the string is decoded, it is presented in the format <code>user:password</code> for private registry authentication using <code>docker login</code>.',
    ),
  ),
  'expiresAt?': type(ExpirationTimestampSchema).and(
    type('unknown').describe(
      'The Unix time in seconds and milliseconds when the authorization token expires. Authorization tokens are valid for 12 hours.',
    ),
  ),
  'proxyEndpoint?': type(ProxyEndpointSchema).and(
    type('unknown').describe(
      'The registry URL to use for this authorization token in a <code>docker login</code> command. The Amazon ECR registry URL format is <code>https://aws_account_id.dkr.ecr.region.amazonaws.com</code>. For example, <code>https://012345678910.dkr.ecr.us-east-1.amazonaws.com</code>.. ',
    ),
  ),
})
  .describe('An object representing authorization data for an Amazon ECR registry.')
  .configure({ ref: 'AuthorizationData' })

export type AuthorizationData = typeof AuthorizationDataSchema.infer

export const AuthorizationDataListSchema = type(AuthorizationDataSchema)
  .array()
  .configure({ ref: 'AuthorizationDataList' })

export type AuthorizationDataList = typeof AuthorizationDataListSchema.infer

export const GetAuthorizationTokenResponseSchema = type({
  'authorizationData?': type(AuthorizationDataListSchema).and(
    type('unknown').describe(
      'A list of authorization token data objects that correspond to the <code>registryIds</code> values in the request.',
    ),
  ),
}).configure({ ref: 'GetAuthorizationTokenResponse' })

export type GetAuthorizationTokenResponse = typeof GetAuthorizationTokenResponseSchema.infer

export const GetAuthorizationTokenRegistryIdListSchema = type(type(RegistryIdSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'GetAuthorizationTokenRegistryIdList' })

export type GetAuthorizationTokenRegistryIdList =
  typeof GetAuthorizationTokenRegistryIdListSchema.infer

export const GetAuthorizationTokenRequestSchema = type({
  'registryIds?': type(GetAuthorizationTokenRegistryIdListSchema).and(
    type('unknown').describe(
      "A list of Amazon Web Services account IDs that are associated with the registries for which to get AuthorizationData objects. If you do not specify a registry, the default registry is assumed.This field is deprecated. The returned authorization token can be used to access any Amazon ECR registry that the IAM principal has access to, specifying a registry ID doesn't change the permissions scope of the authorization token.",
    ),
  ),
}).configure({ ref: 'GetAuthorizationTokenRequest' })

export type GetAuthorizationTokenRequest = typeof GetAuthorizationTokenRequestSchema.infer

export const GetDownloadUrlForLayerResponseSchema = type({
  'downloadUrl?': type(UrlSchema).and(
    type('unknown').describe('The pre-signed Amazon S3 download URL for the requested layer.'),
  ),
  'layerDigest?': type(LayerDigestSchema).and(
    type('unknown').describe('The digest of the image layer to download.'),
  ),
}).configure({ ref: 'GetDownloadUrlForLayerResponse' })

export type GetDownloadUrlForLayerResponse = typeof GetDownloadUrlForLayerResponseSchema.infer

export const GetDownloadUrlForLayerRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the image layer to download. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that is associated with the image layer to download.',
    ),
  ),
  layerDigest: type(LayerDigestSchema).and(
    type('unknown').describe('The digest of the image layer to download.'),
  ),
}).configure({ ref: 'GetDownloadUrlForLayerRequest' })

export type GetDownloadUrlForLayerRequest = typeof GetDownloadUrlForLayerRequestSchema.infer

export const LayersNotFoundExceptionSchema = type('unknown').configure({
  ref: 'LayersNotFoundException',
})

export type LayersNotFoundException = typeof LayersNotFoundExceptionSchema.infer

export const LayerInaccessibleExceptionSchema = type('unknown').configure({
  ref: 'LayerInaccessibleException',
})

export type LayerInaccessibleException = typeof LayerInaccessibleExceptionSchema.infer

export const GetLifecyclePolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'lifecyclePolicyText?': type(LifecyclePolicyTextSchema).and(
    type('unknown').describe('The JSON lifecycle policy text.'),
  ),
  'lastEvaluatedAt?': type(EvaluationTimestampSchema).and(
    type('unknown').describe('The time stamp of the last time that the lifecycle policy was run.'),
  ),
}).configure({ ref: 'GetLifecyclePolicyResponse' })

export type GetLifecyclePolicyResponse = typeof GetLifecyclePolicyResponseSchema.infer

export const GetLifecyclePolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository.'),
  ),
}).configure({ ref: 'GetLifecyclePolicyRequest' })

export type GetLifecyclePolicyRequest = typeof GetLifecyclePolicyRequestSchema.infer

export const LifecyclePolicyPreviewStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETE' | 'EXPIRED' | 'FAILED'",
).configure({ ref: 'LifecyclePolicyPreviewStatus' })

export type LifecyclePolicyPreviewStatus = typeof LifecyclePolicyPreviewStatusSchema.infer

export const ImageActionTypeSchema = type("'EXPIRE'").configure({ ref: 'ImageActionType' })

export type ImageActionType = typeof ImageActionTypeSchema.infer

export const LifecyclePolicyRuleActionSchema = type({
  'type?': type(ImageActionTypeSchema).and(
    type('unknown').describe('The type of action to be taken.'),
  ),
})
  .describe('The type of action to be taken.')
  .configure({ ref: 'LifecyclePolicyRuleAction' })

export type LifecyclePolicyRuleAction = typeof LifecyclePolicyRuleActionSchema.infer

export const LifecyclePolicyRulePrioritySchema = type('number.integer >= 1').configure({
  ref: 'LifecyclePolicyRulePriority',
})

export type LifecyclePolicyRulePriority = typeof LifecyclePolicyRulePrioritySchema.infer

export const LifecyclePolicyPreviewResultSchema = type({
  'imageTags?': type(ImageTagListSchema).and(
    type('unknown').describe('The list of tags associated with this image.'),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe('The <code>sha256</code> digest of the image manifest.'),
  ),
  'imagePushedAt?': type(PushTimestampSchema).and(
    type('unknown').describe(
      'The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository.',
    ),
  ),
  'action?': type(LifecyclePolicyRuleActionSchema).and(
    type('unknown').describe('The type of action to be taken.'),
  ),
  'appliedRulePriority?': type(LifecyclePolicyRulePrioritySchema).and(
    type('unknown').describe('The priority of the applied rule.'),
  ),
})
  .describe('The result of the lifecycle policy preview.')
  .configure({ ref: 'LifecyclePolicyPreviewResult' })

export type LifecyclePolicyPreviewResult = typeof LifecyclePolicyPreviewResultSchema.infer

export const LifecyclePolicyPreviewResultListSchema = type(LifecyclePolicyPreviewResultSchema)
  .array()
  .configure({ ref: 'LifecyclePolicyPreviewResultList' })

export type LifecyclePolicyPreviewResultList = typeof LifecyclePolicyPreviewResultListSchema.infer

export const ImageCountSchema = type('number.integer >= 0').configure({ ref: 'ImageCount' })

export type ImageCount = typeof ImageCountSchema.infer

export const LifecyclePolicyPreviewSummarySchema = type({
  'expiringImageTotalCount?': type(ImageCountSchema).and(
    type('unknown').describe('The number of expiring images.'),
  ),
})
  .describe('The summary of the lifecycle policy preview request.')
  .configure({ ref: 'LifecyclePolicyPreviewSummary' })

export type LifecyclePolicyPreviewSummary = typeof LifecyclePolicyPreviewSummarySchema.infer

export const GetLifecyclePolicyPreviewResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'lifecyclePolicyText?': type(LifecyclePolicyTextSchema).and(
    type('unknown').describe('The JSON lifecycle policy text.'),
  ),
  'status?': type(LifecyclePolicyPreviewStatusSchema).and(
    type('unknown').describe('The status of the lifecycle policy preview request.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>GetLifecyclePolicyPreview</code> request. When the results of a <code>GetLifecyclePolicyPreview</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
  'previewResults?': type(LifecyclePolicyPreviewResultListSchema).and(
    type('unknown').describe('The results of the lifecycle policy preview request.'),
  ),
  'summary?': type(LifecyclePolicyPreviewSummarySchema).and(
    type('unknown').describe('The list of images that is returned as a result of the action.'),
  ),
}).configure({ ref: 'GetLifecyclePolicyPreviewResponse' })

export type GetLifecyclePolicyPreviewResponse = typeof GetLifecyclePolicyPreviewResponseSchema.infer

export const LifecyclePreviewMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'LifecyclePreviewMaxResults' })

export type LifecyclePreviewMaxResults = typeof LifecyclePreviewMaxResultsSchema.infer

export const LifecyclePolicyPreviewFilterSchema = type({
  'tagStatus?': type(TagStatusSchema).and(type('unknown').describe('The tag status of the image.')),
})
  .describe('The filter for the lifecycle policy preview.')
  .configure({ ref: 'LifecyclePolicyPreviewFilter' })

export type LifecyclePolicyPreviewFilter = typeof LifecyclePolicyPreviewFilterSchema.infer

export const GetLifecyclePolicyPreviewRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository.'),
  ),
  'imageIds?': type(ImageIdentifierListSchema).and(
    type('unknown').describe('The list of imageIDs to be included.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value returned from a previous paginated&#x2028; <code>GetLifecyclePolicyPreviewRequest</code> request where <code>maxResults</code> was used and the&#x2028; results exceeded the value of that parameter. Pagination continues from the end of the&#x2028; previous results that returned the <code>nextToken</code> value. This value is&#x2028; <code>null</code> when there are no more results to return. This option cannot be used when you specify images with <code>imageIds</code>.',
    ),
  ),
  'maxResults?': type(LifecyclePreviewMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of repository results returned by <code>GetLifecyclePolicyPreviewRequest</code> in&#x2028; paginated output. When this parameter is used, <code>GetLifecyclePolicyPreviewRequest</code> only returns&#x2028; <code>maxResults</code> results in a single page along with a <code>nextToken</code>&#x2028; response element. The remaining results of the initial request can be seen by sending&#x2028; another <code>GetLifecyclePolicyPreviewRequest</code> request with the returned <code>nextToken</code>&#x2028; value. This value can be between 1 and 1000. If this&#x2028; parameter is not used, then <code>GetLifecyclePolicyPreviewRequest</code> returns up to&#x2028; 100 results and a <code>nextToken</code> value, if&#x2028; applicable. This option cannot be used when you specify images with <code>imageIds</code>.',
    ),
  ),
  'filter?': type(LifecyclePolicyPreviewFilterSchema).and(
    type('unknown').describe(
      'An optional parameter that filters results based on image tag status and all tags, if tagged.',
    ),
  ),
}).configure({ ref: 'GetLifecyclePolicyPreviewRequest' })

export type GetLifecyclePolicyPreviewRequest = typeof GetLifecyclePolicyPreviewRequestSchema.infer

export const LifecyclePolicyPreviewNotFoundExceptionSchema = type('unknown').configure({
  ref: 'LifecyclePolicyPreviewNotFoundException',
})

export type LifecyclePolicyPreviewNotFoundException =
  typeof LifecyclePolicyPreviewNotFoundExceptionSchema.infer

export const GetRegistryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(type('unknown').describe('The ID of the registry.')),
  'policyText?': type(RegistryPolicyTextSchema).and(
    type('unknown').describe('The JSON text of the permissions policy for a registry.'),
  ),
}).configure({ ref: 'GetRegistryPolicyResponse' })

export type GetRegistryPolicyResponse = typeof GetRegistryPolicyResponseSchema.infer

export const GetRegistryPolicyRequestSchema = type({}).configure({
  ref: 'GetRegistryPolicyRequest',
})

export type GetRegistryPolicyRequest = typeof GetRegistryPolicyRequestSchema.infer

export const ScanTypeSchema = type("'BASIC' | 'ENHANCED'").configure({ ref: 'ScanType' })

export type ScanType = typeof ScanTypeSchema.infer

export const RegistryScanningRuleSchema = type({
  scanFrequency: type(ScanFrequencySchema).and(
    type('unknown').describe(
      'The frequency that scans are performed at for a private registry. When the <code>ENHANCED</code> scan type is specified, the supported scan frequencies are <code>CONTINUOUS_SCAN</code> and <code>SCAN_ON_PUSH</code>. When the <code>BASIC</code> scan type is specified, the <code>SCAN_ON_PUSH</code> and <code>MANUAL</code> scan frequencies are supported.',
    ),
  ),
  repositoryFilters: type(ScanningRepositoryFilterListSchema).and(
    type('unknown').describe(
      'The repository filters associated with the scanning configuration for a private registry.',
    ),
  ),
})
  .describe('The details of a scanning rule for a private registry.')
  .configure({ ref: 'RegistryScanningRule' })

export type RegistryScanningRule = typeof RegistryScanningRuleSchema.infer

export const RegistryScanningRuleListSchema = type(type(RegistryScanningRuleSchema).array())
  .and(type('0 <= unknown[] <= 2'))
  .configure({ ref: 'RegistryScanningRuleList' })

export type RegistryScanningRuleList = typeof RegistryScanningRuleListSchema.infer

export const RegistryScanningConfigurationSchema = type({
  'scanType?': type(ScanTypeSchema).and(
    type('unknown').describe('The type of scanning configured for the registry.'),
  ),
  'rules?': type(RegistryScanningRuleListSchema).and(
    type('unknown').describe('The scanning rules associated with the registry.'),
  ),
})
  .describe('The scanning configuration for a private registry.')
  .configure({ ref: 'RegistryScanningConfiguration' })

export type RegistryScanningConfiguration = typeof RegistryScanningConfigurationSchema.infer

export const GetRegistryScanningConfigurationResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(type('unknown').describe('The ID of the registry.')),
  'scanningConfiguration?': type(RegistryScanningConfigurationSchema).and(
    type('unknown').describe('The scanning configuration for the registry.'),
  ),
}).configure({ ref: 'GetRegistryScanningConfigurationResponse' })

export type GetRegistryScanningConfigurationResponse =
  typeof GetRegistryScanningConfigurationResponseSchema.infer

export const GetRegistryScanningConfigurationRequestSchema = type({}).configure({
  ref: 'GetRegistryScanningConfigurationRequest',
})

export type GetRegistryScanningConfigurationRequest =
  typeof GetRegistryScanningConfigurationRequestSchema.infer

export const GetRepositoryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'policyText?': type(RepositoryPolicyTextSchema).and(
    type('unknown').describe('The JSON repository policy text associated with the repository.'),
  ),
}).configure({ ref: 'GetRepositoryPolicyResponse' })

export type GetRepositoryPolicyResponse = typeof GetRepositoryPolicyResponseSchema.infer

export const GetRepositoryPolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository with the policy to retrieve.'),
  ),
}).configure({ ref: 'GetRepositoryPolicyRequest' })

export type GetRepositoryPolicyRequest = typeof GetRepositoryPolicyRequestSchema.infer

export const PartSizeSchema = type('number.integer >= 0').configure({ ref: 'PartSize' })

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
}).configure({ ref: 'InitiateLayerUploadResponse' })

export type InitiateLayerUploadResponse = typeof InitiateLayerUploadResponseSchema.infer

export const InitiateLayerUploadRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry to which you intend to upload layers. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to which you intend to upload layers.'),
  ),
}).configure({ ref: 'InitiateLayerUploadRequest' })

export type InitiateLayerUploadRequest = typeof InitiateLayerUploadRequestSchema.infer

export const ListImagesResponseSchema = type({
  'imageIds?': type(ImageIdentifierListSchema).and(
    type('unknown').describe('The list of image IDs for the requested repository.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListImages</code> request. When the results of a <code>ListImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'ListImagesResponse' })

export type ListImagesResponse = typeof ListImagesResponseSchema.infer

export const ListImagesFilterSchema = type({
  'tagStatus?': type(TagStatusSchema).and(
    type('unknown').describe(
      'The tag status with which to filter your <a>ListImages</a> results. You can filter results based on whether they are <code>TAGGED</code> or <code>UNTAGGED</code>.',
    ),
  ),
})
  .describe('An object representing a filter on a <a>ListImages</a> operation.')
  .configure({ ref: 'ListImagesFilter' })

export type ListImagesFilter = typeof ListImagesFilterSchema.infer

export const ListImagesRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository in which to list images. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository with image IDs to be listed.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The <code>nextToken</code> value returned from a previous paginated <code>ListImages</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of image results returned by <code>ListImages</code> in paginated output. When this parameter is used, <code>ListImages</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListImages</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListImages</code> returns up to 100 results and a <code>nextToken</code> value, if applicable.',
    ),
  ),
  'filter?': type(ListImagesFilterSchema).and(
    type('unknown').describe(
      'The filter key and value with which to filter your <code>ListImages</code> results.',
    ),
  ),
}).configure({ ref: 'ListImagesRequest' })

export type ListImagesRequest = typeof ListImagesRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagListSchema).and(type('unknown').describe('The tags for the resource.')),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the only supported resource is an Amazon ECR repository.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutImageResponseSchema = type({
  'image?': type(ImageSchema).and(type('unknown').describe('Details of the image uploaded.')),
}).configure({ ref: 'PutImageResponse' })

export type PutImageResponse = typeof PutImageResponseSchema.infer

export const PutImageRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository in which to put the image. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository in which to put the image.'),
  ),
  imageManifest: type(ImageManifestSchema).and(
    type('unknown').describe('The image manifest corresponding to the image to be uploaded.'),
  ),
  'imageManifestMediaType?': type(MediaTypeSchema).and(
    type('unknown').describe(
      'The media type of the image manifest. If you push an image manifest that does not contain the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code> in the request.',
    ),
  ),
  'imageTag?': type(ImageTagSchema).and(
    type('unknown').describe(
      'The tag to associate with the image. This parameter is required for images that use the Docker Image Manifest V2 Schema 2 or Open Container Initiative (OCI) formats.',
    ),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe('The image digest of the image manifest corresponding to the image.'),
  ),
}).configure({ ref: 'PutImageRequest' })

export type PutImageRequest = typeof PutImageRequestSchema.infer

export const ImageAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ImageAlreadyExistsException',
})

export type ImageAlreadyExistsException = typeof ImageAlreadyExistsExceptionSchema.infer

export const ReferencedImagesNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ReferencedImagesNotFoundException',
})

export type ReferencedImagesNotFoundException = typeof ReferencedImagesNotFoundExceptionSchema.infer

export const ImageTagAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ImageTagAlreadyExistsException',
})

export type ImageTagAlreadyExistsException = typeof ImageTagAlreadyExistsExceptionSchema.infer

export const ImageDigestDoesNotMatchExceptionSchema = type('unknown').configure({
  ref: 'ImageDigestDoesNotMatchException',
})

export type ImageDigestDoesNotMatchException = typeof ImageDigestDoesNotMatchExceptionSchema.infer

export const PutImageScanningConfigurationResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'imageScanningConfiguration?': type(ImageScanningConfigurationSchema).and(
    type('unknown').describe('The image scanning configuration setting for the repository.'),
  ),
}).configure({ ref: 'PutImageScanningConfigurationResponse' })

export type PutImageScanningConfigurationResponse =
  typeof PutImageScanningConfigurationResponseSchema.infer

export const PutImageScanningConfigurationRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository in which to update the image scanning configuration setting. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository in which to update the image scanning configuration setting.',
    ),
  ),
  imageScanningConfiguration: type(ImageScanningConfigurationSchema).and(
    type('unknown').describe(
      'The image scanning configuration for the repository. This setting determines whether images are scanned for known vulnerabilities after being pushed to the repository.',
    ),
  ),
}).configure({ ref: 'PutImageScanningConfigurationRequest' })

export type PutImageScanningConfigurationRequest =
  typeof PutImageScanningConfigurationRequestSchema.infer

export const PutImageTagMutabilityResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'imageTagMutability?': type(ImageTagMutabilitySchema).and(
    type('unknown').describe('The image tag mutability setting for the repository.'),
  ),
}).configure({ ref: 'PutImageTagMutabilityResponse' })

export type PutImageTagMutabilityResponse = typeof PutImageTagMutabilityResponseSchema.infer

export const PutImageTagMutabilityRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository in which to update the image tag mutability settings. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository in which to update the image tag mutability settings.',
    ),
  ),
  imageTagMutability: type(ImageTagMutabilitySchema).and(
    type('unknown').describe(
      'The tag mutability setting for the repository. If <code>MUTABLE</code> is specified, image tags can be overwritten. If <code>IMMUTABLE</code> is specified, all image tags within the repository will be immutable which will prevent them from being overwritten.',
    ),
  ),
}).configure({ ref: 'PutImageTagMutabilityRequest' })

export type PutImageTagMutabilityRequest = typeof PutImageTagMutabilityRequestSchema.infer

export const PutLifecyclePolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'lifecyclePolicyText?': type(LifecyclePolicyTextSchema).and(
    type('unknown').describe('The JSON repository policy text.'),
  ),
}).configure({ ref: 'PutLifecyclePolicyResponse' })

export type PutLifecyclePolicyResponse = typeof PutLifecyclePolicyResponseSchema.infer

export const PutLifecyclePolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository. If you do&#x2028; not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to receive the policy.'),
  ),
  lifecyclePolicyText: type(LifecyclePolicyTextSchema).and(
    type('unknown').describe('The JSON repository policy text to apply to the repository.'),
  ),
}).configure({ ref: 'PutLifecyclePolicyRequest' })

export type PutLifecyclePolicyRequest = typeof PutLifecyclePolicyRequestSchema.infer

export const PutRegistryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(type('unknown').describe('The registry ID.')),
  'policyText?': type(RegistryPolicyTextSchema).and(
    type('unknown').describe('The JSON policy text for your registry.'),
  ),
}).configure({ ref: 'PutRegistryPolicyResponse' })

export type PutRegistryPolicyResponse = typeof PutRegistryPolicyResponseSchema.infer

export const PutRegistryPolicyRequestSchema = type({
  policyText: type(RegistryPolicyTextSchema).and(
    type('unknown').describe(
      'The JSON policy text to apply to your registry. The policy text follows the same format as IAM policy text. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html">Registry permissions</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    ),
  ),
}).configure({ ref: 'PutRegistryPolicyRequest' })

export type PutRegistryPolicyRequest = typeof PutRegistryPolicyRequestSchema.infer

export const PutRegistryScanningConfigurationResponseSchema = type({
  'registryScanningConfiguration?': type(RegistryScanningConfigurationSchema).and(
    type('unknown').describe('The scanning configuration for your registry.'),
  ),
}).configure({ ref: 'PutRegistryScanningConfigurationResponse' })

export type PutRegistryScanningConfigurationResponse =
  typeof PutRegistryScanningConfigurationResponseSchema.infer

export const PutRegistryScanningConfigurationRequestSchema = type({
  'scanType?': type(ScanTypeSchema).and(
    type('unknown').describe(
      '<p>The scanning type to set for the registry.</p> <p>When a registry scanning configuration is not defined, by default the <code>BASIC</code> scan type is used. When basic scanning is used, you may specify filters to determine which individual repositories, or all repositories, are scanned when new images are pushed to those repositories. Alternatively, you can do manual scans of images with basic scanning.</p> <p>When the <code>ENHANCED</code> scan type is set, Amazon Inspector provides automated vulnerability scanning. You may choose between continuous scanning or scan on push and you may specify filters to determine which individual repositories, or all repositories, are scanned.</p>',
    ),
  ),
  'rules?': type(RegistryScanningRuleListSchema).and(
    type('unknown').describe(
      'The scanning rules to use for the registry. A scanning rule is used to determine which repository filters are used and at what frequency scanning will occur.',
    ),
  ),
}).configure({ ref: 'PutRegistryScanningConfigurationRequest' })

export type PutRegistryScanningConfigurationRequest =
  typeof PutRegistryScanningConfigurationRequestSchema.infer

export const PutReplicationConfigurationResponseSchema = type({
  'replicationConfiguration?': type(ReplicationConfigurationSchema).and(
    type('unknown').describe('The contents of the replication configuration for the registry.'),
  ),
}).configure({ ref: 'PutReplicationConfigurationResponse' })

export type PutReplicationConfigurationResponse =
  typeof PutReplicationConfigurationResponseSchema.infer

export const PutReplicationConfigurationRequestSchema = type({
  replicationConfiguration: type(ReplicationConfigurationSchema).and(
    type('unknown').describe(
      'An object representing the replication configuration for a registry.',
    ),
  ),
}).configure({ ref: 'PutReplicationConfigurationRequest' })

export type PutReplicationConfigurationRequest =
  typeof PutReplicationConfigurationRequestSchema.infer

export const SetRepositoryPolicyResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'policyText?': type(RepositoryPolicyTextSchema).and(
    type('unknown').describe('The JSON repository policy text applied to the repository.'),
  ),
}).configure({ ref: 'SetRepositoryPolicyResponse' })

export type SetRepositoryPolicyResponse = typeof SetRepositoryPolicyResponseSchema.infer

export const SetRepositoryPolicyRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to receive the policy.'),
  ),
  policyText: type(RepositoryPolicyTextSchema).and(
    type('unknown').describe(
      'The JSON repository policy text to apply to the repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html">Amazon ECR repository policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    ),
  ),
  'force?': type(ForceFlagSchema).and(
    type('unknown').describe(
      'If the policy you are attempting to set on a repository policy would prevent you from setting another policy in the future, you must force the <a>SetRepositoryPolicy</a> operation. This is intended to prevent accidental repository lock outs.',
    ),
  ),
}).configure({ ref: 'SetRepositoryPolicyRequest' })

export type SetRepositoryPolicyRequest = typeof SetRepositoryPolicyRequestSchema.infer

export const StartImageScanResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'imageId?': ImageIdentifierSchema,
  'imageScanStatus?': type(ImageScanStatusSchema).and(
    type('unknown').describe('The current state of the scan.'),
  ),
}).configure({ ref: 'StartImageScanResponse' })

export type StartImageScanResponse = typeof StartImageScanResponseSchema.infer

export const StartImageScanRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository in which to start an image scan request. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the images to scan.'),
  ),
  imageId: ImageIdentifierSchema,
}).configure({ ref: 'StartImageScanRequest' })

export type StartImageScanRequest = typeof StartImageScanRequestSchema.infer

export const UnsupportedImageTypeExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedImageTypeException',
})

export type UnsupportedImageTypeException = typeof UnsupportedImageTypeExceptionSchema.infer

export const StartLifecyclePolicyPreviewResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'lifecyclePolicyText?': type(LifecyclePolicyTextSchema).and(
    type('unknown').describe('The JSON repository policy text.'),
  ),
  'status?': type(LifecyclePolicyPreviewStatusSchema).and(
    type('unknown').describe('The status of the lifecycle policy preview request.'),
  ),
}).configure({ ref: 'StartLifecyclePolicyPreviewResponse' })

export type StartLifecyclePolicyPreviewResponse =
  typeof StartLifecyclePolicyPreviewResponseSchema.infer

export const StartLifecyclePolicyPreviewRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to be evaluated.'),
  ),
  'lifecyclePolicyText?': type(LifecyclePolicyTextSchema).and(
    type('unknown').describe(
      'The policy to be evaluated against. If you do not specify a policy, the current policy for the repository is used.',
    ),
  ),
}).configure({ ref: 'StartLifecyclePolicyPreviewRequest' })

export type StartLifecyclePolicyPreviewRequest =
  typeof StartLifecyclePolicyPreviewRequestSchema.infer

export const LifecyclePolicyPreviewInProgressExceptionSchema = type('unknown').configure({
  ref: 'LifecyclePolicyPreviewInProgressException',
})

export type LifecyclePolicyPreviewInProgressException =
  typeof LifecyclePolicyPreviewInProgressExceptionSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the the resource to which to add tags. Currently, the only supported resource is an Amazon ECR repository.',
    ),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource from which to remove tags. Currently, the only supported resource is an Amazon ECR repository.',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The keys of the tags to be removed.'),
  ),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UploadLayerPartResponseSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe('The registry ID associated with the request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name associated with the request.'),
  ),
  'uploadId?': type(UploadIdSchema).and(
    type('unknown').describe('The upload ID associated with the request.'),
  ),
  'lastByteReceived?': type(PartSizeSchema).and(
    type('unknown').describe('The integer value of the last byte received in the request.'),
  ),
}).configure({ ref: 'UploadLayerPartResponse' })

export type UploadLayerPartResponse = typeof UploadLayerPartResponseSchema.infer

export const LayerPartBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 20971520 || ctx.mustBe('at most 20971520 characters'))
  .configure({ ref: 'LayerPartBlob' })

export type LayerPartBlob = typeof LayerPartBlobSchema.infer

export const UploadLayerPartRequestSchema = type({
  'registryId?': type(RegistryIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the registry to which you are uploading layer parts. If you do not specify a registry, the default registry is assumed.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to which you are uploading layer parts.'),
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
}).configure({ ref: 'UploadLayerPartRequest' })

export type UploadLayerPartRequest = typeof UploadLayerPartRequestSchema.infer

export const InvalidLayerPartExceptionSchema = type('unknown').configure({
  ref: 'InvalidLayerPartException',
})

export type InvalidLayerPartException = typeof InvalidLayerPartExceptionSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
