import { t } from 'elysia'

export const BoundingBoxSchema = t.Object(
  {
    height: t.Number({ format: 'float', description: 'Height.', readOnly: false }),
    left: t.Number({
      format: 'float',
      description: 'Coordinate of the left boundary.',
      readOnly: false,
    }),
    top: t.Number({
      format: 'float',
      description: 'Coordinate of the top boundary.',
      readOnly: false,
    }),
    width: t.Number({ format: 'float', description: 'Width.', readOnly: false }),
  },
  { description: 'Bounding box that defines a region of an image.' },
)

export const CustomVisionErrorSchema = t.Object({
  code: t.UnionEnum(
    [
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
    ],
    { description: 'The error code.', default: undefined },
  ),
  message: t.String({ description: 'A message explaining the error reported by the service.' }),
})

export const DomainSchema = t.Object({
  enabled: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  exportable: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.ReadonlyOptional(
    t.UnionEnum(['Classification', 'ObjectDetection'], { readOnly: true, default: undefined }),
  ),
})

export const ExportSchema = t.Object({
  downloadUri: t.ReadonlyOptional(
    t.String({ description: 'URI used to download the model.', readOnly: true }),
  ),
  flavor: t.ReadonlyOptional(
    t.Union([
      t.UnionEnum(
        ['Linux', 'Windows', 'ONNX10', 'ONNX12', 'ARM', 'TensorFlowNormal', 'TensorFlowLite'],
        {
          description:
            'Flavor of the export. These are specializations of the export platform.\r\nDocker platform has valid flavors: Linux, Windows, ARM.\r\nTensorflow platform has valid flavors: TensorFlowNormal, TensorFlowLite.\r\nONNX platform has valid flavors: ONNX10, ONNX12.',
          readOnly: true,
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  newerVersionAvailable: t.ReadonlyOptional(
    t.Boolean({
      description:
        'Indicates an updated version of the export package is available and should be re-exported for the latest changes.',
      readOnly: true,
    }),
  ),
  platform: t.ReadonlyOptional(
    t.UnionEnum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'], {
      description: 'Platform of the export.',
      readOnly: true,
      default: undefined,
    }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(['Exporting', 'Failed', 'Done'], {
      description: 'Status of the export.',
      readOnly: true,
      default: undefined,
    }),
  ),
})

export const ImageRegionSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ readOnly: true })),
  height: t.Number({ format: 'float', description: 'Height.', readOnly: false }),
  left: t.Number({
    format: 'float',
    description: 'Coordinate of the left boundary.',
    readOnly: false,
  }),
  regionId: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  tagId: t.String({
    format: 'uuid',
    description: 'Id of the tag associated with this region.',
    readOnly: false,
  }),
  tagName: t.ReadonlyOptional(t.String({ readOnly: true })),
  top: t.Number({
    format: 'float',
    description: 'Coordinate of the top boundary.',
    readOnly: false,
  }),
  width: t.Number({ format: 'float', description: 'Width.', readOnly: false }),
})

