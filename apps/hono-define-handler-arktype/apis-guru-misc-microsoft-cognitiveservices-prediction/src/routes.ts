import { defineHandler } from 'hono/factory'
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

export type CustomVisionError = typeof CustomVisionErrorSchema.infer

export const PredictionSchema = type({
  'boundingBox?': BoundingBoxSchema,
  'probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Probability of the tag.'),
  'tagId?': type('string.uuid').describe('Id of the predicted tag.'),
  'tagName?': type('string | null').describe('Name of the predicted tag.'),
}).describe('Prediction result.')

export type Prediction = typeof PredictionSchema.infer

export const ImagePredictionSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date this prediction was created.'),
  'id?': type('string.uuid').describe('Prediction Id.'),
  'iteration?': type('string.uuid').describe('Iteration Id.'),
  'predictions?': type(PredictionSchema).array().describe('List of predictions.'),
  'project?': type('string.uuid').describe('Project Id.'),
}).describe('Result of an image prediction request.')

export type ImagePrediction = typeof ImagePredictionSchema.infer

export const ImageUrlSchema = type({ url: type('string').describe('Url of the image.') }).describe(
  'Image url.',
)

export type ImageUrl = typeof ImageUrlSchema.infer

export const EndpointParamsSchema = type('string')

export const ApimKeySecurityScheme = { in: 'header', name: 'Prediction-Key', type: 'apiKey' }

export const ClassifyImageRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        imageData: type('File').describe(
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
        ),
      }),
    },
  },
  required: true,
}
export const ClassifyImageWithNoStoreRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        imageData: type('File').describe(
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
        ),
      }),
    },
  },
  required: true,
}
export const ImageUrlRequestBody = {
  content: {
    'application/json': { schema: ImageUrlSchema },
    'application/x-www-form-urlencoded': { schema: ImageUrlSchema },
    'application/xml': { schema: ImageUrlSchema },
    'text/xml': { schema: ImageUrlSchema },
  },
  description:
    'An {Iris.Web.Api.Models.ImageUrl} that contains the url of the image to be evaluated.',
  required: true,
}
export const ImageUrl2RequestBody = {
  content: {
    'application/json': { schema: ImageUrlSchema },
    'application/x-www-form-urlencoded': { schema: ImageUrlSchema },
    'application/xml': { schema: ImageUrlSchema },
    'text/xml': { schema: ImageUrlSchema },
  },
  description: 'An ImageUrl that contains the url of the image to be evaluated.',
  required: true,
}

