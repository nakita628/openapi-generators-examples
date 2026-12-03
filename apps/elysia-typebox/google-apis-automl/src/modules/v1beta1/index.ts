import { Elysia } from 'elysia'
import {
  ArrayStatsSchema,
  BigQuerySourceSchema,
  BoundingBoxMetricsEntrySchema,
  BoundingBoxMetricsEntryConfidenceMetricsEntrySchema,
  CategoryStatsSchema,
  ClassificationEvaluationMetricsSchema,
  ClassificationEvaluationMetricsConfidenceMetricsEntrySchema,
  ClassificationEvaluationMetricsConfusionMatrixRowSchema,
  ColumnSpecSchema,
  ConfusionMatrixSchema,
  CorrelatedColumnSchema,
  CorrelationStatsSchema,
  DataStatsSchema,
  DataTypeSchema,
  DatasetSchema,
  EmptySchema,
  Float64StatsSchema,
  GcsSourceSchema,
  GranularStatsSchema,
  HistogramBucketSchema,
  ImageClassificationDatasetMetadataSchema,
  ImageClassificationModelMetadataSchema,
  ImageObjectDetectionDatasetMetadataSchema,
  ImageObjectDetectionEvaluationMetricsSchema,
  ImageObjectDetectionModelMetadataSchema,
  InputConfigSchema,
  ListColumnSpecsResponseSchema,
  ListDatasetsResponseSchema,
  ListLocationsResponseSchema,
  ListModelEvaluationsResponseSchema,
  ListModelsResponseSchema,
  ListOperationsResponseSchema,
  ListTableSpecsResponseSchema,
  LocationSchema,
  ModelSchema,
  ModelEvaluationSchema,
  OperationSchema,
  RegressionEvaluationMetricsSchema,
  SingleCategoryStatsSchema,
  StatusSchema,
  StringStatsSchema,
  StructStatsSchema,
  StructTypeSchema,
  TableSpecSchema,
  TablesDatasetMetadataSchema,
  TablesModelColumnInfoSchema,
  TablesModelMetadataSchema,
  TextClassificationDatasetMetadataSchema,
  TextClassificationModelMetadataSchema,
  TextExtractionDatasetMetadataSchema,
  TextExtractionEvaluationMetricsSchema,
  TextExtractionEvaluationMetricsConfidenceMetricsEntrySchema,
  TextExtractionModelMetadataSchema,
  TextSentimentDatasetMetadataSchema,
  TextSentimentEvaluationMetricsSchema,
  TextSentimentModelMetadataSchema,
  TimestampStatsSchema,
  TranslationDatasetMetadataSchema,
  TranslationEvaluationMetricsSchema,
  TranslationModelMetadataSchema,
  UnigramStatsSchema,
  VideoClassificationDatasetMetadataSchema,
  VideoClassificationModelMetadataSchema,
  VideoObjectTrackingDatasetMetadataSchema,
  VideoObjectTrackingEvaluationMetricsSchema,
  VideoObjectTrackingModelMetadataSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    ArrayStats: ArrayStatsSchema,
    BigQuerySource: BigQuerySourceSchema,
    BoundingBoxMetricsEntry: BoundingBoxMetricsEntrySchema,
    BoundingBoxMetricsEntryConfidenceMetricsEntry:
      BoundingBoxMetricsEntryConfidenceMetricsEntrySchema,
    CategoryStats: CategoryStatsSchema,
    ClassificationEvaluationMetrics: ClassificationEvaluationMetricsSchema,
    ClassificationEvaluationMetricsConfidenceMetricsEntry:
      ClassificationEvaluationMetricsConfidenceMetricsEntrySchema,
    ClassificationEvaluationMetricsConfusionMatrixRow:
      ClassificationEvaluationMetricsConfusionMatrixRowSchema,
    ColumnSpec: ColumnSpecSchema,
    ConfusionMatrix: ConfusionMatrixSchema,
    CorrelatedColumn: CorrelatedColumnSchema,
    CorrelationStats: CorrelationStatsSchema,
    DataStats: DataStatsSchema,
    DataType: DataTypeSchema,
    Dataset: DatasetSchema,
    Empty: EmptySchema,
    Float64Stats: Float64StatsSchema,
    GcsSource: GcsSourceSchema,
    GranularStats: GranularStatsSchema,
    HistogramBucket: HistogramBucketSchema,
    ImageClassificationDatasetMetadata: ImageClassificationDatasetMetadataSchema,
    ImageClassificationModelMetadata: ImageClassificationModelMetadataSchema,
    ImageObjectDetectionDatasetMetadata: ImageObjectDetectionDatasetMetadataSchema,
    ImageObjectDetectionEvaluationMetrics: ImageObjectDetectionEvaluationMetricsSchema,
    ImageObjectDetectionModelMetadata: ImageObjectDetectionModelMetadataSchema,
    InputConfig: InputConfigSchema,
    ListColumnSpecsResponse: ListColumnSpecsResponseSchema,
    ListDatasetsResponse: ListDatasetsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListModelEvaluationsResponse: ListModelEvaluationsResponseSchema,
    ListModelsResponse: ListModelsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListTableSpecsResponse: ListTableSpecsResponseSchema,
    Location: LocationSchema,
    Model: ModelSchema,
    ModelEvaluation: ModelEvaluationSchema,
    Operation: OperationSchema,
    RegressionEvaluationMetrics: RegressionEvaluationMetricsSchema,
    SingleCategoryStats: SingleCategoryStatsSchema,
    Status: StatusSchema,
    StringStats: StringStatsSchema,
    StructStats: StructStatsSchema,
    StructType: StructTypeSchema,
    TableSpec: TableSpecSchema,
    TablesDatasetMetadata: TablesDatasetMetadataSchema,
    TablesModelColumnInfo: TablesModelColumnInfoSchema,
    TablesModelMetadata: TablesModelMetadataSchema,
    TextClassificationDatasetMetadata: TextClassificationDatasetMetadataSchema,
    TextClassificationModelMetadata: TextClassificationModelMetadataSchema,
    TextExtractionDatasetMetadata: TextExtractionDatasetMetadataSchema,
    TextExtractionEvaluationMetrics: TextExtractionEvaluationMetricsSchema,
    TextExtractionEvaluationMetricsConfidenceMetricsEntry:
      TextExtractionEvaluationMetricsConfidenceMetricsEntrySchema,
    TextExtractionModelMetadata: TextExtractionModelMetadataSchema,
    TextSentimentDatasetMetadata: TextSentimentDatasetMetadataSchema,
    TextSentimentEvaluationMetrics: TextSentimentEvaluationMetricsSchema,
    TextSentimentModelMetadata: TextSentimentModelMetadataSchema,
    TimestampStats: TimestampStatsSchema,
    TranslationDatasetMetadata: TranslationDatasetMetadataSchema,
    TranslationEvaluationMetrics: TranslationEvaluationMetricsSchema,
    TranslationModelMetadata: TranslationModelMetadataSchema,
    UnigramStats: UnigramStatsSchema,
    VideoClassificationDatasetMetadata: VideoClassificationDatasetMetadataSchema,
    VideoClassificationModelMetadata: VideoClassificationModelMetadataSchema,
    VideoObjectTrackingDatasetMetadata: VideoObjectTrackingDatasetMetadataSchema,
    VideoObjectTrackingEvaluationMetrics: VideoObjectTrackingEvaluationMetricsSchema,
    VideoObjectTrackingModelMetadata: VideoObjectTrackingModelMetadataSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsOperationsGetParams,
    query: V1beta1Model.automlProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'automl.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsOperationsDeleteParams,
    query: V1beta1Model.automlProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'automl.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsDatasetsTableSpecsColumnSpecsPatchParams,
    query: V1beta1Model.automlProjectsLocationsDatasetsTableSpecsColumnSpecsPatchQuery,
    body: 'ColumnSpec',
    response: { 200: 'ColumnSpec' },
    detail: {
      tags: ['projects'],
      description: 'Updates a column spec.',
      operationId: 'automl.projects.locations.datasets.tableSpecs.columnSpecs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsListParams,
    query: V1beta1Model.automlProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'automl.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsOperationsListParams,
    query: V1beta1Model.automlProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'automl.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/columnSpecs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsDatasetsTableSpecsColumnSpecsListParams,
    query: V1beta1Model.automlProjectsLocationsDatasetsTableSpecsColumnSpecsListQuery,
    response: { 200: 'ListColumnSpecsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists column specs in a table spec.',
      operationId: 'automl.projects.locations.datasets.tableSpecs.columnSpecs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/datasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsDatasetsListParams,
    query: V1beta1Model.automlProjectsLocationsDatasetsListQuery,
    response: { 200: 'ListDatasetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists datasets in a project.',
      operationId: 'automl.projects.locations.datasets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/datasets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsDatasetsCreateParams,
    query: V1beta1Model.automlProjectsLocationsDatasetsCreateQuery,
    body: 'Dataset',
    response: { 200: 'Dataset' },
    detail: {
      tags: ['projects'],
      description: 'Creates a dataset.',
      operationId: 'automl.projects.locations.datasets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/modelEvaluations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsModelsModelEvaluationsListParams,
    query: V1beta1Model.automlProjectsLocationsModelsModelEvaluationsListQuery,
    response: { 200: 'ListModelEvaluationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists model evaluations.',
      operationId: 'automl.projects.locations.models.modelEvaluations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsModelsListParams,
    query: V1beta1Model.automlProjectsLocationsModelsListQuery,
    response: { 200: 'ListModelsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists models.',
      operationId: 'automl.projects.locations.models.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/models', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsModelsCreateParams,
    query: V1beta1Model.automlProjectsLocationsModelsCreateQuery,
    body: 'Model',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a model. Returns a Model in the response field when it completes. When you create a model, several model evaluations are created for it: a global evaluation, and one evaluation for each annotation spec.',
      operationId: 'automl.projects.locations.models.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/tableSpecs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.automlProjectsLocationsDatasetsTableSpecsListParams,
    query: V1beta1Model.automlProjectsLocationsDatasetsTableSpecsListQuery,
    response: { 200: 'ListTableSpecsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists table specs in a dataset.',
      operationId: 'automl.projects.locations.datasets.tableSpecs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
