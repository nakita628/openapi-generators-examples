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

export const BoundingBoxSchema = Type.Object(
  {
    height: Type.Number({ description: 'Height.', readOnly: false }),
    left: Type.Number({ description: 'Coordinate of the left boundary.', readOnly: false }),
    top: Type.Number({ description: 'Coordinate of the top boundary.', readOnly: false }),
    width: Type.Number({ description: 'Width.', readOnly: false }),
  },
  { ref: 'BoundingBox', description: 'Bounding box that defines a region of an image.' },
)

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const CustomVisionErrorSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('NoError'),
        Type.Literal('BadRequest'),
        Type.Literal('BadRequestExceededBatchSize'),
        Type.Literal('BadRequestNotSupported'),
        Type.Literal('BadRequestInvalidIds'),
        Type.Literal('BadRequestProjectName'),
        Type.Literal('BadRequestProjectNameNotUnique'),
        Type.Literal('BadRequestProjectDescription'),
        Type.Literal('BadRequestProjectUnknownDomain'),
        Type.Literal('BadRequestProjectUnknownClassification'),
        Type.Literal('BadRequestProjectUnsupportedDomainTypeChange'),
        Type.Literal('BadRequestProjectUnsupportedExportPlatform'),
        Type.Literal('BadRequestProjectImagePreprocessingSettings'),
        Type.Literal('BadRequestProjectDuplicated'),
        Type.Literal('BadRequestIterationName'),
        Type.Literal('BadRequestIterationNameNotUnique'),
        Type.Literal('BadRequestIterationDescription'),
        Type.Literal('BadRequestIterationIsNotTrained'),
        Type.Literal('BadRequestIterationValidationFailed'),
        Type.Literal('BadRequestWorkspaceCannotBeModified'),
        Type.Literal('BadRequestWorkspaceNotDeletable'),
        Type.Literal('BadRequestTagName'),
        Type.Literal('BadRequestTagNameNotUnique'),
        Type.Literal('BadRequestTagDescription'),
        Type.Literal('BadRequestTagType'),
        Type.Literal('BadRequestMultipleNegativeTag'),
        Type.Literal('BadRequestImageTags'),
        Type.Literal('BadRequestImageRegions'),
        Type.Literal('BadRequestNegativeAndRegularTagOnSameImage'),
        Type.Literal('BadRequestRequiredParamIsNull'),
        Type.Literal('BadRequestIterationIsPublished'),
        Type.Literal('BadRequestInvalidPublishName'),
        Type.Literal('BadRequestInvalidPublishTarget'),
        Type.Literal('BadRequestUnpublishFailed'),
        Type.Literal('BadRequestIterationNotPublished'),
        Type.Literal('BadRequestSubscriptionApi'),
        Type.Literal('BadRequestExceedProjectLimit'),
        Type.Literal('BadRequestExceedIterationPerProjectLimit'),
        Type.Literal('BadRequestExceedTagPerProjectLimit'),
        Type.Literal('BadRequestExceedTagPerImageLimit'),
        Type.Literal('BadRequestExceededQuota'),
        Type.Literal('BadRequestCannotMigrateProjectWithName'),
        Type.Literal('BadRequestNotLimitedTrial'),
        Type.Literal('BadRequestImageBatch'),
        Type.Literal('BadRequestImageStream'),
        Type.Literal('BadRequestImageUrl'),
        Type.Literal('BadRequestImageFormat'),
        Type.Literal('BadRequestImageSizeBytes'),
        Type.Literal('BadRequestImageExceededCount'),
        Type.Literal('BadRequestTrainingNotNeeded'),
        Type.Literal('BadRequestTrainingNotNeededButTrainingPipelineUpdated'),
        Type.Literal('BadRequestTrainingValidationFailed'),
        Type.Literal('BadRequestClassificationTrainingValidationFailed'),
        Type.Literal('BadRequestMultiClassClassificationTrainingValidationFailed'),
        Type.Literal('BadRequestMultiLabelClassificationTrainingValidationFailed'),
        Type.Literal('BadRequestDetectionTrainingValidationFailed'),
        Type.Literal('BadRequestTrainingAlreadyInProgress'),
        Type.Literal('BadRequestDetectionTrainingNotAllowNegativeTag'),
        Type.Literal('BadRequestInvalidEmailAddress'),
        Type.Literal('BadRequestDomainNotSupportedForAdvancedTraining'),
        Type.Literal('BadRequestExportPlatformNotSupportedForAdvancedTraining'),
        Type.Literal('BadRequestReservedBudgetInHoursNotEnoughForAdvancedTraining'),
        Type.Literal('BadRequestExportValidationFailed'),
        Type.Literal('BadRequestExportAlreadyInProgress'),
        Type.Literal('BadRequestPredictionIdsMissing'),
        Type.Literal('BadRequestPredictionIdsExceededCount'),
        Type.Literal('BadRequestPredictionTagsExceededCount'),
        Type.Literal('BadRequestPredictionResultsExceededCount'),
        Type.Literal('BadRequestPredictionInvalidApplicationName'),
        Type.Literal('BadRequestPredictionInvalidQueryParameters'),
        Type.Literal('BadRequestInvalidImportToken'),
        Type.Literal('BadRequestExportWhileTraining'),
        Type.Literal('BadRequestInvalid'),
        Type.Literal('UnsupportedMediaType'),
        Type.Literal('Forbidden'),
        Type.Literal('ForbiddenUser'),
        Type.Literal('ForbiddenUserResource'),
        Type.Literal('ForbiddenUserSignupDisabled'),
        Type.Literal('ForbiddenUserSignupAllowanceExceeded'),
        Type.Literal('ForbiddenUserDoesNotExist'),
        Type.Literal('ForbiddenUserDisabled'),
        Type.Literal('ForbiddenUserInsufficientCapability'),
        Type.Literal('ForbiddenDRModeEnabled'),
        Type.Literal('ForbiddenInvalid'),
        Type.Literal('NotFound'),
        Type.Literal('NotFoundProject'),
        Type.Literal('NotFoundProjectDefaultIteration'),
        Type.Literal('NotFoundIteration'),
        Type.Literal('NotFoundIterationPerformance'),
        Type.Literal('NotFoundTag'),
        Type.Literal('NotFoundImage'),
        Type.Literal('NotFoundDomain'),
        Type.Literal('NotFoundApimSubscription'),
        Type.Literal('NotFoundInvalid'),
        Type.Literal('Conflict'),
        Type.Literal('ConflictInvalid'),
        Type.Literal('ErrorUnknown'),
        Type.Literal('ErrorIterationCopyFailed'),
        Type.Literal('ErrorPreparePerformanceMigrationFailed'),
        Type.Literal('ErrorProjectInvalidWorkspace'),
        Type.Literal('ErrorProjectInvalidPipelineConfiguration'),
        Type.Literal('ErrorProjectInvalidDomain'),
        Type.Literal('ErrorProjectTrainingRequestFailed'),
        Type.Literal('ErrorProjectImportRequestFailed'),
        Type.Literal('ErrorProjectExportRequestFailed'),
        Type.Literal('ErrorFeaturizationServiceUnavailable'),
        Type.Literal('ErrorFeaturizationQueueTimeout'),
        Type.Literal('ErrorFeaturizationInvalidFeaturizer'),
        Type.Literal('ErrorFeaturizationAugmentationUnavailable'),
        Type.Literal('ErrorFeaturizationUnrecognizedJob'),
        Type.Literal('ErrorFeaturizationAugmentationError'),
        Type.Literal('ErrorExporterInvalidPlatform'),
        Type.Literal('ErrorExporterInvalidFeaturizer'),
        Type.Literal('ErrorExporterInvalidClassifier'),
        Type.Literal('ErrorPredictionServiceUnavailable'),
        Type.Literal('ErrorPredictionModelNotFound'),
        Type.Literal('ErrorPredictionModelNotCached'),
        Type.Literal('ErrorPrediction'),
        Type.Literal('ErrorPredictionStorage'),
        Type.Literal('ErrorRegionProposal'),
        Type.Literal('ErrorInvalid'),
      ],
      { description: 'The error code.' },
    ),
    message: Type.String({
      description: 'A message explaining the error reported by the service.',
    }),
  },
  { ref: 'CustomVisionError' },
)

