import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BoundingBoxSchema = z
  .object({
    height: z.float32().meta({ description: 'Height.', readOnly: false }),
    left: z.float32().meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
    top: z.float32().meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
    width: z.float32().meta({ description: 'Width.', readOnly: false }),
  })
  .meta({ description: 'Bounding box that defines a region of an image.' })

export type BoundingBox = z.infer<typeof BoundingBoxSchema>

export const CustomVisionErrorSchema = z.object({
  code: z
    .enum([
      'NoError',
      'BadRequest',
      'BadRequestExceededBatchSize',
      'BadRequestNotSupported',
      'BadRequestInvalidIds',
      'BadRequestProjectName',
      'BadRequestProjectNameNotUnique',
      'BadRequestProjectDescription',
      'BadRequestProjectUnknownDomain',
      'BadRequestProjectUnknownClassification',
      'BadRequestProjectUnsupportedDomainTypeChange',
      'BadRequestProjectUnsupportedExportPlatform',
      'BadRequestProjectImagePreprocessingSettings',
      'BadRequestProjectDuplicated',
      'BadRequestIterationName',
      'BadRequestIterationNameNotUnique',
      'BadRequestIterationDescription',
      'BadRequestIterationIsNotTrained',
      'BadRequestIterationValidationFailed',
      'BadRequestWorkspaceCannotBeModified',
      'BadRequestWorkspaceNotDeletable',
      'BadRequestTagName',
      'BadRequestTagNameNotUnique',
      'BadRequestTagDescription',
      'BadRequestTagType',
      'BadRequestMultipleNegativeTag',
      'BadRequestImageTags',
      'BadRequestImageRegions',
      'BadRequestNegativeAndRegularTagOnSameImage',
      'BadRequestRequiredParamIsNull',
      'BadRequestIterationIsPublished',
      'BadRequestInvalidPublishName',
      'BadRequestInvalidPublishTarget',
      'BadRequestUnpublishFailed',
      'BadRequestIterationNotPublished',
      'BadRequestSubscriptionApi',
      'BadRequestExceedProjectLimit',
      'BadRequestExceedIterationPerProjectLimit',
      'BadRequestExceedTagPerProjectLimit',
      'BadRequestExceedTagPerImageLimit',
      'BadRequestExceededQuota',
      'BadRequestCannotMigrateProjectWithName',
      'BadRequestNotLimitedTrial',
      'BadRequestImageBatch',
      'BadRequestImageStream',
      'BadRequestImageUrl',
      'BadRequestImageFormat',
      'BadRequestImageSizeBytes',
      'BadRequestImageExceededCount',
      'BadRequestTrainingNotNeeded',
      'BadRequestTrainingNotNeededButTrainingPipelineUpdated',
      'BadRequestTrainingValidationFailed',
      'BadRequestClassificationTrainingValidationFailed',
      'BadRequestMultiClassClassificationTrainingValidationFailed',
      'BadRequestMultiLabelClassificationTrainingValidationFailed',
      'BadRequestDetectionTrainingValidationFailed',
      'BadRequestTrainingAlreadyInProgress',
      'BadRequestDetectionTrainingNotAllowNegativeTag',
      'BadRequestInvalidEmailAddress',
      'BadRequestDomainNotSupportedForAdvancedTraining',
      'BadRequestExportPlatformNotSupportedForAdvancedTraining',
      'BadRequestReservedBudgetInHoursNotEnoughForAdvancedTraining',
      'BadRequestExportValidationFailed',
      'BadRequestExportAlreadyInProgress',
      'BadRequestPredictionIdsMissing',
      'BadRequestPredictionIdsExceededCount',
      'BadRequestPredictionTagsExceededCount',
      'BadRequestPredictionResultsExceededCount',
      'BadRequestPredictionInvalidApplicationName',
      'BadRequestPredictionInvalidQueryParameters',
      'BadRequestInvalidImportToken',
      'BadRequestExportWhileTraining',
      'BadRequestInvalid',
      'UnsupportedMediaType',
      'Forbidden',
      'ForbiddenUser',
      'ForbiddenUserResource',
      'ForbiddenUserSignupDisabled',
      'ForbiddenUserSignupAllowanceExceeded',
      'ForbiddenUserDoesNotExist',
      'ForbiddenUserDisabled',
      'ForbiddenUserInsufficientCapability',
      'ForbiddenDRModeEnabled',
      'ForbiddenInvalid',
      'NotFound',
      'NotFoundProject',
      'NotFoundProjectDefaultIteration',
      'NotFoundIteration',
      'NotFoundIterationPerformance',
      'NotFoundTag',
      'NotFoundImage',
      'NotFoundDomain',
      'NotFoundApimSubscription',
      'NotFoundInvalid',
      'Conflict',
      'ConflictInvalid',
      'ErrorUnknown',
      'ErrorIterationCopyFailed',
      'ErrorPreparePerformanceMigrationFailed',
      'ErrorProjectInvalidWorkspace',
      'ErrorProjectInvalidPipelineConfiguration',
      'ErrorProjectInvalidDomain',
      'ErrorProjectTrainingRequestFailed',
      'ErrorProjectImportRequestFailed',
      'ErrorProjectExportRequestFailed',
      'ErrorFeaturizationServiceUnavailable',
      'ErrorFeaturizationQueueTimeout',
      'ErrorFeaturizationInvalidFeaturizer',
      'ErrorFeaturizationAugmentationUnavailable',
      'ErrorFeaturizationUnrecognizedJob',
      'ErrorFeaturizationAugmentationError',
      'ErrorExporterInvalidPlatform',
      'ErrorExporterInvalidFeaturizer',
      'ErrorExporterInvalidClassifier',
      'ErrorPredictionServiceUnavailable',
      'ErrorPredictionModelNotFound',
      'ErrorPredictionModelNotCached',
      'ErrorPrediction',
      'ErrorPredictionStorage',
      'ErrorRegionProposal',
      'ErrorInvalid',
    ])
    .meta({ description: 'The error code.' }),
  message: z
    .string()
    .meta({ description: 'A message explaining the error reported by the service.' }),
})

export type CustomVisionError = z.infer<typeof CustomVisionErrorSchema>

export const DomainSchema = z.object({
  enabled: z.boolean().meta({ readOnly: true }).exactOptional(),
  exportable: z.boolean().meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  type: z.enum(['Classification', 'ObjectDetection']).meta({ readOnly: true }).exactOptional(),
})

export type Domain = z.infer<typeof DomainSchema>

export const ExportSchema = z.object({
  downloadUri: z
    .string()
    .meta({ description: 'URI used to download the model.', readOnly: true })
    .exactOptional(),
  flavor: z
    .enum(['Linux', 'Windows', 'ONNX10', 'ONNX12', 'ARM', 'TensorFlowNormal', 'TensorFlowLite'])
    .nullable()
    .meta({
      description:
        'Flavor of the export. These are specializations of the export platform.\r\nDocker platform has valid flavors: Linux, Windows, ARM.\r\nTensorflow platform has valid flavors: TensorFlowNormal, TensorFlowLite.\r\nONNX platform has valid flavors: ONNX10, ONNX12.',
      readOnly: true,
    })
    .exactOptional(),
  newerVersionAvailable: z
    .boolean()
    .meta({
      description:
        'Indicates an updated version of the export package is available and should be re-exported for the latest changes.',
      readOnly: true,
    })
    .exactOptional(),
  platform: z
    .enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])
    .meta({ description: 'Platform of the export.', readOnly: true })
    .exactOptional(),
  status: z
    .enum(['Exporting', 'Failed', 'Done'])
    .meta({ description: 'Status of the export.', readOnly: true })
    .exactOptional(),
})

export type Export = z.infer<typeof ExportSchema>

export const ImageRegionSchema = z.object({
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  height: z.float32().meta({ description: 'Height.', readOnly: false }),
  left: z.float32().meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
  regionId: z.uuid().meta({ readOnly: true }).exactOptional(),
  tagId: z
    .uuid()
    .meta({ description: 'Id of the tag associated with this region.', readOnly: false }),
  tagName: z.string().meta({ readOnly: true }).exactOptional(),
  top: z.float32().meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
  width: z.float32().meta({ description: 'Width.', readOnly: false }),
})

export type ImageRegion = z.infer<typeof ImageRegionSchema>

export const ImageTagSchema = z.object({
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  tagId: z.uuid().meta({ readOnly: true }).exactOptional(),
  tagName: z.string().meta({ readOnly: true }).exactOptional(),
})

export type ImageTag = z.infer<typeof ImageTagSchema>