export const SuccessfulClassifyImageUrlWithNoStoreRequestExample = {
  value: {
    created: '2019-03-06T02:15:00Z',
    id: '951098b2-9b69-427b-bddb-d5cb618874e3',
    iteration: 'fe1e83c4-6f50-4899-9544-6bb08cf0e15a',
    predictions: [
      {
        probability: 0.05149666,
        tagId: 'e31ff107-5505-4753-be42-b369b21b026c',
        tagName: 'Hemlock',
      },
      {
        probability: 0.000193528482,
        tagId: '349d72ac-0948-4d51-b1e4-c14a1f9b848a',
        tagName: 'Japanese Cherry',
      },
    ],
    project: '64b822c5-8082-4b36-a426-27225f4aa18c',
  },
}
export const SuccessfulClassifyImageUrlRequestExample = {
  value: {
    created: '2019-03-06T02:15:00Z',
    id: '951098b2-9b69-427b-bddb-d5cb618874e3',
    iteration: 'fe1e83c4-6f50-4899-9544-6bb08cf0e15a',
    predictions: [
      {
        probability: 0.05149666,
        tagId: 'e31ff107-5505-4753-be42-b369b21b026c',
        tagName: 'Hemlock',
      },
      {
        probability: 0.000193528482,
        tagId: '349d72ac-0948-4d51-b1e4-c14a1f9b848a',
        tagName: 'Japanese Cherry',
      },
    ],
    project: '64b822c5-8082-4b36-a426-27225f4aa18c',
  },
}
export const SuccessfulClassifyImageWithNoStoreRequestExample = {
  value: {
    created: '2019-03-06T02:15:00Z',
    id: '951098b2-9b69-427b-bddb-d5cb618874e3',
    iteration: 'fe1e83c4-6f50-4899-9544-6bb08cf0e15a',
    predictions: [
      {
        probability: 0.05149666,
        tagId: 'e31ff107-5505-4753-be42-b369b21b026c',
        tagName: 'Hemlock',
      },
      {
        probability: 0.000193528482,
        tagId: '349d72ac-0948-4d51-b1e4-c14a1f9b848a',
        tagName: 'Japanese Cherry',
      },
    ],
    project: '64b822c5-8082-4b36-a426-27225f4aa18c',
  },
}
export const SuccessfulClassifyImageRequestExample = {
  value: {
    created: '2019-03-06T02:15:00Z',
    id: '951098b2-9b69-427b-bddb-d5cb618874e3',
    iteration: 'fe1e83c4-6f50-4899-9544-6bb08cf0e15a',
    predictions: [
      {
        probability: 0.05149666,
        tagId: 'e31ff107-5505-4753-be42-b369b21b026c',
        tagName: 'Hemlock',
      },
      {
        probability: 0.000193528482,
        tagId: '349d72ac-0948-4d51-b1e4-c14a1f9b848a',
        tagName: 'Japanese Cherry',
      },
    ],
    project: '64b822c5-8082-4b36-a426-27225f4aa18c',
  },
}
export const SuccessfulDetectImageUrlWithNoStoreRequestExample = {
  value: {
    created: '2019-03-10T06:10:28Z',
    id: '64615ba1-b53f-e911-b05b-f8633f7a2ef1',
    iteration: '45c79472-7198-46e1-8ed7-bad2ca111957',
    predictions: [
      {
        boundingBox: { height: 0.156851858, left: 0.955476165, top: 0, width: 0.0412225723 },
        probability: 0.05149666,
        tagId: '7e703b80-3c7a-4c3c-bf48-9673c6891a75',
        tagName: 'Tag 1',
      },
      {
        boundingBox: { height: 0.6830492, left: 0.062178582, top: 0, width: 0.9378114 },
        probability: 0.000193528482,
        tagId: 'a0d06a54-18e4-4787-a9f9-27a9c13a91e8',
        tagName: 'Tag 2',
      },
    ],
    project: 'fb5bc587-b53f-e911-b05b-f8633f7a2ef1',
  },
}
export const SuccessfulDetectImageUrlRequestExample = {
  value: {
    created: '2019-03-10T06:10:28Z',
    id: '64615ba1-b53f-e911-b05b-f8633f7a2ef1',
    iteration: '45c79472-7198-46e1-8ed7-bad2ca111957',
    predictions: [
      {
        boundingBox: { height: 0.156851858, left: 0.955476165, top: 0, width: 0.0412225723 },
        probability: 0.05149666,
        tagId: '7e703b80-3c7a-4c3c-bf48-9673c6891a75',
        tagName: 'Tag 1',
      },
      {
        boundingBox: { height: 0.6830492, left: 0.062178582, top: 0, width: 0.9378114 },
        probability: 0.000193528482,
        tagId: 'a0d06a54-18e4-4787-a9f9-27a9c13a91e8',
        tagName: 'Tag 2',
      },
    ],
    project: 'fb5bc587-b53f-e911-b05b-f8633f7a2ef1',
  },
}
export const SuccessfulDetectImageWithNoStoreRequestExample = {
  value: {
    created: '2019-03-10T06:10:28Z',
    id: '64615ba1-b53f-e911-b05b-f8633f7a2ef1',
    iteration: '45c79472-7198-46e1-8ed7-bad2ca111957',
    predictions: [
      {
        boundingBox: { height: 0.156851858, left: 0.955476165, top: 0, width: 0.0412225723 },
        probability: 0.05149666,
        tagId: '7e703b80-3c7a-4c3c-bf48-9673c6891a75',
        tagName: 'Tag 1',
      },
      {
        boundingBox: { height: 0.6830492, left: 0.062178582, top: 0, width: 0.9378114 },
        probability: 0.000193528482,
        tagId: 'a0d06a54-18e4-4787-a9f9-27a9c13a91e8',
        tagName: 'Tag 2',
      },
    ],
    project: 'fb5bc587-b53f-e911-b05b-f8633f7a2ef1',
  },
}
export const SuccessfulDetectImageRequestExample = {
  value: {
    created: '2019-03-10T06:10:28Z',
    id: '64615ba1-b53f-e911-b05b-f8633f7a2ef1',
    iteration: '45c79472-7198-46e1-8ed7-bad2ca111957',
    predictions: [
      {
        boundingBox: { height: 0.156851858, left: 0.955476165, top: 0, width: 0.0412225723 },
        probability: 0.05149666,
        tagId: '7e703b80-3c7a-4c3c-bf48-9673c6891a75',
        tagName: 'Tag 1',
      },
      {
        boundingBox: { height: 0.6830492, left: 0.062178582, top: 0, width: 0.9378114 },
        probability: 0.000193528482,
        tagId: 'a0d06a54-18e4-4787-a9f9-27a9c13a91e8',
        tagName: 'Tag 2',
      },
    ],
    project: 'fb5bc587-b53f-e911-b05b-f8633f7a2ef1',
  },
}