export type CustomVisionError = Static<typeof CustomVisionErrorSchema>

export const DomainSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ readOnly: true })),
    exportable: Type.Optional(Type.Boolean({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Optional(
      Type.Union([Type.Literal('Classification'), Type.Literal('ObjectDetection')], {
        readOnly: true,
      }),
    ),
  },
  { ref: 'Domain' },
)

export type Domain = Static<typeof DomainSchema>

export const ExportSchema = Type.Object(
  {
    downloadUri: Type.Optional(
      Type.String({ description: 'URI used to download the model.', readOnly: true }),
    ),
    flavor: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('Linux'),
            Type.Literal('Windows'),
            Type.Literal('ONNX10'),
            Type.Literal('ONNX12'),
            Type.Literal('ARM'),
            Type.Literal('TensorFlowNormal'),
            Type.Literal('TensorFlowLite'),
          ],
          {
            description:
              'Flavor of the export. These are specializations of the export platform.\r\nDocker platform has valid flavors: Linux, Windows, ARM.\r\nTensorflow platform has valid flavors: TensorFlowNormal, TensorFlowLite.\r\nONNX platform has valid flavors: ONNX10, ONNX12.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    newerVersionAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates an updated version of the export package is available and should be re-exported for the latest changes.',
        readOnly: true,
      }),
    ),
    platform: Type.Optional(
      Type.Union(
        [
          Type.Literal('CoreML'),
          Type.Literal('TensorFlow'),
          Type.Literal('DockerFile'),
          Type.Literal('ONNX'),
          Type.Literal('VAIDK'),
        ],
        { description: 'Platform of the export.', readOnly: true },
      ),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('Exporting'), Type.Literal('Failed'), Type.Literal('Done')], {
        description: 'Status of the export.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Export' },
)

