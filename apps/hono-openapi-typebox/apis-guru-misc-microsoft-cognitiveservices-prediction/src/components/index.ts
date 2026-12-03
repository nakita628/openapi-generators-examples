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
        Type.Literal('BadRequestIterationName'),
        Type.Literal('BadRequestIterationNameNotUnique'),
        Type.Literal('BadRequestIterationDescription'),
        Type.Literal('BadRequestIterationIsNotTrained'),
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
        Type.Literal('ErrorProjectInvalidWorkspace'),
        Type.Literal('ErrorProjectInvalidPipelineConfiguration'),
        Type.Literal('ErrorProjectInvalidDomain'),
        Type.Literal('ErrorProjectTrainingRequestFailed'),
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

export const ImageUrlSchema = Type.Object(
  { url: Type.String({ description: 'Url of the image.', readOnly: false }) },
  { ref: 'ImageUrl', description: 'Image url.' },
)

export type ImageUrl = Static<typeof ImageUrlSchema>

export const EndpointParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApimKeySecurityScheme = { in: 'header', name: 'Prediction-Key', type: 'apiKey' }

export const ClassifyImageRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            imageData: Type.String({
              description:
                'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
            }),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const ClassifyImageWithNoStoreRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            imageData: Type.String({
              description:
                'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
            }),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const ImageUrlRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) },
    'application/x-www-form-urlencoded': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) },
    'application/xml': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) },
  },
  description:
    'An {Iris.Web.Api.Models.ImageUrl} that contains the url of the image to be evaluated.',
  required: true,
}
export const ImageUrl2RequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) },
    'application/x-www-form-urlencoded': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) },
    'application/xml': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(ImageUrlSchema)) },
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
