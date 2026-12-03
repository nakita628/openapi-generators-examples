import { Elysia, t } from 'elysia'
import {
  ActivityChangedBySchema,
  ActivityImpactSchema,
  ActivityImpactChartSchema,
  ActivityRecordSchema,
  ActivityResponseSchema,
  AdvancedDataTypeSchemaSchema,
  AnnotationLayerSchema,
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiGetListUserSchema,
  AnnotationLayerRestApiGetListUser1Schema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiGetAnnotationLayerSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiGetListUserSchema,
  AnnotationRestApiGetListUser1Schema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  AvailableDomainsSchemaSchema,
  CacheInvalidationRequestSchemaSchema,
  CanvasRestApiGetSchema,
  CanvasRestApiGetSubjectSchema,
  CanvasRestApiGetSubject1Schema,
  CanvasRestApiGetThemeSchema,
  CanvasRestApiGetUserSchema,
  CanvasRestApiGetUser1Schema,
  CanvasRestApiGetListSchema,
  CanvasRestApiGetListSubjectSchema,
  CanvasRestApiGetListUserSchema,
  CanvasRestApiGetListUser1Schema,
  CanvasRestApiPostSchema,
  CanvasRestApiPutSchema,
  CatalogsResponseSchemaSchema,
  ChartCacheScreenshotResponseSchemaSchema,
  ChartCacheWarmUpRequestSchemaSchema,
  ChartCacheWarmUpResponseSchemaSchema,
  ChartCacheWarmUpResponseSingleSchema,
  ChartDataAsyncResponseSchemaSchema,
  ChartDataDatasourceSchema,
  ChartDataExtrasSchema,
  ChartDataFilterSchema,
  ChartDataPostProcessingOperationSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataQueryObjectSchema,
  ChartDataQueryTimingSchema,
  ChartDataResponseResultSchema,
  ChartDataResponseSchemaSchema,
  ChartDataStopSchemaSchema,
  ChartDataTimingSchema,
  ChartEntityResponseSchemaSchema,
  ChartFavStarResponseResultSchema,
  ChartGetResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiGetListDashboardSchema,
  ChartRestApiGetListSqlaTableSchema,
  ChartRestApiGetListSubjectSchema,
  ChartRestApiGetListSubject1Schema,
  ChartRestApiGetListTagSchema,
  ChartRestApiGetListUserSchema,
  ChartRestApiGetListUser1Schema,
  ChartRestApiGetListUser2Schema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiGetUserSchema,
  CssTemplateRestApiGetUser1Schema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiGetListUserSchema,
  CssTemplateRestApiGetListUser1Schema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  CurrentUserPutSchemaSchema,
  DashboardSchema,
  DashboardCacheScreenshotResponseSchemaSchema,
  DashboardChartCustomizationsConfigUpdateSchemaSchema,
  DashboardColorsConfigUpdateSchemaSchema,
  DashboardCopySchemaSchema,
  DashboardDatasetSchemaSchema,
  DashboardExportXlsxPostSchemaSchema,
  DashboardExportXlsxResponseSchemaSchema,
  DashboardFilterInfoSchema,
  DashboardFiltersResponseSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardNativeFiltersConfigUpdateSchemaSchema,
  DashboardPermalinkStateSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiGetListSubjectSchema,
  DashboardRestApiGetListSubject1Schema,
  DashboardRestApiGetListTagSchema,
  DashboardRestApiGetListUserSchema,
  DashboardRestApiGetListUser1Schema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DashboardScreenshotPostSchemaSchema,
  DatabaseSchema,
  Database1Schema,
  DatabaseConnectionSchemaSchema,
  DatabaseFunctionNamesResponseSchema,
  DatabaseOAuth2TokensDeleteSchemaSchema,
  DatabaseOAuth2TokensRestApiGetListSchema,
  DatabaseOAuth2TokensRestApiGetListUserSchema,
  DatabaseRelatedChartSchema,
  DatabaseRelatedChartsSchema,
  DatabaseRelatedDashboardSchema,
  DatabaseRelatedDashboardsSchema,
  DatabaseRelatedDatasetSchema,
  DatabaseRelatedDatasetsSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiGetListUserSchema,
  DatabaseRestApiGetListUser1Schema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseSSHTunnelSchema,
  DatabaseSSHTunnelValidationSchema,
  DatabaseSchemaAccessForFileUploadResponseSchema,
  DatabaseTablesResponseSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  DatasetSchema,
  DatasetCacheWarmUpRequestSchemaSchema,
  DatasetCacheWarmUpResponseSchemaSchema,
  DatasetCacheWarmUpResponseSingleSchema,
  DatasetColumnsPutSchema,
  DatasetDuplicateSchemaSchema,
  DatasetMetricCurrencyPutSchema,
  DatasetMetricsPutSchema,
  DatasetPurgeImpactCollectionSchema,
  DatasetPurgeImpactObjectSchema,
  DatasetPurgeImpactSchemaSchema,
  DatasetPurgeRequestSchemaSchema,
  DatasetRelatedChartSchema,
  DatasetRelatedChartsSchema,
  DatasetRelatedDashboardSchema,
  DatasetRelatedDashboardsSchema,
  DatasetRelatedObjectsResponseSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiGetDatabaseSchema,
  DatasetRestApiGetSqlMetricSchema,
  DatasetRestApiGetSubjectSchema,
  DatasetRestApiGetTableColumnSchema,
  DatasetRestApiGetUserSchema,
  DatasetRestApiGetUser1Schema,
  DatasetRestApiGetListSchema,
  DatasetRestApiGetListDatabaseSchema,
  DatasetRestApiGetListSubjectSchema,
  DatasetRestApiGetListUserSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DatasourceSchema,
  DatasourceQueryOrderSchema,
  DatasourceQuerySchemaSchema,
  DistincResponseSchemaSchema,
  DistinctResultResponseSchema,
  EmbeddedDashboardConfigSchema,
  EmbeddedDashboardResponseSchemaSchema,
  EncryptedExtraExpirationSchema,
  EncryptedExtraHintSchemaSchema,
  EncryptedExtraHintsResponseSchemaSchema,
  EngineInformationSchema,
  EstimateQueryCostSchemaSchema,
  ExecutePayloadSchemaSchema,
  ExploreContextSchemaSchema,
  ExplorePermalinkStateSchemaSchema,
  FolderSchema,
  FormDataPostSchemaSchema,
  FormDataPutSchemaSchema,
  FormatQueryPayloadSchemaSchema,
  GetFavStarIdsSchemaSchema,
  GetFavStarIdsSchema2Schema,
  GetOrCreateDatasetSchemaSchema,
  GuestTokenCreateSchema,
  IdentifierQuoteSchema,
  LogRestApiGetSchema,
  LogRestApiGetUserSchema,
  LogRestApiGetListSchema,
  LogRestApiGetListUserSchema,
  LogRestApiPostSchema,
  PartitionMappingPreviewSchemaSchema,
  PasswordRecoveryRequestSchemaSchema,
  PasswordRecoveryResetSchemaSchema,
  PermissionApiGetSchema,
  PermissionApiGetListSchema,
  QueryExecutionResponseSchemaSchema,
  QueryRestApiGetSchema,
  QueryRestApiGetDatabaseSchema,
  QueryRestApiGetListSchema,
  QueryResultSchema,
  RLSRestApiGetSchema,
  RLSRestApiGetListSchema,
  RLSRestApiPostSchema,
  RLSRestApiPutSchema,
  RecentActivitySchema,
  RecentActivityResponseSchemaSchema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
  ReportConfigImpactedSchemaSchema,
  ReportConfigurationSchemaSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportRecipientSchema,
  ReportRecipientConfigJSONSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiGetDashboardSchema,
  ReportScheduleRestApiGetDatabaseSchema,
  ReportScheduleRestApiGetReportRecipientsSchema,
  ReportScheduleRestApiGetSliceSchema,
  ReportScheduleRestApiGetSubjectSchema,
  ReportScheduleRestApiGetUserSchema,
  ReportScheduleRestApiGetUser1Schema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiGetListReportRecipientsSchema,
  ReportScheduleRestApiGetListSubjectSchema,
  ReportScheduleRestApiGetListUserSchema,
  ReportScheduleRestApiGetListUser1Schema,
  ReportScheduleRestApiGetListUser2Schema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  ResourceSchema,
  RlsFilterSchema,
  RlsRoleSchema,
  RlsRuleSchema,
  RoleGroupPutSchemaSchema,
  RolePermissionListSchemaSchema,
  RolePermissionPostSchemaSchema,
  RoleResponseSchemaSchema,
  RoleUserPutSchemaSchema,
  RolesResponseSchemaSchema,
  SQLLabBootstrapDatabaseSchema,
  SQLLabBootstrapSchemaSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiGetDatabaseSchema,
  SavedQueryRestApiGetUserSchema,
  SavedQueryRestApiGetUser1Schema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiGetListDatabaseSchema,
  SavedQueryRestApiGetListTagSchema,
  SavedQueryRestApiGetListUserSchema,
  SavedQueryRestApiGetListUser1Schema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  SchemasResponseSchemaSchema,
  SelectStarResponseSchemaSchema,
  SemanticViewRestApiPutSchema,
  SliceSchema,
  StopQuerySchemaSchema,
  SubjectResponseSchema,
  SubjectRestApiGetSchema,
  SubjectRestApiGetGroupSchema,
  SubjectRestApiGetRoleSchema,
  SubjectRestApiGetUserSchema,
  SubjectRestApiGetUser1Schema,
  SubjectRestApiGetListSchema,
  SubjectRestApiGetListUserSchema,
  SupersetGroupApiGetSchema,
  SupersetGroupApiGetRoleSchema,
  SupersetGroupApiGetUserSchema,
  SupersetGroupApiGetListSchema,
  SupersetGroupApiGetListRoleSchema,
  SupersetGroupApiGetListUserSchema,
  SupersetPermissionViewMenuApiGetSchema,
  SupersetPermissionViewMenuApiGetPermissionSchema,
  SupersetPermissionViewMenuApiGetViewMenuSchema,
  SupersetPermissionViewMenuApiGetListSchema,
  SupersetPermissionViewMenuApiGetListPermissionSchema,
  SupersetPermissionViewMenuApiGetListViewMenuSchema,
  SupersetPermissionViewMenuApiPostSchema,
  SupersetPermissionViewMenuApiPutSchema,
  SupersetRoleApiGetSchema,
  SupersetRoleApiGetListSchema,
  SupersetRoleApiPostSchema,
  SupersetRoleApiPutSchema,
  SupersetUserApiGetSchema,
  SupersetUserApiGetGroupSchema,
  SupersetUserApiGetRoleSchema,
  SupersetUserApiGetUserSchema,
  SupersetUserApiGetUser1Schema,
  SupersetUserApiGetListSchema,
  SupersetUserApiGetListGroupSchema,
  SupersetUserApiGetListRoleSchema,
  SupersetUserApiGetListUserSchema,
  SupersetUserApiGetListUser1Schema,
  TabSchema,
  TabStateSchema,
  TableSchema,
  TableExtraMetadataResponseSchemaSchema,
  TableMetadataColumnsResponseSchema,
  TableMetadataForeignKeysIndexesResponseSchema,
  TableMetadataOptionsResponseSchema,
  TableMetadataPrimaryKeyResponseSchema,
  TableMetadataResponseSchemaSchema,
  TablesSchema,
  TabsPayloadSchemaSchema,
  TagSchema,
  Tag1Schema,
  TagGetResponseSchemaSchema,
  TagObjectSchema,
  TagPostBulkResponseObjectSchema,
  TagPostBulkResponseSchemaSchema,
  TagPostBulkSchemaSchema,
  TagRestApiGetSchema,
  TagRestApiGetUserSchema,
  TagRestApiGetUser1Schema,
  TagRestApiGetListSchema,
  TagRestApiGetListUserSchema,
  TagRestApiGetListUser1Schema,
  TagRestApiPostSchema,
  TagRestApiPutSchema,
  TaggedObjectEntityResponseSchemaSchema,
  TemporaryCachePostSchemaSchema,
  TemporaryCachePutSchemaSchema,
  ThemeSchema,
  ThemeRestApiGetSchema,
  ThemeRestApiGetSubjectSchema,
  ThemeRestApiGetUserSchema,
  ThemeRestApiGetUser1Schema,
  ThemeRestApiGetListSchema,
  ThemeRestApiGetListSubjectSchema,
  ThemeRestApiGetListUserSchema,
  ThemeRestApiGetListUser1Schema,
  ThemeRestApiPostSchema,
  ThemeRestApiPutSchema,
  UploadFileMetadataSchema,
  UploadFileMetadataItemSchema,
  UserSchema,
  User1Schema,
  User2Schema,
  UserGroupSchema,
  UserRegistrationsRestAPIGetSchema,
  UserRegistrationsRestAPIGetListSchema,
  UserResponseSchemaSchema,
  ValidateSQLRequestSchema,
  ValidateSQLResponseSchema,
  ValidatorConfigJSONSchema,
  VersionChangeRecordSchema,
  VersionChangedBySchema,
  VersionListItemSchemaSchema,
  ViewMenuApiGetSchema,
  ViewMenuApiGetListSchema,
  ViewMenuApiPostSchema,
  ViewMenuApiPutSchema,
  WidgetRestApiGetSchema,
  WidgetRestApiGetSubjectSchema,
  WidgetRestApiGetSubject1Schema,
  WidgetRestApiGetUserSchema,
  WidgetRestApiGetUser1Schema,
  WidgetRestApiGetListSchema,
  WidgetRestApiGetListSubjectSchema,
  WidgetRestApiGetListSubject1Schema,
  WidgetRestApiGetListUserSchema,
  WidgetRestApiGetListUser1Schema,
  WidgetRestApiPostSchema,
  WidgetRestApiPutSchema,
  AdvancedDataTypeConvertSchemaSchema,
  ChartGetListSchemaSchema,
  DatabaseCatalogsQuerySchemaSchema,
  DatabaseSchemasQuerySchemaSchema,
  DatabaseTablesQuerySchemaSchema,
  DeleteTagsSchemaSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRecentActivitySchemaSchema,
  GetRelatedObjectsIdsSchemaSchema,
  GetRelatedSchemaSchema,
  GetSlackChannelsSchemaSchema,
  QueriesGetUpdatedSinceSchemaSchema,
  ScreenshotQuerySchemaSchema,
  SqlLabGetResultsSchemaSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ActivityChangedBy: ActivityChangedBySchema,
    ActivityImpact: ActivityImpactSchema,
    ActivityImpactChart: ActivityImpactChartSchema,
    ActivityRecord: ActivityRecordSchema,
    ActivityResponse: ActivityResponseSchema,
    AdvancedDataTypeSchema: AdvancedDataTypeSchemaSchema,
    AnnotationLayer: AnnotationLayerSchema,
    AnnotationLayerRestApiGet: AnnotationLayerRestApiGetSchema,
    AnnotationLayerRestApiGetList: AnnotationLayerRestApiGetListSchema,
    AnnotationLayerRestApiGetListUser: AnnotationLayerRestApiGetListUserSchema,
    AnnotationLayerRestApiGetListUser1: AnnotationLayerRestApiGetListUser1Schema,
    AnnotationLayerRestApiPost: AnnotationLayerRestApiPostSchema,
    AnnotationLayerRestApiPut: AnnotationLayerRestApiPutSchema,
    AnnotationRestApiGet: AnnotationRestApiGetSchema,
    AnnotationRestApiGetAnnotationLayer: AnnotationRestApiGetAnnotationLayerSchema,
    AnnotationRestApiGetList: AnnotationRestApiGetListSchema,
    AnnotationRestApiGetListUser: AnnotationRestApiGetListUserSchema,
    AnnotationRestApiGetListUser1: AnnotationRestApiGetListUser1Schema,
    AnnotationRestApiPost: AnnotationRestApiPostSchema,
    AnnotationRestApiPut: AnnotationRestApiPutSchema,
    AvailableDomainsSchema: AvailableDomainsSchemaSchema,
    CacheInvalidationRequestSchema: CacheInvalidationRequestSchemaSchema,
    CanvasRestApiGet: CanvasRestApiGetSchema,
    CanvasRestApiGetSubject: CanvasRestApiGetSubjectSchema,
    CanvasRestApiGetSubject1: CanvasRestApiGetSubject1Schema,
    CanvasRestApiGetTheme: CanvasRestApiGetThemeSchema,
    CanvasRestApiGetUser: CanvasRestApiGetUserSchema,
    CanvasRestApiGetUser1: CanvasRestApiGetUser1Schema,
    CanvasRestApiGetList: CanvasRestApiGetListSchema,
    CanvasRestApiGetListSubject: CanvasRestApiGetListSubjectSchema,
    CanvasRestApiGetListUser: CanvasRestApiGetListUserSchema,
    CanvasRestApiGetListUser1: CanvasRestApiGetListUser1Schema,
    CanvasRestApiPost: CanvasRestApiPostSchema,
    CanvasRestApiPut: CanvasRestApiPutSchema,
    CatalogsResponseSchema: CatalogsResponseSchemaSchema,
    ChartCacheScreenshotResponseSchema: ChartCacheScreenshotResponseSchemaSchema,
    ChartCacheWarmUpRequestSchema: ChartCacheWarmUpRequestSchemaSchema,
    ChartCacheWarmUpResponseSchema: ChartCacheWarmUpResponseSchemaSchema,
    ChartCacheWarmUpResponseSingle: ChartCacheWarmUpResponseSingleSchema,
    ChartDataAsyncResponseSchema: ChartDataAsyncResponseSchemaSchema,
    ChartDataDatasource: ChartDataDatasourceSchema,
    ChartDataExtras: ChartDataExtrasSchema,
    ChartDataFilter: ChartDataFilterSchema,
    ChartDataPostProcessingOperation: ChartDataPostProcessingOperationSchema,
    ChartDataQueryContextSchema: ChartDataQueryContextSchemaSchema,
    ChartDataQueryObject: ChartDataQueryObjectSchema,
    ChartDataQueryTiming: ChartDataQueryTimingSchema,
    ChartDataResponseResult: ChartDataResponseResultSchema,
    ChartDataResponseSchema: ChartDataResponseSchemaSchema,
    ChartDataStopSchema: ChartDataStopSchemaSchema,
    ChartDataTiming: ChartDataTimingSchema,
    ChartEntityResponseSchema: ChartEntityResponseSchemaSchema,
    ChartFavStarResponseResult: ChartFavStarResponseResultSchema,
    ChartGetResponseSchema: ChartGetResponseSchemaSchema,
    ChartRestApiGetList: ChartRestApiGetListSchema,
    ChartRestApiGetListDashboard: ChartRestApiGetListDashboardSchema,
    ChartRestApiGetListSqlaTable: ChartRestApiGetListSqlaTableSchema,
    ChartRestApiGetListSubject: ChartRestApiGetListSubjectSchema,
    ChartRestApiGetListSubject1: ChartRestApiGetListSubject1Schema,
    ChartRestApiGetListTag: ChartRestApiGetListTagSchema,
    ChartRestApiGetListUser: ChartRestApiGetListUserSchema,
    ChartRestApiGetListUser1: ChartRestApiGetListUser1Schema,
    ChartRestApiGetListUser2: ChartRestApiGetListUser2Schema,
    ChartRestApiPost: ChartRestApiPostSchema,
    ChartRestApiPut: ChartRestApiPutSchema,
    CssTemplateRestApiGet: CssTemplateRestApiGetSchema,
    CssTemplateRestApiGetUser: CssTemplateRestApiGetUserSchema,
    CssTemplateRestApiGetUser1: CssTemplateRestApiGetUser1Schema,
    CssTemplateRestApiGetList: CssTemplateRestApiGetListSchema,
    CssTemplateRestApiGetListUser: CssTemplateRestApiGetListUserSchema,
    CssTemplateRestApiGetListUser1: CssTemplateRestApiGetListUser1Schema,
    CssTemplateRestApiPost: CssTemplateRestApiPostSchema,
    CssTemplateRestApiPut: CssTemplateRestApiPutSchema,
    CurrentUserPutSchema: CurrentUserPutSchemaSchema,
    Dashboard: DashboardSchema,
    DashboardCacheScreenshotResponseSchema: DashboardCacheScreenshotResponseSchemaSchema,
    DashboardChartCustomizationsConfigUpdateSchema:
      DashboardChartCustomizationsConfigUpdateSchemaSchema,
    DashboardColorsConfigUpdateSchema: DashboardColorsConfigUpdateSchemaSchema,
    DashboardCopySchema: DashboardCopySchemaSchema,
    DashboardDatasetSchema: DashboardDatasetSchemaSchema,
    DashboardExportXlsxPostSchema: DashboardExportXlsxPostSchemaSchema,
    DashboardExportXlsxResponseSchema: DashboardExportXlsxResponseSchemaSchema,
    DashboardFilterInfo: DashboardFilterInfoSchema,
    DashboardFiltersResponseSchema: DashboardFiltersResponseSchemaSchema,
    DashboardGetResponseSchema: DashboardGetResponseSchemaSchema,
    DashboardNativeFiltersConfigUpdateSchema: DashboardNativeFiltersConfigUpdateSchemaSchema,
    DashboardPermalinkStateSchema: DashboardPermalinkStateSchemaSchema,
    DashboardRestApiGetList: DashboardRestApiGetListSchema,
    DashboardRestApiGetListSubject: DashboardRestApiGetListSubjectSchema,
    DashboardRestApiGetListSubject1: DashboardRestApiGetListSubject1Schema,
    DashboardRestApiGetListTag: DashboardRestApiGetListTagSchema,
    DashboardRestApiGetListUser: DashboardRestApiGetListUserSchema,
    DashboardRestApiGetListUser1: DashboardRestApiGetListUser1Schema,
    DashboardRestApiPost: DashboardRestApiPostSchema,
    DashboardRestApiPut: DashboardRestApiPutSchema,
    DashboardScreenshotPostSchema: DashboardScreenshotPostSchemaSchema,
    Database: DatabaseSchema,
    Database1: Database1Schema,
    DatabaseConnectionSchema: DatabaseConnectionSchemaSchema,
    DatabaseFunctionNamesResponse: DatabaseFunctionNamesResponseSchema,
    DatabaseOAuth2TokensDeleteSchema: DatabaseOAuth2TokensDeleteSchemaSchema,
    DatabaseOAuth2TokensRestApiGetList: DatabaseOAuth2TokensRestApiGetListSchema,
    DatabaseOAuth2TokensRestApiGetListUser: DatabaseOAuth2TokensRestApiGetListUserSchema,
    DatabaseRelatedChart: DatabaseRelatedChartSchema,
    DatabaseRelatedCharts: DatabaseRelatedChartsSchema,
    DatabaseRelatedDashboard: DatabaseRelatedDashboardSchema,
    DatabaseRelatedDashboards: DatabaseRelatedDashboardsSchema,
    DatabaseRelatedDataset: DatabaseRelatedDatasetSchema,
    DatabaseRelatedDatasets: DatabaseRelatedDatasetsSchema,
    DatabaseRelatedObjectsResponse: DatabaseRelatedObjectsResponseSchema,
    DatabaseRestApiGetList: DatabaseRestApiGetListSchema,
    DatabaseRestApiGetListUser: DatabaseRestApiGetListUserSchema,
    DatabaseRestApiGetListUser1: DatabaseRestApiGetListUser1Schema,
    DatabaseRestApiPost: DatabaseRestApiPostSchema,
    DatabaseRestApiPut: DatabaseRestApiPutSchema,
    DatabaseSSHTunnel: DatabaseSSHTunnelSchema,
    DatabaseSSHTunnelValidation: DatabaseSSHTunnelValidationSchema,
    DatabaseSchemaAccessForFileUploadResponse: DatabaseSchemaAccessForFileUploadResponseSchema,
    DatabaseTablesResponse: DatabaseTablesResponseSchema,
    DatabaseTestConnectionSchema: DatabaseTestConnectionSchemaSchema,
    DatabaseValidateParametersSchema: DatabaseValidateParametersSchemaSchema,
    Dataset: DatasetSchema,
    DatasetCacheWarmUpRequestSchema: DatasetCacheWarmUpRequestSchemaSchema,
    DatasetCacheWarmUpResponseSchema: DatasetCacheWarmUpResponseSchemaSchema,
    DatasetCacheWarmUpResponseSingle: DatasetCacheWarmUpResponseSingleSchema,
    DatasetColumnsPut: DatasetColumnsPutSchema,
    DatasetDuplicateSchema: DatasetDuplicateSchemaSchema,
    DatasetMetricCurrencyPut: DatasetMetricCurrencyPutSchema,
    DatasetMetricsPut: DatasetMetricsPutSchema,
    DatasetPurgeImpactCollection: DatasetPurgeImpactCollectionSchema,
    DatasetPurgeImpactObject: DatasetPurgeImpactObjectSchema,
    DatasetPurgeImpactSchema: DatasetPurgeImpactSchemaSchema,
    DatasetPurgeRequestSchema: DatasetPurgeRequestSchemaSchema,
    DatasetRelatedChart: DatasetRelatedChartSchema,
    DatasetRelatedCharts: DatasetRelatedChartsSchema,
    DatasetRelatedDashboard: DatasetRelatedDashboardSchema,
    DatasetRelatedDashboards: DatasetRelatedDashboardsSchema,
    DatasetRelatedObjectsResponse: DatasetRelatedObjectsResponseSchema,
    DatasetRestApiGet: DatasetRestApiGetSchema,
    DatasetRestApiGetDatabase: DatasetRestApiGetDatabaseSchema,
    DatasetRestApiGetSqlMetric: DatasetRestApiGetSqlMetricSchema,
    DatasetRestApiGetSubject: DatasetRestApiGetSubjectSchema,
    DatasetRestApiGetTableColumn: DatasetRestApiGetTableColumnSchema,
    DatasetRestApiGetUser: DatasetRestApiGetUserSchema,
    DatasetRestApiGetUser1: DatasetRestApiGetUser1Schema,
    DatasetRestApiGetList: DatasetRestApiGetListSchema,
    DatasetRestApiGetListDatabase: DatasetRestApiGetListDatabaseSchema,
    DatasetRestApiGetListSubject: DatasetRestApiGetListSubjectSchema,
    DatasetRestApiGetListUser: DatasetRestApiGetListUserSchema,
    DatasetRestApiPost: DatasetRestApiPostSchema,
    DatasetRestApiPut: DatasetRestApiPutSchema,
    Datasource: DatasourceSchema,
    DatasourceQueryOrder: DatasourceQueryOrderSchema,
    DatasourceQuerySchema: DatasourceQuerySchemaSchema,
    DistincResponseSchema: DistincResponseSchemaSchema,
    DistinctResultResponse: DistinctResultResponseSchema,
    EmbeddedDashboardConfig: EmbeddedDashboardConfigSchema,
    EmbeddedDashboardResponseSchema: EmbeddedDashboardResponseSchemaSchema,
    EncryptedExtraExpiration: EncryptedExtraExpirationSchema,
    EncryptedExtraHintSchema: EncryptedExtraHintSchemaSchema,
    EncryptedExtraHintsResponseSchema: EncryptedExtraHintsResponseSchemaSchema,
    EngineInformation: EngineInformationSchema,
    EstimateQueryCostSchema: EstimateQueryCostSchemaSchema,
    ExecutePayloadSchema: ExecutePayloadSchemaSchema,
    ExploreContextSchema: ExploreContextSchemaSchema,
    ExplorePermalinkStateSchema: ExplorePermalinkStateSchemaSchema,
    Folder: FolderSchema,
    FormDataPostSchema: FormDataPostSchemaSchema,
    FormDataPutSchema: FormDataPutSchemaSchema,
    FormatQueryPayloadSchema: FormatQueryPayloadSchemaSchema,
    GetFavStarIdsSchema: GetFavStarIdsSchemaSchema,
    GetFavStarIdsSchema2: GetFavStarIdsSchema2Schema,
    GetOrCreateDatasetSchema: GetOrCreateDatasetSchemaSchema,
    GuestTokenCreate: GuestTokenCreateSchema,
    IdentifierQuote: IdentifierQuoteSchema,
    LogRestApiGet: LogRestApiGetSchema,
    LogRestApiGetUser: LogRestApiGetUserSchema,
    LogRestApiGetList: LogRestApiGetListSchema,
    LogRestApiGetListUser: LogRestApiGetListUserSchema,
    LogRestApiPost: LogRestApiPostSchema,
    PartitionMappingPreviewSchema: PartitionMappingPreviewSchemaSchema,
    PasswordRecoveryRequestSchema: PasswordRecoveryRequestSchemaSchema,
    PasswordRecoveryResetSchema: PasswordRecoveryResetSchemaSchema,
    PermissionApiGet: PermissionApiGetSchema,
    PermissionApiGetList: PermissionApiGetListSchema,
    QueryExecutionResponseSchema: QueryExecutionResponseSchemaSchema,
    QueryRestApiGet: QueryRestApiGetSchema,
    QueryRestApiGetDatabase: QueryRestApiGetDatabaseSchema,
    QueryRestApiGetList: QueryRestApiGetListSchema,
    QueryResult: QueryResultSchema,
    RLSRestApiGet: RLSRestApiGetSchema,
    RLSRestApiGetList: RLSRestApiGetListSchema,
    RLSRestApiPost: RLSRestApiPostSchema,
    RLSRestApiPut: RLSRestApiPutSchema,
    RecentActivity: RecentActivitySchema,
    RecentActivityResponseSchema: RecentActivityResponseSchemaSchema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    ReportConfigImpactedSchema: ReportConfigImpactedSchemaSchema,
    ReportConfigurationSchema: ReportConfigurationSchemaSchema,
    ReportExecutionLogRestApiGet: ReportExecutionLogRestApiGetSchema,
    ReportExecutionLogRestApiGetList: ReportExecutionLogRestApiGetListSchema,
    ReportRecipient: ReportRecipientSchema,
    ReportRecipientConfigJSON: ReportRecipientConfigJSONSchema,
    ReportScheduleRestApiGet: ReportScheduleRestApiGetSchema,
    ReportScheduleRestApiGetDashboard: ReportScheduleRestApiGetDashboardSchema,
    ReportScheduleRestApiGetDatabase: ReportScheduleRestApiGetDatabaseSchema,
    ReportScheduleRestApiGetReportRecipients: ReportScheduleRestApiGetReportRecipientsSchema,
    ReportScheduleRestApiGetSlice: ReportScheduleRestApiGetSliceSchema,
    ReportScheduleRestApiGetSubject: ReportScheduleRestApiGetSubjectSchema,
    ReportScheduleRestApiGetUser: ReportScheduleRestApiGetUserSchema,
    ReportScheduleRestApiGetUser1: ReportScheduleRestApiGetUser1Schema,
    ReportScheduleRestApiGetList: ReportScheduleRestApiGetListSchema,
    ReportScheduleRestApiGetListReportRecipients:
      ReportScheduleRestApiGetListReportRecipientsSchema,
    ReportScheduleRestApiGetListSubject: ReportScheduleRestApiGetListSubjectSchema,
    ReportScheduleRestApiGetListUser: ReportScheduleRestApiGetListUserSchema,
    ReportScheduleRestApiGetListUser1: ReportScheduleRestApiGetListUser1Schema,
    ReportScheduleRestApiGetListUser2: ReportScheduleRestApiGetListUser2Schema,
    ReportScheduleRestApiPost: ReportScheduleRestApiPostSchema,
    ReportScheduleRestApiPut: ReportScheduleRestApiPutSchema,
    Resource: ResourceSchema,
    RlsFilter: RlsFilterSchema,
    RlsRole: RlsRoleSchema,
    RlsRule: RlsRuleSchema,
    RoleGroupPutSchema: RoleGroupPutSchemaSchema,
    RolePermissionListSchema: RolePermissionListSchemaSchema,
    RolePermissionPostSchema: RolePermissionPostSchemaSchema,
    RoleResponseSchema: RoleResponseSchemaSchema,
    RoleUserPutSchema: RoleUserPutSchemaSchema,
    RolesResponseSchema: RolesResponseSchemaSchema,
    SQLLabBootstrapDatabase: SQLLabBootstrapDatabaseSchema,
    SQLLabBootstrapSchema: SQLLabBootstrapSchemaSchema,
    SavedQueryRestApiGet: SavedQueryRestApiGetSchema,
    SavedQueryRestApiGetDatabase: SavedQueryRestApiGetDatabaseSchema,
    SavedQueryRestApiGetUser: SavedQueryRestApiGetUserSchema,
    SavedQueryRestApiGetUser1: SavedQueryRestApiGetUser1Schema,
    SavedQueryRestApiGetList: SavedQueryRestApiGetListSchema,
    SavedQueryRestApiGetListDatabase: SavedQueryRestApiGetListDatabaseSchema,
    SavedQueryRestApiGetListTag: SavedQueryRestApiGetListTagSchema,
    SavedQueryRestApiGetListUser: SavedQueryRestApiGetListUserSchema,
    SavedQueryRestApiGetListUser1: SavedQueryRestApiGetListUser1Schema,
    SavedQueryRestApiPost: SavedQueryRestApiPostSchema,
    SavedQueryRestApiPut: SavedQueryRestApiPutSchema,
    SchemasResponseSchema: SchemasResponseSchemaSchema,
    SelectStarResponseSchema: SelectStarResponseSchemaSchema,
    SemanticViewRestApiPut: SemanticViewRestApiPutSchema,
    Slice: SliceSchema,
    StopQuerySchema: StopQuerySchemaSchema,
    SubjectResponse: SubjectResponseSchema,
    SubjectRestApiGet: SubjectRestApiGetSchema,
    SubjectRestApiGetGroup: SubjectRestApiGetGroupSchema,
    SubjectRestApiGetRole: SubjectRestApiGetRoleSchema,
    SubjectRestApiGetUser: SubjectRestApiGetUserSchema,
    SubjectRestApiGetUser1: SubjectRestApiGetUser1Schema,
    SubjectRestApiGetList: SubjectRestApiGetListSchema,
    SubjectRestApiGetListUser: SubjectRestApiGetListUserSchema,
    SupersetGroupApiGet: SupersetGroupApiGetSchema,
    SupersetGroupApiGetRole: SupersetGroupApiGetRoleSchema,
    SupersetGroupApiGetUser: SupersetGroupApiGetUserSchema,
    SupersetGroupApiGetList: SupersetGroupApiGetListSchema,
    SupersetGroupApiGetListRole: SupersetGroupApiGetListRoleSchema,
    SupersetGroupApiGetListUser: SupersetGroupApiGetListUserSchema,
    SupersetPermissionViewMenuApiGet: SupersetPermissionViewMenuApiGetSchema,
    SupersetPermissionViewMenuApiGetPermission: SupersetPermissionViewMenuApiGetPermissionSchema,
    SupersetPermissionViewMenuApiGetViewMenu: SupersetPermissionViewMenuApiGetViewMenuSchema,
    SupersetPermissionViewMenuApiGetList: SupersetPermissionViewMenuApiGetListSchema,
    SupersetPermissionViewMenuApiGetListPermission:
      SupersetPermissionViewMenuApiGetListPermissionSchema,
    SupersetPermissionViewMenuApiGetListViewMenu:
      SupersetPermissionViewMenuApiGetListViewMenuSchema,
    SupersetPermissionViewMenuApiPost: SupersetPermissionViewMenuApiPostSchema,
    SupersetPermissionViewMenuApiPut: SupersetPermissionViewMenuApiPutSchema,
    SupersetRoleApiGet: SupersetRoleApiGetSchema,
    SupersetRoleApiGetList: SupersetRoleApiGetListSchema,
    SupersetRoleApiPost: SupersetRoleApiPostSchema,
    SupersetRoleApiPut: SupersetRoleApiPutSchema,
    SupersetUserApiGet: SupersetUserApiGetSchema,
    SupersetUserApiGetGroup: SupersetUserApiGetGroupSchema,
    SupersetUserApiGetRole: SupersetUserApiGetRoleSchema,
    SupersetUserApiGetUser: SupersetUserApiGetUserSchema,
    SupersetUserApiGetUser1: SupersetUserApiGetUser1Schema,
    SupersetUserApiGetList: SupersetUserApiGetListSchema,
    SupersetUserApiGetListGroup: SupersetUserApiGetListGroupSchema,
    SupersetUserApiGetListRole: SupersetUserApiGetListRoleSchema,
    SupersetUserApiGetListUser: SupersetUserApiGetListUserSchema,
    SupersetUserApiGetListUser1: SupersetUserApiGetListUser1Schema,
    Tab: TabSchema,
    TabState: TabStateSchema,
    Table: TableSchema,
    TableExtraMetadataResponseSchema: TableExtraMetadataResponseSchemaSchema,
    TableMetadataColumnsResponse: TableMetadataColumnsResponseSchema,
    TableMetadataForeignKeysIndexesResponse: TableMetadataForeignKeysIndexesResponseSchema,
    TableMetadataOptionsResponse: TableMetadataOptionsResponseSchema,
    TableMetadataPrimaryKeyResponse: TableMetadataPrimaryKeyResponseSchema,
    TableMetadataResponseSchema: TableMetadataResponseSchemaSchema,
    Tables: TablesSchema,
    TabsPayloadSchema: TabsPayloadSchemaSchema,
    Tag: TagSchema,
    Tag1: Tag1Schema,
    TagGetResponseSchema: TagGetResponseSchemaSchema,
    TagObject: TagObjectSchema,
    TagPostBulkResponseObject: TagPostBulkResponseObjectSchema,
    TagPostBulkResponseSchema: TagPostBulkResponseSchemaSchema,
    TagPostBulkSchema: TagPostBulkSchemaSchema,
    TagRestApiGet: TagRestApiGetSchema,
    TagRestApiGetUser: TagRestApiGetUserSchema,
    TagRestApiGetUser1: TagRestApiGetUser1Schema,
    TagRestApiGetList: TagRestApiGetListSchema,
    TagRestApiGetListUser: TagRestApiGetListUserSchema,
    TagRestApiGetListUser1: TagRestApiGetListUser1Schema,
    TagRestApiPost: TagRestApiPostSchema,
    TagRestApiPut: TagRestApiPutSchema,
    TaggedObjectEntityResponseSchema: TaggedObjectEntityResponseSchemaSchema,
    TemporaryCachePostSchema: TemporaryCachePostSchemaSchema,
    TemporaryCachePutSchema: TemporaryCachePutSchemaSchema,
    Theme: ThemeSchema,
    ThemeRestApiGet: ThemeRestApiGetSchema,
    ThemeRestApiGetSubject: ThemeRestApiGetSubjectSchema,
    ThemeRestApiGetUser: ThemeRestApiGetUserSchema,
    ThemeRestApiGetUser1: ThemeRestApiGetUser1Schema,
    ThemeRestApiGetList: ThemeRestApiGetListSchema,
    ThemeRestApiGetListSubject: ThemeRestApiGetListSubjectSchema,
    ThemeRestApiGetListUser: ThemeRestApiGetListUserSchema,
    ThemeRestApiGetListUser1: ThemeRestApiGetListUser1Schema,
    ThemeRestApiPost: ThemeRestApiPostSchema,
    ThemeRestApiPut: ThemeRestApiPutSchema,
    UploadFileMetadata: UploadFileMetadataSchema,
    UploadFileMetadataItem: UploadFileMetadataItemSchema,
    User: UserSchema,
    User1: User1Schema,
    User2: User2Schema,
    UserGroup: UserGroupSchema,
    UserRegistrationsRestAPIGet: UserRegistrationsRestAPIGetSchema,
    UserRegistrationsRestAPIGetList: UserRegistrationsRestAPIGetListSchema,
    UserResponseSchema: UserResponseSchemaSchema,
    ValidateSQLRequest: ValidateSQLRequestSchema,
    ValidateSQLResponse: ValidateSQLResponseSchema,
    ValidatorConfigJSON: ValidatorConfigJSONSchema,
    VersionChangeRecord: VersionChangeRecordSchema,
    VersionChangedBy: VersionChangedBySchema,
    VersionListItemSchema: VersionListItemSchemaSchema,
    ViewMenuApiGet: ViewMenuApiGetSchema,
    ViewMenuApiGetList: ViewMenuApiGetListSchema,
    ViewMenuApiPost: ViewMenuApiPostSchema,
    ViewMenuApiPut: ViewMenuApiPutSchema,
    WidgetRestApiGet: WidgetRestApiGetSchema,
    WidgetRestApiGetSubject: WidgetRestApiGetSubjectSchema,
    WidgetRestApiGetSubject1: WidgetRestApiGetSubject1Schema,
    WidgetRestApiGetUser: WidgetRestApiGetUserSchema,
    WidgetRestApiGetUser1: WidgetRestApiGetUser1Schema,
    WidgetRestApiGetList: WidgetRestApiGetListSchema,
    WidgetRestApiGetListSubject: WidgetRestApiGetListSubjectSchema,
    WidgetRestApiGetListSubject1: WidgetRestApiGetListSubject1Schema,
    WidgetRestApiGetListUser: WidgetRestApiGetListUserSchema,
    WidgetRestApiGetListUser1: WidgetRestApiGetListUser1Schema,
    WidgetRestApiPost: WidgetRestApiPostSchema,
    WidgetRestApiPut: WidgetRestApiPutSchema,
    AdvancedDataTypeConvertSchema: AdvancedDataTypeConvertSchemaSchema,
    ChartGetListSchema: ChartGetListSchemaSchema,
    DatabaseCatalogsQuerySchema: DatabaseCatalogsQuerySchemaSchema,
    DatabaseSchemasQuerySchema: DatabaseSchemasQuerySchemaSchema,
    DatabaseTablesQuerySchema: DatabaseTablesQuerySchemaSchema,
    DeleteTagsSchema: DeleteTagsSchemaSchema,
    GetDeleteIdsSchema: GetDeleteIdsSchemaSchema,
    GetExportIdsSchema: GetExportIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRecentActivitySchema: GetRecentActivitySchemaSchema,
    GetRelatedObjectsIdsSchema: GetRelatedObjectsIdsSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
    GetSlackChannelsSchema: GetSlackChannelsSchemaSchema,
    QueriesGetUpdatedSinceSchema: QueriesGetUpdatedSinceSchemaSchema,
    ScreenshotQuerySchema: ScreenshotQuerySchemaSchema,
    SqlLabGetResultsSchema: SqlLabGetResultsSchemaSchema,
  })
  .get('/api/v1/advanced_data_type/convert', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Advanced_data_typeConvertQuery,
    response: {
      200: 'AdvancedDataTypeSchema',
      400: ApiModel.getApiV1Advanced_data_typeConvertResponse400,
      401: ApiModel.getApiV1Advanced_data_typeConvertResponse401,
      403: ApiModel.getApiV1Advanced_data_typeConvertResponse403,
      404: ApiModel.getApiV1Advanced_data_typeConvertResponse404,
      500: ApiModel.getApiV1Advanced_data_typeConvertResponse500,
    },
    detail: {
      tags: ['Advanced Data Type'],
      summary: 'Return an AdvancedDataTypeResponse',
      description: 'Returns an AdvancedDataTypeResponse object populated with the passed in args.',
      operationId: 'getApiV1Advanced_data_typeConvert',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/advanced_data_type/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1Advanced_data_typeTypesResponse200,
      401: ApiModel.getApiV1Advanced_data_typeTypesResponse401,
      403: ApiModel.getApiV1Advanced_data_typeTypesResponse403,
      404: ApiModel.getApiV1Advanced_data_typeTypesResponse404,
      500: ApiModel.getApiV1Advanced_data_typeTypesResponse500,
    },
    detail: {
      tags: ['Advanced Data Type'],
      summary: 'Return a list of available advanced data types',
      operationId: 'getApiV1Advanced_data_typeTypes',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/annotation_layer', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Annotation_layerQuery,
    response: {
      200: ApiModel.getApiV1Annotation_layerResponse200,
      400: ApiModel.getApiV1Annotation_layerResponse400,
      401: ApiModel.getApiV1Annotation_layerResponse401,
      422: ApiModel.getApiV1Annotation_layerResponse422,
      500: ApiModel.getApiV1Annotation_layerResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Get a list of annotation layers',
      description:
        'Gets a list of annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1Annotation_layer',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/annotation_layer', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationLayerRestApiPost',
    response: {
      201: ApiModel.postApiV1Annotation_layerResponse201,
      400: ApiModel.postApiV1Annotation_layerResponse400,
      401: ApiModel.postApiV1Annotation_layerResponse401,
      404: ApiModel.postApiV1Annotation_layerResponse404,
      500: ApiModel.postApiV1Annotation_layerResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Create an annotation layer',
      operationId: 'postApiV1Annotation_layer',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/annotation_layer', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1Annotation_layerQuery,
    response: {
      200: ApiModel.deleteApiV1Annotation_layerResponse200,
      401: ApiModel.deleteApiV1Annotation_layerResponse401,
      404: ApiModel.deleteApiV1Annotation_layerResponse404,
      422: ApiModel.deleteApiV1Annotation_layerResponse422,
      500: ApiModel.deleteApiV1Annotation_layerResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Delete multiple annotation layers in a bulk operation',
      operationId: 'deleteApiV1Annotation_layer',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/annotation_layer/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Annotation_layer_infoQuery,
    response: {
      200: ApiModel.getApiV1Annotation_layer_infoResponse200,
      400: ApiModel.getApiV1Annotation_layer_infoResponse400,
      401: ApiModel.getApiV1Annotation_layer_infoResponse401,
      422: ApiModel.getApiV1Annotation_layer_infoResponse422,
      500: ApiModel.getApiV1Annotation_layer_infoResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Annotation_layer_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/annotation_layer/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Annotation_layerRelatedByColumn_nameParams,
    query: ApiModel.getApiV1Annotation_layerRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1Annotation_layerRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1Annotation_layerRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1Annotation_layerRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1Annotation_layerRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1Annotation_layerRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Get related fields data',
      operationId: 'getApiV1Annotation_layerRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/annotation_layer/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Annotation_layerByPkParams,
    query: ApiModel.getApiV1Annotation_layerByPkQuery,
    response: {
      200: ApiModel.getApiV1Annotation_layerByPkResponse200,
      400: ApiModel.getApiV1Annotation_layerByPkResponse400,
      401: ApiModel.getApiV1Annotation_layerByPkResponse401,
      404: ApiModel.getApiV1Annotation_layerByPkResponse404,
      422: ApiModel.getApiV1Annotation_layerByPkResponse422,
      500: ApiModel.getApiV1Annotation_layerByPkResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Get an annotation layer',
      description: 'Get an item model',
      operationId: 'getApiV1Annotation_layerByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/annotation_layer/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1Annotation_layerByPkParams,
    body: 'AnnotationLayerRestApiPut',
    response: {
      200: ApiModel.putApiV1Annotation_layerByPkResponse200,
      400: ApiModel.putApiV1Annotation_layerByPkResponse400,
      401: ApiModel.putApiV1Annotation_layerByPkResponse401,
      404: ApiModel.putApiV1Annotation_layerByPkResponse404,
      500: ApiModel.putApiV1Annotation_layerByPkResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Update an annotation layer',
      operationId: 'putApiV1Annotation_layerByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/annotation_layer/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Annotation_layerByPkParams,
    response: {
      200: ApiModel.deleteApiV1Annotation_layerByPkResponse200,
      404: ApiModel.deleteApiV1Annotation_layerByPkResponse404,
      422: ApiModel.deleteApiV1Annotation_layerByPkResponse422,
      500: ApiModel.deleteApiV1Annotation_layerByPkResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Delete annotation layer',
      operationId: 'deleteApiV1Annotation_layerByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/annotation_layer/:pk/annotation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Annotation_layerByPkAnnotationParams,
    query: ApiModel.getApiV1Annotation_layerByPkAnnotationQuery,
    response: {
      200: ApiModel.getApiV1Annotation_layerByPkAnnotationResponse200,
      400: ApiModel.getApiV1Annotation_layerByPkAnnotationResponse400,
      401: ApiModel.getApiV1Annotation_layerByPkAnnotationResponse401,
      422: ApiModel.getApiV1Annotation_layerByPkAnnotationResponse422,
      500: ApiModel.getApiV1Annotation_layerByPkAnnotationResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Get a list of annotation layers',
      description:
        'Gets a list of annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1Annotation_layerByPkAnnotation',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/annotation_layer/:pk/annotation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1Annotation_layerByPkAnnotationParams,
    body: 'AnnotationRestApiPost',
    response: {
      201: ApiModel.postApiV1Annotation_layerByPkAnnotationResponse201,
      400: ApiModel.postApiV1Annotation_layerByPkAnnotationResponse400,
      401: ApiModel.postApiV1Annotation_layerByPkAnnotationResponse401,
      404: ApiModel.postApiV1Annotation_layerByPkAnnotationResponse404,
      500: ApiModel.postApiV1Annotation_layerByPkAnnotationResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Create an annotation layer',
      operationId: 'postApiV1Annotation_layerByPkAnnotation',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/annotation_layer/:pk/annotation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Annotation_layerByPkAnnotationParams,
    query: ApiModel.deleteApiV1Annotation_layerByPkAnnotationQuery,
    response: {
      200: ApiModel.deleteApiV1Annotation_layerByPkAnnotationResponse200,
      401: ApiModel.deleteApiV1Annotation_layerByPkAnnotationResponse401,
      404: ApiModel.deleteApiV1Annotation_layerByPkAnnotationResponse404,
      422: ApiModel.deleteApiV1Annotation_layerByPkAnnotationResponse422,
      500: ApiModel.deleteApiV1Annotation_layerByPkAnnotationResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Bulk delete annotation layers',
      operationId: 'deleteApiV1Annotation_layerByPkAnnotation',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/annotation_layer/:pk/annotation/:annotation_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Annotation_layerByPkAnnotationByAnnotation_idParams,
    query: ApiModel.getApiV1Annotation_layerByPkAnnotationByAnnotation_idQuery,
    response: {
      200: ApiModel.getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse200,
      400: ApiModel.getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse400,
      401: ApiModel.getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse401,
      404: ApiModel.getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse404,
      422: ApiModel.getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse422,
      500: ApiModel.getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Get an annotation layer',
      operationId: 'getApiV1Annotation_layerByPkAnnotationByAnnotation_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/annotation_layer/:pk/annotation/:annotation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1Annotation_layerByPkAnnotationByAnnotation_idParams,
    body: 'AnnotationRestApiPut',
    response: {
      200: ApiModel.putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse200,
      400: ApiModel.putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse400,
      401: ApiModel.putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse401,
      404: ApiModel.putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse404,
      500: ApiModel.putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Update an annotation layer',
      operationId: 'putApiV1Annotation_layerByPkAnnotationByAnnotation_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/annotation_layer/:pk/annotation/:annotation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idParams,
    response: {
      200: ApiModel.deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse200,
      404: ApiModel.deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse404,
      422: ApiModel.deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse422,
      500: ApiModel.deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse500,
    },
    detail: {
      tags: ['Annotation Layers'],
      summary: 'Delete annotation layer',
      operationId: 'deleteApiV1Annotation_layerByPkAnnotationByAnnotation_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/assets/export', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      401: ApiModel.getApiV1AssetsExportResponse401,
      404: ApiModel.getApiV1AssetsExportResponse404,
      500: ApiModel.getApiV1AssetsExportResponse500,
    },
    detail: {
      tags: ['Import/export'],
      summary: 'Export all assets',
      description:
        'Gets a ZIP file with all the Superset assets (databases, datasets, charts, dashboards, saved queries) as YAML files.',
      operationId: 'getApiV1AssetsExport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/assets/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1AssetsImportBody,
    response: {
      200: ApiModel.postApiV1AssetsImportResponse200,
      400: ApiModel.postApiV1AssetsImportResponse400,
      401: ApiModel.postApiV1AssetsImportResponse401,
      422: ApiModel.postApiV1AssetsImportResponse422,
      500: ApiModel.postApiV1AssetsImportResponse500,
    },
    detail: {
      tags: ['Import/export'],
      summary: 'Import multiple assets',
      operationId: 'postApiV1AssetsImport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/available_domains', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1Available_domainsResponse200,
      401: ApiModel.getApiV1Available_domainsResponse401,
      403: ApiModel.getApiV1Available_domainsResponse403,
    },
    detail: {
      tags: ['Available Domains'],
      summary: 'Get all available domains',
      operationId: 'getApiV1Available_domains',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/cachekey/invalidate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CacheInvalidationRequestSchema',
    response: {
      201: t.Void(),
      400: ApiModel.postApiV1CachekeyInvalidateResponse400,
      500: ApiModel.postApiV1CachekeyInvalidateResponse500,
    },
    detail: {
      tags: ['CacheRestApi'],
      summary: 'Invalidate cache records and remove the database records',
      description:
        'Takes a list of datasources, finds and invalidates the associated cache records and removes the database records.',
      operationId: 'postApiV1CachekeyInvalidate',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CanvasQuery,
    response: {
      200: ApiModel.getApiV1CanvasResponse200,
      400: ApiModel.getApiV1CanvasResponse400,
      401: ApiModel.getApiV1CanvasResponse401,
      422: ApiModel.getApiV1CanvasResponse422,
      500: ApiModel.getApiV1CanvasResponse500,
    },
    detail: {
      tags: ['Canvases'],
      description: 'Get a list of models',
      operationId: 'getApiV1Canvas',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/canvas', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CanvasRestApiPost',
    response: {
      201: ApiModel.postApiV1CanvasResponse201,
      400: ApiModel.postApiV1CanvasResponse400,
      401: ApiModel.postApiV1CanvasResponse401,
      422: ApiModel.postApiV1CanvasResponse422,
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Create a canvas',
      operationId: 'postApiV1Canvas',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/canvas', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1CanvasQuery,
    response: {
      200: t.Void(),
      401: ApiModel.deleteApiV1CanvasResponse401,
      403: ApiModel.deleteApiV1CanvasResponse403,
      404: ApiModel.deleteApiV1CanvasResponse404,
      422: ApiModel.deleteApiV1CanvasResponse422,
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Delete canvases',
      operationId: 'deleteApiV1Canvas',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Canvas_infoQuery,
    response: {
      200: ApiModel.getApiV1Canvas_infoResponse200,
      400: ApiModel.getApiV1Canvas_infoResponse400,
      401: ApiModel.getApiV1Canvas_infoResponse401,
      422: ApiModel.getApiV1Canvas_infoResponse422,
      500: ApiModel.getApiV1Canvas_infoResponse500,
    },
    detail: {
      tags: ['Canvases'],
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Canvas_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/draft', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: ApiModel.getApiV1CanvasDraftResponse404 },
    detail: {
      tags: ['Canvases'],
      summary: 'Get a canvas draft',
      operationId: 'getApiV1CanvasDraft',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/canvas/draft', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: ApiModel.deleteApiV1CanvasDraftResponse404 },
    detail: {
      tags: ['Canvases'],
      summary: 'Delete a canvas draft',
      operationId: 'deleteApiV1CanvasDraft',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .patch('/api/v1/canvas/draft', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      404: ApiModel.patchApiV1CanvasDraftResponse404,
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Apply operations to a canvas draft',
      description:
        "Operations on the canvas definition, validated in full and applied to the draft only; the canvas changes when the draft is committed. `revision` must be the draft's current revision.",
      operationId: 'patchApiV1CanvasDraft',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/canvas/draft/commit', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      404: ApiModel.postApiV1CanvasDraftCommitResponse404,
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Commit a canvas draft',
      description:
        "Replays the draft's operations on the canvas and deletes the draft. Rejected with 409 for a stale draft revision, or if the canvas or a widget the draft changed was saved since the draft started. An empty draft closes without a write and returns the published revision observed by the command.",
      operationId: 'postApiV1CanvasDraftCommit',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/canvas/draft/redo', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1CanvasDraftRedoBody,
    response: {
      200: t.Void(),
      400: ApiModel.postApiV1CanvasDraftRedoResponse400,
      404: ApiModel.postApiV1CanvasDraftRedoResponse404,
      409: t.Void(),
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Redo the last undone change to a canvas draft',
      description:
        'Reapplies the request undo last removed. Any new change to the draft discards what was undone, so this does nothing once the draft has moved on in another direction.',
      operationId: 'postApiV1CanvasDraftRedo',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/canvas/draft/undo', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1CanvasDraftUndoBody,
    response: {
      200: t.Void(),
      400: ApiModel.postApiV1CanvasDraftUndoResponse400,
      404: ApiModel.postApiV1CanvasDraftUndoResponse404,
      409: t.Void(),
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Undo the last change to a canvas draft',
      description:
        "Takes the operations of the most recent request off the draft and rebuilds it from the rest, one request at a time. A request that changed only a widget's props is a step like any other. Does nothing when there is nothing to undo. Rejected with 409 if the draft moved on, or if the canvas has changed since the draft started, which a rebuild cannot replay against.",
      operationId: 'postApiV1CanvasDraftUndo',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CanvasRelatedByColumn_nameParams,
    query: ApiModel.getApiV1CanvasRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1CanvasRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1CanvasRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1CanvasRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1CanvasRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1CanvasRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Get related fields data',
      operationId: 'getApiV1CanvasRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: ApiModel.getApiV1CanvasSchemaResponse401 },
    detail: {
      tags: ['Canvases'],
      summary: 'Get the canvas definition schema and widget behavior',
      description:
        "JSON Schemas for the definition, its operations and grid placement, plus how each registered widget takes part in a canvas: nesting, child layout and filter roles. A widget's props schema is served by the widget API.",
      operationId: 'getApiV1CanvasSchema',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/:id_or_uuid/definition', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CanvasById_or_uuidDefinitionParams,
    response: {
      200: ApiModel.getApiV1CanvasById_or_uuidDefinitionResponse200,
      401: ApiModel.getApiV1CanvasById_or_uuidDefinitionResponse401,
      404: ApiModel.getApiV1CanvasById_or_uuidDefinitionResponse404,
    },
    detail: {
      tags: ['Canvases'],
      summary: "Get a canvas' definition",
      operationId: 'getApiV1CanvasById_or_uuidDefinition',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/:id_or_uuid/definition/changes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CanvasById_or_uuidDefinitionChangesParams,
    query: ApiModel.getApiV1CanvasById_or_uuidDefinitionChangesQuery,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1CanvasById_or_uuidDefinitionChangesResponse400,
      401: ApiModel.getApiV1CanvasById_or_uuidDefinitionChangesResponse401,
      404: ApiModel.getApiV1CanvasById_or_uuidDefinitionChangesResponse404,
      409: t.Void(),
    },
    detail: {
      tags: ['Canvases'],
      summary: "Get a canvas' definition changes since a revision",
      description:
        'Returns every operation applied after `since`, grouped by revision. Responds 409 with `stale` when `since` predates the retained operation log; the client should reload the whole definition.',
      operationId: 'getApiV1CanvasById_or_uuidDefinitionChanges',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/canvas/:id_or_uuid/draft', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1CanvasById_or_uuidDraftParams,
    response: {
      201: t.Void(),
      403: ApiModel.postApiV1CanvasById_or_uuidDraftResponse403,
      404: ApiModel.postApiV1CanvasById_or_uuidDraftResponse404,
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Start a private draft of a canvas',
      description:
        "Copies the canvas's current definition into a draft only the caller can see. Send the returned token in the `X-Canvas-Draft` header to read, change, commit or delete the draft; it never goes in a URL.",
      operationId: 'postApiV1CanvasById_or_uuidDraft',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/canvas/:id_or_uuid/placement/:placement_id/data', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1CanvasById_or_uuidPlacementByPlacement_idDataParams,
    body: ApiModel.postApiV1CanvasById_or_uuidPlacementByPlacement_idDataBody,
    response: {
      200: ApiModel.postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse200,
      400: ApiModel.postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse400,
      401: ApiModel.postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse401,
      403: ApiModel.postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse403,
      404: ApiModel.postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse404,
      422: ApiModel.postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse422,
    },
    detail: {
      tags: ['Canvases'],
      summary: "Get a placement's data",
      description:
        "Runs the query the placement's stored `dataBinding` describes, as the caller, narrowed by `runtime_filters` on the binding's dataset. With the `X-Canvas-Draft` header, reads the placement from the caller's draft of this canvas; with `X-Canvas-Version`, from that version of it, which only its editors can read. Each dataset includes the query that ran when the caller can view queries.",
      operationId: 'postApiV1CanvasById_or_uuidPlacementByPlacement_idData',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/:id_or_uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CanvasById_or_uuidParams,
    query: ApiModel.getApiV1CanvasById_or_uuidQuery,
    response: {
      200: ApiModel.getApiV1CanvasById_or_uuidResponse200,
      400: ApiModel.getApiV1CanvasById_or_uuidResponse400,
      401: ApiModel.getApiV1CanvasById_or_uuidResponse401,
      404: ApiModel.getApiV1CanvasById_or_uuidResponse404,
      422: ApiModel.getApiV1CanvasById_or_uuidResponse422,
      500: ApiModel.getApiV1CanvasById_or_uuidResponse500,
    },
    detail: {
      tags: ['Canvases'],
      description: 'Get an item model',
      operationId: 'getApiV1CanvasById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/canvas/:id_or_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1CanvasById_or_uuidParams,
    body: 'CanvasRestApiPut',
    response: {
      200: t.Void(),
      400: ApiModel.putApiV1CanvasById_or_uuidResponse400,
      401: ApiModel.putApiV1CanvasById_or_uuidResponse401,
      403: ApiModel.putApiV1CanvasById_or_uuidResponse403,
      404: ApiModel.putApiV1CanvasById_or_uuidResponse404,
      422: ApiModel.putApiV1CanvasById_or_uuidResponse422,
    },
    detail: {
      tags: ['Canvases'],
      summary: "Update a canvas' title, description and sharing",
      operationId: 'putApiV1CanvasById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/canvas/:id_or_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1CanvasById_or_uuidParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteApiV1CanvasById_or_uuidResponse401,
      403: ApiModel.deleteApiV1CanvasById_or_uuidResponse403,
      404: ApiModel.deleteApiV1CanvasById_or_uuidResponse404,
      422: ApiModel.deleteApiV1CanvasById_or_uuidResponse422,
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Delete a canvas',
      description:
        'Deletes the canvas and its operation log. The widgets it placed are separate entities and are not deleted.',
      operationId: 'deleteApiV1CanvasById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/:id_or_uuid/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CanvasById_or_uuidVersionsParams,
    response: {
      200: ApiModel.getApiV1CanvasById_or_uuidVersionsResponse200,
      400: ApiModel.getApiV1CanvasById_or_uuidVersionsResponse400,
      401: ApiModel.getApiV1CanvasById_or_uuidVersionsResponse401,
      403: ApiModel.getApiV1CanvasById_or_uuidVersionsResponse403,
      404: ApiModel.getApiV1CanvasById_or_uuidVersionsResponse404,
    },
    detail: {
      tags: ['Canvases'],
      summary: 'List the saved versions of a canvas',
      description:
        "Every save of the canvas (a draft commit, a metadata update or a restore) is a version. Only the canvas' editors can read them.",
      operationId: 'getApiV1CanvasById_or_uuidVersions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/canvas/:id_or_uuid/versions/:version_uuid_str', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strParams,
    response: {
      200: ApiModel.getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse200,
      400: ApiModel.getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse400,
      401: ApiModel.getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse401,
      403: ApiModel.getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse403,
      404: ApiModel.getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse404,
      422: ApiModel.getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse422,
    },
    detail: {
      tags: ['Canvases'],
      summary: 'Read-only snapshot of a canvas at a given version',
      operationId: 'getApiV1CanvasById_or_uuidVersionsByVersion_uuid_str',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/canvas/:id_or_uuid/versions/:version_uuid_str/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreParams,
    response: {
      200: ApiModel.postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse200,
      400: ApiModel.postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse400,
      401: ApiModel.postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse401,
      403: ApiModel.postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse403,
      404: ApiModel.postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse404,
      422: ApiModel.postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse422,
    },
    detail: {
      tags: ['Canvases'],
      summary: "Make an earlier version the canvas' latest one",
      description:
        'The restore is a new save, so no history is lost. Placements of widgets deleted since the version, or that the caller may not place, are left out and listed in `skippedPlacements`. Open drafts of the canvas can no longer be committed.',
      operationId: 'postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestore',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChartQuery,
    response: {
      200: ApiModel.getApiV1ChartResponse200,
      400: ApiModel.getApiV1ChartResponse400,
      401: ApiModel.getApiV1ChartResponse401,
      422: ApiModel.getApiV1ChartResponse422,
      500: ApiModel.getApiV1ChartResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Get a list of charts',
      description:
        'Gets a list of charts, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getApiV1Chart',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/chart', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChartRestApiPost',
    response: {
      201: ApiModel.postApiV1ChartResponse201,
      400: ApiModel.postApiV1ChartResponse400,
      401: ApiModel.postApiV1ChartResponse401,
      403: ApiModel.postApiV1ChartResponse403,
      422: ApiModel.postApiV1ChartResponse422,
      500: ApiModel.postApiV1ChartResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Create a new chart',
      operationId: 'postApiV1Chart',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/chart', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1ChartQuery,
    response: {
      200: ApiModel.deleteApiV1ChartResponse200,
      401: ApiModel.deleteApiV1ChartResponse401,
      403: ApiModel.deleteApiV1ChartResponse403,
      404: ApiModel.deleteApiV1ChartResponse404,
      422: ApiModel.deleteApiV1ChartResponse422,
      500: ApiModel.deleteApiV1ChartResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary:
        'Bulk delete charts (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      operationId: 'deleteApiV1Chart',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Chart_infoQuery,
    response: {
      200: ApiModel.getApiV1Chart_infoResponse200,
      400: ApiModel.getApiV1Chart_infoResponse400,
      401: ApiModel.getApiV1Chart_infoResponse401,
      422: ApiModel.getApiV1Chart_infoResponse422,
      500: ApiModel.getApiV1Chart_infoResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Chart_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/chart/data', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChartDataQueryContextSchema',
    response: {
      200: 'ChartDataResponseSchema',
      202: 'ChartDataAsyncResponseSchema',
      400: ApiModel.postApiV1ChartDataResponse400,
      401: ApiModel.postApiV1ChartDataResponse401,
      403: ApiModel.postApiV1ChartDataResponse403,
      500: ApiModel.postApiV1ChartDataResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Return payload data response for the given query',
      description:
        'Takes a query context constructed in the client and returns payload data response for the given query.',
      operationId: 'postApiV1ChartData',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/chart/data/stop', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChartDataStopSchema',
    response: {
      200: ApiModel.postApiV1ChartDataStopResponse200,
      400: ApiModel.postApiV1ChartDataStopResponse400,
      401: ApiModel.postApiV1ChartDataStopResponse401,
      403: ApiModel.postApiV1ChartDataStopResponse403,
      500: ApiModel.postApiV1ChartDataStopResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Cancel a running chart-data query',
      description:
        "Cancels the warehouse query started by a chart-data request that carried the given `client_id`, for databases whose engine supports query cancellation. The `client_id` is resolved only within the requesting user's own in-flight queries, so it cannot be used to reach another user's query.",
      operationId: 'postApiV1ChartDataStop',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChartExportQuery,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1ChartExportResponse400,
      401: ApiModel.getApiV1ChartExportResponse401,
      404: ApiModel.getApiV1ChartExportResponse404,
      500: ApiModel.getApiV1ChartExportResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Download multiple charts as YAML files',
      operationId: 'getApiV1ChartExport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/favorite_status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChartFavorite_statusQuery,
    response: {
      200: 'GetFavStarIdsSchema',
      400: ApiModel.getApiV1ChartFavorite_statusResponse400,
      401: ApiModel.getApiV1ChartFavorite_statusResponse401,
      404: ApiModel.getApiV1ChartFavorite_statusResponse404,
      500: ApiModel.getApiV1ChartFavorite_statusResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Check favorited charts for current user',
      operationId: 'getApiV1ChartFavorite_status',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/chart/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ChartImportBody,
    response: {
      200: ApiModel.postApiV1ChartImportResponse200,
      400: ApiModel.postApiV1ChartImportResponse400,
      401: ApiModel.postApiV1ChartImportResponse401,
      422: ApiModel.postApiV1ChartImportResponse422,
      500: ApiModel.postApiV1ChartImportResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Import chart(s) with associated datasets and databases',
      operationId: 'postApiV1ChartImport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartRelatedByColumn_nameParams,
    query: ApiModel.getApiV1ChartRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1ChartRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1ChartRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1ChartRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1ChartRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1ChartRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Get related fields data',
      description:
        'Get a list of all possible related entities for a chart. Use `editors` as the `column_name` parameter',
      operationId: 'getApiV1ChartRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/chart/warm_up_cache', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChartCacheWarmUpRequestSchema',
    response: {
      200: 'ChartCacheWarmUpResponseSchema',
      400: ApiModel.putApiV1ChartWarm_up_cacheResponse400,
      404: ApiModel.putApiV1ChartWarm_up_cacheResponse404,
      500: ApiModel.putApiV1ChartWarm_up_cacheResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Warm up the cache for the chart',
      description:
        'Warms up the cache for the chart. Note for slices a force refresh occurs. In terms of the `extra_filters` these can be obtained from records in the JSON encoded `logs.json` column associated with the `explore` action.',
      operationId: 'putApiV1ChartWarm_up_cache',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidParams,
    response: {
      200: ApiModel.getApiV1ChartById_or_uuidResponse200,
      302: t.Void(),
      400: ApiModel.getApiV1ChartById_or_uuidResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidResponse401,
      404: ApiModel.getApiV1ChartById_or_uuidResponse404,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Get a chart detail information',
      description: 'Get a chart',
      operationId: 'getApiV1ChartById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/chart/:id_or_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ChartById_or_uuidParams,
    body: 'ChartRestApiPut',
    response: {
      200: ApiModel.putApiV1ChartById_or_uuidResponse200,
      400: ApiModel.putApiV1ChartById_or_uuidResponse400,
      401: ApiModel.putApiV1ChartById_or_uuidResponse401,
      403: ApiModel.putApiV1ChartById_or_uuidResponse403,
      404: ApiModel.putApiV1ChartById_or_uuidResponse404,
      422: ApiModel.putApiV1ChartById_or_uuidResponse422,
      500: ApiModel.putApiV1ChartById_or_uuidResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Update a chart',
      operationId: 'putApiV1ChartById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/chart/:id_or_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ChartById_or_uuidParams,
    response: {
      200: ApiModel.deleteApiV1ChartById_or_uuidResponse200,
      401: ApiModel.deleteApiV1ChartById_or_uuidResponse401,
      403: ApiModel.deleteApiV1ChartById_or_uuidResponse403,
      404: ApiModel.deleteApiV1ChartById_or_uuidResponse404,
      422: ApiModel.deleteApiV1ChartById_or_uuidResponse422,
      500: ApiModel.deleteApiV1ChartById_or_uuidResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary:
        'Delete a chart (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      operationId: 'deleteApiV1ChartById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid/cache_screenshot', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidCache_screenshotParams,
    query: ApiModel.getApiV1ChartById_or_uuidCache_screenshotQuery,
    response: {
      200: 'ChartCacheScreenshotResponseSchema',
      202: 'ChartCacheScreenshotResponseSchema',
      400: ApiModel.getApiV1ChartById_or_uuidCache_screenshotResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidCache_screenshotResponse401,
      404: ApiModel.getApiV1ChartById_or_uuidCache_screenshotResponse404,
      500: ApiModel.getApiV1ChartById_or_uuidCache_screenshotResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Compute and cache a screenshot',
      operationId: 'getApiV1ChartById_or_uuidCache_screenshot',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid/data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidDataParams,
    query: ApiModel.getApiV1ChartById_or_uuidDataQuery,
    response: {
      200: 'ChartDataResponseSchema',
      202: 'ChartDataAsyncResponseSchema',
      400: ApiModel.getApiV1ChartById_or_uuidDataResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidDataResponse401,
      403: ApiModel.getApiV1ChartById_or_uuidDataResponse403,
      404: ApiModel.getApiV1ChartById_or_uuidDataResponse404,
      500: ApiModel.getApiV1ChartById_or_uuidDataResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Return payload data response for a chart',
      description:
        "Takes a chart ID and uses the query context stored when the chart was saved to return payload data response. When filters_dashboard_id is provided, the chart's compiled SQL includes in scope dashboard filter default values.",
      operationId: 'getApiV1ChartById_or_uuidData',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid/deck_layers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidDeck_layersParams,
    response: {
      200: ApiModel.getApiV1ChartById_or_uuidDeck_layersResponse200,
      400: ApiModel.getApiV1ChartById_or_uuidDeck_layersResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidDeck_layersResponse401,
      404: ApiModel.getApiV1ChartById_or_uuidDeck_layersResponse404,
      500: ApiModel.getApiV1ChartById_or_uuidDeck_layersResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Get the sub-layer charts declared by a deck.gl Multiple Layers chart',
      description:
        'Multiple Layers charts (viz_type "deck_multi") reference other saved charts as layers via their `deck_slices` config, but those layer charts typically sit on no dashboard of their own, so a per-layer `GET /api/v1/chart/<id>` can 404 for a principal (e.g. an embedded guest) who is only entitled to the container. This endpoint gates on the container chart and resolves the layers it declares, mirroring the access the legacy explore_json pipeline granted server-side.',
      operationId: 'getApiV1ChartById_or_uuidDeck_layers',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/chart/:id_or_uuid/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ChartById_or_uuidFavoritesParams,
    response: {
      200: ApiModel.postApiV1ChartById_or_uuidFavoritesResponse200,
      401: ApiModel.postApiV1ChartById_or_uuidFavoritesResponse401,
      404: ApiModel.postApiV1ChartById_or_uuidFavoritesResponse404,
      500: ApiModel.postApiV1ChartById_or_uuidFavoritesResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Mark the chart as favorite for the current user',
      operationId: 'postApiV1ChartById_or_uuidFavorites',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/chart/:id_or_uuid/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ChartById_or_uuidFavoritesParams,
    response: {
      200: ApiModel.deleteApiV1ChartById_or_uuidFavoritesResponse200,
      401: ApiModel.deleteApiV1ChartById_or_uuidFavoritesResponse401,
      404: ApiModel.deleteApiV1ChartById_or_uuidFavoritesResponse404,
      500: ApiModel.deleteApiV1ChartById_or_uuidFavoritesResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Remove the chart from the user favorite list',
      operationId: 'deleteApiV1ChartById_or_uuidFavorites',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid/screenshot/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidScreenshotByDigestParams,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1ChartById_or_uuidScreenshotByDigestResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidScreenshotByDigestResponse401,
      404: ApiModel.getApiV1ChartById_or_uuidScreenshotByDigestResponse404,
      500: ApiModel.getApiV1ChartById_or_uuidScreenshotByDigestResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Get a computed screenshot from cache',
      operationId: 'getApiV1ChartById_or_uuidScreenshotByDigest',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid/thumbnail/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidThumbnailByDigestParams,
    response: {
      200: t.Void(),
      302: t.Void(),
      400: ApiModel.getApiV1ChartById_or_uuidThumbnailByDigestResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidThumbnailByDigestResponse401,
      404: ApiModel.getApiV1ChartById_or_uuidThumbnailByDigestResponse404,
      500: ApiModel.getApiV1ChartById_or_uuidThumbnailByDigestResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Get chart thumbnail',
      description: 'Compute or get already computed chart thumbnail from cache.',
      operationId: 'getApiV1ChartById_or_uuidThumbnailByDigest',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid/activity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidActivityParams,
    query: ApiModel.getApiV1ChartById_or_uuidActivityQuery,
    response: {
      200: 'ActivityResponse',
      400: ApiModel.getApiV1ChartById_or_uuidActivityResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidActivityResponse401,
      403: ApiModel.getApiV1ChartById_or_uuidActivityResponse403,
      404: ApiModel.getApiV1ChartById_or_uuidActivityResponse404,
    },
    detail: {
      tags: ['Charts'],
      summary:
        'Activity stream — chart own edits + datasets the chart pointed at during association',
      operationId: 'getApiV1ChartById_or_uuidActivity',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidVersionsParams,
    response: {
      200: ApiModel.getApiV1ChartById_or_uuidVersionsResponse200,
      400: ApiModel.getApiV1ChartById_or_uuidVersionsResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidVersionsResponse401,
      403: ApiModel.getApiV1ChartById_or_uuidVersionsResponse403,
      404: ApiModel.getApiV1ChartById_or_uuidVersionsResponse404,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Return the version history for a chart',
      operationId: 'getApiV1ChartById_or_uuidVersions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/chart/:id_or_uuid/versions/:version_uuid_str', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ChartById_or_uuidVersionsByVersion_uuid_strParams,
    response: {
      200: ApiModel.getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse200,
      400: ApiModel.getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse400,
      401: ApiModel.getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse401,
      403: ApiModel.getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse403,
      404: ApiModel.getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse404,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Read-only snapshot of the chart at a given version',
      operationId: 'getApiV1ChartById_or_uuidVersionsByVersion_uuid_str',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/chart/:id_or_uuid/versions/:version_uuid_str/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreParams,
    response: {
      200: ApiModel.postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse200,
      400: ApiModel.postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse400,
      401: ApiModel.postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse401,
      403: ApiModel.postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse403,
      404: ApiModel.postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse404,
      422: ApiModel.postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse422,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Revert a chart to an earlier version (non-destructive)',
      operationId: 'postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestore',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/chart/:id_or_uuid/purge', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ChartById_or_uuidPurgeParams,
    response: {
      200: ApiModel.postApiV1ChartById_or_uuidPurgeResponse200,
      401: ApiModel.postApiV1ChartById_or_uuidPurgeResponse401,
      403: ApiModel.postApiV1ChartById_or_uuidPurgeResponse403,
      404: ApiModel.postApiV1ChartById_or_uuidPurgeResponse404,
      422: ApiModel.postApiV1ChartById_or_uuidPurgeResponse422,
      500: ApiModel.postApiV1ChartById_or_uuidPurgeResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Permanently delete a soft-deleted chart',
      description:
        'Irreversibly remove an archived chart and its dependents. Limited to owners and admins (same audience as restore).',
      operationId: 'postApiV1ChartById_or_uuidPurge',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/chart/:id_or_uuid/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ChartById_or_uuidRestoreParams,
    response: {
      200: ApiModel.postApiV1ChartById_or_uuidRestoreResponse200,
      401: ApiModel.postApiV1ChartById_or_uuidRestoreResponse401,
      403: ApiModel.postApiV1ChartById_or_uuidRestoreResponse403,
      404: ApiModel.postApiV1ChartById_or_uuidRestoreResponse404,
      422: ApiModel.postApiV1ChartById_or_uuidRestoreResponse422,
      500: ApiModel.postApiV1ChartById_or_uuidRestoreResponse500,
    },
    detail: {
      tags: ['Charts'],
      summary: 'Restore a soft-deleted chart',
      operationId: 'postApiV1ChartById_or_uuidRestore',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/css_template', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Css_templateQuery,
    response: {
      200: ApiModel.getApiV1Css_templateResponse200,
      400: ApiModel.getApiV1Css_templateResponse400,
      401: ApiModel.getApiV1Css_templateResponse401,
      422: ApiModel.getApiV1Css_templateResponse422,
      500: ApiModel.getApiV1Css_templateResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      summary: 'Get a list of CSS templates',
      description:
        'Gets a list of CSS templates, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1Css_template',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/css_template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CssTemplateRestApiPost',
    response: {
      201: ApiModel.postApiV1Css_templateResponse201,
      400: ApiModel.postApiV1Css_templateResponse400,
      401: ApiModel.postApiV1Css_templateResponse401,
      422: ApiModel.postApiV1Css_templateResponse422,
      500: ApiModel.postApiV1Css_templateResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      summary: 'Create a CSS template',
      operationId: 'postApiV1Css_template',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/css_template', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1Css_templateQuery,
    response: {
      200: ApiModel.deleteApiV1Css_templateResponse200,
      401: ApiModel.deleteApiV1Css_templateResponse401,
      404: ApiModel.deleteApiV1Css_templateResponse404,
      422: ApiModel.deleteApiV1Css_templateResponse422,
      500: ApiModel.deleteApiV1Css_templateResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      summary: 'Bulk delete CSS templates',
      operationId: 'deleteApiV1Css_template',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/css_template/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Css_template_infoQuery,
    response: {
      200: ApiModel.getApiV1Css_template_infoResponse200,
      400: ApiModel.getApiV1Css_template_infoResponse400,
      401: ApiModel.getApiV1Css_template_infoResponse401,
      422: ApiModel.getApiV1Css_template_infoResponse422,
      500: ApiModel.getApiV1Css_template_infoResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Css_template_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/css_template/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Css_templateRelatedByColumn_nameParams,
    query: ApiModel.getApiV1Css_templateRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1Css_templateRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1Css_templateRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1Css_templateRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1Css_templateRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1Css_templateRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      summary: 'Get related fields data',
      operationId: 'getApiV1Css_templateRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/css_template/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Css_templateByPkParams,
    query: ApiModel.getApiV1Css_templateByPkQuery,
    response: {
      200: ApiModel.getApiV1Css_templateByPkResponse200,
      400: ApiModel.getApiV1Css_templateByPkResponse400,
      401: ApiModel.getApiV1Css_templateByPkResponse401,
      404: ApiModel.getApiV1Css_templateByPkResponse404,
      422: ApiModel.getApiV1Css_templateByPkResponse422,
      500: ApiModel.getApiV1Css_templateByPkResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      summary: 'Get a CSS template',
      description: 'Get an item model',
      operationId: 'getApiV1Css_templateByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/css_template/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1Css_templateByPkParams,
    body: 'CssTemplateRestApiPut',
    response: {
      200: ApiModel.putApiV1Css_templateByPkResponse200,
      400: ApiModel.putApiV1Css_templateByPkResponse400,
      401: ApiModel.putApiV1Css_templateByPkResponse401,
      404: ApiModel.putApiV1Css_templateByPkResponse404,
      422: ApiModel.putApiV1Css_templateByPkResponse422,
      500: ApiModel.putApiV1Css_templateByPkResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      summary: 'Update a CSS template',
      operationId: 'putApiV1Css_templateByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/css_template/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Css_templateByPkParams,
    response: {
      200: ApiModel.deleteApiV1Css_templateByPkResponse200,
      404: ApiModel.deleteApiV1Css_templateByPkResponse404,
      422: ApiModel.deleteApiV1Css_templateByPkResponse422,
      500: ApiModel.deleteApiV1Css_templateByPkResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      summary: 'Delete a CSS template',
      operationId: 'deleteApiV1Css_templateByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DashboardQuery,
    response: {
      200: ApiModel.getApiV1DashboardResponse200,
      400: ApiModel.getApiV1DashboardResponse400,
      401: ApiModel.getApiV1DashboardResponse401,
      422: ApiModel.getApiV1DashboardResponse422,
      500: ApiModel.getApiV1DashboardResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get a list of dashboards',
      description:
        'Gets a list of dashboards, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getApiV1Dashboard',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardRestApiPost',
    response: {
      201: ApiModel.postApiV1DashboardResponse201,
      400: ApiModel.postApiV1DashboardResponse400,
      401: ApiModel.postApiV1DashboardResponse401,
      404: ApiModel.postApiV1DashboardResponse404,
      500: ApiModel.postApiV1DashboardResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Create a new dashboard',
      operationId: 'postApiV1Dashboard',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1DashboardQuery,
    response: {
      200: ApiModel.deleteApiV1DashboardResponse200,
      401: ApiModel.deleteApiV1DashboardResponse401,
      403: ApiModel.deleteApiV1DashboardResponse403,
      404: ApiModel.deleteApiV1DashboardResponse404,
      422: ApiModel.deleteApiV1DashboardResponse422,
      500: ApiModel.deleteApiV1DashboardResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary:
        'Bulk delete dashboards (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      operationId: 'deleteApiV1Dashboard',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Dashboard_infoQuery,
    response: {
      200: ApiModel.getApiV1Dashboard_infoResponse200,
      400: ApiModel.getApiV1Dashboard_infoResponse400,
      401: ApiModel.getApiV1Dashboard_infoResponse401,
      422: ApiModel.getApiV1Dashboard_infoResponse422,
      500: ApiModel.getApiV1Dashboard_infoResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Dashboard_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DashboardExportQuery,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1DashboardExportResponse400,
      401: ApiModel.getApiV1DashboardExportResponse401,
      403: ApiModel.getApiV1DashboardExportResponse403,
      404: ApiModel.getApiV1DashboardExportResponse404,
      422: ApiModel.getApiV1DashboardExportResponse422,
      500: ApiModel.getApiV1DashboardExportResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Download multiple dashboards as YAML files',
      operationId: 'getApiV1DashboardExport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/export_xlsx/download/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardExport_xlsxDownloadByJob_idParams,
    response: { 200: t.Void(), 410: t.Void(), 501: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Download a completed dashboard Excel export',
      description:
        "Intentionally requires no login: the unguessable job_id, emailed only to the original requester (or handed to their own session via export_xlsx_status), is the credential. The dashboard access check already ran once, when the export was requested -- see security_manager.raise_for_access in export_xlsx. The file streams through Superset with the deployment's own storage credentials instead of redirecting to a signed storage URL, so it works for ambient identities that cannot sign (e.g. workload identity federation) and never mints a bearer URL Superset cannot observe or revoke.",
      operationId: 'getApiV1DashboardExport_xlsxDownloadByJob_id',
    },
  })
  .get('/api/v1/dashboard/export_xlsx/status/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardExport_xlsxStatusByJob_idParams,
    response: {
      200: t.Void(),
      401: ApiModel.getApiV1DashboardExport_xlsxStatusByJob_idResponse401,
      403: ApiModel.getApiV1DashboardExport_xlsxStatusByJob_idResponse403,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Poll the status of a dashboard Excel export job',
      description:
        'For a session with no email address to be notified at (e.g. an embedded/guest session), the frontend polls this endpoint with the job_id from the export_xlsx response instead of waiting for an email. Behind the same @protect() as the export request itself, unlike the login-free download_xlsx stream (which also has to work when clicked from a plain email link, possibly with no active session at all).',
      operationId: 'getApiV1DashboardExport_xlsxStatusByJob_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/favorite_status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DashboardFavorite_statusQuery,
    response: {
      200: 'GetFavStarIdsSchema',
      400: ApiModel.getApiV1DashboardFavorite_statusResponse400,
      401: ApiModel.getApiV1DashboardFavorite_statusResponse401,
      404: ApiModel.getApiV1DashboardFavorite_statusResponse404,
      500: ApiModel.getApiV1DashboardFavorite_statusResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Check favorited dashboards for current user',
      operationId: 'getApiV1DashboardFavorite_status',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1DashboardImportBody,
    response: {
      200: ApiModel.postApiV1DashboardImportResponse200,
      400: ApiModel.postApiV1DashboardImportResponse400,
      401: ApiModel.postApiV1DashboardImportResponse401,
      422: ApiModel.postApiV1DashboardImportResponse422,
      500: ApiModel.postApiV1DashboardImportResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Import dashboard(s) with associated charts/datasets/databases',
      operationId: 'postApiV1DashboardImport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/permalink/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardPermalinkByKeyParams,
    response: {
      200: ApiModel.getApiV1DashboardPermalinkByKeyResponse200,
      400: ApiModel.getApiV1DashboardPermalinkByKeyResponse400,
      401: ApiModel.getApiV1DashboardPermalinkByKeyResponse401,
      404: ApiModel.getApiV1DashboardPermalinkByKeyResponse404,
      422: ApiModel.getApiV1DashboardPermalinkByKeyResponse422,
      500: ApiModel.getApiV1DashboardPermalinkByKeyResponse500,
    },
    detail: {
      tags: ['Dashboard Permanent Link'],
      summary: "Get dashboard's permanent link state",
      operationId: 'getApiV1DashboardPermalinkByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardRelatedByColumn_nameParams,
    query: ApiModel.getApiV1DashboardRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1DashboardRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1DashboardRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1DashboardRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1DashboardRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1DashboardRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get related fields data',
      description: 'Get a list of all possible related entities for a dashboard',
      operationId: 'getApiV1DashboardRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugParams,
    query: ApiModel.getApiV1DashboardById_or_slugQuery,
    response: {
      200: ApiModel.getApiV1DashboardById_or_slugResponse200,
      400: ApiModel.getApiV1DashboardById_or_slugResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugResponse401,
      403: ApiModel.getApiV1DashboardById_or_slugResponse403,
      404: ApiModel.getApiV1DashboardById_or_slugResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get a dashboard detail information',
      operationId: 'getApiV1DashboardById_or_slug',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/charts', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugChartsParams,
    response: {
      200: ApiModel.getApiV1DashboardById_or_slugChartsResponse200,
      400: ApiModel.getApiV1DashboardById_or_slugChartsResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugChartsResponse401,
      403: ApiModel.getApiV1DashboardById_or_slugChartsResponse403,
      404: ApiModel.getApiV1DashboardById_or_slugChartsResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      summary: "Get a dashboard's chart definitions.",
      operationId: 'getApiV1DashboardById_or_slugCharts',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugCopyParams,
    body: 'DashboardCopySchema',
    response: {
      200: ApiModel.postApiV1DashboardById_or_slugCopyResponse200,
      400: ApiModel.postApiV1DashboardById_or_slugCopyResponse400,
      401: ApiModel.postApiV1DashboardById_or_slugCopyResponse401,
      403: ApiModel.postApiV1DashboardById_or_slugCopyResponse403,
      404: ApiModel.postApiV1DashboardById_or_slugCopyResponse404,
      422: ApiModel.postApiV1DashboardById_or_slugCopyResponse422,
      500: ApiModel.postApiV1DashboardById_or_slugCopyResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Create a copy of an existing dashboard',
      description:
        'Settings merge with the source by default. Set replace_metadata to true to use json_metadata as complete settings, as for a version fork. Chart-specific settings are pruned and remapped in both modes.',
      operationId: 'postApiV1DashboardById_or_slugCopy',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/datasets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugDatasetsParams,
    response: {
      200: ApiModel.getApiV1DashboardById_or_slugDatasetsResponse200,
      400: ApiModel.getApiV1DashboardById_or_slugDatasetsResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugDatasetsResponse401,
      403: ApiModel.getApiV1DashboardById_or_slugDatasetsResponse403,
      404: ApiModel.getApiV1DashboardById_or_slugDatasetsResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      summary: "Get dashboard's datasets",
      description:
        "Returns a list of a dashboard's datasets. Each dataset includes only the information necessary to render the dashboard's charts.",
      operationId: 'getApiV1DashboardById_or_slugDatasets',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/embedded', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugEmbeddedParams,
    response: {
      200: ApiModel.getApiV1DashboardById_or_slugEmbeddedResponse200,
      401: ApiModel.getApiV1DashboardById_or_slugEmbeddedResponse401,
      500: ApiModel.getApiV1DashboardById_or_slugEmbeddedResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: "Get the dashboard's embedded configuration",
      operationId: 'getApiV1DashboardById_or_slugEmbedded',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dashboard/:id_or_slug/embedded', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DashboardById_or_slugEmbeddedParams,
    body: 'EmbeddedDashboardConfig',
    response: {
      200: ApiModel.putApiV1DashboardById_or_slugEmbeddedResponse200,
      401: ApiModel.putApiV1DashboardById_or_slugEmbeddedResponse401,
      500: ApiModel.putApiV1DashboardById_or_slugEmbeddedResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: "Sets a dashboard's embedded configuration.",
      operationId: 'putApiV1DashboardById_or_slugEmbedded',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/embedded', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugEmbeddedParams,
    body: 'EmbeddedDashboardConfig',
    response: {
      200: ApiModel.postApiV1DashboardById_or_slugEmbeddedResponse200,
      401: ApiModel.postApiV1DashboardById_or_slugEmbeddedResponse401,
      500: ApiModel.postApiV1DashboardById_or_slugEmbeddedResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: "Set a dashboard's embedded configuration",
      operationId: 'postApiV1DashboardById_or_slugEmbedded',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dashboard/:id_or_slug/embedded', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DashboardById_or_slugEmbeddedParams,
    response: {
      200: ApiModel.deleteApiV1DashboardById_or_slugEmbeddedResponse200,
      401: ApiModel.deleteApiV1DashboardById_or_slugEmbeddedResponse401,
      500: ApiModel.deleteApiV1DashboardById_or_slugEmbeddedResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: "Delete a dashboard's embedded configuration",
      operationId: 'deleteApiV1DashboardById_or_slugEmbedded',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/tabs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugTabsParams,
    response: {
      200: ApiModel.getApiV1DashboardById_or_slugTabsResponse200,
      400: ApiModel.getApiV1DashboardById_or_slugTabsResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugTabsResponse401,
      403: ApiModel.getApiV1DashboardById_or_slugTabsResponse403,
      404: ApiModel.getApiV1DashboardById_or_slugTabsResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      summary: "Get dashboard's tabs",
      description:
        "Returns a list of a dashboard's tabs and dashboard's nested tree structure for associated tabs.",
      operationId: 'getApiV1DashboardById_or_slugTabs',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dashboard/:id_or_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DashboardById_or_slugParams,
    body: 'DashboardRestApiPut',
    response: {
      200: ApiModel.putApiV1DashboardById_or_slugResponse200,
      400: ApiModel.putApiV1DashboardById_or_slugResponse400,
      401: ApiModel.putApiV1DashboardById_or_slugResponse401,
      403: ApiModel.putApiV1DashboardById_or_slugResponse403,
      404: ApiModel.putApiV1DashboardById_or_slugResponse404,
      422: ApiModel.putApiV1DashboardById_or_slugResponse422,
      500: ApiModel.putApiV1DashboardById_or_slugResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Update a dashboard',
      operationId: 'putApiV1DashboardById_or_slug',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dashboard/:id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DashboardById_or_slugParams,
    response: {
      200: ApiModel.deleteApiV1DashboardById_or_slugResponse200,
      401: ApiModel.deleteApiV1DashboardById_or_slugResponse401,
      403: ApiModel.deleteApiV1DashboardById_or_slugResponse403,
      404: ApiModel.deleteApiV1DashboardById_or_slugResponse404,
      422: ApiModel.deleteApiV1DashboardById_or_slugResponse422,
      500: ApiModel.deleteApiV1DashboardById_or_slugResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary:
        'Delete a dashboard (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      operationId: 'deleteApiV1DashboardById_or_slug',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/cache_dashboard_screenshot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugCache_dashboard_screenshotParams,
    body: 'DashboardScreenshotPostSchema',
    response: {
      200: 'DashboardCacheScreenshotResponseSchema',
      202: 'DashboardCacheScreenshotResponseSchema',
      400: ApiModel.postApiV1DashboardById_or_slugCache_dashboard_screenshotResponse400,
      401: ApiModel.postApiV1DashboardById_or_slugCache_dashboard_screenshotResponse401,
      404: ApiModel.postApiV1DashboardById_or_slugCache_dashboard_screenshotResponse404,
      500: ApiModel.postApiV1DashboardById_or_slugCache_dashboard_screenshotResponse500,
      503: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Compute and cache a screenshot',
      operationId: 'postApiV1DashboardById_or_slugCache_dashboard_screenshot',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dashboard/:id_or_slug/chart_customizations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DashboardById_or_slugChart_customizationsParams,
    body: 'DashboardChartCustomizationsConfigUpdateSchema',
    response: {
      200: ApiModel.putApiV1DashboardById_or_slugChart_customizationsResponse200,
      400: ApiModel.putApiV1DashboardById_or_slugChart_customizationsResponse400,
      401: ApiModel.putApiV1DashboardById_or_slugChart_customizationsResponse401,
      403: ApiModel.putApiV1DashboardById_or_slugChart_customizationsResponse403,
      404: ApiModel.putApiV1DashboardById_or_slugChart_customizationsResponse404,
      422: ApiModel.putApiV1DashboardById_or_slugChart_customizationsResponse422,
      500: ApiModel.putApiV1DashboardById_or_slugChart_customizationsResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Update chart customizations configuration for a dashboard.',
      operationId: 'putApiV1DashboardById_or_slugChart_customizations',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dashboard/:id_or_slug/colors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DashboardById_or_slugColorsParams,
    query: ApiModel.putApiV1DashboardById_or_slugColorsQuery,
    body: 'DashboardColorsConfigUpdateSchema',
    response: {
      200: ApiModel.putApiV1DashboardById_or_slugColorsResponse200,
      400: ApiModel.putApiV1DashboardById_or_slugColorsResponse400,
      401: ApiModel.putApiV1DashboardById_or_slugColorsResponse401,
      403: ApiModel.putApiV1DashboardById_or_slugColorsResponse403,
      404: ApiModel.putApiV1DashboardById_or_slugColorsResponse404,
      422: ApiModel.putApiV1DashboardById_or_slugColorsResponse422,
      500: ApiModel.putApiV1DashboardById_or_slugColorsResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Update colors configuration for a dashboard.',
      operationId: 'putApiV1DashboardById_or_slugColors',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/export_as_example', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugExport_as_exampleParams,
    query: ApiModel.getApiV1DashboardById_or_slugExport_as_exampleQuery,
    response: {
      200: t.Void(),
      401: ApiModel.getApiV1DashboardById_or_slugExport_as_exampleResponse401,
      403: ApiModel.getApiV1DashboardById_or_slugExport_as_exampleResponse403,
      404: ApiModel.getApiV1DashboardById_or_slugExport_as_exampleResponse404,
      422: t.Void(),
      500: ApiModel.getApiV1DashboardById_or_slugExport_as_exampleResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Export dashboard as example bundle',
      description:
        'Exports a dashboard with its charts and datasets in the example format used by the Superset example loading system. The export includes Parquet data files and YAML configuration files. Charts and native-filter targets that use semantic views are not supported.',
      operationId: 'getApiV1DashboardById_or_slugExport_as_example',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/export_xlsx', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugExport_xlsxParams,
    body: 'DashboardExportXlsxPostSchema',
    response: {
      200: t.Void(),
      202: 'DashboardExportXlsxResponseSchema',
      400: ApiModel.postApiV1DashboardById_or_slugExport_xlsxResponse400,
      401: ApiModel.postApiV1DashboardById_or_slugExport_xlsxResponse401,
      403: ApiModel.postApiV1DashboardById_or_slugExport_xlsxResponse403,
      404: ApiModel.postApiV1DashboardById_or_slugExport_xlsxResponse404,
      500: ApiModel.postApiV1DashboardById_or_slugExport_xlsxResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Export dashboard chart data to Excel',
      description:
        'Writes each chart to a worksheet. With export storage configured, the work is queued: the requesting user is emailed a download link when they have an address on file, and either way the returned job id can be polled at export_xlsx/status/<job_id>/ for status and, once ready, the download link. Without export storage, eligible data workbooks are returned in the response.',
      operationId: 'postApiV1DashboardById_or_slugExport_xlsx',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugFavoritesParams,
    response: {
      200: ApiModel.postApiV1DashboardById_or_slugFavoritesResponse200,
      401: ApiModel.postApiV1DashboardById_or_slugFavoritesResponse401,
      404: ApiModel.postApiV1DashboardById_or_slugFavoritesResponse404,
      500: ApiModel.postApiV1DashboardById_or_slugFavoritesResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Mark the dashboard as favorite for the current user',
      operationId: 'postApiV1DashboardById_or_slugFavorites',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dashboard/:id_or_slug/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DashboardById_or_slugFavoritesParams,
    response: {
      200: ApiModel.deleteApiV1DashboardById_or_slugFavoritesResponse200,
      401: ApiModel.deleteApiV1DashboardById_or_slugFavoritesResponse401,
      404: ApiModel.deleteApiV1DashboardById_or_slugFavoritesResponse404,
      500: ApiModel.deleteApiV1DashboardById_or_slugFavoritesResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Remove the dashboard from the user favorite list',
      operationId: 'deleteApiV1DashboardById_or_slugFavorites',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/filter_state', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugFilter_stateParams,
    query: ApiModel.postApiV1DashboardById_or_slugFilter_stateQuery,
    body: 'TemporaryCachePostSchema',
    response: {
      201: ApiModel.postApiV1DashboardById_or_slugFilter_stateResponse201,
      400: ApiModel.postApiV1DashboardById_or_slugFilter_stateResponse400,
      401: ApiModel.postApiV1DashboardById_or_slugFilter_stateResponse401,
      422: ApiModel.postApiV1DashboardById_or_slugFilter_stateResponse422,
      500: ApiModel.postApiV1DashboardById_or_slugFilter_stateResponse500,
    },
    detail: {
      tags: ['Dashboard Filter State'],
      summary: "Create a dashboard's filter state",
      operationId: 'postApiV1DashboardById_or_slugFilter_state',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/filter_state/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugFilter_stateByKeyParams,
    response: {
      200: ApiModel.getApiV1DashboardById_or_slugFilter_stateByKeyResponse200,
      400: ApiModel.getApiV1DashboardById_or_slugFilter_stateByKeyResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugFilter_stateByKeyResponse401,
      404: ApiModel.getApiV1DashboardById_or_slugFilter_stateByKeyResponse404,
      422: ApiModel.getApiV1DashboardById_or_slugFilter_stateByKeyResponse422,
      500: ApiModel.getApiV1DashboardById_or_slugFilter_stateByKeyResponse500,
    },
    detail: {
      tags: ['Dashboard Filter State'],
      summary: "Get a dashboard's filter state value",
      operationId: 'getApiV1DashboardById_or_slugFilter_stateByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dashboard/:id_or_slug/filter_state/:key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DashboardById_or_slugFilter_stateByKeyParams,
    query: ApiModel.putApiV1DashboardById_or_slugFilter_stateByKeyQuery,
    body: 'TemporaryCachePutSchema',
    response: {
      200: ApiModel.putApiV1DashboardById_or_slugFilter_stateByKeyResponse200,
      400: ApiModel.putApiV1DashboardById_or_slugFilter_stateByKeyResponse400,
      401: ApiModel.putApiV1DashboardById_or_slugFilter_stateByKeyResponse401,
      404: ApiModel.putApiV1DashboardById_or_slugFilter_stateByKeyResponse404,
      422: ApiModel.putApiV1DashboardById_or_slugFilter_stateByKeyResponse422,
      500: ApiModel.putApiV1DashboardById_or_slugFilter_stateByKeyResponse500,
    },
    detail: {
      tags: ['Dashboard Filter State'],
      summary: "Update a dashboard's filter state value",
      operationId: 'putApiV1DashboardById_or_slugFilter_stateByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dashboard/:id_or_slug/filter_state/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DashboardById_or_slugFilter_stateByKeyParams,
    query: ApiModel.deleteApiV1DashboardById_or_slugFilter_stateByKeyQuery,
    response: {
      200: ApiModel.deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse200,
      400: ApiModel.deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse400,
      401: ApiModel.deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse401,
      404: ApiModel.deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse404,
      422: ApiModel.deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse422,
      500: ApiModel.deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse500,
    },
    detail: {
      tags: ['Dashboard Filter State'],
      summary: "Delete a dashboard's filter state value",
      operationId: 'deleteApiV1DashboardById_or_slugFilter_stateByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dashboard/:id_or_slug/filters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DashboardById_or_slugFiltersParams,
    body: 'DashboardNativeFiltersConfigUpdateSchema',
    response: {
      200: ApiModel.putApiV1DashboardById_or_slugFiltersResponse200,
      400: ApiModel.putApiV1DashboardById_or_slugFiltersResponse400,
      401: ApiModel.putApiV1DashboardById_or_slugFiltersResponse401,
      403: ApiModel.putApiV1DashboardById_or_slugFiltersResponse403,
      404: ApiModel.putApiV1DashboardById_or_slugFiltersResponse404,
      422: ApiModel.putApiV1DashboardById_or_slugFiltersResponse422,
      500: ApiModel.putApiV1DashboardById_or_slugFiltersResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Update native filters configuration for a dashboard.',
      operationId: 'putApiV1DashboardById_or_slugFilters',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/permalink', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugPermalinkParams,
    body: 'DashboardPermalinkStateSchema',
    response: {
      201: ApiModel.postApiV1DashboardById_or_slugPermalinkResponse201,
      400: ApiModel.postApiV1DashboardById_or_slugPermalinkResponse400,
      401: ApiModel.postApiV1DashboardById_or_slugPermalinkResponse401,
      422: ApiModel.postApiV1DashboardById_or_slugPermalinkResponse422,
      500: ApiModel.postApiV1DashboardById_or_slugPermalinkResponse500,
    },
    detail: {
      tags: ['Dashboard Permanent Link'],
      summary: "Create a new dashboard's permanent link",
      operationId: 'postApiV1DashboardById_or_slugPermalink',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/screenshot/:digest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugScreenshotByDigestParams,
    query: ApiModel.getApiV1DashboardById_or_slugScreenshotByDigestQuery,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1DashboardById_or_slugScreenshotByDigestResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugScreenshotByDigestResponse401,
      404: ApiModel.getApiV1DashboardById_or_slugScreenshotByDigestResponse404,
      500: ApiModel.getApiV1DashboardById_or_slugScreenshotByDigestResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get a computed screenshot from cache',
      operationId: 'getApiV1DashboardById_or_slugScreenshotByDigest',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/thumbnail/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugThumbnailByDigestParams,
    response: {
      200: t.Void(),
      202: ApiModel.getApiV1DashboardById_or_slugThumbnailByDigestResponse202,
      302: t.Void(),
      401: ApiModel.getApiV1DashboardById_or_slugThumbnailByDigestResponse401,
      404: ApiModel.getApiV1DashboardById_or_slugThumbnailByDigestResponse404,
      422: ApiModel.getApiV1DashboardById_or_slugThumbnailByDigestResponse422,
      500: ApiModel.getApiV1DashboardById_or_slugThumbnailByDigestResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: "Get dashboard's thumbnail",
      description: 'Computes async or get already computed dashboard thumbnail from cache.',
      operationId: 'getApiV1DashboardById_or_slugThumbnailByDigest',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/activity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugActivityParams,
    query: ApiModel.getApiV1DashboardById_or_slugActivityQuery,
    response: {
      200: 'ActivityResponse',
      400: ApiModel.getApiV1DashboardById_or_slugActivityResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugActivityResponse401,
      403: ApiModel.getApiV1DashboardById_or_slugActivityResponse403,
      404: ApiModel.getApiV1DashboardById_or_slugActivityResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      summary:
        'Activity stream — dashboard own edits + transitive chart-on-dashboard and dataset-via-chart edits, time-bounded by association windows',
      operationId: 'getApiV1DashboardById_or_slugActivity',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugVersionsParams,
    response: {
      200: ApiModel.getApiV1DashboardById_or_slugVersionsResponse200,
      400: ApiModel.getApiV1DashboardById_or_slugVersionsResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugVersionsResponse401,
      403: ApiModel.getApiV1DashboardById_or_slugVersionsResponse403,
      404: ApiModel.getApiV1DashboardById_or_slugVersionsResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Return the version history for a dashboard',
      operationId: 'getApiV1DashboardById_or_slugVersions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dashboard/:id_or_slug/versions/:version_uuid_str', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DashboardById_or_slugVersionsByVersion_uuid_strParams,
    query: ApiModel.getApiV1DashboardById_or_slugVersionsByVersion_uuid_strQuery,
    response: {
      200: ApiModel.getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse200,
      400: ApiModel.getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse400,
      401: ApiModel.getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse401,
      403: ApiModel.getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse403,
      404: ApiModel.getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Read-only snapshot of the dashboard at a given version',
      operationId: 'getApiV1DashboardById_or_slugVersionsByVersion_uuid_str',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/versions/:version_uuid_str/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreParams,
    response: {
      200: ApiModel.postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse200,
      400: ApiModel.postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse400,
      401: ApiModel.postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse401,
      403: ApiModel.postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse403,
      404: ApiModel.postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse404,
      409: ApiModel.postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse409,
      422: ApiModel.postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse422,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Revert a dashboard to an earlier version (non-destructive)',
      operationId: 'postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestore',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/purge', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugPurgeParams,
    response: {
      200: ApiModel.postApiV1DashboardById_or_slugPurgeResponse200,
      401: ApiModel.postApiV1DashboardById_or_slugPurgeResponse401,
      403: ApiModel.postApiV1DashboardById_or_slugPurgeResponse403,
      404: ApiModel.postApiV1DashboardById_or_slugPurgeResponse404,
      422: ApiModel.postApiV1DashboardById_or_slugPurgeResponse422,
      500: ApiModel.postApiV1DashboardById_or_slugPurgeResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Permanently delete a soft-deleted dashboard',
      description:
        'Irreversibly remove an archived dashboard and its dependents. Limited to owners and admins (same audience as restore).',
      operationId: 'postApiV1DashboardById_or_slugPurge',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dashboard/:id_or_slug/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DashboardById_or_slugRestoreParams,
    response: {
      200: ApiModel.postApiV1DashboardById_or_slugRestoreResponse200,
      401: ApiModel.postApiV1DashboardById_or_slugRestoreResponse401,
      403: ApiModel.postApiV1DashboardById_or_slugRestoreResponse403,
      404: ApiModel.postApiV1DashboardById_or_slugRestoreResponse404,
      422: ApiModel.postApiV1DashboardById_or_slugRestoreResponse422,
      500: ApiModel.postApiV1DashboardById_or_slugRestoreResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Restore a soft-deleted dashboard',
      operationId: 'postApiV1DashboardById_or_slugRestore',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DatabaseQuery,
    response: {
      200: ApiModel.getApiV1DatabaseResponse200,
      400: ApiModel.getApiV1DatabaseResponse400,
      401: ApiModel.getApiV1DatabaseResponse401,
      422: ApiModel.getApiV1DatabaseResponse422,
      500: ApiModel.getApiV1DatabaseResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get a list of databases',
      description:
        'Gets a list of databases, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getApiV1Database',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatabaseRestApiPost',
    response: {
      201: ApiModel.postApiV1DatabaseResponse201,
      400: ApiModel.postApiV1DatabaseResponse400,
      401: ApiModel.postApiV1DatabaseResponse401,
      404: ApiModel.postApiV1DatabaseResponse404,
      500: ApiModel.postApiV1DatabaseResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Create a new database',
      operationId: 'postApiV1Database',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Database_infoQuery,
    response: {
      200: ApiModel.getApiV1Database_infoResponse200,
      400: ApiModel.getApiV1Database_infoResponse400,
      401: ApiModel.getApiV1Database_infoResponse401,
      422: ApiModel.getApiV1Database_infoResponse422,
      500: ApiModel.getApiV1Database_infoResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Database_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/available', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1DatabaseAvailableResponse200,
      400: ApiModel.getApiV1DatabaseAvailableResponse400,
      500: ApiModel.getApiV1DatabaseAvailableResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get names of databases currently available',
      operationId: 'getApiV1DatabaseAvailable',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DatabaseExportQuery,
    response: {
      200: t.Void(),
      401: ApiModel.getApiV1DatabaseExportResponse401,
      404: ApiModel.getApiV1DatabaseExportResponse404,
      500: ApiModel.getApiV1DatabaseExportResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Download database(s) and associated dataset(s) as a zip file',
      operationId: 'getApiV1DatabaseExport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1DatabaseImportBody,
    response: {
      200: ApiModel.postApiV1DatabaseImportResponse200,
      400: ApiModel.postApiV1DatabaseImportResponse400,
      401: ApiModel.postApiV1DatabaseImportResponse401,
      422: ApiModel.postApiV1DatabaseImportResponse422,
      500: ApiModel.postApiV1DatabaseImportResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Import database(s) with associated datasets',
      operationId: 'postApiV1DatabaseImport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/oauth2', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DatabaseOauth2Query,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1DatabaseOauth2Response400,
      404: ApiModel.getApiV1DatabaseOauth2Response404,
      500: ApiModel.getApiV1DatabaseOauth2Response500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Receive personal access tokens from OAuth2',
      description:
        '-> Receive and store personal access tokens from OAuth for user-level authorization',
      operationId: 'getApiV1DatabaseOauth2',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseRelatedByColumn_nameParams,
    query: ApiModel.getApiV1DatabaseRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1DatabaseRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1DatabaseRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1DatabaseRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1DatabaseRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1DatabaseRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get related fields data',
      operationId: 'getApiV1DatabaseRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/test_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatabaseTestConnectionSchema',
    response: {
      200: ApiModel.postApiV1DatabaseTest_connectionResponse200,
      400: ApiModel.postApiV1DatabaseTest_connectionResponse400,
      422: ApiModel.postApiV1DatabaseTest_connectionResponse422,
      500: ApiModel.postApiV1DatabaseTest_connectionResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Test a database connection',
      operationId: 'postApiV1DatabaseTest_connection',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/upload_metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1DatabaseUpload_metadataBody,
    response: {
      200: ApiModel.postApiV1DatabaseUpload_metadataResponse200,
      400: ApiModel.postApiV1DatabaseUpload_metadataResponse400,
      401: ApiModel.postApiV1DatabaseUpload_metadataResponse401,
      404: ApiModel.postApiV1DatabaseUpload_metadataResponse404,
      413: ApiModel.postApiV1DatabaseUpload_metadataResponse413,
      500: ApiModel.postApiV1DatabaseUpload_metadataResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Upload a file and returns file metadata',
      operationId: 'postApiV1DatabaseUpload_metadata',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/validate_parameters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatabaseValidateParametersSchema',
    response: {
      200: ApiModel.postApiV1DatabaseValidate_parametersResponse200,
      400: ApiModel.postApiV1DatabaseValidate_parametersResponse400,
      422: ApiModel.postApiV1DatabaseValidate_parametersResponse422,
      500: ApiModel.postApiV1DatabaseValidate_parametersResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Validate database connection parameters',
      operationId: 'postApiV1DatabaseValidate_parameters',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkParams,
    response: {
      200: ApiModel.getApiV1DatabaseByPkResponse200,
      400: ApiModel.getApiV1DatabaseByPkResponse400,
      401: ApiModel.getApiV1DatabaseByPkResponse401,
      422: ApiModel.getApiV1DatabaseByPkResponse422,
      500: ApiModel.getApiV1DatabaseByPkResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get a database',
      operationId: 'getApiV1DatabaseByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/database/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DatabaseByPkParams,
    body: 'DatabaseRestApiPut',
    response: {
      200: ApiModel.putApiV1DatabaseByPkResponse200,
      400: ApiModel.putApiV1DatabaseByPkResponse400,
      401: ApiModel.putApiV1DatabaseByPkResponse401,
      403: ApiModel.putApiV1DatabaseByPkResponse403,
      404: ApiModel.putApiV1DatabaseByPkResponse404,
      422: ApiModel.putApiV1DatabaseByPkResponse422,
      500: ApiModel.putApiV1DatabaseByPkResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Change a database',
      operationId: 'putApiV1DatabaseByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/database/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DatabaseByPkParams,
    response: {
      200: ApiModel.deleteApiV1DatabaseByPkResponse200,
      401: ApiModel.deleteApiV1DatabaseByPkResponse401,
      403: ApiModel.deleteApiV1DatabaseByPkResponse403,
      404: ApiModel.deleteApiV1DatabaseByPkResponse404,
      422: ApiModel.deleteApiV1DatabaseByPkResponse422,
      500: ApiModel.deleteApiV1DatabaseByPkResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Delete a database',
      operationId: 'deleteApiV1DatabaseByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/catalogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkCatalogsParams,
    query: ApiModel.getApiV1DatabaseByPkCatalogsQuery,
    response: {
      200: 'CatalogsResponseSchema',
      400: ApiModel.getApiV1DatabaseByPkCatalogsResponse400,
      401: ApiModel.getApiV1DatabaseByPkCatalogsResponse401,
      404: ApiModel.getApiV1DatabaseByPkCatalogsResponse404,
      500: ApiModel.getApiV1DatabaseByPkCatalogsResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get all catalogs from a database',
      operationId: 'getApiV1DatabaseByPkCatalogs',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/connection', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkConnectionParams,
    response: {
      200: 'DatabaseConnectionSchema',
      400: ApiModel.getApiV1DatabaseByPkConnectionResponse400,
      401: ApiModel.getApiV1DatabaseByPkConnectionResponse401,
      422: ApiModel.getApiV1DatabaseByPkConnectionResponse422,
      500: ApiModel.getApiV1DatabaseByPkConnectionResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get a database connection info',
      operationId: 'getApiV1DatabaseByPkConnection',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/encrypted_extra_hints', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkEncrypted_extra_hintsParams,
    response: {
      200: 'EncryptedExtraHintsResponseSchema',
      401: ApiModel.getApiV1DatabaseByPkEncrypted_extra_hintsResponse401,
      403: ApiModel.getApiV1DatabaseByPkEncrypted_extra_hintsResponse403,
      404: ApiModel.getApiV1DatabaseByPkEncrypted_extra_hintsResponse404,
      500: ApiModel.getApiV1DatabaseByPkEncrypted_extra_hintsResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: "Get hints for the masked fields of a database's encrypted extra",
      description:
        "Returns the label and last characters of each sensitive field in the database's encrypted extra, so that a stored secret can be told apart from another one without revealing it. A JWT also gets the expiry its unverified exp claim states. The number of characters is set by `ENCRYPTED_EXTRA_HINT_CHARS`; the list is empty when it is 0 or less.",
      operationId: 'getApiV1DatabaseByPkEncrypted_extra_hints',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/function_names', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkFunction_namesParams,
    response: {
      200: 'DatabaseFunctionNamesResponse',
      401: ApiModel.getApiV1DatabaseByPkFunction_namesResponse401,
      404: ApiModel.getApiV1DatabaseByPkFunction_namesResponse404,
      500: ApiModel.getApiV1DatabaseByPkFunction_namesResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get function names supported by a database',
      operationId: 'getApiV1DatabaseByPkFunction_names',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/oauth2_tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkOauth2_tokensParams,
    query: ApiModel.getApiV1DatabaseByPkOauth2_tokensQuery,
    response: {
      200: ApiModel.getApiV1DatabaseByPkOauth2_tokensResponse200,
      400: ApiModel.getApiV1DatabaseByPkOauth2_tokensResponse400,
      401: ApiModel.getApiV1DatabaseByPkOauth2_tokensResponse401,
      403: ApiModel.getApiV1DatabaseByPkOauth2_tokensResponse403,
      404: ApiModel.getApiV1DatabaseByPkOauth2_tokensResponse404,
      422: ApiModel.getApiV1DatabaseByPkOauth2_tokensResponse422,
      500: ApiModel.getApiV1DatabaseByPkOauth2_tokensResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'List OAuth2 credential metadata for a database',
      operationId: 'getApiV1DatabaseByPkOauth2_tokens',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/:pk/oauth2_tokens/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatabaseByPkOauth2_tokensAllParams,
    response: {
      200: t.Void(),
      400: ApiModel.postApiV1DatabaseByPkOauth2_tokensAllResponse400,
      403: ApiModel.postApiV1DatabaseByPkOauth2_tokensAllResponse403,
      404: ApiModel.postApiV1DatabaseByPkOauth2_tokensAllResponse404,
      422: ApiModel.postApiV1DatabaseByPkOauth2_tokensAllResponse422,
    },
    detail: {
      tags: ['Database'],
      summary: 'Delete all OAuth2 access and refresh tokens  for a DB connection.',
      operationId: 'postApiV1DatabaseByPkOauth2_tokensAll',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/:pk/oauth2_tokens/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatabaseByPkOauth2_tokensDeleteParams,
    body: 'DatabaseOAuth2TokensDeleteSchema',
    response: {
      200: t.Void(),
      400: ApiModel.postApiV1DatabaseByPkOauth2_tokensDeleteResponse400,
      403: ApiModel.postApiV1DatabaseByPkOauth2_tokensDeleteResponse403,
      404: ApiModel.postApiV1DatabaseByPkOauth2_tokensDeleteResponse404,
      422: ApiModel.postApiV1DatabaseByPkOauth2_tokensDeleteResponse422,
    },
    detail: {
      tags: ['Database'],
      summary: 'Delete OAuth2 access and refresh tokens for a DB connection.',
      operationId: 'postApiV1DatabaseByPkOauth2_tokensDelete',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/related_objects', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkRelated_objectsParams,
    response: {
      200: 'DatabaseRelatedObjectsResponse',
      401: ApiModel.getApiV1DatabaseByPkRelated_objectsResponse401,
      404: ApiModel.getApiV1DatabaseByPkRelated_objectsResponse404,
      500: ApiModel.getApiV1DatabaseByPkRelated_objectsResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get charts and dashboards count associated to a database',
      operationId: 'getApiV1DatabaseByPkRelated_objects',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/schemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkSchemasParams,
    query: ApiModel.getApiV1DatabaseByPkSchemasQuery,
    response: {
      200: 'SchemasResponseSchema',
      400: ApiModel.getApiV1DatabaseByPkSchemasResponse400,
      401: ApiModel.getApiV1DatabaseByPkSchemasResponse401,
      404: ApiModel.getApiV1DatabaseByPkSchemasResponse404,
      500: ApiModel.getApiV1DatabaseByPkSchemasResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get all schemas from a database',
      operationId: 'getApiV1DatabaseByPkSchemas',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/schemas_access_for_file_upload', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkSchemas_access_for_file_uploadParams,
    response: {
      200: 'DatabaseSchemaAccessForFileUploadResponse',
      401: ApiModel.getApiV1DatabaseByPkSchemas_access_for_file_uploadResponse401,
      404: ApiModel.getApiV1DatabaseByPkSchemas_access_for_file_uploadResponse404,
      500: ApiModel.getApiV1DatabaseByPkSchemas_access_for_file_uploadResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'The list of the database schemas where to upload information',
      operationId: 'getApiV1DatabaseByPkSchemas_access_for_file_upload',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/select_star/:table_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameParams,
    response: {
      200: 'SelectStarResponseSchema',
      400: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameResponse400,
      401: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameResponse401,
      404: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameResponse404,
      422: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameResponse422,
      500: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get database select star for table',
      operationId: 'getApiV1DatabaseByPkSelect_starByTable_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/select_star/:table_name/:schema_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameParams,
    response: {
      200: 'SelectStarResponseSchema',
      400: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse400,
      401: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse401,
      404: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse404,
      422: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse422,
      500: ApiModel.getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get database select star for table',
      operationId: 'getApiV1DatabaseByPkSelect_starByTable_nameBySchema_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/:pk/sync_permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatabaseByPkSync_permissionsParams,
    response: {
      200: ApiModel.postApiV1DatabaseByPkSync_permissionsResponse200,
      400: ApiModel.postApiV1DatabaseByPkSync_permissionsResponse400,
      401: ApiModel.postApiV1DatabaseByPkSync_permissionsResponse401,
      404: ApiModel.postApiV1DatabaseByPkSync_permissionsResponse404,
      500: ApiModel.postApiV1DatabaseByPkSync_permissionsResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Re-sync all permissions for a database connection',
      operationId: 'postApiV1DatabaseByPkSync_permissions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/table/:table_name/:schema_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkTableByTable_nameBySchema_nameParams,
    response: {
      200: 'TableMetadataResponseSchema',
      400: ApiModel.getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse400,
      401: ApiModel.getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse401,
      404: ApiModel.getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse404,
      422: ApiModel.getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse422,
      500: ApiModel.getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get database table metadata',
      operationId: 'getApiV1DatabaseByPkTableByTable_nameBySchema_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/table_extra/:table_name/:schema_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameParams,
    response: {
      200: 'TableExtraMetadataResponseSchema',
      400: ApiModel.getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse400,
      401: ApiModel.getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse401,
      404: ApiModel.getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse404,
      422: ApiModel.getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse422,
      500: ApiModel.getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get table extra metadata',
      description: 'Response depends on each DB engine spec normally focused on partitions.',
      operationId: 'getApiV1DatabaseByPkTable_extraByTable_nameBySchema_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/table_metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkTable_metadataParams,
    query: ApiModel.getApiV1DatabaseByPkTable_metadataQuery,
    response: {
      200: 'TableExtraMetadataResponseSchema',
      401: ApiModel.getApiV1DatabaseByPkTable_metadataResponse401,
      404: ApiModel.getApiV1DatabaseByPkTable_metadataResponse404,
      422: ApiModel.getApiV1DatabaseByPkTable_metadataResponse422,
      500: ApiModel.getApiV1DatabaseByPkTable_metadataResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get table metadata',
      description: 'Metadata associated with the table (columns, indexes, etc.)',
      operationId: 'getApiV1DatabaseByPkTable_metadata',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/table_metadata/extra', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkTable_metadataExtraParams,
    query: ApiModel.getApiV1DatabaseByPkTable_metadataExtraQuery,
    response: {
      200: 'TableExtraMetadataResponseSchema',
      401: ApiModel.getApiV1DatabaseByPkTable_metadataExtraResponse401,
      404: ApiModel.getApiV1DatabaseByPkTable_metadataExtraResponse404,
      500: ApiModel.getApiV1DatabaseByPkTable_metadataExtraResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get table extra metadata',
      description: 'Extra metadata associated with the table (partitions, description, etc.)',
      operationId: 'getApiV1DatabaseByPkTable_metadataExtra',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/database/:pk/tables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatabaseByPkTablesParams,
    query: ApiModel.getApiV1DatabaseByPkTablesQuery,
    response: {
      200: ApiModel.getApiV1DatabaseByPkTablesResponse200,
      400: ApiModel.getApiV1DatabaseByPkTablesResponse400,
      401: ApiModel.getApiV1DatabaseByPkTablesResponse401,
      404: ApiModel.getApiV1DatabaseByPkTablesResponse404,
      422: ApiModel.getApiV1DatabaseByPkTablesResponse422,
      500: ApiModel.getApiV1DatabaseByPkTablesResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Get a list of tables for given database',
      operationId: 'getApiV1DatabaseByPkTables',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/:pk/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatabaseByPkUploadParams,
    body: ApiModel.postApiV1DatabaseByPkUploadBody,
    response: {
      201: ApiModel.postApiV1DatabaseByPkUploadResponse201,
      400: ApiModel.postApiV1DatabaseByPkUploadResponse400,
      401: ApiModel.postApiV1DatabaseByPkUploadResponse401,
      404: ApiModel.postApiV1DatabaseByPkUploadResponse404,
      413: ApiModel.postApiV1DatabaseByPkUploadResponse413,
      422: ApiModel.postApiV1DatabaseByPkUploadResponse422,
      500: ApiModel.postApiV1DatabaseByPkUploadResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Upload a file to a database table',
      operationId: 'postApiV1DatabaseByPkUpload',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/database/:pk/validate_sql', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatabaseByPkValidate_sqlParams,
    body: 'ValidateSQLRequest',
    response: {
      200: ApiModel.postApiV1DatabaseByPkValidate_sqlResponse200,
      400: ApiModel.postApiV1DatabaseByPkValidate_sqlResponse400,
      401: ApiModel.postApiV1DatabaseByPkValidate_sqlResponse401,
      404: ApiModel.postApiV1DatabaseByPkValidate_sqlResponse404,
      500: ApiModel.postApiV1DatabaseByPkValidate_sqlResponse500,
    },
    detail: {
      tags: ['Database'],
      summary: 'Validate arbitrary SQL',
      description: 'Validates that arbitrary SQL is acceptable for the given database.',
      operationId: 'postApiV1DatabaseByPkValidate_sql',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DatasetQuery,
    response: {
      200: ApiModel.getApiV1DatasetResponse200,
      400: ApiModel.getApiV1DatasetResponse400,
      401: ApiModel.getApiV1DatasetResponse401,
      422: ApiModel.getApiV1DatasetResponse422,
      500: ApiModel.getApiV1DatasetResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Get a list of datasets',
      description:
        'Gets a list of datasets, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getApiV1Dataset',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dataset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetRestApiPost',
    response: {
      201: ApiModel.postApiV1DatasetResponse201,
      400: ApiModel.postApiV1DatasetResponse400,
      401: ApiModel.postApiV1DatasetResponse401,
      422: ApiModel.postApiV1DatasetResponse422,
      500: ApiModel.postApiV1DatasetResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Create a new dataset',
      operationId: 'postApiV1Dataset',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dataset', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1DatasetQuery,
    response: {
      200: ApiModel.deleteApiV1DatasetResponse200,
      400: ApiModel.deleteApiV1DatasetResponse400,
      401: ApiModel.deleteApiV1DatasetResponse401,
      403: ApiModel.deleteApiV1DatasetResponse403,
      404: ApiModel.deleteApiV1DatasetResponse404,
      422: ApiModel.deleteApiV1DatasetResponse422,
      500: ApiModel.deleteApiV1DatasetResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary:
        'Bulk delete datasets (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      operationId: 'deleteApiV1Dataset',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Dataset_infoQuery,
    response: {
      200: ApiModel.getApiV1Dataset_infoResponse200,
      400: ApiModel.getApiV1Dataset_infoResponse400,
      401: ApiModel.getApiV1Dataset_infoResponse401,
      422: ApiModel.getApiV1Dataset_infoResponse422,
      500: ApiModel.getApiV1Dataset_infoResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Dataset_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/distinct/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetDistinctByColumn_nameParams,
    query: ApiModel.getApiV1DatasetDistinctByColumn_nameQuery,
    response: {
      200: 'DistincResponseSchema',
      400: ApiModel.getApiV1DatasetDistinctByColumn_nameResponse400,
      401: ApiModel.getApiV1DatasetDistinctByColumn_nameResponse401,
      404: ApiModel.getApiV1DatasetDistinctByColumn_nameResponse404,
      500: ApiModel.getApiV1DatasetDistinctByColumn_nameResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Get distinct values from field data',
      operationId: 'getApiV1DatasetDistinctByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dataset/duplicate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetDuplicateSchema',
    response: {
      201: ApiModel.postApiV1DatasetDuplicateResponse201,
      400: ApiModel.postApiV1DatasetDuplicateResponse400,
      401: ApiModel.postApiV1DatasetDuplicateResponse401,
      403: ApiModel.postApiV1DatasetDuplicateResponse403,
      404: ApiModel.postApiV1DatasetDuplicateResponse404,
      422: ApiModel.postApiV1DatasetDuplicateResponse422,
      500: ApiModel.postApiV1DatasetDuplicateResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Duplicate a dataset',
      operationId: 'postApiV1DatasetDuplicate',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DatasetExportQuery,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1DatasetExportResponse400,
      401: ApiModel.getApiV1DatasetExportResponse401,
      404: ApiModel.getApiV1DatasetExportResponse404,
      500: ApiModel.getApiV1DatasetExportResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Download multiple datasets as YAML files',
      operationId: 'getApiV1DatasetExport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dataset/get_or_create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetOrCreateDatasetSchema',
    response: {
      200: ApiModel.postApiV1DatasetGet_or_createResponse200,
      400: ApiModel.postApiV1DatasetGet_or_createResponse400,
      401: ApiModel.postApiV1DatasetGet_or_createResponse401,
      422: ApiModel.postApiV1DatasetGet_or_createResponse422,
      500: ApiModel.postApiV1DatasetGet_or_createResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Retrieve a table by name, or create it if it does not exist',
      operationId: 'postApiV1DatasetGet_or_create',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dataset/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1DatasetImportBody,
    response: {
      200: ApiModel.postApiV1DatasetImportResponse200,
      400: ApiModel.postApiV1DatasetImportResponse400,
      401: ApiModel.postApiV1DatasetImportResponse401,
      422: ApiModel.postApiV1DatasetImportResponse422,
      500: ApiModel.postApiV1DatasetImportResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Import dataset(s) with associated databases',
      operationId: 'postApiV1DatasetImport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetRelatedByColumn_nameParams,
    query: ApiModel.getApiV1DatasetRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1DatasetRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1DatasetRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1DatasetRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1DatasetRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1DatasetRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Get related fields data',
      operationId: 'getApiV1DatasetRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/related_objects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DatasetRelated_objectsQuery,
    response: {
      200: 'DatasetRelatedObjectsResponse',
      400: ApiModel.getApiV1DatasetRelated_objectsResponse400,
      401: ApiModel.getApiV1DatasetRelated_objectsResponse401,
      404: ApiModel.getApiV1DatasetRelated_objectsResponse404,
      500: ApiModel.getApiV1DatasetRelated_objectsResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Get charts and dashboards associated to multiple datasets',
      description:
        'Aggregates the charts built on any of the requested datasets and the dashboards that depend on them, through those charts or through a native filter or display control targeting a dataset. Each chart and dashboard is listed once even if it depends on several of the datasets. Requested datasets the user cannot see are ignored; the response is 404 only when none of them are visible.',
      operationId: 'getApiV1DatasetRelated_objects',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dataset/warm_up_cache', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetCacheWarmUpRequestSchema',
    response: {
      200: 'DatasetCacheWarmUpResponseSchema',
      400: ApiModel.putApiV1DatasetWarm_up_cacheResponse400,
      404: ApiModel.putApiV1DatasetWarm_up_cacheResponse404,
      500: ApiModel.putApiV1DatasetWarm_up_cacheResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Warm up the cache for each chart powered by the given table',
      description:
        'Warms up the cache for the table. Note for slices a force refresh occurs. In terms of the `extra_filters` these can be obtained from records in the JSON encoded `logs.json` column associated with the `explore` action.',
      operationId: 'putApiV1DatasetWarm_up_cache',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/:id_or_uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetById_or_uuidParams,
    query: ApiModel.getApiV1DatasetById_or_uuidQuery,
    response: {
      200: ApiModel.getApiV1DatasetById_or_uuidResponse200,
      400: ApiModel.getApiV1DatasetById_or_uuidResponse400,
      401: ApiModel.getApiV1DatasetById_or_uuidResponse401,
      422: ApiModel.getApiV1DatasetById_or_uuidResponse422,
      500: ApiModel.getApiV1DatasetById_or_uuidResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Get a dataset',
      description: 'Get a dataset by ID',
      operationId: 'getApiV1DatasetById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/:id_or_uuid/related_objects', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetById_or_uuidRelated_objectsParams,
    response: {
      200: 'DatasetRelatedObjectsResponse',
      401: ApiModel.getApiV1DatasetById_or_uuidRelated_objectsResponse401,
      404: ApiModel.getApiV1DatasetById_or_uuidRelated_objectsResponse404,
      500: ApiModel.getApiV1DatasetById_or_uuidRelated_objectsResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Get charts and dashboards count associated to a dataset',
      operationId: 'getApiV1DatasetById_or_uuidRelated_objects',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dataset/:id_or_uuid', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DatasetById_or_uuidParams,
    query: ApiModel.putApiV1DatasetById_or_uuidQuery,
    headers: ApiModel.putApiV1DatasetById_or_uuidHeaders,
    body: 'DatasetRestApiPut',
    response: {
      200: ApiModel.putApiV1DatasetById_or_uuidResponse200,
      400: ApiModel.putApiV1DatasetById_or_uuidResponse400,
      401: ApiModel.putApiV1DatasetById_or_uuidResponse401,
      403: ApiModel.putApiV1DatasetById_or_uuidResponse403,
      404: ApiModel.putApiV1DatasetById_or_uuidResponse404,
      409: ApiModel.putApiV1DatasetById_or_uuidResponse409,
      412: ApiModel.putApiV1DatasetById_or_uuidResponse412,
      422: ApiModel.putApiV1DatasetById_or_uuidResponse422,
      500: ApiModel.putApiV1DatasetById_or_uuidResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Update a dataset',
      operationId: 'putApiV1DatasetById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dataset/:id_or_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DatasetById_or_uuidParams,
    response: {
      200: ApiModel.deleteApiV1DatasetById_or_uuidResponse200,
      401: ApiModel.deleteApiV1DatasetById_or_uuidResponse401,
      403: ApiModel.deleteApiV1DatasetById_or_uuidResponse403,
      404: ApiModel.deleteApiV1DatasetById_or_uuidResponse404,
      422: ApiModel.deleteApiV1DatasetById_or_uuidResponse422,
      500: ApiModel.deleteApiV1DatasetById_or_uuidResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary:
        'Delete a dataset (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      operationId: 'deleteApiV1DatasetById_or_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dataset/:id_or_uuid/column/:column_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DatasetById_or_uuidColumnByColumn_idParams,
    response: {
      200: ApiModel.deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse200,
      401: ApiModel.deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse401,
      403: ApiModel.deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse403,
      404: ApiModel.deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse404,
      422: ApiModel.deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse422,
      500: ApiModel.deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Delete a dataset column',
      operationId: 'deleteApiV1DatasetById_or_uuidColumnByColumn_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/:id_or_uuid/drill_info', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetById_or_uuidDrill_infoParams,
    response: {
      200: ApiModel.getApiV1DatasetById_or_uuidDrill_infoResponse200,
      401: ApiModel.getApiV1DatasetById_or_uuidDrill_infoResponse401,
      403: ApiModel.getApiV1DatasetById_or_uuidDrill_infoResponse403,
      404: ApiModel.getApiV1DatasetById_or_uuidDrill_infoResponse404,
      422: ApiModel.getApiV1DatasetById_or_uuidDrill_infoResponse422,
      500: ApiModel.getApiV1DatasetById_or_uuidDrill_infoResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Get dataset drill info',
      operationId: 'getApiV1DatasetById_or_uuidDrill_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/dataset/:id_or_uuid/metric/:metric_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DatasetById_or_uuidMetricByMetric_idParams,
    response: {
      200: ApiModel.deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse200,
      401: ApiModel.deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse401,
      403: ApiModel.deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse403,
      404: ApiModel.deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse404,
      422: ApiModel.deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse422,
      500: ApiModel.deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Delete a dataset metric',
      operationId: 'deleteApiV1DatasetById_or_uuidMetricByMetric_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dataset/:id_or_uuid/partition_mapping/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatasetById_or_uuidPartition_mappingPreviewParams,
    body: 'PartitionMappingPreviewSchema',
    response: {
      200: ApiModel.postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse200,
      400: ApiModel.postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse400,
      401: ApiModel.postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse401,
      403: ApiModel.postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse403,
      404: ApiModel.postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse404,
      429: ApiModel.postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse429,
      500: ApiModel.postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Preview a partition filter mapping',
      description:
        'Evaluate a partition value transform at sample values and return the predicate that would be appended to queries. The predicate is built by the same code the query path uses, so the preview cannot drift from what a chart emits. Parse and denylist checks run before anything reaches the engine, so an unparseable transform costs no query.',
      operationId: 'postApiV1DatasetById_or_uuidPartition_mappingPreview',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/dataset/:id_or_uuid/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DatasetById_or_uuidRefreshParams,
    response: {
      200: ApiModel.putApiV1DatasetById_or_uuidRefreshResponse200,
      401: ApiModel.putApiV1DatasetById_or_uuidRefreshResponse401,
      403: ApiModel.putApiV1DatasetById_or_uuidRefreshResponse403,
      404: ApiModel.putApiV1DatasetById_or_uuidRefreshResponse404,
      422: ApiModel.putApiV1DatasetById_or_uuidRefreshResponse422,
      500: ApiModel.putApiV1DatasetById_or_uuidRefreshResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Refresh and update columns of a dataset',
      operationId: 'putApiV1DatasetById_or_uuidRefresh',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/:id_or_uuid/activity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetById_or_uuidActivityParams,
    query: ApiModel.getApiV1DatasetById_or_uuidActivityQuery,
    response: {
      200: 'ActivityResponse',
      400: ApiModel.getApiV1DatasetById_or_uuidActivityResponse400,
      401: ApiModel.getApiV1DatasetById_or_uuidActivityResponse401,
      403: ApiModel.getApiV1DatasetById_or_uuidActivityResponse403,
      404: ApiModel.getApiV1DatasetById_or_uuidActivityResponse404,
    },
    detail: {
      tags: ['Datasets'],
      summary: "Get a dataset's activity stream",
      description:
        "A dataset's own edits only. Datasets have no transitive layer in V2 — chart and dashboard edits that touch this dataset do NOT appear here. ``?include=self`` and ``?include=all`` return the dataset's own edits; ``?include=related`` returns an empty stream (a dataset has no related entities to fan out to).",
      operationId: 'getApiV1DatasetById_or_uuidActivity',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/:id_or_uuid/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetById_or_uuidVersionsParams,
    response: {
      200: ApiModel.getApiV1DatasetById_or_uuidVersionsResponse200,
      400: ApiModel.getApiV1DatasetById_or_uuidVersionsResponse400,
      401: ApiModel.getApiV1DatasetById_or_uuidVersionsResponse401,
      403: ApiModel.getApiV1DatasetById_or_uuidVersionsResponse403,
      404: ApiModel.getApiV1DatasetById_or_uuidVersionsResponse404,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Return the version history for a dataset',
      operationId: 'getApiV1DatasetById_or_uuidVersions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/:id_or_uuid/versions/:version_uuid_str', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strParams,
    response: {
      200: ApiModel.getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse200,
      400: ApiModel.getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse400,
      401: ApiModel.getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse401,
      403: ApiModel.getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse403,
      404: ApiModel.getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse404,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Read-only snapshot of the dataset at a given version',
      description:
        "Returns the dataset's scalar fields plus reconstructed ``columns`` and ``metrics`` lists as they were at the target version. Does not modify live state.",
      operationId: 'getApiV1DatasetById_or_uuidVersionsByVersion_uuid_str',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dataset/:id_or_uuid/versions/:version_uuid_str/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreParams,
    response: {
      200: ApiModel.postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse200,
      400: ApiModel.postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse400,
      401: ApiModel.postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse401,
      403: ApiModel.postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse403,
      404: ApiModel.postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse404,
      422: ApiModel.postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse422,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Revert a dataset to an earlier version (non-destructive)',
      operationId: 'postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestore',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dataset/:id_or_uuid/purge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatasetById_or_uuidPurgeParams,
    body: 'DatasetPurgeRequestSchema',
    response: {
      200: ApiModel.postApiV1DatasetById_or_uuidPurgeResponse200,
      400: ApiModel.postApiV1DatasetById_or_uuidPurgeResponse400,
      401: ApiModel.postApiV1DatasetById_or_uuidPurgeResponse401,
      403: ApiModel.postApiV1DatasetById_or_uuidPurgeResponse403,
      404: ApiModel.postApiV1DatasetById_or_uuidPurgeResponse404,
      409: ApiModel.postApiV1DatasetById_or_uuidPurgeResponse409,
      422: ApiModel.postApiV1DatasetById_or_uuidPurgeResponse422,
      500: ApiModel.postApiV1DatasetById_or_uuidPurgeResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Permanently delete a soft-deleted dataset',
      description:
        'Irreversibly remove an archived dataset and its dependents. Limited to owners and admins (same audience as restore).',
      operationId: 'postApiV1DatasetById_or_uuidPurge',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/dataset/:id_or_uuid/purge-impact', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasetById_or_uuidPurgeImpactParams,
    response: {
      200: 'DatasetPurgeImpactSchema',
      401: ApiModel.getApiV1DatasetById_or_uuidPurgeImpactResponse401,
      403: ApiModel.getApiV1DatasetById_or_uuidPurgeImpactResponse403,
      404: ApiModel.getApiV1DatasetById_or_uuidPurgeImpactResponse404,
      500: ApiModel.getApiV1DatasetById_or_uuidPurgeImpactResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Preview the dependency impact of purging an archived dataset',
      description:
        'Report the charts and dashboards that depend on an archived dataset, with an impact token that must be echoed back on the purge request. Limited to owners and admins (same audience as restore).',
      operationId: 'getApiV1DatasetById_or_uuidPurgeImpact',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/dataset/:id_or_uuid/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatasetById_or_uuidRestoreParams,
    response: {
      200: ApiModel.postApiV1DatasetById_or_uuidRestoreResponse200,
      401: ApiModel.postApiV1DatasetById_or_uuidRestoreResponse401,
      403: ApiModel.postApiV1DatasetById_or_uuidRestoreResponse403,
      404: ApiModel.postApiV1DatasetById_or_uuidRestoreResponse404,
      422: ApiModel.postApiV1DatasetById_or_uuidRestoreResponse422,
      500: ApiModel.postApiV1DatasetById_or_uuidRestoreResponse500,
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Restore a soft-deleted dataset',
      operationId: 'postApiV1DatasetById_or_uuidRestore',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/datasource', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DatasourceQuery,
    response: {
      200: t.Void(),
      401: ApiModel.getApiV1DatasourceResponse401,
      403: ApiModel.getApiV1DatasourceResponse403,
      500: ApiModel.getApiV1DatasourceResponse500,
    },
    detail: {
      tags: ['Datasources'],
      summary: 'List datasets and semantic views combined',
      operationId: 'getApiV1Datasource',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/datasource/:datasource_type/:datasource_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idParams,
    response: {
      200: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idResponse200,
      400: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idResponse400,
      401: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idResponse401,
      403: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idResponse403,
      404: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idResponse404,
    },
    detail: {
      tags: ['Datasources'],
      summary: 'Get datasource metadata and capabilities',
      operationId: 'getApiV1DatasourceByDatasource_typeByDatasource_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id/column/:column_name/values',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesParams,
      query:
        ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesQuery,
      response: {
        200: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse200,
        400: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse400,
        401: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse401,
        403: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse403,
        404: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse404,
        500: ApiModel.getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse500,
      },
      detail: {
        tags: ['Datasources'],
        summary: 'Get possible values for a datasource column',
        operationId: 'getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValues',
        security: [{ jwt: [] }, { api_key: [] }],
      },
    },
  )
  .post('/api/v1/datasource/:datasource_type/:datasource_id/compatible', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleParams,
    body: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleBody,
    response: {
      200: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse200,
      400: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse400,
      401: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse401,
      403: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse403,
      404: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse404,
    },
    detail: {
      tags: ['Datasources'],
      summary: 'Get compatible metrics and dimensions',
      operationId: 'postApiV1DatasourceByDatasource_typeByDatasource_idCompatible',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/datasource/:datasource_type/:datasource_id/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idQueryParams,
    body: 'DatasourceQuerySchema',
    response: {
      200: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse200,
      400: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse400,
      401: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse401,
      403: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse403,
      404: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse404,
    },
    detail: {
      tags: ['Datasources'],
      summary: 'Query a datasource by its semantic definitions',
      operationId: 'postApiV1DatasourceByDatasource_typeByDatasource_idQuery',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/validate_expression',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionParams,
      body: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionBody,
      response: {
        200: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse200,
        400: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse400,
        401: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse401,
        403: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse403,
        404: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse404,
        500: ApiModel.postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse500,
      },
      detail: {
        tags: ['Datasources'],
        summary: 'Validate a SQL expression against a datasource',
        operationId: 'postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expression',
        security: [{ jwt: [] }, { api_key: [] }],
      },
    },
  )
  .get('/api/v1/embedded_dashboard/:uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Embedded_dashboardByUuidParams,
    query: ApiModel.getApiV1Embedded_dashboardByUuidQuery,
    response: {
      200: ApiModel.getApiV1Embedded_dashboardByUuidResponse200,
      401: ApiModel.getApiV1Embedded_dashboardByUuidResponse401,
      404: ApiModel.getApiV1Embedded_dashboardByUuidResponse404,
      500: ApiModel.getApiV1Embedded_dashboardByUuidResponse500,
    },
    detail: {
      tags: ['Embedded Dashboard'],
      summary: 'Get a report schedule log',
      operationId: 'getApiV1Embedded_dashboardByUuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/explore', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ExploreQuery,
    response: {
      200: 'ExploreContextSchema',
      400: ApiModel.getApiV1ExploreResponse400,
      401: ApiModel.getApiV1ExploreResponse401,
      404: ApiModel.getApiV1ExploreResponse404,
      422: ApiModel.getApiV1ExploreResponse422,
      500: ApiModel.getApiV1ExploreResponse500,
    },
    detail: {
      tags: ['Explore'],
      summary: 'Assemble Explore related information in a single endpoint',
      description:
        'Assembles Explore related information (form_data, slice, dataset) in a single endpoint.<br/><br/> The information can be assembled from:<br/> - The cache using a form_data_key<br/> - The metadata database using a permalink_key<br/> - Build from scratch using dataset or slice identifiers.',
      operationId: 'getApiV1Explore',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/explore/form_data', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1ExploreForm_dataQuery,
    body: 'FormDataPostSchema',
    response: {
      201: ApiModel.postApiV1ExploreForm_dataResponse201,
      400: ApiModel.postApiV1ExploreForm_dataResponse400,
      401: ApiModel.postApiV1ExploreForm_dataResponse401,
      422: ApiModel.postApiV1ExploreForm_dataResponse422,
      500: ApiModel.postApiV1ExploreForm_dataResponse500,
    },
    detail: {
      tags: ['Explore Form Data'],
      summary: 'Create a new form_data',
      operationId: 'postApiV1ExploreForm_data',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/explore/form_data/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ExploreForm_dataByKeyParams,
    response: {
      200: ApiModel.getApiV1ExploreForm_dataByKeyResponse200,
      400: ApiModel.getApiV1ExploreForm_dataByKeyResponse400,
      401: ApiModel.getApiV1ExploreForm_dataByKeyResponse401,
      404: ApiModel.getApiV1ExploreForm_dataByKeyResponse404,
      422: ApiModel.getApiV1ExploreForm_dataByKeyResponse422,
      500: ApiModel.getApiV1ExploreForm_dataByKeyResponse500,
    },
    detail: {
      tags: ['Explore Form Data'],
      summary: 'Get a form_data',
      operationId: 'getApiV1ExploreForm_dataByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/explore/form_data/:key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ExploreForm_dataByKeyParams,
    query: ApiModel.putApiV1ExploreForm_dataByKeyQuery,
    body: 'FormDataPutSchema',
    response: {
      200: ApiModel.putApiV1ExploreForm_dataByKeyResponse200,
      400: ApiModel.putApiV1ExploreForm_dataByKeyResponse400,
      401: ApiModel.putApiV1ExploreForm_dataByKeyResponse401,
      404: ApiModel.putApiV1ExploreForm_dataByKeyResponse404,
      422: ApiModel.putApiV1ExploreForm_dataByKeyResponse422,
      500: ApiModel.putApiV1ExploreForm_dataByKeyResponse500,
    },
    detail: {
      tags: ['Explore Form Data'],
      summary: 'Update an existing form_data',
      operationId: 'putApiV1ExploreForm_dataByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/explore/form_data/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ExploreForm_dataByKeyParams,
    query: ApiModel.deleteApiV1ExploreForm_dataByKeyQuery,
    response: {
      200: ApiModel.deleteApiV1ExploreForm_dataByKeyResponse200,
      400: ApiModel.deleteApiV1ExploreForm_dataByKeyResponse400,
      401: ApiModel.deleteApiV1ExploreForm_dataByKeyResponse401,
      404: ApiModel.deleteApiV1ExploreForm_dataByKeyResponse404,
      422: ApiModel.deleteApiV1ExploreForm_dataByKeyResponse422,
      500: ApiModel.deleteApiV1ExploreForm_dataByKeyResponse500,
    },
    detail: {
      tags: ['Explore Form Data'],
      summary: 'Delete a form_data',
      operationId: 'deleteApiV1ExploreForm_dataByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/explore/permalink', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExplorePermalinkStateSchema',
    response: {
      201: ApiModel.postApiV1ExplorePermalinkResponse201,
      400: ApiModel.postApiV1ExplorePermalinkResponse400,
      401: ApiModel.postApiV1ExplorePermalinkResponse401,
      403: ApiModel.postApiV1ExplorePermalinkResponse403,
      422: ApiModel.postApiV1ExplorePermalinkResponse422,
      500: ApiModel.postApiV1ExplorePermalinkResponse500,
    },
    detail: {
      tags: ['Explore Permanent Link'],
      summary: 'Create a new permanent link',
      operationId: 'postApiV1ExplorePermalink',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/explore/permalink/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ExplorePermalinkByKeyParams,
    response: {
      200: ApiModel.getApiV1ExplorePermalinkByKeyResponse200,
      400: ApiModel.getApiV1ExplorePermalinkByKeyResponse400,
      401: ApiModel.getApiV1ExplorePermalinkByKeyResponse401,
      403: ApiModel.getApiV1ExplorePermalinkByKeyResponse403,
      404: ApiModel.getApiV1ExplorePermalinkByKeyResponse404,
      422: ApiModel.getApiV1ExplorePermalinkByKeyResponse422,
      500: ApiModel.getApiV1ExplorePermalinkByKeyResponse500,
    },
    detail: {
      tags: ['Explore Permanent Link'],
      summary: "Get chart's permanent link state",
      operationId: 'getApiV1ExplorePermalinkByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/log', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LogQuery,
    response: {
      200: ApiModel.getApiV1LogResponse200,
      400: ApiModel.getApiV1LogResponse400,
      401: ApiModel.getApiV1LogResponse401,
      422: ApiModel.getApiV1LogResponse422,
      500: ApiModel.getApiV1LogResponse500,
    },
    detail: {
      tags: ['LogRestApi'],
      summary: 'Get a list of logs',
      description:
        'Gets a list of logs, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getApiV1Log',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/log', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LogRestApiPost',
    response: {
      201: ApiModel.postApiV1LogResponse201,
      400: ApiModel.postApiV1LogResponse400,
      401: ApiModel.postApiV1LogResponse401,
      422: ApiModel.postApiV1LogResponse422,
      500: ApiModel.postApiV1LogResponse500,
    },
    detail: {
      tags: ['LogRestApi'],
      operationId: 'postApiV1Log',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/log/recent_activity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LogRecent_activityParams,
    query: ApiModel.getApiV1LogRecent_activityQuery,
    response: {
      200: 'RecentActivityResponseSchema',
      400: ApiModel.getApiV1LogRecent_activityResponse400,
      401: ApiModel.getApiV1LogRecent_activityResponse401,
      403: ApiModel.getApiV1LogRecent_activityResponse403,
      500: ApiModel.getApiV1LogRecent_activityResponse500,
    },
    detail: {
      tags: ['LogRestApi'],
      summary: 'Get recent activity data for a user',
      operationId: 'getApiV1LogRecent_activity',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/log/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LogByPkParams,
    query: ApiModel.getApiV1LogByPkQuery,
    response: {
      200: ApiModel.getApiV1LogByPkResponse200,
      400: ApiModel.getApiV1LogByPkResponse400,
      401: ApiModel.getApiV1LogByPkResponse401,
      404: ApiModel.getApiV1LogByPkResponse404,
      422: ApiModel.getApiV1LogByPkResponse422,
      500: ApiModel.getApiV1LogByPkResponse500,
    },
    detail: {
      tags: ['LogRestApi'],
      summary: 'Get a log detail information',
      description: 'Get an item model',
      operationId: 'getApiV1LogByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/me', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1MeResponse200, 401: ApiModel.getApiV1MeResponse401 },
    detail: {
      tags: ['Current User'],
      summary: 'Get the user object',
      description:
        'Gets the user object corresponding to the agent making the request, or returns a 401 error if the user is unauthenticated.',
      operationId: 'getApiV1Me',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/me', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CurrentUserPutSchema',
    response: {
      200: ApiModel.putApiV1MeResponse200,
      400: ApiModel.putApiV1MeResponse400,
      401: ApiModel.putApiV1MeResponse401,
    },
    detail: {
      tags: ['Current User'],
      summary: 'Update the current user',
      description: "Updates the current user's first name, last name, or password.",
      operationId: 'putApiV1Me',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/me/api_key_scopes', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1MeApi_key_scopesResponse200,
      401: ApiModel.getApiV1MeApi_key_scopesResponse401,
    },
    detail: {
      tags: ['Current User'],
      summary: 'Get the self-issuable API-key scopes',
      description:
        "Lists the ``superset:<resource>:<action>`` API-key scopes the current user is allowed to put on a new API key, i.e. the subset of the scope catalog that does not exceed the user's own permissions. Returns a 401 error if the user is unauthenticated.",
      operationId: 'getApiV1MeApi_key_scopes',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/me/roles', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1MeRolesResponse200,
      401: ApiModel.getApiV1MeRolesResponse401,
    },
    detail: {
      tags: ['Current User'],
      summary: 'Get the user roles',
      description:
        'Gets the user roles corresponding to the agent making the request, or returns a 401 error if the user is unauthenticated.',
      operationId: 'getApiV1MeRoles',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/menu', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1MenuResponse200, 401: ApiModel.getApiV1MenuResponse401 },
    detail: {
      tags: ['Menu'],
      description:
        'Get the menu data structure. Returns a forest like structure with the menu the user has access to',
      operationId: 'getApiV1Menu',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1QueryQuery,
    response: {
      200: ApiModel.getApiV1QueryResponse200,
      400: ApiModel.getApiV1QueryResponse400,
      401: ApiModel.getApiV1QueryResponse401,
      422: ApiModel.getApiV1QueryResponse422,
      500: ApiModel.getApiV1QueryResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get a list of queries',
      description:
        'Gets a list of queries, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getApiV1Query',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/query/distinct/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1QueryDistinctByColumn_nameParams,
    query: ApiModel.getApiV1QueryDistinctByColumn_nameQuery,
    response: {
      200: 'DistincResponseSchema',
      400: ApiModel.getApiV1QueryDistinctByColumn_nameResponse400,
      401: ApiModel.getApiV1QueryDistinctByColumn_nameResponse401,
      404: ApiModel.getApiV1QueryDistinctByColumn_nameResponse404,
      500: ApiModel.getApiV1QueryDistinctByColumn_nameResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get distinct values from field data',
      operationId: 'getApiV1QueryDistinctByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/query/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1QueryRelatedByColumn_nameParams,
    query: ApiModel.getApiV1QueryRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1QueryRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1QueryRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1QueryRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1QueryRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1QueryRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get related fields data',
      operationId: 'getApiV1QueryRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/query/stop', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StopQuerySchema',
    response: {
      200: ApiModel.postApiV1QueryStopResponse200,
      400: ApiModel.postApiV1QueryStopResponse400,
      401: ApiModel.postApiV1QueryStopResponse401,
      404: ApiModel.postApiV1QueryStopResponse404,
      422: t.Void(),
      500: ApiModel.postApiV1QueryStopResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Manually stop a query with client_id',
      operationId: 'postApiV1QueryStop',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/query/updated_since', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1QueryUpdated_sinceQuery,
    response: {
      200: ApiModel.getApiV1QueryUpdated_sinceResponse200,
      400: ApiModel.getApiV1QueryUpdated_sinceResponse400,
      401: ApiModel.getApiV1QueryUpdated_sinceResponse401,
      404: ApiModel.getApiV1QueryUpdated_sinceResponse404,
      500: ApiModel.getApiV1QueryUpdated_sinceResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get a list of queries that changed after last_updated_ms',
      operationId: 'getApiV1QueryUpdated_since',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/query/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1QueryByPkParams,
    query: ApiModel.getApiV1QueryByPkQuery,
    response: {
      200: ApiModel.getApiV1QueryByPkResponse200,
      400: ApiModel.getApiV1QueryByPkResponse400,
      401: ApiModel.getApiV1QueryByPkResponse401,
      404: ApiModel.getApiV1QueryByPkResponse404,
      422: ApiModel.getApiV1QueryByPkResponse422,
      500: ApiModel.getApiV1QueryByPkResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get query detail information',
      description: 'Get an item model',
      operationId: 'getApiV1QueryByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ReportQuery,
    response: {
      200: ApiModel.getApiV1ReportResponse200,
      400: ApiModel.getApiV1ReportResponse400,
      401: ApiModel.getApiV1ReportResponse401,
      422: ApiModel.getApiV1ReportResponse422,
      500: ApiModel.getApiV1ReportResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Get a list of report schedules',
      description:
        'Gets a list of report schedules, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1Report',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/report', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportScheduleRestApiPost',
    response: {
      201: ApiModel.postApiV1ReportResponse201,
      400: ApiModel.postApiV1ReportResponse400,
      401: ApiModel.postApiV1ReportResponse401,
      404: ApiModel.postApiV1ReportResponse404,
      422: ApiModel.postApiV1ReportResponse422,
      500: ApiModel.postApiV1ReportResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Create a report schedule',
      operationId: 'postApiV1Report',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/report', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1ReportQuery,
    response: {
      200: ApiModel.deleteApiV1ReportResponse200,
      401: ApiModel.deleteApiV1ReportResponse401,
      403: ApiModel.deleteApiV1ReportResponse403,
      404: ApiModel.deleteApiV1ReportResponse404,
      422: ApiModel.deleteApiV1ReportResponse422,
      500: ApiModel.deleteApiV1ReportResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Bulk delete report schedules',
      operationId: 'deleteApiV1Report',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Report_infoQuery,
    response: {
      200: ApiModel.getApiV1Report_infoResponse200,
      400: ApiModel.getApiV1Report_infoResponse400,
      401: ApiModel.getApiV1Report_infoResponse401,
      422: ApiModel.getApiV1Report_infoResponse422,
      500: ApiModel.getApiV1Report_infoResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Report_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report/configuration', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1ReportConfigurationResponse200,
      401: ApiModel.getApiV1ReportConfigurationResponse401,
      403: ApiModel.getApiV1ReportConfigurationResponse403,
      500: ApiModel.getApiV1ReportConfigurationResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Get the global Alerts & Reports configuration',
      description:
        'Returns the values in effect for every setting: the stored value when an admin saved one, otherwise the legacy application config or feature flag fallback.',
      operationId: 'getApiV1ReportConfiguration',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/report/configuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportConfigurationSchema',
    response: {
      200: ApiModel.putApiV1ReportConfigurationResponse200,
      400: ApiModel.putApiV1ReportConfigurationResponse400,
      401: ApiModel.putApiV1ReportConfigurationResponse401,
      403: ApiModel.putApiV1ReportConfigurationResponse403,
      422: ApiModel.putApiV1ReportConfigurationResponse422,
      500: ApiModel.putApiV1ReportConfigurationResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Update the global Alerts & Reports configuration',
      description:
        'Admin only. Absent fields keep their value and ``null`` clears a field without restoring its legacy fallback. Recipient restrictions and minimum intervals are validated against existing alerts/reports. When any conflicts, the configuration is not saved and the impacted schedules are returned.',
      operationId: 'putApiV1ReportConfiguration',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ReportRelatedByColumn_nameParams,
    query: ApiModel.getApiV1ReportRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1ReportRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1ReportRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1ReportRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1ReportRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1ReportRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Get related fields data',
      operationId: 'getApiV1ReportRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report/slack_channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ReportSlack_channelsQuery,
    response: {
      200: ApiModel.getApiV1ReportSlack_channelsResponse200,
      401: ApiModel.getApiV1ReportSlack_channelsResponse401,
      403: ApiModel.getApiV1ReportSlack_channelsResponse403,
      404: ApiModel.getApiV1ReportSlack_channelsResponse404,
      422: ApiModel.getApiV1ReportSlack_channelsResponse422,
      500: ApiModel.getApiV1ReportSlack_channelsResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Get slack channels',
      description: 'Get slack channels',
      operationId: 'getApiV1ReportSlack_channels',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/report/subscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportScheduleRestApiPost',
    response: {
      201: ApiModel.postApiV1ReportSubscribeResponse201,
      400: ApiModel.postApiV1ReportSubscribeResponse400,
      401: ApiModel.postApiV1ReportSubscribeResponse401,
      422: ApiModel.postApiV1ReportSubscribeResponse422,
      500: ApiModel.postApiV1ReportSubscribeResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Subscribe to a chart or dashboard report',
      description:
        "Creates a report schedule locked to the authenticated user's email. ``creation_method`` is derived server-side from the payload (chart → charts, dashboard → dashboards). ``recipients`` are not accepted and are always set to the requesting user's email address.",
      operationId: 'postApiV1ReportSubscribe',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report/teams_destinations', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1ReportTeams_destinationsResponse200,
      401: ApiModel.getApiV1ReportTeams_destinationsResponse401,
      403: ApiModel.getApiV1ReportTeams_destinationsResponse403,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'List approved Teams alert destinations',
      operationId: 'getApiV1ReportTeams_destinations',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ReportByPkParams,
    query: ApiModel.getApiV1ReportByPkQuery,
    response: {
      200: ApiModel.getApiV1ReportByPkResponse200,
      400: ApiModel.getApiV1ReportByPkResponse400,
      401: ApiModel.getApiV1ReportByPkResponse401,
      404: ApiModel.getApiV1ReportByPkResponse404,
      422: ApiModel.getApiV1ReportByPkResponse422,
      500: ApiModel.getApiV1ReportByPkResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Get a report schedule',
      description: 'Get an item model',
      operationId: 'getApiV1ReportByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/report/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ReportByPkParams,
    body: 'ReportScheduleRestApiPut',
    response: {
      200: ApiModel.putApiV1ReportByPkResponse200,
      400: ApiModel.putApiV1ReportByPkResponse400,
      401: ApiModel.putApiV1ReportByPkResponse401,
      403: ApiModel.putApiV1ReportByPkResponse403,
      404: ApiModel.putApiV1ReportByPkResponse404,
      422: ApiModel.putApiV1ReportByPkResponse422,
      500: ApiModel.putApiV1ReportByPkResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Update a report schedule',
      operationId: 'putApiV1ReportByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/report/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ReportByPkParams,
    response: {
      200: ApiModel.deleteApiV1ReportByPkResponse200,
      403: ApiModel.deleteApiV1ReportByPkResponse403,
      404: ApiModel.deleteApiV1ReportByPkResponse404,
      422: ApiModel.deleteApiV1ReportByPkResponse422,
      500: ApiModel.deleteApiV1ReportByPkResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Delete a report schedule',
      operationId: 'deleteApiV1ReportByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/report/:pk/execute', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ReportByPkExecuteParams,
    response: {
      200: ApiModel.postApiV1ReportByPkExecuteResponse200,
      403: ApiModel.postApiV1ReportByPkExecuteResponse403,
      404: ApiModel.postApiV1ReportByPkExecuteResponse404,
      422: ApiModel.postApiV1ReportByPkExecuteResponse422,
      500: ApiModel.postApiV1ReportByPkExecuteResponse500,
      503: t.Void(),
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Execute a report schedule immediately',
      operationId: 'postApiV1ReportByPkExecute',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report/:pk/log', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ReportByPkLogParams,
    query: ApiModel.getApiV1ReportByPkLogQuery,
    response: {
      200: ApiModel.getApiV1ReportByPkLogResponse200,
      400: ApiModel.getApiV1ReportByPkLogResponse400,
      401: ApiModel.getApiV1ReportByPkLogResponse401,
      422: ApiModel.getApiV1ReportByPkLogResponse422,
      500: ApiModel.getApiV1ReportByPkLogResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Get a list of report schedule logs',
      description:
        'Gets a list of report schedule logs, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1ReportByPkLog',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/report/:pk/log/:log_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ReportByPkLogByLog_idParams,
    query: ApiModel.getApiV1ReportByPkLogByLog_idQuery,
    response: {
      200: ApiModel.getApiV1ReportByPkLogByLog_idResponse200,
      400: ApiModel.getApiV1ReportByPkLogByLog_idResponse400,
      401: ApiModel.getApiV1ReportByPkLogByLog_idResponse401,
      404: ApiModel.getApiV1ReportByPkLogByLog_idResponse404,
      422: ApiModel.getApiV1ReportByPkLogByLog_idResponse422,
      500: ApiModel.getApiV1ReportByPkLogByLog_idResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      summary: 'Get a report schedule log',
      operationId: 'getApiV1ReportByPkLogByLog_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/rowlevelsecurity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RowlevelsecurityQuery,
    response: {
      200: ApiModel.getApiV1RowlevelsecurityResponse200,
      400: ApiModel.getApiV1RowlevelsecurityResponse400,
      401: ApiModel.getApiV1RowlevelsecurityResponse401,
      422: ApiModel.getApiV1RowlevelsecurityResponse422,
      500: ApiModel.getApiV1RowlevelsecurityResponse500,
    },
    detail: {
      tags: ['Row Level Security'],
      summary: 'Get a list of RLS',
      description:
        'Gets a list of RLS, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1Rowlevelsecurity',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/rowlevelsecurity', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RLSRestApiPost',
    response: {
      201: ApiModel.postApiV1RowlevelsecurityResponse201,
      400: ApiModel.postApiV1RowlevelsecurityResponse400,
      401: ApiModel.postApiV1RowlevelsecurityResponse401,
      403: ApiModel.postApiV1RowlevelsecurityResponse403,
      404: ApiModel.postApiV1RowlevelsecurityResponse404,
      422: ApiModel.postApiV1RowlevelsecurityResponse422,
      500: ApiModel.postApiV1RowlevelsecurityResponse500,
    },
    detail: {
      tags: ['Row Level Security'],
      summary: 'Create a new RLS rule',
      operationId: 'postApiV1Rowlevelsecurity',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/rowlevelsecurity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1RowlevelsecurityQuery,
    response: {
      200: ApiModel.deleteApiV1RowlevelsecurityResponse200,
      401: ApiModel.deleteApiV1RowlevelsecurityResponse401,
      403: ApiModel.deleteApiV1RowlevelsecurityResponse403,
      404: ApiModel.deleteApiV1RowlevelsecurityResponse404,
      422: ApiModel.deleteApiV1RowlevelsecurityResponse422,
      500: ApiModel.deleteApiV1RowlevelsecurityResponse500,
    },
    detail: {
      tags: ['Row Level Security'],
      summary: 'Bulk delete RLS rules',
      operationId: 'deleteApiV1Rowlevelsecurity',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/rowlevelsecurity/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Rowlevelsecurity_infoQuery,
    response: {
      200: ApiModel.getApiV1Rowlevelsecurity_infoResponse200,
      400: ApiModel.getApiV1Rowlevelsecurity_infoResponse400,
      401: ApiModel.getApiV1Rowlevelsecurity_infoResponse401,
      422: ApiModel.getApiV1Rowlevelsecurity_infoResponse422,
      500: ApiModel.getApiV1Rowlevelsecurity_infoResponse500,
    },
    detail: {
      tags: ['Row Level Security'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Rowlevelsecurity_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/rowlevelsecurity/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1RowlevelsecurityRelatedByColumn_nameParams,
    query: ApiModel.getApiV1RowlevelsecurityRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1RowlevelsecurityRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1RowlevelsecurityRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1RowlevelsecurityRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1RowlevelsecurityRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1RowlevelsecurityRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Row Level Security'],
      summary: 'Get related fields data',
      operationId: 'getApiV1RowlevelsecurityRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/rowlevelsecurity/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1RowlevelsecurityByPkParams,
    query: ApiModel.getApiV1RowlevelsecurityByPkQuery,
    response: {
      200: ApiModel.getApiV1RowlevelsecurityByPkResponse200,
      400: ApiModel.getApiV1RowlevelsecurityByPkResponse400,
      401: ApiModel.getApiV1RowlevelsecurityByPkResponse401,
      404: ApiModel.getApiV1RowlevelsecurityByPkResponse404,
      422: ApiModel.getApiV1RowlevelsecurityByPkResponse422,
      500: ApiModel.getApiV1RowlevelsecurityByPkResponse500,
    },
    detail: {
      tags: ['Row Level Security'],
      summary: 'Get an RLS',
      description: 'Get an item model',
      operationId: 'getApiV1RowlevelsecurityByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/rowlevelsecurity/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1RowlevelsecurityByPkParams,
    body: 'RLSRestApiPut',
    response: {
      200: ApiModel.putApiV1RowlevelsecurityByPkResponse200,
      400: ApiModel.putApiV1RowlevelsecurityByPkResponse400,
      401: ApiModel.putApiV1RowlevelsecurityByPkResponse401,
      403: ApiModel.putApiV1RowlevelsecurityByPkResponse403,
      404: ApiModel.putApiV1RowlevelsecurityByPkResponse404,
      422: ApiModel.putApiV1RowlevelsecurityByPkResponse422,
      500: ApiModel.putApiV1RowlevelsecurityByPkResponse500,
    },
    detail: {
      tags: ['Row Level Security'],
      summary: 'Update an RLS rule',
      operationId: 'putApiV1RowlevelsecurityByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/rowlevelsecurity/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1RowlevelsecurityByPkParams,
    response: {
      200: ApiModel.deleteApiV1RowlevelsecurityByPkResponse200,
      404: ApiModel.deleteApiV1RowlevelsecurityByPkResponse404,
      422: ApiModel.deleteApiV1RowlevelsecurityByPkResponse422,
      500: ApiModel.deleteApiV1RowlevelsecurityByPkResponse500,
    },
    detail: {
      tags: ['Row Level Security'],
      summary: 'Delete an RLS',
      operationId: 'deleteApiV1RowlevelsecurityByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/saved_query', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Saved_queryQuery,
    response: {
      200: ApiModel.getApiV1Saved_queryResponse200,
      400: ApiModel.getApiV1Saved_queryResponse400,
      401: ApiModel.getApiV1Saved_queryResponse401,
      422: ApiModel.getApiV1Saved_queryResponse422,
      500: ApiModel.getApiV1Saved_queryResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get a list of saved queries',
      description:
        'Gets a list of saved queries, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1Saved_query',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/saved_query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SavedQueryRestApiPost',
    response: {
      201: ApiModel.postApiV1Saved_queryResponse201,
      400: ApiModel.postApiV1Saved_queryResponse400,
      401: ApiModel.postApiV1Saved_queryResponse401,
      422: ApiModel.postApiV1Saved_queryResponse422,
      500: ApiModel.postApiV1Saved_queryResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Create a saved query',
      operationId: 'postApiV1Saved_query',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/saved_query', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1Saved_queryQuery,
    response: {
      200: ApiModel.deleteApiV1Saved_queryResponse200,
      401: ApiModel.deleteApiV1Saved_queryResponse401,
      404: ApiModel.deleteApiV1Saved_queryResponse404,
      422: ApiModel.deleteApiV1Saved_queryResponse422,
      500: ApiModel.deleteApiV1Saved_queryResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Bulk delete saved queries',
      operationId: 'deleteApiV1Saved_query',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/saved_query/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Saved_query_infoQuery,
    response: {
      200: ApiModel.getApiV1Saved_query_infoResponse200,
      400: ApiModel.getApiV1Saved_query_infoResponse400,
      401: ApiModel.getApiV1Saved_query_infoResponse401,
      422: ApiModel.getApiV1Saved_query_infoResponse422,
      500: ApiModel.getApiV1Saved_query_infoResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Saved_query_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/saved_query/distinct/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Saved_queryDistinctByColumn_nameParams,
    query: ApiModel.getApiV1Saved_queryDistinctByColumn_nameQuery,
    response: {
      200: 'DistincResponseSchema',
      400: ApiModel.getApiV1Saved_queryDistinctByColumn_nameResponse400,
      401: ApiModel.getApiV1Saved_queryDistinctByColumn_nameResponse401,
      404: ApiModel.getApiV1Saved_queryDistinctByColumn_nameResponse404,
      500: ApiModel.getApiV1Saved_queryDistinctByColumn_nameResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get distinct values from field data',
      operationId: 'getApiV1Saved_queryDistinctByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/saved_query/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Saved_queryExportQuery,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1Saved_queryExportResponse400,
      401: ApiModel.getApiV1Saved_queryExportResponse401,
      404: ApiModel.getApiV1Saved_queryExportResponse404,
      500: ApiModel.getApiV1Saved_queryExportResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Download multiple saved queries as YAML files',
      operationId: 'getApiV1Saved_queryExport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/saved_query/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1Saved_queryImportBody,
    response: {
      200: ApiModel.postApiV1Saved_queryImportResponse200,
      400: ApiModel.postApiV1Saved_queryImportResponse400,
      401: ApiModel.postApiV1Saved_queryImportResponse401,
      422: ApiModel.postApiV1Saved_queryImportResponse422,
      500: ApiModel.postApiV1Saved_queryImportResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Import saved queries with associated databases',
      operationId: 'postApiV1Saved_queryImport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/saved_query/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Saved_queryRelatedByColumn_nameParams,
    query: ApiModel.getApiV1Saved_queryRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1Saved_queryRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1Saved_queryRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1Saved_queryRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1Saved_queryRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1Saved_queryRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get related fields data',
      operationId: 'getApiV1Saved_queryRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/saved_query/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Saved_queryByPkParams,
    query: ApiModel.getApiV1Saved_queryByPkQuery,
    response: {
      200: ApiModel.getApiV1Saved_queryByPkResponse200,
      400: ApiModel.getApiV1Saved_queryByPkResponse400,
      401: ApiModel.getApiV1Saved_queryByPkResponse401,
      404: ApiModel.getApiV1Saved_queryByPkResponse404,
      422: ApiModel.getApiV1Saved_queryByPkResponse422,
      500: ApiModel.getApiV1Saved_queryByPkResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Get a saved query',
      description: 'Get an item model',
      operationId: 'getApiV1Saved_queryByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/saved_query/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1Saved_queryByPkParams,
    body: 'SavedQueryRestApiPut',
    response: {
      200: ApiModel.putApiV1Saved_queryByPkResponse200,
      400: ApiModel.putApiV1Saved_queryByPkResponse400,
      401: ApiModel.putApiV1Saved_queryByPkResponse401,
      404: ApiModel.putApiV1Saved_queryByPkResponse404,
      422: ApiModel.putApiV1Saved_queryByPkResponse422,
      500: ApiModel.putApiV1Saved_queryByPkResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Update a saved query',
      operationId: 'putApiV1Saved_queryByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/saved_query/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Saved_queryByPkParams,
    response: {
      200: ApiModel.deleteApiV1Saved_queryByPkResponse200,
      404: ApiModel.deleteApiV1Saved_queryByPkResponse404,
      422: ApiModel.deleteApiV1Saved_queryByPkResponse422,
      500: ApiModel.deleteApiV1Saved_queryByPkResponse500,
    },
    detail: {
      tags: ['Queries'],
      summary: 'Delete a saved query',
      operationId: 'deleteApiV1Saved_queryByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/csrf_token', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1SecurityCsrf_tokenResponse200,
      401: ApiModel.getApiV1SecurityCsrf_tokenResponse401,
      500: ApiModel.getApiV1SecurityCsrf_tokenResponse500,
    },
    detail: {
      tags: ['Security'],
      summary: 'Get the CSRF token',
      operationId: 'getApiV1SecurityCsrf_token',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityGroupsQuery,
    response: {
      200: ApiModel.getApiV1SecurityGroupsResponse200,
      400: ApiModel.getApiV1SecurityGroupsResponse400,
      401: ApiModel.getApiV1SecurityGroupsResponse401,
      422: ApiModel.getApiV1SecurityGroupsResponse422,
      500: ApiModel.getApiV1SecurityGroupsResponse500,
    },
    detail: {
      tags: ['Security Groups'],
      description: 'Get a list of models',
      operationId: 'getApiV1SecurityGroups',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/groups', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Security Groups'],
      operationId: 'postApiV1SecurityGroups',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/groups/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityGroups_infoQuery,
    response: {
      200: ApiModel.getApiV1SecurityGroups_infoResponse200,
      400: ApiModel.getApiV1SecurityGroups_infoResponse400,
      401: ApiModel.getApiV1SecurityGroups_infoResponse401,
      422: ApiModel.getApiV1SecurityGroups_infoResponse422,
      500: ApiModel.getApiV1SecurityGroups_infoResponse500,
    },
    detail: {
      tags: ['Security Groups'],
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1SecurityGroups_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/groups/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecurityGroupsByPkParams,
    query: ApiModel.getApiV1SecurityGroupsByPkQuery,
    response: {
      200: ApiModel.getApiV1SecurityGroupsByPkResponse200,
      400: ApiModel.getApiV1SecurityGroupsByPkResponse400,
      401: ApiModel.getApiV1SecurityGroupsByPkResponse401,
      404: ApiModel.getApiV1SecurityGroupsByPkResponse404,
      422: ApiModel.getApiV1SecurityGroupsByPkResponse422,
      500: ApiModel.getApiV1SecurityGroupsByPkResponse500,
    },
    detail: {
      tags: ['Security Groups'],
      description: 'Get an item model',
      operationId: 'getApiV1SecurityGroupsByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/security/groups/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1SecurityGroupsByPkParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Security Groups'],
      operationId: 'putApiV1SecurityGroupsByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/security/groups/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SecurityGroupsByPkParams,
    response: {
      200: ApiModel.deleteApiV1SecurityGroupsByPkResponse200,
      404: ApiModel.deleteApiV1SecurityGroupsByPkResponse404,
      422: ApiModel.deleteApiV1SecurityGroupsByPkResponse422,
      500: ApiModel.deleteApiV1SecurityGroupsByPkResponse500,
    },
    detail: {
      tags: ['Security Groups'],
      operationId: 'deleteApiV1SecurityGroupsByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/guest_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GuestTokenCreate',
    response: {
      200: ApiModel.postApiV1SecurityGuest_tokenResponse200,
      400: ApiModel.postApiV1SecurityGuest_tokenResponse400,
      401: ApiModel.postApiV1SecurityGuest_tokenResponse401,
      500: ApiModel.postApiV1SecurityGuest_tokenResponse500,
    },
    detail: {
      tags: ['Security'],
      summary: 'Get a guest token',
      operationId: 'postApiV1SecurityGuest_token',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1SecurityLoginBody,
    response: {
      200: ApiModel.postApiV1SecurityLoginResponse200,
      400: ApiModel.postApiV1SecurityLoginResponse400,
      401: ApiModel.postApiV1SecurityLoginResponse401,
      500: ApiModel.postApiV1SecurityLoginResponse500,
    },
    detail: {
      tags: ['Security'],
      description: 'Authenticate and get a JWT access and refresh token',
      operationId: 'postApiV1SecurityLogin',
    },
  })
  .post('/api/v1/security/password_recovery', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordRecoveryRequestSchema',
    response: {
      200: ApiModel.postApiV1SecurityPassword_recoveryResponse200,
      400: ApiModel.postApiV1SecurityPassword_recoveryResponse400,
      404: ApiModel.postApiV1SecurityPassword_recoveryResponse404,
      429: t.Void(),
    },
    detail: {
      tags: ['Security'],
      summary: 'Request a password reset link',
      description:
        'Emails a single-use password reset link if the address belongs to an active account with a local password. The response is the same whether or not it does.',
      operationId: 'postApiV1SecurityPassword_recovery',
    },
  })
  .post('/api/v1/security/password_recovery/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordRecoveryResetSchema',
    response: {
      200: ApiModel.postApiV1SecurityPassword_recoveryResetResponse200,
      400: ApiModel.postApiV1SecurityPassword_recoveryResetResponse400,
      404: ApiModel.postApiV1SecurityPassword_recoveryResetResponse404,
      429: t.Void(),
    },
    detail: {
      tags: ['Security'],
      summary: 'Reset a password with a recovery token',
      description:
        "Consumes the single-use token from a password reset link and sets the account's new password. Every existing browser session for the account is signed out.",
      operationId: 'postApiV1SecurityPassword_recoveryReset',
    },
  })
  .get('/api/v1/security/permissions-resources', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityPermissionsResourcesQuery,
    response: {
      200: ApiModel.getApiV1SecurityPermissionsResourcesResponse200,
      400: ApiModel.getApiV1SecurityPermissionsResourcesResponse400,
      401: ApiModel.getApiV1SecurityPermissionsResourcesResponse401,
      422: ApiModel.getApiV1SecurityPermissionsResourcesResponse422,
      500: ApiModel.getApiV1SecurityPermissionsResourcesResponse500,
    },
    detail: {
      tags: ['Security Permissions on Resources (View Menus)'],
      description: 'Get a list of models',
      operationId: 'getApiV1SecurityPermissionsResources',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/permissions-resources', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SupersetPermissionViewMenuApiPost',
    response: {
      201: ApiModel.postApiV1SecurityPermissionsResourcesResponse201,
      400: ApiModel.postApiV1SecurityPermissionsResourcesResponse400,
      401: ApiModel.postApiV1SecurityPermissionsResourcesResponse401,
      422: ApiModel.postApiV1SecurityPermissionsResourcesResponse422,
      500: ApiModel.postApiV1SecurityPermissionsResourcesResponse500,
    },
    detail: {
      tags: ['Security Permissions on Resources (View Menus)'],
      operationId: 'postApiV1SecurityPermissionsResources',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/permissions-resources/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityPermissionsResources_infoQuery,
    response: {
      200: ApiModel.getApiV1SecurityPermissionsResources_infoResponse200,
      400: ApiModel.getApiV1SecurityPermissionsResources_infoResponse400,
      401: ApiModel.getApiV1SecurityPermissionsResources_infoResponse401,
      422: ApiModel.getApiV1SecurityPermissionsResources_infoResponse422,
      500: ApiModel.getApiV1SecurityPermissionsResources_infoResponse500,
    },
    detail: {
      tags: ['Security Permissions on Resources (View Menus)'],
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1SecurityPermissionsResources_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/permissions-resources/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecurityPermissionsResourcesByPkParams,
    query: ApiModel.getApiV1SecurityPermissionsResourcesByPkQuery,
    response: {
      200: ApiModel.getApiV1SecurityPermissionsResourcesByPkResponse200,
      400: ApiModel.getApiV1SecurityPermissionsResourcesByPkResponse400,
      401: ApiModel.getApiV1SecurityPermissionsResourcesByPkResponse401,
      404: ApiModel.getApiV1SecurityPermissionsResourcesByPkResponse404,
      422: ApiModel.getApiV1SecurityPermissionsResourcesByPkResponse422,
      500: ApiModel.getApiV1SecurityPermissionsResourcesByPkResponse500,
    },
    detail: {
      tags: ['Security Permissions on Resources (View Menus)'],
      description: 'Get an item model',
      operationId: 'getApiV1SecurityPermissionsResourcesByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/security/permissions-resources/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1SecurityPermissionsResourcesByPkParams,
    body: 'SupersetPermissionViewMenuApiPut',
    response: {
      200: ApiModel.putApiV1SecurityPermissionsResourcesByPkResponse200,
      400: ApiModel.putApiV1SecurityPermissionsResourcesByPkResponse400,
      401: ApiModel.putApiV1SecurityPermissionsResourcesByPkResponse401,
      404: ApiModel.putApiV1SecurityPermissionsResourcesByPkResponse404,
      422: ApiModel.putApiV1SecurityPermissionsResourcesByPkResponse422,
      500: ApiModel.putApiV1SecurityPermissionsResourcesByPkResponse500,
    },
    detail: {
      tags: ['Security Permissions on Resources (View Menus)'],
      operationId: 'putApiV1SecurityPermissionsResourcesByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/security/permissions-resources/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SecurityPermissionsResourcesByPkParams,
    response: {
      200: ApiModel.deleteApiV1SecurityPermissionsResourcesByPkResponse200,
      404: ApiModel.deleteApiV1SecurityPermissionsResourcesByPkResponse404,
      422: ApiModel.deleteApiV1SecurityPermissionsResourcesByPkResponse422,
      500: ApiModel.deleteApiV1SecurityPermissionsResourcesByPkResponse500,
    },
    detail: {
      tags: ['Security Permissions on Resources (View Menus)'],
      operationId: 'deleteApiV1SecurityPermissionsResourcesByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityPermissionsQuery,
    response: {
      200: ApiModel.getApiV1SecurityPermissionsResponse200,
      400: ApiModel.getApiV1SecurityPermissionsResponse400,
      401: ApiModel.getApiV1SecurityPermissionsResponse401,
      422: ApiModel.getApiV1SecurityPermissionsResponse422,
      500: ApiModel.getApiV1SecurityPermissionsResponse500,
    },
    detail: {
      tags: ['Security Permissions'],
      description: 'Get a list of models',
      operationId: 'getApiV1SecurityPermissions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/permissions/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityPermissions_infoQuery,
    response: {
      200: ApiModel.getApiV1SecurityPermissions_infoResponse200,
      400: ApiModel.getApiV1SecurityPermissions_infoResponse400,
      401: ApiModel.getApiV1SecurityPermissions_infoResponse401,
      422: ApiModel.getApiV1SecurityPermissions_infoResponse422,
      500: ApiModel.getApiV1SecurityPermissions_infoResponse500,
    },
    detail: {
      tags: ['Security Permissions'],
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1SecurityPermissions_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/permissions/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecurityPermissionsByPkParams,
    query: ApiModel.getApiV1SecurityPermissionsByPkQuery,
    response: {
      200: ApiModel.getApiV1SecurityPermissionsByPkResponse200,
      400: ApiModel.getApiV1SecurityPermissionsByPkResponse400,
      401: ApiModel.getApiV1SecurityPermissionsByPkResponse401,
      404: ApiModel.getApiV1SecurityPermissionsByPkResponse404,
      422: ApiModel.getApiV1SecurityPermissionsByPkResponse422,
      500: ApiModel.getApiV1SecurityPermissionsByPkResponse500,
    },
    detail: {
      tags: ['Security Permissions'],
      description: 'Get an item model',
      operationId: 'getApiV1SecurityPermissionsByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/refresh', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.postApiV1SecurityRefreshResponse200,
      401: ApiModel.postApiV1SecurityRefreshResponse401,
      500: ApiModel.postApiV1SecurityRefreshResponse500,
    },
    detail: {
      tags: ['Security'],
      description: 'Use the refresh token to get a new JWT access token',
      operationId: 'postApiV1SecurityRefresh',
      security: [{ jwt_refresh: [] }],
    },
  })
  .get('/api/v1/security/resources', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityResourcesQuery,
    response: {
      200: ApiModel.getApiV1SecurityResourcesResponse200,
      400: ApiModel.getApiV1SecurityResourcesResponse400,
      401: ApiModel.getApiV1SecurityResourcesResponse401,
      422: ApiModel.getApiV1SecurityResourcesResponse422,
      500: ApiModel.getApiV1SecurityResourcesResponse500,
    },
    detail: {
      tags: ['Security Resources (View Menus)'],
      description: 'Get a list of models',
      operationId: 'getApiV1SecurityResources',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/resources', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ViewMenuApiPost',
    response: {
      201: ApiModel.postApiV1SecurityResourcesResponse201,
      400: ApiModel.postApiV1SecurityResourcesResponse400,
      401: ApiModel.postApiV1SecurityResourcesResponse401,
      422: ApiModel.postApiV1SecurityResourcesResponse422,
      500: ApiModel.postApiV1SecurityResourcesResponse500,
    },
    detail: {
      tags: ['Security Resources (View Menus)'],
      operationId: 'postApiV1SecurityResources',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/resources/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityResources_infoQuery,
    response: {
      200: ApiModel.getApiV1SecurityResources_infoResponse200,
      400: ApiModel.getApiV1SecurityResources_infoResponse400,
      401: ApiModel.getApiV1SecurityResources_infoResponse401,
      422: ApiModel.getApiV1SecurityResources_infoResponse422,
      500: ApiModel.getApiV1SecurityResources_infoResponse500,
    },
    detail: {
      tags: ['Security Resources (View Menus)'],
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1SecurityResources_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/resources/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecurityResourcesByPkParams,
    query: ApiModel.getApiV1SecurityResourcesByPkQuery,
    response: {
      200: ApiModel.getApiV1SecurityResourcesByPkResponse200,
      400: ApiModel.getApiV1SecurityResourcesByPkResponse400,
      401: ApiModel.getApiV1SecurityResourcesByPkResponse401,
      404: ApiModel.getApiV1SecurityResourcesByPkResponse404,
      422: ApiModel.getApiV1SecurityResourcesByPkResponse422,
      500: ApiModel.getApiV1SecurityResourcesByPkResponse500,
    },
    detail: {
      tags: ['Security Resources (View Menus)'],
      description: 'Get an item model',
      operationId: 'getApiV1SecurityResourcesByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/security/resources/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1SecurityResourcesByPkParams,
    body: 'ViewMenuApiPut',
    response: {
      200: ApiModel.putApiV1SecurityResourcesByPkResponse200,
      400: ApiModel.putApiV1SecurityResourcesByPkResponse400,
      401: ApiModel.putApiV1SecurityResourcesByPkResponse401,
      404: ApiModel.putApiV1SecurityResourcesByPkResponse404,
      422: ApiModel.putApiV1SecurityResourcesByPkResponse422,
      500: ApiModel.putApiV1SecurityResourcesByPkResponse500,
    },
    detail: {
      tags: ['Security Resources (View Menus)'],
      operationId: 'putApiV1SecurityResourcesByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/security/resources/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SecurityResourcesByPkParams,
    response: {
      200: ApiModel.deleteApiV1SecurityResourcesByPkResponse200,
      404: ApiModel.deleteApiV1SecurityResourcesByPkResponse404,
      422: ApiModel.deleteApiV1SecurityResourcesByPkResponse422,
      500: ApiModel.deleteApiV1SecurityResourcesByPkResponse500,
    },
    detail: {
      tags: ['Security Resources (View Menus)'],
      operationId: 'deleteApiV1SecurityResourcesByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityRolesQuery,
    response: {
      200: ApiModel.getApiV1SecurityRolesResponse200,
      400: ApiModel.getApiV1SecurityRolesResponse400,
      401: ApiModel.getApiV1SecurityRolesResponse401,
      422: ApiModel.getApiV1SecurityRolesResponse422,
      500: ApiModel.getApiV1SecurityRolesResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      description: 'Get a list of models',
      operationId: 'getApiV1SecurityRoles',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SupersetRoleApiPost',
    response: {
      201: ApiModel.postApiV1SecurityRolesResponse201,
      400: ApiModel.postApiV1SecurityRolesResponse400,
      401: ApiModel.postApiV1SecurityRolesResponse401,
      422: ApiModel.postApiV1SecurityRolesResponse422,
      500: ApiModel.postApiV1SecurityRolesResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      operationId: 'postApiV1SecurityRoles',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/roles/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityRoles_infoQuery,
    response: {
      200: ApiModel.getApiV1SecurityRoles_infoResponse200,
      400: ApiModel.getApiV1SecurityRoles_infoResponse400,
      401: ApiModel.getApiV1SecurityRoles_infoResponse401,
      422: ApiModel.getApiV1SecurityRoles_infoResponse422,
      500: ApiModel.getApiV1SecurityRoles_infoResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1SecurityRoles_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/roles/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityRolesSearchQuery,
    response: {
      200: 'RolesResponseSchema',
      400: ApiModel.getApiV1SecurityRolesSearchResponse400,
      403: ApiModel.getApiV1SecurityRolesSearchResponse403,
    },
    detail: {
      tags: ['Security Roles'],
      summary: 'List roles',
      description: 'Fetch a paginated list of roles with user and permission IDs.',
      operationId: 'getApiV1SecurityRolesSearch',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/roles/:role_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecurityRolesByRole_idParams,
    query: ApiModel.getApiV1SecurityRolesByRole_idQuery,
    response: {
      200: ApiModel.getApiV1SecurityRolesByRole_idResponse200,
      400: ApiModel.getApiV1SecurityRolesByRole_idResponse400,
      401: ApiModel.getApiV1SecurityRolesByRole_idResponse401,
      404: ApiModel.getApiV1SecurityRolesByRole_idResponse404,
      422: ApiModel.getApiV1SecurityRolesByRole_idResponse422,
      500: ApiModel.getApiV1SecurityRolesByRole_idResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      description: 'Get an item model',
      operationId: 'getApiV1SecurityRolesByRole_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/security/roles/:role_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1SecurityRolesByRole_idParams,
    body: 'SupersetRoleApiPut',
    response: {
      200: ApiModel.putApiV1SecurityRolesByRole_idResponse200,
      400: ApiModel.putApiV1SecurityRolesByRole_idResponse400,
      401: ApiModel.putApiV1SecurityRolesByRole_idResponse401,
      404: ApiModel.putApiV1SecurityRolesByRole_idResponse404,
      422: ApiModel.putApiV1SecurityRolesByRole_idResponse422,
      500: ApiModel.putApiV1SecurityRolesByRole_idResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      operationId: 'putApiV1SecurityRolesByRole_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/security/roles/:role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SecurityRolesByRole_idParams,
    response: {
      200: ApiModel.deleteApiV1SecurityRolesByRole_idResponse200,
      404: ApiModel.deleteApiV1SecurityRolesByRole_idResponse404,
      422: ApiModel.deleteApiV1SecurityRolesByRole_idResponse422,
      500: ApiModel.deleteApiV1SecurityRolesByRole_idResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      operationId: 'deleteApiV1SecurityRolesByRole_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/security/roles/:role_id/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1SecurityRolesByRole_idGroupsParams,
    body: 'RoleGroupPutSchema',
    response: {
      200: ApiModel.putApiV1SecurityRolesByRole_idGroupsResponse200,
      400: ApiModel.putApiV1SecurityRolesByRole_idGroupsResponse400,
      401: ApiModel.putApiV1SecurityRolesByRole_idGroupsResponse401,
      404: ApiModel.putApiV1SecurityRolesByRole_idGroupsResponse404,
      422: ApiModel.putApiV1SecurityRolesByRole_idGroupsResponse422,
      500: ApiModel.putApiV1SecurityRolesByRole_idGroupsResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      operationId: 'putApiV1SecurityRolesByRole_idGroups',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/roles/:role_id/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1SecurityRolesByRole_idPermissionsParams,
    body: 'RolePermissionPostSchema',
    response: {
      200: ApiModel.postApiV1SecurityRolesByRole_idPermissionsResponse200,
      400: ApiModel.postApiV1SecurityRolesByRole_idPermissionsResponse400,
      401: ApiModel.postApiV1SecurityRolesByRole_idPermissionsResponse401,
      404: ApiModel.postApiV1SecurityRolesByRole_idPermissionsResponse404,
      422: ApiModel.postApiV1SecurityRolesByRole_idPermissionsResponse422,
      500: ApiModel.postApiV1SecurityRolesByRole_idPermissionsResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      operationId: 'postApiV1SecurityRolesByRole_idPermissions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/roles/:role_id/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecurityRolesByRole_idPermissionsParams,
    response: {
      200: ApiModel.getApiV1SecurityRolesByRole_idPermissionsResponse200,
      400: ApiModel.getApiV1SecurityRolesByRole_idPermissionsResponse400,
      401: ApiModel.getApiV1SecurityRolesByRole_idPermissionsResponse401,
      404: ApiModel.getApiV1SecurityRolesByRole_idPermissionsResponse404,
      422: ApiModel.getApiV1SecurityRolesByRole_idPermissionsResponse422,
      500: ApiModel.getApiV1SecurityRolesByRole_idPermissionsResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      operationId: 'getApiV1SecurityRolesByRole_idPermissions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/security/roles/:role_id/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1SecurityRolesByRole_idUsersParams,
    body: 'RoleUserPutSchema',
    response: {
      200: ApiModel.putApiV1SecurityRolesByRole_idUsersResponse200,
      400: ApiModel.putApiV1SecurityRolesByRole_idUsersResponse400,
      401: ApiModel.putApiV1SecurityRolesByRole_idUsersResponse401,
      404: ApiModel.putApiV1SecurityRolesByRole_idUsersResponse404,
      422: ApiModel.putApiV1SecurityRolesByRole_idUsersResponse422,
      500: ApiModel.putApiV1SecurityRolesByRole_idUsersResponse500,
    },
    detail: {
      tags: ['Security Roles'],
      operationId: 'putApiV1SecurityRolesByRole_idUsers',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/subject', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecuritySubjectQuery,
    response: {
      200: ApiModel.getApiV1SecuritySubjectResponse200,
      400: ApiModel.getApiV1SecuritySubjectResponse400,
      401: ApiModel.getApiV1SecuritySubjectResponse401,
      422: ApiModel.getApiV1SecuritySubjectResponse422,
      500: ApiModel.getApiV1SecuritySubjectResponse500,
    },
    detail: {
      tags: ['Security Subjects'],
      summary: 'Get a list of Subjects',
      description:
        'Gets a list of Subjects, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1SecuritySubject',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/subject/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecuritySubject_infoQuery,
    response: {
      200: ApiModel.getApiV1SecuritySubject_infoResponse200,
      400: ApiModel.getApiV1SecuritySubject_infoResponse400,
      401: ApiModel.getApiV1SecuritySubject_infoResponse401,
      422: ApiModel.getApiV1SecuritySubject_infoResponse422,
      500: ApiModel.getApiV1SecuritySubject_infoResponse500,
    },
    detail: {
      tags: ['Security Subjects'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1SecuritySubject_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/subject/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecuritySubjectByPkParams,
    query: ApiModel.getApiV1SecuritySubjectByPkQuery,
    response: {
      200: ApiModel.getApiV1SecuritySubjectByPkResponse200,
      400: ApiModel.getApiV1SecuritySubjectByPkResponse400,
      401: ApiModel.getApiV1SecuritySubjectByPkResponse401,
      404: ApiModel.getApiV1SecuritySubjectByPkResponse404,
      422: ApiModel.getApiV1SecuritySubjectByPkResponse422,
      500: ApiModel.getApiV1SecuritySubjectByPkResponse500,
    },
    detail: {
      tags: ['Security Subjects'],
      summary: 'Get a Subject',
      description: 'Get an item model',
      operationId: 'getApiV1SecuritySubjectByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/user_registrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityUser_registrationsQuery,
    response: {
      200: ApiModel.getApiV1SecurityUser_registrationsResponse200,
      400: ApiModel.getApiV1SecurityUser_registrationsResponse400,
      401: ApiModel.getApiV1SecurityUser_registrationsResponse401,
      422: ApiModel.getApiV1SecurityUser_registrationsResponse422,
      500: ApiModel.getApiV1SecurityUser_registrationsResponse500,
    },
    detail: {
      tags: ['UserRegistrationsRestAPI'],
      description: 'Get a list of models',
      operationId: 'getApiV1SecurityUser_registrations',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/user_registrations/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityUser_registrations_infoQuery,
    response: {
      200: ApiModel.getApiV1SecurityUser_registrations_infoResponse200,
      400: ApiModel.getApiV1SecurityUser_registrations_infoResponse400,
      401: ApiModel.getApiV1SecurityUser_registrations_infoResponse401,
      422: ApiModel.getApiV1SecurityUser_registrations_infoResponse422,
      500: ApiModel.getApiV1SecurityUser_registrations_infoResponse500,
    },
    detail: {
      tags: ['UserRegistrationsRestAPI'],
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1SecurityUser_registrations_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/user_registrations/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecurityUser_registrationsByPkParams,
    query: ApiModel.getApiV1SecurityUser_registrationsByPkQuery,
    response: {
      200: ApiModel.getApiV1SecurityUser_registrationsByPkResponse200,
      400: ApiModel.getApiV1SecurityUser_registrationsByPkResponse400,
      401: ApiModel.getApiV1SecurityUser_registrationsByPkResponse401,
      404: ApiModel.getApiV1SecurityUser_registrationsByPkResponse404,
      422: ApiModel.getApiV1SecurityUser_registrationsByPkResponse422,
      500: ApiModel.getApiV1SecurityUser_registrationsByPkResponse500,
    },
    detail: {
      tags: ['UserRegistrationsRestAPI'],
      description: 'Get an item model',
      operationId: 'getApiV1SecurityUser_registrationsByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/security/user_registrations/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SecurityUser_registrationsByPkParams,
    response: {
      200: ApiModel.deleteApiV1SecurityUser_registrationsByPkResponse200,
      404: ApiModel.deleteApiV1SecurityUser_registrationsByPkResponse404,
      422: ApiModel.deleteApiV1SecurityUser_registrationsByPkResponse422,
      500: ApiModel.deleteApiV1SecurityUser_registrationsByPkResponse500,
    },
    detail: {
      tags: ['UserRegistrationsRestAPI'],
      operationId: 'deleteApiV1SecurityUser_registrationsByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityUsersQuery,
    response: {
      200: ApiModel.getApiV1SecurityUsersResponse200,
      400: ApiModel.getApiV1SecurityUsersResponse400,
      401: ApiModel.getApiV1SecurityUsersResponse401,
      422: ApiModel.getApiV1SecurityUsersResponse422,
      500: ApiModel.getApiV1SecurityUsersResponse500,
    },
    detail: {
      tags: ['Security Users'],
      description: 'Get a list of models',
      operationId: 'getApiV1SecurityUsers',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/security/users', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Security Users'],
      operationId: 'postApiV1SecurityUsers',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/users/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SecurityUsers_infoQuery,
    response: {
      200: ApiModel.getApiV1SecurityUsers_infoResponse200,
      400: ApiModel.getApiV1SecurityUsers_infoResponse400,
      401: ApiModel.getApiV1SecurityUsers_infoResponse401,
      422: ApiModel.getApiV1SecurityUsers_infoResponse422,
      500: ApiModel.getApiV1SecurityUsers_infoResponse500,
    },
    detail: {
      tags: ['Security Users'],
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1SecurityUsers_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/security/users/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SecurityUsersByPkParams,
    query: ApiModel.getApiV1SecurityUsersByPkQuery,
    response: {
      200: ApiModel.getApiV1SecurityUsersByPkResponse200,
      400: ApiModel.getApiV1SecurityUsersByPkResponse400,
      401: ApiModel.getApiV1SecurityUsersByPkResponse401,
      404: ApiModel.getApiV1SecurityUsersByPkResponse404,
      422: ApiModel.getApiV1SecurityUsersByPkResponse422,
      500: ApiModel.getApiV1SecurityUsersByPkResponse500,
    },
    detail: {
      tags: ['Security Users'],
      description: 'Get an item model',
      operationId: 'getApiV1SecurityUsersByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/security/users/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1SecurityUsersByPkParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Security Users'],
      operationId: 'putApiV1SecurityUsersByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/security/users/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SecurityUsersByPkParams,
    response: {
      200: ApiModel.deleteApiV1SecurityUsersByPkResponse200,
      404: ApiModel.deleteApiV1SecurityUsersByPkResponse404,
      422: ApiModel.deleteApiV1SecurityUsersByPkResponse422,
      500: ApiModel.deleteApiV1SecurityUsersByPkResponse500,
    },
    detail: {
      tags: ['Security Users'],
      operationId: 'deleteApiV1SecurityUsersByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/security/users/:pk/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SecurityUsersByPkSessionsParams,
    response: {
      200: t.Void(),
      404: ApiModel.deleteApiV1SecurityUsersByPkSessionsResponse404,
      500: ApiModel.deleteApiV1SecurityUsersByPkSessionsResponse500,
    },
    detail: {
      tags: ['Security Users'],
      operationId: 'deleteApiV1SecurityUsersByPkSessions',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/semantic_layer', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: ApiModel.getApiV1Semantic_layerResponse401 },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'List all semantic layers',
      operationId: 'getApiV1Semantic_layer',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/semantic_layer', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1Semantic_layerBody,
    response: {
      201: t.Void(),
      400: ApiModel.postApiV1Semantic_layerResponse400,
      401: ApiModel.postApiV1Semantic_layerResponse401,
      422: ApiModel.postApiV1Semantic_layerResponse422,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'Create a semantic layer',
      operationId: 'postApiV1Semantic_layer',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/semantic_layer/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Semantic_layerConnectionsQuery,
    response: {
      200: t.Void(),
      401: ApiModel.getApiV1Semantic_layerConnectionsResponse401,
      403: ApiModel.getApiV1Semantic_layerConnectionsResponse403,
      500: ApiModel.getApiV1Semantic_layerConnectionsResponse500,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'List databases and semantic layers combined',
      operationId: 'getApiV1Semantic_layerConnections',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/semantic_layer/schema/configuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1Semantic_layerSchemaConfigurationBody,
    response: {
      200: t.Void(),
      400: ApiModel.postApiV1Semantic_layerSchemaConfigurationResponse400,
      401: ApiModel.postApiV1Semantic_layerSchemaConfigurationResponse401,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'Get configuration schema for a semantic layer type',
      operationId: 'postApiV1Semantic_layerSchemaConfiguration',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/semantic_layer/types', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: ApiModel.getApiV1Semantic_layerTypesResponse401 },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'List available semantic layer types',
      operationId: 'getApiV1Semantic_layerTypes',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/semantic_layer/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Semantic_layerByUuidParams,
    response: {
      200: t.Void(),
      401: ApiModel.getApiV1Semantic_layerByUuidResponse401,
      403: ApiModel.getApiV1Semantic_layerByUuidResponse403,
      404: ApiModel.getApiV1Semantic_layerByUuidResponse404,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'Get a semantic layer by UUID',
      operationId: 'getApiV1Semantic_layerByUuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/semantic_layer/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1Semantic_layerByUuidParams,
    body: ApiModel.putApiV1Semantic_layerByUuidBody,
    response: {
      200: t.Void(),
      400: ApiModel.putApiV1Semantic_layerByUuidResponse400,
      401: ApiModel.putApiV1Semantic_layerByUuidResponse401,
      403: ApiModel.putApiV1Semantic_layerByUuidResponse403,
      404: ApiModel.putApiV1Semantic_layerByUuidResponse404,
      422: ApiModel.putApiV1Semantic_layerByUuidResponse422,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'Update a semantic layer',
      operationId: 'putApiV1Semantic_layerByUuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/semantic_layer/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Semantic_layerByUuidParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteApiV1Semantic_layerByUuidResponse401,
      403: ApiModel.deleteApiV1Semantic_layerByUuidResponse403,
      404: ApiModel.deleteApiV1Semantic_layerByUuidResponse404,
      409: ApiModel.deleteApiV1Semantic_layerByUuidResponse409,
      422: ApiModel.deleteApiV1Semantic_layerByUuidResponse422,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'Delete a semantic layer',
      operationId: 'deleteApiV1Semantic_layerByUuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/semantic_layer/:uuid/clear_cache', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1Semantic_layerByUuidClear_cacheParams,
    body: ApiModel.postApiV1Semantic_layerByUuidClear_cacheBody,
    response: {
      200: t.Void(),
      400: ApiModel.postApiV1Semantic_layerByUuidClear_cacheResponse400,
      401: ApiModel.postApiV1Semantic_layerByUuidClear_cacheResponse401,
      403: ApiModel.postApiV1Semantic_layerByUuidClear_cacheResponse403,
      404: ApiModel.postApiV1Semantic_layerByUuidClear_cacheResponse404,
      422: ApiModel.postApiV1Semantic_layerByUuidClear_cacheResponse422,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: "Clear a semantic layer's cache",
      operationId: 'postApiV1Semantic_layerByUuidClear_cache',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/semantic_layer/:uuid/schema/runtime', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1Semantic_layerByUuidSchemaRuntimeParams,
    body: ApiModel.postApiV1Semantic_layerByUuidSchemaRuntimeBody,
    response: {
      200: t.Void(),
      401: ApiModel.postApiV1Semantic_layerByUuidSchemaRuntimeResponse401,
      403: ApiModel.postApiV1Semantic_layerByUuidSchemaRuntimeResponse403,
      404: ApiModel.postApiV1Semantic_layerByUuidSchemaRuntimeResponse404,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'Get runtime schema for a semantic layer',
      operationId: 'postApiV1Semantic_layerByUuidSchemaRuntime',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/semantic_layer/:uuid/views', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1Semantic_layerByUuidViewsParams,
    body: ApiModel.postApiV1Semantic_layerByUuidViewsBody,
    response: {
      200: t.Void(),
      401: ApiModel.postApiV1Semantic_layerByUuidViewsResponse401,
      403: ApiModel.postApiV1Semantic_layerByUuidViewsResponse403,
      404: ApiModel.postApiV1Semantic_layerByUuidViewsResponse404,
    },
    detail: {
      tags: ['Semantic Layers'],
      summary: 'List available views from a semantic layer',
      operationId: 'postApiV1Semantic_layerByUuidViews',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/semantic_view', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1Semantic_viewBody,
    response: {
      201: t.Void(),
      400: ApiModel.postApiV1Semantic_viewResponse400,
      401: ApiModel.postApiV1Semantic_viewResponse401,
      422: ApiModel.postApiV1Semantic_viewResponse422,
    },
    detail: {
      tags: ['SemanticViewRestApi'],
      summary: 'Create semantic views',
      operationId: 'postApiV1Semantic_view',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/semantic_view', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1Semantic_viewQuery,
    response: {
      200: ApiModel.deleteApiV1Semantic_viewResponse200,
      401: ApiModel.deleteApiV1Semantic_viewResponse401,
      403: ApiModel.deleteApiV1Semantic_viewResponse403,
      404: ApiModel.deleteApiV1Semantic_viewResponse404,
      409: ApiModel.deleteApiV1Semantic_viewResponse409,
      422: ApiModel.deleteApiV1Semantic_viewResponse422,
    },
    detail: {
      tags: ['SemanticViewRestApi'],
      summary: 'Bulk delete semantic views',
      operationId: 'deleteApiV1Semantic_view',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/semantic_view/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1Semantic_viewByPkParams,
    body: 'SemanticViewRestApiPut',
    response: {
      200: ApiModel.putApiV1Semantic_viewByPkResponse200,
      400: ApiModel.putApiV1Semantic_viewByPkResponse400,
      401: ApiModel.putApiV1Semantic_viewByPkResponse401,
      403: ApiModel.putApiV1Semantic_viewByPkResponse403,
      404: ApiModel.putApiV1Semantic_viewByPkResponse404,
      422: ApiModel.putApiV1Semantic_viewByPkResponse422,
      500: ApiModel.putApiV1Semantic_viewByPkResponse500,
    },
    detail: {
      tags: ['SemanticViewRestApi'],
      summary: 'Update a semantic view',
      operationId: 'putApiV1Semantic_viewByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/semantic_view/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Semantic_viewByPkParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteApiV1Semantic_viewByPkResponse401,
      403: ApiModel.deleteApiV1Semantic_viewByPkResponse403,
      404: ApiModel.deleteApiV1Semantic_viewByPkResponse404,
      409: ApiModel.deleteApiV1Semantic_viewByPkResponse409,
      422: ApiModel.deleteApiV1Semantic_viewByPkResponse422,
    },
    detail: {
      tags: ['SemanticViewRestApi'],
      summary: 'Delete a semantic view',
      operationId: 'deleteApiV1Semantic_viewByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/semantic_view/:pk/structure', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Semantic_viewByPkStructureParams,
    response: {
      200: t.Void(),
      401: ApiModel.getApiV1Semantic_viewByPkStructureResponse401,
      403: ApiModel.getApiV1Semantic_viewByPkStructureResponse403,
      404: ApiModel.getApiV1Semantic_viewByPkStructureResponse404,
      422: ApiModel.getApiV1Semantic_viewByPkStructureResponse422,
    },
    detail: {
      tags: ['SemanticViewRestApi'],
      summary: 'Get semantic view structure',
      operationId: 'getApiV1Semantic_viewByPkStructure',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/sqllab', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'SQLLabBootstrapSchema',
      400: ApiModel.getApiV1SqllabResponse400,
      401: ApiModel.getApiV1SqllabResponse401,
      403: ApiModel.getApiV1SqllabResponse403,
      500: ApiModel.getApiV1SqllabResponse500,
    },
    detail: {
      tags: ['SQL Lab'],
      summary: 'Get the bootstrap data for SqlLab page',
      description:
        "Assembles SQLLab bootstrap data (active_tab, databases, queries, tab_state_ids) in a single endpoint. The data can be assembled from the current user's id.",
      operationId: 'getApiV1Sqllab',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/sqllab/estimate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EstimateQueryCostSchema',
    response: {
      200: ApiModel.postApiV1SqllabEstimateResponse200,
      400: ApiModel.postApiV1SqllabEstimateResponse400,
      401: ApiModel.postApiV1SqllabEstimateResponse401,
      403: ApiModel.postApiV1SqllabEstimateResponse403,
      500: ApiModel.postApiV1SqllabEstimateResponse500,
    },
    detail: {
      tags: ['SQL Lab'],
      summary: 'Estimate the SQL query execution cost',
      operationId: 'postApiV1SqllabEstimate',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/sqllab/execute', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExecutePayloadSchema',
    response: {
      200: 'QueryExecutionResponseSchema',
      202: 'QueryExecutionResponseSchema',
      400: ApiModel.postApiV1SqllabExecuteResponse400,
      401: ApiModel.postApiV1SqllabExecuteResponse401,
      403: ApiModel.postApiV1SqllabExecuteResponse403,
      404: ApiModel.postApiV1SqllabExecuteResponse404,
      500: ApiModel.postApiV1SqllabExecuteResponse500,
    },
    detail: {
      tags: ['SQL Lab'],
      summary: 'Execute a SQL query',
      operationId: 'postApiV1SqllabExecute',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/sqllab/export/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SqllabExportByClient_idParams,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1SqllabExportByClient_idResponse400,
      401: ApiModel.getApiV1SqllabExportByClient_idResponse401,
      403: ApiModel.getApiV1SqllabExportByClient_idResponse403,
      404: ApiModel.getApiV1SqllabExportByClient_idResponse404,
      500: ApiModel.getApiV1SqllabExportByClient_idResponse500,
    },
    detail: {
      tags: ['SQL Lab'],
      summary: 'Export the SQL query results to a CSV',
      operationId: 'getApiV1SqllabExportByClient_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/sqllab/export_streaming', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1SqllabExport_streamingBody,
    response: {
      200: t.Void(),
      400: ApiModel.postApiV1SqllabExport_streamingResponse400,
      401: ApiModel.postApiV1SqllabExport_streamingResponse401,
      403: ApiModel.postApiV1SqllabExport_streamingResponse403,
      404: ApiModel.postApiV1SqllabExport_streamingResponse404,
      500: ApiModel.postApiV1SqllabExport_streamingResponse500,
    },
    detail: {
      tags: ['SQL Lab'],
      summary: 'Export SQL query results to CSV with streaming',
      operationId: 'postApiV1SqllabExport_streaming',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/sqllab/format_sql', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FormatQueryPayloadSchema',
    response: {
      200: ApiModel.postApiV1SqllabFormat_sqlResponse200,
      400: ApiModel.postApiV1SqllabFormat_sqlResponse400,
      401: ApiModel.postApiV1SqllabFormat_sqlResponse401,
      403: ApiModel.postApiV1SqllabFormat_sqlResponse403,
      500: ApiModel.postApiV1SqllabFormat_sqlResponse500,
    },
    detail: {
      tags: ['SQL Lab'],
      summary: 'Format SQL code',
      operationId: 'postApiV1SqllabFormat_sql',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/sqllab/permalink', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExplorePermalinkStateSchema',
    response: {
      201: ApiModel.postApiV1SqllabPermalinkResponse201,
      400: ApiModel.postApiV1SqllabPermalinkResponse400,
      401: ApiModel.postApiV1SqllabPermalinkResponse401,
      422: ApiModel.postApiV1SqllabPermalinkResponse422,
      500: ApiModel.postApiV1SqllabPermalinkResponse500,
    },
    detail: {
      tags: ['SQL Lab Permanent Link'],
      summary: 'Create a new permanent link',
      operationId: 'postApiV1SqllabPermalink',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/sqllab/permalink/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SqllabPermalinkByKeyParams,
    response: {
      200: ApiModel.getApiV1SqllabPermalinkByKeyResponse200,
      400: ApiModel.getApiV1SqllabPermalinkByKeyResponse400,
      401: ApiModel.getApiV1SqllabPermalinkByKeyResponse401,
      404: ApiModel.getApiV1SqllabPermalinkByKeyResponse404,
      422: ApiModel.getApiV1SqllabPermalinkByKeyResponse422,
      500: ApiModel.getApiV1SqllabPermalinkByKeyResponse500,
    },
    detail: {
      tags: ['SQL Lab Permanent Link'],
      summary: 'Get permanent link state for SQLLab editor.',
      operationId: 'getApiV1SqllabPermalinkByKey',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/sqllab/results', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SqllabResultsQuery,
    response: {
      200: 'QueryExecutionResponseSchema',
      400: ApiModel.getApiV1SqllabResultsResponse400,
      401: ApiModel.getApiV1SqllabResultsResponse401,
      403: ApiModel.getApiV1SqllabResultsResponse403,
      404: ApiModel.getApiV1SqllabResultsResponse404,
      410: ApiModel.getApiV1SqllabResultsResponse410,
      500: ApiModel.getApiV1SqllabResultsResponse500,
    },
    detail: {
      tags: ['SQL Lab'],
      summary: 'Get the result of a SQL query execution',
      operationId: 'getApiV1SqllabResults',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/tag', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TagQuery,
    response: {
      200: ApiModel.getApiV1TagResponse200,
      400: ApiModel.getApiV1TagResponse400,
      401: ApiModel.getApiV1TagResponse401,
      422: ApiModel.getApiV1TagResponse422,
      500: ApiModel.getApiV1TagResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get a list of tags',
      description:
        'Get a list of tags, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getApiV1Tag',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/tag', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagRestApiPost',
    response: {
      201: ApiModel.postApiV1TagResponse201,
      400: ApiModel.postApiV1TagResponse400,
      401: ApiModel.postApiV1TagResponse401,
      422: ApiModel.postApiV1TagResponse422,
      500: ApiModel.postApiV1TagResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Create a tag',
      description: 'Create a new Tag',
      operationId: 'postApiV1Tag',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/tag', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1TagQuery,
    response: {
      200: ApiModel.deleteApiV1TagResponse200,
      401: ApiModel.deleteApiV1TagResponse401,
      403: ApiModel.deleteApiV1TagResponse403,
      404: ApiModel.deleteApiV1TagResponse404,
      422: ApiModel.deleteApiV1TagResponse422,
      500: ApiModel.deleteApiV1TagResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Bulk delete tags',
      description: 'Bulk deletes tags. This will remove all tagged objects with this tag.',
      operationId: 'deleteApiV1Tag',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/tag/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Tag_infoQuery,
    response: {
      200: ApiModel.getApiV1Tag_infoResponse200,
      400: ApiModel.getApiV1Tag_infoResponse400,
      401: ApiModel.getApiV1Tag_infoResponse401,
      422: ApiModel.getApiV1Tag_infoResponse422,
      500: ApiModel.getApiV1Tag_infoResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get metadata information about tag API endpoints',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Tag_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/tag/bulk_create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagPostBulkSchema',
    response: {
      200: 'TagPostBulkResponseSchema',
      302: t.Void(),
      400: ApiModel.postApiV1TagBulk_createResponse400,
      401: ApiModel.postApiV1TagBulk_createResponse401,
      404: ApiModel.postApiV1TagBulk_createResponse404,
      500: ApiModel.postApiV1TagBulk_createResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Bulk create tags and tagged objects',
      operationId: 'postApiV1TagBulk_create',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/tag/favorite_status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TagFavorite_statusQuery,
    response: {
      200: 'GetFavStarIdsSchema',
      400: ApiModel.getApiV1TagFavorite_statusResponse400,
      401: ApiModel.getApiV1TagFavorite_statusResponse401,
      404: ApiModel.getApiV1TagFavorite_statusResponse404,
      500: ApiModel.getApiV1TagFavorite_statusResponse500,
    },
    detail: {
      tags: ['Tags'],
      description: 'Get favorited tags for current user',
      operationId: 'getApiV1TagFavorite_status',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/tag/get_objects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TagGet_objectsQuery,
    response: {
      200: ApiModel.getApiV1TagGet_objectsResponse200,
      302: t.Void(),
      400: ApiModel.getApiV1TagGet_objectsResponse400,
      401: ApiModel.getApiV1TagGet_objectsResponse401,
      404: ApiModel.getApiV1TagGet_objectsResponse404,
      500: ApiModel.getApiV1TagGet_objectsResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get all objects associated with a tag',
      description: 'Get all objects associated with a tag. If tagIds is set, tags will be ignored.',
      operationId: 'getApiV1TagGet_objects',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/tag/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TagRelatedByColumn_nameParams,
    query: ApiModel.getApiV1TagRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1TagRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1TagRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1TagRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1TagRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1TagRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get related fields data',
      operationId: 'getApiV1TagRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/tag/:object_type/:object_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1TagByObject_typeByObject_idParams,
    body: ApiModel.postApiV1TagByObject_typeByObject_idBody,
    response: {
      201: t.Void(),
      302: t.Void(),
      400: ApiModel.postApiV1TagByObject_typeByObject_idResponse400,
      401: ApiModel.postApiV1TagByObject_typeByObject_idResponse401,
      404: ApiModel.postApiV1TagByObject_typeByObject_idResponse404,
      500: ApiModel.postApiV1TagByObject_typeByObject_idResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Add tags to an object',
      description: 'Adds tags to an object. Creates new tags if they do not already exist.',
      operationId: 'postApiV1TagByObject_typeByObject_id',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/tag/:object_type/:object_id/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1TagByObject_typeByObject_idByTagParams,
    response: {
      200: ApiModel.deleteApiV1TagByObject_typeByObject_idByTagResponse200,
      401: ApiModel.deleteApiV1TagByObject_typeByObject_idByTagResponse401,
      403: ApiModel.deleteApiV1TagByObject_typeByObject_idByTagResponse403,
      404: ApiModel.deleteApiV1TagByObject_typeByObject_idByTagResponse404,
      422: ApiModel.deleteApiV1TagByObject_typeByObject_idByTagResponse422,
      500: ApiModel.deleteApiV1TagByObject_typeByObject_idByTagResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tagged object',
      operationId: 'deleteApiV1TagByObject_typeByObject_idByTag',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/tag/:object_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TagByObject_typeParams,
    query: ApiModel.getApiV1TagByObject_typeQuery,
    response: {
      200: ApiModel.getApiV1TagByObject_typeResponse200,
      400: ApiModel.getApiV1TagByObject_typeResponse400,
      401: ApiModel.getApiV1TagByObject_typeResponse401,
      404: ApiModel.getApiV1TagByObject_typeResponse404,
      422: ApiModel.getApiV1TagByObject_typeResponse422,
      500: ApiModel.getApiV1TagByObject_typeResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get a tag detail information',
      description: 'Get an item model',
      operationId: 'getApiV1TagByObject_type',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/tag/:object_type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1TagByObject_typeParams,
    body: 'TagRestApiPut',
    response: {
      200: ApiModel.putApiV1TagByObject_typeResponse200,
      400: ApiModel.putApiV1TagByObject_typeResponse400,
      401: ApiModel.putApiV1TagByObject_typeResponse401,
      403: ApiModel.putApiV1TagByObject_typeResponse403,
      404: ApiModel.putApiV1TagByObject_typeResponse404,
      422: ApiModel.putApiV1TagByObject_typeResponse422,
      500: ApiModel.putApiV1TagByObject_typeResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Update a tag',
      description: 'Changes a Tag.',
      operationId: 'putApiV1TagByObject_type',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/tag/:object_type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1TagByObject_typeParams,
    response: {
      200: ApiModel.deleteApiV1TagByObject_typeResponse200,
      401: ApiModel.deleteApiV1TagByObject_typeResponse401,
      403: ApiModel.deleteApiV1TagByObject_typeResponse403,
      404: ApiModel.deleteApiV1TagByObject_typeResponse404,
      422: ApiModel.deleteApiV1TagByObject_typeResponse422,
      500: ApiModel.deleteApiV1TagByObject_typeResponse500,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: 'Delete a Tag by id. This will remove all tagged objects with this tag.',
      operationId: 'deleteApiV1TagByObject_type',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/tag/:object_type/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1TagByObject_typeFavoritesParams,
    response: {
      200: ApiModel.postApiV1TagByObject_typeFavoritesResponse200,
      401: ApiModel.postApiV1TagByObject_typeFavoritesResponse401,
      404: ApiModel.postApiV1TagByObject_typeFavoritesResponse404,
      422: ApiModel.postApiV1TagByObject_typeFavoritesResponse422,
      500: ApiModel.postApiV1TagByObject_typeFavoritesResponse500,
    },
    detail: {
      tags: ['Tags'],
      description: 'Marks the tag as favorite for the current user',
      operationId: 'postApiV1TagByObject_typeFavorites',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/tag/:object_type/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1TagByObject_typeFavoritesParams,
    response: {
      200: ApiModel.deleteApiV1TagByObject_typeFavoritesResponse200,
      401: ApiModel.deleteApiV1TagByObject_typeFavoritesResponse401,
      404: ApiModel.deleteApiV1TagByObject_typeFavoritesResponse404,
      422: ApiModel.deleteApiV1TagByObject_typeFavoritesResponse422,
      500: ApiModel.deleteApiV1TagByObject_typeFavoritesResponse500,
    },
    detail: {
      tags: ['Tags'],
      description: 'Remove the tag from the user favorite list',
      operationId: 'deleteApiV1TagByObject_typeFavorites',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/theme', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ThemeQuery,
    response: {
      200: ApiModel.getApiV1ThemeResponse200,
      400: ApiModel.getApiV1ThemeResponse400,
      401: ApiModel.getApiV1ThemeResponse401,
      422: ApiModel.getApiV1ThemeResponse422,
      500: ApiModel.getApiV1ThemeResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Get a list of themes',
      description:
        'Gets a list of themes, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1Theme',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/theme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ThemeRestApiPost',
    response: {
      201: ApiModel.postApiV1ThemeResponse201,
      400: ApiModel.postApiV1ThemeResponse400,
      401: ApiModel.postApiV1ThemeResponse401,
      422: ApiModel.postApiV1ThemeResponse422,
      500: ApiModel.postApiV1ThemeResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Create a theme',
      operationId: 'postApiV1Theme',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/theme', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1ThemeQuery,
    response: {
      200: ApiModel.deleteApiV1ThemeResponse200,
      401: ApiModel.deleteApiV1ThemeResponse401,
      403: ApiModel.deleteApiV1ThemeResponse403,
      404: ApiModel.deleteApiV1ThemeResponse404,
      422: ApiModel.deleteApiV1ThemeResponse422,
      500: ApiModel.deleteApiV1ThemeResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Bulk delete themes',
      operationId: 'deleteApiV1Theme',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/theme/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Theme_infoQuery,
    response: {
      200: ApiModel.getApiV1Theme_infoResponse200,
      400: ApiModel.getApiV1Theme_infoResponse400,
      401: ApiModel.getApiV1Theme_infoResponse401,
      422: ApiModel.getApiV1Theme_infoResponse422,
      500: ApiModel.getApiV1Theme_infoResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Theme_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/theme/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ThemeExportQuery,
    response: {
      200: t.Void(),
      400: ApiModel.getApiV1ThemeExportResponse400,
      401: ApiModel.getApiV1ThemeExportResponse401,
      404: ApiModel.getApiV1ThemeExportResponse404,
      422: ApiModel.getApiV1ThemeExportResponse422,
      500: ApiModel.getApiV1ThemeExportResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Download multiple themes as YAML files',
      operationId: 'getApiV1ThemeExport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/theme/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ThemeImportBody,
    response: {
      200: ApiModel.postApiV1ThemeImportResponse200,
      400: ApiModel.postApiV1ThemeImportResponse400,
      401: ApiModel.postApiV1ThemeImportResponse401,
      422: ApiModel.postApiV1ThemeImportResponse422,
      500: ApiModel.postApiV1ThemeImportResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Import themes from a ZIP file',
      operationId: 'postApiV1ThemeImport',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/theme/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ThemeRelatedByColumn_nameParams,
    query: ApiModel.getApiV1ThemeRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1ThemeRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1ThemeRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1ThemeRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1ThemeRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1ThemeRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Get related fields data',
      operationId: 'getApiV1ThemeRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/theme/system', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1ThemeSystemResponse200,
      401: ApiModel.getApiV1ThemeSystemResponse401,
      403: ApiModel.getApiV1ThemeSystemResponse403,
      500: ApiModel.getApiV1ThemeSystemResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Get the resolved system default and dark themes',
      description:
        'Returns the same processed theme payload embedded in the page bootstrap: the resolved system default and dark themes, the default mode, and the UI theme administration flag. The client uses this to apply system theme changes live without a full page reload, keeping the result identical to what a reload would render.',
      operationId: 'getApiV1ThemeSystem',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/theme/unset_system_dark', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.deleteApiV1ThemeUnset_system_darkResponse200,
      401: ApiModel.deleteApiV1ThemeUnset_system_darkResponse401,
      403: ApiModel.deleteApiV1ThemeUnset_system_darkResponse403,
      500: ApiModel.deleteApiV1ThemeUnset_system_darkResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Clear the system dark theme',
      operationId: 'deleteApiV1ThemeUnset_system_dark',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/theme/unset_system_default', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.deleteApiV1ThemeUnset_system_defaultResponse200,
      401: ApiModel.deleteApiV1ThemeUnset_system_defaultResponse401,
      403: ApiModel.deleteApiV1ThemeUnset_system_defaultResponse403,
      500: ApiModel.deleteApiV1ThemeUnset_system_defaultResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Clear the system default theme',
      operationId: 'deleteApiV1ThemeUnset_system_default',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/theme/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ThemeByPkParams,
    query: ApiModel.getApiV1ThemeByPkQuery,
    response: {
      200: ApiModel.getApiV1ThemeByPkResponse200,
      400: ApiModel.getApiV1ThemeByPkResponse400,
      401: ApiModel.getApiV1ThemeByPkResponse401,
      404: ApiModel.getApiV1ThemeByPkResponse404,
      422: ApiModel.getApiV1ThemeByPkResponse422,
      500: ApiModel.getApiV1ThemeByPkResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Get a theme',
      description: 'Get an item model',
      operationId: 'getApiV1ThemeByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/theme/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ThemeByPkParams,
    body: 'ThemeRestApiPut',
    response: {
      200: ApiModel.putApiV1ThemeByPkResponse200,
      400: ApiModel.putApiV1ThemeByPkResponse400,
      401: ApiModel.putApiV1ThemeByPkResponse401,
      403: ApiModel.putApiV1ThemeByPkResponse403,
      404: ApiModel.putApiV1ThemeByPkResponse404,
      422: ApiModel.putApiV1ThemeByPkResponse422,
      500: ApiModel.putApiV1ThemeByPkResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Update a theme',
      operationId: 'putApiV1ThemeByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/theme/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ThemeByPkParams,
    response: {
      200: ApiModel.deleteApiV1ThemeByPkResponse200,
      401: ApiModel.deleteApiV1ThemeByPkResponse401,
      403: ApiModel.deleteApiV1ThemeByPkResponse403,
      404: ApiModel.deleteApiV1ThemeByPkResponse404,
      422: ApiModel.deleteApiV1ThemeByPkResponse422,
      500: ApiModel.deleteApiV1ThemeByPkResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Delete a theme',
      operationId: 'deleteApiV1ThemeByPk',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/theme/:pk/set_system_dark', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ThemeByPkSet_system_darkParams,
    response: {
      200: ApiModel.putApiV1ThemeByPkSet_system_darkResponse200,
      400: ApiModel.putApiV1ThemeByPkSet_system_darkResponse400,
      401: ApiModel.putApiV1ThemeByPkSet_system_darkResponse401,
      403: ApiModel.putApiV1ThemeByPkSet_system_darkResponse403,
      404: ApiModel.putApiV1ThemeByPkSet_system_darkResponse404,
      422: ApiModel.putApiV1ThemeByPkSet_system_darkResponse422,
      500: ApiModel.putApiV1ThemeByPkSet_system_darkResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Set a theme as the system dark theme',
      operationId: 'putApiV1ThemeByPkSet_system_dark',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/theme/:pk/set_system_default', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ThemeByPkSet_system_defaultParams,
    response: {
      200: ApiModel.putApiV1ThemeByPkSet_system_defaultResponse200,
      400: ApiModel.putApiV1ThemeByPkSet_system_defaultResponse400,
      401: ApiModel.putApiV1ThemeByPkSet_system_defaultResponse401,
      403: ApiModel.putApiV1ThemeByPkSet_system_defaultResponse403,
      404: ApiModel.putApiV1ThemeByPkSet_system_defaultResponse404,
      422: ApiModel.putApiV1ThemeByPkSet_system_defaultResponse422,
      500: ApiModel.putApiV1ThemeByPkSet_system_defaultResponse500,
    },
    detail: {
      tags: ['Themes'],
      summary: 'Set a theme as the system default theme',
      operationId: 'putApiV1ThemeByPkSet_system_default',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/user/:user_id/avatar.png', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1UserByUserIdAvatarPngParams,
    response: {
      301: t.Void(),
      401: ApiModel.getApiV1UserByUserIdAvatarPngResponse401,
      404: ApiModel.getApiV1UserByUserIdAvatarPngResponse404,
    },
    detail: {
      tags: ['User'],
      summary: 'Get the user avatar',
      description:
        'Gets the avatar URL for the user with the given ID, or returns a 401 error if the user is unauthenticated.',
      operationId: 'getApiV1UserByUser_idAvatar.png',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/widget', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1WidgetQuery,
    response: {
      200: ApiModel.getApiV1WidgetResponse200,
      400: ApiModel.getApiV1WidgetResponse400,
      401: ApiModel.getApiV1WidgetResponse401,
      422: ApiModel.getApiV1WidgetResponse422,
      500: ApiModel.getApiV1WidgetResponse500,
    },
    detail: {
      tags: ['Widgets'],
      summary: 'Get a list of widgets',
      description:
        'Gets a list of saved widgets, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getApiV1Widget',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/widget', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WidgetRestApiPost',
    response: {
      201: ApiModel.postApiV1WidgetResponse201,
      400: ApiModel.postApiV1WidgetResponse400,
      401: ApiModel.postApiV1WidgetResponse401,
      422: ApiModel.postApiV1WidgetResponse422,
    },
    detail: {
      tags: ['Widgets'],
      summary: 'Create a widget',
      operationId: 'postApiV1Widget',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/widget/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Widget_infoQuery,
    response: {
      200: ApiModel.getApiV1Widget_infoResponse200,
      400: ApiModel.getApiV1Widget_infoResponse400,
      401: ApiModel.getApiV1Widget_infoResponse401,
      422: ApiModel.getApiV1Widget_infoResponse422,
      500: ApiModel.getApiV1Widget_infoResponse500,
    },
    detail: {
      tags: ['Widgets'],
      summary: 'Get metadata information about this API resource',
      description: 'Get metadata information about this API resource',
      operationId: 'getApiV1Widget_info',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/widget/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1WidgetRelatedByColumn_nameParams,
    query: ApiModel.getApiV1WidgetRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ApiModel.getApiV1WidgetRelatedByColumn_nameResponse400,
      401: ApiModel.getApiV1WidgetRelatedByColumn_nameResponse401,
      403: ApiModel.getApiV1WidgetRelatedByColumn_nameResponse403,
      404: ApiModel.getApiV1WidgetRelatedByColumn_nameResponse404,
      500: ApiModel.getApiV1WidgetRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Widgets'],
      summary: 'Get related fields data',
      operationId: 'getApiV1WidgetRelatedByColumn_name',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/widget/:widget_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1WidgetByWidget_uuidParams,
    response: {
      200: ApiModel.getApiV1WidgetByWidget_uuidResponse200,
      401: ApiModel.getApiV1WidgetByWidget_uuidResponse401,
      404: ApiModel.getApiV1WidgetByWidget_uuidResponse404,
    },
    detail: {
      tags: ['Widgets'],
      summary: 'Get a widget',
      operationId: 'getApiV1WidgetByWidget_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .put('/api/v1/widget/:widget_uuid', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1WidgetByWidget_uuidParams,
    headers: ApiModel.putApiV1WidgetByWidget_uuidHeaders,
    body: 'WidgetRestApiPut',
    response: {
      200: ApiModel.putApiV1WidgetByWidget_uuidResponse200,
      400: ApiModel.putApiV1WidgetByWidget_uuidResponse400,
      401: ApiModel.putApiV1WidgetByWidget_uuidResponse401,
      403: ApiModel.putApiV1WidgetByWidget_uuidResponse403,
      404: ApiModel.putApiV1WidgetByWidget_uuidResponse404,
      409: t.Void(),
      422: ApiModel.putApiV1WidgetByWidget_uuidResponse422,
    },
    detail: {
      tags: ['Widgets'],
      summary: 'Update a widget',
      description:
        'Send the revision the change is based on in the If-Match header; a stale revision is rejected with 409 and the current revision.',
      operationId: 'putApiV1WidgetByWidget_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .delete('/api/v1/widget/:widget_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1WidgetByWidget_uuidParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteApiV1WidgetByWidget_uuidResponse401,
      403: ApiModel.deleteApiV1WidgetByWidget_uuidResponse403,
      404: ApiModel.deleteApiV1WidgetByWidget_uuidResponse404,
      422: ApiModel.deleteApiV1WidgetByWidget_uuidResponse422,
    },
    detail: {
      tags: ['Widgets'],
      summary: 'Delete a widget',
      operationId: 'deleteApiV1WidgetByWidget_uuid',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/widgets/type/:widget_type/control-schema', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1WidgetsTypeByWidget_typeControlSchemaParams,
    response: {
      200: ApiModel.getApiV1WidgetsTypeByWidget_typeControlSchemaResponse200,
      404: ApiModel.getApiV1WidgetsTypeByWidget_typeControlSchemaResponse404,
    },
    detail: {
      tags: ['Dashboard Controls (experimental)'],
      summary: 'Get the base control schema for a widget type',
      operationId: 'getApiV1WidgetsTypeByWidget_typeControlSchema',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/widgets/type/:widget_type/control-schema', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1WidgetsTypeByWidget_typeControlSchemaParams,
    body: ApiModel.postApiV1WidgetsTypeByWidget_typeControlSchemaBody,
    response: {
      200: ApiModel.postApiV1WidgetsTypeByWidget_typeControlSchemaResponse200,
      400: ApiModel.postApiV1WidgetsTypeByWidget_typeControlSchemaResponse400,
      404: ApiModel.postApiV1WidgetsTypeByWidget_typeControlSchemaResponse404,
    },
    detail: {
      tags: ['Dashboard Controls (experimental)'],
      summary: 'Get the enriched control schema (or requested subtrees)',
      operationId: 'postApiV1WidgetsTypeByWidget_typeControlSchema',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .post('/api/v1/widgets/type/:widget_type/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1WidgetsTypeByWidget_typeValidateParams,
    body: ApiModel.postApiV1WidgetsTypeByWidget_typeValidateBody,
    response: {
      200: ApiModel.postApiV1WidgetsTypeByWidget_typeValidateResponse200,
      400: ApiModel.postApiV1WidgetsTypeByWidget_typeValidateResponse400,
      404: ApiModel.postApiV1WidgetsTypeByWidget_typeValidateResponse404,
    },
    detail: {
      tags: ['Dashboard Controls (experimental)'],
      summary: 'Validate control values for a widget type',
      operationId: 'postApiV1WidgetsTypeByWidget_typeValidate',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
  .get('/api/v1/widgets/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1WidgetsTypesResponse200,
      401: ApiModel.getApiV1WidgetsTypesResponse401,
    },
    detail: {
      tags: ['Dashboard Controls (experimental)'],
      summary: 'List widget types that have a schema-driven control panel',
      operationId: 'getApiV1WidgetsTypes',
      security: [{ jwt: [] }, { api_key: [] }],
    },
  })