export type Export = Static<typeof ExportSchema>

export const ImageRegionSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    height: Type.Number({ description: 'Height.', readOnly: false }),
    left: Type.Number({ description: 'Coordinate of the left boundary.', readOnly: false }),
    regionId: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    tagId: Type.String({
      format: 'uuid',
      description: 'Id of the tag associated with this region.',
      readOnly: false,
    }),
    tagName: Type.Optional(Type.String({ readOnly: true })),
    top: Type.Number({ description: 'Coordinate of the top boundary.', readOnly: false }),
    width: Type.Number({ description: 'Width.', readOnly: false }),
  },
  { ref: 'ImageRegion' },
)

export type ImageRegion = Static<typeof ImageRegionSchema>

export const ImageTagSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    tagId: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    tagName: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'ImageTag' },
)

export type ImageTag = Static<typeof ImageTagSchema>

export const ImageSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the image was created.',
        readOnly: true,
      }),
    ),
    height: Type.Optional(Type.Integer({ description: 'Height of the image.', readOnly: true })),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Id of the image.', readOnly: true }),
    ),
    originalImageUri: Type.Optional(
      Type.String({ description: 'The URI to the original uploaded image.', readOnly: true }),
    ),
    regions: Type.Optional(
      Type.Union([
        Type.Array(ImageRegionSchema, {
          description: 'Regions associated with this image.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    resizedImageUri: Type.Optional(
      Type.String({
        description: 'The URI to the (resized) image used for training.',
        readOnly: true,
      }),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(ImageTagSchema, {
          description: 'Tags associated with this image.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    thumbnailUri: Type.Optional(
      Type.String({
        description: 'The URI to the thumbnail of the original image.',
        readOnly: true,
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Width of the image.', readOnly: true })),
  },
  { ref: 'Image', description: 'Image model to be sent as JSON.' },
)

export type Image = Static<typeof ImageSchema>

export const ImageCreateResultSchema = Type.Object(
  {
    image: Type.Optional(ImageSchema),
    sourceUrl: Type.Optional(
      Type.String({ description: 'Source URL of the image.', readOnly: true }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('OK'),
          Type.Literal('OKDuplicate'),
          Type.Literal('ErrorSource'),
          Type.Literal('ErrorImageFormat'),
          Type.Literal('ErrorImageSize'),
          Type.Literal('ErrorStorage'),
          Type.Literal('ErrorLimitExceed'),
          Type.Literal('ErrorTagLimitExceed'),
          Type.Literal('ErrorRegionLimitExceed'),
          Type.Literal('ErrorUnknown'),
          Type.Literal('ErrorNegativeAndRegularTagOnSameImage'),
        ],
        { description: 'Status of the image creation.', readOnly: true },
      ),
    ),
  },
  { ref: 'ImageCreateResult' },
)

export type ImageCreateResult = Static<typeof ImageCreateResultSchema>

export const ImageCreateSummarySchema = Type.Object(
  {
    images: Type.Optional(
      Type.Array(ImageCreateResultSchema, {
        description: 'List of the image creation results.',
        readOnly: true,
      }),
    ),
    isBatchSuccessful: Type.Optional(
      Type.Boolean({
        description:
          'True if all of the images in the batch were created successfully, otherwise false.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ImageCreateSummary' },
)

export type ImageCreateSummary = Static<typeof ImageCreateSummarySchema>

export const RegionSchema = Type.Object(
  {
    height: Type.Number({ description: 'Height.', readOnly: false }),
    left: Type.Number({ description: 'Coordinate of the left boundary.', readOnly: false }),
    tagId: Type.String({
      format: 'uuid',
      description: 'Id of the tag associated with this region.',
      readOnly: false,
    }),
    top: Type.Number({ description: 'Coordinate of the top boundary.', readOnly: false }),
    width: Type.Number({ description: 'Width.', readOnly: false }),
  },
  { ref: 'Region' },
)

export type Region = Static<typeof RegionSchema>

export const ImageFileCreateEntrySchema = Type.Object(
  {
    contents: Type.Optional(Type.String({ readOnly: false })),
    name: Type.Optional(Type.String({ readOnly: false })),
    regions: Type.Optional(Type.Array(RegionSchema, { readOnly: false })),
    tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
  },
  { ref: 'ImageFileCreateEntry' },
)

export type ImageFileCreateEntry = Static<typeof ImageFileCreateEntrySchema>

export const ImageFileCreateBatchSchema = Type.Object(
  {
    images: Type.Optional(Type.Array(ImageFileCreateEntrySchema, { readOnly: false })),
    tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
  },
  { ref: 'ImageFileCreateBatch' },
)

export type ImageFileCreateBatch = Static<typeof ImageFileCreateBatchSchema>

export const ImageIdCreateEntrySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Id of the image.', readOnly: false }),
    ),
    regions: Type.Optional(Type.Array(RegionSchema, { readOnly: false })),
    tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
  },
  { ref: 'ImageIdCreateEntry' },
)

export type ImageIdCreateEntry = Static<typeof ImageIdCreateEntrySchema>

export const ImageIdCreateBatchSchema = Type.Object(
  {
    images: Type.Optional(Type.Array(ImageIdCreateEntrySchema, { readOnly: false })),
    tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
  },
  { ref: 'ImageIdCreateBatch' },
)

export type ImageIdCreateBatch = Static<typeof ImageIdCreateBatchSchema>

export const PredictionSchema = Type.Object(
  {
    boundingBox: Type.Optional(BoundingBoxSchema),
    probability: Type.Optional(
      Type.Number({ description: 'Probability of the tag.', readOnly: true }),
    ),
    tagId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Id of the predicted tag.', readOnly: true }),
    ),
    tagName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the predicted tag.', readOnly: true }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Prediction', description: 'Prediction result.' },
)

export type Prediction = Static<typeof PredictionSchema>

export const ImagePerformanceSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    height: Type.Optional(Type.Integer({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    imageUri: Type.Optional(Type.String({ readOnly: true })),
    predictions: Type.Optional(
      Type.Union([Type.Array(PredictionSchema, { readOnly: true }), Type.Null()]),
    ),
    regions: Type.Optional(
      Type.Union([Type.Array(ImageRegionSchema, { readOnly: true }), Type.Null()]),
    ),
    tags: Type.Optional(Type.Union([Type.Array(ImageTagSchema, { readOnly: true }), Type.Null()])),
    thumbnailUri: Type.Optional(Type.String({ readOnly: true })),
    width: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'ImagePerformance', description: 'Image performance model.' },
)

export type ImagePerformance = Static<typeof ImagePerformanceSchema>

export const ImagePredictionSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date this prediction was created.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Prediction Id.', readOnly: true }),
    ),
    iteration: Type.Optional(
      Type.String({ format: 'uuid', description: 'Iteration Id.', readOnly: true }),
    ),
    predictions: Type.Optional(
      Type.Array(PredictionSchema, { description: 'List of predictions.', readOnly: true }),
    ),
    project: Type.Optional(
      Type.String({ format: 'uuid', description: 'Project Id.', readOnly: true }),
    ),
  },
  { ref: 'ImagePrediction', description: 'Result of an image prediction request.' },
)

export type ImagePrediction = Static<typeof ImagePredictionSchema>

export const ImageProcessingSettingsSchema = Type.Object(
  {
    augmentationMethods: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Boolean(), {
          description:
            'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
          readOnly: false,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ImageProcessingSettings',
    description: 'Represents image preprocessing settings used by image augmentation.',
  },
)

export type ImageProcessingSettings = Static<typeof ImageProcessingSettingsSchema>

export const ImageRegionCreateEntrySchema = Type.Object(
  {
    height: Type.Number({ description: 'Height.', readOnly: false }),
    imageId: Type.String({ format: 'uuid', description: 'Id of the image.', readOnly: false }),
    left: Type.Number({ description: 'Coordinate of the left boundary.', readOnly: false }),
    tagId: Type.String({
      format: 'uuid',
      description: 'Id of the tag associated with this region.',
      readOnly: false,
    }),
    top: Type.Number({ description: 'Coordinate of the top boundary.', readOnly: false }),
    width: Type.Number({ description: 'Width.', readOnly: false }),
  },
  { ref: 'ImageRegionCreateEntry', description: 'Entry associating a region to an image.' },
)

export type ImageRegionCreateEntry = Static<typeof ImageRegionCreateEntrySchema>

export const ImageRegionCreateBatchSchema = Type.Object(
  { regions: Type.Optional(Type.Array(ImageRegionCreateEntrySchema, { readOnly: false })) },
  { ref: 'ImageRegionCreateBatch', description: 'Batch of image region information to create.' },
)

export type ImageRegionCreateBatch = Static<typeof ImageRegionCreateBatchSchema>

export const ImageRegionCreateResultSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    height: Type.Number({ description: 'Height.', readOnly: false }),
    imageId: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    left: Type.Number({ description: 'Coordinate of the left boundary.', readOnly: false }),
    regionId: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    tagId: Type.String({
      format: 'uuid',
      description: 'Id of the tag associated with this region.',
      readOnly: false,
    }),
    tagName: Type.Optional(Type.String({ readOnly: true })),
    top: Type.Number({ description: 'Coordinate of the top boundary.', readOnly: false }),
    width: Type.Number({ description: 'Width.', readOnly: false }),
  },
  { ref: 'ImageRegionCreateResult' },
)

export type ImageRegionCreateResult = Static<typeof ImageRegionCreateResultSchema>

export const ImageRegionCreateSummarySchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.Array(ImageRegionCreateResultSchema, { readOnly: false }), Type.Null()]),
    ),
    duplicated: Type.Optional(
      Type.Union([Type.Array(ImageRegionCreateEntrySchema, { readOnly: false }), Type.Null()]),
    ),
    exceeded: Type.Optional(
      Type.Union([Type.Array(ImageRegionCreateEntrySchema, { readOnly: false }), Type.Null()]),
    ),
  },
  { ref: 'ImageRegionCreateSummary' },
)