export const ImageTagSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ readOnly: true })),
  tagId: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  tagName: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const ImageSchema = t.Object(
  {
    created: t.ReadonlyOptional(
      t.Date({ description: 'Date the image was created.', readOnly: true }),
    ),
    height: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of the image.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Id of the image.', readOnly: true }),
    ),
    originalImageUri: t.ReadonlyOptional(
      t.String({ description: 'The URI to the original uploaded image.', readOnly: true }),
    ),
    regions: t.ReadonlyOptional(
      t.Union([
        t.Array(ImageRegionSchema, {
          description: 'Regions associated with this image.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    resizedImageUri: t.ReadonlyOptional(
      t.String({
        description: 'The URI to the (resized) image used for training.',
        readOnly: true,
      }),
    ),
    tags: t.ReadonlyOptional(
      t.Union([
        t.Array(ImageTagSchema, {
          description: 'Tags associated with this image.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    thumbnailUri: t.ReadonlyOptional(
      t.String({ description: 'The URI to the thumbnail of the original image.', readOnly: true }),
    ),
    width: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of the image.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Image model to be sent as JSON.' },
)

export const ImageCreateResultSchema = t.Object({
  image: t.Optional(ImageSchema),
  sourceUrl: t.ReadonlyOptional(
    t.String({ description: 'Source URL of the image.', readOnly: true }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Status of the image creation.', readOnly: true, default: undefined },
    ),
  ),
})

export const ImageCreateSummarySchema = t.Object({
  images: t.ReadonlyOptional(
    t.Array(ImageCreateResultSchema, {
      description: 'List of the image creation results.',
      readOnly: true,
    }),
  ),
  isBatchSuccessful: t.ReadonlyOptional(
    t.Boolean({
      description:
        'True if all of the images in the batch were created successfully, otherwise false.',
      readOnly: true,
    }),
  ),
})

export const RegionSchema = t.Object({
  height: t.Number({ format: 'float', description: 'Height.', readOnly: false }),
  left: t.Number({
    format: 'float',
    description: 'Coordinate of the left boundary.',
    readOnly: false,
  }),
  tagId: t.String({
    format: 'uuid',
    description: 'Id of the tag associated with this region.',
    readOnly: false,
  }),
  top: t.Number({
    format: 'float',
    description: 'Coordinate of the top boundary.',
    readOnly: false,
  }),
  width: t.Number({ format: 'float', description: 'Width.', readOnly: false }),
})

export const ImageFileCreateEntrySchema = t.Object({
  contents: t.Optional(t.String({ format: 'byte', readOnly: false })),
  name: t.Optional(t.String({ readOnly: false })),
  regions: t.Optional(t.Array(RegionSchema, { readOnly: false })),
  tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { readOnly: false })),
})

export const ImageFileCreateBatchSchema = t.Object({
  images: t.Optional(t.Array(ImageFileCreateEntrySchema, { readOnly: false })),
  tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { readOnly: false })),
})

export const ImageIdCreateEntrySchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'Id of the image.', readOnly: false })),
  regions: t.Optional(t.Array(RegionSchema, { readOnly: false })),
  tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { readOnly: false })),
})

export const ImageIdCreateBatchSchema = t.Object({
  images: t.Optional(t.Array(ImageIdCreateEntrySchema, { readOnly: false })),
  tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { readOnly: false })),
})

export const PredictionSchema = t.Object(
  {
    boundingBox: t.Optional(BoundingBoxSchema),
    probability: t.ReadonlyOptional(
      t.Number({ format: 'float', description: 'Probability of the tag.', readOnly: true }),
    ),
    tagId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Id of the predicted tag.', readOnly: true }),
    ),
    tagName: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Name of the predicted tag.', readOnly: true }), t.Null()]),
    ),
  },
  { description: 'Prediction result.' },
)

export const ImagePerformanceSchema = t.Object(
  {
    created: t.ReadonlyOptional(t.Date({ readOnly: true })),
    height: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    imageUri: t.ReadonlyOptional(t.String({ readOnly: true })),
    predictions: t.ReadonlyOptional(
      t.Union([t.Array(PredictionSchema, { readOnly: true }), t.Null()]),
    ),
    regions: t.ReadonlyOptional(
      t.Union([t.Array(ImageRegionSchema, { readOnly: true }), t.Null()]),
    ),
    tags: t.ReadonlyOptional(t.Union([t.Array(ImageTagSchema, { readOnly: true }), t.Null()])),
    thumbnailUri: t.ReadonlyOptional(t.String({ readOnly: true })),
    width: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
  },
  { description: 'Image performance model.' },
)

export const ImagePredictionSchema = t.Object(
  {
    created: t.ReadonlyOptional(
      t.Date({ description: 'Date this prediction was created.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Prediction Id.', readOnly: true }),
    ),
    iteration: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Iteration Id.', readOnly: true }),
    ),
    predictions: t.ReadonlyOptional(
      t.Array(PredictionSchema, { description: 'List of predictions.', readOnly: true }),
    ),
    project: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Project Id.', readOnly: true }),
    ),
  },
  { description: 'Result of an image prediction request.' },
)

