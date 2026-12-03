import { t, type UnwrapSchema } from 'elysia'
import { V2LanguageTrainParamsSchema, V2VisionTrainParamsSchema } from '../../components/schemas'

export const V2Model = {
  listDatasetsQuery: t.Object({
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '25' })),
    global: t.Optional(t.Boolean({ default: false })),
  }),
  uploadDatasetAsyncBody: t.Form({
    data: t.Optional(
      t.String({
        description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'weather',
        description:
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
      }),
    ),
    path: t.Optional(t.String({ description: 'URL of the .csv, .tsv, or .json file.' })),
    type: t.Optional(
      t.UnionEnum(['text-intent', 'text-sentiment'], {
        description: 'Type of dataset data.',
        default: undefined,
      }),
    ),
  }),
  uploadDatasetSyncBody: t.Form({
    data: t.Optional(
      t.String({
        description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'weather',
        description:
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
      }),
    ),
    path: t.Optional(t.String({ description: 'URL of the .csv, .tsv, or .json file.' })),
    type: t.Optional(
      t.UnionEnum(['text-intent', 'text-sentiment'], {
        description: 'Type of dataset data.',
        default: undefined,
      }),
    ),
  }),
  getDatasetParams: t.Object({ datasetId: t.String() }),
  deleteDatasetParams: t.Object({ datasetId: t.String() }),
  getExamplesParams: t.Object({ datasetId: t.String() }),
  getExamplesQuery: t.Object({
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '100' })),
    source: t.Optional(t.UnionEnum(['all', 'feedback', 'upload'], { default: undefined })),
  }),
  getTrainedModelsParams: t.Object({ datasetId: t.String() }),
  getTrainedModelsQuery: t.Object({
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '100' })),
  }),
  updateDatasetAsyncParams: t.Object({ datasetId: t.String() }),
  updateDatasetAsyncBody: t.Form({
    data: t.Optional(
      t.String({ description: 'Path to the .csv, .tsv, or .json file on a local drive. ' }),
    ),
    type: t.Optional(t.String({ description: 'URL of the .csv, .tsv, or .json file.' })),
  }),
  getParams: t.Object({ id: t.String() }),
  getExamplesByLabelQuery: t.Object({
    labelId: t.Optional(t.String()),
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '100' })),
  }),
  provideFeedbackBody: t.Form({
    document: t.Optional(
      t.String({ description: 'Intent or sentiment string to add to the dataset.' }),
    ),
    expectedLabel: t.Optional(
      t.String({
        description: 'Correct label for the example. Must be a label that exists in the dataset.',
      }),
    ),
    modelId: t.Optional(
      t.String({
        description:
          'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 180,
        example: 'feedback-2',
        description: 'Name of the example. Optional. Maximum length is 180 characters.',
      }),
    ),
  }),
  getTrainedModelMetricsParams: t.Object({ modelId: t.String() }),
  deleteModelParams: t.Object({ modelId: t.String() }),
  getTrainedModelLearningCurveParams: t.Object({ modelId: t.String() }),
  getTrainedModelLearningCurveQuery: t.Object({
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '25' })),
  }),
  retrainBody: t.Form({
    algorithm: t.Optional(t.String({ example: 'intent', description: 'Algorithm used for train' })),
    epochs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1000,
        example: 20,
        description: 'Number of training iterations for the neural network. Optional.',
      }),
    ),
    learningRate: t.Optional(
      t.Numeric({
        format: 'float',
        example: 0.0001,
        description: 'N/A for intent or sentiment models.',
      }),
    ),
    modelId: t.Optional(
      t.String({
        example: '7JXCXTRXTMNLJCEF2DR5CJ46QU',
        description: 'ID of the model to be updated from the training.',
      }),
    ),
    trainParams: t.Optional(V2LanguageTrainParamsSchema),
  }),
  trainBody: t.Form({
    algorithm: t.Optional(t.String({ example: 'intent', description: 'Algorithm used for train' })),
    datasetId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 57,
        description: 'ID of the dataset to train.',
      }),
    ),
    epochs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1000,
        example: 20,
        description: 'Number of training iterations for the neural network. Optional.',
      }),
    ),
    learningRate: t.Optional(
      t.Numeric({ format: 'double', description: 'N/A for intent or sentiment models.' }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 180,
        description: 'Name of the model. Maximum length is 180 characters.',
      }),
    ),
    trainParams: t.Optional(V2LanguageTrainParamsSchema),
  }),
  getTrainStatusAndProgressParams: t.Object({ modelId: t.String() }),
  generateTokenV2Body: t.Object({
    assertion: t.Optional(
      t.String({
        example: 'SOME_ASSERTION_STRING',
        description: 'encrypted payload to identify yourself',
      }),
    ),
    grant_type: t.Optional(
      t.UnionEnum(['urn:ietf:params:oauth:grant-type:jwt-bearer', 'refresh_token'], {
        example: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        description: 'specify the authentication method desired',
        default: undefined,
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        example: 'SomeRefreshToken',
        description: 'The refresh token you created previously.',
      }),
    ),
    scope: t.Optional(
      t.String({ example: 'offline', description: 'set to `offline` to generate a refresh token' }),
    ),
    valid_for: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 120,
        description:
          'Number of seconds until the access token expires. Default is 60 seconds. Maximum value is 30 days',
        default: 60,
      }),
    ),
  }),
  revokeRefreshTokenV2Params: t.Object({ token: t.String() }),
  updateDatasetAsync_1Body: t.Form({
    data: t.Optional(
      t.String({
        description:
          'Local .zip file to upload. The maximum .zip file size you can upload from a local drive is 50 MB.',
      }),
    ),
    modelId: t.Optional(
      t.String({
        description:
          'ID of the model that misclassified the images. The feedback examples are added to the dataset associated with this model.',
      }),
    ),
  }),
  listDatasets_1Query: t.Object({
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '25' })),
    global: t.Optional(t.Boolean({ default: false })),
  }),
  createDatasetBody: t.Form({
    labels: t.Optional(
      t.String({
        example: 'beach,mountain',
        description:
          'Optional comma-separated list of labels. If specified, creates the labels in the dataset. Maximum number of labels per dataset is 250.',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 180,
        example: 'Beach and Mountain',
        description: 'Name of the dataset. Maximum length is 180 characters.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['image', 'image-multi-label'], {
        description: 'Type of dataset data',
        default: undefined,
      }),
    ),
  }),
  uploadDatasetAsync_1Body: t.Form({
    data: t.Optional(
      t.String({ description: 'Path to the .zip file on the local drive (FilePart).' }),
    ),
    name: t.Optional(
      t.String({
        example: 'mountainvsbeach',
        description:
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
      }),
    ),
    path: t.Optional(t.String({ description: 'URL of the .zip file.' })),
    type: t.Optional(
      t.UnionEnum(['image', 'image-detection', 'image-multi-label'], {
        description: 'Type of dataset data.',
        default: undefined,
      }),
    ),
  }),
  uploadDatasetSync_1Body: t.Form({
    data: t.Optional(
      t.String({ description: 'Path to the .zip file on the local drive (FilePart).' }),
    ),
    name: t.Optional(
      t.String({
        example: 'mountainvsbeach',
        description:
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
      }),
    ),
    path: t.Optional(t.String({ description: 'URL of the .zip file.' })),
    type: t.Optional(
      t.UnionEnum(['image', 'image-detection', 'image-multi-label'], {
        description: 'Type of dataset data.',
        default: undefined,
      }),
    ),
  }),
  getDataset_1Params: t.Object({ datasetId: t.String() }),
  deleteDataset_1Params: t.Object({ datasetId: t.String() }),
  getExamples_1Params: t.Object({ datasetId: t.String() }),
  getExamples_1Query: t.Object({
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '100' })),
    source: t.Optional(t.UnionEnum(['all', 'feedback', 'upload'], { default: undefined })),
  }),
  addExampleParams: t.Object({ datasetId: t.String() }),
  addExampleBody: t.Form({
    data: t.Optional(t.String({ description: 'Location of the local image file to upload.' })),
    labelId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 42,
        description: 'ID of the label to add to the example.',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 180,
        description: 'Name of the example. Maximum length is 180 characters.',
      }),
    ),
  }),
  getTrainedModels_1Params: t.Object({ datasetId: t.String() }),
  getTrainedModels_1Query: t.Object({
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '100' })),
  }),
  updateDatasetAsync_2Params: t.Object({ datasetId: t.String() }),
  updateDatasetAsync_2Body: t.Form({
    data: t.Optional(t.String({ description: 'Location of the local image file to upload.' })),
    path: t.Optional(t.String({ description: 'URL of the .zip file.' })),
  }),
  get_1Params: t.Object({ id: t.String() }),
  getExamplesByLabel_1Query: t.Object({
    labelId: t.Optional(t.String()),
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '100' })),
  }),
  provideFeedback_1Body: t.Form({
    data: t.Optional(t.String({ description: 'Local image file to upload.' })),
    expectedLabel: t.Optional(
      t.String({
        description: 'Correct label for the example. Must be a label that exists in the dataset.',
      }),
    ),
    modelId: t.Optional(
      t.String({
        description:
          'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 180,
        example: 'feedback-1',
        description: 'Name of the example. Optional. Maximum length is 180 characters.',
      }),
    ),
  }),
  getTrainedModelMetrics_1Params: t.Object({
    modelId: t.String({ example: 'SomeModelId', description: 'Model Id' }),
  }),
  deleteModel_1Params: t.Object({
    modelId: t.String({ example: 'SomeModelId', description: 'Model Id' }),
  }),
  getTrainedModelLearningCurve_1Params: t.Object({
    modelId: t.String({ example: 'SomeModelId', description: 'Model Id' }),
  }),
  getTrainedModelLearningCurve_1Query: t.Object({
    offset: t.Optional(t.String({ default: '0' })),
    count: t.Optional(t.String({ default: '25' })),
  }),
  ocrMultipartBody: t.Form({
    modelId: t.Optional(
      t.String({
        example: 'WJH4YCA7YX4PCWVNCYNWYHBMY4',
        description:
          'ID of the model that makes the prediction. Valid values are OCRModel and tabulatev2.',
      }),
    ),
    sampleContent: t.Optional(
      t.File({
        description: 'Binary content of image file uploaded as multipart/form-data. Optional.',
      }),
    ),
    sampleId: t.Optional(
      t.String({
        description:
          'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
      }),
    ),
    sampleLocation: t.Optional(
      t.String({
        description:
          'URL of the image file. Use this parameter when sending in a file from a web location. Optional.',
      }),
    ),
    task: t.Optional(
      t.String({
        example: 'table',
        description:
          'Optional. Designates the type of data in the image. Default is text. Valid values: contact, table, and text.',
        default: 'text',
      }),
    ),
  }),
  retrain_1Body: t.Form({
    algorithm: t.Optional(
      t.String({
        example: 'object-detection',
        description:
          'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
      }),
    ),
    epochs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1000,
        example: 20,
        description: 'Number of training iterations for the neural network. Optional.',
      }),
    ),
    learningRate: t.Optional(
      t.Numeric({
        format: 'float',
        example: 0.0001,
        description:
          'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
      }),
    ),
    modelId: t.Optional(
      t.String({
        example: '7JXCXTRXTMNLJCEF2DR5CJ46QU',
        description: 'ID of the model to be updated from the training.',
      }),
    ),
    trainParams: t.Optional(V2VisionTrainParamsSchema),
  }),
  train_1Body: t.Form({
    algorithm: t.Optional(
      t.String({
        example: 'object-detection',
        description:
          'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
      }),
    ),
    datasetId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 57,
        description: 'ID of the dataset to train.',
      }),
    ),
    epochs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 1000,
        example: 20,
        description: 'Number of training iterations for the neural network. Optional.',
      }),
    ),
    learningRate: t.Optional(
      t.Numeric({
        format: 'double',
        example: 0.0001,
        description:
          'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 180,
        description: 'Name of the model. Maximum length is 180 characters.',
      }),
    ),
    trainParams: t.Optional(V2VisionTrainParamsSchema),
  }),
  getTrainStatusAndProgress_1Params: t.Object({
    modelId: t.String({ example: 'SomeModelId', description: 'Model Id' }),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