export type ImageRegionCreateSummary = Static<typeof ImageRegionCreateSummarySchema>

export const RegionProposalSchema = Type.Object(
  {
    boundingBox: Type.Optional(BoundingBoxSchema),
    confidence: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'RegionProposal' },
)

export type RegionProposal = Static<typeof RegionProposalSchema>

export const ImageRegionProposalSchema = Type.Object(
  {
    imageId: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    projectId: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    proposals: Type.Optional(Type.Array(RegionProposalSchema, { readOnly: true })),
  },
  { ref: 'ImageRegionProposal' },
)

export type ImageRegionProposal = Static<typeof ImageRegionProposalSchema>

export const ImageTagCreateEntrySchema = Type.Object(
  {
    imageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Id of the image.', readOnly: false }),
    ),
    tagId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Id of the tag.', readOnly: false }),
    ),
  },
  { ref: 'ImageTagCreateEntry', description: 'Entry associating a tag to an image.' },
)

export type ImageTagCreateEntry = Static<typeof ImageTagCreateEntrySchema>

export const ImageTagCreateBatchSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(ImageTagCreateEntrySchema, {
        description: 'Image Tag entries to include in this batch.',
        readOnly: false,
      }),
    ),
  },
  { ref: 'ImageTagCreateBatch', description: 'Batch of image tags.' },
)

