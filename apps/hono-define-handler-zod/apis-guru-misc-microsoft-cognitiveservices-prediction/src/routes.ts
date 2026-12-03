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
    ])
    .meta({ description: 'The error code.' }),
  message: z
    .string()
    .meta({ description: 'A message explaining the error reported by the service.' }),
})

export type CustomVisionError = z.infer<typeof CustomVisionErrorSchema>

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

export const ImageUrlSchema = z
  .object({ url: z.string().meta({ description: 'Url of the image.', readOnly: false }) })
  .meta({ description: 'Image url.' })

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const EndpointParamsSchema = z.string()

export const ApimKeySecurityScheme = { in: 'header', name: 'Prediction-Key', type: 'apiKey' }

export const ClassifyImageRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
          }),
      }),
    },
  },
  required: true,
}
export const ClassifyImageWithNoStoreRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        imageData: z
          .file()
          .meta({
            description:
              'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
          }),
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
  param: z.object({ projectId: z.uuid(), publishedName: z.string() }),
  query: z.object({ application: z.string().exactOptional() }),
  form: z.object({
    imageData: z
      .file()
      .meta({
        description:
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
      }),
  }),
  response: ImagePredictionSchema,
})

export const postProjectIdClassifyIterationsPublishedNameImageNostoreHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), publishedName: z.string() }),
  query: z.object({ application: z.string().exactOptional() }),
  form: z.object({
    imageData: z
      .file()
      .meta({
        description:
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
      }),
  }),
  response: ImagePredictionSchema,
})

export const postProjectIdClassifyIterationsPublishedNameUrlHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), publishedName: z.string() }),
  query: z.object({ application: z.string().exactOptional() }),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})

export const postProjectIdClassifyIterationsPublishedNameUrlNostoreHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), publishedName: z.string() }),
  query: z.object({ application: z.string().exactOptional() }),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})

export const postProjectIdDetectIterationsPublishedNameImageHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), publishedName: z.string() }),
  query: z.object({ application: z.string().exactOptional() }),
  form: z.object({
    imageData: z
      .file()
      .meta({
        description:
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
      }),
  }),
  response: ImagePredictionSchema,
})

export const postProjectIdDetectIterationsPublishedNameImageNostoreHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), publishedName: z.string() }),
  query: z.object({ application: z.string().exactOptional() }),
  form: z.object({
    imageData: z
      .file()
      .meta({
        description:
          'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
      }),
  }),
  response: ImagePredictionSchema,
})

export const postProjectIdDetectIterationsPublishedNameUrlHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), publishedName: z.string() }),
  query: z.object({ application: z.string().exactOptional() }),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})

export const postProjectIdDetectIterationsPublishedNameUrlNostoreHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), publishedName: z.string() }),
  query: z.object({ application: z.string().exactOptional() }),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})
