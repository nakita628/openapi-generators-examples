import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSGlueBatchCreatePartitionKey() {
  return ['#X-Amz-Target=AWSGlue.BatchCreatePartition'] as const
}

export function getXAmzTargetAWSGlueBatchDeleteConnectionKey() {
  return ['#X-Amz-Target=AWSGlue.BatchDeleteConnection'] as const
}

export function getXAmzTargetAWSGlueBatchDeletePartitionKey() {
  return ['#X-Amz-Target=AWSGlue.BatchDeletePartition'] as const
}

export function getXAmzTargetAWSGlueBatchDeleteTableKey() {
  return ['#X-Amz-Target=AWSGlue.BatchDeleteTable'] as const
}

export function getXAmzTargetAWSGlueBatchDeleteTableVersionKey() {
  return ['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion'] as const
}

export function getXAmzTargetAWSGlueBatchGetBlueprintsKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetBlueprints'] as const
}

export function getXAmzTargetAWSGlueBatchGetCrawlersKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetCrawlers'] as const
}

export function getXAmzTargetAWSGlueBatchGetCustomEntityTypesKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes'] as const
}

export function getXAmzTargetAWSGlueBatchGetDataQualityResultKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult'] as const
}

export function getXAmzTargetAWSGlueBatchGetDevEndpointsKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints'] as const
}

export function getXAmzTargetAWSGlueBatchGetJobsKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetJobs'] as const
}

export function getXAmzTargetAWSGlueBatchGetPartitionKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetPartition'] as const
}

export function getXAmzTargetAWSGlueBatchGetTriggersKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetTriggers'] as const
}

export function getXAmzTargetAWSGlueBatchGetWorkflowsKey() {
  return ['#X-Amz-Target=AWSGlue.BatchGetWorkflows'] as const
}

export function getXAmzTargetAWSGlueBatchStopJobRunKey() {
  return ['#X-Amz-Target=AWSGlue.BatchStopJobRun'] as const
}

export function getXAmzTargetAWSGlueBatchUpdatePartitionKey() {
  return ['#X-Amz-Target=AWSGlue.BatchUpdatePartition'] as const
}

export function getXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunKey() {
  return ['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun'] as const
}

export function getXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunKey() {
  return ['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun'] as const
}

export function getXAmzTargetAWSGlueCancelMLTaskRunKey() {
  return ['#X-Amz-Target=AWSGlue.CancelMLTaskRun'] as const
}

export function getXAmzTargetAWSGlueCancelStatementKey() {
  return ['#X-Amz-Target=AWSGlue.CancelStatement'] as const
}

export function getXAmzTargetAWSGlueCheckSchemaVersionValidityKey() {
  return ['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity'] as const
}

export function getXAmzTargetAWSGlueCreateBlueprintKey() {
  return ['#X-Amz-Target=AWSGlue.CreateBlueprint'] as const
}

export function getXAmzTargetAWSGlueCreateClassifierKey() {
  return ['#X-Amz-Target=AWSGlue.CreateClassifier'] as const
}

export function getXAmzTargetAWSGlueCreateConnectionKey() {
  return ['#X-Amz-Target=AWSGlue.CreateConnection'] as const
}

export function getXAmzTargetAWSGlueCreateCrawlerKey() {
  return ['#X-Amz-Target=AWSGlue.CreateCrawler'] as const
}

export function getXAmzTargetAWSGlueCreateCustomEntityTypeKey() {
  return ['#X-Amz-Target=AWSGlue.CreateCustomEntityType'] as const
}

export function getXAmzTargetAWSGlueCreateDataQualityRulesetKey() {
  return ['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset'] as const
}

export function getXAmzTargetAWSGlueCreateDatabaseKey() {
  return ['#X-Amz-Target=AWSGlue.CreateDatabase'] as const
}

export function getXAmzTargetAWSGlueCreateDevEndpointKey() {
  return ['#X-Amz-Target=AWSGlue.CreateDevEndpoint'] as const
}

export function getXAmzTargetAWSGlueCreateJobKey() {
  return ['#X-Amz-Target=AWSGlue.CreateJob'] as const
}

export function getXAmzTargetAWSGlueCreateMLTransformKey() {
  return ['#X-Amz-Target=AWSGlue.CreateMLTransform'] as const
}

export function getXAmzTargetAWSGlueCreatePartitionKey() {
  return ['#X-Amz-Target=AWSGlue.CreatePartition'] as const
}

export function getXAmzTargetAWSGlueCreatePartitionIndexKey() {
  return ['#X-Amz-Target=AWSGlue.CreatePartitionIndex'] as const
}

export function getXAmzTargetAWSGlueCreateRegistryKey() {
  return ['#X-Amz-Target=AWSGlue.CreateRegistry'] as const
}

export function getXAmzTargetAWSGlueCreateSchemaKey() {
  return ['#X-Amz-Target=AWSGlue.CreateSchema'] as const
}

export function getXAmzTargetAWSGlueCreateScriptKey() {
  return ['#X-Amz-Target=AWSGlue.CreateScript'] as const
}

export function getXAmzTargetAWSGlueCreateSecurityConfigurationKey() {
  return ['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration'] as const
}

export function getXAmzTargetAWSGlueCreateSessionKey() {
  return ['#X-Amz-Target=AWSGlue.CreateSession'] as const
}

export function getXAmzTargetAWSGlueCreateTableKey() {
  return ['#X-Amz-Target=AWSGlue.CreateTable'] as const
}

export function getXAmzTargetAWSGlueCreateTriggerKey() {
  return ['#X-Amz-Target=AWSGlue.CreateTrigger'] as const
}

export function getXAmzTargetAWSGlueCreateUserDefinedFunctionKey() {
  return ['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction'] as const
}

export function getXAmzTargetAWSGlueCreateWorkflowKey() {
  return ['#X-Amz-Target=AWSGlue.CreateWorkflow'] as const
}

export function getXAmzTargetAWSGlueDeleteBlueprintKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteBlueprint'] as const
}

export function getXAmzTargetAWSGlueDeleteClassifierKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteClassifier'] as const
}

export function getXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition'] as const
}

export function getXAmzTargetAWSGlueDeleteColumnStatisticsForTableKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable'] as const
}

export function getXAmzTargetAWSGlueDeleteConnectionKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteConnection'] as const
}

export function getXAmzTargetAWSGlueDeleteCrawlerKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteCrawler'] as const
}

export function getXAmzTargetAWSGlueDeleteCustomEntityTypeKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteCustomEntityType'] as const
}

export function getXAmzTargetAWSGlueDeleteDataQualityRulesetKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset'] as const
}

export function getXAmzTargetAWSGlueDeleteDatabaseKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteDatabase'] as const
}

export function getXAmzTargetAWSGlueDeleteDevEndpointKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteDevEndpoint'] as const
}

export function getXAmzTargetAWSGlueDeleteJobKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteJob'] as const
}

export function getXAmzTargetAWSGlueDeleteMLTransformKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteMLTransform'] as const
}

export function getXAmzTargetAWSGlueDeletePartitionKey() {
  return ['#X-Amz-Target=AWSGlue.DeletePartition'] as const
}

export function getXAmzTargetAWSGlueDeletePartitionIndexKey() {
  return ['#X-Amz-Target=AWSGlue.DeletePartitionIndex'] as const
}

export function getXAmzTargetAWSGlueDeleteRegistryKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteRegistry'] as const
}

export function getXAmzTargetAWSGlueDeleteResourcePolicyKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteResourcePolicy'] as const
}

export function getXAmzTargetAWSGlueDeleteSchemaKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteSchema'] as const
}

export function getXAmzTargetAWSGlueDeleteSchemaVersionsKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteSchemaVersions'] as const
}