export type ImageTagCreateBatch = Static<typeof ImageTagCreateBatchSchema>

export const ImageTagCreateSummarySchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.Array(ImageTagCreateEntrySchema, { readOnly: false }), Type.Null()]),
    ),
    duplicated: Type.Optional(
      Type.Union([Type.Array(ImageTagCreateEntrySchema, { readOnly: false }), Type.Null()]),
    ),
    exceeded: Type.Optional(
      Type.Union([Type.Array(ImageTagCreateEntrySchema, { readOnly: false }), Type.Null()]),
    ),
  },
  { ref: 'ImageTagCreateSummary' },
)

export type ImageTagCreateSummary = Static<typeof ImageTagCreateSummarySchema>

export const ImageUrlSchema = Type.Object(
  { url: Type.String({ description: 'Url of the image.', readOnly: false }) },
  { ref: 'ImageUrl', description: 'Image url.' },
)

export type ImageUrl = Static<typeof ImageUrlSchema>

export const ImageUrlCreateEntrySchema = Type.Object(
  {
    regions: Type.Optional(Type.Array(RegionSchema, { readOnly: false })),
    tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
    url: Type.String({ description: 'Url of the image.', readOnly: false }),
  },
  { ref: 'ImageUrlCreateEntry' },
)

export type ImageUrlCreateEntry = Static<typeof ImageUrlCreateEntrySchema>

export const ImageUrlCreateBatchSchema = Type.Object(
  {
    images: Type.Optional(Type.Array(ImageUrlCreateEntrySchema, { readOnly: false })),
    tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { readOnly: false })),
  },
  { ref: 'ImageUrlCreateBatch' },
)

export type ImageUrlCreateBatch = Static<typeof ImageUrlCreateBatchSchema>