export const ImageProcessingSettingsSchema = t.Object(
  {
    augmentationMethods: t.Optional(
      t.Union([
        t.Record(t.String(), t.Boolean(), {
          description:
            'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
          readOnly: false,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Represents image preprocessing settings used by image augmentation.' },
)

export const ImageRegionCreateEntrySchema = t.Object(
  {
    height: t.Number({ format: 'float', description: 'Height.', readOnly: false }),
    imageId: t.String({ format: 'uuid', description: 'Id of the image.', readOnly: false }),
    left: t.Number({
      format: 'float',
      description: 'Coordinate of the left boundary.',
      readOnly: false,
    }),
    tagId: t.String({
      format: 'uuid',
      description: 'Id of the tag associated with this region.',
      readOnly: false,
    }),
    top: t.Number({
      format: 'float',
      description: 'Coordinate of the top boundary.',
      readOnly: false,
    }),
    width: t.Number({ format: 'float', description: 'Width.', readOnly: false }),
  },
  { description: 'Entry associating a region to an image.' },
)

export const ImageRegionCreateBatchSchema = t.Object(
  { regions: t.Optional(t.Array(ImageRegionCreateEntrySchema, { readOnly: false })) },
  { description: 'Batch of image region information to create.' },
)

export const ImageRegionCreateResultSchema = t.Object({
  created: t.ReadonlyOptional(t.Date({ readOnly: true })),
  height: t.Number({ format: 'float', description: 'Height.', readOnly: false }),
  imageId: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  left: t.Number({
    format: 'float',
    description: 'Coordinate of the left boundary.',
    readOnly: false,
  }),
  regionId: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  tagId: t.String({
    format: 'uuid',
    description: 'Id of the tag associated with this region.',
    readOnly: false,
  }),
  tagName: t.ReadonlyOptional(t.String({ readOnly: true })),
  top: t.Number({
    format: 'float',
    description: 'Coordinate of the top boundary.',
    readOnly: false,
  }),
  width: t.Number({ format: 'float', description: 'Width.', readOnly: false }),
})

export const ImageRegionCreateSummarySchema = t.Object({
  created: t.Optional(
    t.Union([t.Array(ImageRegionCreateResultSchema, { readOnly: false }), t.Null()]),
  ),
  duplicated: t.Optional(
    t.Union([t.Array(ImageRegionCreateEntrySchema, { readOnly: false }), t.Null()]),
  ),
  exceeded: t.Optional(
    t.Union([t.Array(ImageRegionCreateEntrySchema, { readOnly: false }), t.Null()]),
  ),
})

export const RegionProposalSchema = t.Object({
  boundingBox: t.Optional(BoundingBoxSchema),
  confidence: t.ReadonlyOptional(t.Number({ format: 'float', readOnly: true })),
})

export const ImageRegionProposalSchema = t.Object({
  imageId: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  projectId: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  proposals: t.ReadonlyOptional(t.Array(RegionProposalSchema, { readOnly: true })),
})

export const ImageTagCreateEntrySchema = t.Object(
  {
    imageId: t.Optional(
      t.String({ format: 'uuid', description: 'Id of the image.', readOnly: false }),
    ),
    tagId: t.Optional(t.String({ format: 'uuid', description: 'Id of the tag.', readOnly: false })),
  },
  { description: 'Entry associating a tag to an image.' },
)

export const ImageTagCreateBatchSchema = t.Object(
  {
    tags: t.Optional(
      t.Array(ImageTagCreateEntrySchema, {
        description: 'Image Tag entries to include in this batch.',
        readOnly: false,
      }),
    ),
  },
  { description: 'Batch of image tags.' },
)

export const ImageTagCreateSummarySchema = t.Object({
  created: t.Optional(t.Union([t.Array(ImageTagCreateEntrySchema, { readOnly: false }), t.Null()])),
  duplicated: t.Optional(
    t.Union([t.Array(ImageTagCreateEntrySchema, { readOnly: false }), t.Null()]),
  ),
  exceeded: t.Optional(
    t.Union([t.Array(ImageTagCreateEntrySchema, { readOnly: false }), t.Null()]),
  ),
})

export const ImageUrlSchema = t.Object(
  { url: t.String({ description: 'Url of the image.', readOnly: false }) },
  { description: 'Image url.' },
)

export const ImageUrlCreateEntrySchema = t.Object({
  regions: t.Optional(t.Array(RegionSchema, { readOnly: false })),
  tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { readOnly: false })),
  url: t.String({ description: 'Url of the image.', readOnly: false }),
})

export const ImageUrlCreateBatchSchema = t.Object({
  images: t.Optional(t.Array(ImageUrlCreateEntrySchema, { readOnly: false })),
  tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { readOnly: false })),
})

export const IterationSchema = t.Object(
  {
    classificationType: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(['Multiclass', 'Multilabel'], {
          description: 'Gets the classification type of the project.',
          readOnly: true,
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'Gets the time this iteration was completed.', readOnly: true }),
    ),
    domainId: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Get or sets a guid of the domain the iteration has been trained on.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    exportable: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the iteration can be exported to another format for download.',
        readOnly: true,
      }),
    ),
    exportableTo: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'], {
          default: undefined,
        }),
        { description: 'A set of platforms this iteration can export to.', readOnly: true },
      ),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the id of the iteration.', readOnly: true }),
    ),
    lastModified: t.ReadonlyOptional(
      t.Date({ description: 'Gets the time this iteration was last modified.', readOnly: true }),
    ),
    name: t.String({ description: 'Gets or sets the name of the iteration.', readOnly: false }),
    originalPublishResourceId: t.ReadonlyOptional(
      t.String({
        description: 'Resource Provider Id this iteration was originally published to.',
        readOnly: true,
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'Gets the project id of the iteration.',
        readOnly: true,
      }),
    ),
    publishName: t.ReadonlyOptional(
      t.String({ description: 'Name of the published model.', readOnly: true }),
    ),
    reservedBudgetInHours: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the reserved advanced training budget for the iteration.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.String({ description: 'Gets the current iteration status.', readOnly: true }),
    ),
    trainedAt: t.ReadonlyOptional(
      t.Union([
        t.Date({ description: 'Gets the time this iteration was last modified.', readOnly: true }),
        t.Null(),
      ]),
    ),
    trainingTimeInMinutes: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the training time for the iteration.',
        readOnly: true,
      }),
    ),
    trainingType: t.ReadonlyOptional(
      t.UnionEnum(['Regular', 'Advanced'], {
        description: 'Gets the training type of the iteration.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Iteration model to be sent over JSON.' },
)

export const TagPerformanceSchema = t.Object(
  {
    averagePrecision: t.ReadonlyOptional(
      t.Union([
        t.Number({
          format: 'float',
          description: 'Gets the average precision when applicable.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
    precision: t.ReadonlyOptional(
      t.Number({ format: 'float', description: 'Gets the precision.', readOnly: true }),
    ),
    precisionStdDeviation: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description: 'Gets the standard deviation for the precision.',
        readOnly: true,
      }),
    ),
    recall: t.ReadonlyOptional(
      t.Number({ format: 'float', description: 'Gets the recall.', readOnly: true }),
    ),
    recallStdDeviation: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description: 'Gets the standard deviation for the recall.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents performance data for a particular tag in a trained iteration.' },
)

export const IterationPerformanceSchema = t.Object(
  {
    averagePrecision: t.ReadonlyOptional(
      t.Union([
        t.Number({
          format: 'float',
          description: 'Gets the average precision when applicable.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    perTagPerformance: t.ReadonlyOptional(
      t.Array(TagPerformanceSchema, {
        description: 'Gets the per-tag performance details for this iteration.',
        readOnly: true,
      }),
    ),
    precision: t.ReadonlyOptional(
      t.Number({ format: 'float', description: 'Gets the precision.', readOnly: true }),
    ),
    precisionStdDeviation: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description: 'Gets the standard deviation for the precision.',
        readOnly: true,
      }),
    ),
    recall: t.ReadonlyOptional(
      t.Number({ format: 'float', description: 'Gets the recall.', readOnly: true }),
    ),
    recallStdDeviation: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description: 'Gets the standard deviation for the recall.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the detailed performance data for a trained iteration.' },
)

export const StoredImagePredictionSchema = t.Object(
  {
    created: t.ReadonlyOptional(
      t.Date({ description: 'Date this prediction was created.', readOnly: true }),
    ),
    domain: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Domain used for the prediction.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Prediction Id.', readOnly: true }),
    ),
    iteration: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Iteration Id.', readOnly: true }),
    ),
    originalImageUri: t.ReadonlyOptional(
      t.String({ description: 'The URI to the original prediction image.', readOnly: true }),
    ),
    predictions: t.ReadonlyOptional(
      t.Array(PredictionSchema, { description: 'List of predictions.', readOnly: true }),
    ),
    project: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Project Id.', readOnly: true }),
    ),
    resizedImageUri: t.ReadonlyOptional(
      t.String({ description: 'The URI to the (resized) prediction image.', readOnly: true }),
    ),
    thumbnailUri: t.ReadonlyOptional(
      t.String({
        description: 'The URI to the thumbnail of the original prediction image.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Result of an image prediction request.' },
)

export const PredictionQueryTagSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', readOnly: false })),
  maxThreshold: t.Optional(t.Number({ format: 'float', readOnly: false })),
  minThreshold: t.Optional(t.Number({ format: 'float', readOnly: false })),
})

export const PredictionQueryTokenSchema = t.Object({
  application: t.Optional(t.String({ readOnly: false })),
  continuation: t.Optional(t.String({ readOnly: false })),
  endTime: t.Optional(t.Union([t.Date({ readOnly: false }), t.Null()])),
  iterationId: t.Optional(t.Union([t.String({ format: 'uuid', readOnly: false }), t.Null()])),
  maxCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: false }),
  ),
  orderBy: t.Optional(
    t.UnionEnum(['Newest', 'Oldest', 'Suggested'], { readOnly: false, default: undefined }),
  ),
  session: t.Optional(t.String({ readOnly: false })),
  startTime: t.Optional(t.Union([t.Date({ readOnly: false }), t.Null()])),
  tags: t.Optional(t.Array(PredictionQueryTagSchema, { readOnly: false })),
})

