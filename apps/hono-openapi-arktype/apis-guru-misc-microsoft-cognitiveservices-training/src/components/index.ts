import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BoundingBoxSchema = type({
  height: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Height.'),
  left: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the left boundary.'),
  top: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the top boundary.'),
  width: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Width.'),
})
  .describe('Bounding box that defines a region of an image.')
  .configure({ ref: 'BoundingBox' })

export type BoundingBox = typeof BoundingBoxSchema.infer

export const CustomVisionErrorSchema = type({
  code: type
    .enumerated(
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
    )
    .describe('The error code.'),
  message: type('string').describe('A message explaining the error reported by the service.'),
}).configure({ ref: 'CustomVisionError' })

export type CustomVisionError = typeof CustomVisionErrorSchema.infer

export const DomainSchema = type({
  'enabled?': 'boolean',
  'exportable?': 'boolean',
  'id?': 'string.uuid',
  'name?': 'string',
  'type?': "'Classification' | 'ObjectDetection'",
}).configure({ ref: 'Domain' })

export type Domain = typeof DomainSchema.infer

export const ExportSchema = type({
  'downloadUri?': type('string').describe('URI used to download the model.'),
  'flavor?': type(
    "'Linux' | 'Windows' | 'ONNX10' | 'ONNX12' | 'ARM' | 'TensorFlowNormal' | 'TensorFlowLite' | null",
  ).describe(
    'Flavor of the export. These are specializations of the export platform.\r\nDocker platform has valid flavors: Linux, Windows, ARM.\r\nTensorflow platform has valid flavors: TensorFlowNormal, TensorFlowLite.\r\nONNX platform has valid flavors: ONNX10, ONNX12.',
  ),
  'newerVersionAvailable?': type('boolean').describe(
    'Indicates an updated version of the export package is available and should be re-exported for the latest changes.',
  ),
  'platform?': type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'").describe(
    'Platform of the export.',
  ),
  'status?': type("'Exporting' | 'Failed' | 'Done'").describe('Status of the export.'),
}).configure({ ref: 'Export' })

export type Export = typeof ExportSchema.infer

export const ImageRegionSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  height: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Height.'),
  left: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the left boundary.'),
  'regionId?': 'string.uuid',
  tagId: type('string.uuid').describe('Id of the tag associated with this region.'),
  'tagName?': 'string',
  top: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the top boundary.'),
  width: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Width.'),
}).configure({ ref: 'ImageRegion' })

export type ImageRegion = typeof ImageRegionSchema.infer

export const ImageTagSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tagId?': 'string.uuid',
  'tagName?': 'string',
}).configure({ ref: 'ImageTag' })

export type ImageTag = typeof ImageTagSchema.infer

export const ImageSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the image was created.'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the image.',
  ),
  'id?': type('string.uuid').describe('Id of the image.'),
  'originalImageUri?': type('string').describe('The URI to the original uploaded image.'),
  'regions?': type(type(ImageRegionSchema).array())
    .or('null')
    .describe('Regions associated with this image.'),
  'resizedImageUri?': type('string').describe('The URI to the (resized) image used for training.'),
  'tags?': type(type(ImageTagSchema).array())
    .or('null')
    .describe('Tags associated with this image.'),
  'thumbnailUri?': type('string').describe('The URI to the thumbnail of the original image.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the image.',
  ),
})
  .describe('Image model to be sent as JSON.')
  .configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const ImageCreateResultSchema = type({
  'image?': ImageSchema,
  'sourceUrl?': type('string').describe('Source URL of the image.'),
  'status?': type(
    "'OK' | 'OKDuplicate' | 'ErrorSource' | 'ErrorImageFormat' | 'ErrorImageSize' | 'ErrorStorage' | 'ErrorLimitExceed' | 'ErrorTagLimitExceed' | 'ErrorRegionLimitExceed' | 'ErrorUnknown' | 'ErrorNegativeAndRegularTagOnSameImage'",
  ).describe('Status of the image creation.'),
}).configure({ ref: 'ImageCreateResult' })