export const IterationSchema = Type.Object(
  {
    classificationType: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Multiclass'), Type.Literal('Multilabel')], {
          description: 'Gets the classification type of the project.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the time this iteration was completed.',
        readOnly: true,
      }),
    ),
    domainId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Get or sets a guid of the domain the iteration has been trained on.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    exportable: Type.Optional(
      Type.Boolean({
        description: 'Whether the iteration can be exported to another format for download.',
        readOnly: true,
      }),
    ),
    exportableTo: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CoreML'),
          Type.Literal('TensorFlow'),
          Type.Literal('DockerFile'),
          Type.Literal('ONNX'),
          Type.Literal('VAIDK'),
        ]),
        { description: 'A set of platforms this iteration can export to.', readOnly: true },
      ),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the id of the iteration.', readOnly: true }),
    ),
    lastModified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the time this iteration was last modified.',
        readOnly: true,
      }),
    ),
    name: Type.String({ description: 'Gets or sets the name of the iteration.', readOnly: false }),
    originalPublishResourceId: Type.Optional(
      Type.String({
        description: 'Resource Provider Id this iteration was originally published to.',
        readOnly: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets the project id of the iteration.',
        readOnly: true,
      }),
    ),
    publishName: Type.Optional(
      Type.String({ description: 'Name of the published model.', readOnly: true }),
    ),
    reservedBudgetInHours: Type.Optional(
      Type.Integer({
        description: 'Gets the reserved advanced training budget for the iteration.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'Gets the current iteration status.', readOnly: true }),
    ),
    trainedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets the time this iteration was last modified.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    trainingTimeInMinutes: Type.Optional(
      Type.Integer({ description: 'Gets the training time for the iteration.', readOnly: true }),
    ),
    trainingType: Type.Optional(
      Type.Union([Type.Literal('Regular'), Type.Literal('Advanced')], {
        description: 'Gets the training type of the iteration.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Iteration', description: 'Iteration model to be sent over JSON.' },
)

export type Iteration = Static<typeof IterationSchema>

export const TagPerformanceSchema = Type.Object(
  {
    averagePrecision: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets the average precision when applicable.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    precision: Type.Optional(Type.Number({ description: 'Gets the precision.', readOnly: true })),
    precisionStdDeviation: Type.Optional(
      Type.Number({
        description: 'Gets the standard deviation for the precision.',
        readOnly: true,
      }),
    ),
    recall: Type.Optional(Type.Number({ description: 'Gets the recall.', readOnly: true })),
    recallStdDeviation: Type.Optional(
      Type.Number({ description: 'Gets the standard deviation for the recall.', readOnly: true }),
    ),
  },
  {
    ref: 'TagPerformance',
    description: 'Represents performance data for a particular tag in a trained iteration.',
  },
)

export type TagPerformance = Static<typeof TagPerformanceSchema>

export const IterationPerformanceSchema = Type.Object(
  {
    averagePrecision: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets the average precision when applicable.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    perTagPerformance: Type.Optional(
      Type.Array(TagPerformanceSchema, {
        description: 'Gets the per-tag performance details for this iteration.',
        readOnly: true,
      }),
    ),
    precision: Type.Optional(Type.Number({ description: 'Gets the precision.', readOnly: true })),
    precisionStdDeviation: Type.Optional(
      Type.Number({
        description: 'Gets the standard deviation for the precision.',
        readOnly: true,
      }),
    ),
    recall: Type.Optional(Type.Number({ description: 'Gets the recall.', readOnly: true })),
    recallStdDeviation: Type.Optional(
      Type.Number({ description: 'Gets the standard deviation for the recall.', readOnly: true }),
    ),
  },
  {
    ref: 'IterationPerformance',
    description: 'Represents the detailed performance data for a trained iteration.',
  },
)

export type IterationPerformance = Static<typeof IterationPerformanceSchema>

export const StoredImagePredictionSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date this prediction was created.',
        readOnly: true,
      }),
    ),
    domain: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Domain used for the prediction.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Prediction Id.', readOnly: true }),
    ),
    iteration: Type.Optional(
      Type.String({ format: 'uuid', description: 'Iteration Id.', readOnly: true }),
    ),
    originalImageUri: Type.Optional(
      Type.String({ description: 'The URI to the original prediction image.', readOnly: true }),
    ),
    predictions: Type.Optional(
      Type.Array(PredictionSchema, { description: 'List of predictions.', readOnly: true }),
    ),
    project: Type.Optional(
      Type.String({ format: 'uuid', description: 'Project Id.', readOnly: true }),
    ),
    resizedImageUri: Type.Optional(
      Type.String({ description: 'The URI to the (resized) prediction image.', readOnly: true }),
    ),
    thumbnailUri: Type.Optional(
      Type.String({
        description: 'The URI to the thumbnail of the original prediction image.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'StoredImagePrediction', description: 'Result of an image prediction request.' },
)

export type StoredImagePrediction = Static<typeof StoredImagePredictionSchema>

export const PredictionQueryTagSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: false })),
    maxThreshold: Type.Optional(Type.Number({ readOnly: false })),
    minThreshold: Type.Optional(Type.Number({ readOnly: false })),
  },
  { ref: 'PredictionQueryTag' },
)

export type PredictionQueryTag = Static<typeof PredictionQueryTagSchema>

export const PredictionQueryTokenSchema = Type.Object(
  {
    application: Type.Optional(Type.String({ readOnly: false })),
    continuation: Type.Optional(Type.String({ readOnly: false })),
    endTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: false }), Type.Null()]),
    ),
    iterationId: Type.Optional(
      Type.Union([Type.String({ format: 'uuid', readOnly: false }), Type.Null()]),
    ),
    maxCount: Type.Optional(Type.Integer({ readOnly: false })),
    orderBy: Type.Optional(
      Type.Union([Type.Literal('Newest'), Type.Literal('Oldest'), Type.Literal('Suggested')], {
        readOnly: false,
      }),
    ),
    session: Type.Optional(Type.String({ readOnly: false })),
    startTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: false }), Type.Null()]),
    ),
    tags: Type.Optional(Type.Array(PredictionQueryTagSchema, { readOnly: false })),
  },
  { ref: 'PredictionQueryToken' },
)

