import { Elysia, t } from 'elysia'
import {
  ApiUsageSchema,
  ApiUsageListSchema,
  AttributesSchema,
  BoundingBoxSchema,
  CellLocationSchema,
  DatasetSchema,
  DatasetListSchema,
  DeletionResponseSchema,
  DetectionResultSchema,
  EntityObjectSchema,
  ExampleSchema,
  ExampleListSchema,
  GenerateAccessTokenResponseSchema,
  ImageClassificationRequestSchema,
  ImageClassificationResponseSchema,
  IntentPredictRequestSchema,
  IntentPredictResponseSchema,
  LabelSchema,
  LabelResultSchema,
  LabelSummarySchema,
  LearningCurveSchema,
  LearningCurveListSchema,
  MetricsSchema,
  ModelSchema,
  ModelListSchema,
  OCRPredictResponseSchema,
  OCRResultSchema,
  ObjectDetectionRequestSchema,
  ObjectDetectionResponseSchema,
  PlanDataSchema,
  PredictionErrorResponseSchema,
  SentimentPredictRequestSchema,
  SentimentPredictResponseSchema,
  TrainResponseSchema,
  V2LanguageTrainParamsSchema,
  V2VisionTrainParamsSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    ApiUsage: ApiUsageSchema,
    ApiUsageList: ApiUsageListSchema,
    Attributes: AttributesSchema,
    BoundingBox: BoundingBoxSchema,
    CellLocation: CellLocationSchema,
    Dataset: DatasetSchema,
    DatasetList: DatasetListSchema,
    DeletionResponse: DeletionResponseSchema,
    DetectionResult: DetectionResultSchema,
    EntityObject: EntityObjectSchema,
    Example: ExampleSchema,
    ExampleList: ExampleListSchema,
    GenerateAccessTokenResponse: GenerateAccessTokenResponseSchema,
    ImageClassificationRequest: ImageClassificationRequestSchema,
    ImageClassificationResponse: ImageClassificationResponseSchema,
    IntentPredictRequest: IntentPredictRequestSchema,
    IntentPredictResponse: IntentPredictResponseSchema,
    Label: LabelSchema,
    LabelResult: LabelResultSchema,
    LabelSummary: LabelSummarySchema,
    LearningCurve: LearningCurveSchema,
    LearningCurveList: LearningCurveListSchema,
    Metrics: MetricsSchema,
    Model: ModelSchema,
    ModelList: ModelListSchema,
    OCRPredictResponse: OCRPredictResponseSchema,
    OCRResult: OCRResultSchema,
    ObjectDetectionRequest: ObjectDetectionRequestSchema,
    ObjectDetectionResponse: ObjectDetectionResponseSchema,
    PlanData: PlanDataSchema,
    PredictionErrorResponse: PredictionErrorResponseSchema,
    SentimentPredictRequest: SentimentPredictRequestSchema,
    SentimentPredictResponse: SentimentPredictResponseSchema,
    TrainResponse: TrainResponseSchema,
    V2LanguageTrainParams: V2LanguageTrainParamsSchema,
    V2VisionTrainParams: V2VisionTrainParamsSchema,
  })
  .get('/v2/apiusage', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiUsageList' },
    detail: {
      tags: ['Check API Usage'],
      summary: 'Get API Isage',
      description:
        'Returns prediction usage on a monthly basis for the current calendar month and future months. Each apiusage object in the response corresponds to a calendar month in your plan.',
      operationId: 'getApiUsagePlansV2',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listDatasetsQuery,
    response: { 200: 'DatasetList' },
    detail: {
      tags: ['Language Datasets'],
      summary: 'Get All Datasets',
      description:
        'Returns a list of datasets and their labels that were created by the current user. The response is sorted by dataset ID.',
      operationId: 'listDatasets',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/language/datasets/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.uploadDatasetAsyncBody,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Language Datasets'],
      summary: 'Create a Dataset From a File Asynchronously',
      description:
        'Creates a dataset, labels, and examples from the specified .csv, .tsv, or .json file. The call returns immediately and continues to upload data in the background.',
      operationId: 'uploadDatasetAsync',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/language/datasets/upload/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.uploadDatasetSyncBody,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Language Datasets'],
      summary: 'Create a Dataset From a File Synchronously',
      description:
        'Creates a dataset, labels, and examples from the specified .csv, .tsv, or .json file. The call returns after the dataset is created and all of the data is uploaded.',
      operationId: 'uploadDatasetSync',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/datasets/:datasetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDatasetParams,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Language Datasets'],
      summary: 'Get a Dataset',
      description: 'Returns a single dataset.',
      operationId: 'getDataset',
      security: [{ bearer_token: [] }],
    },
  })
  .delete('/v2/language/datasets/:datasetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteDatasetParams,
    response: { 200: 'DeletionResponse' },
    detail: {
      tags: ['Language Datasets'],
      summary: 'Delete a Dataset',
      description: 'Deletes the specified dataset and associated labels and examples.',
      operationId: 'deleteDataset',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/datasets/:datasetId/examples', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getExamplesParams,
    query: V2Model.getExamplesQuery,
    response: { 200: 'ExampleList' },
    detail: {
      tags: ['Language Examples'],
      summary: 'Get All Examples',
      description: 'Returns all the examples for the specified dataset,',
      operationId: 'getExamples',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/datasets/:datasetId/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrainedModelsParams,
    query: V2Model.getTrainedModelsQuery,
    response: { 200: 'ModelList' },
    detail: {
      tags: ['Language Models'],
      summary: 'Get All Models',
      description: 'Returns all models for the specified dataset.',
      operationId: 'getTrainedModels',
      security: [{ bearer_token: [] }],
    },
  })
  .put('/v2/language/datasets/:datasetId/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateDatasetAsyncParams,
    body: V2Model.updateDatasetAsyncBody,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Language Examples'],
      summary: 'Create Examples From a File',
      description: 'Adds examples from a .csv, .tsv, or .json file to a dataset.',
      operationId: 'updateDatasetAsync',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/deletion/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getParams,
    response: { 200: 'DeletionResponse' },
    detail: {
      tags: ['Language Datasets'],
      summary: 'Get Deletion Status',
      description:
        'Returns the status of a language dataset or model deletion. When you delete a dataset or model, the deletion may not occur immediately. Use this call to find out when the deletion is complete.',
      operationId: 'get',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/examples', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getExamplesByLabelQuery,
    response: { 200: 'ExampleList' },
    detail: {
      tags: ['Language Examples'],
      summary: 'Get All Examples for Label',
      description:
        'Returns all the examples for the specified label. Returns both uploaded examples and feedback examples.',
      operationId: 'getExamplesByLabel',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/language/feedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.provideFeedbackBody,
    response: { 200: 'Example' },
    detail: {
      tags: ['Language Examples'],
      summary: 'Create a Feedback Example',
      description: 'Adds a feedback example to the dataset associated with the specified model.',
      operationId: 'provideFeedback',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/language/intent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IntentPredictRequest',
    response: { 200: 'IntentPredictResponse', 429: 'PredictionErrorResponse' },
    detail: {
      tags: ['Language Prediction'],
      summary: 'Prediction for Intent',
      description: 'Returns an intent prediction for the given string.',
      operationId: 'intentMultipart',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrainedModelMetricsParams,
    response: { 200: 'Metrics' },
    detail: {
      tags: ['Language Models'],
      summary: 'Get Model Metrics',
      description: 'Returns the metrics for a model',
      operationId: 'getTrainedModelMetrics',
      security: [{ bearer_token: [] }],
    },
  })
  .delete('/v2/language/models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteModelParams,
    response: { 201: 'DeletionResponse' },
    detail: {
      tags: ['Language Models'],
      summary: 'Delete a Model',
      description: 'Deletes the specified model.',
      operationId: 'deleteModel',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/models/:modelId/lc', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrainedModelLearningCurveParams,
    query: V2Model.getTrainedModelLearningCurveQuery,
    response: { 200: 'LearningCurveList' },
    detail: {
      tags: ['Language Models'],
      summary: 'Get Model Learning Curve',
      description: 'Returns the metrics for each epoch in a model.',
      operationId: 'getTrainedModelLearningCurve',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/language/retrain', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.retrainBody,
    response: { 200: 'TrainResponse' },
    detail: {
      tags: ['Language Training'],
      summary: 'Retrain a Dataset',
      description:
        'Retrains a dataset and updates a model. Use this API call when you want to update a model and keep the model ID instead of creating a new model.',
      operationId: 'retrain',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/language/sentiment', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SentimentPredictRequest',
    response: { 200: 'SentimentPredictResponse' },
    detail: {
      tags: ['Language Prediction'],
      summary: 'Prediction for Sentiment',
      description: 'Returns a sentiment prediction for the given string.',
      operationId: 'sentimentMultipart',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/language/train', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.trainBody,
    response: { 200: 'TrainResponse' },
    detail: {
      tags: ['Language Training'],
      summary: 'Train a Dataset',
      description: 'Trains a dataset and creates a model.',
      operationId: 'train',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/language/train/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrainStatusAndProgressParams,
    response: { 200: 'TrainResponse' },
    detail: {
      tags: ['Language Training'],
      summary: 'Get Training Status',
      description:
        "Returns the status of a model's training process. Use the progress field to determine how far the training has progressed. When training completes successfully, the status is SUCCEEDED and the progress is 1.",
      operationId: 'getTrainStatusAndProgress',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.generateTokenV2Body,
    response: { 200: 'GenerateAccessTokenResponse' },
    detail: {
      tags: ['Authorization'],
      summary: 'Generate an OAuth Token',
      description:
        'Returns an OAuth access token or a refresh token. You must pass a valid access token in the header of each API call.',
      operationId: 'generateTokenV2',
    },
  })
  .delete('/v2/oauth2/tokens/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.revokeRefreshTokenV2Params,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authorization'],
      summary: 'Delete a Refresh Token',
      operationId: 'revokeRefreshTokenV2',
      security: [{ bearer_token: [] }],
    },
  })
  .put('/v2/vision/bulkfeedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.updateDatasetAsync_1Body,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Vision Examples'],
      summary: 'Create Feedback Examples From a Zip File',
      description:
        'Adds feedback examples to the dataset associated with the specified object detection model.',
      operationId: 'updateDatasetAsync_1',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listDatasets_1Query,
    response: { 200: 'DatasetList' },
    detail: {
      tags: ['Vision Datasets'],
      summary: 'Get All Datasets',
      description:
        'Returns a list of datasets and their labels that were created by the current user. The response is sorted by dataset ID.',
      operationId: 'listDatasets_1',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/datasets', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.createDatasetBody,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Vision Datasets'],
      summary: 'Create a Dataset',
      description: "Creates a dataset and labels, if they're specified.",
      operationId: 'createDataset',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/datasets/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.uploadDatasetAsync_1Body,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Vision Datasets'],
      summary: 'Create a Dataset From a Zip File Asynchronously',
      description:
        'Creates a dataset, labels, and examples from the specified .zip file. The call returns immediately and continues to upload the images in the background.',
      operationId: 'uploadDatasetAsync_1',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/datasets/upload/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.uploadDatasetSync_1Body,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Vision Datasets'],
      summary: 'Create a Dataset From a Zip File Synchronously',
      description:
        'Creates a dataset, labels, and examples from the specified .zip file. The call returns after the dataset is created and all of the images are uploaded.',
      operationId: 'uploadDatasetSync_1',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/datasets/:datasetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDataset_1Params,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Vision Datasets'],
      summary: 'Get a Dataset',
      description: 'Returns a single dataset.',
      operationId: 'getDataset_1',
      security: [{ bearer_token: [] }],
    },
  })
  .delete('/v2/vision/datasets/:datasetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteDataset_1Params,
    response: { 201: 'DeletionResponse' },
    detail: {
      tags: ['Vision Datasets'],
      summary: 'Delete a Dataset',
      description: 'Deletes the specified dataset and associated labels and examples.',
      operationId: 'deleteDataset_1',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/datasets/:datasetId/examples', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getExamples_1Params,
    query: V2Model.getExamples_1Query,
    response: { 200: 'ExampleList' },
    detail: {
      tags: ['Vision Examples'],
      summary: 'Get All Examples',
      description:
        'Returns all the examples for the specified dataset. By default, returns examples created by uploading them from a .zip file.',
      operationId: 'getExamples_1',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/datasets/:datasetId/examples', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addExampleParams,
    body: V2Model.addExampleBody,
    response: { 200: 'Example' },
    detail: {
      tags: ['Vision Examples'],
      summary: 'Create an Example',
      description: 'Adds an example with the specified label to a dataset.',
      operationId: 'addExample',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/datasets/:datasetId/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrainedModels_1Params,
    query: V2Model.getTrainedModels_1Query,
    response: { 200: 'ModelList' },
    detail: {
      tags: ['Vision Models'],
      summary: 'Get All Models',
      description: 'Returns all models for the specified dataset.',
      operationId: 'getTrainedModels_1',
      security: [{ bearer_token: [] }],
    },
  })
  .put('/v2/vision/datasets/:datasetId/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateDatasetAsync_2Params,
    body: V2Model.updateDatasetAsync_2Body,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Vision Examples'],
      summary: 'Create Examples From a Zip File',
      description:
        'Adds examples from a .zip file to a dataset. You can use this call only with a dataset that was created from a .zip file.',
      operationId: 'updateDatasetAsync_2',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/deletion/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.get_1Params,
    response: { 200: 'DeletionResponse' },
    detail: {
      tags: ['Vision Datasets'],
      summary: 'Get Deletion Status',
      description:
        'Returns the status of an image dataset or model deletion. When you delete a dataset or model, the deletion may not occur immediately. Use this call to find out when the deletion is complete.',
      operationId: 'get_1',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/detect', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ObjectDetectionRequest',
    response: { 200: 'ObjectDetectionResponse' },
    detail: {
      tags: ['Vision Prediction'],
      summary: 'Detection with Image File',
      description:
        'Returns labels, probabilities, and bounding box coordinates for items detected in the specified local image file.',
      operationId: 'detectMultipart',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/examples', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getExamplesByLabel_1Query,
    response: { 200: 'ExampleList' },
    detail: {
      tags: ['Vision Examples'],
      summary: 'Get All Examples for Label',
      description:
        'Returns all the examples for the specified label. Returns both uploaded examples and feedback examples.',
      operationId: 'getExamplesByLabel_1',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/feedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.provideFeedback_1Body,
    response: { 200: 'Example' },
    detail: {
      tags: ['Vision Examples'],
      summary: 'Create a Feedback Example',
      description: 'Adds a feedback example to the dataset associated with the specified model.',
      operationId: 'provideFeedback_1',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrainedModelMetrics_1Params,
    response: { 200: 'Metrics' },
    detail: {
      tags: ['Vision Models'],
      summary: 'Get Model Metrics',
      description: 'Returns the metrics for a model',
      operationId: 'getTrainedModelMetrics_1',
      security: [{ bearer_token: [] }],
    },
  })
  .delete('/v2/vision/models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteModel_1Params,
    response: { 201: 'DeletionResponse' },
    detail: {
      tags: ['Vision Models'],
      summary: 'Delete a Model',
      description: 'Deletes the specified model.',
      operationId: 'deleteModel_1',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/models/:modelId/lc', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrainedModelLearningCurve_1Params,
    query: V2Model.getTrainedModelLearningCurve_1Query,
    response: { 200: 'LearningCurveList' },
    detail: {
      tags: ['Vision Models'],
      summary: 'Get Model Learning Curve',
      description: 'Returns the metrics for each epoch in a model.',
      operationId: 'getTrainedModelLearningCurve_1',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/ocr', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.ocrMultipartBody,
    response: { 200: 'OCRPredictResponse' },
    detail: {
      tags: ['Vision Prediction'],
      summary: 'Detect Text',
      description:
        'Returns a prediction from an OCR model for the specified image URL or local image file.',
      operationId: 'ocrMultipart',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/predict', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageClassificationRequest',
    response: { 200: 'ImageClassificationResponse' },
    detail: {
      tags: ['Vision Prediction'],
      summary: 'Make Prediction',
      description:
        'Returns a prediction from an image or multi-label model for the specified image.',
      operationId: 'predictMultipart',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/retrain', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.retrain_1Body,
    response: { 200: 'TrainResponse' },
    detail: {
      tags: ['Vision Training'],
      summary: 'Retrain a Dataset',
      description:
        'Retrains a dataset and updates a model. Use this API call when you want to update a model and keep the model ID instead of creating a new model.',
      operationId: 'retrain_1',
      security: [{ bearer_token: [] }],
    },
  })
  .post('/v2/vision/train', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.train_1Body,
    response: { 200: 'TrainResponse' },
    detail: {
      tags: ['Vision Training'],
      summary: 'Train a Dataset',
      description: 'Trains a dataset and creates a model.',
      operationId: 'train_1',
      security: [{ bearer_token: [] }],
    },
  })
  .get('/v2/vision/train/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrainStatusAndProgress_1Params,
    response: { 200: 'TrainResponse' },
    detail: {
      tags: ['Vision Training'],
      summary: 'Get Training Status',
      description:
        "Returns the status of a model's training process. Use the progress field to determine how far the training has progressed. When training completes successfully, the status is SUCCEEDED and the progress is 1.",
      operationId: 'getTrainStatusAndProgress_1',
      security: [{ bearer_token: [] }],
    },
  })