export const PredictionQueryResultSchema = t.Object(
  {
    results: t.ReadonlyOptional(
      t.Array(StoredImagePredictionSchema, {
        description: 'Result of an prediction request.',
        readOnly: true,
      }),
    ),
    token: t.Optional(PredictionQueryTokenSchema),
  },
  {
    description:
      'Query result of the prediction images that were sent to your prediction endpoint.',
  },
)

export const ProjectSettingsSchema = t.Object(
  {
    classificationType: t.Optional(
      t.Union([
        t.UnionEnum(['Multiclass', 'Multilabel'], {
          description: 'Gets or sets the classification type of the project.',
          readOnly: false,
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    detectionParameters: t.ReadonlyOptional(
      t.String({ description: 'Detection parameters in use, if any.', readOnly: true }),
    ),
    domainId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Gets or sets the id of the Domain to use with this project.',
        readOnly: false,
      }),
    ),
    imageProcessingSettings: t.Optional(ImageProcessingSettingsSchema),
    targetExportPlatforms: t.Optional(
      t.Array(
        t.UnionEnum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'], {
          default: undefined,
        }),
        {
          description: 'A list of ExportPlatform that the trained model should be able to support.',
          readOnly: false,
        },
      ),
    ),
    useNegativeSet: t.ReadonlyOptional(
      t.Union([
        t.Boolean({ description: 'Indicates if negative set is being used.', readOnly: true }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Represents settings associated with a project.' },
)

export const ProjectSchema = t.Object(
  {
    created: t.ReadonlyOptional(
      t.Date({ description: 'Gets the date this project was created.', readOnly: true }),
    ),
    description: t.Union([
      t.String({ description: 'Gets or sets the description of the project.', readOnly: false }),
      t.Null(),
    ]),
    drModeEnabled: t.ReadonlyOptional(
      t.Union([
        t.Boolean({
          description:
            'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the project id.', readOnly: true }),
    ),
    lastModified: t.ReadonlyOptional(
      t.Date({ description: 'Gets the date this project was last modified.', readOnly: true }),
    ),
    name: t.String({ description: 'Gets or sets the name of the project.', readOnly: false }),
    settings: ProjectSettingsSchema,
    status: t.Optional(
      t.UnionEnum(['Succeeded', 'Importing', 'Failed'], {
        description: 'Gets the status of the project.',
        readOnly: false,
        default: undefined,
      }),
    ),
    thumbnailUri: t.ReadonlyOptional(
      t.String({ description: 'Gets the thumbnail url representing the image.', readOnly: true }),
    ),
  },
  { description: 'Represents a project.' },
)

export const ProjectExportSchema = t.Object(
  {
    estimatedImportTimeInMS: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Estimated time this project will take to import, can change based on network connectivity and load between\r\nsource and destination regions.',
        readOnly: true,
      }),
    ),
    imageCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of images that will be exported.',
        readOnly: true,
      }),
    ),
    iterationCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of iterations that will be exported.',
        readOnly: true,
      }),
    ),
    regionCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of regions that will be exported.',
        readOnly: true,
      }),
    ),
    tagCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of tags that will be exported.',
        readOnly: true,
      }),
    ),
    token: t.ReadonlyOptional(
      t.String({
        description:
          'Opaque token that should be passed to ImportProject to perform the import. This token grants access to import this\r\nproject to all that have the token.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents information about a project export.' },
)

export const StoredSuggestedTagAndRegionSchema = t.Object(
  {
    created: t.ReadonlyOptional(
      t.Date({ description: 'Date this prediction was created.', readOnly: true }),
    ),
    domain: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Domain used for the prediction.', readOnly: true }),
    ),
    height: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of the resized image.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Prediction Id.', readOnly: true }),
    ),
    iteration: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Iteration Id.', readOnly: true }),
    ),
    originalImageUri: t.ReadonlyOptional(
      t.String({ description: 'The URI to the original prediction image.', readOnly: true }),
    ),
    predictionUncertainty: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Uncertainty (entropy) of suggested tags or regions per image.',
        readOnly: true,
      }),
    ),
    predictions: t.ReadonlyOptional(
      t.Array(PredictionSchema, { description: 'List of predictions.', readOnly: true }),
    ),
    project: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Project Id.', readOnly: true }),
    ),
    resizedImageUri: t.ReadonlyOptional(
      t.String({ description: 'The URI to the (resized) prediction image.', readOnly: true }),
    ),
    thumbnailUri: t.ReadonlyOptional(
      t.String({
        description: 'The URI to the thumbnail of the original prediction image.',
        readOnly: true,
      }),
    ),
    width: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of the resized image.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Result of a suggested tags and regions request of the untagged image.' },
)