export type PredictionQueryToken = Static<typeof PredictionQueryTokenSchema>

export const PredictionQueryResultSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(StoredImagePredictionSchema, {
        description: 'Result of an prediction request.',
        readOnly: true,
      }),
    ),
    token: Type.Optional(PredictionQueryTokenSchema),
  },
  {
    ref: 'PredictionQueryResult',
    description:
      'Query result of the prediction images that were sent to your prediction endpoint.',
  },
)

export type PredictionQueryResult = Static<typeof PredictionQueryResultSchema>

export const ProjectSettingsSchema = Type.Object(
  {
    classificationType: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Multiclass'), Type.Literal('Multilabel')], {
          description: 'Gets or sets the classification type of the project.',
          readOnly: false,
        }),
        Type.Null(),
      ]),
    ),
    detectionParameters: Type.Optional(
      Type.String({ description: 'Detection parameters in use, if any.', readOnly: true }),
    ),
    domainId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets or sets the id of the Domain to use with this project.',
        readOnly: false,
      }),
    ),
    imageProcessingSettings: Type.Optional(ImageProcessingSettingsSchema),
    targetExportPlatforms: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CoreML'),
          Type.Literal('TensorFlow'),
          Type.Literal('DockerFile'),
          Type.Literal('ONNX'),
          Type.Literal('VAIDK'),
        ]),
        {
          description: 'A list of ExportPlatform that the trained model should be able to support.',
          readOnly: false,
        },
      ),
    ),
    useNegativeSet: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates if negative set is being used.', readOnly: true }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ProjectSettings', description: 'Represents settings associated with a project.' },
)

export type ProjectSettings = Static<typeof ProjectSettingsSchema>

export const ProjectSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the date this project was created.',
        readOnly: true,
      }),
    ),
    description: Type.Union([
      Type.String({ description: 'Gets or sets the description of the project.', readOnly: false }),
      Type.Null(),
    ]),
    drModeEnabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the project id.', readOnly: true }),
    ),
    lastModified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the date this project was last modified.',
        readOnly: true,
      }),
    ),
    name: Type.String({ description: 'Gets or sets the name of the project.', readOnly: false }),
    settings: ProjectSettingsSchema,
    status: Type.Optional(
      Type.Union([Type.Literal('Succeeded'), Type.Literal('Importing'), Type.Literal('Failed')], {
        description: 'Gets the status of the project.',
        readOnly: false,
      }),
    ),
    thumbnailUri: Type.Optional(
      Type.String({
        description: 'Gets the thumbnail url representing the image.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Project', description: 'Represents a project.' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectExportSchema = Type.Object(
  {
    estimatedImportTimeInMS: Type.Optional(
      Type.Integer({
        description:
          'Estimated time this project will take to import, can change based on network connectivity and load between\r\nsource and destination regions.',
        readOnly: true,
      }),
    ),
    imageCount: Type.Optional(
      Type.Integer({ description: 'Count of images that will be exported.', readOnly: true }),
    ),
    iterationCount: Type.Optional(
      Type.Integer({ description: 'Count of iterations that will be exported.', readOnly: true }),
    ),
    regionCount: Type.Optional(
      Type.Integer({ description: 'Count of regions that will be exported.', readOnly: true }),
    ),
    tagCount: Type.Optional(
      Type.Integer({ description: 'Count of tags that will be exported.', readOnly: true }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'Opaque token that should be passed to ImportProject to perform the import. This token grants access to import this\r\nproject to all that have the token.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ProjectExport', description: 'Represents information about a project export.' },
)

export type ProjectExport = Static<typeof ProjectExportSchema>

export const StoredSuggestedTagAndRegionSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date this prediction was created.',
        readOnly: true,
      }),
    ),
    domain: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Domain used for the prediction.',
        readOnly: true,
      }),
    ),
    height: Type.Optional(
      Type.Integer({ description: 'Height of the resized image.', readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Prediction Id.', readOnly: true }),
    ),
    iteration: Type.Optional(
      Type.String({ format: 'uuid', description: 'Iteration Id.', readOnly: true }),
    ),
    originalImageUri: Type.Optional(
      Type.String({ description: 'The URI to the original prediction image.', readOnly: true }),
    ),
    predictionUncertainty: Type.Optional(
      Type.Number({
        description: 'Uncertainty (entropy) of suggested tags or regions per image.',
        readOnly: true,
      }),
    ),
    predictions: Type.Optional(
      Type.Array(PredictionSchema, { description: 'List of predictions.', readOnly: true }),
    ),
    project: Type.Optional(
      Type.String({ format: 'uuid', description: 'Project Id.', readOnly: true }),
    ),
    resizedImageUri: Type.Optional(
      Type.String({ description: 'The URI to the (resized) prediction image.', readOnly: true }),
    ),
    thumbnailUri: Type.Optional(
      Type.String({
        description: 'The URI to the thumbnail of the original prediction image.',
        readOnly: true,
      }),
    ),
    width: Type.Optional(
      Type.Integer({ description: 'Width of the resized image.', readOnly: true }),
    ),
  },
  {
    ref: 'StoredSuggestedTagAndRegion',
    description: 'Result of a suggested tags and regions request of the untagged image.',
  },
)