export type ImageCreateResult = typeof ImageCreateResultSchema.infer

export const ImageCreateSummarySchema = type({
  'images?': type(ImageCreateResultSchema).array().describe('List of the image creation results.'),
  'isBatchSuccessful?': type('boolean').describe(
    'True if all of the images in the batch were created successfully, otherwise false.',
  ),
}).configure({ ref: 'ImageCreateSummary' })

export type ImageCreateSummary = typeof ImageCreateSummarySchema.infer

export const RegionSchema = type({
  height: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Height.'),
  left: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the left boundary.'),
  tagId: type('string.uuid').describe('Id of the tag associated with this region.'),
  top: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the top boundary.'),
  width: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Width.'),
}).configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const ImageFileCreateEntrySchema = type({
  'contents?': 'string',
  'name?': 'string',
  'regions?': type(RegionSchema).array(),
  'tagIds?': 'string.uuid[]',
}).configure({ ref: 'ImageFileCreateEntry' })

export type ImageFileCreateEntry = typeof ImageFileCreateEntrySchema.infer

export const ImageFileCreateBatchSchema = type({
  'images?': type(ImageFileCreateEntrySchema).array(),
  'tagIds?': 'string.uuid[]',
}).configure({ ref: 'ImageFileCreateBatch' })

export type ImageFileCreateBatch = typeof ImageFileCreateBatchSchema.infer

export const ImageIdCreateEntrySchema = type({
  'id?': type('string.uuid').describe('Id of the image.'),
  'regions?': type(RegionSchema).array(),
  'tagIds?': 'string.uuid[]',
}).configure({ ref: 'ImageIdCreateEntry' })

export type ImageIdCreateEntry = typeof ImageIdCreateEntrySchema.infer

export const ImageIdCreateBatchSchema = type({
  'images?': type(ImageIdCreateEntrySchema).array(),
  'tagIds?': 'string.uuid[]',
}).configure({ ref: 'ImageIdCreateBatch' })

export type ImageIdCreateBatch = typeof ImageIdCreateBatchSchema.infer

export const PredictionSchema = type({
  'boundingBox?': BoundingBoxSchema,
  'probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Probability of the tag.'),
  'tagId?': type('string.uuid').describe('Id of the predicted tag.'),
  'tagName?': type('string | null').describe('Name of the predicted tag.'),
})
  .describe('Prediction result.')
  .configure({ ref: 'Prediction' })

export type Prediction = typeof PredictionSchema.infer

export const ImagePerformanceSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string.uuid',
  'imageUri?': 'string',
  'predictions?': type(type(PredictionSchema).array()).or('null'),
  'regions?': type(type(ImageRegionSchema).array()).or('null'),
  'tags?': type(type(ImageTagSchema).array()).or('null'),
  'thumbnailUri?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})
  .describe('Image performance model.')
  .configure({ ref: 'ImagePerformance' })

export type ImagePerformance = typeof ImagePerformanceSchema.infer

export const ImagePredictionSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date this prediction was created.'),
  'id?': type('string.uuid').describe('Prediction Id.'),
  'iteration?': type('string.uuid').describe('Iteration Id.'),
  'predictions?': type(PredictionSchema).array().describe('List of predictions.'),
  'project?': type('string.uuid').describe('Project Id.'),
})
  .describe('Result of an image prediction request.')
  .configure({ ref: 'ImagePrediction' })

export type ImagePrediction = typeof ImagePredictionSchema.infer

export const ImageProcessingSettingsSchema = type({
  'augmentationMethods?': type(type({ '[string]': 'boolean' }))
    .or('null')
    .describe(
      'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
    ),
})
  .describe('Represents image preprocessing settings used by image augmentation.')
  .configure({ ref: 'ImageProcessingSettings' })

export type ImageProcessingSettings = typeof ImageProcessingSettingsSchema.infer