export function getXAmzTargetAWSGlueDeleteSecurityConfigurationKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration'] as const
}

export function getXAmzTargetAWSGlueDeleteSessionKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteSession'] as const
}

export function getXAmzTargetAWSGlueDeleteTableKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteTable'] as const
}

export function getXAmzTargetAWSGlueDeleteTableVersionKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteTableVersion'] as const
}

export function getXAmzTargetAWSGlueDeleteTriggerKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteTrigger'] as const
}

export function getXAmzTargetAWSGlueDeleteUserDefinedFunctionKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction'] as const
}

export function getXAmzTargetAWSGlueDeleteWorkflowKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteWorkflow'] as const
}

export function getXAmzTargetAWSGlueGetBlueprintKey() {
  return ['#X-Amz-Target=AWSGlue.GetBlueprint'] as const
}

export function getXAmzTargetAWSGlueGetBlueprintRunKey() {
  return ['#X-Amz-Target=AWSGlue.GetBlueprintRun'] as const
}

export function getXAmzTargetAWSGlueGetBlueprintRunsKey() {
  return ['#X-Amz-Target=AWSGlue.GetBlueprintRuns'] as const
}

export function getXAmzTargetAWSGlueGetCatalogImportStatusKey() {
  return ['#X-Amz-Target=AWSGlue.GetCatalogImportStatus'] as const
}

export function getXAmzTargetAWSGlueGetClassifierKey() {
  return ['#X-Amz-Target=AWSGlue.GetClassifier'] as const
}

export function getXAmzTargetAWSGlueGetClassifiersKey() {
  return ['#X-Amz-Target=AWSGlue.GetClassifiers'] as const
}

export function getXAmzTargetAWSGlueGetColumnStatisticsForPartitionKey() {
  return ['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition'] as const
}

export function getXAmzTargetAWSGlueGetColumnStatisticsForTableKey() {
  return ['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable'] as const
}

export function getXAmzTargetAWSGlueGetConnectionKey() {
  return ['#X-Amz-Target=AWSGlue.GetConnection'] as const
}

export function getXAmzTargetAWSGlueGetConnectionsKey() {
  return ['#X-Amz-Target=AWSGlue.GetConnections'] as const
}

export function getXAmzTargetAWSGlueGetCrawlerKey() {
  return ['#X-Amz-Target=AWSGlue.GetCrawler'] as const
}

export function getXAmzTargetAWSGlueGetCrawlerMetricsKey() {
  return ['#X-Amz-Target=AWSGlue.GetCrawlerMetrics'] as const
}

export function getXAmzTargetAWSGlueGetCrawlersKey() {
  return ['#X-Amz-Target=AWSGlue.GetCrawlers'] as const
}

export function getXAmzTargetAWSGlueGetCustomEntityTypeKey() {
  return ['#X-Amz-Target=AWSGlue.GetCustomEntityType'] as const
}

export function getXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsKey() {
  return ['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings'] as const
}

export function getXAmzTargetAWSGlueGetDataQualityResultKey() {
  return ['#X-Amz-Target=AWSGlue.GetDataQualityResult'] as const
}

export function getXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunKey() {
  return ['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun'] as const
}

export function getXAmzTargetAWSGlueGetDataQualityRulesetKey() {
  return ['#X-Amz-Target=AWSGlue.GetDataQualityRuleset'] as const
}

export function getXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunKey() {
  return ['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun'] as const
}

export function getXAmzTargetAWSGlueGetDatabaseKey() {
  return ['#X-Amz-Target=AWSGlue.GetDatabase'] as const
}

export function getXAmzTargetAWSGlueGetDatabasesKey() {
  return ['#X-Amz-Target=AWSGlue.GetDatabases'] as const
}

export function getXAmzTargetAWSGlueGetDataflowGraphKey() {
  return ['#X-Amz-Target=AWSGlue.GetDataflowGraph'] as const
}

export function getXAmzTargetAWSGlueGetDevEndpointKey() {
  return ['#X-Amz-Target=AWSGlue.GetDevEndpoint'] as const
}

export function getXAmzTargetAWSGlueGetDevEndpointsKey() {
  return ['#X-Amz-Target=AWSGlue.GetDevEndpoints'] as const
}

export function getXAmzTargetAWSGlueGetJobKey() {
  return ['#X-Amz-Target=AWSGlue.GetJob'] as const
}

export function getXAmzTargetAWSGlueGetJobBookmarkKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobBookmark'] as const
}

export function getXAmzTargetAWSGlueGetJobRunKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobRun'] as const
}

export function getXAmzTargetAWSGlueGetJobRunsKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobRuns'] as const
}

export function getXAmzTargetAWSGlueGetJobsKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobs'] as const
}

export function getXAmzTargetAWSGlueGetMLTaskRunKey() {
  return ['#X-Amz-Target=AWSGlue.GetMLTaskRun'] as const
}

export function getXAmzTargetAWSGlueGetMLTaskRunsKey() {
  return ['#X-Amz-Target=AWSGlue.GetMLTaskRuns'] as const
}

export function getXAmzTargetAWSGlueGetMLTransformKey() {
  return ['#X-Amz-Target=AWSGlue.GetMLTransform'] as const
}

export function getXAmzTargetAWSGlueGetMLTransformsKey() {
  return ['#X-Amz-Target=AWSGlue.GetMLTransforms'] as const
}

export function getXAmzTargetAWSGlueGetMappingKey() {
  return ['#X-Amz-Target=AWSGlue.GetMapping'] as const
}

export function getXAmzTargetAWSGlueGetPartitionKey() {
  return ['#X-Amz-Target=AWSGlue.GetPartition'] as const
}

export function getXAmzTargetAWSGlueGetPartitionIndexesKey() {
  return ['#X-Amz-Target=AWSGlue.GetPartitionIndexes'] as const
}

export function getXAmzTargetAWSGlueGetPartitionsKey() {
  return ['#X-Amz-Target=AWSGlue.GetPartitions'] as const
}

export function getXAmzTargetAWSGlueGetPlanKey() {
  return ['#X-Amz-Target=AWSGlue.GetPlan'] as const
}

export function getXAmzTargetAWSGlueGetRegistryKey() {
  return ['#X-Amz-Target=AWSGlue.GetRegistry'] as const
}

export function getXAmzTargetAWSGlueGetResourcePoliciesKey() {
  return ['#X-Amz-Target=AWSGlue.GetResourcePolicies'] as const
}

export function getXAmzTargetAWSGlueGetResourcePolicyKey() {
  return ['#X-Amz-Target=AWSGlue.GetResourcePolicy'] as const
}

export function getXAmzTargetAWSGlueGetSchemaKey() {
  return ['#X-Amz-Target=AWSGlue.GetSchema'] as const
}

export function getXAmzTargetAWSGlueGetSchemaByDefinitionKey() {
  return ['#X-Amz-Target=AWSGlue.GetSchemaByDefinition'] as const
}

export function getXAmzTargetAWSGlueGetSchemaVersionKey() {
  return ['#X-Amz-Target=AWSGlue.GetSchemaVersion'] as const
}

export function getXAmzTargetAWSGlueGetSchemaVersionsDiffKey() {
  return ['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff'] as const
}

export function getXAmzTargetAWSGlueGetSecurityConfigurationKey() {
  return ['#X-Amz-Target=AWSGlue.GetSecurityConfiguration'] as const
}

export function getXAmzTargetAWSGlueGetSecurityConfigurationsKey() {
  return ['#X-Amz-Target=AWSGlue.GetSecurityConfigurations'] as const
}

export function getXAmzTargetAWSGlueGetSessionKey() {
  return ['#X-Amz-Target=AWSGlue.GetSession'] as const
}

export function getXAmzTargetAWSGlueGetStatementKey() {
  return ['#X-Amz-Target=AWSGlue.GetStatement'] as const
}

