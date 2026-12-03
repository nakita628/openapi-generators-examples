import { type } from 'arktype'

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
}).describe('Bounding box that defines a region of an image.')

export type BoundingBoxSchema = typeof BoundingBoxSchema.infer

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
      'BadRequestIterationName',
      'BadRequestIterationNameNotUnique',
      'BadRequestIterationDescription',
      'BadRequestIterationIsNotTrained',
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
      'ErrorProjectInvalidWorkspace',
      'ErrorProjectInvalidPipelineConfiguration',
      'ErrorProjectInvalidDomain',
      'ErrorProjectTrainingRequestFailed',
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
})

export type CustomVisionErrorSchema = typeof CustomVisionErrorSchema.infer

export const PredictionSchema = type({
  'boundingBox?': BoundingBoxSchema,
  'probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Probability of the tag.'),
  'tagId?': type('string.uuid').describe('Id of the predicted tag.'),
  'tagName?': type('string | null').describe('Name of the predicted tag.'),
}).describe('Prediction result.')

export type PredictionSchema = typeof PredictionSchema.infer

export const ImagePredictionSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date this prediction was created.'),
  'id?': type('string.uuid').describe('Prediction Id.'),
  'iteration?': type('string.uuid').describe('Iteration Id.'),
  'predictions?': type(PredictionSchema).array().describe('List of predictions.'),
  'project?': type('string.uuid').describe('Project Id.'),
}).describe('Result of an image prediction request.')

export type ImagePredictionSchema = typeof ImagePredictionSchema.infer

export const ImageUrlSchema = type({ url: type('string').describe('Url of the image.') }).describe(
  'Image url.',
)

export type ImageUrlSchema = typeof ImageUrlSchema.infer