export const ImageRegionCreateEntrySchema = type({
  height: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Height.'),
  imageId: type('string.uuid').describe('Id of the image.'),
  left: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the left boundary.'),
  tagId: type('string.uuid').describe('Id of the tag associated with this region.'),
  top: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the top boundary.'),
  width: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Width.'),
})
  .describe('Entry associating a region to an image.')
  .configure({ ref: 'ImageRegionCreateEntry' })

export type ImageRegionCreateEntry = typeof ImageRegionCreateEntrySchema.infer

export const ImageRegionCreateBatchSchema = type({
  'regions?': type(ImageRegionCreateEntrySchema).array(),
})
  .describe('Batch of image region information to create.')
  .configure({ ref: 'ImageRegionCreateBatch' })

export type ImageRegionCreateBatch = typeof ImageRegionCreateBatchSchema.infer

export const ImageRegionCreateResultSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  height: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Height.'),
  'imageId?': 'string.uuid',
  left: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the left boundary.'),
  'regionId?': 'string.uuid',
  tagId: type('string.uuid').describe('Id of the tag associated with this region.'),
  'tagName?': 'string',
  top: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coordinate of the top boundary.'),
  width: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Width.'),
}).configure({ ref: 'ImageRegionCreateResult' })

export type ImageRegionCreateResult = typeof ImageRegionCreateResultSchema.infer

export const ImageRegionCreateSummarySchema = type({
  'created?': type(type(ImageRegionCreateResultSchema).array()).or('null'),
  'duplicated?': type(type(ImageRegionCreateEntrySchema).array()).or('null'),
  'exceeded?': type(type(ImageRegionCreateEntrySchema).array()).or('null'),
}).configure({ ref: 'ImageRegionCreateSummary' })

export type ImageRegionCreateSummary = typeof ImageRegionCreateSummarySchema.infer

export const RegionProposalSchema = type({
  'boundingBox?': BoundingBoxSchema,
  'confidence?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'RegionProposal' })

export type RegionProposal = typeof RegionProposalSchema.infer

export const ImageRegionProposalSchema = type({
  'imageId?': 'string.uuid',
  'projectId?': 'string.uuid',
  'proposals?': type(RegionProposalSchema).array(),
}).configure({ ref: 'ImageRegionProposal' })

export type ImageRegionProposal = typeof ImageRegionProposalSchema.infer

export const ImageTagCreateEntrySchema = type({
  'imageId?': type('string.uuid').describe('Id of the image.'),
  'tagId?': type('string.uuid').describe('Id of the tag.'),
})
  .describe('Entry associating a tag to an image.')
  .configure({ ref: 'ImageTagCreateEntry' })

export type ImageTagCreateEntry = typeof ImageTagCreateEntrySchema.infer

export const ImageTagCreateBatchSchema = type({
  'tags?': type(ImageTagCreateEntrySchema)
    .array()
    .describe('Image Tag entries to include in this batch.'),
})
  .describe('Batch of image tags.')
  .configure({ ref: 'ImageTagCreateBatch' })

export type ImageTagCreateBatch = typeof ImageTagCreateBatchSchema.infer

export const ImageTagCreateSummarySchema = type({
  'created?': type(type(ImageTagCreateEntrySchema).array()).or('null'),
  'duplicated?': type(type(ImageTagCreateEntrySchema).array()).or('null'),
  'exceeded?': type(type(ImageTagCreateEntrySchema).array()).or('null'),
}).configure({ ref: 'ImageTagCreateSummary' })

export type ImageTagCreateSummary = typeof ImageTagCreateSummarySchema.infer

export const ImageUrlSchema = type({ url: type('string').describe('Url of the image.') })
  .describe('Image url.')
  .configure({ ref: 'ImageUrl' })

export type ImageUrl = typeof ImageUrlSchema.infer

export const ImageUrlCreateEntrySchema = type({
  'regions?': type(RegionSchema).array(),
  'tagIds?': 'string.uuid[]',
  url: type('string').describe('Url of the image.'),
}).configure({ ref: 'ImageUrlCreateEntry' })

export type ImageUrlCreateEntry = typeof ImageUrlCreateEntrySchema.infer

export const ImageUrlCreateBatchSchema = type({
  'images?': type(ImageUrlCreateEntrySchema).array(),
  'tagIds?': 'string.uuid[]',
}).configure({ ref: 'ImageUrlCreateBatch' })

export type ImageUrlCreateBatch = typeof ImageUrlCreateBatchSchema.infer

export const IterationSchema = type({
  'classificationType?': type("'Multiclass' | 'Multilabel' | null").describe(
    'Gets the classification type of the project.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the time this iteration was completed.'),
  'domainId?': type('string.uuid | null').describe(
    'Get or sets a guid of the domain the iteration has been trained on.',
  ),
  'exportable?': type('boolean').describe(
    'Whether the iteration can be exported to another format for download.',
  ),
  'exportableTo?': type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'")
    .array()
    .describe('A set of platforms this iteration can export to.'),
  'id?': type('string.uuid').describe('Gets the id of the iteration.'),
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the time this iteration was last modified.'),
  name: type('string').describe('Gets or sets the name of the iteration.'),
  'originalPublishResourceId?': type('string').describe(
    'Resource Provider Id this iteration was originally published to.',
  ),
  'projectId?': type('string.uuid').describe('Gets the project id of the iteration.'),
  'publishName?': type('string').describe('Name of the published model.'),
  'reservedBudgetInHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets the reserved advanced training budget for the iteration.'),
  'status?': type('string').describe('Gets the current iteration status.'),
  'trainedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets the time this iteration was last modified.'),
  'trainingTimeInMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets the training time for the iteration.'),
  'trainingType?': type("'Regular' | 'Advanced'").describe(
    'Gets the training type of the iteration.',
  ),
})
  .describe('Iteration model to be sent over JSON.')
  .configure({ ref: 'Iteration' })