export const ImageSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the image was created.', readOnly: true })
      .exactOptional(),
    height: z.int32().meta({ description: 'Height of the image.', readOnly: true }).exactOptional(),
    id: z.uuid().meta({ description: 'Id of the image.', readOnly: true }).exactOptional(),
    originalImageUri: z
      .string()
      .meta({ description: 'The URI to the original uploaded image.', readOnly: true })
      .exactOptional(),
    regions: z
      .array(ImageRegionSchema)
      .nullable()
      .meta({ description: 'Regions associated with this image.', readOnly: true })
      .exactOptional(),
    resizedImageUri: z
      .string()
      .meta({ description: 'The URI to the (resized) image used for training.', readOnly: true })
      .exactOptional(),
    tags: z
      .array(ImageTagSchema)
      .nullable()
      .meta({ description: 'Tags associated with this image.', readOnly: true })
      .exactOptional(),
    thumbnailUri: z
      .string()
      .meta({ description: 'The URI to the thumbnail of the original image.', readOnly: true })
      .exactOptional(),
    width: z.int32().meta({ description: 'Width of the image.', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Image model to be sent as JSON.' })

export type Image = z.infer<typeof ImageSchema>

export const ImageCreateResultSchema = z.object({
  image: ImageSchema.exactOptional(),
  sourceUrl: z
    .string()
    .meta({ description: 'Source URL of the image.', readOnly: true })
    .exactOptional(),
  status: z
    .enum([
      'OK',
      'OKDuplicate',
      'ErrorSource',
      'ErrorImageFormat',
      'ErrorImageSize',
      'ErrorStorage',
      'ErrorLimitExceed',
      'ErrorTagLimitExceed',
      'ErrorRegionLimitExceed',
      'ErrorUnknown',
      'ErrorNegativeAndRegularTagOnSameImage',
    ])
    .meta({ description: 'Status of the image creation.', readOnly: true })
    .exactOptional(),
})

export type ImageCreateResult = z.infer<typeof ImageCreateResultSchema>

export const ImageCreateSummarySchema = z.object({
  images: z
    .array(ImageCreateResultSchema)
    .meta({ description: 'List of the image creation results.', readOnly: true })
    .exactOptional(),
  isBatchSuccessful: z
    .boolean()
    .meta({
      description:
        'True if all of the images in the batch were created successfully, otherwise false.',
      readOnly: true,
    })
    .exactOptional(),
})

export type ImageCreateSummary = z.infer<typeof ImageCreateSummarySchema>

export const RegionSchema = z.object({
  height: z.float32().meta({ description: 'Height.', readOnly: false }),
  left: z.float32().meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
  tagId: z
    .uuid()
    .meta({ description: 'Id of the tag associated with this region.', readOnly: false }),
  top: z.float32().meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
  width: z.float32().meta({ description: 'Width.', readOnly: false }),
})

export type Region = z.infer<typeof RegionSchema>

export const ImageFileCreateEntrySchema = z.object({
  contents: z.string().meta({ readOnly: false }).exactOptional(),
  name: z.string().meta({ readOnly: false }).exactOptional(),
  regions: z.array(RegionSchema).meta({ readOnly: false }).exactOptional(),
  tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
})

export type ImageFileCreateEntry = z.infer<typeof ImageFileCreateEntrySchema>

export const ImageFileCreateBatchSchema = z.object({
  images: z.array(ImageFileCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
  tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
})

export type ImageFileCreateBatch = z.infer<typeof ImageFileCreateBatchSchema>

export const ImageIdCreateEntrySchema = z.object({
  id: z.uuid().meta({ description: 'Id of the image.', readOnly: false }).exactOptional(),
  regions: z.array(RegionSchema).meta({ readOnly: false }).exactOptional(),
  tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
})

export type ImageIdCreateEntry = z.infer<typeof ImageIdCreateEntrySchema>

export const ImageIdCreateBatchSchema = z.object({
  images: z.array(ImageIdCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
  tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
})

export type ImageIdCreateBatch = z.infer<typeof ImageIdCreateBatchSchema>

export const PredictionSchema = z
  .object({
    boundingBox: BoundingBoxSchema.exactOptional(),
    probability: z
      .float32()
      .meta({ description: 'Probability of the tag.', readOnly: true })
      .exactOptional(),
    tagId: z
      .uuid()
      .meta({ description: 'Id of the predicted tag.', readOnly: true })
      .exactOptional(),
    tagName: z
      .string()
      .nullable()
      .meta({ description: 'Name of the predicted tag.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Prediction result.' })

export type Prediction = z.infer<typeof PredictionSchema>

export const ImagePerformanceSchema = z
  .object({
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    height: z.int32().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    imageUri: z.string().meta({ readOnly: true }).exactOptional(),
    predictions: z.array(PredictionSchema).nullable().meta({ readOnly: true }).exactOptional(),
    regions: z.array(ImageRegionSchema).nullable().meta({ readOnly: true }).exactOptional(),
    tags: z.array(ImageTagSchema).nullable().meta({ readOnly: true }).exactOptional(),
    thumbnailUri: z.string().meta({ readOnly: true }).exactOptional(),
    width: z.int32().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Image performance model.' })

export type ImagePerformance = z.infer<typeof ImagePerformanceSchema>

export const ImagePredictionSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date this prediction was created.', readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Prediction Id.', readOnly: true }).exactOptional(),
    iteration: z.uuid().meta({ description: 'Iteration Id.', readOnly: true }).exactOptional(),
    predictions: z
      .array(PredictionSchema)
      .meta({ description: 'List of predictions.', readOnly: true })
      .exactOptional(),
    project: z.uuid().meta({ description: 'Project Id.', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Result of an image prediction request.' })

export type ImagePrediction = z.infer<typeof ImagePredictionSchema>

export const ImageProcessingSettingsSchema = z
  .object({
    augmentationMethods: z
      .record(z.string(), z.boolean())
      .nullable()
      .meta({
        description:
          'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
        readOnly: false,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents image preprocessing settings used by image augmentation.' })

export type ImageProcessingSettings = z.infer<typeof ImageProcessingSettingsSchema>

export const ImageRegionCreateEntrySchema = z
  .object({
    height: z.float32().meta({ description: 'Height.', readOnly: false }),
    imageId: z.uuid().meta({ description: 'Id of the image.', readOnly: false }),
    left: z.float32().meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
    tagId: z
      .uuid()
      .meta({ description: 'Id of the tag associated with this region.', readOnly: false }),
    top: z.float32().meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
    width: z.float32().meta({ description: 'Width.', readOnly: false }),
  })
  .meta({ description: 'Entry associating a region to an image.' })

export type ImageRegionCreateEntry = z.infer<typeof ImageRegionCreateEntrySchema>

export const ImageRegionCreateBatchSchema = z
  .object({
    regions: z.array(ImageRegionCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
  })
  .meta({ description: 'Batch of image region information to create.' })

export type ImageRegionCreateBatch = z.infer<typeof ImageRegionCreateBatchSchema>

export const ImageRegionCreateResultSchema = z.object({
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  height: z.float32().meta({ description: 'Height.', readOnly: false }),
  imageId: z.uuid().meta({ readOnly: true }).exactOptional(),
  left: z.float32().meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
  regionId: z.uuid().meta({ readOnly: true }).exactOptional(),
  tagId: z
    .uuid()
    .meta({ description: 'Id of the tag associated with this region.', readOnly: false }),
  tagName: z.string().meta({ readOnly: true }).exactOptional(),
  top: z.float32().meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
  width: z.float32().meta({ description: 'Width.', readOnly: false }),
})

export type ImageRegionCreateResult = z.infer<typeof ImageRegionCreateResultSchema>

export const ImageRegionCreateSummarySchema = z.object({
  created: z
    .array(ImageRegionCreateResultSchema)
    .nullable()
    .meta({ readOnly: false })
    .exactOptional(),
  duplicated: z
    .array(ImageRegionCreateEntrySchema)
    .nullable()
    .meta({ readOnly: false })
    .exactOptional(),
  exceeded: z
    .array(ImageRegionCreateEntrySchema)
    .nullable()
    .meta({ readOnly: false })
    .exactOptional(),
})

export type ImageRegionCreateSummary = z.infer<typeof ImageRegionCreateSummarySchema>

export const RegionProposalSchema = z.object({
  boundingBox: BoundingBoxSchema.exactOptional(),
  confidence: z.float32().meta({ readOnly: true }).exactOptional(),
})

export type RegionProposal = z.infer<typeof RegionProposalSchema>

export const ImageRegionProposalSchema = z.object({
  imageId: z.uuid().meta({ readOnly: true }).exactOptional(),
  projectId: z.uuid().meta({ readOnly: true }).exactOptional(),
  proposals: z.array(RegionProposalSchema).meta({ readOnly: true }).exactOptional(),
})

export type ImageRegionProposal = z.infer<typeof ImageRegionProposalSchema>

export const ImageTagCreateEntrySchema = z
  .object({
    imageId: z.uuid().meta({ description: 'Id of the image.', readOnly: false }).exactOptional(),
    tagId: z.uuid().meta({ description: 'Id of the tag.', readOnly: false }).exactOptional(),
  })
  .meta({ description: 'Entry associating a tag to an image.' })

export type ImageTagCreateEntry = z.infer<typeof ImageTagCreateEntrySchema>

export const ImageTagCreateBatchSchema = z
  .object({
    tags: z
      .array(ImageTagCreateEntrySchema)
      .meta({ description: 'Image Tag entries to include in this batch.', readOnly: false })
      .exactOptional(),
  })
  .meta({ description: 'Batch of image tags.' })

export type ImageTagCreateBatch = z.infer<typeof ImageTagCreateBatchSchema>

export const ImageTagCreateSummarySchema = z.object({
  created: z.array(ImageTagCreateEntrySchema).nullable().meta({ readOnly: false }).exactOptional(),
  duplicated: z
    .array(ImageTagCreateEntrySchema)
    .nullable()
    .meta({ readOnly: false })
    .exactOptional(),
  exceeded: z.array(ImageTagCreateEntrySchema).nullable().meta({ readOnly: false }).exactOptional(),
})

export type ImageTagCreateSummary = z.infer<typeof ImageTagCreateSummarySchema>

export const ImageUrlSchema = z
  .object({ url: z.string().meta({ description: 'Url of the image.', readOnly: false }) })
  .meta({ description: 'Image url.' })

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const ImageUrlCreateEntrySchema = z.object({
  regions: z.array(RegionSchema).meta({ readOnly: false }).exactOptional(),
  tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
  url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
})

export type ImageUrlCreateEntry = z.infer<typeof ImageUrlCreateEntrySchema>

export const ImageUrlCreateBatchSchema = z.object({
  images: z.array(ImageUrlCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
  tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
})

export type ImageUrlCreateBatch = z.infer<typeof ImageUrlCreateBatchSchema>

export const IterationSchema = z
  .object({
    classificationType: z
      .enum(['Multiclass', 'Multilabel'])
      .nullable()
      .meta({ description: 'Gets the classification type of the project.', readOnly: true })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the time this iteration was completed.', readOnly: true })
      .exactOptional(),
    domainId: z
      .uuid()
      .nullable()
      .meta({
        description: 'Get or sets a guid of the domain the iteration has been trained on.',
        readOnly: true,
      })
      .exactOptional(),
    exportable: z
      .boolean()
      .meta({
        description: 'Whether the iteration can be exported to another format for download.',
        readOnly: true,
      })
      .exactOptional(),
    exportableTo: z
      .array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']))
      .meta({ description: 'A set of platforms this iteration can export to.', readOnly: true })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Gets the id of the iteration.', readOnly: true })
      .exactOptional(),
    lastModified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the time this iteration was last modified.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Gets or sets the name of the iteration.', readOnly: false }),
    originalPublishResourceId: z
      .string()
      .meta({
        description: 'Resource Provider Id this iteration was originally published to.',
        readOnly: true,
      })
      .exactOptional(),
    projectId: z
      .uuid()
      .meta({ description: 'Gets the project id of the iteration.', readOnly: true })
      .exactOptional(),
    publishName: z
      .string()
      .meta({ description: 'Name of the published model.', readOnly: true })
      .exactOptional(),
    reservedBudgetInHours: z
      .int32()
      .meta({
        description: 'Gets the reserved advanced training budget for the iteration.',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Gets the current iteration status.', readOnly: true })
      .exactOptional(),
    trainedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets the time this iteration was last modified.', readOnly: true })
      .exactOptional(),
    trainingTimeInMinutes: z
      .int32()
      .meta({ description: 'Gets the training time for the iteration.', readOnly: true })
      .exactOptional(),
    trainingType: z
      .enum(['Regular', 'Advanced'])
      .meta({ description: 'Gets the training type of the iteration.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Iteration model to be sent over JSON.' })

export type Iteration = z.infer<typeof IterationSchema>

export const TagPerformanceSchema = z
  .object({
    averagePrecision: z
      .float32()
      .nullable()
      .meta({ description: 'Gets the average precision when applicable.', readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ readOnly: true }).exactOptional(),
    precision: z
      .float32()
      .meta({ description: 'Gets the precision.', readOnly: true })
      .exactOptional(),
    precisionStdDeviation: z
      .float32()
      .meta({ description: 'Gets the standard deviation for the precision.', readOnly: true })
      .exactOptional(),
    recall: z.float32().meta({ description: 'Gets the recall.', readOnly: true }).exactOptional(),
    recallStdDeviation: z
      .float32()
      .meta({ description: 'Gets the standard deviation for the recall.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents performance data for a particular tag in a trained iteration.' })

export type TagPerformance = z.infer<typeof TagPerformanceSchema>

export const IterationPerformanceSchema = z
  .object({
    averagePrecision: z
      .float32()
      .nullable()
      .meta({ description: 'Gets the average precision when applicable.', readOnly: true })
      .exactOptional(),
    perTagPerformance: z
      .array(TagPerformanceSchema)
      .meta({
        description: 'Gets the per-tag performance details for this iteration.',
        readOnly: true,
      })
      .exactOptional(),
    precision: z
      .float32()
      .meta({ description: 'Gets the precision.', readOnly: true })
      .exactOptional(),
    precisionStdDeviation: z
      .float32()
      .meta({ description: 'Gets the standard deviation for the precision.', readOnly: true })
      .exactOptional(),
    recall: z.float32().meta({ description: 'Gets the recall.', readOnly: true }).exactOptional(),
    recallStdDeviation: z
      .float32()
      .meta({ description: 'Gets the standard deviation for the recall.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents the detailed performance data for a trained iteration.' })

export type IterationPerformance = z.infer<typeof IterationPerformanceSchema>

export const StoredImagePredictionSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date this prediction was created.', readOnly: true })
      .exactOptional(),
    domain: z
      .uuid()
      .meta({ description: 'Domain used for the prediction.', readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Prediction Id.', readOnly: true }).exactOptional(),
    iteration: z.uuid().meta({ description: 'Iteration Id.', readOnly: true }).exactOptional(),
    originalImageUri: z
      .string()
      .meta({ description: 'The URI to the original prediction image.', readOnly: true })
      .exactOptional(),
    predictions: z
      .array(PredictionSchema)
      .meta({ description: 'List of predictions.', readOnly: true })
      .exactOptional(),
    project: z.uuid().meta({ description: 'Project Id.', readOnly: true }).exactOptional(),
    resizedImageUri: z
      .string()
      .meta({ description: 'The URI to the (resized) prediction image.', readOnly: true })
      .exactOptional(),
    thumbnailUri: z
      .string()
      .meta({
        description: 'The URI to the thumbnail of the original prediction image.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Result of an image prediction request.' })

export type StoredImagePrediction = z.infer<typeof StoredImagePredictionSchema>

export const PredictionQueryTagSchema = z.object({
  id: z.uuid().meta({ readOnly: false }).exactOptional(),
  maxThreshold: z.float32().meta({ readOnly: false }).exactOptional(),
  minThreshold: z.float32().meta({ readOnly: false }).exactOptional(),
})

export type PredictionQueryTag = z.infer<typeof PredictionQueryTagSchema>

export const PredictionQueryTokenSchema = z.object({
  application: z.string().meta({ readOnly: false }).exactOptional(),
  continuation: z.string().meta({ readOnly: false }).exactOptional(),
  endTime: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: false }).exactOptional(),
  iterationId: z.uuid().nullable().meta({ readOnly: false }).exactOptional(),
  maxCount: z.int32().meta({ readOnly: false }).exactOptional(),
  orderBy: z.enum(['Newest', 'Oldest', 'Suggested']).meta({ readOnly: false }).exactOptional(),
  session: z.string().meta({ readOnly: false }).exactOptional(),
  startTime: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: false }).exactOptional(),
  tags: z.array(PredictionQueryTagSchema).meta({ readOnly: false }).exactOptional(),
})

export type PredictionQueryToken = z.infer<typeof PredictionQueryTokenSchema>

export const PredictionQueryResultSchema = z
  .object({
    results: z
      .array(StoredImagePredictionSchema)
      .meta({ description: 'Result of an prediction request.', readOnly: true })
      .exactOptional(),
    token: PredictionQueryTokenSchema.exactOptional(),
  })
  .meta({
    description:
      'Query result of the prediction images that were sent to your prediction endpoint.',
  })

export type PredictionQueryResult = z.infer<typeof PredictionQueryResultSchema>

export const ProjectSettingsSchema = z
  .object({
    classificationType: z
      .enum(['Multiclass', 'Multilabel'])
      .nullable()
      .meta({
        description: 'Gets or sets the classification type of the project.',
        readOnly: false,
      })
      .exactOptional(),
    detectionParameters: z
      .string()
      .meta({ description: 'Detection parameters in use, if any.', readOnly: true })
      .exactOptional(),
    domainId: z
      .uuid()
      .meta({
        description: 'Gets or sets the id of the Domain to use with this project.',
        readOnly: false,
      })
      .exactOptional(),
    imageProcessingSettings: ImageProcessingSettingsSchema.exactOptional(),
    targetExportPlatforms: z
      .array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']))
      .meta({
        description: 'A list of ExportPlatform that the trained model should be able to support.',
        readOnly: false,
      })
      .exactOptional(),
    useNegativeSet: z
      .boolean()
      .nullable()
      .meta({ description: 'Indicates if negative set is being used.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents settings associated with a project.' })

export type ProjectSettings = z.infer<typeof ProjectSettingsSchema>

export const ProjectSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the date this project was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the description of the project.', readOnly: false }),
    drModeEnabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Gets the project id.', readOnly: true }).exactOptional(),
    lastModified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the date this project was last modified.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Gets or sets the name of the project.', readOnly: false }),
    settings: ProjectSettingsSchema,
    status: z
      .enum(['Succeeded', 'Importing', 'Failed'])
      .meta({ description: 'Gets the status of the project.', readOnly: false })
      .exactOptional(),
    thumbnailUri: z
      .string()
      .meta({ description: 'Gets the thumbnail url representing the image.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents a project.' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectExportSchema = z
  .object({
    estimatedImportTimeInMS: z
      .int32()
      .meta({
        description:
          'Estimated time this project will take to import, can change based on network connectivity and load between\r\nsource and destination regions.',
        readOnly: true,
      })
      .exactOptional(),
    imageCount: z
      .int32()
      .meta({ description: 'Count of images that will be exported.', readOnly: true })
      .exactOptional(),
    iterationCount: z
      .int32()
      .meta({ description: 'Count of iterations that will be exported.', readOnly: true })
      .exactOptional(),
    regionCount: z
      .int32()
      .meta({ description: 'Count of regions that will be exported.', readOnly: true })
      .exactOptional(),
    tagCount: z
      .int32()
      .meta({ description: 'Count of tags that will be exported.', readOnly: true })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'Opaque token that should be passed to ImportProject to perform the import. This token grants access to import this\r\nproject to all that have the token.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents information about a project export.' })

export type ProjectExport = z.infer<typeof ProjectExportSchema>

export const StoredSuggestedTagAndRegionSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date this prediction was created.', readOnly: true })
      .exactOptional(),
    domain: z
      .uuid()
      .meta({ description: 'Domain used for the prediction.', readOnly: true })
      .exactOptional(),
    height: z
      .int32()
      .meta({ description: 'Height of the resized image.', readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Prediction Id.', readOnly: true }).exactOptional(),
    iteration: z.uuid().meta({ description: 'Iteration Id.', readOnly: true }).exactOptional(),
    originalImageUri: z
      .string()
      .meta({ description: 'The URI to the original prediction image.', readOnly: true })
      .exactOptional(),
    predictionUncertainty: z
      .number()
      .meta({
        description: 'Uncertainty (entropy) of suggested tags or regions per image.',
        readOnly: true,
      })
      .exactOptional(),
    predictions: z
      .array(PredictionSchema)
      .meta({ description: 'List of predictions.', readOnly: true })
      .exactOptional(),
    project: z.uuid().meta({ description: 'Project Id.', readOnly: true }).exactOptional(),
    resizedImageUri: z
      .string()
      .meta({ description: 'The URI to the (resized) prediction image.', readOnly: true })
      .exactOptional(),
    thumbnailUri: z
      .string()
      .meta({
        description: 'The URI to the thumbnail of the original prediction image.',
        readOnly: true,
      })
      .exactOptional(),
    width: z
      .int32()
      .meta({ description: 'Width of the resized image.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Result of a suggested tags and regions request of the untagged image.' })

export type StoredSuggestedTagAndRegion = z.infer<typeof StoredSuggestedTagAndRegionSchema>

export const SuggestedTagAndRegionSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date this prediction was created.', readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Prediction Id.', readOnly: true }).exactOptional(),
    iteration: z.uuid().meta({ description: 'Iteration Id.', readOnly: true }).exactOptional(),
    predictionUncertainty: z
      .number()
      .meta({
        description: 'Uncertainty (entropy) of suggested tags or regions per image.',
        readOnly: true,
      })
      .exactOptional(),
    predictions: z
      .array(PredictionSchema)
      .meta({ description: 'List of predictions.', readOnly: true })
      .exactOptional(),
    project: z.uuid().meta({ description: 'Project Id.', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Result of a suggested tags and regions request.' })

export type SuggestedTagAndRegion = z.infer<typeof SuggestedTagAndRegionSchema>

export const SuggestedTagAndRegionQueryTokenSchema = z
  .object({
    continuation: z
      .string()
      .meta({
        description:
          'Continuation Id for database pagination. Initially null but later used to paginate.',
        readOnly: false,
      })
      .exactOptional(),
    maxCount: z
      .int32()
      .meta({
        description: 'Maximum number of results you want to be returned in the response.',
        readOnly: false,
      })
      .exactOptional(),
    session: z
      .string()
      .meta({
        description:
          'SessionId for database query. Initially set to null but later used to paginate.',
        readOnly: false,
      })
      .exactOptional(),
    sortBy: z
      .enum(['UncertaintyAscending', 'UncertaintyDescending'])
      .meta({ description: 'OrderBy. Ordering mechanism for your results.', readOnly: false })
      .exactOptional(),
    tagIds: z
      .array(z.uuid())
      .meta({
        description: 'Existing TagIds in project to filter suggested tags on.',
        readOnly: false,
      })
      .exactOptional(),
    threshold: z
      .number()
      .meta({ description: 'Confidence threshold to filter suggested tags on.', readOnly: false })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
  })

export type SuggestedTagAndRegionQueryToken = z.infer<typeof SuggestedTagAndRegionQueryTokenSchema>

export const SuggestedTagAndRegionQuerySchema = z
  .object({
    results: z
      .array(StoredSuggestedTagAndRegionSchema)
      .meta({
        description: 'Result of a suggested tags and regions request of the untagged image.',
        readOnly: true,
      })
      .exactOptional(),
    token: SuggestedTagAndRegionQueryTokenSchema.exactOptional(),
  })
  .meta({
    description:
      'The array of result images and token containing session and continuation Ids for the next query.',
  })

export type SuggestedTagAndRegionQuery = z.infer<typeof SuggestedTagAndRegionQuerySchema>

export const TagSchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the description of the tag.', readOnly: false }),
    id: z.uuid().meta({ description: 'Gets the Tag ID.', readOnly: true }).exactOptional(),
    imageCount: z
      .int32()
      .meta({ description: 'Gets the number of images with this tag.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'Gets or sets the name of the tag.', readOnly: false }),
    type: z
      .enum(['Regular', 'Negative'])
      .meta({ description: 'Gets or sets the type of the tag.', readOnly: false }),
  })
  .meta({ description: 'Represents a Tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TagFilterSchema = z
  .object({
    tagIds: z
      .array(z.uuid())
      .meta({
        description: 'Existing TagIds in project to get suggested tags count for.',
        readOnly: false,
      })
      .exactOptional(),
    threshold: z
      .number()
      .meta({ description: 'Confidence threshold to filter suggested tags on.', readOnly: false })
      .exactOptional(),
  })
  .meta({
    description:
      'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
  })

export type TagFilter = z.infer<typeof TagFilterSchema>

export const TrainingParametersSchema = z
  .object({
    selectedTags: z
      .array(z.uuid())
      .meta({
        description:
          'List of tags selected for this training session, other tags in the project will be ignored.',
        readOnly: false,
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters used for training.' })

export type TrainingParameters = z.infer<typeof TrainingParametersSchema>

export const EndpointParamsSchema = z.string()

export const ApimKeySecurityScheme = { in: 'header', name: 'Training-Key', type: 'apiKey' }

export const CreateImagesFromDataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
          }),
      }),
    },
  },
  required: true,
}

export const SuccessfulCreateImageRegionsRequestExample = {
  value: { created: [], duplicated: [], exceeded: [] },
}
export const SuccessfulCreateImageTagsRequestExample = {
  value: {
    created: [
      {
        imageId: 'e31a14ab-5d78-4f7b-a267-3a1e4fd8a758',
        tagId: '349d72ac-0948-4d51-b1e4-c14a1f9b848a',
      },
    ],
  },
}
export const SuccessfulCreateImagesFromDataRequestExample = {
  value: {
    images: [
      {
        image: {
          created: '2017-12-19T15:56:10Z',
          height: 900,
          id: '4d6eb844-42ee-42bc-bd6f-c32455ef07c9',
          originalImageUri: '{Image Uri}',
          resizedImageUri: '{Resized Image Uri}',
          tags: [
            {
              created: '2017-12-19T15:56:09Z',
              tagId: 'b607964f-7bd6-4a3b-a869-6791fb6aab87',
              tagName: 'tag 1',
            },
          ],
          thumbnailUri: '{Thumbnail Uri}',
          width: 1095,
        },
        sourceUrl: '"hemlock_10.jpg"',
        status: 'OK',
      },
      {
        image: {
          created: '2017-12-19T15:56:10Z',
          height: 1531,
          id: 'f1855a92-b873-47e7-b513-f07a667ceda1',
          originalImageUri: '{Image Uri}',
          resizedImageUri: '{Resized Image Uri}',
          tags: [
            {
              created: '2017-12-19T15:56:09Z',
              tagId: 'b607964f-7bd6-4a3b-a869-6791fb6aab87',
              tagName: 'tag 1',
            },
          ],
          thumbnailUri: '{Thumbnail Uri}',
          width: 900,
        },
        sourceUrl: '"hemlock_6.jpg"',
        status: 'OK',
      },
    ],
    isBatchSuccessful: true,
  },
}
export const SuccessfulCreateImagesFromFilesRequestExample = {
  value: {
    images: [
      {
        image: {
          created: '2017-12-19T15:56:10Z',
          height: 900,
          id: '4d6eb844-42ee-42bc-bd6f-c32455ef07c9',
          originalImageUri: '{Image Uri}',
          resizedImageUri: '{Resized Image Uri}',
          tags: [
            {
              created: '2017-12-19T15:56:09Z',
              tagId: 'b607964f-7bd6-4a3b-a869-6791fb6aab87',
              tagName: 'tag 1',
            },
          ],
          thumbnailUri: '{Thumbnail Uri}',
          width: 1095,
        },
        sourceUrl: '"hemlock_10.jpg"',
        status: 'OK',
      },
    ],
    isBatchSuccessful: true,
  },
}
export const SuccessfulCreateImagesFromPredictionsRequestExample = {
  value: {
    images: [
      {
        image: {
          created: '2017-12-19T15:56:10Z',
          height: 900,
          id: '4d6eb844-42ee-42bc-bd6f-c32455ef07c9',
          originalImageUri: '{Image Uri}',
          resizedImageUri: '{Resized Image Uri}',
          tags: [
            {
              created: '2017-12-19T15:56:09Z',
              tagId: 'b607964f-7bd6-4a3b-a869-6791fb6aab87',
              tagName: 'tag 1',
            },
          ],
          thumbnailUri: '{Thumbnail Uri}',
          width: 1095,
        },
        sourceUrl: '"hemlock_10.jpg"',
        status: 'OK',
      },
    ],
    isBatchSuccessful: true,
  },
}
export const SuccessfulCreateImagesFromUrlsRequestExample = {
  value: {
    images: [
      {
        image: {
          created: '2017-12-19T15:56:10Z',
          height: 900,
          id: '4d6eb844-42ee-42bc-bd6f-c32455ef07c9',
          originalImageUri: '{Image Uri}',
          resizedImageUri: '{Resized Image Uri}',
          tags: [
            {
              created: '2017-12-19T15:56:09Z',
              tagId: 'b607964f-7bd6-4a3b-a869-6791fb6aab87',
              tagName: 'tag name',
            },
          ],
          thumbnailUri: '{Thumbnail Uri}',
          width: 1095,
        },
        sourceUrl: '{url to image}',
        status: 'OK',
      },
    ],
    isBatchSuccessful: true,
  },
}
export const SuccessfulCreateProjectRequestExample = {
  value: {
    created: '2017-12-18T05:43:18Z',
    description: 'A test project',
    id: 'bc3f7dad-5544-468c-8573-3ef04d55463e',
    lastModified: '2017-12-18T05:43:18Z',
    name: 'My New Project',
    settings: { domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31' },
    thumbnailUri: '',
  },
}
export const SuccessfulCreateTagRequestExample = {
  value: {
    description: 'Description of Tag1',
    id: '9e27bc1b-7ae7-4e3b-a4e5-36153479dc01',
    imageCount: 0,
    name: 'Tag1',
    type: 'Regular',
  },
}
export const SuccessfulExportIterationRequestExample = {
  value: {
    downloadUri: '',
    newerVersionAvailable: false,
    platform: 'TensorFlow',
    status: 'Exporting',
  },
}
export const SuccessfulExportProjectRequestExample = { value: { token: '<token>' } }
export const SuccessfulGetDomainRequestExample = {
  value: {
    enabled: true,
    exportable: false,
    id: 'b30a91ae-e3c1-4f73-a81e-c270bff27c39',
    name: 'Retail',
    type: 'Classification',
  },
}
export const SuccessfulGetDomainsRequestExample = {
  value: [
    {
      enabled: true,
      exportable: false,
      id: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31',
      name: 'General',
      type: 'Classification',
    },
    {
      enabled: true,
      exportable: false,
      id: 'c151d5b5-dd07-472a-acc8-15d29dea8518',
      name: 'Food',
      type: 'Classification',
    },
    {
      enabled: true,
      exportable: false,
      id: 'ca455789-012d-4b50-9fec-5bb63841c793',
      name: 'Landmarks',
      type: 'Classification',
    },
    {
      enabled: true,
      exportable: false,
      id: 'b30a91ae-e3c1-4f73-a81e-c270bff27c39',
      name: 'Retail',
      type: 'Classification',
    },
    {
      enabled: true,
      exportable: false,
      id: '45badf75-3591-4f26-a705-45678d3e9f5f',
      name: 'Adult',
      type: 'Classification',
    },
    {
      enabled: true,
      exportable: false,
      id: '0732100f-1a38-4e49-a514-c9b44c697ab5',
      name: 'General (compact)',
      type: 'Classification',
    },
    {
      enabled: true,
      exportable: false,
      id: 'b5cfd229-2ac7-4b2b-8d0a-2b0661344894',
      name: 'Landmarks (compact)',
      type: 'Classification',
    },
    {
      enabled: true,
      exportable: false,
      id: '6b4faeda-8396-481b-9f8b-177b9fa3097f',
      name: 'Retail (compact)',
      type: 'Classification',
    },
  ],
}
export const SuccessfulGetExportsRequestExample = {
  value: [
    {
      downloadUri: '{Download URI}',
      newerVersionAvailable: false,
      platform: 'TensorFlow',
      status: 'Done',
    },
  ],
}
export const SuccessfulGetImagePerformanceCountRequestExample = { value: '1' }
export const SuccessfulGetImagePerformancesRequestExample = {
  value: [
    {
      created: '2018-01-31T20:18:26Z',
      height: 1600,
      id: 'dfd2d346-3ed5-4e1e-857d-af4e32cec042',
      imageUri: '<image uri>',
      predictions: [
        {
          boundingBox: { height: 0.25, left: 0.25, top: 0.25, width: 0.25 },
          probability: 1,
          tagId: 'b5f7e6a2-a481-49a6-afec-a7cef1af3544',
          tagName: 'Tag 1',
        },
      ],
      regions: [],
      tags: [],
      thumbnailUri: '<thumbnail uri>',
      width: 600,
    },
  ],
}
export const SuccessfulGetImageRegionProposalsRequestExample = {
  value: {
    imageId: '4d6eb844-42ee-42bc-bd6f-c32455ef07c9',
    projectId: 'bc3f7dad-5544-468c-8573-3ef04d55463e',
    proposals: [
      { boundingBox: { height: 0.25, left: 0.25, top: 0.25, width: 0.25 }, confidence: 0.25 },
    ],
  },
}
export const SuccessfulGetImagesByIdsRequestExample = { value: [] }
export const SuccessfulGetIterationPerformanceRequestExample = {
  value: {
    perTagPerformance: [
      {
        id: 'e31ff107-5505-4753-be42-b369b21b026c',
        name: 'Hemlock',
        precision: 1,
        precisionStdDeviation: 0,
        recall: 1,
        recallStdDeviation: 0,
      },
      {
        id: '349d72ac-0948-4d51-b1e4-c14a1f9b848a',
        name: 'Japanese Cherry',
        precision: 1,
        precisionStdDeviation: 0,
        recall: 1,
        recallStdDeviation: 0,
      },
    ],
    precision: 1,
    precisionStdDeviation: 0,
    recall: 1,
    recallStdDeviation: 0,
  },
}
export const SuccessfulGetIterationRequestExample = {
  value: {
    created: '2017-12-18T22:40:36Z',
    domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31',
    exportable: false,
    exportableTo: ['ONNX', 'DockerFile', 'TensorFlow', 'CoreML'],
    id: 'e31a14ab-5d78-4f7b-a267-3a1e4fd8a758',
    lastModified: '2017-12-19T15:47:02Z',
    name: 'Iteration 2',
    projectId: '64b822c5-8082-4b36-a426-27225f4aa18c',
    publishName: '',
    reservedBudgetInHours: 0,
    status: 'Completed',
    trainedAt: '2017-12-19T15:47:02Z',
    trainingType: 'Regular',
  },
}
export const SuccessfulGetIterationsRequestExample = {
  value: [
    {
      created: '2017-12-18T22:40:29Z',
      domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31',
      exportable: false,
      exportableTo: ['ONNX', 'DockerFile', 'TensorFlow', 'CoreML'],
      id: 'fe1e83c4-6f50-4899-9544-6bb08cf0e15a',
      lastModified: '2017-12-18T22:40:41Z',
      name: 'Iteration 1',
      projectId: '64b822c5-8082-4b36-a426-27225f4aa18c',
      publishName: '',
      reservedBudgetInHours: 0,
      status: 'Completed',
      trainedAt: '2017-12-18T22:40:41Z',
      trainingType: 'Regular',
    },
    {
      created: '2017-12-18T22:40:36Z',
      domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31',
      exportable: false,
      exportableTo: ['ONNX', 'DockerFile', 'TensorFlow', 'CoreML'],
      id: 'e31a14ab-5d78-4f7b-a267-3a1e4fd8a758',
      lastModified: '2017-12-19T15:47:02Z',
      name: 'Iteration 2',
      projectId: '64b822c5-8082-4b36-a426-27225f4aa18c',
      publishName: 'model1',
      reservedBudgetInHours: 5,
      status: 'Completed',
      trainedAt: '2017-12-19T15:47:02Z',
      trainingType: 'Regular',
    },
    {
      created: '2017-12-19T15:46:59Z',
      exportable: false,
      exportableTo: ['ONNX', 'DockerFile', 'TensorFlow', 'CoreML'],
      id: '3adaf7b2-18fc-4376-9da4-b5ea160a7cf5',
      lastModified: '2017-12-19T15:46:59Z',
      name: 'Iteration 3',
      projectId: '64b822c5-8082-4b36-a426-27225f4aa18c',
      publishName: '',
      reservedBudgetInHours: 0,
      status: 'New',
      trainingType: 'Regular',
    },
  ],
}
export const SuccessfulGetProjectRequestExample = {
  value: {
    created: '2017-12-18T05:43:18Z',
    description: 'A test project',
    id: 'bc3f7dad-5544-468c-8573-3ef04d55463e',
    lastModified: '2017-12-18T05:43:18Z',
    name: 'My New Project',
    settings: { domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31' },
    thumbnailUri: '',
  },
}
export const SuccessfulGetProjectsRequestExample = {
  value: [
    {
      created: '2017-12-18T05:43:18Z',
      description: '',
      id: 'bc3f7dad-5544-468c-8573-3ef04d55463e',
      lastModified: '2017-12-18T05:43:18Z',
      name: 'My New Project',
      settings: { domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31' },
      thumbnailUri: '',
    },
  ],
}
export const SuccessfulGetTagRequestExample = {
  value: {
    description: 'Description of Tag1',
    id: '9e27bc1b-7ae7-4e3b-a4e5-36153479dc01',
    imageCount: 0,
    name: 'Tag1',
    type: 'Regular',
  },
}
export const SuccessfulGetTaggedImageCountRequestExample = { value: '10' }
export const SuccessfulGetTaggedImagesRequestExample = { value: [] }
export const SuccessfulGetTagsRequestExample = {
  value: [
    {
      description: 'Description of Tag1',
      id: '9e27bc1b-7ae7-4e3b-a4e5-36153479dc01',
      imageCount: 0,
      name: 'Tag1',
      type: 'Regular',
    },
  ],
}
export const SuccessfulGetUntaggedImageCountRequestExample = { value: '10' }
export const SuccessfulGetUntaggedImagesRequestExample = { value: [] }
export const SuccessfulImportProjectRequestExample = {
  value: {
    created: '2019-10-06T05:43:18Z',
    description: '',
    id: 'bc3f7dad-5544-468c-8573-3ef04d55463e',
    lastModified: '2019-10-06T05:43:18Z',
    name: 'Import Project',
    settings: { domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31' },
    status: 'Importing',
    thumbnailUri: '',
  },
}
export const SuccessfulPublishIterationRequestExample = { value: true }
export const SuccessfulQueryPredictionsRequestExample = {
  value: {
    results: [
      {
        created: '2018-01-31T20:18:26Z',
        domain: 'b30a91ae-e3c1-4f73-a81e-c270bff27c39',
        id: 'dfd2d346-3ed5-4e1e-857d-af4e32cec042',
        iteration: 'b7b9d99c-a2c6-4658-9900-a98d2ff5bc66',
        originalImageUri: '<image uri>',
        predictions: [
          { probability: 1, tagId: 'b5f7e6a2-a481-49a6-afec-a7cef1af3544', tagName: 'Tag 1' },
          {
            probability: 3.60627153e-12,
            tagId: '45619cda-d1c9-4bc8-a3e1-87c5d81adbc3',
            tagName: 'Tag 2',
          },
        ],
        project: '8988643a-ae70-447d-9a22-15c4255e5ecb',
        resizedImageUri: '<resized image uri>',
        thumbnailUri: '<thumbnail uri>',
      },
    ],
    token: {
      application: '',
      continuation: '',
      maxCount: 0,
      orderBy: 'Newest',
      session: '1:286613',
      tags: [{ id: 'b5f7e6a2-a481-49a6-afec-a7cef1af3544', maxThreshold: 1, minThreshold: 0.9 }],
    },
  },
}
export const SuccessfulQuerySuggestedImageCountRequestExample = {
  value: { 'b5f7e6a2-a481-49a6-afec-a7cef1af3544': 1 },
}
export const SuccessfulQuerySuggestedImagesRequestExample = {
  value: {
    results: [
      {
        created: '2018-01-31T20:18:26Z',
        domain: 'b30a91ae-e3c1-4f73-a81e-c270bff27c39',
        id: 'dfd2d346-3ed5-4e1e-857d-af4e32cec042',
        iteration: 'b7b9d99c-a2c6-4658-9900-a98d2ff5bc66',
        originalImageUri: '<image uri>',
        predictions: [
          { probability: 1, tagId: 'b5f7e6a2-a481-49a6-afec-a7cef1af3544', tagName: 'Tag 1' },
          {
            probability: 3.60627153e-12,
            tagId: '45619cda-d1c9-4bc8-a3e1-87c5d81adbc3',
            tagName: 'Tag 2',
          },
        ],
        project: '8988643a-ae70-447d-9a22-15c4255e5ecb',
        resizedImageUri: '<resized image uri>',
        thumbnailUri: '<thumbnail uri>',
      },
    ],
    token: {
      continuation: '',
      maxCount: 0,
      session: '1:286613',
      sortBy: 'Newest',
      tagIds: ['b5f7e6a2-a481-49a6-afec-a7cef1af3544'],
    },
  },
}
export const SuccessfulQuickTestImageUrlRequestExample = {
  value: {
    created: '2017-12-19T14:21:41Z',
    id: '951098b2-9b69-427b-bddb-d5cb618874e3',
    iteration: 'fe1e83c4-6f50-4899-9544-6bb08cf0e15a',
    predictions: [
      {
        probability: 0.05149666,
        tagId: 'e31ff107-5505-4753-be42-b369b21b026c',
        tagName: 'Hemlock',
      },
      { probability: 0, tagId: '349d72ac-0948-4d51-b1e4-c14a1f9b848a', tagName: 'Japanese Cherry' },
    ],
    project: '64b822c5-8082-4b36-a426-27225f4aa18c',
  },
}
export const SuccessfulQuickTestImageRequestExample = {
  value: {
    created: '2017-12-19T14:21:41Z',
    id: '951098b2-9b69-427b-bddb-d5cb618874e3',
    iteration: 'fe1e83c4-6f50-4899-9544-6bb08cf0e15a',
    predictions: [
      {
        probability: 0.05149666,
        tagId: 'e31ff107-5505-4753-be42-b369b21b026c',
        tagName: 'Hemlock',
      },
      { probability: 0, tagId: '349d72ac-0948-4d51-b1e4-c14a1f9b848a', tagName: 'Japanese Cherry' },
    ],
    project: '64b822c5-8082-4b36-a426-27225f4aa18c',
  },
}
export const SuccessfulSuggestTagsAndRegionsRequestExample = {
  value: [
    {
      created: '2019-07-08T13:43:18Z',
      id: '8497e814-23cc-47d7-b24b-691cef0bcec9',
      iteration: 'ce271ee4-cc13-460f-b66f-993f8005522d',
      predictionUncertainty: 0.32,
      predictions: [
        { probability: 1, tagId: 'b5f7e6a2-a481-49a6-afec-a7cef1af3544', tagName: 'Tag 1' },
        {
          probability: 3.60627153e-12,
          tagId: '45619cda-d1c9-4bc8-a3e1-87c5d81adbc3',
          tagName: 'Tag 2',
        },
      ],
      project: 'bc3f7dad-5544-468c-8573-3ef04d55463e',
    },
  ],
}
export const SuccessfulTrainProjectRequestExample = {
  value: {
    created: '2017-12-18T22:40:36Z',
    exportable: false,
    exportableTo: ['ONNX', 'DockerFile', 'TensorFlow', 'CoreML'],
    id: 'e31a14ab-5d78-4f7b-a267-3a1e4fd8a758',
    lastModified: '2017-12-19T15:46:58Z',
    name: 'Iteration 2',
    projectId: '64b822c5-8082-4b36-a426-27225f4aa18c',
    publishName: '',
    reservedBudgetInHours: 0,
    status: 'Training',
    trainingType: 'Regular',
  },
}
export const SuccessfulUpdateIterationRequestExample = {
  value: {
    created: '2017-12-18T22:40:36Z',
    domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31',
    exportable: false,
    exportableTo: ['ONNX', 'DockerFile', 'TensorFlow', 'CoreML'],
    id: 'e31a14ab-5d78-4f7b-a267-3a1e4fd8a758',
    lastModified: '2017-12-19T15:53:07Z',
    name: 'Best Iteration',
    projectId: '64b822c5-8082-4b36-a426-27225f4aa18c',
    publishName: '',
    reservedBudgetInHours: 0,
    status: 'Completed',
    trainedAt: '2017-12-19T15:47:02Z',
    trainingType: 'Regular',
  },
}
export const SuccessfulUpdateProjectRequestExample = {
  value: {
    created: '2017-12-18T05:43:18Z',
    description: 'A new Description',
    id: 'bc3f7dad-5544-468c-8573-3ef04d55463e',
    lastModified: '2017-12-18T05:43:19Z',
    name: 'New Project Name',
    settings: { domainId: 'ee85a74c-405e-4adc-bb47-ffa8ca0c9f31' },
    thumbnailUri: '',
  },
}
export const SuccessfulUpdateTagRequestExample = {
  value: {
    description: 'Better description',
    id: '9e27bc1b-7ae7-4e3b-a4e5-36153479dc01',
    imageCount: 0,
    name: 'Better Tag Name',
    type: 'Regular',
  },
}

export const getDomainsHandler = defineHandler({ response: z.array(DomainSchema) })

export const getDomainsDomainIdHandler = defineHandler({
  param: z.object({ domainId: z.uuid() }),
  response: DomainSchema,
})

export const getProjectsHandler = defineHandler({ response: z.array(ProjectSchema) })

export const postProjectsHandler = defineHandler({
  query: z.object({
    name: z.string(),
    description: z.string().exactOptional(),
    domainId: z.uuid().exactOptional(),
    classificationType: z.enum(['Multiclass', 'Multilabel']).exactOptional(),
    targetExportPlatforms: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
      )
      .exactOptional(),
  }),
  response: ProjectSchema,
})

export const postProjectsImportHandler = defineHandler({
  query: z.object({ token: z.string() }),
  response: ProjectSchema,
})

export const getProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  response: ProjectSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  form: z
    .object({
      created: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Gets the date this project was created.', readOnly: true })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the description of the project.', readOnly: false }),
      drModeEnabled: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description:
                'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      id: z.uuid().meta({ description: 'Gets the project id.', readOnly: true }).exactOptional(),
      lastModified: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Gets the date this project was last modified.', readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Gets or sets the name of the project.', readOnly: false }),
      settings: z
        .object({
          classificationType: z
            .enum(['Multiclass', 'Multilabel'])
            .nullable()
            .meta({
              description: 'Gets or sets the classification type of the project.',
              readOnly: false,
            })
            .exactOptional(),
          detectionParameters: z
            .string()
            .meta({ description: 'Detection parameters in use, if any.', readOnly: true })
            .exactOptional(),
          domainId: z
            .uuid()
            .meta({
              description: 'Gets or sets the id of the Domain to use with this project.',
              readOnly: false,
            })
            .exactOptional(),
          imageProcessingSettings: z
            .object({
              augmentationMethods: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .record(z.string(), z.stringbool())
                    .nullable()
                    .meta({
                      description:
                        'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
                      readOnly: false,
                    }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'Represents image preprocessing settings used by image augmentation.',
            })
            .exactOptional(),
          targetExportPlatforms: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
            )
            .meta({
              description:
                'A list of ExportPlatform that the trained model should be able to support.',
              readOnly: false,
            })
            .exactOptional(),
          useNegativeSet: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .stringbool()
                .nullable()
                .meta({ description: 'Indicates if negative set is being used.', readOnly: true }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Represents settings associated with a project.' }),
      status: z
        .enum(['Succeeded', 'Importing', 'Failed'])
        .meta({ description: 'Gets the status of the project.', readOnly: false })
        .exactOptional(),
      thumbnailUri: z
        .string()
        .meta({ description: 'Gets the thumbnail url representing the image.', readOnly: true })
        .exactOptional(),
    })
    .meta({ description: 'Represents a project.' }),
  json: ProjectSchema,
  response: ProjectSchema,
})

export const getProjectsProjectIdExportHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  response: ProjectExportSchema,
})

export const postProjectsProjectIdImagesHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).min(0).max(20),
      )
      .exactOptional(),
  }),
  form: z.object({
    imageData: z
      .file()
      .meta({
        description:
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
      }),
  }),
  response: ImageCreateSummarySchema,
})

export const deleteProjectsProjectIdImagesHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    imageIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).min(0).max(256),
      )
      .exactOptional(),
    allImages: z.stringbool().exactOptional(),
    allIterations: z.stringbool().exactOptional(),
  }),
})

export const postProjectsProjectIdImagesFilesHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  form: z.object({
    images: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            contents: z.string().meta({ readOnly: false }).exactOptional(),
            name: z.string().meta({ readOnly: false }).exactOptional(),
            regions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Height.', readOnly: false }),
                    left: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
                    tagId: z
                      .uuid()
                      .meta({
                        description: 'Id of the tag associated with this region.',
                        readOnly: false,
                      }),
                    top: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
                    width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Width.', readOnly: false }),
                  }),
                ),
              )
              .meta({ readOnly: false })
              .exactOptional(),
            tagIds: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .meta({ readOnly: false })
              .exactOptional(),
          }),
        ),
      )
      .meta({ readOnly: false })
      .exactOptional(),
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ readOnly: false })
      .exactOptional(),
  }),
  json: ImageFileCreateBatchSchema,
  response: ImageCreateSummarySchema,
})

export const getProjectsProjectIdImagesIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    imageIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).min(0).max(256),
      )
      .exactOptional(),
    iterationId: z.uuid().exactOptional(),
  }),
  response: z.array(ImageSchema),
})

export const postProjectsProjectIdImagesPredictionsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  form: z.object({
    images: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.uuid().meta({ description: 'Id of the image.', readOnly: false }).exactOptional(),
            regions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Height.', readOnly: false }),
                    left: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
                    tagId: z
                      .uuid()
                      .meta({
                        description: 'Id of the tag associated with this region.',
                        readOnly: false,
                      }),
                    top: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
                    width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Width.', readOnly: false }),
                  }),
                ),
              )
              .meta({ readOnly: false })
              .exactOptional(),
            tagIds: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .meta({ readOnly: false })
              .exactOptional(),
          }),
        ),
      )
      .meta({ readOnly: false })
      .exactOptional(),
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ readOnly: false })
      .exactOptional(),
  }),
  json: ImageIdCreateBatchSchema,
  response: ImageCreateSummarySchema,
})

export const postProjectsProjectIdImagesRegionsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  form: z
    .object({
      regions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                height: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32(),
                  )
                  .meta({ description: 'Height.', readOnly: false }),
                imageId: z.uuid().meta({ description: 'Id of the image.', readOnly: false }),
                left: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32(),
                  )
                  .meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
                tagId: z
                  .uuid()
                  .meta({
                    description: 'Id of the tag associated with this region.',
                    readOnly: false,
                  }),
                top: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32(),
                  )
                  .meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
                width: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32(),
                  )
                  .meta({ description: 'Width.', readOnly: false }),
              })
              .meta({ description: 'Entry associating a region to an image.' }),
          ),
        )
        .meta({ readOnly: false })
        .exactOptional(),
    })
    .meta({ description: 'Batch of image region information to create.' }),
  json: ImageRegionCreateBatchSchema,
  response: ImageRegionCreateSummarySchema,
})

export const deleteProjectsProjectIdImagesRegionsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    regionIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).min(0).max(64),
    ),
  }),
})

export const postProjectsProjectIdImagesSuggestedHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({ iterationId: z.uuid() }),
  form: z
    .object({
      continuation: z
        .string()
        .meta({
          description:
            'Continuation Id for database pagination. Initially null but later used to paginate.',
          readOnly: false,
        })
        .exactOptional(),
      maxCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description: 'Maximum number of results you want to be returned in the response.',
          readOnly: false,
        })
        .exactOptional(),
      session: z
        .string()
        .meta({
          description:
            'SessionId for database query. Initially set to null but later used to paginate.',
          readOnly: false,
        })
        .exactOptional(),
      sortBy: z
        .enum(['UncertaintyAscending', 'UncertaintyDescending'])
        .meta({ description: 'OrderBy. Ordering mechanism for your results.', readOnly: false })
        .exactOptional(),
      tagIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .meta({
          description: 'Existing TagIds in project to filter suggested tags on.',
          readOnly: false,
        })
        .exactOptional(),
      threshold: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Confidence threshold to filter suggested tags on.', readOnly: false })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
    }),
  json: SuggestedTagAndRegionQueryTokenSchema,
  response: SuggestedTagAndRegionQuerySchema,
})

