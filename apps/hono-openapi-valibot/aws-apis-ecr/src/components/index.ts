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
    v.description('An object representing an Amazon ECR image layer.'),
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
            'A list of image layer objects corresponding to the image layer references in the request.',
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

export const RegistryIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]{12}/)),
  v.metadata({ ref: 'RegistryId' }),
)

export type RegistryId = v.InferOutput<typeof RegistryIdSchema>

export const RepositoryNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*/),
    v.minCodePoints(2),
    v.maxCodePoints(256),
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
          v.pipe(v.any(), v.description('The tag used for the image.')),
        ]),
      }),
    ),
    v.description(
      'An object with identifying information for an image in an Amazon ECR repository.',
    ),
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
  v.pipe(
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
              imageDigest:
                'sha256:examplee6d1e504117a17000003d3753086354a38375961f2e665416ef4b1b2f',
              imageTag: 'precise',
            },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'BatchDeleteImageResponse' }),
)

export type BatchDeleteImageResponse = v.InferOutput<typeof BatchDeleteImageResponseSchema>

export const BatchDeleteImageRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchDeleteImageRequest' }),
)

export type BatchDeleteImageRequest = v.InferOutput<typeof BatchDeleteImageRequestSchema>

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
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ImageListSchema = v.pipe(v.array(ImageSchema), v.metadata({ ref: 'ImageList' }))

export type ImageList = v.InferOutput<typeof ImageListSchema>

export const BatchGetImageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchGetImageResponse' }),
)

export type BatchGetImageResponse = v.InferOutput<typeof BatchGetImageResponseSchema>

export const MediaTypeListSchema = v.pipe(
  v.pipe(v.array(MediaTypeSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'MediaTypeList' }),
)

export type MediaTypeList = v.InferOutput<typeof MediaTypeListSchema>

export const BatchGetImageRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BatchGetImageRequest' }),
)

export type BatchGetImageRequest = v.InferOutput<typeof BatchGetImageRequestSchema>

export const ArnSchema = v.pipe(v.string(), v.metadata({ ref: 'Arn' }))

export type Arn = v.InferOutput<typeof ArnSchema>

export const ScanOnPushFlagSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ScanOnPushFlag' }))

export type ScanOnPushFlag = v.InferOutput<typeof ScanOnPushFlagSchema>

export const ScanFrequencySchema = v.pipe(
  v.picklist(['SCAN_ON_PUSH', 'CONTINUOUS_SCAN', 'MANUAL']),
  v.metadata({ ref: 'ScanFrequency' }),
)

export type ScanFrequency = v.InferOutput<typeof ScanFrequencySchema>

export const ScanningRepositoryFilterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-z0-9*](?:[._\-\/a-z0-9*]?[a-z0-9*]+)*$/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'ScanningRepositoryFilterValue' }),
)

export type ScanningRepositoryFilterValue = v.InferOutput<
  typeof ScanningRepositoryFilterValueSchema
>

export const ScanningRepositoryFilterTypeSchema = v.pipe(
  v.literal('WILDCARD'),
  v.metadata({ ref: 'ScanningRepositoryFilterType' }),
)

export type ScanningRepositoryFilterType = v.InferOutput<typeof ScanningRepositoryFilterTypeSchema>

export const ScanningRepositoryFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ScanningRepositoryFilter' }),
)

export type ScanningRepositoryFilter = v.InferOutput<typeof ScanningRepositoryFilterSchema>

export const ScanningRepositoryFilterListSchema = v.pipe(
  v.pipe(v.array(ScanningRepositoryFilterSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ScanningRepositoryFilterList' }),
)

export type ScanningRepositoryFilterList = v.InferOutput<typeof ScanningRepositoryFilterListSchema>

export const RepositoryScanningConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RepositoryScanningConfiguration' }),
)

export type RepositoryScanningConfiguration = v.InferOutput<
  typeof RepositoryScanningConfigurationSchema
>

export const RepositoryScanningConfigurationListSchema = v.pipe(
  v.array(RepositoryScanningConfigurationSchema),
  v.metadata({ ref: 'RepositoryScanningConfigurationList' }),
)

export type RepositoryScanningConfigurationList = v.InferOutput<
  typeof RepositoryScanningConfigurationListSchema
>

export const ScanningConfigurationFailureCodeSchema = v.pipe(
  v.literal('REPOSITORY_NOT_FOUND'),
  v.metadata({ ref: 'ScanningConfigurationFailureCode' }),
)

export type ScanningConfigurationFailureCode = v.InferOutput<
  typeof ScanningConfigurationFailureCodeSchema
>

export const ScanningConfigurationFailureReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ScanningConfigurationFailureReason' }),
)

export type ScanningConfigurationFailureReason = v.InferOutput<
  typeof ScanningConfigurationFailureReasonSchema
>

export const RepositoryScanningConfigurationFailureSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RepositoryScanningConfigurationFailure' }),
)

export type RepositoryScanningConfigurationFailure = v.InferOutput<
  typeof RepositoryScanningConfigurationFailureSchema
>

export const RepositoryScanningConfigurationFailureListSchema = v.pipe(
  v.array(RepositoryScanningConfigurationFailureSchema),
  v.metadata({ ref: 'RepositoryScanningConfigurationFailureList' }),
)

export type RepositoryScanningConfigurationFailureList = v.InferOutput<
  typeof RepositoryScanningConfigurationFailureListSchema
>

export const BatchGetRepositoryScanningConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      scanningConfigurations: v.intersect([
        RepositoryScanningConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description('The scanning configuration for the requested repositories.'),
        ),
      ]),
      failures: v.intersect([
        RepositoryScanningConfigurationFailureListSchema,
        v.pipe(v.any(), v.description('Any failures associated with the call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetRepositoryScanningConfigurationResponse' }),
)

export type BatchGetRepositoryScanningConfigurationResponse = v.InferOutput<
  typeof BatchGetRepositoryScanningConfigurationResponseSchema
>

export const ScanningConfigurationRepositoryNameListSchema = v.pipe(
  v.pipe(v.array(RepositoryNameSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ScanningConfigurationRepositoryNameList' }),
)

export type ScanningConfigurationRepositoryNameList = v.InferOutput<
  typeof ScanningConfigurationRepositoryNameListSchema
>

export const BatchGetRepositoryScanningConfigurationRequestSchema = v.pipe(
  v.object({
    repositoryNames: v.intersect([
      ScanningConfigurationRepositoryNameListSchema,
      v.pipe(
        v.any(),
        v.description('One or more repository names to get the scanning configuration for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetRepositoryScanningConfigurationRequest' }),
)

export type BatchGetRepositoryScanningConfigurationRequest = v.InferOutput<
  typeof BatchGetRepositoryScanningConfigurationRequestSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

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
      v.pipe(
        v.any(),
        v.description('The name of the repository to associate with the image layer.'),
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

export const KmsExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'KmsException' }))

export type KmsException = v.InferOutput<typeof KmsExceptionSchema>

export const PullThroughCacheRuleRepositoryPrefixSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-z0-9]+(?:[._-][a-z0-9]+)*/),
    v.minCodePoints(2),
    v.maxCodePoints(20),
  ),
  v.metadata({ ref: 'PullThroughCacheRuleRepositoryPrefix' }),
)

export type PullThroughCacheRuleRepositoryPrefix = v.InferOutput<
  typeof PullThroughCacheRuleRepositoryPrefixSchema
>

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

export const CreatePullThroughCacheRuleResponseSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'CreatePullThroughCacheRuleResponse' }),
)

export type CreatePullThroughCacheRuleResponse = v.InferOutput<
  typeof CreatePullThroughCacheRuleResponseSchema
>

export const CreatePullThroughCacheRuleRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreatePullThroughCacheRuleRequest' }),
)

export type CreatePullThroughCacheRuleRequest = v.InferOutput<
  typeof CreatePullThroughCacheRuleRequestSchema
>

export const PullThroughCacheRuleAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PullThroughCacheRuleAlreadyExistsException' }),
)

export type PullThroughCacheRuleAlreadyExistsException = v.InferOutput<
  typeof PullThroughCacheRuleAlreadyExistsExceptionSchema
>

export const UnsupportedUpstreamRegistryExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedUpstreamRegistryException' }),
)

export type UnsupportedUpstreamRegistryException = v.InferOutput<
  typeof UnsupportedUpstreamRegistryExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ImageTagMutabilitySchema = v.pipe(
  v.picklist(['MUTABLE', 'IMMUTABLE']),
  v.metadata({ ref: 'ImageTagMutability' }),
)

export type ImageTagMutability = v.InferOutput<typeof ImageTagMutabilitySchema>

export const ImageScanningConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ImageScanningConfiguration' }),
)

export type ImageScanningConfiguration = v.InferOutput<typeof ImageScanningConfigurationSchema>

export const EncryptionTypeSchema = v.pipe(
  v.picklist(['AES256', 'KMS']),
  v.metadata({ ref: 'EncryptionType' }),
)

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const KmsKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'KmsKey' }),
)

export type KmsKey = v.InferOutput<typeof KmsKeySchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EncryptionConfiguration' }),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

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
  ),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const CreateRepositoryResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateRepositoryResponse' }),
)

export type CreateRepositoryResponse = v.InferOutput<typeof CreateRepositoryResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.metadata({ ref: 'TagKey' }))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.metadata({ ref: 'TagValue' }))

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
            v.description('A <code>value</code> acts as a descriptor within a tag category (key).'),
          ),
        ]),
      }),
    ),
    v.description(
      'The metadata to apply to a resource to help you categorize and organize them. Each tag consists of a key and a value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateRepositoryRequestSchema = v.pipe(
  v.object({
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

export const LifecyclePolicyTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(100), v.maxCodePoints(30720)),
  v.metadata({ ref: 'LifecyclePolicyText' }),
)

export type LifecyclePolicyText = v.InferOutput<typeof LifecyclePolicyTextSchema>

export const EvaluationTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'EvaluationTimestamp' }),
)

export type EvaluationTimestamp = v.InferOutput<typeof EvaluationTimestampSchema>

export const DeleteLifecyclePolicyResponseSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'DeleteLifecyclePolicyResponse' }),
)

export type DeleteLifecyclePolicyResponse = v.InferOutput<
  typeof DeleteLifecyclePolicyResponseSchema
>

export const DeleteLifecyclePolicyRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeleteLifecyclePolicyRequest' }),
)

export type DeleteLifecyclePolicyRequest = v.InferOutput<typeof DeleteLifecyclePolicyRequestSchema>

export const LifecyclePolicyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LifecyclePolicyNotFoundException' }),
)

export type LifecyclePolicyNotFoundException = v.InferOutput<
  typeof LifecyclePolicyNotFoundExceptionSchema
>

export const DeletePullThroughCacheRuleResponseSchema = v.pipe(
  v.partial(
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
        v.pipe(
          v.any(),
          v.description('The timestamp associated with the pull through cache rule.'),
        ),
      ]),
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description('The registry ID associated with the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeletePullThroughCacheRuleResponse' }),
)

export type DeletePullThroughCacheRuleResponse = v.InferOutput<
  typeof DeletePullThroughCacheRuleResponseSchema
>

export const DeletePullThroughCacheRuleRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeletePullThroughCacheRuleRequest' }),
)

export type DeletePullThroughCacheRuleRequest = v.InferOutput<
  typeof DeletePullThroughCacheRuleRequestSchema
>

export const PullThroughCacheRuleNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PullThroughCacheRuleNotFoundException' }),
)

export type PullThroughCacheRuleNotFoundException = v.InferOutput<
  typeof PullThroughCacheRuleNotFoundExceptionSchema
>

export const RegistryPolicyTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10240)),
  v.metadata({ ref: 'RegistryPolicyText' }),
)

export type RegistryPolicyText = v.InferOutput<typeof RegistryPolicyTextSchema>

export const DeleteRegistryPolicyResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeleteRegistryPolicyResponse' }),
)

export type DeleteRegistryPolicyResponse = v.InferOutput<typeof DeleteRegistryPolicyResponseSchema>

export const DeleteRegistryPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRegistryPolicyRequest' }),
)

export type DeleteRegistryPolicyRequest = v.InferOutput<typeof DeleteRegistryPolicyRequestSchema>

export const RegistryPolicyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RegistryPolicyNotFoundException' }),
)

export type RegistryPolicyNotFoundException = v.InferOutput<
  typeof RegistryPolicyNotFoundExceptionSchema
>

export const DeleteRepositoryResponseSchema = v.pipe(
  v.pipe(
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
  v.pipe(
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

export const RegionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-z-]{2,25}/), v.minCodePoints(2), v.maxCodePoints(25)),
  v.metadata({ ref: 'Region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const ReplicationStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'COMPLETE', 'FAILED']),
  v.metadata({ ref: 'ReplicationStatus' }),
)

export type ReplicationStatus = v.InferOutput<typeof ReplicationStatusSchema>

export const ReplicationErrorSchema = v.pipe(v.string(), v.metadata({ ref: 'ReplicationError' }))

export type ReplicationError = v.InferOutput<typeof ReplicationErrorSchema>

export const ImageReplicationStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ImageReplicationStatus' }),
)

export type ImageReplicationStatus = v.InferOutput<typeof ImageReplicationStatusSchema>

export const ImageReplicationStatusListSchema = v.pipe(
  v.array(ImageReplicationStatusSchema),
  v.metadata({ ref: 'ImageReplicationStatusList' }),
)

export type ImageReplicationStatusList = v.InferOutput<typeof ImageReplicationStatusListSchema>

export const DescribeImageReplicationStatusResponseSchema = v.pipe(
  v.partial(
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
          v.description(
            'The replication status details for the images in the specified repository.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImageReplicationStatusResponse' }),
)

export type DescribeImageReplicationStatusResponse = v.InferOutput<
  typeof DescribeImageReplicationStatusResponseSchema
>

export const DescribeImageReplicationStatusRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeImageReplicationStatusRequest' }),
)

export type DescribeImageReplicationStatusRequest = v.InferOutput<
  typeof DescribeImageReplicationStatusRequestSchema
>

export const ImageNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImageNotFoundException' }),
)

export type ImageNotFoundException = v.InferOutput<typeof ImageNotFoundExceptionSchema>

export const ScanStatusSchema = v.pipe(
  v.picklist([
    'IN_PROGRESS',
    'COMPLETE',
    'FAILED',
    'UNSUPPORTED_IMAGE',
    'ACTIVE',
    'PENDING',
    'SCAN_ELIGIBILITY_EXPIRED',
    'FINDINGS_UNAVAILABLE',
  ]),
  v.metadata({ ref: 'ScanStatus' }),
)

export type ScanStatus = v.InferOutput<typeof ScanStatusSchema>

export const ScanStatusDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ScanStatusDescription' }),
)

export type ScanStatusDescription = v.InferOutput<typeof ScanStatusDescriptionSchema>

export const ImageScanStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ImageScanStatus' }),
)

export type ImageScanStatus = v.InferOutput<typeof ImageScanStatusSchema>

export const ScanTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ScanTimestamp' }),
)

export type ScanTimestamp = v.InferOutput<typeof ScanTimestampSchema>

export const VulnerabilitySourceUpdateTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'VulnerabilitySourceUpdateTimestamp' }),
)

export type VulnerabilitySourceUpdateTimestamp = v.InferOutput<
  typeof VulnerabilitySourceUpdateTimestampSchema
>

export const SeverityCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'SeverityCount' }),
)

export type SeverityCount = v.InferOutput<typeof SeverityCountSchema>

export const FindingSeverityCountsSchema = v.pipe(
  v.record(v.string(), SeverityCountSchema),
  v.metadata({ ref: 'FindingSeverityCounts' }),
)

export type FindingSeverityCounts = v.InferOutput<typeof FindingSeverityCountsSchema>

export const FindingNameSchema = v.pipe(v.string(), v.metadata({ ref: 'FindingName' }))

export type FindingName = v.InferOutput<typeof FindingNameSchema>

export const FindingDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'FindingDescription' }),
)

export type FindingDescription = v.InferOutput<typeof FindingDescriptionSchema>

export const FindingSeveritySchema = v.pipe(
  v.picklist(['INFORMATIONAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL', 'UNDEFINED']),
  v.metadata({ ref: 'FindingSeverity' }),
)

export type FindingSeverity = v.InferOutput<typeof FindingSeveritySchema>

export const AttributeKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'AttributeKey' }),
)

export type AttributeKey = v.InferOutput<typeof AttributeKeySchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributeListSchema = v.pipe(
  v.pipe(v.array(AttributeSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'AttributeList' }),
)

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const ImageScanFindingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ImageScanFinding' }),
)

export type ImageScanFinding = v.InferOutput<typeof ImageScanFindingSchema>

export const ImageScanFindingListSchema = v.pipe(
  v.array(ImageScanFindingSchema),
  v.metadata({ ref: 'ImageScanFindingList' }),
)

export type ImageScanFindingList = v.InferOutput<typeof ImageScanFindingListSchema>

export const FindingArnSchema = v.pipe(v.string(), v.metadata({ ref: 'FindingArn' }))

export type FindingArn = v.InferOutput<typeof FindingArnSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const BaseScoreSchema = v.pipe(v.number(), v.metadata({ ref: 'BaseScore' }))

export type BaseScore = v.InferOutput<typeof BaseScoreSchema>

export const ScoringVectorSchema = v.pipe(v.string(), v.metadata({ ref: 'ScoringVector' }))

export type ScoringVector = v.InferOutput<typeof ScoringVectorSchema>

export const SourceSchema = v.pipe(v.string(), v.metadata({ ref: 'Source' }))

export type Source = v.InferOutput<typeof SourceSchema>