export type Iteration = typeof IterationSchema.infer

export const TagPerformanceSchema = type({
  'averagePrecision?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Gets the average precision when applicable.'),
  'id?': 'string.uuid',
  'name?': 'string',
  'precision?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the precision.'),
  'precisionStdDeviation?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the standard deviation for the precision.'),
  'recall?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the recall.'),
  'recallStdDeviation?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the standard deviation for the recall.'),
})
  .describe('Represents performance data for a particular tag in a trained iteration.')
  .configure({ ref: 'TagPerformance' })

export type TagPerformance = typeof TagPerformanceSchema.infer

export const IterationPerformanceSchema = type({
  'averagePrecision?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Gets the average precision when applicable.'),
  'perTagPerformance?': type(TagPerformanceSchema)
    .array()
    .describe('Gets the per-tag performance details for this iteration.'),
  'precision?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the precision.'),
  'precisionStdDeviation?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the standard deviation for the precision.'),
  'recall?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the recall.'),
  'recallStdDeviation?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gets the standard deviation for the recall.'),
})
  .describe('Represents the detailed performance data for a trained iteration.')
  .configure({ ref: 'IterationPerformance' })

export type IterationPerformance = typeof IterationPerformanceSchema.infer

export const StoredImagePredictionSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date this prediction was created.'),
  'domain?': type('string.uuid').describe('Domain used for the prediction.'),
  'id?': type('string.uuid').describe('Prediction Id.'),
  'iteration?': type('string.uuid').describe('Iteration Id.'),
  'originalImageUri?': type('string').describe('The URI to the original prediction image.'),
  'predictions?': type(PredictionSchema).array().describe('List of predictions.'),
  'project?': type('string.uuid').describe('Project Id.'),
  'resizedImageUri?': type('string').describe('The URI to the (resized) prediction image.'),
  'thumbnailUri?': type('string').describe(
    'The URI to the thumbnail of the original prediction image.',
  ),
})
  .describe('Result of an image prediction request.')
  .configure({ ref: 'StoredImagePrediction' })

export type StoredImagePrediction = typeof StoredImagePredictionSchema.infer

export const PredictionQueryTagSchema = type({
  'id?': 'string.uuid',
  'maxThreshold?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'minThreshold?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'PredictionQueryTag' })