export const postProjectsProjectIdImagesSuggestedCountHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({ iterationId: z.uuid() }),
  form: z
    .object({
      tagIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .meta({
          description: 'Existing TagIds in project to get suggested tags count for.',
          readOnly: false,
        })
        .exactOptional(),
      threshold: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Confidence threshold to filter suggested tags on.', readOnly: false })
        .exactOptional(),
    })
    .meta({
      description:
        'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
    }),
  json: TagFilterSchema,
  response: z.record(z.string(), z.int32()),
})

export const getProjectsProjectIdImagesTaggedHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    iterationId: z.uuid().exactOptional(),
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).min(0).max(20),
      )
      .exactOptional(),
    orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(256),
      )
      .default(50)
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(ImageSchema),
})

export const getProjectsProjectIdImagesTaggedCountHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    iterationId: z.uuid().exactOptional(),
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
  }),
  response: z.int32(),
})

export const postProjectsProjectIdImagesTagsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  form: z
    .object({
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTagCreateEntrySchema),
        )
        .meta({ description: 'Image Tag entries to include in this batch.', readOnly: false })
        .exactOptional(),
    })
    .meta({ description: 'Batch of image tags.' }),
  json: ImageTagCreateBatchSchema,
  response: ImageTagCreateSummarySchema,
})

export const deleteProjectsProjectIdImagesTagsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    imageIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).min(0).max(64),
    ),
    tagIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).min(0).max(20),
    ),
  }),
})

export const getProjectsProjectIdImagesUntaggedHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    iterationId: z.uuid().exactOptional(),
    orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(256),
      )
      .default(50)
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(ImageSchema),
})

export const getProjectsProjectIdImagesUntaggedCountHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({ iterationId: z.uuid().exactOptional() }),
  response: z.int32(),
})

export const postProjectsProjectIdImagesUrlsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  form: z.object({
    images: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            regions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Height.', readOnly: false }),
                    left: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
                    tagId: z
                      .uuid()
                      .meta({
                        description: 'Id of the tag associated with this region.',
                        readOnly: false,
                      }),
                    top: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
                    width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.float32(),
                      )
                      .meta({ description: 'Width.', readOnly: false }),
                  }),
                ),
              )
              .meta({ readOnly: false })
              .exactOptional(),
            tagIds: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .meta({ readOnly: false })
              .exactOptional(),
            url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
          }),
        ),
      )
      .meta({ readOnly: false })
      .exactOptional(),
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ readOnly: false })
      .exactOptional(),
  }),
  json: ImageUrlCreateBatchSchema,
  response: ImageCreateSummarySchema,
})