export const VersionSchema = v.pipe(v.string(), v.metadata({ ref: 'Version' }))

export type Version = v.InferOutput<typeof VersionSchema>

export const CvssScoreSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CvssScore' }),
)

export type CvssScore = v.InferOutput<typeof CvssScoreSchema>

export const CvssScoreListSchema = v.pipe(
  v.array(CvssScoreSchema),
  v.metadata({ ref: 'CvssScoreList' }),
)

export type CvssScoreList = v.InferOutput<typeof CvssScoreListSchema>

export const ReferenceUrlsListSchema = v.pipe(
  v.array(UrlSchema),
  v.metadata({ ref: 'ReferenceUrlsList' }),
)

export type ReferenceUrlsList = v.InferOutput<typeof ReferenceUrlsListSchema>

export const RelatedVulnerabilitySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RelatedVulnerability' }),
)

export type RelatedVulnerability = v.InferOutput<typeof RelatedVulnerabilitySchema>

export const RelatedVulnerabilitiesListSchema = v.pipe(
  v.array(RelatedVulnerabilitySchema),
  v.metadata({ ref: 'RelatedVulnerabilitiesList' }),
)

export type RelatedVulnerabilitiesList = v.InferOutput<typeof RelatedVulnerabilitiesListSchema>

export const SeveritySchema = v.pipe(v.string(), v.metadata({ ref: 'Severity' }))

export type Severity = v.InferOutput<typeof SeveritySchema>

export const VulnerabilityIdSchema = v.pipe(v.string(), v.metadata({ ref: 'VulnerabilityId' }))

export type VulnerabilityId = v.InferOutput<typeof VulnerabilityIdSchema>

export const ArchSchema = v.pipe(v.string(), v.metadata({ ref: 'Arch' }))

export type Arch = v.InferOutput<typeof ArchSchema>

export const EpochSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Epoch' }))

export type Epoch = v.InferOutput<typeof EpochSchema>

export const FilePathSchema = v.pipe(v.string(), v.metadata({ ref: 'FilePath' }))

export type FilePath = v.InferOutput<typeof FilePathSchema>

export const VulnerablePackageNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'VulnerablePackageName' }),
)

export type VulnerablePackageName = v.InferOutput<typeof VulnerablePackageNameSchema>

export const PackageManagerSchema = v.pipe(v.string(), v.metadata({ ref: 'PackageManager' }))

export type PackageManager = v.InferOutput<typeof PackageManagerSchema>

export const ReleaseSchema = v.pipe(v.string(), v.metadata({ ref: 'Release' }))

export type Release = v.InferOutput<typeof ReleaseSchema>

export const SourceLayerHashSchema = v.pipe(v.string(), v.metadata({ ref: 'SourceLayerHash' }))

export type SourceLayerHash = v.InferOutput<typeof SourceLayerHashSchema>

export const VulnerablePackageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VulnerablePackage' }),
)

export type VulnerablePackage = v.InferOutput<typeof VulnerablePackageSchema>

export const VulnerablePackagesListSchema = v.pipe(
  v.array(VulnerablePackageSchema),
  v.metadata({ ref: 'VulnerablePackagesList' }),
)

export type VulnerablePackagesList = v.InferOutput<typeof VulnerablePackagesListSchema>

export const PackageVulnerabilityDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PackageVulnerabilityDetails' }),
)

export type PackageVulnerabilityDetails = v.InferOutput<typeof PackageVulnerabilityDetailsSchema>

export const RecommendationTextSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationText' }),
)

export type RecommendationText = v.InferOutput<typeof RecommendationTextSchema>

export const RecommendationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Recommendation' }),
)

export type Recommendation = v.InferOutput<typeof RecommendationSchema>

export const RemediationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Remediation' }),
)

export type Remediation = v.InferOutput<typeof RemediationSchema>

export const AuthorSchema = v.pipe(v.string(), v.metadata({ ref: 'Author' }))

export type Author = v.InferOutput<typeof AuthorSchema>

export const ImageTagsListSchema = v.pipe(
  v.array(ImageTagSchema),
  v.metadata({ ref: 'ImageTagsList' }),
)

export type ImageTagsList = v.InferOutput<typeof ImageTagsListSchema>

export const PlatformSchema = v.pipe(v.string(), v.metadata({ ref: 'Platform' }))

export type Platform = v.InferOutput<typeof PlatformSchema>

export const AwsEcrContainerImageDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AwsEcrContainerImageDetails' }),
)

export type AwsEcrContainerImageDetails = v.InferOutput<typeof AwsEcrContainerImageDetailsSchema>

export const ResourceDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ResourceDetails' }),
)

export type ResourceDetails = v.InferOutput<typeof ResourceDetailsSchema>

export const ResourceIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceId' }))

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const TagsSchema = v.pipe(v.record(v.string(), TagValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const TypeSchema = v.pipe(v.string(), v.metadata({ ref: 'Type' }))

export type Type = v.InferOutput<typeof TypeSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceListSchema = v.pipe(
  v.array(ResourceSchema),
  v.metadata({ ref: 'ResourceList' }),
)

export type ResourceList = v.InferOutput<typeof ResourceListSchema>

export const ScoreSchema = v.pipe(v.number(), v.metadata({ ref: 'Score' }))

export type Score = v.InferOutput<typeof ScoreSchema>

export const MetricSchema = v.pipe(v.string(), v.metadata({ ref: 'Metric' }))

export type Metric = v.InferOutput<typeof MetricSchema>

export const ReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'Reason' }))

export type Reason = v.InferOutput<typeof ReasonSchema>

export const CvssScoreAdjustmentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CvssScoreAdjustment' }),
)

export type CvssScoreAdjustment = v.InferOutput<typeof CvssScoreAdjustmentSchema>

export const CvssScoreAdjustmentListSchema = v.pipe(
  v.array(CvssScoreAdjustmentSchema),
  v.metadata({ ref: 'CvssScoreAdjustmentList' }),
)

export type CvssScoreAdjustmentList = v.InferOutput<typeof CvssScoreAdjustmentListSchema>