export type PredictionQueryTag = typeof PredictionQueryTagSchema.infer

export const PredictionQueryTokenSchema = type({
  'application?': 'string',
  'continuation?': 'string',
  'endTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'iterationId?': 'string.uuid | null',
  'maxCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'orderBy?': "'Newest' | 'Oldest' | 'Suggested'",
  'session?': 'string',
  'startTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'tags?': type(PredictionQueryTagSchema).array(),
}).configure({ ref: 'PredictionQueryToken' })

export type PredictionQueryToken = typeof PredictionQueryTokenSchema.infer

export const PredictionQueryResultSchema = type({
  'results?': type(StoredImagePredictionSchema)
    .array()
    .describe('Result of an prediction request.'),
  'token?': PredictionQueryTokenSchema,
})
  .describe('Query result of the prediction images that were sent to your prediction endpoint.')
  .configure({ ref: 'PredictionQueryResult' })

export type PredictionQueryResult = typeof PredictionQueryResultSchema.infer

export const ProjectSettingsSchema = type({
  'classificationType?': type("'Multiclass' | 'Multilabel' | null").describe(
    'Gets or sets the classification type of the project.',
  ),
  'detectionParameters?': type('string').describe('Detection parameters in use, if any.'),
  'domainId?': type('string.uuid').describe(
    'Gets or sets the id of the Domain to use with this project.',
  ),
  'imageProcessingSettings?': ImageProcessingSettingsSchema,
  'targetExportPlatforms?': type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'")
    .array()
    .describe('A list of ExportPlatform that the trained model should be able to support.'),
  'useNegativeSet?': type('boolean | null').describe('Indicates if negative set is being used.'),
})
  .describe('Represents settings associated with a project.')
  .configure({ ref: 'ProjectSettings' })

export type ProjectSettings = typeof ProjectSettingsSchema.infer

export const ProjectSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the date this project was created.'),
  description: type('string | null').describe('Gets or sets the description of the project.'),
  'drModeEnabled?': type('boolean | null').describe(
    'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
  ),
  'id?': type('string.uuid').describe('Gets the project id.'),
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the date this project was last modified.'),
  name: type('string').describe('Gets or sets the name of the project.'),
  settings: ProjectSettingsSchema,
  'status?': type("'Succeeded' | 'Importing' | 'Failed'").describe(
    'Gets the status of the project.',
  ),
  'thumbnailUri?': type('string').describe('Gets the thumbnail url representing the image.'),
})
  .describe('Represents a project.')
  .configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const ProjectExportSchema = type({
  'estimatedImportTimeInMS?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Estimated time this project will take to import, can change based on network connectivity and load between\r\nsource and destination regions.',
  ),
  'imageCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Count of images that will be exported.',
  ),
  'iterationCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Count of iterations that will be exported.',
  ),
  'regionCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Count of regions that will be exported.',
  ),
  'tagCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Count of tags that will be exported.',
  ),
  'token?': type('string').describe(
    'Opaque token that should be passed to ImportProject to perform the import. This token grants access to import this\r\nproject to all that have the token.',
  ),
})
  .describe('Represents information about a project export.')
  .configure({ ref: 'ProjectExport' })

export type ProjectExport = typeof ProjectExportSchema.infer

export const StoredSuggestedTagAndRegionSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date this prediction was created.'),
  'domain?': type('string.uuid').describe('Domain used for the prediction.'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the resized image.',
  ),
  'id?': type('string.uuid').describe('Prediction Id.'),
  'iteration?': type('string.uuid').describe('Iteration Id.'),
  'originalImageUri?': type('string').describe('The URI to the original prediction image.'),
  'predictionUncertainty?': type('number').describe(
    'Uncertainty (entropy) of suggested tags or regions per image.',
  ),
  'predictions?': type(PredictionSchema).array().describe('List of predictions.'),
  'project?': type('string.uuid').describe('Project Id.'),
  'resizedImageUri?': type('string').describe('The URI to the (resized) prediction image.'),
  'thumbnailUri?': type('string').describe(
    'The URI to the thumbnail of the original prediction image.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the resized image.',
  ),
})
  .describe('Result of a suggested tags and regions request of the untagged image.')
  .configure({ ref: 'StoredSuggestedTagAndRegion' })