export const postProjectsProjectIdImagesImageIdRegionproposalsHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), imageId: z.uuid() }),
  response: ImageRegionProposalSchema,
})

export const getProjectsProjectIdIterationsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  response: z.array(IterationSchema),
})

export const getProjectsProjectIdIterationsIterationIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
  response: IterationSchema,
})

export const deleteProjectsProjectIdIterationsIterationIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
})

export const patchProjectsProjectIdIterationsIterationIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
  form: z
    .object({
      classificationType: z
        .enum(['Multiclass', 'Multilabel'])
        .nullable()
        .meta({ description: 'Gets the classification type of the project.', readOnly: true })
        .exactOptional(),
      created: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Gets the time this iteration was completed.', readOnly: true })
        .exactOptional(),
      domainId: z
        .uuid()
        .nullable()
        .meta({
          description: 'Get or sets a guid of the domain the iteration has been trained on.',
          readOnly: true,
        })
        .exactOptional(),
      exportable: z
        .stringbool()
        .meta({
          description: 'Whether the iteration can be exported to another format for download.',
          readOnly: true,
        })
        .exactOptional(),
      exportableTo: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
        )
        .meta({ description: 'A set of platforms this iteration can export to.', readOnly: true })
        .exactOptional(),
      id: z
        .uuid()
        .meta({ description: 'Gets the id of the iteration.', readOnly: true })
        .exactOptional(),
      lastModified: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Gets the time this iteration was last modified.', readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Gets or sets the name of the iteration.', readOnly: false }),
      originalPublishResourceId: z
        .string()
        .meta({
          description: 'Resource Provider Id this iteration was originally published to.',
          readOnly: true,
        })
        .exactOptional(),
      projectId: z
        .uuid()
        .meta({ description: 'Gets the project id of the iteration.', readOnly: true })
        .exactOptional(),
      publishName: z
        .string()
        .meta({ description: 'Name of the published model.', readOnly: true })
        .exactOptional(),
      reservedBudgetInHours: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description: 'Gets the reserved advanced training budget for the iteration.',
          readOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'Gets the current iteration status.', readOnly: true })
        .exactOptional(),
      trainedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Gets the time this iteration was last modified.', readOnly: true })
        .exactOptional(),
      trainingTimeInMinutes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Gets the training time for the iteration.', readOnly: true })
        .exactOptional(),
      trainingType: z
        .enum(['Regular', 'Advanced'])
        .meta({ description: 'Gets the training type of the iteration.', readOnly: true })
        .exactOptional(),
    })
    .meta({ description: 'Iteration model to be sent over JSON.' }),
  json: IterationSchema,
  response: IterationSchema,
})

