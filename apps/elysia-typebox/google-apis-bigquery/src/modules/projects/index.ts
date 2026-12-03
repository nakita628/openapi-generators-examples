import { Elysia, t } from 'elysia'
import {
  AggregateClassificationMetricsSchema,
  AggregationThresholdPolicySchema,
  ArgumentSchema,
  ArimaCoefficientsSchema,
  ArimaFittingMetricsSchema,
  ArimaForecastingMetricsSchema,
  ArimaModelInfoSchema,
  ArimaOrderSchema,
  ArimaResultSchema,
  ArimaSingleModelForecastingMetricsSchema,
  AvroOptionsSchema,
  BiEngineReasonSchema,
  BiEngineStatisticsSchema,
  BigLakeConfigurationSchema,
  BigQueryModelTrainingSchema,
  BigtableColumnSchema,
  BigtableColumnFamilySchema,
  BigtableOptionsSchema,
  BinaryClassificationMetricsSchema,
  BinaryConfusionMatrixSchema,
  BqmlIterationResultSchema,
  BqmlTrainingRunSchema,
  CategoricalValueSchema,
  CategoryCountSchema,
  CloneDefinitionSchema,
  ClusterSchema,
  ClusterInfoSchema,
  ClusteringSchema,
  ClusteringMetricsSchema,
  ConfusionMatrixSchema,
  ConnectionPropertySchema,
  CsvOptionsSchema,
  DataFormatOptionsSchema,
  DataMaskingStatisticsSchema,
  DataSplitResultSchema,
  DatasetSchema,
  DatasetAccessEntrySchema,
  DatasetListSchema,
  DatasetReferenceSchema,
  DestinationTablePropertiesSchema,
  DimensionalityReductionMetricsSchema,
  DmlStatisticsSchema,
  DoubleCandidatesSchema,
  DoubleHparamSearchSpaceSchema,
  DoubleRangeSchema,
  EncryptionConfigurationSchema,
  EntrySchema,
  ErrorProtoSchema,
  EvaluationMetricsSchema,
  ExplainQueryStageSchema,
  ExplainQueryStepSchema,
  ExplanationSchema,
  ExportDataStatisticsSchema,
  ExternalDataConfigurationSchema,
  ExternalDatasetReferenceSchema,
  ExternalServiceCostSchema,
  FeatureValueSchema,
  GetQueryResultsResponseSchema,
  GetServiceAccountResponseSchema,
  GlobalExplanationSchema,
  GoogleSheetsOptionsSchema,
  HighCardinalityJoinSchema,
  HivePartitioningOptionsSchema,
  HparamSearchSpacesSchema,
  HparamTuningTrialSchema,
  IndexUnusedReasonSchema,
  InputDataChangeSchema,
  IntArraySchema,
  IntArrayHparamSearchSpaceSchema,
  IntCandidatesSchema,
  IntHparamSearchSpaceSchema,
  IntRangeSchema,
  IterationResultSchema,
  JobSchema,
  JobCancelResponseSchema,
  JobConfigurationSchema,
  JobConfigurationExtractSchema,
  JobConfigurationLoadSchema,
  JobConfigurationQuerySchema,
  JobConfigurationTableCopySchema,
  JobCreationReasonSchema,
  JobListSchema,
  JobReferenceSchema,
  JobStatisticsSchema,
  JobStatistics2Schema,
  JobStatistics3Schema,
  JobStatistics4Schema,
  JobStatistics5Schema,
  JobStatusSchema,
  JsonObjectSchema,
  JsonOptionsSchema,
  JsonValueSchema,
  LinkedDatasetSourceSchema,
  ListModelsResponseSchema,
  ListRoutinesResponseSchema,
  ListRowAccessPoliciesResponseSchema,
  LoadQueryStatisticsSchema,
  MaterializedViewSchema,
  MaterializedViewDefinitionSchema,
  MaterializedViewStatisticsSchema,
  MaterializedViewStatusSchema,
  MetadataCacheStatisticsSchema,
  MlStatisticsSchema,
  ModelSchema,
  ModelDefinitionSchema,
  ModelExtractOptionsSchema,
  ModelReferenceSchema,
  MultiClassClassificationMetricsSchema,
  ParquetOptionsSchema,
  PerformanceInsightsSchema,
  PrincipalComponentInfoSchema,
  PrivacyPolicySchema,
  ProjectListSchema,
  ProjectReferenceSchema,
  QueryInfoSchema,
  QueryParameterSchema,
  QueryParameterTypeSchema,
  QueryParameterValueSchema,
  QueryRequestSchema,
  QueryResponseSchema,
  QueryTimelineSampleSchema,
  RangePartitioningSchema,
  RangeValueSchema,
  RankingMetricsSchema,
  RegressionMetricsSchema,
  RemoteFunctionOptionsSchema,
  RemoteModelInfoSchema,
  RoutineSchema,
  RoutineReferenceSchema,
  RowSchema,
  RowAccessPolicySchema,
  RowAccessPolicyReferenceSchema,
  RowLevelSecurityStatisticsSchema,
  ScriptOptionsSchema,
  ScriptStackFrameSchema,
  ScriptStatisticsSchema,
  SearchStatisticsSchema,
  SessionInfoSchema,
  SnapshotDefinitionSchema,
  SparkLoggingInfoSchema,
  SparkOptionsSchema,
  SparkStatisticsSchema,
  StagePerformanceChangeInsightSchema,
  StagePerformanceStandaloneInsightSchema,
  StandardSqlDataTypeSchema,
  StandardSqlFieldSchema,
  StandardSqlStructTypeSchema,
  StandardSqlTableTypeSchema,
  StreamingbufferSchema,
  StringHparamSearchSpaceSchema,
  SystemVariablesSchema,
  TableSchema,
  TableCellSchema,
  TableConstraintsSchema,
  TableDataInsertAllRequestSchema,
  TableDataInsertAllResponseSchema,
  TableDataListSchema,
  TableFieldSchemaSchema,
  TableListSchema,
  TableMetadataCacheUsageSchema,
  TableReferenceSchema,
  TableReplicationInfoSchema,
  TableRowSchema,
  TableSchemaSchema,
  TimePartitioningSchema,
  TrainingOptionsSchema,
  TrainingRunSchema,
  TransactionInfoSchema,
  TransformColumnSchema,
  UserDefinedFunctionResourceSchema,
  VectorSearchStatisticsSchema,
  ViewDefinitionSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    AggregateClassificationMetrics: AggregateClassificationMetricsSchema,
    AggregationThresholdPolicy: AggregationThresholdPolicySchema,
    Argument: ArgumentSchema,
    ArimaCoefficients: ArimaCoefficientsSchema,
    ArimaFittingMetrics: ArimaFittingMetricsSchema,
    ArimaForecastingMetrics: ArimaForecastingMetricsSchema,
    ArimaModelInfo: ArimaModelInfoSchema,
    ArimaOrder: ArimaOrderSchema,
    ArimaResult: ArimaResultSchema,
    ArimaSingleModelForecastingMetrics: ArimaSingleModelForecastingMetricsSchema,
    AvroOptions: AvroOptionsSchema,
    BiEngineReason: BiEngineReasonSchema,
    BiEngineStatistics: BiEngineStatisticsSchema,
    BigLakeConfiguration: BigLakeConfigurationSchema,
    BigQueryModelTraining: BigQueryModelTrainingSchema,
    BigtableColumn: BigtableColumnSchema,
    BigtableColumnFamily: BigtableColumnFamilySchema,
    BigtableOptions: BigtableOptionsSchema,
    BinaryClassificationMetrics: BinaryClassificationMetricsSchema,
    BinaryConfusionMatrix: BinaryConfusionMatrixSchema,
    BqmlIterationResult: BqmlIterationResultSchema,
    BqmlTrainingRun: BqmlTrainingRunSchema,
    CategoricalValue: CategoricalValueSchema,
    CategoryCount: CategoryCountSchema,
    CloneDefinition: CloneDefinitionSchema,
    Cluster: ClusterSchema,
    ClusterInfo: ClusterInfoSchema,
    Clustering: ClusteringSchema,
    ClusteringMetrics: ClusteringMetricsSchema,
    ConfusionMatrix: ConfusionMatrixSchema,
    ConnectionProperty: ConnectionPropertySchema,
    CsvOptions: CsvOptionsSchema,
    DataFormatOptions: DataFormatOptionsSchema,
    DataMaskingStatistics: DataMaskingStatisticsSchema,
    DataSplitResult: DataSplitResultSchema,
    Dataset: DatasetSchema,
    DatasetAccessEntry: DatasetAccessEntrySchema,
    DatasetList: DatasetListSchema,
    DatasetReference: DatasetReferenceSchema,
    DestinationTableProperties: DestinationTablePropertiesSchema,
    DimensionalityReductionMetrics: DimensionalityReductionMetricsSchema,
    DmlStatistics: DmlStatisticsSchema,
    DoubleCandidates: DoubleCandidatesSchema,
    DoubleHparamSearchSpace: DoubleHparamSearchSpaceSchema,
    DoubleRange: DoubleRangeSchema,
    EncryptionConfiguration: EncryptionConfigurationSchema,
    Entry: EntrySchema,
    ErrorProto: ErrorProtoSchema,
    EvaluationMetrics: EvaluationMetricsSchema,
    ExplainQueryStage: ExplainQueryStageSchema,
    ExplainQueryStep: ExplainQueryStepSchema,
    Explanation: ExplanationSchema,
    ExportDataStatistics: ExportDataStatisticsSchema,
    ExternalDataConfiguration: ExternalDataConfigurationSchema,
    ExternalDatasetReference: ExternalDatasetReferenceSchema,
    ExternalServiceCost: ExternalServiceCostSchema,
    FeatureValue: FeatureValueSchema,
    GetQueryResultsResponse: GetQueryResultsResponseSchema,
    GetServiceAccountResponse: GetServiceAccountResponseSchema,
    GlobalExplanation: GlobalExplanationSchema,
    GoogleSheetsOptions: GoogleSheetsOptionsSchema,
    HighCardinalityJoin: HighCardinalityJoinSchema,
    HivePartitioningOptions: HivePartitioningOptionsSchema,
    HparamSearchSpaces: HparamSearchSpacesSchema,
    HparamTuningTrial: HparamTuningTrialSchema,
    IndexUnusedReason: IndexUnusedReasonSchema,
    InputDataChange: InputDataChangeSchema,
    IntArray: IntArraySchema,
    IntArrayHparamSearchSpace: IntArrayHparamSearchSpaceSchema,
    IntCandidates: IntCandidatesSchema,
    IntHparamSearchSpace: IntHparamSearchSpaceSchema,
    IntRange: IntRangeSchema,
    IterationResult: IterationResultSchema,
    Job: JobSchema,
    JobCancelResponse: JobCancelResponseSchema,
    JobConfiguration: JobConfigurationSchema,
    JobConfigurationExtract: JobConfigurationExtractSchema,
    JobConfigurationLoad: JobConfigurationLoadSchema,
    JobConfigurationQuery: JobConfigurationQuerySchema,
    JobConfigurationTableCopy: JobConfigurationTableCopySchema,
    JobCreationReason: JobCreationReasonSchema,
    JobList: JobListSchema,
    JobReference: JobReferenceSchema,
    JobStatistics: JobStatisticsSchema,
    JobStatistics2: JobStatistics2Schema,
    JobStatistics3: JobStatistics3Schema,
    JobStatistics4: JobStatistics4Schema,
    JobStatistics5: JobStatistics5Schema,
    JobStatus: JobStatusSchema,
    JsonObject: JsonObjectSchema,
    JsonOptions: JsonOptionsSchema,
    JsonValue: JsonValueSchema,
    LinkedDatasetSource: LinkedDatasetSourceSchema,
    ListModelsResponse: ListModelsResponseSchema,
    ListRoutinesResponse: ListRoutinesResponseSchema,
    ListRowAccessPoliciesResponse: ListRowAccessPoliciesResponseSchema,
    LoadQueryStatistics: LoadQueryStatisticsSchema,
    MaterializedView: MaterializedViewSchema,
    MaterializedViewDefinition: MaterializedViewDefinitionSchema,
    MaterializedViewStatistics: MaterializedViewStatisticsSchema,
    MaterializedViewStatus: MaterializedViewStatusSchema,
    MetadataCacheStatistics: MetadataCacheStatisticsSchema,
    MlStatistics: MlStatisticsSchema,
    Model: ModelSchema,
    ModelDefinition: ModelDefinitionSchema,
    ModelExtractOptions: ModelExtractOptionsSchema,
    ModelReference: ModelReferenceSchema,
    MultiClassClassificationMetrics: MultiClassClassificationMetricsSchema,
    ParquetOptions: ParquetOptionsSchema,
    PerformanceInsights: PerformanceInsightsSchema,
    PrincipalComponentInfo: PrincipalComponentInfoSchema,
    PrivacyPolicy: PrivacyPolicySchema,
    ProjectList: ProjectListSchema,
    ProjectReference: ProjectReferenceSchema,
    QueryInfo: QueryInfoSchema,
    QueryParameter: QueryParameterSchema,
    QueryParameterType: QueryParameterTypeSchema,
    QueryParameterValue: QueryParameterValueSchema,
    QueryRequest: QueryRequestSchema,
    QueryResponse: QueryResponseSchema,
    QueryTimelineSample: QueryTimelineSampleSchema,
    RangePartitioning: RangePartitioningSchema,
    RangeValue: RangeValueSchema,
    RankingMetrics: RankingMetricsSchema,
    RegressionMetrics: RegressionMetricsSchema,
    RemoteFunctionOptions: RemoteFunctionOptionsSchema,
    RemoteModelInfo: RemoteModelInfoSchema,
    Routine: RoutineSchema,
    RoutineReference: RoutineReferenceSchema,
    Row: RowSchema,
    RowAccessPolicy: RowAccessPolicySchema,
    RowAccessPolicyReference: RowAccessPolicyReferenceSchema,
    RowLevelSecurityStatistics: RowLevelSecurityStatisticsSchema,
    ScriptOptions: ScriptOptionsSchema,
    ScriptStackFrame: ScriptStackFrameSchema,
    ScriptStatistics: ScriptStatisticsSchema,
    SearchStatistics: SearchStatisticsSchema,
    SessionInfo: SessionInfoSchema,
    SnapshotDefinition: SnapshotDefinitionSchema,
    SparkLoggingInfo: SparkLoggingInfoSchema,
    SparkOptions: SparkOptionsSchema,
    SparkStatistics: SparkStatisticsSchema,
    StagePerformanceChangeInsight: StagePerformanceChangeInsightSchema,
    StagePerformanceStandaloneInsight: StagePerformanceStandaloneInsightSchema,
    StandardSqlDataType: StandardSqlDataTypeSchema,
    StandardSqlField: StandardSqlFieldSchema,
    StandardSqlStructType: StandardSqlStructTypeSchema,
    StandardSqlTableType: StandardSqlTableTypeSchema,
    Streamingbuffer: StreamingbufferSchema,
    StringHparamSearchSpace: StringHparamSearchSpaceSchema,
    SystemVariables: SystemVariablesSchema,
    Table: TableSchema,
    TableCell: TableCellSchema,
    TableConstraints: TableConstraintsSchema,
    TableDataInsertAllRequest: TableDataInsertAllRequestSchema,
    TableDataInsertAllResponse: TableDataInsertAllResponseSchema,
    TableDataList: TableDataListSchema,
    TableFieldSchema: TableFieldSchemaSchema,
    TableList: TableListSchema,
    TableMetadataCacheUsage: TableMetadataCacheUsageSchema,
    TableReference: TableReferenceSchema,
    TableReplicationInfo: TableReplicationInfoSchema,
    TableRow: TableRowSchema,
    TableSchema: TableSchemaSchema,
    TimePartitioning: TimePartitioningSchema,
    TrainingOptions: TrainingOptionsSchema,
    TrainingRun: TrainingRunSchema,
    TransactionInfo: TransactionInfoSchema,
    TransformColumn: TransformColumnSchema,
    UserDefinedFunctionResource: UserDefinedFunctionResourceSchema,
    VectorSearchStatistics: VectorSearchStatisticsSchema,
    ViewDefinition: ViewDefinitionSchema,
  })
  .get('/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.bigqueryProjectsListQuery,
    response: { 200: 'ProjectList' },
    detail: {
      tags: ['projects'],
      description:
        'RPC to list projects to which the user has been granted any project role. Users of this method are encouraged to consider the [Resource Manager](https://cloud.google.com/resource-manager/docs/) API, which provides the underlying data for this method and has more capabilities.',
      operationId: 'bigquery.projects.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/projects/:projectId/datasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryDatasetsListParams,
    query: ProjectsModel.bigqueryDatasetsListQuery,
    response: { 200: 'DatasetList' },
    detail: {
      tags: ['datasets'],
      description:
        'Lists all datasets in the specified project to which the user has been granted the READER dataset role.',
      operationId: 'bigquery.datasets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/projects/:projectId/datasets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryDatasetsInsertParams,
    query: ProjectsModel.bigqueryDatasetsInsertQuery,
    body: 'Dataset',
    response: { 200: 'Dataset' },
    detail: {
      tags: ['datasets'],
      description: 'Creates a new empty dataset.',
      operationId: 'bigquery.datasets.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/projects/:projectId/datasets/:datasetId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryDatasetsGetParams,
    query: ProjectsModel.bigqueryDatasetsGetQuery,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['datasets'],
      description: 'Returns the dataset specified by datasetID.',
      operationId: 'bigquery.datasets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .put('/projects/:projectId/datasets/:datasetId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryDatasetsUpdateParams,
    query: ProjectsModel.bigqueryDatasetsUpdateQuery,
    body: 'Dataset',
    response: { 200: 'Dataset' },
    detail: {
      tags: ['datasets'],
      description:
        'Updates information in an existing dataset. The update method replaces the entire dataset resource, whereas the patch method only replaces fields that are provided in the submitted dataset resource.',
      operationId: 'bigquery.datasets.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/projects/:projectId/datasets/:datasetId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryDatasetsDeleteParams,
    query: ProjectsModel.bigqueryDatasetsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['datasets'],
      description:
        'Deletes the dataset specified by the datasetId value. Before you can delete a dataset, you must delete all its tables, either manually or by specifying deleteContents. Immediately after deletion, you can create another dataset with the same name.',
      operationId: 'bigquery.datasets.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/projects/:projectId/datasets/:datasetId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryDatasetsPatchParams,
    query: ProjectsModel.bigqueryDatasetsPatchQuery,
    body: 'Dataset',
    response: { 200: 'Dataset' },
    detail: {
      tags: ['datasets'],
      description:
        'Updates information in an existing dataset. The update method replaces the entire dataset resource, whereas the patch method only replaces fields that are provided in the submitted dataset resource. This method supports RFC5789 patch semantics.',
      operationId: 'bigquery.datasets.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/projects/:projectId/datasets/:datasetId/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryModelsListParams,
    query: ProjectsModel.bigqueryModelsListQuery,
    response: { 200: 'ListModelsResponse' },
    detail: {
      tags: ['models'],
      description:
        'Lists all models in the specified dataset. Requires the READER dataset role. After retrieving the list of models, you can get information about a particular model by calling the models.get method.',
      operationId: 'bigquery.models.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/projects/:projectId/datasets/:datasetId/models/:modelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryModelsGetParams,
    query: ProjectsModel.bigqueryModelsGetQuery,
    response: { 200: 'Model' },
    detail: {
      tags: ['models'],
      description: 'Gets the specified model resource by model ID.',
      operationId: 'bigquery.models.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .delete('/projects/:projectId/datasets/:datasetId/models/:modelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryModelsDeleteParams,
    query: ProjectsModel.bigqueryModelsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['models'],
      description: 'Deletes the model specified by modelId from the dataset.',
      operationId: 'bigquery.models.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch(
    '/projects/:projectId/datasets/:datasetId/models/:modelId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.bigqueryModelsPatchParams,
      query: ProjectsModel.bigqueryModelsPatchQuery,
      body: 'Model',
      response: { 200: 'Model' },
      detail: {
        tags: ['models'],
        description: 'Patch specific fields in the specified model.',
        operationId: 'bigquery.models.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/bigquery'],
            Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/projects/:projectId/datasets/:datasetId/routines', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryRoutinesListParams,
    query: ProjectsModel.bigqueryRoutinesListQuery,
    response: { 200: 'ListRoutinesResponse' },
    detail: {
      tags: ['routines'],
      description: 'Lists all routines in the specified dataset. Requires the READER dataset role.',
      operationId: 'bigquery.routines.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/projects/:projectId/datasets/:datasetId/routines', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryRoutinesInsertParams,
    query: ProjectsModel.bigqueryRoutinesInsertQuery,
    body: 'Routine',
    response: { 200: 'Routine' },
    detail: {
      tags: ['routines'],
      description: 'Creates a new routine in the dataset.',
      operationId: 'bigquery.routines.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/projects/:projectId/datasets/:datasetId/routines/:routineId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryRoutinesGetParams,
    query: ProjectsModel.bigqueryRoutinesGetQuery,
    response: { 200: 'Routine' },
    detail: {
      tags: ['routines'],
      description: 'Gets the specified routine resource by routine ID.',
      operationId: 'bigquery.routines.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .put(
    '/projects/:projectId/datasets/:datasetId/routines/:routineId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.bigqueryRoutinesUpdateParams,
      query: ProjectsModel.bigqueryRoutinesUpdateQuery,
      body: 'Routine',
      response: { 200: 'Routine' },
      detail: {
        tags: ['routines'],
        description:
          'Updates information in an existing routine. The update method replaces the entire Routine resource.',
        operationId: 'bigquery.routines.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/bigquery'],
            Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:projectId/datasets/:datasetId/routines/:routineId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.bigqueryRoutinesDeleteParams,
      query: ProjectsModel.bigqueryRoutinesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['routines'],
        description: 'Deletes the routine specified by routineId from the dataset.',
        operationId: 'bigquery.routines.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/bigquery'],
            Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/projects/:projectId/datasets/:datasetId/tables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryTablesListParams,
    query: ProjectsModel.bigqueryTablesListQuery,
    response: { 200: 'TableList' },
    detail: {
      tags: ['tables'],
      description: 'Lists all tables in the specified dataset. Requires the READER dataset role.',
      operationId: 'bigquery.tables.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/projects/:projectId/datasets/:datasetId/tables', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryTablesInsertParams,
    query: ProjectsModel.bigqueryTablesInsertQuery,
    body: 'Table',
    response: { 200: 'Table' },
    detail: {
      tags: ['tables'],
      description: 'Creates a new, empty table in the dataset.',
      operationId: 'bigquery.tables.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/projects/:projectId/datasets/:datasetId/tables/:tableId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryTablesGetParams,
    query: ProjectsModel.bigqueryTablesGetQuery,
    response: { 200: 'Table' },
    detail: {
      tags: ['tables'],
      description:
        'Gets the specified table resource by table ID. This method does not return the data in the table, it only returns the table resource, which describes the structure of this table.',
      operationId: 'bigquery.tables.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .put(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.bigqueryTablesUpdateParams,
      query: ProjectsModel.bigqueryTablesUpdateQuery,
      body: 'Table',
      response: { 200: 'Table' },
      detail: {
        tags: ['tables'],
        description:
          'Updates information in an existing table. The update method replaces the entire Table resource, whereas the patch method only replaces fields that are provided in the submitted Table resource.',
        operationId: 'bigquery.tables.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/bigquery'],
            Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .delete('/projects/:projectId/datasets/:datasetId/tables/:tableId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryTablesDeleteParams,
    query: ProjectsModel.bigqueryTablesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['tables'],
      description:
        'Deletes the table specified by tableId from the dataset. If the table contains data, all the data will be deleted.',
      operationId: 'bigquery.tables.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.bigqueryTablesPatchParams,
      query: ProjectsModel.bigqueryTablesPatchQuery,
      body: 'Table',
      response: { 200: 'Table' },
      detail: {
        tags: ['tables'],
        description:
          'Updates information in an existing table. The update method replaces the entire table resource, whereas the patch method only replaces fields that are provided in the submitted table resource. This method supports RFC5789 patch semantics.',
        operationId: 'bigquery.tables.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/bigquery'],
            Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/projects/:projectId/datasets/:datasetId/tables/:tableId/data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryTabledataListParams,
    query: ProjectsModel.bigqueryTabledataListQuery,
    response: { 200: 'TableDataList' },
    detail: {
      tags: ['tabledata'],
      description: 'List the content of a table in rows.',
      operationId: 'bigquery.tabledata.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId/insertAll',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.bigqueryTabledataInsertAllParams,
      query: ProjectsModel.bigqueryTabledataInsertAllQuery,
      body: 'TableDataInsertAllRequest',
      response: { 200: 'TableDataInsertAllResponse' },
      detail: {
        tags: ['tabledata'],
        description:
          'Streams data into BigQuery one record at a time without needing to run a load job.',
        operationId: 'bigquery.tabledata.insertAll',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/bigquery'],
            Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/bigquery.insertdata'],
            Oauth2c: ['https://www.googleapis.com/auth/bigquery.insertdata'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:projectId/datasets/:datasetId/tables/:tableId/rowAccessPolicies',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.bigqueryRowAccessPoliciesListParams,
      query: ProjectsModel.bigqueryRowAccessPoliciesListQuery,
      response: { 200: 'ListRowAccessPoliciesResponse' },
      detail: {
        tags: ['rowAccessPolicies'],
        description: 'Lists all row access policies on the specified table.',
        operationId: 'bigquery.rowAccessPolicies.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/bigquery'],
            Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
        ],
      },
    },
  )
  .get('/projects/:projectId/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryJobsListParams,
    query: ProjectsModel.bigqueryJobsListQuery,
    response: { 200: 'JobList' },
    detail: {
      tags: ['jobs'],
      description:
        'Lists all jobs that you started in the specified project. Job information is available for a six month period after creation. The job list is sorted in reverse chronological order, by job creation time. Requires the Can View project role, or the Is Owner project role if you set the allUsers property.',
      operationId: 'bigquery.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/projects/:projectId/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryJobsInsertParams,
    query: ProjectsModel.bigqueryJobsInsertQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['jobs'],
      description:
        "Starts a new asynchronous job. This API has two different kinds of endpoint URIs, as this method supports a variety of use cases. * The *Metadata* URI is used for most interactions, as it accepts the job configuration directly. * The *Upload* URI is ONLY for the case when you're sending both a load job configuration and a data stream together. In this case, the Upload URI accepts the job configuration and the data as two distinct multipart MIME parts.",
      operationId: 'bigquery.jobs.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
    },
  })
  .get('/projects/:projectId/jobs/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryJobsGetParams,
    query: ProjectsModel.bigqueryJobsGetQuery,
    response: { 200: 'Job' },
    detail: {
      tags: ['jobs'],
      description:
        "Returns information about a specific job. Job information is available for a six month period after creation. Requires that you're the person who ran the job, or have the Is Owner project role.",
      operationId: 'bigquery.jobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/projects/:projectId/jobs/:jobId/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryJobsCancelParams,
    query: ProjectsModel.bigqueryJobsCancelQuery,
    response: { 200: 'JobCancelResponse' },
    detail: {
      tags: ['jobs'],
      description:
        'Requests that a job be cancelled. This call will return immediately, and the client will need to poll for the job status to see if the cancel completed successfully. Cancelled jobs may still incur costs.',
      operationId: 'bigquery.jobs.cancel',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/projects/:projectId/jobs/:jobId/delete', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryJobsDeleteParams,
    query: ProjectsModel.bigqueryJobsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      description:
        "Requests the deletion of the metadata of a job. This call returns when the job's metadata is deleted.",
      operationId: 'bigquery.jobs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/projects/:projectId/queries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryJobsQueryParams,
    query: ProjectsModel.bigqueryJobsQueryQuery,
    body: 'QueryRequest',
    response: { 200: 'QueryResponse' },
    detail: {
      tags: ['jobs'],
      description:
        'Runs a BigQuery SQL query synchronously and returns query results if the query completes within a specified timeout.',
      operationId: 'bigquery.jobs.query',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/projects/:projectId/queries/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryJobsGetQueryResultsParams,
    query: ProjectsModel.bigqueryJobsGetQueryResultsQuery,
    response: { 200: 'GetQueryResultsResponse' },
    detail: {
      tags: ['jobs'],
      description: 'RPC to get the results of a query job.',
      operationId: 'bigquery.jobs.getQueryResults',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/projects/:projectId/serviceAccount', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.bigqueryProjectsGetServiceAccountParams,
    query: ProjectsModel.bigqueryProjectsGetServiceAccountQuery,
    response: { 200: 'GetServiceAccountResponse' },
    detail: {
      tags: ['projects'],
      description:
        'RPC to get the service account for a project used for interactions with Google Cloud KMS',
      operationId: 'bigquery.projects.getServiceAccount',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
