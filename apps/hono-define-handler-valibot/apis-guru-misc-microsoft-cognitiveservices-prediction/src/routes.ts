import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BoundingBoxSchema = v.pipe(
  v.object({
    height: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Height.'),
      v.metadata({ readOnly: false }),
    ),
    left: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Coordinate of the left boundary.'),
      v.metadata({ readOnly: false }),
    ),
    top: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Coordinate of the top boundary.'),
      v.metadata({ readOnly: false }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Width.'),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.description('Bounding box that defines a region of an image.'),
)

export type BoundingBox = v.InferOutput<typeof BoundingBoxSchema>

export const CustomVisionErrorSchema = v.object({
  code: v.pipe(
    v.picklist([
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
    ]),
    v.description('The error code.'),
  ),
  message: v.pipe(
    v.string(),
    v.description('A message explaining the error reported by the service.'),
  ),
})

export type CustomVisionError = v.InferOutput<typeof CustomVisionErrorSchema>

export const PredictionSchema = v.pipe(
  v.partial(
    v.object({
      boundingBox: BoundingBoxSchema,
      probability: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Probability of the tag.'),
        v.metadata({ readOnly: true }),
      ),
      tagId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Id of the predicted tag.'),
        v.metadata({ readOnly: true }),
      ),
      tagName: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the predicted tag.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Prediction result.'),
)

export type Prediction = v.InferOutput<typeof PredictionSchema>

export const ImagePredictionSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date this prediction was created.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Prediction Id.'),
        v.metadata({ readOnly: true }),
      ),
      iteration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Iteration Id.'),
        v.metadata({ readOnly: true }),
      ),
      predictions: v.pipe(
        v.array(PredictionSchema),
        v.description('List of predictions.'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Project Id.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Result of an image prediction request.'),
)

export type ImagePrediction = v.InferOutput<typeof ImagePredictionSchema>

export const ImageUrlSchema = v.pipe(
  v.object({
    url: v.pipe(v.string(), v.description('Url of the image.'), v.metadata({ readOnly: false })),
  }),
  v.description('Image url.'),
)

export type ImageUrl = v.InferOutput<typeof ImageUrlSchema>

export const EndpointParamsSchema = v.string()

export const ApimKeySecurityScheme = { in: 'header', name: 'Prediction-Key', type: 'apiKey' }

export const ClassifyImageRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        imageData: v.pipe(
          v.file(),
          v.description(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
          ),
        ),
      }),
    },
  },
  required: true,
}
export const ClassifyImageWithNoStoreRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        imageData: v.pipe(
          v.file(),
          v.description(
            'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
          ),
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
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    publishedName: v.string(),
  }),
  query: v.partial(v.object({ application: v.string() })),
  form: v.object({
    imageData: v.pipe(
      v.file(),
      v.description(
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
      ),
    ),
  }),
  response: ImagePredictionSchema,
})

export const postProjectIdClassifyIterationsPublishedNameImageNostoreHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    publishedName: v.string(),
  }),
  query: v.partial(v.object({ application: v.string() })),
  form: v.object({
    imageData: v.pipe(
      v.file(),
      v.description(
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
      ),
    ),
  }),
  response: ImagePredictionSchema,
})

export const postProjectIdClassifyIterationsPublishedNameUrlHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    publishedName: v.string(),
  }),
  query: v.partial(v.object({ application: v.string() })),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})

export const postProjectIdClassifyIterationsPublishedNameUrlNostoreHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    publishedName: v.string(),
  }),
  query: v.partial(v.object({ application: v.string() })),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})

export const postProjectIdDetectIterationsPublishedNameImageHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    publishedName: v.string(),
  }),
  query: v.partial(v.object({ application: v.string() })),
  form: v.object({
    imageData: v.pipe(
      v.file(),
      v.description(
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 4MB.',
      ),
    ),
  }),
  response: ImagePredictionSchema,
})

export const postProjectIdDetectIterationsPublishedNameImageNostoreHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    publishedName: v.string(),
  }),
  query: v.partial(v.object({ application: v.string() })),
  form: v.object({
    imageData: v.pipe(
      v.file(),
      v.description(
        'Binary image data. Supported formats are JPEG, GIF, PNG, and BMP. Supports images up to 0MB.',
      ),
    ),
  }),
  response: ImagePredictionSchema,
})

export const postProjectIdDetectIterationsPublishedNameUrlHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    publishedName: v.string(),
  }),
  query: v.partial(v.object({ application: v.string() })),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})

export const postProjectIdDetectIterationsPublishedNameUrlNostoreHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    publishedName: v.string(),
  }),
  query: v.partial(v.object({ application: v.string() })),
  form: ImageUrlSchema,
  json: ImageUrlSchema,
  response: ImagePredictionSchema,
})