export const getProjectsProjectIdIterationsIterationIdExportHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
  response: z.array(ExportSchema),
})

export const postProjectsProjectIdIterationsIterationIdExportHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
  query: z.object({
    platform: z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
    flavor: z
      .enum(['Linux', 'Windows', 'ONNX10', 'ONNX12', 'ARM', 'TensorFlowNormal', 'TensorFlowLite'])
      .exactOptional(),
  }),
  response: ExportSchema,
})

export const getProjectsProjectIdIterationsIterationIdPerformanceHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
  query: z.object({
    threshold: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    overlapThreshold: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
  response: IterationPerformanceSchema,
})

export const getProjectsProjectIdIterationsIterationIdPerformanceImagesHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
  query: z.object({
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).min(0).max(20),
      )
      .exactOptional(),
    orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(256),
      )
      .default(50)
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(ImagePerformanceSchema),
})

export const getProjectsProjectIdIterationsIterationIdPerformanceImagesCountHandler = defineHandler(
  {
    param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
    query: z.object({
      tagIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
    }),
    response: z.int32(),
  },
)

export const postProjectsProjectIdIterationsIterationIdPublishHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
  query: z.object({ publishName: z.string(), predictionId: z.string() }),
  response: z.boolean(),
})

export const deleteProjectsProjectIdIterationsIterationIdPublishHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), iterationId: z.uuid() }),
})

export const deleteProjectsProjectIdPredictionsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).min(0).max(64),
    ),
  }),
})

export const postProjectsProjectIdPredictionsQueryHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  form: z.object({
    application: z.string().meta({ readOnly: false }).exactOptional(),
    continuation: z.string().meta({ readOnly: false }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: false }).exactOptional(),
    iterationId: z.uuid().nullable().meta({ readOnly: false }).exactOptional(),
    maxCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ readOnly: false })
      .exactOptional(),
    orderBy: z.enum(['Newest', 'Oldest', 'Suggested']).meta({ readOnly: false }).exactOptional(),
    session: z.string().meta({ readOnly: false }).exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ readOnly: false })
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.uuid().meta({ readOnly: false }).exactOptional(),
            maxThreshold: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ readOnly: false })
              .exactOptional(),
            minThreshold: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ readOnly: false })
              .exactOptional(),
          }),
        ),
      )
      .meta({ readOnly: false })
      .exactOptional(),
  }),
  json: PredictionQueryTokenSchema,
  response: PredictionQueryResultSchema,
})

export const postProjectsProjectIdQuicktestImageHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    iterationId: z.uuid().exactOptional(),
    store: z.stringbool().default(true).exactOptional(),
  }),
  form: z.object({
    imageData: z
      .file()
      .meta({
        description:
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
      }),
  }),
  response: ImagePredictionSchema,
})

export const postProjectsProjectIdQuicktestUrlHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    iterationId: z.uuid().exactOptional(),
    store: z.stringbool().default(true).exactOptional(),
  }),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})

export const getProjectsProjectIdTagsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({ iterationId: z.uuid().exactOptional() }),
  response: z.array(TagSchema),
})

export const postProjectsProjectIdTagsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    name: z.string(),
    description: z.string().exactOptional(),
    type: z.enum(['Regular', 'Negative']).exactOptional(),
  }),
  response: TagSchema,
})

export const getProjectsProjectIdTagsTagIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), tagId: z.uuid() }),
  query: z.object({ iterationId: z.uuid().exactOptional() }),
  response: TagSchema,
})

export const deleteProjectsProjectIdTagsTagIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), tagId: z.uuid() }),
})

export const patchProjectsProjectIdTagsTagIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), tagId: z.uuid() }),
  form: z
    .object({
      description: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the description of the tag.', readOnly: false }),
      id: z.uuid().meta({ description: 'Gets the Tag ID.', readOnly: true }).exactOptional(),
      imageCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Gets the number of images with this tag.', readOnly: true })
        .exactOptional(),
      name: z.string().meta({ description: 'Gets or sets the name of the tag.', readOnly: false }),
      type: z
        .enum(['Regular', 'Negative'])
        .meta({ description: 'Gets or sets the type of the tag.', readOnly: false }),
    })
    .meta({ description: 'Represents a Tag.' }),
  json: TagSchema,
  response: TagSchema,
})

export const postProjectsProjectIdTagsandregionsSuggestionsHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    iterationId: z.uuid(),
    imageIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).min(0).max(64),
    ),
  }),
  response: z.array(SuggestedTagAndRegionSchema),
})

export const postProjectsProjectIdTrainHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    trainingType: z.enum(['Regular', 'Advanced']).exactOptional(),
    reservedBudgetInHours: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    forceTrain: z.stringbool().default(false).exactOptional(),
    notificationEmailAddress: z.string().exactOptional(),
  }),
  form: z
    .object({
      selectedTags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .meta({
          description:
            'List of tags selected for this training session, other tags in the project will be ignored.',
          readOnly: false,
        })
        .exactOptional(),
    })
    .meta({ description: 'Parameters used for training.' }),
  json: TrainingParametersSchema,
  response: IterationSchema,
})