export const SuggestedTagAndRegionSchema = t.Object(
  {
    created: t.ReadonlyOptional(
      t.Date({ description: 'Date this prediction was created.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Prediction Id.', readOnly: true }),
    ),
    iteration: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Iteration Id.', readOnly: true }),
    ),
    predictionUncertainty: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Uncertainty (entropy) of suggested tags or regions per image.',
        readOnly: true,
      }),
    ),
    predictions: t.ReadonlyOptional(
      t.Array(PredictionSchema, { description: 'List of predictions.', readOnly: true }),
    ),
    project: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Project Id.', readOnly: true }),
    ),
  },
  { description: 'Result of a suggested tags and regions request.' },
)

export const SuggestedTagAndRegionQueryTokenSchema = t.Object(
  {
    continuation: t.Optional(
      t.String({
        description:
          'Continuation Id for database pagination. Initially null but later used to paginate.',
        readOnly: false,
      }),
    ),
    maxCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of results you want to be returned in the response.',
        readOnly: false,
      }),
    ),
    session: t.Optional(
      t.String({
        description:
          'SessionId for database query. Initially set to null but later used to paginate.',
        readOnly: false,
      }),
    ),
    sortBy: t.Optional(
      t.UnionEnum(['UncertaintyAscending', 'UncertaintyDescending'], {
        description: 'OrderBy. Ordering mechanism for your results.',
        readOnly: false,
        default: undefined,
      }),
    ),
    tagIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Existing TagIds in project to filter suggested tags on.',
        readOnly: false,
      }),
    ),
    threshold: t.Optional(
      t.Number({
        format: 'double',
        description: 'Confidence threshold to filter suggested tags on.',
        readOnly: false,
      }),
    ),
  },
  {
    description:
      'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
  },
)

