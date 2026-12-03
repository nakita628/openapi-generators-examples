import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSGlueBatchCreatePartitionRouter } from './x-amz-target-aws-glue-batch-create-partition'
import { XAmzTargetAWSGlueBatchDeleteConnectionRouter } from './x-amz-target-aws-glue-batch-delete-connection'
import { XAmzTargetAWSGlueBatchDeletePartitionRouter } from './x-amz-target-aws-glue-batch-delete-partition'
import { XAmzTargetAWSGlueBatchDeleteTableRouter } from './x-amz-target-aws-glue-batch-delete-table'
import { XAmzTargetAWSGlueBatchDeleteTableVersionRouter } from './x-amz-target-aws-glue-batch-delete-table-version'
import { XAmzTargetAWSGlueBatchGetBlueprintsRouter } from './x-amz-target-aws-glue-batch-get-blueprints'
import { XAmzTargetAWSGlueBatchGetCrawlersRouter } from './x-amz-target-aws-glue-batch-get-crawlers'
import { XAmzTargetAWSGlueBatchGetCustomEntityTypesRouter } from './x-amz-target-aws-glue-batch-get-custom-entity-types'
import { XAmzTargetAWSGlueBatchGetDataQualityResultRouter } from './x-amz-target-aws-glue-batch-get-data-quality-result'
import { XAmzTargetAWSGlueBatchGetDevEndpointsRouter } from './x-amz-target-aws-glue-batch-get-dev-endpoints'
import { XAmzTargetAWSGlueBatchGetJobsRouter } from './x-amz-target-aws-glue-batch-get-jobs'
import { XAmzTargetAWSGlueBatchGetPartitionRouter } from './x-amz-target-aws-glue-batch-get-partition'
import { XAmzTargetAWSGlueBatchGetTriggersRouter } from './x-amz-target-aws-glue-batch-get-triggers'
import { XAmzTargetAWSGlueBatchGetWorkflowsRouter } from './x-amz-target-aws-glue-batch-get-workflows'
import { XAmzTargetAWSGlueBatchStopJobRunRouter } from './x-amz-target-aws-glue-batch-stop-job-run'
import { XAmzTargetAWSGlueBatchUpdatePartitionRouter } from './x-amz-target-aws-glue-batch-update-partition'
import { XAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunRouter } from './x-amz-target-aws-glue-cancel-data-quality-rule-recommendation-run'
import { XAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunRouter } from './x-amz-target-aws-glue-cancel-data-quality-ruleset-evaluation-run'
import { XAmzTargetAWSGlueCancelMLTaskRunRouter } from './x-amz-target-aws-glue-cancel-ml-task-run'
import { XAmzTargetAWSGlueCancelStatementRouter } from './x-amz-target-aws-glue-cancel-statement'
import { XAmzTargetAWSGlueCheckSchemaVersionValidityRouter } from './x-amz-target-aws-glue-check-schema-version-validity'
import { XAmzTargetAWSGlueCreateBlueprintRouter } from './x-amz-target-aws-glue-create-blueprint'
import { XAmzTargetAWSGlueCreateClassifierRouter } from './x-amz-target-aws-glue-create-classifier'
import { XAmzTargetAWSGlueCreateConnectionRouter } from './x-amz-target-aws-glue-create-connection'
import { XAmzTargetAWSGlueCreateCrawlerRouter } from './x-amz-target-aws-glue-create-crawler'
import { XAmzTargetAWSGlueCreateCustomEntityTypeRouter } from './x-amz-target-aws-glue-create-custom-entity-type'
import { XAmzTargetAWSGlueCreateDataQualityRulesetRouter } from './x-amz-target-aws-glue-create-data-quality-ruleset'
import { XAmzTargetAWSGlueCreateDatabaseRouter } from './x-amz-target-aws-glue-create-database'
import { XAmzTargetAWSGlueCreateDevEndpointRouter } from './x-amz-target-aws-glue-create-dev-endpoint'
import { XAmzTargetAWSGlueCreateJobRouter } from './x-amz-target-aws-glue-create-job'
import { XAmzTargetAWSGlueCreateMLTransformRouter } from './x-amz-target-aws-glue-create-ml-transform'
import { XAmzTargetAWSGlueCreatePartitionRouter } from './x-amz-target-aws-glue-create-partition'
import { XAmzTargetAWSGlueCreatePartitionIndexRouter } from './x-amz-target-aws-glue-create-partition-index'
import { XAmzTargetAWSGlueCreateRegistryRouter } from './x-amz-target-aws-glue-create-registry'
import { XAmzTargetAWSGlueCreateSchemaRouter } from './x-amz-target-aws-glue-create-schema'
import { XAmzTargetAWSGlueCreateScriptRouter } from './x-amz-target-aws-glue-create-script'
import { XAmzTargetAWSGlueCreateSecurityConfigurationRouter } from './x-amz-target-aws-glue-create-security-configuration'
import { XAmzTargetAWSGlueCreateSessionRouter } from './x-amz-target-aws-glue-create-session'
import { XAmzTargetAWSGlueCreateTableRouter } from './x-amz-target-aws-glue-create-table'
import { XAmzTargetAWSGlueCreateTriggerRouter } from './x-amz-target-aws-glue-create-trigger'
import { XAmzTargetAWSGlueCreateUserDefinedFunctionRouter } from './x-amz-target-aws-glue-create-user-defined-function'
import { XAmzTargetAWSGlueCreateWorkflowRouter } from './x-amz-target-aws-glue-create-workflow'
import { XAmzTargetAWSGlueDeleteBlueprintRouter } from './x-amz-target-aws-glue-delete-blueprint'
import { XAmzTargetAWSGlueDeleteClassifierRouter } from './x-amz-target-aws-glue-delete-classifier'
import { XAmzTargetAWSGlueDeleteColumnStatisticsForPartitionRouter } from './x-amz-target-aws-glue-delete-column-statistics-for-partition'
import { XAmzTargetAWSGlueDeleteColumnStatisticsForTableRouter } from './x-amz-target-aws-glue-delete-column-statistics-for-table'
import { XAmzTargetAWSGlueDeleteConnectionRouter } from './x-amz-target-aws-glue-delete-connection'
import { XAmzTargetAWSGlueDeleteCrawlerRouter } from './x-amz-target-aws-glue-delete-crawler'
import { XAmzTargetAWSGlueDeleteCustomEntityTypeRouter } from './x-amz-target-aws-glue-delete-custom-entity-type'
import { XAmzTargetAWSGlueDeleteDataQualityRulesetRouter } from './x-amz-target-aws-glue-delete-data-quality-ruleset'
import { XAmzTargetAWSGlueDeleteDatabaseRouter } from './x-amz-target-aws-glue-delete-database'
import { XAmzTargetAWSGlueDeleteDevEndpointRouter } from './x-amz-target-aws-glue-delete-dev-endpoint'
import { XAmzTargetAWSGlueDeleteJobRouter } from './x-amz-target-aws-glue-delete-job'
import { XAmzTargetAWSGlueDeleteMLTransformRouter } from './x-amz-target-aws-glue-delete-ml-transform'
import { XAmzTargetAWSGlueDeletePartitionRouter } from './x-amz-target-aws-glue-delete-partition'
import { XAmzTargetAWSGlueDeletePartitionIndexRouter } from './x-amz-target-aws-glue-delete-partition-index'
import { XAmzTargetAWSGlueDeleteRegistryRouter } from './x-amz-target-aws-glue-delete-registry'
import { XAmzTargetAWSGlueDeleteResourcePolicyRouter } from './x-amz-target-aws-glue-delete-resource-policy'
import { XAmzTargetAWSGlueDeleteSchemaRouter } from './x-amz-target-aws-glue-delete-schema'
import { XAmzTargetAWSGlueDeleteSchemaVersionsRouter } from './x-amz-target-aws-glue-delete-schema-versions'
import { XAmzTargetAWSGlueDeleteSecurityConfigurationRouter } from './x-amz-target-aws-glue-delete-security-configuration'
import { XAmzTargetAWSGlueDeleteSessionRouter } from './x-amz-target-aws-glue-delete-session'
import { XAmzTargetAWSGlueDeleteTableRouter } from './x-amz-target-aws-glue-delete-table'
import { XAmzTargetAWSGlueDeleteTableVersionRouter } from './x-amz-target-aws-glue-delete-table-version'
import { XAmzTargetAWSGlueDeleteTriggerRouter } from './x-amz-target-aws-glue-delete-trigger'
import { XAmzTargetAWSGlueDeleteUserDefinedFunctionRouter } from './x-amz-target-aws-glue-delete-user-defined-function'
import { XAmzTargetAWSGlueDeleteWorkflowRouter } from './x-amz-target-aws-glue-delete-workflow'
import { XAmzTargetAWSGlueGetBlueprintRouter } from './x-amz-target-aws-glue-get-blueprint'
import { XAmzTargetAWSGlueGetBlueprintRunRouter } from './x-amz-target-aws-glue-get-blueprint-run'
import { XAmzTargetAWSGlueGetBlueprintRunsRouter } from './x-amz-target-aws-glue-get-blueprint-runs'
import { XAmzTargetAWSGlueGetCatalogImportStatusRouter } from './x-amz-target-aws-glue-get-catalog-import-status'
import { XAmzTargetAWSGlueGetClassifierRouter } from './x-amz-target-aws-glue-get-classifier'
import { XAmzTargetAWSGlueGetClassifiersRouter } from './x-amz-target-aws-glue-get-classifiers'
import { XAmzTargetAWSGlueGetColumnStatisticsForPartitionRouter } from './x-amz-target-aws-glue-get-column-statistics-for-partition'
import { XAmzTargetAWSGlueGetColumnStatisticsForTableRouter } from './x-amz-target-aws-glue-get-column-statistics-for-table'
import { XAmzTargetAWSGlueGetConnectionRouter } from './x-amz-target-aws-glue-get-connection'
import { XAmzTargetAWSGlueGetConnectionsRouter } from './x-amz-target-aws-glue-get-connections'
import { XAmzTargetAWSGlueGetCrawlerRouter } from './x-amz-target-aws-glue-get-crawler'
import { XAmzTargetAWSGlueGetCrawlerMetricsRouter } from './x-amz-target-aws-glue-get-crawler-metrics'
import { XAmzTargetAWSGlueGetCrawlersRouter } from './x-amz-target-aws-glue-get-crawlers'
import { XAmzTargetAWSGlueGetCustomEntityTypeRouter } from './x-amz-target-aws-glue-get-custom-entity-type'
import { XAmzTargetAWSGlueGetDataCatalogEncryptionSettingsRouter } from './x-amz-target-aws-glue-get-data-catalog-encryption-settings'
import { XAmzTargetAWSGlueGetDataQualityResultRouter } from './x-amz-target-aws-glue-get-data-quality-result'
import { XAmzTargetAWSGlueGetDataQualityRuleRecommendationRunRouter } from './x-amz-target-aws-glue-get-data-quality-rule-recommendation-run'
import { XAmzTargetAWSGlueGetDataQualityRulesetRouter } from './x-amz-target-aws-glue-get-data-quality-ruleset'
import { XAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunRouter } from './x-amz-target-aws-glue-get-data-quality-ruleset-evaluation-run'
import { XAmzTargetAWSGlueGetDatabaseRouter } from './x-amz-target-aws-glue-get-database'
import { XAmzTargetAWSGlueGetDatabasesRouter } from './x-amz-target-aws-glue-get-databases'
import { XAmzTargetAWSGlueGetDataflowGraphRouter } from './x-amz-target-aws-glue-get-dataflow-graph'
import { XAmzTargetAWSGlueGetDevEndpointRouter } from './x-amz-target-aws-glue-get-dev-endpoint'
import { XAmzTargetAWSGlueGetDevEndpointsRouter } from './x-amz-target-aws-glue-get-dev-endpoints'
import { XAmzTargetAWSGlueGetJobRouter } from './x-amz-target-aws-glue-get-job'
import { XAmzTargetAWSGlueGetJobBookmarkRouter } from './x-amz-target-aws-glue-get-job-bookmark'
import { XAmzTargetAWSGlueGetJobRunRouter } from './x-amz-target-aws-glue-get-job-run'
import { XAmzTargetAWSGlueGetJobRunsRouter } from './x-amz-target-aws-glue-get-job-runs'
import { XAmzTargetAWSGlueGetJobsRouter } from './x-amz-target-aws-glue-get-jobs'
import { XAmzTargetAWSGlueGetMLTaskRunRouter } from './x-amz-target-aws-glue-get-ml-task-run'
import { XAmzTargetAWSGlueGetMLTaskRunsRouter } from './x-amz-target-aws-glue-get-ml-task-runs'
import { XAmzTargetAWSGlueGetMLTransformRouter } from './x-amz-target-aws-glue-get-ml-transform'
import { XAmzTargetAWSGlueGetMLTransformsRouter } from './x-amz-target-aws-glue-get-ml-transforms'
import { XAmzTargetAWSGlueGetMappingRouter } from './x-amz-target-aws-glue-get-mapping'
import { XAmzTargetAWSGlueGetPartitionRouter } from './x-amz-target-aws-glue-get-partition'
import { XAmzTargetAWSGlueGetPartitionIndexesRouter } from './x-amz-target-aws-glue-get-partition-indexes'
import { XAmzTargetAWSGlueGetPartitionsRouter } from './x-amz-target-aws-glue-get-partitions'
import { XAmzTargetAWSGlueGetPlanRouter } from './x-amz-target-aws-glue-get-plan'
import { XAmzTargetAWSGlueGetRegistryRouter } from './x-amz-target-aws-glue-get-registry'
import { XAmzTargetAWSGlueGetResourcePoliciesRouter } from './x-amz-target-aws-glue-get-resource-policies'
import { XAmzTargetAWSGlueGetResourcePolicyRouter } from './x-amz-target-aws-glue-get-resource-policy'
import { XAmzTargetAWSGlueGetSchemaRouter } from './x-amz-target-aws-glue-get-schema'
import { XAmzTargetAWSGlueGetSchemaByDefinitionRouter } from './x-amz-target-aws-glue-get-schema-by-definition'
import { XAmzTargetAWSGlueGetSchemaVersionRouter } from './x-amz-target-aws-glue-get-schema-version'
import { XAmzTargetAWSGlueGetSchemaVersionsDiffRouter } from './x-amz-target-aws-glue-get-schema-versions-diff'
import { XAmzTargetAWSGlueGetSecurityConfigurationRouter } from './x-amz-target-aws-glue-get-security-configuration'
import { XAmzTargetAWSGlueGetSecurityConfigurationsRouter } from './x-amz-target-aws-glue-get-security-configurations'
import { XAmzTargetAWSGlueGetSessionRouter } from './x-amz-target-aws-glue-get-session'
import { XAmzTargetAWSGlueGetStatementRouter } from './x-amz-target-aws-glue-get-statement'
import { XAmzTargetAWSGlueGetTableRouter } from './x-amz-target-aws-glue-get-table'
import { XAmzTargetAWSGlueGetTableVersionRouter } from './x-amz-target-aws-glue-get-table-version'
import { XAmzTargetAWSGlueGetTableVersionsRouter } from './x-amz-target-aws-glue-get-table-versions'
import { XAmzTargetAWSGlueGetTablesRouter } from './x-amz-target-aws-glue-get-tables'
import { XAmzTargetAWSGlueGetTagsRouter } from './x-amz-target-aws-glue-get-tags'
import { XAmzTargetAWSGlueGetTriggerRouter } from './x-amz-target-aws-glue-get-trigger'
import { XAmzTargetAWSGlueGetTriggersRouter } from './x-amz-target-aws-glue-get-triggers'
import { XAmzTargetAWSGlueGetUnfilteredPartitionMetadataRouter } from './x-amz-target-aws-glue-get-unfiltered-partition-metadata'
import { XAmzTargetAWSGlueGetUnfilteredPartitionsMetadataRouter } from './x-amz-target-aws-glue-get-unfiltered-partitions-metadata'
import { XAmzTargetAWSGlueGetUnfilteredTableMetadataRouter } from './x-amz-target-aws-glue-get-unfiltered-table-metadata'
import { XAmzTargetAWSGlueGetUserDefinedFunctionRouter } from './x-amz-target-aws-glue-get-user-defined-function'
import { XAmzTargetAWSGlueGetUserDefinedFunctionsRouter } from './x-amz-target-aws-glue-get-user-defined-functions'
import { XAmzTargetAWSGlueGetWorkflowRouter } from './x-amz-target-aws-glue-get-workflow'
import { XAmzTargetAWSGlueGetWorkflowRunRouter } from './x-amz-target-aws-glue-get-workflow-run'
import { XAmzTargetAWSGlueGetWorkflowRunPropertiesRouter } from './x-amz-target-aws-glue-get-workflow-run-properties'
import { XAmzTargetAWSGlueGetWorkflowRunsRouter } from './x-amz-target-aws-glue-get-workflow-runs'
import { XAmzTargetAWSGlueImportCatalogToGlueRouter } from './x-amz-target-aws-glue-import-catalog-to-glue'
import { XAmzTargetAWSGlueListBlueprintsRouter } from './x-amz-target-aws-glue-list-blueprints'
import { XAmzTargetAWSGlueListCrawlersRouter } from './x-amz-target-aws-glue-list-crawlers'
import { XAmzTargetAWSGlueListCrawlsRouter } from './x-amz-target-aws-glue-list-crawls'
import { XAmzTargetAWSGlueListCustomEntityTypesRouter } from './x-amz-target-aws-glue-list-custom-entity-types'
import { XAmzTargetAWSGlueListDataQualityResultsRouter } from './x-amz-target-aws-glue-list-data-quality-results'
import { XAmzTargetAWSGlueListDataQualityRuleRecommendationRunsRouter } from './x-amz-target-aws-glue-list-data-quality-rule-recommendation-runs'
import { XAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsRouter } from './x-amz-target-aws-glue-list-data-quality-ruleset-evaluation-runs'
import { XAmzTargetAWSGlueListDataQualityRulesetsRouter } from './x-amz-target-aws-glue-list-data-quality-rulesets'
import { XAmzTargetAWSGlueListDevEndpointsRouter } from './x-amz-target-aws-glue-list-dev-endpoints'
import { XAmzTargetAWSGlueListJobsRouter } from './x-amz-target-aws-glue-list-jobs'
import { XAmzTargetAWSGlueListMLTransformsRouter } from './x-amz-target-aws-glue-list-ml-transforms'
import { XAmzTargetAWSGlueListRegistriesRouter } from './x-amz-target-aws-glue-list-registries'
import { XAmzTargetAWSGlueListSchemaVersionsRouter } from './x-amz-target-aws-glue-list-schema-versions'
import { XAmzTargetAWSGlueListSchemasRouter } from './x-amz-target-aws-glue-list-schemas'
import { XAmzTargetAWSGlueListSessionsRouter } from './x-amz-target-aws-glue-list-sessions'
import { XAmzTargetAWSGlueListStatementsRouter } from './x-amz-target-aws-glue-list-statements'
import { XAmzTargetAWSGlueListTriggersRouter } from './x-amz-target-aws-glue-list-triggers'
import { XAmzTargetAWSGlueListWorkflowsRouter } from './x-amz-target-aws-glue-list-workflows'
import { XAmzTargetAWSGluePutDataCatalogEncryptionSettingsRouter } from './x-amz-target-aws-glue-put-data-catalog-encryption-settings'
import { XAmzTargetAWSGluePutResourcePolicyRouter } from './x-amz-target-aws-glue-put-resource-policy'
import { XAmzTargetAWSGluePutSchemaVersionMetadataRouter } from './x-amz-target-aws-glue-put-schema-version-metadata'
import { XAmzTargetAWSGluePutWorkflowRunPropertiesRouter } from './x-amz-target-aws-glue-put-workflow-run-properties'
import { XAmzTargetAWSGlueQuerySchemaVersionMetadataRouter } from './x-amz-target-aws-glue-query-schema-version-metadata'
import { XAmzTargetAWSGlueRegisterSchemaVersionRouter } from './x-amz-target-aws-glue-register-schema-version'
import { XAmzTargetAWSGlueRemoveSchemaVersionMetadataRouter } from './x-amz-target-aws-glue-remove-schema-version-metadata'
import { XAmzTargetAWSGlueResetJobBookmarkRouter } from './x-amz-target-aws-glue-reset-job-bookmark'
import { XAmzTargetAWSGlueResumeWorkflowRunRouter } from './x-amz-target-aws-glue-resume-workflow-run'
import { XAmzTargetAWSGlueRunStatementRouter } from './x-amz-target-aws-glue-run-statement'
import { XAmzTargetAWSGlueSearchTablesRouter } from './x-amz-target-aws-glue-search-tables'
import { XAmzTargetAWSGlueStartBlueprintRunRouter } from './x-amz-target-aws-glue-start-blueprint-run'
import { XAmzTargetAWSGlueStartCrawlerRouter } from './x-amz-target-aws-glue-start-crawler'
import { XAmzTargetAWSGlueStartCrawlerScheduleRouter } from './x-amz-target-aws-glue-start-crawler-schedule'
import { XAmzTargetAWSGlueStartDataQualityRuleRecommendationRunRouter } from './x-amz-target-aws-glue-start-data-quality-rule-recommendation-run'
import { XAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunRouter } from './x-amz-target-aws-glue-start-data-quality-ruleset-evaluation-run'
import { XAmzTargetAWSGlueStartExportLabelsTaskRunRouter } from './x-amz-target-aws-glue-start-export-labels-task-run'
import { XAmzTargetAWSGlueStartImportLabelsTaskRunRouter } from './x-amz-target-aws-glue-start-import-labels-task-run'
import { XAmzTargetAWSGlueStartJobRunRouter } from './x-amz-target-aws-glue-start-job-run'
import { XAmzTargetAWSGlueStartMLEvaluationTaskRunRouter } from './x-amz-target-aws-glue-start-ml-evaluation-task-run'
import { XAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunRouter } from './x-amz-target-aws-glue-start-ml-labeling-set-generation-task-run'
import { XAmzTargetAWSGlueStartTriggerRouter } from './x-amz-target-aws-glue-start-trigger'
import { XAmzTargetAWSGlueStartWorkflowRunRouter } from './x-amz-target-aws-glue-start-workflow-run'
import { XAmzTargetAWSGlueStopCrawlerRouter } from './x-amz-target-aws-glue-stop-crawler'
import { XAmzTargetAWSGlueStopCrawlerScheduleRouter } from './x-amz-target-aws-glue-stop-crawler-schedule'
import { XAmzTargetAWSGlueStopSessionRouter } from './x-amz-target-aws-glue-stop-session'
import { XAmzTargetAWSGlueStopTriggerRouter } from './x-amz-target-aws-glue-stop-trigger'
import { XAmzTargetAWSGlueStopWorkflowRunRouter } from './x-amz-target-aws-glue-stop-workflow-run'
import { XAmzTargetAWSGlueTagResourceRouter } from './x-amz-target-aws-glue-tag-resource'
import { XAmzTargetAWSGlueUntagResourceRouter } from './x-amz-target-aws-glue-untag-resource'
import { XAmzTargetAWSGlueUpdateBlueprintRouter } from './x-amz-target-aws-glue-update-blueprint'
import { XAmzTargetAWSGlueUpdateClassifierRouter } from './x-amz-target-aws-glue-update-classifier'
import { XAmzTargetAWSGlueUpdateColumnStatisticsForPartitionRouter } from './x-amz-target-aws-glue-update-column-statistics-for-partition'
import { XAmzTargetAWSGlueUpdateColumnStatisticsForTableRouter } from './x-amz-target-aws-glue-update-column-statistics-for-table'
import { XAmzTargetAWSGlueUpdateConnectionRouter } from './x-amz-target-aws-glue-update-connection'
import { XAmzTargetAWSGlueUpdateCrawlerRouter } from './x-amz-target-aws-glue-update-crawler'
import { XAmzTargetAWSGlueUpdateCrawlerScheduleRouter } from './x-amz-target-aws-glue-update-crawler-schedule'
import { XAmzTargetAWSGlueUpdateDataQualityRulesetRouter } from './x-amz-target-aws-glue-update-data-quality-ruleset'
import { XAmzTargetAWSGlueUpdateDatabaseRouter } from './x-amz-target-aws-glue-update-database'
import { XAmzTargetAWSGlueUpdateDevEndpointRouter } from './x-amz-target-aws-glue-update-dev-endpoint'
import { XAmzTargetAWSGlueUpdateJobRouter } from './x-amz-target-aws-glue-update-job'
import { XAmzTargetAWSGlueUpdateJobFromSourceControlRouter } from './x-amz-target-aws-glue-update-job-from-source-control'
import { XAmzTargetAWSGlueUpdateMLTransformRouter } from './x-amz-target-aws-glue-update-ml-transform'
import { XAmzTargetAWSGlueUpdatePartitionRouter } from './x-amz-target-aws-glue-update-partition'
import { XAmzTargetAWSGlueUpdateRegistryRouter } from './x-amz-target-aws-glue-update-registry'
import { XAmzTargetAWSGlueUpdateSchemaRouter } from './x-amz-target-aws-glue-update-schema'
import { XAmzTargetAWSGlueUpdateSourceControlFromJobRouter } from './x-amz-target-aws-glue-update-source-control-from-job'
import { XAmzTargetAWSGlueUpdateTableRouter } from './x-amz-target-aws-glue-update-table'
import { XAmzTargetAWSGlueUpdateTriggerRouter } from './x-amz-target-aws-glue-update-trigger'
import { XAmzTargetAWSGlueUpdateUserDefinedFunctionRouter } from './x-amz-target-aws-glue-update-user-defined-function'
import { XAmzTargetAWSGlueUpdateWorkflowRouter } from './x-amz-target-aws-glue-update-workflow'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSGlueBatchCreatePartition: XAmzTargetAWSGlueBatchCreatePartitionRouter,
  XAmzTargetAWSGlueBatchDeleteConnection: XAmzTargetAWSGlueBatchDeleteConnectionRouter,
  XAmzTargetAWSGlueBatchDeletePartition: XAmzTargetAWSGlueBatchDeletePartitionRouter,
  XAmzTargetAWSGlueBatchDeleteTable: XAmzTargetAWSGlueBatchDeleteTableRouter,
  XAmzTargetAWSGlueBatchDeleteTableVersion: XAmzTargetAWSGlueBatchDeleteTableVersionRouter,
  XAmzTargetAWSGlueBatchGetBlueprints: XAmzTargetAWSGlueBatchGetBlueprintsRouter,
  XAmzTargetAWSGlueBatchGetCrawlers: XAmzTargetAWSGlueBatchGetCrawlersRouter,
  XAmzTargetAWSGlueBatchGetCustomEntityTypes: XAmzTargetAWSGlueBatchGetCustomEntityTypesRouter,
  XAmzTargetAWSGlueBatchGetDataQualityResult: XAmzTargetAWSGlueBatchGetDataQualityResultRouter,
  XAmzTargetAWSGlueBatchGetDevEndpoints: XAmzTargetAWSGlueBatchGetDevEndpointsRouter,
  XAmzTargetAWSGlueBatchGetJobs: XAmzTargetAWSGlueBatchGetJobsRouter,
  XAmzTargetAWSGlueBatchGetPartition: XAmzTargetAWSGlueBatchGetPartitionRouter,
  XAmzTargetAWSGlueBatchGetTriggers: XAmzTargetAWSGlueBatchGetTriggersRouter,
  XAmzTargetAWSGlueBatchGetWorkflows: XAmzTargetAWSGlueBatchGetWorkflowsRouter,
  XAmzTargetAWSGlueBatchStopJobRun: XAmzTargetAWSGlueBatchStopJobRunRouter,
  XAmzTargetAWSGlueBatchUpdatePartition: XAmzTargetAWSGlueBatchUpdatePartitionRouter,
  XAmzTargetAWSGlueCancelDataQualityRuleRecommendationRun:
    XAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunRouter,
  XAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRun:
    XAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunRouter,
  XAmzTargetAWSGlueCancelMLTaskRun: XAmzTargetAWSGlueCancelMLTaskRunRouter,
  XAmzTargetAWSGlueCancelStatement: XAmzTargetAWSGlueCancelStatementRouter,
  XAmzTargetAWSGlueCheckSchemaVersionValidity: XAmzTargetAWSGlueCheckSchemaVersionValidityRouter,
  XAmzTargetAWSGlueCreateBlueprint: XAmzTargetAWSGlueCreateBlueprintRouter,
  XAmzTargetAWSGlueCreateClassifier: XAmzTargetAWSGlueCreateClassifierRouter,
  XAmzTargetAWSGlueCreateConnection: XAmzTargetAWSGlueCreateConnectionRouter,
  XAmzTargetAWSGlueCreateCrawler: XAmzTargetAWSGlueCreateCrawlerRouter,
  XAmzTargetAWSGlueCreateCustomEntityType: XAmzTargetAWSGlueCreateCustomEntityTypeRouter,
  XAmzTargetAWSGlueCreateDataQualityRuleset: XAmzTargetAWSGlueCreateDataQualityRulesetRouter,
  XAmzTargetAWSGlueCreateDatabase: XAmzTargetAWSGlueCreateDatabaseRouter,
  XAmzTargetAWSGlueCreateDevEndpoint: XAmzTargetAWSGlueCreateDevEndpointRouter,
  XAmzTargetAWSGlueCreateJob: XAmzTargetAWSGlueCreateJobRouter,
  XAmzTargetAWSGlueCreateMLTransform: XAmzTargetAWSGlueCreateMLTransformRouter,
  XAmzTargetAWSGlueCreatePartition: XAmzTargetAWSGlueCreatePartitionRouter,
  XAmzTargetAWSGlueCreatePartitionIndex: XAmzTargetAWSGlueCreatePartitionIndexRouter,
  XAmzTargetAWSGlueCreateRegistry: XAmzTargetAWSGlueCreateRegistryRouter,
  XAmzTargetAWSGlueCreateSchema: XAmzTargetAWSGlueCreateSchemaRouter,
  XAmzTargetAWSGlueCreateScript: XAmzTargetAWSGlueCreateScriptRouter,
  XAmzTargetAWSGlueCreateSecurityConfiguration: XAmzTargetAWSGlueCreateSecurityConfigurationRouter,
  XAmzTargetAWSGlueCreateSession: XAmzTargetAWSGlueCreateSessionRouter,
  XAmzTargetAWSGlueCreateTable: XAmzTargetAWSGlueCreateTableRouter,
  XAmzTargetAWSGlueCreateTrigger: XAmzTargetAWSGlueCreateTriggerRouter,
  XAmzTargetAWSGlueCreateUserDefinedFunction: XAmzTargetAWSGlueCreateUserDefinedFunctionRouter,
  XAmzTargetAWSGlueCreateWorkflow: XAmzTargetAWSGlueCreateWorkflowRouter,
  XAmzTargetAWSGlueDeleteBlueprint: XAmzTargetAWSGlueDeleteBlueprintRouter,
  XAmzTargetAWSGlueDeleteClassifier: XAmzTargetAWSGlueDeleteClassifierRouter,
  XAmzTargetAWSGlueDeleteColumnStatisticsForPartition:
    XAmzTargetAWSGlueDeleteColumnStatisticsForPartitionRouter,
  XAmzTargetAWSGlueDeleteColumnStatisticsForTable:
    XAmzTargetAWSGlueDeleteColumnStatisticsForTableRouter,
  XAmzTargetAWSGlueDeleteConnection: XAmzTargetAWSGlueDeleteConnectionRouter,
  XAmzTargetAWSGlueDeleteCrawler: XAmzTargetAWSGlueDeleteCrawlerRouter,
  XAmzTargetAWSGlueDeleteCustomEntityType: XAmzTargetAWSGlueDeleteCustomEntityTypeRouter,
  XAmzTargetAWSGlueDeleteDataQualityRuleset: XAmzTargetAWSGlueDeleteDataQualityRulesetRouter,
  XAmzTargetAWSGlueDeleteDatabase: XAmzTargetAWSGlueDeleteDatabaseRouter,
  XAmzTargetAWSGlueDeleteDevEndpoint: XAmzTargetAWSGlueDeleteDevEndpointRouter,
  XAmzTargetAWSGlueDeleteJob: XAmzTargetAWSGlueDeleteJobRouter,
  XAmzTargetAWSGlueDeleteMLTransform: XAmzTargetAWSGlueDeleteMLTransformRouter,
  XAmzTargetAWSGlueDeletePartition: XAmzTargetAWSGlueDeletePartitionRouter,
  XAmzTargetAWSGlueDeletePartitionIndex: XAmzTargetAWSGlueDeletePartitionIndexRouter,
  XAmzTargetAWSGlueDeleteRegistry: XAmzTargetAWSGlueDeleteRegistryRouter,
  XAmzTargetAWSGlueDeleteResourcePolicy: XAmzTargetAWSGlueDeleteResourcePolicyRouter,
  XAmzTargetAWSGlueDeleteSchema: XAmzTargetAWSGlueDeleteSchemaRouter,
  XAmzTargetAWSGlueDeleteSchemaVersions: XAmzTargetAWSGlueDeleteSchemaVersionsRouter,
  XAmzTargetAWSGlueDeleteSecurityConfiguration: XAmzTargetAWSGlueDeleteSecurityConfigurationRouter,
  XAmzTargetAWSGlueDeleteSession: XAmzTargetAWSGlueDeleteSessionRouter,
  XAmzTargetAWSGlueDeleteTable: XAmzTargetAWSGlueDeleteTableRouter,
  XAmzTargetAWSGlueDeleteTableVersion: XAmzTargetAWSGlueDeleteTableVersionRouter,
  XAmzTargetAWSGlueDeleteTrigger: XAmzTargetAWSGlueDeleteTriggerRouter,
  XAmzTargetAWSGlueDeleteUserDefinedFunction: XAmzTargetAWSGlueDeleteUserDefinedFunctionRouter,
  XAmzTargetAWSGlueDeleteWorkflow: XAmzTargetAWSGlueDeleteWorkflowRouter,
  XAmzTargetAWSGlueGetBlueprint: XAmzTargetAWSGlueGetBlueprintRouter,
  XAmzTargetAWSGlueGetBlueprintRun: XAmzTargetAWSGlueGetBlueprintRunRouter,
  XAmzTargetAWSGlueGetBlueprintRuns: XAmzTargetAWSGlueGetBlueprintRunsRouter,
  XAmzTargetAWSGlueGetCatalogImportStatus: XAmzTargetAWSGlueGetCatalogImportStatusRouter,
  XAmzTargetAWSGlueGetClassifier: XAmzTargetAWSGlueGetClassifierRouter,
  XAmzTargetAWSGlueGetClassifiers: XAmzTargetAWSGlueGetClassifiersRouter,
  XAmzTargetAWSGlueGetColumnStatisticsForPartition:
    XAmzTargetAWSGlueGetColumnStatisticsForPartitionRouter,
  XAmzTargetAWSGlueGetColumnStatisticsForTable: XAmzTargetAWSGlueGetColumnStatisticsForTableRouter,
  XAmzTargetAWSGlueGetConnection: XAmzTargetAWSGlueGetConnectionRouter,
  XAmzTargetAWSGlueGetConnections: XAmzTargetAWSGlueGetConnectionsRouter,
  XAmzTargetAWSGlueGetCrawler: XAmzTargetAWSGlueGetCrawlerRouter,
  XAmzTargetAWSGlueGetCrawlerMetrics: XAmzTargetAWSGlueGetCrawlerMetricsRouter,
  XAmzTargetAWSGlueGetCrawlers: XAmzTargetAWSGlueGetCrawlersRouter,
  XAmzTargetAWSGlueGetCustomEntityType: XAmzTargetAWSGlueGetCustomEntityTypeRouter,
  XAmzTargetAWSGlueGetDataCatalogEncryptionSettings:
    XAmzTargetAWSGlueGetDataCatalogEncryptionSettingsRouter,
  XAmzTargetAWSGlueGetDataQualityResult: XAmzTargetAWSGlueGetDataQualityResultRouter,
  XAmzTargetAWSGlueGetDataQualityRuleRecommendationRun:
    XAmzTargetAWSGlueGetDataQualityRuleRecommendationRunRouter,
  XAmzTargetAWSGlueGetDataQualityRuleset: XAmzTargetAWSGlueGetDataQualityRulesetRouter,
  XAmzTargetAWSGlueGetDataQualityRulesetEvaluationRun:
    XAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunRouter,
  XAmzTargetAWSGlueGetDatabase: XAmzTargetAWSGlueGetDatabaseRouter,
  XAmzTargetAWSGlueGetDatabases: XAmzTargetAWSGlueGetDatabasesRouter,
  XAmzTargetAWSGlueGetDataflowGraph: XAmzTargetAWSGlueGetDataflowGraphRouter,
  XAmzTargetAWSGlueGetDevEndpoint: XAmzTargetAWSGlueGetDevEndpointRouter,
  XAmzTargetAWSGlueGetDevEndpoints: XAmzTargetAWSGlueGetDevEndpointsRouter,
  XAmzTargetAWSGlueGetJob: XAmzTargetAWSGlueGetJobRouter,
  XAmzTargetAWSGlueGetJobBookmark: XAmzTargetAWSGlueGetJobBookmarkRouter,
  XAmzTargetAWSGlueGetJobRun: XAmzTargetAWSGlueGetJobRunRouter,
  XAmzTargetAWSGlueGetJobRuns: XAmzTargetAWSGlueGetJobRunsRouter,
  XAmzTargetAWSGlueGetJobs: XAmzTargetAWSGlueGetJobsRouter,
  XAmzTargetAWSGlueGetMLTaskRun: XAmzTargetAWSGlueGetMLTaskRunRouter,
  XAmzTargetAWSGlueGetMLTaskRuns: XAmzTargetAWSGlueGetMLTaskRunsRouter,
  XAmzTargetAWSGlueGetMLTransform: XAmzTargetAWSGlueGetMLTransformRouter,
  XAmzTargetAWSGlueGetMLTransforms: XAmzTargetAWSGlueGetMLTransformsRouter,
  XAmzTargetAWSGlueGetMapping: XAmzTargetAWSGlueGetMappingRouter,
  XAmzTargetAWSGlueGetPartition: XAmzTargetAWSGlueGetPartitionRouter,
  XAmzTargetAWSGlueGetPartitionIndexes: XAmzTargetAWSGlueGetPartitionIndexesRouter,
  XAmzTargetAWSGlueGetPartitions: XAmzTargetAWSGlueGetPartitionsRouter,
  XAmzTargetAWSGlueGetPlan: XAmzTargetAWSGlueGetPlanRouter,
  XAmzTargetAWSGlueGetRegistry: XAmzTargetAWSGlueGetRegistryRouter,
  XAmzTargetAWSGlueGetResourcePolicies: XAmzTargetAWSGlueGetResourcePoliciesRouter,
  XAmzTargetAWSGlueGetResourcePolicy: XAmzTargetAWSGlueGetResourcePolicyRouter,
  XAmzTargetAWSGlueGetSchema: XAmzTargetAWSGlueGetSchemaRouter,
  XAmzTargetAWSGlueGetSchemaByDefinition: XAmzTargetAWSGlueGetSchemaByDefinitionRouter,
  XAmzTargetAWSGlueGetSchemaVersion: XAmzTargetAWSGlueGetSchemaVersionRouter,
  XAmzTargetAWSGlueGetSchemaVersionsDiff: XAmzTargetAWSGlueGetSchemaVersionsDiffRouter,
  XAmzTargetAWSGlueGetSecurityConfiguration: XAmzTargetAWSGlueGetSecurityConfigurationRouter,
  XAmzTargetAWSGlueGetSecurityConfigurations: XAmzTargetAWSGlueGetSecurityConfigurationsRouter,
  XAmzTargetAWSGlueGetSession: XAmzTargetAWSGlueGetSessionRouter,
  XAmzTargetAWSGlueGetStatement: XAmzTargetAWSGlueGetStatementRouter,
  XAmzTargetAWSGlueGetTable: XAmzTargetAWSGlueGetTableRouter,
  XAmzTargetAWSGlueGetTableVersion: XAmzTargetAWSGlueGetTableVersionRouter,
  XAmzTargetAWSGlueGetTableVersions: XAmzTargetAWSGlueGetTableVersionsRouter,
  XAmzTargetAWSGlueGetTables: XAmzTargetAWSGlueGetTablesRouter,
  XAmzTargetAWSGlueGetTags: XAmzTargetAWSGlueGetTagsRouter,
  XAmzTargetAWSGlueGetTrigger: XAmzTargetAWSGlueGetTriggerRouter,
  XAmzTargetAWSGlueGetTriggers: XAmzTargetAWSGlueGetTriggersRouter,
  XAmzTargetAWSGlueGetUnfilteredPartitionMetadata:
    XAmzTargetAWSGlueGetUnfilteredPartitionMetadataRouter,
  XAmzTargetAWSGlueGetUnfilteredPartitionsMetadata:
    XAmzTargetAWSGlueGetUnfilteredPartitionsMetadataRouter,
  XAmzTargetAWSGlueGetUnfilteredTableMetadata: XAmzTargetAWSGlueGetUnfilteredTableMetadataRouter,
  XAmzTargetAWSGlueGetUserDefinedFunction: XAmzTargetAWSGlueGetUserDefinedFunctionRouter,
  XAmzTargetAWSGlueGetUserDefinedFunctions: XAmzTargetAWSGlueGetUserDefinedFunctionsRouter,
  XAmzTargetAWSGlueGetWorkflow: XAmzTargetAWSGlueGetWorkflowRouter,
  XAmzTargetAWSGlueGetWorkflowRun: XAmzTargetAWSGlueGetWorkflowRunRouter,
  XAmzTargetAWSGlueGetWorkflowRunProperties: XAmzTargetAWSGlueGetWorkflowRunPropertiesRouter,
  XAmzTargetAWSGlueGetWorkflowRuns: XAmzTargetAWSGlueGetWorkflowRunsRouter,
  XAmzTargetAWSGlueImportCatalogToGlue: XAmzTargetAWSGlueImportCatalogToGlueRouter,
  XAmzTargetAWSGlueListBlueprints: XAmzTargetAWSGlueListBlueprintsRouter,
  XAmzTargetAWSGlueListCrawlers: XAmzTargetAWSGlueListCrawlersRouter,
  XAmzTargetAWSGlueListCrawls: XAmzTargetAWSGlueListCrawlsRouter,
  XAmzTargetAWSGlueListCustomEntityTypes: XAmzTargetAWSGlueListCustomEntityTypesRouter,
  XAmzTargetAWSGlueListDataQualityResults: XAmzTargetAWSGlueListDataQualityResultsRouter,
  XAmzTargetAWSGlueListDataQualityRuleRecommendationRuns:
    XAmzTargetAWSGlueListDataQualityRuleRecommendationRunsRouter,
  XAmzTargetAWSGlueListDataQualityRulesetEvaluationRuns:
    XAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsRouter,
  XAmzTargetAWSGlueListDataQualityRulesets: XAmzTargetAWSGlueListDataQualityRulesetsRouter,
  XAmzTargetAWSGlueListDevEndpoints: XAmzTargetAWSGlueListDevEndpointsRouter,
  XAmzTargetAWSGlueListJobs: XAmzTargetAWSGlueListJobsRouter,
  XAmzTargetAWSGlueListMLTransforms: XAmzTargetAWSGlueListMLTransformsRouter,
  XAmzTargetAWSGlueListRegistries: XAmzTargetAWSGlueListRegistriesRouter,
  XAmzTargetAWSGlueListSchemaVersions: XAmzTargetAWSGlueListSchemaVersionsRouter,
  XAmzTargetAWSGlueListSchemas: XAmzTargetAWSGlueListSchemasRouter,
  XAmzTargetAWSGlueListSessions: XAmzTargetAWSGlueListSessionsRouter,
  XAmzTargetAWSGlueListStatements: XAmzTargetAWSGlueListStatementsRouter,
  XAmzTargetAWSGlueListTriggers: XAmzTargetAWSGlueListTriggersRouter,
  XAmzTargetAWSGlueListWorkflows: XAmzTargetAWSGlueListWorkflowsRouter,
  XAmzTargetAWSGluePutDataCatalogEncryptionSettings:
    XAmzTargetAWSGluePutDataCatalogEncryptionSettingsRouter,
  XAmzTargetAWSGluePutResourcePolicy: XAmzTargetAWSGluePutResourcePolicyRouter,
  XAmzTargetAWSGluePutSchemaVersionMetadata: XAmzTargetAWSGluePutSchemaVersionMetadataRouter,
  XAmzTargetAWSGluePutWorkflowRunProperties: XAmzTargetAWSGluePutWorkflowRunPropertiesRouter,
  XAmzTargetAWSGlueQuerySchemaVersionMetadata: XAmzTargetAWSGlueQuerySchemaVersionMetadataRouter,
  XAmzTargetAWSGlueRegisterSchemaVersion: XAmzTargetAWSGlueRegisterSchemaVersionRouter,
  XAmzTargetAWSGlueRemoveSchemaVersionMetadata: XAmzTargetAWSGlueRemoveSchemaVersionMetadataRouter,
  XAmzTargetAWSGlueResetJobBookmark: XAmzTargetAWSGlueResetJobBookmarkRouter,
  XAmzTargetAWSGlueResumeWorkflowRun: XAmzTargetAWSGlueResumeWorkflowRunRouter,
  XAmzTargetAWSGlueRunStatement: XAmzTargetAWSGlueRunStatementRouter,
  XAmzTargetAWSGlueSearchTables: XAmzTargetAWSGlueSearchTablesRouter,
  XAmzTargetAWSGlueStartBlueprintRun: XAmzTargetAWSGlueStartBlueprintRunRouter,
  XAmzTargetAWSGlueStartCrawler: XAmzTargetAWSGlueStartCrawlerRouter,
  XAmzTargetAWSGlueStartCrawlerSchedule: XAmzTargetAWSGlueStartCrawlerScheduleRouter,
  XAmzTargetAWSGlueStartDataQualityRuleRecommendationRun:
    XAmzTargetAWSGlueStartDataQualityRuleRecommendationRunRouter,
  XAmzTargetAWSGlueStartDataQualityRulesetEvaluationRun:
    XAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunRouter,
  XAmzTargetAWSGlueStartExportLabelsTaskRun: XAmzTargetAWSGlueStartExportLabelsTaskRunRouter,
  XAmzTargetAWSGlueStartImportLabelsTaskRun: XAmzTargetAWSGlueStartImportLabelsTaskRunRouter,
  XAmzTargetAWSGlueStartJobRun: XAmzTargetAWSGlueStartJobRunRouter,
  XAmzTargetAWSGlueStartMLEvaluationTaskRun: XAmzTargetAWSGlueStartMLEvaluationTaskRunRouter,
  XAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRun:
    XAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunRouter,
  XAmzTargetAWSGlueStartTrigger: XAmzTargetAWSGlueStartTriggerRouter,
  XAmzTargetAWSGlueStartWorkflowRun: XAmzTargetAWSGlueStartWorkflowRunRouter,
  XAmzTargetAWSGlueStopCrawler: XAmzTargetAWSGlueStopCrawlerRouter,
  XAmzTargetAWSGlueStopCrawlerSchedule: XAmzTargetAWSGlueStopCrawlerScheduleRouter,
  XAmzTargetAWSGlueStopSession: XAmzTargetAWSGlueStopSessionRouter,
  XAmzTargetAWSGlueStopTrigger: XAmzTargetAWSGlueStopTriggerRouter,
  XAmzTargetAWSGlueStopWorkflowRun: XAmzTargetAWSGlueStopWorkflowRunRouter,
  XAmzTargetAWSGlueTagResource: XAmzTargetAWSGlueTagResourceRouter,
  XAmzTargetAWSGlueUntagResource: XAmzTargetAWSGlueUntagResourceRouter,
  XAmzTargetAWSGlueUpdateBlueprint: XAmzTargetAWSGlueUpdateBlueprintRouter,
  XAmzTargetAWSGlueUpdateClassifier: XAmzTargetAWSGlueUpdateClassifierRouter,
  XAmzTargetAWSGlueUpdateColumnStatisticsForPartition:
    XAmzTargetAWSGlueUpdateColumnStatisticsForPartitionRouter,
  XAmzTargetAWSGlueUpdateColumnStatisticsForTable:
    XAmzTargetAWSGlueUpdateColumnStatisticsForTableRouter,
  XAmzTargetAWSGlueUpdateConnection: XAmzTargetAWSGlueUpdateConnectionRouter,
  XAmzTargetAWSGlueUpdateCrawler: XAmzTargetAWSGlueUpdateCrawlerRouter,
  XAmzTargetAWSGlueUpdateCrawlerSchedule: XAmzTargetAWSGlueUpdateCrawlerScheduleRouter,
  XAmzTargetAWSGlueUpdateDataQualityRuleset: XAmzTargetAWSGlueUpdateDataQualityRulesetRouter,
  XAmzTargetAWSGlueUpdateDatabase: XAmzTargetAWSGlueUpdateDatabaseRouter,
  XAmzTargetAWSGlueUpdateDevEndpoint: XAmzTargetAWSGlueUpdateDevEndpointRouter,
  XAmzTargetAWSGlueUpdateJob: XAmzTargetAWSGlueUpdateJobRouter,
  XAmzTargetAWSGlueUpdateJobFromSourceControl: XAmzTargetAWSGlueUpdateJobFromSourceControlRouter,
  XAmzTargetAWSGlueUpdateMLTransform: XAmzTargetAWSGlueUpdateMLTransformRouter,
  XAmzTargetAWSGlueUpdatePartition: XAmzTargetAWSGlueUpdatePartitionRouter,
  XAmzTargetAWSGlueUpdateRegistry: XAmzTargetAWSGlueUpdateRegistryRouter,
  XAmzTargetAWSGlueUpdateSchema: XAmzTargetAWSGlueUpdateSchemaRouter,
  XAmzTargetAWSGlueUpdateSourceControlFromJob: XAmzTargetAWSGlueUpdateSourceControlFromJobRouter,
  XAmzTargetAWSGlueUpdateTable: XAmzTargetAWSGlueUpdateTableRouter,
  XAmzTargetAWSGlueUpdateTrigger: XAmzTargetAWSGlueUpdateTriggerRouter,
  XAmzTargetAWSGlueUpdateUserDefinedFunction: XAmzTargetAWSGlueUpdateUserDefinedFunctionRouter,
  XAmzTargetAWSGlueUpdateWorkflow: XAmzTargetAWSGlueUpdateWorkflowRouter,
})