export function getXAmzTargetAWSGlueGetTableKey() {
  return ['#X-Amz-Target=AWSGlue.GetTable'] as const
}

export function getXAmzTargetAWSGlueGetTableVersionKey() {
  return ['#X-Amz-Target=AWSGlue.GetTableVersion'] as const
}

export function getXAmzTargetAWSGlueGetTableVersionsKey() {
  return ['#X-Amz-Target=AWSGlue.GetTableVersions'] as const
}

export function getXAmzTargetAWSGlueGetTablesKey() {
  return ['#X-Amz-Target=AWSGlue.GetTables'] as const
}

export function getXAmzTargetAWSGlueGetTagsKey() {
  return ['#X-Amz-Target=AWSGlue.GetTags'] as const
}

export function getXAmzTargetAWSGlueGetTriggerKey() {
  return ['#X-Amz-Target=AWSGlue.GetTrigger'] as const
}

export function getXAmzTargetAWSGlueGetTriggersKey() {
  return ['#X-Amz-Target=AWSGlue.GetTriggers'] as const
}

export function getXAmzTargetAWSGlueGetUnfilteredPartitionMetadataKey() {
  return ['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata'] as const
}

export function getXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataKey() {
  return ['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata'] as const
}

export function getXAmzTargetAWSGlueGetUnfilteredTableMetadataKey() {
  return ['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata'] as const
}

export function getXAmzTargetAWSGlueGetUserDefinedFunctionKey() {
  return ['#X-Amz-Target=AWSGlue.GetUserDefinedFunction'] as const
}

export function getXAmzTargetAWSGlueGetUserDefinedFunctionsKey() {
  return ['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions'] as const
}

export function getXAmzTargetAWSGlueGetWorkflowKey() {
  return ['#X-Amz-Target=AWSGlue.GetWorkflow'] as const
}

export function getXAmzTargetAWSGlueGetWorkflowRunKey() {
  return ['#X-Amz-Target=AWSGlue.GetWorkflowRun'] as const
}

export function getXAmzTargetAWSGlueGetWorkflowRunPropertiesKey() {
  return ['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties'] as const
}

export function getXAmzTargetAWSGlueGetWorkflowRunsKey() {
  return ['#X-Amz-Target=AWSGlue.GetWorkflowRuns'] as const
}

export function getXAmzTargetAWSGlueImportCatalogToGlueKey() {
  return ['#X-Amz-Target=AWSGlue.ImportCatalogToGlue'] as const
}

export function getXAmzTargetAWSGlueListBlueprintsKey() {
  return ['#X-Amz-Target=AWSGlue.ListBlueprints'] as const
}

export function getXAmzTargetAWSGlueListCrawlersKey() {
  return ['#X-Amz-Target=AWSGlue.ListCrawlers'] as const
}

export function getXAmzTargetAWSGlueListCrawlsKey() {
  return ['#X-Amz-Target=AWSGlue.ListCrawls'] as const
}

export function getXAmzTargetAWSGlueListCustomEntityTypesKey() {
  return ['#X-Amz-Target=AWSGlue.ListCustomEntityTypes'] as const
}

export function getXAmzTargetAWSGlueListDataQualityResultsKey() {
  return ['#X-Amz-Target=AWSGlue.ListDataQualityResults'] as const
}

export function getXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsKey() {
  return ['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns'] as const
}

export function getXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsKey() {
  return ['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns'] as const
}

export function getXAmzTargetAWSGlueListDataQualityRulesetsKey() {
  return ['#X-Amz-Target=AWSGlue.ListDataQualityRulesets'] as const
}

export function getXAmzTargetAWSGlueListDevEndpointsKey() {
  return ['#X-Amz-Target=AWSGlue.ListDevEndpoints'] as const
}

export function getXAmzTargetAWSGlueListJobsKey() {
  return ['#X-Amz-Target=AWSGlue.ListJobs'] as const
}

export function getXAmzTargetAWSGlueListMLTransformsKey() {
  return ['#X-Amz-Target=AWSGlue.ListMLTransforms'] as const
}

export function getXAmzTargetAWSGlueListRegistriesKey() {
  return ['#X-Amz-Target=AWSGlue.ListRegistries'] as const
}

export function getXAmzTargetAWSGlueListSchemaVersionsKey() {
  return ['#X-Amz-Target=AWSGlue.ListSchemaVersions'] as const
}

export function getXAmzTargetAWSGlueListSchemasKey() {
  return ['#X-Amz-Target=AWSGlue.ListSchemas'] as const
}

export function getXAmzTargetAWSGlueListSessionsKey() {
  return ['#X-Amz-Target=AWSGlue.ListSessions'] as const
}

export function getXAmzTargetAWSGlueListStatementsKey() {
  return ['#X-Amz-Target=AWSGlue.ListStatements'] as const
}

export function getXAmzTargetAWSGlueListTriggersKey() {
  return ['#X-Amz-Target=AWSGlue.ListTriggers'] as const
}

export function getXAmzTargetAWSGlueListWorkflowsKey() {
  return ['#X-Amz-Target=AWSGlue.ListWorkflows'] as const
}

export function getXAmzTargetAWSGluePutDataCatalogEncryptionSettingsKey() {
  return ['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings'] as const
}

export function getXAmzTargetAWSGluePutResourcePolicyKey() {
  return ['#X-Amz-Target=AWSGlue.PutResourcePolicy'] as const
}

export function getXAmzTargetAWSGluePutSchemaVersionMetadataKey() {
  return ['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata'] as const
}

export function getXAmzTargetAWSGluePutWorkflowRunPropertiesKey() {
  return ['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties'] as const
}

export function getXAmzTargetAWSGlueQuerySchemaVersionMetadataKey() {
  return ['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata'] as const
}

export function getXAmzTargetAWSGlueRegisterSchemaVersionKey() {
  return ['#X-Amz-Target=AWSGlue.RegisterSchemaVersion'] as const
}

export function getXAmzTargetAWSGlueRemoveSchemaVersionMetadataKey() {
  return ['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata'] as const
}

export function getXAmzTargetAWSGlueResetJobBookmarkKey() {
  return ['#X-Amz-Target=AWSGlue.ResetJobBookmark'] as const
}

export function getXAmzTargetAWSGlueResumeWorkflowRunKey() {
  return ['#X-Amz-Target=AWSGlue.ResumeWorkflowRun'] as const
}

export function getXAmzTargetAWSGlueRunStatementKey() {
  return ['#X-Amz-Target=AWSGlue.RunStatement'] as const
}

export function getXAmzTargetAWSGlueSearchTablesKey() {
  return ['#X-Amz-Target=AWSGlue.SearchTables'] as const
}

export function getXAmzTargetAWSGlueStartBlueprintRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartBlueprintRun'] as const
}

export function getXAmzTargetAWSGlueStartCrawlerKey() {
  return ['#X-Amz-Target=AWSGlue.StartCrawler'] as const
}

export function getXAmzTargetAWSGlueStartCrawlerScheduleKey() {
  return ['#X-Amz-Target=AWSGlue.StartCrawlerSchedule'] as const
}

export function getXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun'] as const
}

export function getXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun'] as const
}

export function getXAmzTargetAWSGlueStartExportLabelsTaskRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun'] as const
}

export function getXAmzTargetAWSGlueStartImportLabelsTaskRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun'] as const
}

export function getXAmzTargetAWSGlueStartJobRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartJobRun'] as const
}

export function getXAmzTargetAWSGlueStartMLEvaluationTaskRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun'] as const
}

export function getXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun'] as const
}

export function getXAmzTargetAWSGlueStartTriggerKey() {
  return ['#X-Amz-Target=AWSGlue.StartTrigger'] as const
}