export const SuggestedTagAndRegionQuerySchema = t.Object(
  {
    results: t.ReadonlyOptional(
      t.Array(StoredSuggestedTagAndRegionSchema, {
        description: 'Result of a suggested tags and regions request of the untagged image.',
        readOnly: true,
      }),
    ),
    token: t.Optional(SuggestedTagAndRegionQueryTokenSchema),
  },
  {
    description:
      'The array of result images and token containing session and continuation Ids for the next query.',
  },
)

export const TagSchema = t.Object(
  {
    description: t.Union([
      t.String({ description: 'Gets or sets the description of the tag.', readOnly: false }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the Tag ID.', readOnly: true }),
    ),
    imageCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the number of images with this tag.',
        readOnly: true,
      }),
    ),
    name: t.String({ description: 'Gets or sets the name of the tag.', readOnly: false }),
    type: t.UnionEnum(['Regular', 'Negative'], {
      description: 'Gets or sets the type of the tag.',
      readOnly: false,
      default: undefined,
    }),
  },
  { description: 'Represents a Tag.' },
)

export const TagFilterSchema = t.Object(
  {
    tagIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Existing TagIds in project to get suggested tags count for.',
        readOnly: false,
      }),
    ),
    threshold: t.Optional(
      t.Number({
        format: 'double',
        description: 'Confidence threshold to filter suggested tags on.',
        readOnly: false,
      }),
    ),
  },
  {
    description:
      'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
  },
)

export const TrainingParametersSchema = t.Object(
  {
    selectedTags: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'List of tags selected for this training session, other tags in the project will be ignored.',
        readOnly: false,
      }),
    ),
  },
  { description: 'Parameters used for training.' },
)