export const postProjectIdClassifyIterationsPublishedNameImageHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', publishedName: 'string' })['~standard'] },
  query: { '~standard': type({ 'application?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      imageData: type('File').describe(
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImagePredictionSchema['~standard'] },
})

export const postProjectIdClassifyIterationsPublishedNameImageNostoreHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', publishedName: 'string' })['~standard'] },
  query: { '~standard': type({ 'application?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      imageData: type('File').describe(
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImagePredictionSchema['~standard'] },
})

export const postProjectIdClassifyIterationsPublishedNameUrlHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', publishedName: 'string' })['~standard'] },
  query: { '~standard': type({ 'application?': 'string' })['~standard'] },
  form: { '~standard': ImageUrlSchema['~standard'] },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': ImagePredictionSchema['~standard'] },
})

export const postProjectIdClassifyIterationsPublishedNameUrlNostoreHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', publishedName: 'string' })['~standard'] },
  query: { '~standard': type({ 'application?': 'string' })['~standard'] },
  form: { '~standard': ImageUrlSchema['~standard'] },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': ImagePredictionSchema['~standard'] },
})

export const postProjectIdDetectIterationsPublishedNameImageHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', publishedName: 'string' })['~standard'] },
  query: { '~standard': type({ 'application?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      imageData: type('File').describe(
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImagePredictionSchema['~standard'] },
})

export const postProjectIdDetectIterationsPublishedNameImageNostoreHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', publishedName: 'string' })['~standard'] },
  query: { '~standard': type({ 'application?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      imageData: type('File').describe(
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImagePredictionSchema['~standard'] },
})

export const postProjectIdDetectIterationsPublishedNameUrlHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', publishedName: 'string' })['~standard'] },
  query: { '~standard': type({ 'application?': 'string' })['~standard'] },
  form: { '~standard': ImageUrlSchema['~standard'] },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': ImagePredictionSchema['~standard'] },
})

export const postProjectIdDetectIterationsPublishedNameUrlNostoreHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', publishedName: 'string' })['~standard'] },
  query: { '~standard': type({ 'application?': 'string' })['~standard'] },
  form: { '~standard': ImageUrlSchema['~standard'] },
  json: { '~standard': ImageUrlSchema['~standard'] },
  response: { '~standard': ImagePredictionSchema['~standard'] },
})