export function getXAmzTargetAWSGlueStartWorkflowRunKey() {
  return ['#X-Amz-Target=AWSGlue.StartWorkflowRun'] as const
}

export function getXAmzTargetAWSGlueStopCrawlerKey() {
  return ['#X-Amz-Target=AWSGlue.StopCrawler'] as const
}

export function getXAmzTargetAWSGlueStopCrawlerScheduleKey() {
  return ['#X-Amz-Target=AWSGlue.StopCrawlerSchedule'] as const
}

export function getXAmzTargetAWSGlueStopSessionKey() {
  return ['#X-Amz-Target=AWSGlue.StopSession'] as const
}

export function getXAmzTargetAWSGlueStopTriggerKey() {
  return ['#X-Amz-Target=AWSGlue.StopTrigger'] as const
}

export function getXAmzTargetAWSGlueStopWorkflowRunKey() {
  return ['#X-Amz-Target=AWSGlue.StopWorkflowRun'] as const
}

export function getXAmzTargetAWSGlueTagResourceKey() {
  return ['#X-Amz-Target=AWSGlue.TagResource'] as const
}

export function getXAmzTargetAWSGlueUntagResourceKey() {
  return ['#X-Amz-Target=AWSGlue.UntagResource'] as const
}

export function getXAmzTargetAWSGlueUpdateBlueprintKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateBlueprint'] as const
}

export function getXAmzTargetAWSGlueUpdateClassifierKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateClassifier'] as const
}

export function getXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition'] as const
}

export function getXAmzTargetAWSGlueUpdateColumnStatisticsForTableKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable'] as const
}

export function getXAmzTargetAWSGlueUpdateConnectionKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateConnection'] as const
}

export function getXAmzTargetAWSGlueUpdateCrawlerKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateCrawler'] as const
}

export function getXAmzTargetAWSGlueUpdateCrawlerScheduleKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule'] as const
}

export function getXAmzTargetAWSGlueUpdateDataQualityRulesetKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset'] as const
}

export function getXAmzTargetAWSGlueUpdateDatabaseKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateDatabase'] as const
}

export function getXAmzTargetAWSGlueUpdateDevEndpointKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateDevEndpoint'] as const
}

export function getXAmzTargetAWSGlueUpdateJobKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateJob'] as const
}

export function getXAmzTargetAWSGlueUpdateJobFromSourceControlKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl'] as const
}

export function getXAmzTargetAWSGlueUpdateMLTransformKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateMLTransform'] as const
}

export function getXAmzTargetAWSGlueUpdatePartitionKey() {
  return ['#X-Amz-Target=AWSGlue.UpdatePartition'] as const
}

export function getXAmzTargetAWSGlueUpdateRegistryKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateRegistry'] as const
}

export function getXAmzTargetAWSGlueUpdateSchemaKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateSchema'] as const
}

export function getXAmzTargetAWSGlueUpdateSourceControlFromJobKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob'] as const
}

export function getXAmzTargetAWSGlueUpdateTableKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateTable'] as const
}

export function getXAmzTargetAWSGlueUpdateTriggerKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateTrigger'] as const
}

export function getXAmzTargetAWSGlueUpdateUserDefinedFunctionKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction'] as const
}

export function getXAmzTargetAWSGlueUpdateWorkflowKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateWorkflow'] as const
}