export type StoredSuggestedTagAndRegion = Static<typeof StoredSuggestedTagAndRegionSchema>

export const SuggestedTagAndRegionSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date this prediction was created.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Prediction Id.', readOnly: true }),
    ),
    iteration: Type.Optional(
      Type.String({ format: 'uuid', description: 'Iteration Id.', readOnly: true }),
    ),
    predictionUncertainty: Type.Optional(
      Type.Number({
        description: 'Uncertainty (entropy) of suggested tags or regions per image.',
        readOnly: true,
      }),
    ),
    predictions: Type.Optional(
      Type.Array(PredictionSchema, { description: 'List of predictions.', readOnly: true }),
    ),
    project: Type.Optional(
      Type.String({ format: 'uuid', description: 'Project Id.', readOnly: true }),
    ),
  },
  { ref: 'SuggestedTagAndRegion', description: 'Result of a suggested tags and regions request.' },
)

export type SuggestedTagAndRegion = Static<typeof SuggestedTagAndRegionSchema>

export const SuggestedTagAndRegionQueryTokenSchema = Type.Object(
  {
    continuation: Type.Optional(
      Type.String({
        description:
          'Continuation Id for database pagination. Initially null but later used to paginate.',
        readOnly: false,
      }),
    ),
    maxCount: Type.Optional(
      Type.Integer({
        description: 'Maximum number of results you want to be returned in the response.',
        readOnly: false,
      }),
    ),
    session: Type.Optional(
      Type.String({
        description:
          'SessionId for database query. Initially set to null but later used to paginate.',
        readOnly: false,
      }),
    ),
    sortBy: Type.Optional(
      Type.Union([Type.Literal('UncertaintyAscending'), Type.Literal('UncertaintyDescending')], {
        description: 'OrderBy. Ordering mechanism for your results.',
        readOnly: false,
      }),
    ),
    tagIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Existing TagIds in project to filter suggested tags on.',
        readOnly: false,
      }),
    ),
    threshold: Type.Optional(
      Type.Number({
        description: 'Confidence threshold to filter suggested tags on.',
        readOnly: false,
      }),
    ),
  },
  {
    ref: 'SuggestedTagAndRegionQueryToken',
    description:
      'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
  },
)

export type SuggestedTagAndRegionQueryToken = Static<typeof SuggestedTagAndRegionQueryTokenSchema>

export const SuggestedTagAndRegionQuerySchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(StoredSuggestedTagAndRegionSchema, {
        description: 'Result of a suggested tags and regions request of the untagged image.',
        readOnly: true,
      }),
    ),
    token: Type.Optional(SuggestedTagAndRegionQueryTokenSchema),
  },
  {
    ref: 'SuggestedTagAndRegionQuery',
    description:
      'The array of result images and token containing session and continuation Ids for the next query.',
  },
)

export type SuggestedTagAndRegionQuery = Static<typeof SuggestedTagAndRegionQuerySchema>

export const TagSchema = Type.Object(
  {
    description: Type.Union([
      Type.String({ description: 'Gets or sets the description of the tag.', readOnly: false }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the Tag ID.', readOnly: true }),
    ),
    imageCount: Type.Optional(
      Type.Integer({ description: 'Gets the number of images with this tag.', readOnly: true }),
    ),
    name: Type.String({ description: 'Gets or sets the name of the tag.', readOnly: false }),
    type: Type.Union([Type.Literal('Regular'), Type.Literal('Negative')], {
      description: 'Gets or sets the type of the tag.',
      readOnly: false,
    }),
  },
  { ref: 'Tag', description: 'Represents a Tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagFilterSchema = Type.Object(
  {
    tagIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Existing TagIds in project to get suggested tags count for.',
        readOnly: false,
      }),
    ),
    threshold: Type.Optional(
      Type.Number({
        description: 'Confidence threshold to filter suggested tags on.',
        readOnly: false,
      }),
    ),
  },
  {
    ref: 'TagFilter',
    description:
      'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
  },
)

export type TagFilter = Static<typeof TagFilterSchema>

export const TrainingParametersSchema = Type.Object(
  {
    selectedTags: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'List of tags selected for this training session, other tags in the project will be ignored.',
        readOnly: false,
      }),
    ),
  },
  { ref: 'TrainingParameters', description: 'Parameters used for training.' },
)

export type TrainingParameters = Static<typeof TrainingParametersSchema>

export const EndpointParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApimKeySecurityScheme = { in: 'header', name: 'Training-Key', type: 'apiKey' }

export const CreateImagesFromDataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            imageData: Type.String({
              description:
                'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
            }),
          }),
        ),
      ),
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