export const CvssScoreDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CvssScoreDetails' }),
)

export type CvssScoreDetails = v.InferOutput<typeof CvssScoreDetailsSchema>

export const ScoreDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cvss: v.intersect([
          CvssScoreDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that contains details about the CVSS score given to a finding.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the Amazon Inspector score given to a finding.'),
  ),
  v.metadata({ ref: 'ScoreDetails' }),
)

export type ScoreDetails = v.InferOutput<typeof ScoreDetailsSchema>

export const StatusSchema = v.pipe(v.string(), v.metadata({ ref: 'Status' }))

export type Status = v.InferOutput<typeof StatusSchema>

export const TitleSchema = v.pipe(v.string(), v.metadata({ ref: 'Title' }))

export type Title = v.InferOutput<typeof TitleSchema>

export const EnhancedImageScanFindingSchema = v.pipe(
  v.pipe(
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
            v.description(
              'An object that contains the details of a package vulnerability finding.',
            ),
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
  ),
  v.metadata({ ref: 'EnhancedImageScanFinding' }),
)

export type EnhancedImageScanFinding = v.InferOutput<typeof EnhancedImageScanFindingSchema>

export const EnhancedImageScanFindingListSchema = v.pipe(
  v.array(EnhancedImageScanFindingSchema),
  v.metadata({ ref: 'EnhancedImageScanFindingList' }),
)

export type EnhancedImageScanFindingList = v.InferOutput<typeof EnhancedImageScanFindingListSchema>

export const ImageScanFindingsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ImageScanFindings' }),
)

export type ImageScanFindings = v.InferOutput<typeof ImageScanFindingsSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeImageScanFindingsResponseSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeImageScanFindingsResponse' }),
)

export type DescribeImageScanFindingsResponse = v.InferOutput<
  typeof DescribeImageScanFindingsResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeImageScanFindingsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeImageScanFindingsRequest' }),
)

export type DescribeImageScanFindingsRequest = v.InferOutput<
  typeof DescribeImageScanFindingsRequestSchema
>

export const ScanNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ScanNotFoundException' }),
)

export type ScanNotFoundException = v.InferOutput<typeof ScanNotFoundExceptionSchema>

export const ImageTagListSchema = v.pipe(
  v.array(ImageTagSchema),
  v.metadata({ ref: 'ImageTagList' }),
)

export type ImageTagList = v.InferOutput<typeof ImageTagListSchema>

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

export const ImageScanFindingsSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ImageScanFindingsSummary' }),
)

export type ImageScanFindingsSummary = v.InferOutput<typeof ImageScanFindingsSummarySchema>

export const RecordedPullTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'RecordedPullTimestamp' }),
)

export type RecordedPullTimestamp = v.InferOutput<typeof RecordedPullTimestampSchema>

export const ImageDetailSchema = v.pipe(
  v.pipe(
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
    v.description(
      'An object that describes an image returned by a <a>DescribeImages</a> operation.',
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
            'The <code>nextToken</code> value to include in a future <code>DescribeImages</code> request. When the results of a <code>DescribeImages</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImagesResponse' }),
)

export type DescribeImagesResponse = v.InferOutput<typeof DescribeImagesResponseSchema>

export const TagStatusSchema = v.pipe(
  v.picklist(['TAGGED', 'UNTAGGED', 'ANY']),
  v.metadata({ ref: 'TagStatus' }),
)

export type TagStatus = v.InferOutput<typeof TagStatusSchema>

export const DescribeImagesFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeImagesFilter' }),
)

export type DescribeImagesFilter = v.InferOutput<typeof DescribeImagesFilterSchema>

export const DescribeImagesRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DescribeImagesRequest' }),
)

export type DescribeImagesRequest = v.InferOutput<typeof DescribeImagesRequestSchema>

export const PullThroughCacheRuleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PullThroughCacheRule' }),
)

export type PullThroughCacheRule = v.InferOutput<typeof PullThroughCacheRuleSchema>

export const PullThroughCacheRuleListSchema = v.pipe(
  v.array(PullThroughCacheRuleSchema),
  v.metadata({ ref: 'PullThroughCacheRuleList' }),
)

export type PullThroughCacheRuleList = v.InferOutput<typeof PullThroughCacheRuleListSchema>

export const DescribePullThroughCacheRulesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribePullThroughCacheRulesResponse' }),
)

export type DescribePullThroughCacheRulesResponse = v.InferOutput<
  typeof DescribePullThroughCacheRulesResponseSchema
>

export const PullThroughCacheRuleRepositoryPrefixListSchema = v.pipe(
  v.pipe(v.array(PullThroughCacheRuleRepositoryPrefixSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'PullThroughCacheRuleRepositoryPrefixList' }),
)

export type PullThroughCacheRuleRepositoryPrefixList = v.InferOutput<
  typeof PullThroughCacheRuleRepositoryPrefixListSchema
>

export const DescribePullThroughCacheRulesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribePullThroughCacheRulesRequest' }),
)

export type DescribePullThroughCacheRulesRequest = v.InferOutput<
  typeof DescribePullThroughCacheRulesRequestSchema
>

export const ReplicationDestinationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ReplicationDestination' }),
)

export type ReplicationDestination = v.InferOutput<typeof ReplicationDestinationSchema>

export const ReplicationDestinationListSchema = v.pipe(
  v.pipe(v.array(ReplicationDestinationSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'ReplicationDestinationList' }),
)

export type ReplicationDestinationList = v.InferOutput<typeof ReplicationDestinationListSchema>

export const RepositoryFilterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$/),
    v.minCodePoints(2),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'RepositoryFilterValue' }),
)

export type RepositoryFilterValue = v.InferOutput<typeof RepositoryFilterValueSchema>

export const RepositoryFilterTypeSchema = v.pipe(
  v.literal('PREFIX_MATCH'),
  v.metadata({ ref: 'RepositoryFilterType' }),
)

export type RepositoryFilterType = v.InferOutput<typeof RepositoryFilterTypeSchema>

