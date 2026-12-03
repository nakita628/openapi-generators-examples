import { Hono } from 'hono'
import {
  getApiV1AdvancedDataTypeConvertHandler,
  getApiV1AdvancedDataTypeTypesHandler,
  getApiV1AnnotationLayerIndexHandler,
  postApiV1AnnotationLayerIndexHandler,
  deleteApiV1AnnotationLayerIndexHandler,
  getApiV1AnnotationLayerInfoHandler,
  getApiV1AnnotationLayerRelatedColumnNameHandler,
  getApiV1AnnotationLayerPkHandler,
  putApiV1AnnotationLayerPkHandler,
  deleteApiV1AnnotationLayerPkHandler,
  getApiV1AnnotationLayerPkAnnotationIndexHandler,
  postApiV1AnnotationLayerPkAnnotationIndexHandler,
  deleteApiV1AnnotationLayerPkAnnotationIndexHandler,
  getApiV1AnnotationLayerPkAnnotationAnnotationIdHandler,
  putApiV1AnnotationLayerPkAnnotationAnnotationIdHandler,
  deleteApiV1AnnotationLayerPkAnnotationAnnotationIdHandler,
  getApiV1AssetsExportIndexHandler,
  postApiV1AssetsImportIndexHandler,
  getApiV1AvailableDomainsIndexHandler,
  postApiV1CachekeyInvalidateHandler,
  getApiV1CanvasIndexHandler,
  postApiV1CanvasIndexHandler,
  deleteApiV1CanvasIndexHandler,
  getApiV1CanvasInfoHandler,
  getApiV1CanvasDraftHandler,
  deleteApiV1CanvasDraftHandler,
  patchApiV1CanvasDraftHandler,
  postApiV1CanvasDraftCommitHandler,
  postApiV1CanvasDraftRedoHandler,
  postApiV1CanvasDraftUndoHandler,
  getApiV1CanvasRelatedColumnNameHandler,
  getApiV1CanvasSchemaHandler,
  getApiV1CanvasIdOrUuidDefinitionHandler,
  getApiV1CanvasIdOrUuidDefinitionChangesHandler,
  postApiV1CanvasIdOrUuidDraftHandler,
  postApiV1CanvasIdOrUuidPlacementPlacementIdDataHandler,
  getApiV1CanvasPkHandler,
  putApiV1CanvasPkHandler,
  deleteApiV1CanvasPkHandler,
  getApiV1CanvasUuidStrVersionsIndexHandler,
  getApiV1CanvasUuidStrVersionsVersionUuidStrIndexHandler,
  postApiV1CanvasUuidStrVersionsVersionUuidStrRestoreHandler,
  getApiV1ChartIndexHandler,
  postApiV1ChartIndexHandler,
  deleteApiV1ChartIndexHandler,
  getApiV1ChartInfoHandler,
  postApiV1ChartDataHandler,
  postApiV1ChartDataStopHandler,
  getApiV1ChartExportIndexHandler,
  getApiV1ChartFavoriteStatusIndexHandler,
  postApiV1ChartImportIndexHandler,
  getApiV1ChartRelatedColumnNameHandler,
  putApiV1ChartWarmUpCacheHandler,
  getApiV1ChartIdOrUuidHandler,
  putApiV1ChartPkHandler,
  deleteApiV1ChartPkHandler,
  getApiV1ChartPkCacheScreenshotIndexHandler,
  getApiV1ChartPkDataIndexHandler,
  getApiV1ChartPkDeckLayersIndexHandler,
  postApiV1ChartPkFavoritesIndexHandler,
  deleteApiV1ChartPkFavoritesIndexHandler,
  getApiV1ChartPkScreenshotDigestIndexHandler,
  getApiV1ChartPkThumbnailDigestIndexHandler,
  getApiV1ChartUuidStrActivityIndexHandler,
  getApiV1ChartUuidStrVersionsIndexHandler,
  getApiV1ChartUuidStrVersionsVersionUuidStrIndexHandler,
  postApiV1ChartUuidStrVersionsVersionUuidStrRestoreHandler,
  postApiV1ChartUuidPurgeHandler,
  postApiV1ChartUuidRestoreHandler,
  getApiV1CssTemplateIndexHandler,
  postApiV1CssTemplateIndexHandler,
  deleteApiV1CssTemplateIndexHandler,
  getApiV1CssTemplateInfoHandler,
  getApiV1CssTemplateRelatedColumnNameHandler,
  getApiV1CssTemplatePkHandler,
  putApiV1CssTemplatePkHandler,
  deleteApiV1CssTemplatePkHandler,
  getApiV1DashboardIndexHandler,
  postApiV1DashboardIndexHandler,
  deleteApiV1DashboardIndexHandler,
  getApiV1DashboardInfoHandler,
  getApiV1DashboardExportIndexHandler,
  getApiV1DashboardExportXlsxDownloadJobIdIndexHandler,
  getApiV1DashboardExportXlsxStatusJobIdIndexHandler,
  getApiV1DashboardFavoriteStatusIndexHandler,
  postApiV1DashboardImportIndexHandler,
  getApiV1DashboardPermalinkKeyHandler,
  getApiV1DashboardRelatedColumnNameHandler,
  getApiV1DashboardIdOrSlugHandler,
  getApiV1DashboardIdOrSlugChartsHandler,
  postApiV1DashboardIdOrSlugCopyIndexHandler,
  getApiV1DashboardIdOrSlugDatasetsHandler,
  getApiV1DashboardIdOrSlugEmbeddedHandler,
  putApiV1DashboardIdOrSlugEmbeddedHandler,
  postApiV1DashboardIdOrSlugEmbeddedHandler,
  deleteApiV1DashboardIdOrSlugEmbeddedHandler,
  getApiV1DashboardIdOrSlugTabsHandler,
  putApiV1DashboardPkHandler,
  deleteApiV1DashboardPkHandler,
  postApiV1DashboardPkCacheDashboardScreenshotIndexHandler,
  putApiV1DashboardPkChartCustomizationsHandler,
  putApiV1DashboardPkColorsHandler,
  getApiV1DashboardPkExportAsExampleIndexHandler,
  postApiV1DashboardPkExportXlsxIndexHandler,
  postApiV1DashboardPkFavoritesIndexHandler,
  deleteApiV1DashboardPkFavoritesIndexHandler,
  postApiV1DashboardPkFilterStateHandler,
  getApiV1DashboardPkFilterStateKeyHandler,
  putApiV1DashboardPkFilterStateKeyHandler,
  deleteApiV1DashboardPkFilterStateKeyHandler,
  putApiV1DashboardPkFiltersHandler,
  postApiV1DashboardPkPermalinkHandler,
  getApiV1DashboardPkScreenshotDigestIndexHandler,
  getApiV1DashboardPkThumbnailDigestIndexHandler,
  getApiV1DashboardUuidStrActivityIndexHandler,
  getApiV1DashboardUuidStrVersionsIndexHandler,
  getApiV1DashboardUuidStrVersionsVersionUuidStrIndexHandler,
  postApiV1DashboardUuidStrVersionsVersionUuidStrRestoreHandler,
  postApiV1DashboardUuidPurgeHandler,
  postApiV1DashboardUuidRestoreHandler,
  getApiV1DatabaseIndexHandler,
  postApiV1DatabaseIndexHandler,
  getApiV1DatabaseInfoHandler,
  getApiV1DatabaseAvailableIndexHandler,
  getApiV1DatabaseExportIndexHandler,
  postApiV1DatabaseImportIndexHandler,
  getApiV1DatabaseOauth2IndexHandler,
  getApiV1DatabaseRelatedColumnNameHandler,
  postApiV1DatabaseTestConnectionIndexHandler,
  postApiV1DatabaseUploadMetadataIndexHandler,
  postApiV1DatabaseValidateParametersIndexHandler,
  getApiV1DatabasePkHandler,
  putApiV1DatabasePkHandler,
  deleteApiV1DatabasePkHandler,
  getApiV1DatabasePkCatalogsIndexHandler,
  getApiV1DatabasePkConnectionHandler,
  getApiV1DatabasePkEncryptedExtraHintsIndexHandler,
  getApiV1DatabasePkFunctionNamesIndexHandler,
  getApiV1DatabasePkOauth2TokensIndexHandler,
  postApiV1DatabasePkOauth2TokensAllIndexHandler,
  postApiV1DatabasePkOauth2TokensDeleteIndexHandler,
  getApiV1DatabasePkRelatedObjectsIndexHandler,
  getApiV1DatabasePkSchemasIndexHandler,
  getApiV1DatabasePkSchemasAccessForFileUploadIndexHandler,
  getApiV1DatabasePkSelectStarTableNameIndexHandler,
  getApiV1DatabasePkSelectStarTableNameSchemaNameIndexHandler,
  postApiV1DatabasePkSyncPermissionsIndexHandler,
  getApiV1DatabasePkTableTableNameSchemaNameIndexHandler,
  getApiV1DatabasePkTableExtraTableNameSchemaNameIndexHandler,
  getApiV1DatabasePkTableMetadataIndexHandler,
  getApiV1DatabasePkTableMetadataExtraIndexHandler,
  getApiV1DatabasePkTablesIndexHandler,
  postApiV1DatabasePkUploadIndexHandler,
  postApiV1DatabasePkValidateSqlIndexHandler,
  getApiV1DatasetIndexHandler,
  postApiV1DatasetIndexHandler,
  deleteApiV1DatasetIndexHandler,
  getApiV1DatasetInfoHandler,
  getApiV1DatasetDistinctColumnNameHandler,
  postApiV1DatasetDuplicateHandler,
  getApiV1DatasetExportIndexHandler,
  postApiV1DatasetGetOrCreateIndexHandler,
  postApiV1DatasetImportIndexHandler,
  getApiV1DatasetRelatedColumnNameHandler,
  getApiV1DatasetRelatedObjectsIndexHandler,
  putApiV1DatasetWarmUpCacheHandler,
  getApiV1DatasetIdOrUuidHandler,
  getApiV1DatasetIdOrUuidRelatedObjectsHandler,
  putApiV1DatasetPkHandler,
  deleteApiV1DatasetPkHandler,
  deleteApiV1DatasetPkColumnColumnIdHandler,
  getApiV1DatasetPkDrillInfoIndexHandler,
  deleteApiV1DatasetPkMetricMetricIdHandler,
  postApiV1DatasetPkPartitionMappingPreviewIndexHandler,
  putApiV1DatasetPkRefreshHandler,
  getApiV1DatasetUuidStrActivityIndexHandler,
  getApiV1DatasetUuidStrVersionsIndexHandler,
  getApiV1DatasetUuidStrVersionsVersionUuidStrIndexHandler,
  postApiV1DatasetUuidStrVersionsVersionUuidStrRestoreHandler,
  postApiV1DatasetUuidPurgeHandler,
  getApiV1DatasetUuidPurgeImpactHandler,
  postApiV1DatasetUuidRestoreHandler,
  getApiV1DatasourceIndexHandler,
  getApiV1DatasourceDatasourceTypeDatasourceIdHandler,
  getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexHandler,
  postApiV1DatasourceDatasourceTypeDatasourceIdCompatibleHandler,
  postApiV1DatasourceDatasourceTypeDatasourceIdQueryHandler,
  postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexHandler,
  getApiV1EmbeddedDashboardUuidHandler,
  getApiV1ExploreIndexHandler,
  postApiV1ExploreFormDataHandler,
  getApiV1ExploreFormDataKeyHandler,
  putApiV1ExploreFormDataKeyHandler,
  deleteApiV1ExploreFormDataKeyHandler,
  postApiV1ExplorePermalinkHandler,
  getApiV1ExplorePermalinkKeyHandler,
  getApiV1LogIndexHandler,
  postApiV1LogIndexHandler,
  getApiV1LogRecentActivityIndexHandler,
  getApiV1LogPkHandler,
  getApiV1MeIndexHandler,
  putApiV1MeIndexHandler,
  getApiV1MeApiKeyScopesIndexHandler,
  getApiV1MeRolesIndexHandler,
  getApiV1MenuIndexHandler,
  getApiV1QueryIndexHandler,
  getApiV1QueryDistinctColumnNameHandler,
  getApiV1QueryRelatedColumnNameHandler,
  postApiV1QueryStopHandler,
  getApiV1QueryUpdatedSinceHandler,
  getApiV1QueryPkHandler,
  getApiV1ReportIndexHandler,
  postApiV1ReportIndexHandler,
  deleteApiV1ReportIndexHandler,
  getApiV1ReportInfoHandler,
  getApiV1ReportConfigurationIndexHandler,
  putApiV1ReportConfigurationIndexHandler,
  getApiV1ReportRelatedColumnNameHandler,
  getApiV1ReportSlackChannelsIndexHandler,
  postApiV1ReportSubscribeHandler,
  getApiV1ReportTeamsDestinationsIndexHandler,
  getApiV1ReportPkHandler,
  putApiV1ReportPkHandler,
  deleteApiV1ReportPkHandler,
  postApiV1ReportPkExecuteHandler,
  getApiV1ReportPkLogIndexHandler,
  getApiV1ReportPkLogLogIdHandler,
  getApiV1RowlevelsecurityIndexHandler,
  postApiV1RowlevelsecurityIndexHandler,
  deleteApiV1RowlevelsecurityIndexHandler,
  getApiV1RowlevelsecurityInfoHandler,
  getApiV1RowlevelsecurityRelatedColumnNameHandler,
  getApiV1RowlevelsecurityPkHandler,
  putApiV1RowlevelsecurityPkHandler,
  deleteApiV1RowlevelsecurityPkHandler,
  getApiV1SavedQueryIndexHandler,
  postApiV1SavedQueryIndexHandler,
  deleteApiV1SavedQueryIndexHandler,
  getApiV1SavedQueryInfoHandler,
  getApiV1SavedQueryDistinctColumnNameHandler,
  getApiV1SavedQueryExportIndexHandler,
  postApiV1SavedQueryImportIndexHandler,
  getApiV1SavedQueryRelatedColumnNameHandler,
  getApiV1SavedQueryPkHandler,
  putApiV1SavedQueryPkHandler,
  deleteApiV1SavedQueryPkHandler,
  getApiV1SecurityCsrfTokenIndexHandler,
  getApiV1SecurityGroupsIndexHandler,
  postApiV1SecurityGroupsIndexHandler,
  getApiV1SecurityGroupsInfoHandler,
  getApiV1SecurityGroupsPkHandler,
  putApiV1SecurityGroupsPkHandler,
  deleteApiV1SecurityGroupsPkHandler,
  postApiV1SecurityGuestTokenIndexHandler,
  postApiV1SecurityLoginHandler,
  postApiV1SecurityPasswordRecoveryIndexHandler,
  postApiV1SecurityPasswordRecoveryResetIndexHandler,
  getApiV1SecurityPermissionsResourcesIndexHandler,
  postApiV1SecurityPermissionsResourcesIndexHandler,
  getApiV1SecurityPermissionsResourcesInfoHandler,
  getApiV1SecurityPermissionsResourcesPkHandler,
  putApiV1SecurityPermissionsResourcesPkHandler,
  deleteApiV1SecurityPermissionsResourcesPkHandler,
  getApiV1SecurityPermissionsIndexHandler,
  getApiV1SecurityPermissionsInfoHandler,
  getApiV1SecurityPermissionsPkHandler,
  postApiV1SecurityRefreshHandler,
  getApiV1SecurityResourcesIndexHandler,
  postApiV1SecurityResourcesIndexHandler,
  getApiV1SecurityResourcesInfoHandler,
  getApiV1SecurityResourcesPkHandler,
  putApiV1SecurityResourcesPkHandler,
  deleteApiV1SecurityResourcesPkHandler,
  getApiV1SecurityRolesIndexHandler,
  postApiV1SecurityRolesIndexHandler,
  getApiV1SecurityRolesInfoHandler,
  getApiV1SecurityRolesSearchIndexHandler,
  getApiV1SecurityRolesPkHandler,
  putApiV1SecurityRolesPkHandler,
  deleteApiV1SecurityRolesPkHandler,
  putApiV1SecurityRolesRoleIdGroupsHandler,
  postApiV1SecurityRolesRoleIdPermissionsHandler,
  getApiV1SecurityRolesRoleIdPermissionsIndexHandler,
  putApiV1SecurityRolesRoleIdUsersHandler,
  getApiV1SecuritySubjectIndexHandler,
  getApiV1SecuritySubjectInfoHandler,
  getApiV1SecuritySubjectPkHandler,
  getApiV1SecurityUserRegistrationsIndexHandler,
  getApiV1SecurityUserRegistrationsInfoHandler,
  getApiV1SecurityUserRegistrationsPkHandler,
  deleteApiV1SecurityUserRegistrationsPkHandler,
  getApiV1SecurityUsersIndexHandler,
  postApiV1SecurityUsersIndexHandler,
  getApiV1SecurityUsersInfoHandler,
  getApiV1SecurityUsersPkHandler,
  putApiV1SecurityUsersPkHandler,
  deleteApiV1SecurityUsersPkHandler,
  deleteApiV1SecurityUsersPkSessionsHandler,
  getApiV1SemanticLayerIndexHandler,
  postApiV1SemanticLayerIndexHandler,
  getApiV1SemanticLayerConnectionsIndexHandler,
  postApiV1SemanticLayerSchemaConfigurationHandler,
  getApiV1SemanticLayerTypesHandler,
  getApiV1SemanticLayerUuidHandler,
  putApiV1SemanticLayerUuidHandler,
  deleteApiV1SemanticLayerUuidHandler,
  postApiV1SemanticLayerUuidClearCacheHandler,
  postApiV1SemanticLayerUuidSchemaRuntimeHandler,
  postApiV1SemanticLayerUuidViewsHandler,
  postApiV1SemanticViewIndexHandler,
  deleteApiV1SemanticViewIndexHandler,
  putApiV1SemanticViewPkHandler,
  deleteApiV1SemanticViewPkHandler,
  getApiV1SemanticViewPkStructureHandler,
  getApiV1SqllabIndexHandler,
  postApiV1SqllabEstimateIndexHandler,
  postApiV1SqllabExecuteIndexHandler,
  getApiV1SqllabExportClientIdIndexHandler,
  postApiV1SqllabExportStreamingIndexHandler,
  postApiV1SqllabFormatSqlIndexHandler,
  postApiV1SqllabPermalinkHandler,
  getApiV1SqllabPermalinkKeyHandler,
  getApiV1SqllabResultsIndexHandler,
  getApiV1TagIndexHandler,
  postApiV1TagIndexHandler,
  deleteApiV1TagIndexHandler,
  getApiV1TagInfoHandler,
  postApiV1TagBulkCreateHandler,
  getApiV1TagFavoriteStatusIndexHandler,
  getApiV1TagGetObjectsIndexHandler,
  getApiV1TagRelatedColumnNameHandler,
  postApiV1TagObjectTypeObjectIdIndexHandler,
  deleteApiV1TagObjectTypeObjectIdTagIndexHandler,
  getApiV1TagPkHandler,
  putApiV1TagPkHandler,
  deleteApiV1TagPkHandler,
  postApiV1TagPkFavoritesIndexHandler,
  deleteApiV1TagPkFavoritesIndexHandler,
  getApiV1ThemeIndexHandler,
  postApiV1ThemeIndexHandler,
  deleteApiV1ThemeIndexHandler,
  getApiV1ThemeInfoHandler,
  getApiV1ThemeExportIndexHandler,
  postApiV1ThemeImportIndexHandler,
  getApiV1ThemeRelatedColumnNameHandler,
  getApiV1ThemeSystemHandler,
  deleteApiV1ThemeUnsetSystemDarkHandler,
  deleteApiV1ThemeUnsetSystemDefaultHandler,
  getApiV1ThemePkHandler,
  putApiV1ThemePkHandler,
  deleteApiV1ThemePkHandler,
  putApiV1ThemePkSetSystemDarkHandler,
  putApiV1ThemePkSetSystemDefaultHandler,
  getApiV1UserUserIdAvatarPngHandler,
  getApiV1WidgetIndexHandler,
  postApiV1WidgetIndexHandler,
  getApiV1WidgetInfoHandler,
  getApiV1WidgetRelatedColumnNameHandler,
  getApiV1WidgetWidgetUuidHandler,
  putApiV1WidgetWidgetUuidHandler,
  deleteApiV1WidgetWidgetUuidHandler,
  getApiV1WidgetsTypeWidgetTypeControlSchemaHandler,
  postApiV1WidgetsTypeWidgetTypeControlSchemaHandler,
  postApiV1WidgetsTypeWidgetTypeValidateHandler,
  getApiV1WidgetsTypesHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/advanced_data_type/convert',
    getApiV1AdvancedDataTypeConvertHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/advanced_data_type/types',
    getApiV1AdvancedDataTypeTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/annotation_layer/',
    getApiV1AnnotationLayerIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/annotation_layer/',
    postApiV1AnnotationLayerIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/annotation_layer/',
    deleteApiV1AnnotationLayerIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/annotation_layer/_info',
    getApiV1AnnotationLayerInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/annotation_layer/related/:column_name',
    getApiV1AnnotationLayerRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/annotation_layer/:pk',
    getApiV1AnnotationLayerPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/annotation_layer/:pk',
    putApiV1AnnotationLayerPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/annotation_layer/:pk',
    deleteApiV1AnnotationLayerPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/annotation_layer/:pk/annotation/',
    getApiV1AnnotationLayerPkAnnotationIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/annotation_layer/:pk/annotation/',
    postApiV1AnnotationLayerPkAnnotationIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/annotation_layer/:pk/annotation/',
    deleteApiV1AnnotationLayerPkAnnotationIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    getApiV1AnnotationLayerPkAnnotationAnnotationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    putApiV1AnnotationLayerPkAnnotationAnnotationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    deleteApiV1AnnotationLayerPkAnnotationAnnotationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/assets/export/',
    getApiV1AssetsExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/assets/import/',
    postApiV1AssetsImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/available_domains/',
    getApiV1AvailableDomainsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/cachekey/invalidate',
    postApiV1CachekeyInvalidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/',
    getApiV1CanvasIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/canvas/',
    postApiV1CanvasIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/canvas/',
    deleteApiV1CanvasIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/_info',
    getApiV1CanvasInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/draft',
    getApiV1CanvasDraftHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/canvas/draft',
    deleteApiV1CanvasDraftHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/canvas/draft',
    patchApiV1CanvasDraftHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/canvas/draft/commit',
    postApiV1CanvasDraftCommitHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/canvas/draft/redo',
    postApiV1CanvasDraftRedoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/canvas/draft/undo',
    postApiV1CanvasDraftUndoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/related/:column_name',
    getApiV1CanvasRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/schema',
    getApiV1CanvasSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/:id_or_uuid/definition',
    getApiV1CanvasIdOrUuidDefinitionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/:id_or_uuid/definition/changes',
    getApiV1CanvasIdOrUuidDefinitionChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/canvas/:id_or_uuid/draft',
    postApiV1CanvasIdOrUuidDraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/canvas/:id_or_uuid/placement/:placement_id/data',
    postApiV1CanvasIdOrUuidPlacementPlacementIdDataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/:pk',
    getApiV1CanvasPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/canvas/:pk',
    putApiV1CanvasPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/canvas/:pk',
    deleteApiV1CanvasPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/:uuid_str/versions/',
    getApiV1CanvasUuidStrVersionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canvas/:uuid_str/versions/:version_uuid_str/',
    getApiV1CanvasUuidStrVersionsVersionUuidStrIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/canvas/:uuid_str/versions/:version_uuid_str/restore',
    postApiV1CanvasUuidStrVersionsVersionUuidStrRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/',
    getApiV1ChartIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chart/',
    postApiV1ChartIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/chart/',
    deleteApiV1ChartIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/_info',
    getApiV1ChartInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chart/data',
    postApiV1ChartDataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chart/data/stop',
    postApiV1ChartDataStopHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/export/',
    getApiV1ChartExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/favorite_status/',
    getApiV1ChartFavoriteStatusIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chart/import/',
    postApiV1ChartImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/related/:column_name',
    getApiV1ChartRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/chart/warm_up_cache',
    putApiV1ChartWarmUpCacheHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:id_or_uuid',
    getApiV1ChartIdOrUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/chart/:pk',
    putApiV1ChartPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/chart/:pk',
    deleteApiV1ChartPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:pk/cache_screenshot/',
    getApiV1ChartPkCacheScreenshotIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:pk/data/',
    getApiV1ChartPkDataIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:pk/deck_layers/',
    getApiV1ChartPkDeckLayersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chart/:pk/favorites/',
    postApiV1ChartPkFavoritesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/chart/:pk/favorites/',
    deleteApiV1ChartPkFavoritesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:pk/screenshot/:digest/',
    getApiV1ChartPkScreenshotDigestIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:pk/thumbnail/:digest/',
    getApiV1ChartPkThumbnailDigestIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:uuid_str/activity/',
    getApiV1ChartUuidStrActivityIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:uuid_str/versions/',
    getApiV1ChartUuidStrVersionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart/:uuid_str/versions/:version_uuid_str/',
    getApiV1ChartUuidStrVersionsVersionUuidStrIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chart/:uuid_str/versions/:version_uuid_str/restore',
    postApiV1ChartUuidStrVersionsVersionUuidStrRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chart/:uuid/purge',
    postApiV1ChartUuidPurgeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chart/:uuid/restore',
    postApiV1ChartUuidRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/css_template/',
    getApiV1CssTemplateIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/css_template/',
    postApiV1CssTemplateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/css_template/',
    deleteApiV1CssTemplateIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/css_template/_info',
    getApiV1CssTemplateInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/css_template/related/:column_name',
    getApiV1CssTemplateRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/css_template/:pk',
    getApiV1CssTemplatePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/css_template/:pk',
    putApiV1CssTemplatePkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/css_template/:pk',
    deleteApiV1CssTemplatePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/',
    getApiV1DashboardIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/',
    postApiV1DashboardIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dashboard/',
    deleteApiV1DashboardIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/_info',
    getApiV1DashboardInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/export/',
    getApiV1DashboardExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/export_xlsx/download/:job_id/',
    getApiV1DashboardExportXlsxDownloadJobIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/export_xlsx/status/:job_id/',
    getApiV1DashboardExportXlsxStatusJobIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/favorite_status/',
    getApiV1DashboardFavoriteStatusIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/import/',
    postApiV1DashboardImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/permalink/:key',
    getApiV1DashboardPermalinkKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/related/:column_name',
    getApiV1DashboardRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:id_or_slug',
    getApiV1DashboardIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/charts',
    getApiV1DashboardIdOrSlugChartsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:id_or_slug/copy/',
    postApiV1DashboardIdOrSlugCopyIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/datasets',
    getApiV1DashboardIdOrSlugDatasetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/embedded',
    getApiV1DashboardIdOrSlugEmbeddedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dashboard/:id_or_slug/embedded',
    putApiV1DashboardIdOrSlugEmbeddedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:id_or_slug/embedded',
    postApiV1DashboardIdOrSlugEmbeddedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dashboard/:id_or_slug/embedded',
    deleteApiV1DashboardIdOrSlugEmbeddedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/tabs',
    getApiV1DashboardIdOrSlugTabsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dashboard/:pk',
    putApiV1DashboardPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dashboard/:pk',
    deleteApiV1DashboardPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:pk/cache_dashboard_screenshot/',
    postApiV1DashboardPkCacheDashboardScreenshotIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dashboard/:pk/chart_customizations',
    putApiV1DashboardPkChartCustomizationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dashboard/:pk/colors',
    putApiV1DashboardPkColorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:pk/export_as_example/',
    getApiV1DashboardPkExportAsExampleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:pk/export_xlsx/',
    postApiV1DashboardPkExportXlsxIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:pk/favorites/',
    postApiV1DashboardPkFavoritesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dashboard/:pk/favorites/',
    deleteApiV1DashboardPkFavoritesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:pk/filter_state',
    postApiV1DashboardPkFilterStateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:pk/filter_state/:key',
    getApiV1DashboardPkFilterStateKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dashboard/:pk/filter_state/:key',
    putApiV1DashboardPkFilterStateKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dashboard/:pk/filter_state/:key',
    deleteApiV1DashboardPkFilterStateKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dashboard/:pk/filters',
    putApiV1DashboardPkFiltersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:pk/permalink',
    postApiV1DashboardPkPermalinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:pk/screenshot/:digest/',
    getApiV1DashboardPkScreenshotDigestIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:pk/thumbnail/:digest/',
    getApiV1DashboardPkThumbnailDigestIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:uuid_str/activity/',
    getApiV1DashboardUuidStrActivityIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:uuid_str/versions/',
    getApiV1DashboardUuidStrVersionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dashboard/:uuid_str/versions/:version_uuid_str/',
    getApiV1DashboardUuidStrVersionsVersionUuidStrIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:uuid_str/versions/:version_uuid_str/restore',
    postApiV1DashboardUuidStrVersionsVersionUuidStrRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:uuid/purge',
    postApiV1DashboardUuidPurgeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dashboard/:uuid/restore',
    postApiV1DashboardUuidRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/',
    getApiV1DatabaseIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/',
    postApiV1DatabaseIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/_info',
    getApiV1DatabaseInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/available/',
    getApiV1DatabaseAvailableIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/export/',
    getApiV1DatabaseExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/import/',
    postApiV1DatabaseImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/oauth2/',
    getApiV1DatabaseOauth2IndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/related/:column_name',
    getApiV1DatabaseRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/test_connection/',
    postApiV1DatabaseTestConnectionIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/upload_metadata/',
    postApiV1DatabaseUploadMetadataIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/validate_parameters/',
    postApiV1DatabaseValidateParametersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk',
    getApiV1DatabasePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/database/:pk',
    putApiV1DatabasePkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/database/:pk',
    deleteApiV1DatabasePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/catalogs/',
    getApiV1DatabasePkCatalogsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/connection',
    getApiV1DatabasePkConnectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/encrypted_extra_hints/',
    getApiV1DatabasePkEncryptedExtraHintsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/function_names/',
    getApiV1DatabasePkFunctionNamesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/oauth2_tokens/',
    getApiV1DatabasePkOauth2TokensIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/:pk/oauth2_tokens/all/',
    postApiV1DatabasePkOauth2TokensAllIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/:pk/oauth2_tokens/delete/',
    postApiV1DatabasePkOauth2TokensDeleteIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/related_objects/',
    getApiV1DatabasePkRelatedObjectsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/schemas/',
    getApiV1DatabasePkSchemasIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/schemas_access_for_file_upload/',
    getApiV1DatabasePkSchemasAccessForFileUploadIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/select_star/:table_name/',
    getApiV1DatabasePkSelectStarTableNameIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/select_star/:table_name/:schema_name/',
    getApiV1DatabasePkSelectStarTableNameSchemaNameIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/:pk/sync_permissions/',
    postApiV1DatabasePkSyncPermissionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/table/:table_name/:schema_name/',
    getApiV1DatabasePkTableTableNameSchemaNameIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/table_extra/:table_name/:schema_name/',
    getApiV1DatabasePkTableExtraTableNameSchemaNameIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/table_metadata/',
    getApiV1DatabasePkTableMetadataIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/table_metadata/extra/',
    getApiV1DatabasePkTableMetadataExtraIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/database/:pk/tables/',
    getApiV1DatabasePkTablesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/:pk/upload/',
    postApiV1DatabasePkUploadIndexHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/database/:pk/validate_sql/',
    postApiV1DatabasePkValidateSqlIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/',
    getApiV1DatasetIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dataset/',
    postApiV1DatasetIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dataset/',
    deleteApiV1DatasetIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/_info',
    getApiV1DatasetInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/distinct/:column_name',
    getApiV1DatasetDistinctColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dataset/duplicate',
    postApiV1DatasetDuplicateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/export/',
    getApiV1DatasetExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dataset/get_or_create/',
    postApiV1DatasetGetOrCreateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dataset/import/',
    postApiV1DatasetImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/related/:column_name',
    getApiV1DatasetRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/related_objects/',
    getApiV1DatasetRelatedObjectsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dataset/warm_up_cache',
    putApiV1DatasetWarmUpCacheHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/:id_or_uuid',
    getApiV1DatasetIdOrUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/:id_or_uuid/related_objects',
    getApiV1DatasetIdOrUuidRelatedObjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dataset/:pk',
    putApiV1DatasetPkHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dataset/:pk',
    deleteApiV1DatasetPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dataset/:pk/column/:column_id',
    deleteApiV1DatasetPkColumnColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/:pk/drill_info/',
    getApiV1DatasetPkDrillInfoIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/dataset/:pk/metric/:metric_id',
    deleteApiV1DatasetPkMetricMetricIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dataset/:pk/partition_mapping/preview/',
    postApiV1DatasetPkPartitionMappingPreviewIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/dataset/:pk/refresh',
    putApiV1DatasetPkRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/:uuid_str/activity/',
    getApiV1DatasetUuidStrActivityIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/:uuid_str/versions/',
    getApiV1DatasetUuidStrVersionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/:uuid_str/versions/:version_uuid_str/',
    getApiV1DatasetUuidStrVersionsVersionUuidStrIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dataset/:uuid_str/versions/:version_uuid_str/restore',
    postApiV1DatasetUuidStrVersionsVersionUuidStrRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dataset/:uuid/purge',
    postApiV1DatasetUuidPurgeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dataset/:uuid/purge-impact',
    getApiV1DatasetUuidPurgeImpactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dataset/:uuid/restore',
    postApiV1DatasetUuidRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/datasource/',
    getApiV1DatasourceIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id',
    getApiV1DatasourceDatasourceTypeDatasourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id/column/:column_name/values/',
    getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/compatible',
    postApiV1DatasourceDatasourceTypeDatasourceIdCompatibleHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/query',
    postApiV1DatasourceDatasourceTypeDatasourceIdQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/validate_expression/',
    postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/embedded_dashboard/:uuid',
    getApiV1EmbeddedDashboardUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/explore/',
    getApiV1ExploreIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/explore/form_data',
    postApiV1ExploreFormDataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/explore/form_data/:key',
    getApiV1ExploreFormDataKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/explore/form_data/:key',
    putApiV1ExploreFormDataKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/explore/form_data/:key',
    deleteApiV1ExploreFormDataKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/explore/permalink',
    postApiV1ExplorePermalinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/explore/permalink/:key',
    getApiV1ExplorePermalinkKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/log/',
    getApiV1LogIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/log/',
    postApiV1LogIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/log/recent_activity/',
    getApiV1LogRecentActivityIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/log/:pk',
    getApiV1LogPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/me/',
    getApiV1MeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/me/',
    putApiV1MeIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/me/api_key_scopes/',
    getApiV1MeApiKeyScopesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/me/roles/',
    getApiV1MeRolesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/menu/',
    getApiV1MenuIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/query/',
    getApiV1QueryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/query/distinct/:column_name',
    getApiV1QueryDistinctColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/query/related/:column_name',
    getApiV1QueryRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/query/stop',
    postApiV1QueryStopHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/query/updated_since',
    getApiV1QueryUpdatedSinceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/query/:pk',
    getApiV1QueryPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/',
    getApiV1ReportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/report/',
    postApiV1ReportIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/report/',
    deleteApiV1ReportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/_info',
    getApiV1ReportInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/configuration/',
    getApiV1ReportConfigurationIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/report/configuration/',
    putApiV1ReportConfigurationIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/related/:column_name',
    getApiV1ReportRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/slack_channels/',
    getApiV1ReportSlackChannelsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/report/subscribe',
    postApiV1ReportSubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/teams_destinations/',
    getApiV1ReportTeamsDestinationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/:pk',
    getApiV1ReportPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/report/:pk',
    putApiV1ReportPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/report/:pk',
    deleteApiV1ReportPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/report/:pk/execute',
    postApiV1ReportPkExecuteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/:pk/log/',
    getApiV1ReportPkLogIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/report/:pk/log/:log_id',
    getApiV1ReportPkLogLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rowlevelsecurity/',
    getApiV1RowlevelsecurityIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rowlevelsecurity/',
    postApiV1RowlevelsecurityIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/rowlevelsecurity/',
    deleteApiV1RowlevelsecurityIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rowlevelsecurity/_info',
    getApiV1RowlevelsecurityInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rowlevelsecurity/related/:column_name',
    getApiV1RowlevelsecurityRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rowlevelsecurity/:pk',
    getApiV1RowlevelsecurityPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/rowlevelsecurity/:pk',
    putApiV1RowlevelsecurityPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/rowlevelsecurity/:pk',
    deleteApiV1RowlevelsecurityPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/saved_query/',
    getApiV1SavedQueryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/saved_query/',
    postApiV1SavedQueryIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/saved_query/',
    deleteApiV1SavedQueryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/saved_query/_info',
    getApiV1SavedQueryInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/saved_query/distinct/:column_name',
    getApiV1SavedQueryDistinctColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/saved_query/export/',
    getApiV1SavedQueryExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/saved_query/import/',
    postApiV1SavedQueryImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/saved_query/related/:column_name',
    getApiV1SavedQueryRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/saved_query/:pk',
    getApiV1SavedQueryPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/saved_query/:pk',
    putApiV1SavedQueryPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/saved_query/:pk',
    deleteApiV1SavedQueryPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/csrf_token/',
    getApiV1SecurityCsrfTokenIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/groups/',
    getApiV1SecurityGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/groups/',
    postApiV1SecurityGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/groups/_info',
    getApiV1SecurityGroupsInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/groups/:pk',
    getApiV1SecurityGroupsPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/security/groups/:pk',
    putApiV1SecurityGroupsPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/security/groups/:pk',
    deleteApiV1SecurityGroupsPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/guest_token/',
    postApiV1SecurityGuestTokenIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/login',
    postApiV1SecurityLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/password_recovery/',
    postApiV1SecurityPasswordRecoveryIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/password_recovery/reset/',
    postApiV1SecurityPasswordRecoveryResetIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/permissions-resources/',
    getApiV1SecurityPermissionsResourcesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/permissions-resources/',
    postApiV1SecurityPermissionsResourcesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/permissions-resources/_info',
    getApiV1SecurityPermissionsResourcesInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/permissions-resources/:pk',
    getApiV1SecurityPermissionsResourcesPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/security/permissions-resources/:pk',
    putApiV1SecurityPermissionsResourcesPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/security/permissions-resources/:pk',
    deleteApiV1SecurityPermissionsResourcesPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/permissions/',
    getApiV1SecurityPermissionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/permissions/_info',
    getApiV1SecurityPermissionsInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/permissions/:pk',
    getApiV1SecurityPermissionsPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/refresh',
    postApiV1SecurityRefreshHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/resources/',
    getApiV1SecurityResourcesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/resources/',
    postApiV1SecurityResourcesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/resources/_info',
    getApiV1SecurityResourcesInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/resources/:pk',
    getApiV1SecurityResourcesPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/security/resources/:pk',
    putApiV1SecurityResourcesPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/security/resources/:pk',
    deleteApiV1SecurityResourcesPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/roles/',
    getApiV1SecurityRolesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/roles/',
    postApiV1SecurityRolesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/roles/_info',
    getApiV1SecurityRolesInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/roles/search/',
    getApiV1SecurityRolesSearchIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/roles/:pk',
    getApiV1SecurityRolesPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/security/roles/:pk',
    putApiV1SecurityRolesPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/security/roles/:pk',
    deleteApiV1SecurityRolesPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/security/roles/:role_id/groups',
    putApiV1SecurityRolesRoleIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/roles/:role_id/permissions',
    postApiV1SecurityRolesRoleIdPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/roles/:role_id/permissions/',
    getApiV1SecurityRolesRoleIdPermissionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/security/roles/:role_id/users',
    putApiV1SecurityRolesRoleIdUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/subject/',
    getApiV1SecuritySubjectIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/subject/_info',
    getApiV1SecuritySubjectInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/subject/:pk',
    getApiV1SecuritySubjectPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/user_registrations/',
    getApiV1SecurityUserRegistrationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/user_registrations/_info',
    getApiV1SecurityUserRegistrationsInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/user_registrations/:pk',
    getApiV1SecurityUserRegistrationsPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/security/user_registrations/:pk',
    deleteApiV1SecurityUserRegistrationsPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/users/',
    getApiV1SecurityUsersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/security/users/',
    postApiV1SecurityUsersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/users/_info',
    getApiV1SecurityUsersInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/security/users/:pk',
    getApiV1SecurityUsersPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/security/users/:pk',
    putApiV1SecurityUsersPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/security/users/:pk',
    deleteApiV1SecurityUsersPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/security/users/:pk/sessions',
    deleteApiV1SecurityUsersPkSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/semantic_layer/',
    getApiV1SemanticLayerIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/semantic_layer/',
    postApiV1SemanticLayerIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/semantic_layer/connections/',
    getApiV1SemanticLayerConnectionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/semantic_layer/schema/configuration',
    postApiV1SemanticLayerSchemaConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/semantic_layer/types',
    getApiV1SemanticLayerTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/semantic_layer/:uuid',
    getApiV1SemanticLayerUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/semantic_layer/:uuid',
    putApiV1SemanticLayerUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/semantic_layer/:uuid',
    deleteApiV1SemanticLayerUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/semantic_layer/:uuid/clear_cache',
    postApiV1SemanticLayerUuidClearCacheHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/semantic_layer/:uuid/schema/runtime',
    postApiV1SemanticLayerUuidSchemaRuntimeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/semantic_layer/:uuid/views',
    postApiV1SemanticLayerUuidViewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/semantic_view/',
    postApiV1SemanticViewIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/semantic_view/',
    deleteApiV1SemanticViewIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/semantic_view/:pk',
    putApiV1SemanticViewPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/semantic_view/:pk',
    deleteApiV1SemanticViewPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/semantic_view/:pk/structure',
    getApiV1SemanticViewPkStructureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sqllab/',
    getApiV1SqllabIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sqllab/estimate/',
    postApiV1SqllabEstimateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sqllab/execute/',
    postApiV1SqllabExecuteIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sqllab/export/:client_id/',
    getApiV1SqllabExportClientIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sqllab/export_streaming/',
    postApiV1SqllabExportStreamingIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sqllab/format_sql/',
    postApiV1SqllabFormatSqlIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sqllab/permalink',
    postApiV1SqllabPermalinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sqllab/permalink/:key',
    getApiV1SqllabPermalinkKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sqllab/results/',
    getApiV1SqllabResultsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/',
    getApiV1TagIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tag/',
    postApiV1TagIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tag/',
    deleteApiV1TagIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/_info',
    getApiV1TagInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tag/bulk_create',
    postApiV1TagBulkCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/favorite_status/',
    getApiV1TagFavoriteStatusIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/get_objects/',
    getApiV1TagGetObjectsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/related/:column_name',
    getApiV1TagRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tag/:object_type/:object_id/',
    postApiV1TagObjectTypeObjectIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tag/:object_type/:object_id/:tag/',
    deleteApiV1TagObjectTypeObjectIdTagIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/:pk',
    getApiV1TagPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/tag/:pk',
    putApiV1TagPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tag/:pk',
    deleteApiV1TagPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tag/:pk/favorites/',
    postApiV1TagPkFavoritesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tag/:pk/favorites/',
    deleteApiV1TagPkFavoritesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/theme/',
    getApiV1ThemeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/theme/',
    postApiV1ThemeIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/theme/',
    deleteApiV1ThemeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/theme/_info',
    getApiV1ThemeInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/theme/export/',
    getApiV1ThemeExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/theme/import/',
    postApiV1ThemeImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/theme/related/:column_name',
    getApiV1ThemeRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/theme/system',
    getApiV1ThemeSystemHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/theme/unset_system_dark',
    deleteApiV1ThemeUnsetSystemDarkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/theme/unset_system_default',
    deleteApiV1ThemeUnsetSystemDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/theme/:pk',
    getApiV1ThemePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/theme/:pk',
    putApiV1ThemePkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/theme/:pk',
    deleteApiV1ThemePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/theme/:pk/set_system_dark',
    putApiV1ThemePkSetSystemDarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/theme/:pk/set_system_default',
    putApiV1ThemePkSetSystemDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/user/:user_id/avatar.png',
    getApiV1UserUserIdAvatarPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/widget/',
    getApiV1WidgetIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/widget/',
    postApiV1WidgetIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/widget/_info',
    getApiV1WidgetInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/widget/related/:column_name',
    getApiV1WidgetRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/widget/:widget_uuid',
    getApiV1WidgetWidgetUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/widget/:widget_uuid',
    putApiV1WidgetWidgetUuidHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/widget/:widget_uuid',
    deleteApiV1WidgetWidgetUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/widgets/type/:widget_type/control-schema',
    getApiV1WidgetsTypeWidgetTypeControlSchemaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/widgets/type/:widget_type/control-schema',
    postApiV1WidgetsTypeWidgetTypeControlSchemaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/widgets/type/:widget_type/validate',
    postApiV1WidgetsTypeWidgetTypeValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/widgets/types',
    getApiV1WidgetsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