export function getPostXAmzTargetAWSGlueBatchCreatePartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchCreatePartition',
    '/#X-Amz-Target=AWSGlue.BatchCreatePartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchCreatePartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchCreatePartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchCreatePartition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchCreatePartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchCreatePartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchDeleteConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchDeleteConnection',
    '/#X-Amz-Target=AWSGlue.BatchDeleteConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchDeleteConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchDeleteConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchDeleteConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchDeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchDeleteConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchDeletePartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchDeletePartition',
    '/#X-Amz-Target=AWSGlue.BatchDeletePartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchDeletePartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchDeletePartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchDeletePartition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchDeletePartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchDeletePartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchDeleteTableMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchDeleteTable',
    '/#X-Amz-Target=AWSGlue.BatchDeleteTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchDeleteTableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchDeleteTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchDeleteTable'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchDeleteTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchDeleteTableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchDeleteTableVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchDeleteTableVersion',
    '/#X-Amz-Target=AWSGlue.BatchDeleteTableVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchDeleteTableVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchDeleteTableVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchDeleteTableVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchDeleteTableVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetBlueprintsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetBlueprints',
    '/#X-Amz-Target=AWSGlue.BatchGetBlueprints',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetBlueprintsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetBlueprintsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetBlueprints'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetBlueprints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetBlueprintsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetCrawlersMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetCrawlers',
    '/#X-Amz-Target=AWSGlue.BatchGetCrawlers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetCrawlersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetCrawlersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetCrawlers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetCrawlers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetCrawlersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetCustomEntityTypesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes',
    '/#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetCustomEntityTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetCustomEntityTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetCustomEntityTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetCustomEntityTypesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetDataQualityResultMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetDataQualityResult',
    '/#X-Amz-Target=AWSGlue.BatchGetDataQualityResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetDataQualityResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetDataQualityResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetDataQualityResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetDataQualityResultMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetDevEndpointsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetDevEndpoints',
    '/#X-Amz-Target=AWSGlue.BatchGetDevEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetDevEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetDevEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetDevEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetDevEndpointsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetJobsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetJobs',
    '/#X-Amz-Target=AWSGlue.BatchGetJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetJobs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetPartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetPartition',
    '/#X-Amz-Target=AWSGlue.BatchGetPartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetPartition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetPartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetPartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetTriggersMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetTriggers',
    '/#X-Amz-Target=AWSGlue.BatchGetTriggers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetTriggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetTriggers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetTriggers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetTriggersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchGetWorkflowsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetWorkflows',
    '/#X-Amz-Target=AWSGlue.BatchGetWorkflows',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchGetWorkflowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchGetWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetWorkflows'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchGetWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchGetWorkflowsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchStopJobRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchStopJobRun',
    '/#X-Amz-Target=AWSGlue.BatchStopJobRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchStopJobRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchStopJobRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchStopJobRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchStopJobRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchStopJobRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueBatchUpdatePartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchUpdatePartition',
    '/#X-Amz-Target=AWSGlue.BatchUpdatePartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueBatchUpdatePartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueBatchUpdatePartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchUpdatePartition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueBatchUpdatePartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueBatchUpdatePartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun',
    '/#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun',
    '/#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCancelMLTaskRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CancelMLTaskRun',
    '/#X-Amz-Target=AWSGlue.CancelMLTaskRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCancelMLTaskRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCancelMLTaskRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CancelMLTaskRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCancelMLTaskRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCancelMLTaskRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCancelStatementMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CancelStatement',
    '/#X-Amz-Target=AWSGlue.CancelStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCancelStatementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCancelStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CancelStatement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCancelStatement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCancelStatementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCheckSchemaVersionValidityMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity',
    '/#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCheckSchemaVersionValidityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCheckSchemaVersionValidityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCheckSchemaVersionValidity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCheckSchemaVersionValidityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateBlueprintMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateBlueprint',
    '/#X-Amz-Target=AWSGlue.CreateBlueprint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateBlueprintMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateBlueprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateBlueprint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateBlueprint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateBlueprintMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateClassifierMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateClassifier',
    '/#X-Amz-Target=AWSGlue.CreateClassifier',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateClassifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateClassifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateClassifier'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateClassifier<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateClassifierMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateConnection',
    '/#X-Amz-Target=AWSGlue.CreateConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateCrawlerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateCrawler',
    '/#X-Amz-Target=AWSGlue.CreateCrawler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateCrawlerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateCrawlerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateCrawler'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateCrawlerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateCustomEntityTypeMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateCustomEntityType',
    '/#X-Amz-Target=AWSGlue.CreateCustomEntityType',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateCustomEntityTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateCustomEntityTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateCustomEntityType'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateCustomEntityType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateCustomEntityTypeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateDataQualityRulesetMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateDataQualityRuleset',
    '/#X-Amz-Target=AWSGlue.CreateDataQualityRuleset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateDataQualityRulesetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateDataQualityRulesetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateDataQualityRuleset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateDataQualityRulesetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateDatabaseMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateDatabase',
    '/#X-Amz-Target=AWSGlue.CreateDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateDatabase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateDatabaseMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateDevEndpointMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateDevEndpoint',
    '/#X-Amz-Target=AWSGlue.CreateDevEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateDevEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateDevEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateDevEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateDevEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateDevEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateJobMutationKey() {
  return ['#X-Amz-Target=AWSGlue.CreateJob', '/#X-Amz-Target=AWSGlue.CreateJob', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueCreateJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateJob'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateMLTransformMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateMLTransform',
    '/#X-Amz-Target=AWSGlue.CreateMLTransform',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateMLTransformMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateMLTransformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateMLTransform'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateMLTransform<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateMLTransformMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreatePartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreatePartition',
    '/#X-Amz-Target=AWSGlue.CreatePartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreatePartitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreatePartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreatePartition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreatePartition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreatePartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreatePartitionIndexMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreatePartitionIndex',
    '/#X-Amz-Target=AWSGlue.CreatePartitionIndex',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreatePartitionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreatePartitionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreatePartitionIndex'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreatePartitionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreatePartitionIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateRegistryMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateRegistry',
    '/#X-Amz-Target=AWSGlue.CreateRegistry',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateRegistryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateRegistryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateRegistry'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateRegistry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateRegistryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateSchemaMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateSchema',
    '/#X-Amz-Target=AWSGlue.CreateSchema',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateSchema'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateSchemaMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateScriptMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateScript',
    '/#X-Amz-Target=AWSGlue.CreateScript',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateScriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateScriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateScript'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateScriptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateSecurityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
    '/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateSecurityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateSecurityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.CreateSecurityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateSecurityConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateSessionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateSession',
    '/#X-Amz-Target=AWSGlue.CreateSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateTableMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateTable',
    '/#X-Amz-Target=AWSGlue.CreateTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateTableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateTable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateTableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateTriggerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateTrigger',
    '/#X-Amz-Target=AWSGlue.CreateTrigger',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateTrigger'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateTriggerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateUserDefinedFunctionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateUserDefinedFunction',
    '/#X-Amz-Target=AWSGlue.CreateUserDefinedFunction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateUserDefinedFunctionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateUserDefinedFunctionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateUserDefinedFunction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateUserDefinedFunctionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueCreateWorkflowMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateWorkflow',
    '/#X-Amz-Target=AWSGlue.CreateWorkflow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueCreateWorkflowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueCreateWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateWorkflow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueCreateWorkflow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueCreateWorkflowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteBlueprintMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteBlueprint',
    '/#X-Amz-Target=AWSGlue.DeleteBlueprint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteBlueprintMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteBlueprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteBlueprint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteBlueprint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteBlueprintMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteClassifierMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteClassifier',
    '/#X-Amz-Target=AWSGlue.DeleteClassifier',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteClassifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteClassifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteClassifier'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteClassifier<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteClassifierMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition',
    '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteColumnStatisticsForPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteColumnStatisticsForTableMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
    '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteColumnStatisticsForTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteColumnStatisticsForTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteColumnStatisticsForTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteColumnStatisticsForTableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteConnection',
    '/#X-Amz-Target=AWSGlue.DeleteConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteCrawlerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteCrawler',
    '/#X-Amz-Target=AWSGlue.DeleteCrawler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteCrawlerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteCrawlerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteCrawler'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteCrawlerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteCustomEntityTypeMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteCustomEntityType',
    '/#X-Amz-Target=AWSGlue.DeleteCustomEntityType',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteCustomEntityTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteCustomEntityTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteCustomEntityType'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteCustomEntityType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteCustomEntityTypeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteDataQualityRulesetMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset',
    '/#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteDataQualityRulesetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteDataQualityRulesetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteDataQualityRuleset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteDataQualityRulesetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteDatabaseMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteDatabase',
    '/#X-Amz-Target=AWSGlue.DeleteDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteDatabase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteDatabaseMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteDevEndpointMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteDevEndpoint',
    '/#X-Amz-Target=AWSGlue.DeleteDevEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteDevEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteDevEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteDevEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteDevEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteDevEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteJobMutationKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteJob', '/#X-Amz-Target=AWSGlue.DeleteJob', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueDeleteJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteJob'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteMLTransformMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteMLTransform',
    '/#X-Amz-Target=AWSGlue.DeleteMLTransform',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteMLTransformMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteMLTransformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteMLTransform'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteMLTransform<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteMLTransformMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeletePartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeletePartition',
    '/#X-Amz-Target=AWSGlue.DeletePartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeletePartitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeletePartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeletePartition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeletePartition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeletePartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeletePartitionIndexMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeletePartitionIndex',
    '/#X-Amz-Target=AWSGlue.DeletePartitionIndex',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeletePartitionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeletePartitionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeletePartitionIndex'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeletePartitionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeletePartitionIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteRegistryMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteRegistry',
    '/#X-Amz-Target=AWSGlue.DeleteRegistry',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteRegistryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteRegistryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteRegistry'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteRegistry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteRegistryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteResourcePolicy',
    '/#X-Amz-Target=AWSGlue.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteResourcePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteSchemaMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteSchema',
    '/#X-Amz-Target=AWSGlue.DeleteSchema',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteSchema'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteSchemaMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteSchemaVersionsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteSchemaVersions',
    '/#X-Amz-Target=AWSGlue.DeleteSchemaVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteSchemaVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteSchemaVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteSchemaVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteSchemaVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteSchemaVersionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteSecurityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration',
    '/#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteSecurityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteSecurityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteSecurityConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteSessionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteSession',
    '/#X-Amz-Target=AWSGlue.DeleteSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteTableMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteTable',
    '/#X-Amz-Target=AWSGlue.DeleteTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteTableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteTable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteTableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteTableVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteTableVersion',
    '/#X-Amz-Target=AWSGlue.DeleteTableVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteTableVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteTableVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteTableVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteTableVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteTableVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteTriggerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteTrigger',
    '/#X-Amz-Target=AWSGlue.DeleteTrigger',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteTrigger'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteTriggerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteUserDefinedFunctionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction',
    '/#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteUserDefinedFunctionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteUserDefinedFunctionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteUserDefinedFunction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteUserDefinedFunctionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueDeleteWorkflowMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteWorkflow',
    '/#X-Amz-Target=AWSGlue.DeleteWorkflow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueDeleteWorkflowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueDeleteWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteWorkflow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueDeleteWorkflow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueDeleteWorkflowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetBlueprintMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetBlueprint',
    '/#X-Amz-Target=AWSGlue.GetBlueprint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetBlueprintMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetBlueprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetBlueprint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetBlueprint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetBlueprintMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetBlueprintRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetBlueprintRun',
    '/#X-Amz-Target=AWSGlue.GetBlueprintRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetBlueprintRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetBlueprintRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetBlueprintRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetBlueprintRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetBlueprintRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetBlueprintRunsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetBlueprintRuns',
    '/#X-Amz-Target=AWSGlue.GetBlueprintRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetBlueprintRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetBlueprintRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetBlueprintRuns'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetBlueprintRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetBlueprintRunsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetCatalogImportStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetCatalogImportStatus',
    '/#X-Amz-Target=AWSGlue.GetCatalogImportStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetCatalogImportStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetCatalogImportStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCatalogImportStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetCatalogImportStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetCatalogImportStatusMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetClassifierMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetClassifier',
    '/#X-Amz-Target=AWSGlue.GetClassifier',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetClassifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetClassifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetClassifier'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetClassifier<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetClassifierMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetClassifiersMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetClassifiers',
    '/#X-Amz-Target=AWSGlue.GetClassifiers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetClassifiersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetClassifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetClassifiers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetClassifiers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetClassifiersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetColumnStatisticsForPartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition',
    '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetColumnStatisticsForPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetColumnStatisticsForPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetColumnStatisticsForPartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetColumnStatisticsForPartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetColumnStatisticsForTableMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable',
    '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetColumnStatisticsForTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetColumnStatisticsForTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetColumnStatisticsForTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetColumnStatisticsForTableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetConnection',
    '/#X-Amz-Target=AWSGlue.GetConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetConnectionsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetConnections',
    '/#X-Amz-Target=AWSGlue.GetConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetConnections'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetConnectionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetCrawlerMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetCrawler', '/#X-Amz-Target=AWSGlue.GetCrawler', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetCrawlerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetCrawlerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCrawler'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetCrawlerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetCrawlerMetricsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
    '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetCrawlerMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetCrawlerMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCrawlerMetrics'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetCrawlerMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetCrawlerMetricsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetCrawlersMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetCrawlers',
    '/#X-Amz-Target=AWSGlue.GetCrawlers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetCrawlersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetCrawlersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCrawlers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetCrawlers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetCrawlersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetCustomEntityTypeMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetCustomEntityType',
    '/#X-Amz-Target=AWSGlue.GetCustomEntityType',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetCustomEntityTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetCustomEntityTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCustomEntityType'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetCustomEntityType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetCustomEntityTypeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
    '/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDataCatalogEncryptionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDataQualityResultMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataQualityResult',
    '/#X-Amz-Target=AWSGlue.GetDataQualityResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDataQualityResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDataQualityResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDataQualityResult'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDataQualityResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetDataQualityResultMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun',
    '/#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDataQualityRuleRecommendationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDataQualityRulesetMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataQualityRuleset',
    '/#X-Amz-Target=AWSGlue.GetDataQualityRuleset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDataQualityRulesetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDataQualityRulesetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDataQualityRuleset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDataQualityRuleset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetDataQualityRulesetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun',
    '/#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDatabaseMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDatabase',
    '/#X-Amz-Target=AWSGlue.GetDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDatabase'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetDatabaseMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDatabasesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDatabases',
    '/#X-Amz-Target=AWSGlue.GetDatabases',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDatabasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDatabases'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDatabases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetDatabasesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDataflowGraphMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataflowGraph',
    '/#X-Amz-Target=AWSGlue.GetDataflowGraph',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDataflowGraphMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDataflowGraphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDataflowGraph'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDataflowGraph<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetDataflowGraphMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDevEndpointMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDevEndpoint',
    '/#X-Amz-Target=AWSGlue.GetDevEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDevEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDevEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDevEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDevEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetDevEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetDevEndpointsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDevEndpoints',
    '/#X-Amz-Target=AWSGlue.GetDevEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetDevEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetDevEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDevEndpoints'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetDevEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetDevEndpointsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetJobMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetJob', '/#X-Amz-Target=AWSGlue.GetJob', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJob'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetJobBookmarkMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetJobBookmark',
    '/#X-Amz-Target=AWSGlue.GetJobBookmark',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetJobBookmarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetJobBookmarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJobBookmark'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetJobBookmark<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetJobBookmarkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetJobRunMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobRun', '/#X-Amz-Target=AWSGlue.GetJobRun', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetJobRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetJobRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJobRun'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetJobRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetJobRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetJobRunsMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobRuns', '/#X-Amz-Target=AWSGlue.GetJobRuns', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetJobRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetJobRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJobRuns'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetJobRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetJobRunsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetJobsMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobs', '/#X-Amz-Target=AWSGlue.GetJobs', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJobs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetMLTaskRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetMLTaskRun',
    '/#X-Amz-Target=AWSGlue.GetMLTaskRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetMLTaskRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetMLTaskRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMLTaskRun'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetMLTaskRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetMLTaskRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetMLTaskRunsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetMLTaskRuns',
    '/#X-Amz-Target=AWSGlue.GetMLTaskRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetMLTaskRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetMLTaskRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMLTaskRuns'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetMLTaskRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetMLTaskRunsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetMLTransformMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetMLTransform',
    '/#X-Amz-Target=AWSGlue.GetMLTransform',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetMLTransformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetMLTransformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMLTransform'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetMLTransform<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetMLTransformMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetMLTransformsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetMLTransforms',
    '/#X-Amz-Target=AWSGlue.GetMLTransforms',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetMLTransformsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetMLTransformsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMLTransforms'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetMLTransforms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetMLTransformsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetMappingMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetMapping', '/#X-Amz-Target=AWSGlue.GetMapping', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetMappingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMapping'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetMappingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetPartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetPartition',
    '/#X-Amz-Target=AWSGlue.GetPartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetPartitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetPartition'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetPartition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetPartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetPartitionIndexesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetPartitionIndexes',
    '/#X-Amz-Target=AWSGlue.GetPartitionIndexes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetPartitionIndexesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetPartitionIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetPartitionIndexes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetPartitionIndexes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetPartitionIndexesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetPartitionsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetPartitions',
    '/#X-Amz-Target=AWSGlue.GetPartitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetPartitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetPartitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetPartitions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetPartitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetPartitionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetPlanMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetPlan', '/#X-Amz-Target=AWSGlue.GetPlan', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetPlan'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetPlan<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetPlanMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetRegistryMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetRegistry',
    '/#X-Amz-Target=AWSGlue.GetRegistry',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetRegistryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetRegistryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetRegistry'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetRegistry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetRegistryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetResourcePoliciesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetResourcePolicies',
    '/#X-Amz-Target=AWSGlue.GetResourcePolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetResourcePoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetResourcePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetResourcePolicies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetResourcePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetResourcePoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetResourcePolicy',
    '/#X-Amz-Target=AWSGlue.GetResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetResourcePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetSchemaMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetSchema', '/#X-Amz-Target=AWSGlue.GetSchema', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSchema'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetSchemaMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetSchemaByDefinitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSchemaByDefinition',
    '/#X-Amz-Target=AWSGlue.GetSchemaByDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetSchemaByDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetSchemaByDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSchemaByDefinition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetSchemaByDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetSchemaByDefinitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetSchemaVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSchemaVersion',
    '/#X-Amz-Target=AWSGlue.GetSchemaVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetSchemaVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetSchemaVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSchemaVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetSchemaVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetSchemaVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetSchemaVersionsDiffMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff',
    '/#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetSchemaVersionsDiffMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetSchemaVersionsDiffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetSchemaVersionsDiff<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetSchemaVersionsDiffMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetSecurityConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSecurityConfiguration',
    '/#X-Amz-Target=AWSGlue.GetSecurityConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetSecurityConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetSecurityConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSecurityConfiguration'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetSecurityConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetSecurityConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
    '/#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetSecurityConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetSecurityConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSecurityConfigurations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetSecurityConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetSecurityConfigurationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetSessionMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetSession', '/#X-Amz-Target=AWSGlue.GetSession', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSession'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetStatementMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetStatement',
    '/#X-Amz-Target=AWSGlue.GetStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetStatementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetStatement'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetStatement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetStatementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetTableMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetTable', '/#X-Amz-Target=AWSGlue.GetTable', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetTableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetTableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetTableVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetTableVersion',
    '/#X-Amz-Target=AWSGlue.GetTableVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetTableVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetTableVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTableVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetTableVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetTableVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetTableVersionsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetTableVersions',
    '/#X-Amz-Target=AWSGlue.GetTableVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetTableVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetTableVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTableVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetTableVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetTableVersionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetTablesMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetTables', '/#X-Amz-Target=AWSGlue.GetTables', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetTablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTables'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetTables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetTablesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetTagsMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetTags', '/#X-Amz-Target=AWSGlue.GetTags', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetTagsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetTriggerMutationKey() {
  return ['#X-Amz-Target=AWSGlue.GetTrigger', '/#X-Amz-Target=AWSGlue.GetTrigger', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueGetTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTrigger'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetTriggerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetTriggersMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetTriggers',
    '/#X-Amz-Target=AWSGlue.GetTriggers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetTriggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTriggers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetTriggers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetTriggersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetUnfilteredPartitionMetadataMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata',
    '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetUnfilteredPartitionMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetUnfilteredPartitionMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetUnfilteredPartitionMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetUnfilteredPartitionMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata',
    '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetUnfilteredPartitionsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetUnfilteredTableMetadataMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata',
    '/#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetUnfilteredTableMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetUnfilteredTableMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetUnfilteredTableMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetUnfilteredTableMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetUserDefinedFunctionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUserDefinedFunction',
    '/#X-Amz-Target=AWSGlue.GetUserDefinedFunction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetUserDefinedFunctionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetUserDefinedFunctionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetUserDefinedFunction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetUserDefinedFunction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetUserDefinedFunctionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetUserDefinedFunctionsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUserDefinedFunctions',
    '/#X-Amz-Target=AWSGlue.GetUserDefinedFunctions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetUserDefinedFunctionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetUserDefinedFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetUserDefinedFunctions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetUserDefinedFunctionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetWorkflowMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetWorkflow',
    '/#X-Amz-Target=AWSGlue.GetWorkflow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetWorkflowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetWorkflow'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetWorkflow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetWorkflowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetWorkflowRun',
    '/#X-Amz-Target=AWSGlue.GetWorkflowRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetWorkflowRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetWorkflowRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetWorkflowRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetWorkflowRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunPropertiesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetWorkflowRunProperties',
    '/#X-Amz-Target=AWSGlue.GetWorkflowRunProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetWorkflowRunPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetWorkflowRunProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetWorkflowRunPropertiesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetWorkflowRuns',
    '/#X-Amz-Target=AWSGlue.GetWorkflowRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueGetWorkflowRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.GetWorkflowRuns'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueGetWorkflowRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueGetWorkflowRunsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueImportCatalogToGlueMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ImportCatalogToGlue',
    '/#X-Amz-Target=AWSGlue.ImportCatalogToGlue',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueImportCatalogToGlueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueImportCatalogToGlueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ImportCatalogToGlue'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueImportCatalogToGlue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueImportCatalogToGlueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListBlueprintsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListBlueprints',
    '/#X-Amz-Target=AWSGlue.ListBlueprints',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListBlueprintsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListBlueprintsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListBlueprints'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListBlueprints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListBlueprintsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListCrawlersMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListCrawlers',
    '/#X-Amz-Target=AWSGlue.ListCrawlers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListCrawlersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListCrawlersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListCrawlers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListCrawlers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListCrawlersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListCrawlsMutationKey() {
  return ['#X-Amz-Target=AWSGlue.ListCrawls', '/#X-Amz-Target=AWSGlue.ListCrawls', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueListCrawlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListCrawlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListCrawls'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListCrawls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListCrawlsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListCustomEntityTypesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
    '/#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListCustomEntityTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListCustomEntityTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListCustomEntityTypes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListCustomEntityTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListCustomEntityTypesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListDataQualityResultsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDataQualityResults',
    '/#X-Amz-Target=AWSGlue.ListDataQualityResults',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListDataQualityResultsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListDataQualityResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListDataQualityResults'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListDataQualityResults<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListDataQualityResultsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
    '/#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListDataQualityRuleRecommendationRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
    '/#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListDataQualityRulesetEvaluationRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListDataQualityRulesetsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDataQualityRulesets',
    '/#X-Amz-Target=AWSGlue.ListDataQualityRulesets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListDataQualityRulesetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListDataQualityRulesetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListDataQualityRulesets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListDataQualityRulesets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListDataQualityRulesetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListDevEndpointsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDevEndpoints',
    '/#X-Amz-Target=AWSGlue.ListDevEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListDevEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListDevEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListDevEndpoints'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListDevEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListDevEndpointsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListJobsMutationKey() {
  return ['#X-Amz-Target=AWSGlue.ListJobs', '/#X-Amz-Target=AWSGlue.ListJobs', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueListJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListJobs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListMLTransformsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListMLTransforms',
    '/#X-Amz-Target=AWSGlue.ListMLTransforms',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListMLTransformsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListMLTransformsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListMLTransforms'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListMLTransforms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListMLTransformsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListRegistriesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListRegistries',
    '/#X-Amz-Target=AWSGlue.ListRegistries',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListRegistriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListRegistriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListRegistries'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListRegistries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListRegistriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListSchemaVersionsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListSchemaVersions',
    '/#X-Amz-Target=AWSGlue.ListSchemaVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListSchemaVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListSchemaVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListSchemaVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListSchemaVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListSchemaVersionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListSchemasMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListSchemas',
    '/#X-Amz-Target=AWSGlue.ListSchemas',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListSchemasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListSchemas'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListSchemas<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListSchemasMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListSessionsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListSessions',
    '/#X-Amz-Target=AWSGlue.ListSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListSessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListSessionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListStatementsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListStatements',
    '/#X-Amz-Target=AWSGlue.ListStatements',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListStatementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListStatementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListStatements'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListStatements<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListStatementsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListTriggersMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListTriggers',
    '/#X-Amz-Target=AWSGlue.ListTriggers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListTriggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListTriggers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListTriggers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListTriggersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueListWorkflowsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListWorkflows',
    '/#X-Amz-Target=AWSGlue.ListWorkflows',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueListWorkflowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueListWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ListWorkflows'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueListWorkflows<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueListWorkflowsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGluePutDataCatalogEncryptionSettingsMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings',
    '/#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGluePutDataCatalogEncryptionSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGluePutDataCatalogEncryptionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGluePutDataCatalogEncryptionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGluePutDataCatalogEncryptionSettingsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGluePutResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.PutResourcePolicy',
    '/#X-Amz-Target=AWSGlue.PutResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGluePutResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGluePutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.PutResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGluePutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGluePutResourcePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGluePutSchemaVersionMetadataMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
    '/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGluePutSchemaVersionMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGluePutSchemaVersionMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGluePutSchemaVersionMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGluePutSchemaVersionMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGluePutWorkflowRunPropertiesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.PutWorkflowRunProperties',
    '/#X-Amz-Target=AWSGlue.PutWorkflowRunProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGluePutWorkflowRunPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGluePutWorkflowRunPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGluePutWorkflowRunProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGluePutWorkflowRunPropertiesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueQuerySchemaVersionMetadataMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata',
    '/#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueQuerySchemaVersionMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueQuerySchemaVersionMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueQuerySchemaVersionMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueQuerySchemaVersionMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueRegisterSchemaVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.RegisterSchemaVersion',
    '/#X-Amz-Target=AWSGlue.RegisterSchemaVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueRegisterSchemaVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueRegisterSchemaVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.RegisterSchemaVersion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueRegisterSchemaVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueRegisterSchemaVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueRemoveSchemaVersionMetadataMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata',
    '/#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueRemoveSchemaVersionMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueRemoveSchemaVersionMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueRemoveSchemaVersionMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueRemoveSchemaVersionMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueResetJobBookmarkMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ResetJobBookmark',
    '/#X-Amz-Target=AWSGlue.ResetJobBookmark',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueResetJobBookmarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueResetJobBookmarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ResetJobBookmark'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueResetJobBookmark<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueResetJobBookmarkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueResumeWorkflowRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.ResumeWorkflowRun',
    '/#X-Amz-Target=AWSGlue.ResumeWorkflowRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueResumeWorkflowRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueResumeWorkflowRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.ResumeWorkflowRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueResumeWorkflowRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueResumeWorkflowRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueRunStatementMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.RunStatement',
    '/#X-Amz-Target=AWSGlue.RunStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueRunStatementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueRunStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.RunStatement'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueRunStatement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueRunStatementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueSearchTablesMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.SearchTables',
    '/#X-Amz-Target=AWSGlue.SearchTables',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueSearchTablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueSearchTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.SearchTables'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueSearchTables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueSearchTablesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartBlueprintRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartBlueprintRun',
    '/#X-Amz-Target=AWSGlue.StartBlueprintRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartBlueprintRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartBlueprintRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartBlueprintRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartBlueprintRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartBlueprintRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartCrawlerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartCrawler',
    '/#X-Amz-Target=AWSGlue.StartCrawler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartCrawlerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartCrawlerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartCrawler'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartCrawlerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartCrawlerScheduleMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
    '/#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartCrawlerScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartCrawlerScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartCrawlerSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartCrawlerSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartCrawlerScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun',
    '/#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartDataQualityRuleRecommendationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun',
    '/#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartExportLabelsTaskRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun',
    '/#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartExportLabelsTaskRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartExportLabelsTaskRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartExportLabelsTaskRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartExportLabelsTaskRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartImportLabelsTaskRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun',
    '/#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartImportLabelsTaskRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartImportLabelsTaskRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartImportLabelsTaskRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartImportLabelsTaskRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartJobRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartJobRun',
    '/#X-Amz-Target=AWSGlue.StartJobRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartJobRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartJobRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartJobRun'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartJobRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartJobRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartMLEvaluationTaskRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun',
    '/#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartMLEvaluationTaskRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartMLEvaluationTaskRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartMLEvaluationTaskRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartMLEvaluationTaskRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun',
    '/#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartTriggerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartTrigger',
    '/#X-Amz-Target=AWSGlue.StartTrigger',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartTrigger'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartTriggerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStartWorkflowRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartWorkflowRun',
    '/#X-Amz-Target=AWSGlue.StartWorkflowRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStartWorkflowRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStartWorkflowRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StartWorkflowRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStartWorkflowRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStartWorkflowRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStopCrawlerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopCrawler',
    '/#X-Amz-Target=AWSGlue.StopCrawler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStopCrawlerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStopCrawlerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StopCrawler'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStopCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStopCrawlerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStopCrawlerScheduleMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
    '/#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStopCrawlerScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStopCrawlerScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StopCrawlerSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStopCrawlerSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStopCrawlerScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStopSessionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopSession',
    '/#X-Amz-Target=AWSGlue.StopSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStopSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStopSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StopSession'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStopSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStopSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStopTriggerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopTrigger',
    '/#X-Amz-Target=AWSGlue.StopTrigger',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStopTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStopTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StopTrigger'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStopTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStopTriggerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueStopWorkflowRunMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopWorkflowRun',
    '/#X-Amz-Target=AWSGlue.StopWorkflowRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueStopWorkflowRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueStopWorkflowRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.StopWorkflowRun'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueStopWorkflowRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueStopWorkflowRunMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.TagResource',
    '/#X-Amz-Target=AWSGlue.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.TagResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueTagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UntagResource',
    '/#X-Amz-Target=AWSGlue.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateBlueprintMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateBlueprint',
    '/#X-Amz-Target=AWSGlue.UpdateBlueprint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateBlueprintMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateBlueprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateBlueprint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateBlueprint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateBlueprintMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateClassifierMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateClassifier',
    '/#X-Amz-Target=AWSGlue.UpdateClassifier',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateClassifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateClassifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateClassifier'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateClassifier<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateClassifierMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition',
    '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateColumnStatisticsForPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateColumnStatisticsForTableMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable',
    '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateColumnStatisticsForTableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateColumnStatisticsForTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateColumnStatisticsForTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateColumnStatisticsForTableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateConnectionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateConnection',
    '/#X-Amz-Target=AWSGlue.UpdateConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateCrawlerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateCrawler',
    '/#X-Amz-Target=AWSGlue.UpdateCrawler',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateCrawlerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateCrawlerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateCrawler'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateCrawlerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateCrawlerScheduleMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
    '/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateCrawlerScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateCrawlerScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateCrawlerSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateCrawlerScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateDataQualityRulesetMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset',
    '/#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateDataQualityRulesetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateDataQualityRulesetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateDataQualityRuleset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateDataQualityRulesetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateDatabaseMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateDatabase',
    '/#X-Amz-Target=AWSGlue.UpdateDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateDatabase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateDatabaseMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateDevEndpointMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateDevEndpoint',
    '/#X-Amz-Target=AWSGlue.UpdateDevEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateDevEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateDevEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateDevEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateDevEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateDevEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateJobMutationKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateJob', '/#X-Amz-Target=AWSGlue.UpdateJob', 'POST'] as const
}

export function getPostXAmzTargetAWSGlueUpdateJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateJob'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateJobFromSourceControlMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl',
    '/#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateJobFromSourceControlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateJobFromSourceControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateJobFromSourceControl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateJobFromSourceControlMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateMLTransformMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateMLTransform',
    '/#X-Amz-Target=AWSGlue.UpdateMLTransform',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateMLTransformMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateMLTransformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateMLTransform'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateMLTransform<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateMLTransformMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdatePartitionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdatePartition',
    '/#X-Amz-Target=AWSGlue.UpdatePartition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdatePartitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdatePartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdatePartition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdatePartition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdatePartitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateRegistryMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateRegistry',
    '/#X-Amz-Target=AWSGlue.UpdateRegistry',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateRegistryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateRegistryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateRegistry'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateRegistry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateRegistryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateSchemaMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateSchema',
    '/#X-Amz-Target=AWSGlue.UpdateSchema',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateSchema'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateSchemaMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateSourceControlFromJobMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob',
    '/#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateSourceControlFromJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateSourceControlFromJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateSourceControlFromJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateSourceControlFromJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateTableMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateTable',
    '/#X-Amz-Target=AWSGlue.UpdateTable',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateTableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateTable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateTableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateTriggerMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateTrigger',
    '/#X-Amz-Target=AWSGlue.UpdateTrigger',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateTrigger'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateTriggerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateUserDefinedFunctionMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction',
    '/#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateUserDefinedFunctionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateUserDefinedFunctionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateUserDefinedFunction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateUserDefinedFunctionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSGlueUpdateWorkflowMutationKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateWorkflow',
    '/#X-Amz-Target=AWSGlue.UpdateWorkflow',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSGlueUpdateWorkflowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSGlueUpdateWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateWorkflow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSGlueUpdateWorkflow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSGlueUpdateWorkflowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