export const RepositoryFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RepositoryFilter' }),
)

export type RepositoryFilter = v.InferOutput<typeof RepositoryFilterSchema>

export const RepositoryFilterListSchema = v.pipe(
  v.pipe(v.array(RepositoryFilterSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RepositoryFilterList' }),
)

export type RepositoryFilterList = v.InferOutput<typeof RepositoryFilterListSchema>

export const ReplicationRuleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ReplicationRule' }),
)

export type ReplicationRule = v.InferOutput<typeof ReplicationRuleSchema>

export const ReplicationRuleListSchema = v.pipe(
  v.pipe(v.array(ReplicationRuleSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'ReplicationRuleList' }),
)

export type ReplicationRuleList = v.InferOutput<typeof ReplicationRuleListSchema>

export const ReplicationConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ReplicationConfiguration' }),
)

export type ReplicationConfiguration = v.InferOutput<typeof ReplicationConfigurationSchema>

export const DescribeRegistryResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeRegistryResponse' }),
)

export type DescribeRegistryResponse = v.InferOutput<typeof DescribeRegistryResponseSchema>

export const DescribeRegistryRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRegistryRequest' }),
)

export type DescribeRegistryRequest = v.InferOutput<typeof DescribeRegistryRequestSchema>

export const RepositoryListSchema = v.pipe(
  v.array(RepositorySchema),
  v.metadata({ ref: 'RepositoryList' }),
)

export type RepositoryList = v.InferOutput<typeof RepositoryListSchema>

export const DescribeRepositoriesResponseSchema = v.pipe(
  v.pipe(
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

export const ProxyEndpointSchema = v.pipe(v.string(), v.metadata({ ref: 'ProxyEndpoint' }))

export type ProxyEndpoint = v.InferOutput<typeof ProxyEndpointSchema>

export const AuthorizationDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AuthorizationData' }),
)

export type AuthorizationData = v.InferOutput<typeof AuthorizationDataSchema>

export const AuthorizationDataListSchema = v.pipe(
  v.array(AuthorizationDataSchema),
  v.metadata({ ref: 'AuthorizationDataList' }),
)

export type AuthorizationDataList = v.InferOutput<typeof AuthorizationDataListSchema>

export const GetAuthorizationTokenResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetAuthorizationTokenResponse' }),
)

export type GetAuthorizationTokenResponse = v.InferOutput<
  typeof GetAuthorizationTokenResponseSchema
>

export const GetAuthorizationTokenRegistryIdListSchema = v.pipe(
  v.pipe(v.array(RegistryIdSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'GetAuthorizationTokenRegistryIdList' }),
)

export type GetAuthorizationTokenRegistryIdList = v.InferOutput<
  typeof GetAuthorizationTokenRegistryIdListSchema
>

export const GetAuthorizationTokenRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetAuthorizationTokenRequest' }),
)

export type GetAuthorizationTokenRequest = v.InferOutput<typeof GetAuthorizationTokenRequestSchema>

export const GetDownloadUrlForLayerResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetDownloadUrlForLayerResponse' }),
)

export type GetDownloadUrlForLayerResponse = v.InferOutput<
  typeof GetDownloadUrlForLayerResponseSchema
>

export const GetDownloadUrlForLayerRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetDownloadUrlForLayerRequest' }),
)

export type GetDownloadUrlForLayerRequest = v.InferOutput<
  typeof GetDownloadUrlForLayerRequestSchema
>

export const LayersNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LayersNotFoundException' }),
)

export type LayersNotFoundException = v.InferOutput<typeof LayersNotFoundExceptionSchema>

export const LayerInaccessibleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LayerInaccessibleException' }),
)

export type LayerInaccessibleException = v.InferOutput<typeof LayerInaccessibleExceptionSchema>

export const GetLifecyclePolicyResponseSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'GetLifecyclePolicyResponse' }),
)

export type GetLifecyclePolicyResponse = v.InferOutput<typeof GetLifecyclePolicyResponseSchema>

export const GetLifecyclePolicyRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetLifecyclePolicyRequest' }),
)

export type GetLifecyclePolicyRequest = v.InferOutput<typeof GetLifecyclePolicyRequestSchema>

export const LifecyclePolicyPreviewStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'COMPLETE', 'EXPIRED', 'FAILED']),
  v.metadata({ ref: 'LifecyclePolicyPreviewStatus' }),
)

export type LifecyclePolicyPreviewStatus = v.InferOutput<typeof LifecyclePolicyPreviewStatusSchema>

export const ImageActionTypeSchema = v.pipe(
  v.literal('EXPIRE'),
  v.metadata({ ref: 'ImageActionType' }),
)

export type ImageActionType = v.InferOutput<typeof ImageActionTypeSchema>

export const LifecyclePolicyRuleActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          ImageActionTypeSchema,
          v.pipe(v.any(), v.description('The type of action to be taken.')),
        ]),
      }),
    ),
    v.description('The type of action to be taken.'),
  ),
  v.metadata({ ref: 'LifecyclePolicyRuleAction' }),
)

export type LifecyclePolicyRuleAction = v.InferOutput<typeof LifecyclePolicyRuleActionSchema>

export const LifecyclePolicyRulePrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'LifecyclePolicyRulePriority' }),
)

export type LifecyclePolicyRulePriority = v.InferOutput<typeof LifecyclePolicyRulePrioritySchema>

export const LifecyclePolicyPreviewResultSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'LifecyclePolicyPreviewResult' }),
)

export type LifecyclePolicyPreviewResult = v.InferOutput<typeof LifecyclePolicyPreviewResultSchema>

export const LifecyclePolicyPreviewResultListSchema = v.pipe(
  v.array(LifecyclePolicyPreviewResultSchema),
  v.metadata({ ref: 'LifecyclePolicyPreviewResultList' }),
)

export type LifecyclePolicyPreviewResultList = v.InferOutput<
  typeof LifecyclePolicyPreviewResultListSchema
>

export const ImageCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ImageCount' }),
)

export type ImageCount = v.InferOutput<typeof ImageCountSchema>

export const LifecyclePolicyPreviewSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expiringImageTotalCount: v.intersect([
          ImageCountSchema,
          v.pipe(v.any(), v.description('The number of expiring images.')),
        ]),
      }),
    ),
    v.description('The summary of the lifecycle policy preview request.'),
  ),
  v.metadata({ ref: 'LifecyclePolicyPreviewSummary' }),
)

export type LifecyclePolicyPreviewSummary = v.InferOutput<
  typeof LifecyclePolicyPreviewSummarySchema
>

export const GetLifecyclePolicyPreviewResponseSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'GetLifecyclePolicyPreviewResponse' }),
)

export type GetLifecyclePolicyPreviewResponse = v.InferOutput<
  typeof GetLifecyclePolicyPreviewResponseSchema
>

export const LifecyclePreviewMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'LifecyclePreviewMaxResults' }),
)

export type LifecyclePreviewMaxResults = v.InferOutput<typeof LifecyclePreviewMaxResultsSchema>

export const LifecyclePolicyPreviewFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tagStatus: v.intersect([
          TagStatusSchema,
          v.pipe(v.any(), v.description('The tag status of the image.')),
        ]),
      }),
    ),
    v.description('The filter for the lifecycle policy preview.'),
  ),
  v.metadata({ ref: 'LifecyclePolicyPreviewFilter' }),
)

export type LifecyclePolicyPreviewFilter = v.InferOutput<typeof LifecyclePolicyPreviewFilterSchema>

export const GetLifecyclePolicyPreviewRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetLifecyclePolicyPreviewRequest' }),
)

export type GetLifecyclePolicyPreviewRequest = v.InferOutput<
  typeof GetLifecyclePolicyPreviewRequestSchema
>

export const LifecyclePolicyPreviewNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LifecyclePolicyPreviewNotFoundException' }),
)

export type LifecyclePolicyPreviewNotFoundException = v.InferOutput<
  typeof LifecyclePolicyPreviewNotFoundExceptionSchema
>

export const GetRegistryPolicyResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetRegistryPolicyResponse' }),
)

export type GetRegistryPolicyResponse = v.InferOutput<typeof GetRegistryPolicyResponseSchema>

export const GetRegistryPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRegistryPolicyRequest' }),
)

export type GetRegistryPolicyRequest = v.InferOutput<typeof GetRegistryPolicyRequestSchema>

export const ScanTypeSchema = v.pipe(
  v.picklist(['BASIC', 'ENHANCED']),
  v.metadata({ ref: 'ScanType' }),
)

export type ScanType = v.InferOutput<typeof ScanTypeSchema>

export const RegistryScanningRuleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RegistryScanningRule' }),
)

export type RegistryScanningRule = v.InferOutput<typeof RegistryScanningRuleSchema>

export const RegistryScanningRuleListSchema = v.pipe(
  v.pipe(v.array(RegistryScanningRuleSchema), v.minLength(0), v.maxLength(2)),
  v.metadata({ ref: 'RegistryScanningRuleList' }),
)

export type RegistryScanningRuleList = v.InferOutput<typeof RegistryScanningRuleListSchema>

export const RegistryScanningConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RegistryScanningConfiguration' }),
)

export type RegistryScanningConfiguration = v.InferOutput<
  typeof RegistryScanningConfigurationSchema
>

export const GetRegistryScanningConfigurationResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetRegistryScanningConfigurationResponse' }),
)

export type GetRegistryScanningConfigurationResponse = v.InferOutput<
  typeof GetRegistryScanningConfigurationResponseSchema
>

export const GetRegistryScanningConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRegistryScanningConfigurationRequest' }),
)

export type GetRegistryScanningConfigurationRequest = v.InferOutput<
  typeof GetRegistryScanningConfigurationRequestSchema
>

export const GetRepositoryPolicyResponseSchema = v.pipe(
  v.pipe(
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
            'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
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
  }),
  v.metadata({ ref: 'InitiateLayerUploadRequest' }),
)

export type InitiateLayerUploadRequest = v.InferOutput<typeof InitiateLayerUploadRequestSchema>

export const ListImagesResponseSchema = v.pipe(
  v.pipe(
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
              imageDigest:
                'sha256:764f63476bdff6d83a09ba2a818f0d35757063724a9ac3ba5019c56f74ebf42a',
              imageTag: 'precise',
            },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListImagesResponse' }),
)

export type ListImagesResponse = v.InferOutput<typeof ListImagesResponseSchema>

export const ListImagesFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListImagesFilter' }),
)

export type ListImagesFilter = v.InferOutput<typeof ListImagesFilterSchema>

export const ListImagesRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListImagesRequest' }),
)

export type ListImagesRequest = v.InferOutput<typeof ListImagesRequestSchema>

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
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the only supported resource is an Amazon ECR repository.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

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
      v.pipe(
        v.any(),
        v.description('The image manifest corresponding to the image to be uploaded.'),
      ),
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
  }),
  v.metadata({ ref: 'PutImageRequest' }),
)

export type PutImageRequest = v.InferOutput<typeof PutImageRequestSchema>

export const ImageAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImageAlreadyExistsException' }),
)

export type ImageAlreadyExistsException = v.InferOutput<typeof ImageAlreadyExistsExceptionSchema>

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