export type StoredSuggestedTagAndRegion = typeof StoredSuggestedTagAndRegionSchema.infer

export const SuggestedTagAndRegionSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date this prediction was created.'),
  'id?': type('string.uuid').describe('Prediction Id.'),
  'iteration?': type('string.uuid').describe('Iteration Id.'),
  'predictionUncertainty?': type('number').describe(
    'Uncertainty (entropy) of suggested tags or regions per image.',
  ),
  'predictions?': type(PredictionSchema).array().describe('List of predictions.'),
  'project?': type('string.uuid').describe('Project Id.'),
})
  .describe('Result of a suggested tags and regions request.')
  .configure({ ref: 'SuggestedTagAndRegion' })

export type SuggestedTagAndRegion = typeof SuggestedTagAndRegionSchema.infer

export const SuggestedTagAndRegionQueryTokenSchema = type({
  'continuation?': type('string').describe(
    'Continuation Id for database pagination. Initially null but later used to paginate.',
  ),
  'maxCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results you want to be returned in the response.',
  ),
  'session?': type('string').describe(
    'SessionId for database query. Initially set to null but later used to paginate.',
  ),
  'sortBy?': type("'UncertaintyAscending' | 'UncertaintyDescending'").describe(
    'OrderBy. Ordering mechanism for your results.',
  ),
  'tagIds?': type('string.uuid[]').describe(
    'Existing TagIds in project to filter suggested tags on.',
  ),
  'threshold?': type('number').describe('Confidence threshold to filter suggested tags on.'),
})
  .describe(
    'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
  )
  .configure({ ref: 'SuggestedTagAndRegionQueryToken' })

export type SuggestedTagAndRegionQueryToken = typeof SuggestedTagAndRegionQueryTokenSchema.infer

export const SuggestedTagAndRegionQuerySchema = type({
  'results?': type(StoredSuggestedTagAndRegionSchema)
    .array()
    .describe('Result of a suggested tags and regions request of the untagged image.'),
  'token?': SuggestedTagAndRegionQueryTokenSchema,
})
  .describe(
    'The array of result images and token containing session and continuation Ids for the next query.',
  )
  .configure({ ref: 'SuggestedTagAndRegionQuery' })

export type SuggestedTagAndRegionQuery = typeof SuggestedTagAndRegionQuerySchema.infer

export const TagSchema = type({
  description: type('string | null').describe('Gets or sets the description of the tag.'),
  'id?': type('string.uuid').describe('Gets the Tag ID.'),
  'imageCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the number of images with this tag.',
  ),
  name: type('string').describe('Gets or sets the name of the tag.'),
  type: type("'Regular' | 'Negative'").describe('Gets or sets the type of the tag.'),
})
  .describe('Represents a Tag.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagFilterSchema = type({
  'tagIds?': type('string.uuid[]').describe(
    'Existing TagIds in project to get suggested tags count for.',
  ),
  'threshold?': type('number').describe('Confidence threshold to filter suggested tags on.'),
})
  .describe(
    'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
  )
  .configure({ ref: 'TagFilter' })

export type TagFilter = typeof TagFilterSchema.infer

export const TrainingParametersSchema = type({
  'selectedTags?': type('string.uuid[]').describe(
    'List of tags selected for this training session, other tags in the project will be ignored.',
  ),
})
  .describe('Parameters used for training.')
  .configure({ ref: 'TrainingParameters' })

export type TrainingParameters = typeof TrainingParametersSchema.infer

export const EndpointParamsSchema = resolver(type('string'))

export const ApimKeySecurityScheme = { in: 'header', name: 'Training-Key', type: 'apiKey' }

export const CreateImagesFromDataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          imageData: type('File').describe(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 6MB.',
          ),
        }),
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
