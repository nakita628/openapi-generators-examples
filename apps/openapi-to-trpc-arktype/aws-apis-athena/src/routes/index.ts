import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonAthenaBatchGetNamedQueryRouter } from './x-amz-target-amazon-athena-batch-get-named-query'
import { XAmzTargetAmazonAthenaBatchGetPreparedStatementRouter } from './x-amz-target-amazon-athena-batch-get-prepared-statement'
import { XAmzTargetAmazonAthenaBatchGetQueryExecutionRouter } from './x-amz-target-amazon-athena-batch-get-query-execution'
import { XAmzTargetAmazonAthenaCancelCapacityReservationRouter } from './x-amz-target-amazon-athena-cancel-capacity-reservation'
import { XAmzTargetAmazonAthenaCreateCapacityReservationRouter } from './x-amz-target-amazon-athena-create-capacity-reservation'
import { XAmzTargetAmazonAthenaCreateDataCatalogRouter } from './x-amz-target-amazon-athena-create-data-catalog'
import { XAmzTargetAmazonAthenaCreateNamedQueryRouter } from './x-amz-target-amazon-athena-create-named-query'
import { XAmzTargetAmazonAthenaCreateNotebookRouter } from './x-amz-target-amazon-athena-create-notebook'
import { XAmzTargetAmazonAthenaCreatePreparedStatementRouter } from './x-amz-target-amazon-athena-create-prepared-statement'
import { XAmzTargetAmazonAthenaCreatePresignedNotebookUrlRouter } from './x-amz-target-amazon-athena-create-presigned-notebook-url'
import { XAmzTargetAmazonAthenaCreateWorkGroupRouter } from './x-amz-target-amazon-athena-create-work-group'
import { XAmzTargetAmazonAthenaDeleteCapacityReservationRouter } from './x-amz-target-amazon-athena-delete-capacity-reservation'
import { XAmzTargetAmazonAthenaDeleteDataCatalogRouter } from './x-amz-target-amazon-athena-delete-data-catalog'
import { XAmzTargetAmazonAthenaDeleteNamedQueryRouter } from './x-amz-target-amazon-athena-delete-named-query'
import { XAmzTargetAmazonAthenaDeleteNotebookRouter } from './x-amz-target-amazon-athena-delete-notebook'
import { XAmzTargetAmazonAthenaDeletePreparedStatementRouter } from './x-amz-target-amazon-athena-delete-prepared-statement'
import { XAmzTargetAmazonAthenaDeleteWorkGroupRouter } from './x-amz-target-amazon-athena-delete-work-group'
import { XAmzTargetAmazonAthenaExportNotebookRouter } from './x-amz-target-amazon-athena-export-notebook'
import { XAmzTargetAmazonAthenaGetCalculationExecutionRouter } from './x-amz-target-amazon-athena-get-calculation-execution'
import { XAmzTargetAmazonAthenaGetCalculationExecutionCodeRouter } from './x-amz-target-amazon-athena-get-calculation-execution-code'
import { XAmzTargetAmazonAthenaGetCalculationExecutionStatusRouter } from './x-amz-target-amazon-athena-get-calculation-execution-status'
import { XAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationRouter } from './x-amz-target-amazon-athena-get-capacity-assignment-configuration'
import { XAmzTargetAmazonAthenaGetCapacityReservationRouter } from './x-amz-target-amazon-athena-get-capacity-reservation'
import { XAmzTargetAmazonAthenaGetDataCatalogRouter } from './x-amz-target-amazon-athena-get-data-catalog'
import { XAmzTargetAmazonAthenaGetDatabaseRouter } from './x-amz-target-amazon-athena-get-database'
import { XAmzTargetAmazonAthenaGetNamedQueryRouter } from './x-amz-target-amazon-athena-get-named-query'
import { XAmzTargetAmazonAthenaGetNotebookMetadataRouter } from './x-amz-target-amazon-athena-get-notebook-metadata'
import { XAmzTargetAmazonAthenaGetPreparedStatementRouter } from './x-amz-target-amazon-athena-get-prepared-statement'
import { XAmzTargetAmazonAthenaGetQueryExecutionRouter } from './x-amz-target-amazon-athena-get-query-execution'
import { XAmzTargetAmazonAthenaGetQueryResultsRouter } from './x-amz-target-amazon-athena-get-query-results'
import { XAmzTargetAmazonAthenaGetQueryRuntimeStatisticsRouter } from './x-amz-target-amazon-athena-get-query-runtime-statistics'
import { XAmzTargetAmazonAthenaGetSessionRouter } from './x-amz-target-amazon-athena-get-session'
import { XAmzTargetAmazonAthenaGetSessionStatusRouter } from './x-amz-target-amazon-athena-get-session-status'
import { XAmzTargetAmazonAthenaGetTableMetadataRouter } from './x-amz-target-amazon-athena-get-table-metadata'
import { XAmzTargetAmazonAthenaGetWorkGroupRouter } from './x-amz-target-amazon-athena-get-work-group'
import { XAmzTargetAmazonAthenaImportNotebookRouter } from './x-amz-target-amazon-athena-import-notebook'
import { XAmzTargetAmazonAthenaListApplicationDPUSizesRouter } from './x-amz-target-amazon-athena-list-application-dpu-sizes'
import { XAmzTargetAmazonAthenaListCalculationExecutionsRouter } from './x-amz-target-amazon-athena-list-calculation-executions'
import { XAmzTargetAmazonAthenaListCapacityReservationsRouter } from './x-amz-target-amazon-athena-list-capacity-reservations'
import { XAmzTargetAmazonAthenaListDataCatalogsRouter } from './x-amz-target-amazon-athena-list-data-catalogs'
import { XAmzTargetAmazonAthenaListDatabasesRouter } from './x-amz-target-amazon-athena-list-databases'
import { XAmzTargetAmazonAthenaListEngineVersionsRouter } from './x-amz-target-amazon-athena-list-engine-versions'
import { XAmzTargetAmazonAthenaListExecutorsRouter } from './x-amz-target-amazon-athena-list-executors'
import { XAmzTargetAmazonAthenaListNamedQueriesRouter } from './x-amz-target-amazon-athena-list-named-queries'
import { XAmzTargetAmazonAthenaListNotebookMetadataRouter } from './x-amz-target-amazon-athena-list-notebook-metadata'
import { XAmzTargetAmazonAthenaListNotebookSessionsRouter } from './x-amz-target-amazon-athena-list-notebook-sessions'
import { XAmzTargetAmazonAthenaListPreparedStatementsRouter } from './x-amz-target-amazon-athena-list-prepared-statements'
import { XAmzTargetAmazonAthenaListQueryExecutionsRouter } from './x-amz-target-amazon-athena-list-query-executions'
import { XAmzTargetAmazonAthenaListSessionsRouter } from './x-amz-target-amazon-athena-list-sessions'
import { XAmzTargetAmazonAthenaListTableMetadataRouter } from './x-amz-target-amazon-athena-list-table-metadata'
import { XAmzTargetAmazonAthenaListTagsForResourceRouter } from './x-amz-target-amazon-athena-list-tags-for-resource'
import { XAmzTargetAmazonAthenaListWorkGroupsRouter } from './x-amz-target-amazon-athena-list-work-groups'
import { XAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationRouter } from './x-amz-target-amazon-athena-put-capacity-assignment-configuration'
import { XAmzTargetAmazonAthenaStartCalculationExecutionRouter } from './x-amz-target-amazon-athena-start-calculation-execution'
import { XAmzTargetAmazonAthenaStartQueryExecutionRouter } from './x-amz-target-amazon-athena-start-query-execution'
import { XAmzTargetAmazonAthenaStartSessionRouter } from './x-amz-target-amazon-athena-start-session'
import { XAmzTargetAmazonAthenaStopCalculationExecutionRouter } from './x-amz-target-amazon-athena-stop-calculation-execution'
import { XAmzTargetAmazonAthenaStopQueryExecutionRouter } from './x-amz-target-amazon-athena-stop-query-execution'
import { XAmzTargetAmazonAthenaTagResourceRouter } from './x-amz-target-amazon-athena-tag-resource'
import { XAmzTargetAmazonAthenaTerminateSessionRouter } from './x-amz-target-amazon-athena-terminate-session'
import { XAmzTargetAmazonAthenaUntagResourceRouter } from './x-amz-target-amazon-athena-untag-resource'
import { XAmzTargetAmazonAthenaUpdateCapacityReservationRouter } from './x-amz-target-amazon-athena-update-capacity-reservation'
import { XAmzTargetAmazonAthenaUpdateDataCatalogRouter } from './x-amz-target-amazon-athena-update-data-catalog'
import { XAmzTargetAmazonAthenaUpdateNamedQueryRouter } from './x-amz-target-amazon-athena-update-named-query'
import { XAmzTargetAmazonAthenaUpdateNotebookRouter } from './x-amz-target-amazon-athena-update-notebook'
import { XAmzTargetAmazonAthenaUpdateNotebookMetadataRouter } from './x-amz-target-amazon-athena-update-notebook-metadata'
import { XAmzTargetAmazonAthenaUpdatePreparedStatementRouter } from './x-amz-target-amazon-athena-update-prepared-statement'
import { XAmzTargetAmazonAthenaUpdateWorkGroupRouter } from './x-amz-target-amazon-athena-update-work-group'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonAthenaBatchGetNamedQuery: XAmzTargetAmazonAthenaBatchGetNamedQueryRouter,
  XAmzTargetAmazonAthenaBatchGetPreparedStatement:
    XAmzTargetAmazonAthenaBatchGetPreparedStatementRouter,
  XAmzTargetAmazonAthenaBatchGetQueryExecution: XAmzTargetAmazonAthenaBatchGetQueryExecutionRouter,
  XAmzTargetAmazonAthenaCancelCapacityReservation:
    XAmzTargetAmazonAthenaCancelCapacityReservationRouter,
  XAmzTargetAmazonAthenaCreateCapacityReservation:
    XAmzTargetAmazonAthenaCreateCapacityReservationRouter,
  XAmzTargetAmazonAthenaCreateDataCatalog: XAmzTargetAmazonAthenaCreateDataCatalogRouter,
  XAmzTargetAmazonAthenaCreateNamedQuery: XAmzTargetAmazonAthenaCreateNamedQueryRouter,
  XAmzTargetAmazonAthenaCreateNotebook: XAmzTargetAmazonAthenaCreateNotebookRouter,
  XAmzTargetAmazonAthenaCreatePreparedStatement:
    XAmzTargetAmazonAthenaCreatePreparedStatementRouter,
  XAmzTargetAmazonAthenaCreatePresignedNotebookUrl:
    XAmzTargetAmazonAthenaCreatePresignedNotebookUrlRouter,
  XAmzTargetAmazonAthenaCreateWorkGroup: XAmzTargetAmazonAthenaCreateWorkGroupRouter,
  XAmzTargetAmazonAthenaDeleteCapacityReservation:
    XAmzTargetAmazonAthenaDeleteCapacityReservationRouter,
  XAmzTargetAmazonAthenaDeleteDataCatalog: XAmzTargetAmazonAthenaDeleteDataCatalogRouter,
  XAmzTargetAmazonAthenaDeleteNamedQuery: XAmzTargetAmazonAthenaDeleteNamedQueryRouter,
  XAmzTargetAmazonAthenaDeleteNotebook: XAmzTargetAmazonAthenaDeleteNotebookRouter,
  XAmzTargetAmazonAthenaDeletePreparedStatement:
    XAmzTargetAmazonAthenaDeletePreparedStatementRouter,
  XAmzTargetAmazonAthenaDeleteWorkGroup: XAmzTargetAmazonAthenaDeleteWorkGroupRouter,
  XAmzTargetAmazonAthenaExportNotebook: XAmzTargetAmazonAthenaExportNotebookRouter,
  XAmzTargetAmazonAthenaGetCalculationExecution:
    XAmzTargetAmazonAthenaGetCalculationExecutionRouter,
  XAmzTargetAmazonAthenaGetCalculationExecutionCode:
    XAmzTargetAmazonAthenaGetCalculationExecutionCodeRouter,
  XAmzTargetAmazonAthenaGetCalculationExecutionStatus:
    XAmzTargetAmazonAthenaGetCalculationExecutionStatusRouter,
  XAmzTargetAmazonAthenaGetCapacityAssignmentConfiguration:
    XAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationRouter,
  XAmzTargetAmazonAthenaGetCapacityReservation: XAmzTargetAmazonAthenaGetCapacityReservationRouter,
  XAmzTargetAmazonAthenaGetDataCatalog: XAmzTargetAmazonAthenaGetDataCatalogRouter,
  XAmzTargetAmazonAthenaGetDatabase: XAmzTargetAmazonAthenaGetDatabaseRouter,
  XAmzTargetAmazonAthenaGetNamedQuery: XAmzTargetAmazonAthenaGetNamedQueryRouter,
  XAmzTargetAmazonAthenaGetNotebookMetadata: XAmzTargetAmazonAthenaGetNotebookMetadataRouter,
  XAmzTargetAmazonAthenaGetPreparedStatement: XAmzTargetAmazonAthenaGetPreparedStatementRouter,
  XAmzTargetAmazonAthenaGetQueryExecution: XAmzTargetAmazonAthenaGetQueryExecutionRouter,
  XAmzTargetAmazonAthenaGetQueryResults: XAmzTargetAmazonAthenaGetQueryResultsRouter,
  XAmzTargetAmazonAthenaGetQueryRuntimeStatistics:
    XAmzTargetAmazonAthenaGetQueryRuntimeStatisticsRouter,
  XAmzTargetAmazonAthenaGetSession: XAmzTargetAmazonAthenaGetSessionRouter,
  XAmzTargetAmazonAthenaGetSessionStatus: XAmzTargetAmazonAthenaGetSessionStatusRouter,
  XAmzTargetAmazonAthenaGetTableMetadata: XAmzTargetAmazonAthenaGetTableMetadataRouter,
  XAmzTargetAmazonAthenaGetWorkGroup: XAmzTargetAmazonAthenaGetWorkGroupRouter,
  XAmzTargetAmazonAthenaImportNotebook: XAmzTargetAmazonAthenaImportNotebookRouter,
  XAmzTargetAmazonAthenaListApplicationDPUSizes:
    XAmzTargetAmazonAthenaListApplicationDPUSizesRouter,
  XAmzTargetAmazonAthenaListCalculationExecutions:
    XAmzTargetAmazonAthenaListCalculationExecutionsRouter,
  XAmzTargetAmazonAthenaListCapacityReservations:
    XAmzTargetAmazonAthenaListCapacityReservationsRouter,
  XAmzTargetAmazonAthenaListDataCatalogs: XAmzTargetAmazonAthenaListDataCatalogsRouter,
  XAmzTargetAmazonAthenaListDatabases: XAmzTargetAmazonAthenaListDatabasesRouter,
  XAmzTargetAmazonAthenaListEngineVersions: XAmzTargetAmazonAthenaListEngineVersionsRouter,
  XAmzTargetAmazonAthenaListExecutors: XAmzTargetAmazonAthenaListExecutorsRouter,
  XAmzTargetAmazonAthenaListNamedQueries: XAmzTargetAmazonAthenaListNamedQueriesRouter,
  XAmzTargetAmazonAthenaListNotebookMetadata: XAmzTargetAmazonAthenaListNotebookMetadataRouter,
  XAmzTargetAmazonAthenaListNotebookSessions: XAmzTargetAmazonAthenaListNotebookSessionsRouter,
  XAmzTargetAmazonAthenaListPreparedStatements: XAmzTargetAmazonAthenaListPreparedStatementsRouter,
  XAmzTargetAmazonAthenaListQueryExecutions: XAmzTargetAmazonAthenaListQueryExecutionsRouter,
  XAmzTargetAmazonAthenaListSessions: XAmzTargetAmazonAthenaListSessionsRouter,
  XAmzTargetAmazonAthenaListTableMetadata: XAmzTargetAmazonAthenaListTableMetadataRouter,
  XAmzTargetAmazonAthenaListTagsForResource: XAmzTargetAmazonAthenaListTagsForResourceRouter,
  XAmzTargetAmazonAthenaListWorkGroups: XAmzTargetAmazonAthenaListWorkGroupsRouter,
  XAmzTargetAmazonAthenaPutCapacityAssignmentConfiguration:
    XAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationRouter,
  XAmzTargetAmazonAthenaStartCalculationExecution:
    XAmzTargetAmazonAthenaStartCalculationExecutionRouter,
  XAmzTargetAmazonAthenaStartQueryExecution: XAmzTargetAmazonAthenaStartQueryExecutionRouter,
  XAmzTargetAmazonAthenaStartSession: XAmzTargetAmazonAthenaStartSessionRouter,
  XAmzTargetAmazonAthenaStopCalculationExecution:
    XAmzTargetAmazonAthenaStopCalculationExecutionRouter,
  XAmzTargetAmazonAthenaStopQueryExecution: XAmzTargetAmazonAthenaStopQueryExecutionRouter,
  XAmzTargetAmazonAthenaTagResource: XAmzTargetAmazonAthenaTagResourceRouter,
  XAmzTargetAmazonAthenaTerminateSession: XAmzTargetAmazonAthenaTerminateSessionRouter,
  XAmzTargetAmazonAthenaUntagResource: XAmzTargetAmazonAthenaUntagResourceRouter,
  XAmzTargetAmazonAthenaUpdateCapacityReservation:
    XAmzTargetAmazonAthenaUpdateCapacityReservationRouter,
  XAmzTargetAmazonAthenaUpdateDataCatalog: XAmzTargetAmazonAthenaUpdateDataCatalogRouter,
  XAmzTargetAmazonAthenaUpdateNamedQuery: XAmzTargetAmazonAthenaUpdateNamedQueryRouter,
  XAmzTargetAmazonAthenaUpdateNotebook: XAmzTargetAmazonAthenaUpdateNotebookRouter,
  XAmzTargetAmazonAthenaUpdateNotebookMetadata: XAmzTargetAmazonAthenaUpdateNotebookMetadataRouter,
  XAmzTargetAmazonAthenaUpdatePreparedStatement:
    XAmzTargetAmazonAthenaUpdatePreparedStatementRouter,
  XAmzTargetAmazonAthenaUpdateWorkGroup: XAmzTargetAmazonAthenaUpdateWorkGroupRouter,
})