export const PutImageScanningConfigurationResponseSchema = v.pipe(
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
      imageScanningConfiguration: v.intersect([
        ImageScanningConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The image scanning configuration setting for the repository.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutImageScanningConfigurationResponse' }),
)

export type PutImageScanningConfigurationResponse = v.InferOutput<
  typeof PutImageScanningConfigurationResponseSchema
>

export const PutImageScanningConfigurationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutImageScanningConfigurationRequest' }),
)

export type PutImageScanningConfigurationRequest = v.InferOutput<
  typeof PutImageScanningConfigurationRequestSchema
>

export const PutImageTagMutabilityResponseSchema = v.pipe(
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
      imageTagMutability: v.intersect([
        ImageTagMutabilitySchema,
        v.pipe(v.any(), v.description('The image tag mutability setting for the repository.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutImageTagMutabilityResponse' }),
)

export type PutImageTagMutabilityResponse = v.InferOutput<
  typeof PutImageTagMutabilityResponseSchema
>

export const PutImageTagMutabilityRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutImageTagMutabilityRequest' }),
)

export type PutImageTagMutabilityRequest = v.InferOutput<typeof PutImageTagMutabilityRequestSchema>

export const PutLifecyclePolicyResponseSchema = v.pipe(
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
      lifecyclePolicyText: v.intersect([
        LifecyclePolicyTextSchema,
        v.pipe(v.any(), v.description('The JSON repository policy text.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutLifecyclePolicyResponse' }),
)

export type PutLifecyclePolicyResponse = v.InferOutput<typeof PutLifecyclePolicyResponseSchema>

export const PutLifecyclePolicyRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutLifecyclePolicyRequest' }),
)

export type PutLifecyclePolicyRequest = v.InferOutput<typeof PutLifecyclePolicyRequestSchema>

export const PutRegistryPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryId: v.intersect([
        RegistryIdSchema,
        v.pipe(v.any(), v.description('The registry ID.')),
      ]),
      policyText: v.intersect([
        RegistryPolicyTextSchema,
        v.pipe(v.any(), v.description('The JSON policy text for your registry.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutRegistryPolicyResponse' }),
)

export type PutRegistryPolicyResponse = v.InferOutput<typeof PutRegistryPolicyResponseSchema>

export const PutRegistryPolicyRequestSchema = v.pipe(
  v.object({
    policyText: v.intersect([
      RegistryPolicyTextSchema,
      v.pipe(
        v.any(),
        v.description(
          'The JSON policy text to apply to your registry. The policy text follows the same format as IAM policy text. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html">Registry permissions</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutRegistryPolicyRequest' }),
)

export type PutRegistryPolicyRequest = v.InferOutput<typeof PutRegistryPolicyRequestSchema>

export const PutRegistryScanningConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      registryScanningConfiguration: v.intersect([
        RegistryScanningConfigurationSchema,
        v.pipe(v.any(), v.description('The scanning configuration for your registry.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutRegistryScanningConfigurationResponse' }),
)

export type PutRegistryScanningConfigurationResponse = v.InferOutput<
  typeof PutRegistryScanningConfigurationResponseSchema
>

export const PutRegistryScanningConfigurationRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PutRegistryScanningConfigurationRequest' }),
)

export type PutRegistryScanningConfigurationRequest = v.InferOutput<
  typeof PutRegistryScanningConfigurationRequestSchema
>

export const PutReplicationConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      replicationConfiguration: v.intersect([
        ReplicationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The contents of the replication configuration for the registry.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutReplicationConfigurationResponse' }),
)

export type PutReplicationConfigurationResponse = v.InferOutput<
  typeof PutReplicationConfigurationResponseSchema
>

export const PutReplicationConfigurationRequestSchema = v.pipe(
  v.object({
    replicationConfiguration: v.intersect([
      ReplicationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('An object representing the replication configuration for a registry.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutReplicationConfigurationRequest' }),
)

export type PutReplicationConfigurationRequest = v.InferOutput<
  typeof PutReplicationConfigurationRequestSchema
>

export const SetRepositoryPolicyResponseSchema = v.pipe(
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
          v.description('The JSON repository policy text applied to the repository.'),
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
  }),
  v.metadata({ ref: 'SetRepositoryPolicyRequest' }),
)

export type SetRepositoryPolicyRequest = v.InferOutput<typeof SetRepositoryPolicyRequestSchema>

export const StartImageScanResponseSchema = v.pipe(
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
      imageId: ImageIdentifierSchema,
      imageScanStatus: v.intersect([
        ImageScanStatusSchema,
        v.pipe(v.any(), v.description('The current state of the scan.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartImageScanResponse' }),
)

export type StartImageScanResponse = v.InferOutput<typeof StartImageScanResponseSchema>

export const StartImageScanRequestSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.any(),
        v.description('The name of the repository that contains the images to scan.'),
      ),
    ]),
    imageId: ImageIdentifierSchema,
  }),
  v.metadata({ ref: 'StartImageScanRequest' }),
)

export type StartImageScanRequest = v.InferOutput<typeof StartImageScanRequestSchema>

export const UnsupportedImageTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedImageTypeException' }),
)

export type UnsupportedImageTypeException = v.InferOutput<
  typeof UnsupportedImageTypeExceptionSchema
>

export const StartLifecyclePolicyPreviewResponseSchema = v.pipe(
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
      lifecyclePolicyText: v.intersect([
        LifecyclePolicyTextSchema,
        v.pipe(v.any(), v.description('The JSON repository policy text.')),
      ]),
      status: v.intersect([
        LifecyclePolicyPreviewStatusSchema,
        v.pipe(v.any(), v.description('The status of the lifecycle policy preview request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartLifecyclePolicyPreviewResponse' }),
)

export type StartLifecyclePolicyPreviewResponse = v.InferOutput<
  typeof StartLifecyclePolicyPreviewResponseSchema
>

export const StartLifecyclePolicyPreviewRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'StartLifecyclePolicyPreviewRequest' }),
)

export type StartLifecyclePolicyPreviewRequest = v.InferOutput<
  typeof StartLifecyclePolicyPreviewRequestSchema
>

export const LifecyclePolicyPreviewInProgressExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LifecyclePolicyPreviewInProgressException' }),
)

export type LifecyclePolicyPreviewInProgressException = v.InferOutput<
  typeof LifecyclePolicyPreviewInProgressExceptionSchema
>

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
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UploadLayerPartResponseSchema = v.pipe(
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
      uploadId: v.intersect([
        UploadIdSchema,
        v.pipe(v.any(), v.description('The upload ID associated with the request.')),
      ]),
      lastByteReceived: v.intersect([
        PartSizeSchema,
        v.pipe(
          v.any(),
          v.description('The integer value of the last byte received in the request.'),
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
