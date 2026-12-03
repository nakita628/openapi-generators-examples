import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSGlueBatchCreatePartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchCreatePartition',
    '/#X-Amz-Target=AWSGlue.BatchCreatePartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchCreatePartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchCreatePartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchCreatePartition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchCreatePartition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchDeleteConnectionKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchDeleteConnection',
    '/#X-Amz-Target=AWSGlue.BatchDeleteConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchDeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchDeleteConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchDeleteConnection'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchDeletePartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchDeletePartition',
    '/#X-Amz-Target=AWSGlue.BatchDeletePartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchDeletePartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchDeletePartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeletePartition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchDeletePartition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchDeleteTableKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchDeleteTable',
    '/#X-Amz-Target=AWSGlue.BatchDeleteTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchDeleteTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchDeleteTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchDeleteTable'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchDeleteTableVersionKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchDeleteTableVersion',
    '/#X-Amz-Target=AWSGlue.BatchDeleteTableVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchDeleteTableVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchDeleteTableVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchDeleteTableVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetBlueprintsKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetBlueprints',
    '/#X-Amz-Target=AWSGlue.BatchGetBlueprints',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetBlueprints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetBlueprintsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetBlueprints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetBlueprints'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetCrawlersKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetCrawlers',
    '/#X-Amz-Target=AWSGlue.BatchGetCrawlers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetCrawlers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetCrawlersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCrawlers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetCrawlers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetCustomEntityTypesKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes',
    '/#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetCustomEntityTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetCustomEntityTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetDataQualityResultKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetDataQualityResult',
    '/#X-Amz-Target=AWSGlue.BatchGetDataQualityResult',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetDataQualityResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetDataQualityResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDataQualityResult']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.BatchGetDataQualityResult'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetDevEndpointsKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetDevEndpoints',
    '/#X-Amz-Target=AWSGlue.BatchGetDevEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetDevEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetDevEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetDevEndpoints'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetJobsKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetJobs',
    '/#X-Amz-Target=AWSGlue.BatchGetJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetJobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetPartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetPartition',
    '/#X-Amz-Target=AWSGlue.BatchGetPartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetPartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetPartition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetPartition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetTriggersKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetTriggers',
    '/#X-Amz-Target=AWSGlue.BatchGetTriggers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetTriggers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetTriggers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetTriggers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchGetWorkflowsKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchGetWorkflows',
    '/#X-Amz-Target=AWSGlue.BatchGetWorkflows',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchGetWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchGetWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchGetWorkflows']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchGetWorkflows'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchStopJobRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchStopJobRun',
    '/#X-Amz-Target=AWSGlue.BatchStopJobRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchStopJobRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchStopJobRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchStopJobRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchStopJobRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueBatchUpdatePartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.BatchUpdatePartition',
    '/#X-Amz-Target=AWSGlue.BatchUpdatePartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueBatchUpdatePartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueBatchUpdatePartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.BatchUpdatePartition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.BatchUpdatePartition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun',
    '/#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun',
    '/#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCancelMLTaskRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.CancelMLTaskRun',
    '/#X-Amz-Target=AWSGlue.CancelMLTaskRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCancelMLTaskRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCancelMLTaskRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelMLTaskRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CancelMLTaskRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCancelStatementKey() {
  return [
    '#X-Amz-Target=AWSGlue.CancelStatement',
    '/#X-Amz-Target=AWSGlue.CancelStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCancelStatement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCancelStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CancelStatement']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CancelStatement'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCheckSchemaVersionValidityKey() {
  return [
    '#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity',
    '/#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCheckSchemaVersionValidity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCheckSchemaVersionValidityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateBlueprintKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateBlueprint',
    '/#X-Amz-Target=AWSGlue.CreateBlueprint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateBlueprint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateBlueprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateBlueprint']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateBlueprint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateClassifierKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateClassifier',
    '/#X-Amz-Target=AWSGlue.CreateClassifier',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateClassifier<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateClassifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateClassifier']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateClassifier'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateConnectionKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateConnection',
    '/#X-Amz-Target=AWSGlue.CreateConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateConnection'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateCrawlerKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateCrawler',
    '/#X-Amz-Target=AWSGlue.CreateCrawler',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateCrawlerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCrawler']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateCrawler'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateCustomEntityTypeKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateCustomEntityType',
    '/#X-Amz-Target=AWSGlue.CreateCustomEntityType',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateCustomEntityType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateCustomEntityTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateCustomEntityType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateCustomEntityType'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateDataQualityRulesetKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateDataQualityRuleset',
    '/#X-Amz-Target=AWSGlue.CreateDataQualityRuleset',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateDataQualityRuleset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateDataQualityRulesetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateDataQualityRuleset'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateDatabaseKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateDatabase',
    '/#X-Amz-Target=AWSGlue.CreateDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDatabase']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateDatabase'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateDevEndpointKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateDevEndpoint',
    '/#X-Amz-Target=AWSGlue.CreateDevEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateDevEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateDevEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateDevEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateDevEndpoint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateJobKey() {
  return ['#X-Amz-Target=AWSGlue.CreateJob', '/#X-Amz-Target=AWSGlue.CreateJob', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueCreateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateMLTransformKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateMLTransform',
    '/#X-Amz-Target=AWSGlue.CreateMLTransform',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateMLTransform<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateMLTransformKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateMLTransform']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateMLTransform'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreatePartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreatePartition',
    '/#X-Amz-Target=AWSGlue.CreatePartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreatePartition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreatePartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartition']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreatePartition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreatePartitionIndexKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreatePartitionIndex',
    '/#X-Amz-Target=AWSGlue.CreatePartitionIndex',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreatePartitionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreatePartitionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreatePartitionIndex']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreatePartitionIndex'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateRegistryKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateRegistry',
    '/#X-Amz-Target=AWSGlue.CreateRegistry',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateRegistry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateRegistryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateRegistry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateRegistry'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateSchemaKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateSchema',
    '/#X-Amz-Target=AWSGlue.CreateSchema',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSchema']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateSchema'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateScriptKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateScript',
    '/#X-Amz-Target=AWSGlue.CreateScript',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateScriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateScript']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateScript'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateSecurityConfigurationKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
    '/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateSecurityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateSecurityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.CreateSecurityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateSessionKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateSession',
    '/#X-Amz-Target=AWSGlue.CreateSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateSession']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateSession'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateTableKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateTable',
    '/#X-Amz-Target=AWSGlue.CreateTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateTable'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateTriggerKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateTrigger',
    '/#X-Amz-Target=AWSGlue.CreateTrigger',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateTrigger']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateTrigger'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateUserDefinedFunctionKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateUserDefinedFunction',
    '/#X-Amz-Target=AWSGlue.CreateUserDefinedFunction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateUserDefinedFunction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateUserDefinedFunctionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.CreateUserDefinedFunction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.CreateUserDefinedFunction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueCreateWorkflowKey() {
  return [
    '#X-Amz-Target=AWSGlue.CreateWorkflow',
    '/#X-Amz-Target=AWSGlue.CreateWorkflow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueCreateWorkflow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueCreateWorkflowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.CreateWorkflow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.CreateWorkflow'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteBlueprintKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteBlueprint',
    '/#X-Amz-Target=AWSGlue.DeleteBlueprint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteBlueprint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteBlueprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteBlueprint']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteBlueprint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteClassifierKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteClassifier',
    '/#X-Amz-Target=AWSGlue.DeleteClassifier',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteClassifier<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteClassifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteClassifier']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteClassifier'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition',
    '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteColumnStatisticsForPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteColumnStatisticsForPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteColumnStatisticsForTableKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
    '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteColumnStatisticsForTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteColumnStatisticsForTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteConnectionKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteConnection',
    '/#X-Amz-Target=AWSGlue.DeleteConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteConnection'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteCrawlerKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteCrawler',
    '/#X-Amz-Target=AWSGlue.DeleteCrawler',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteCrawlerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCrawler']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteCrawler'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteCustomEntityTypeKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteCustomEntityType',
    '/#X-Amz-Target=AWSGlue.DeleteCustomEntityType',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteCustomEntityType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteCustomEntityTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteCustomEntityType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteCustomEntityType'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteDataQualityRulesetKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset',
    '/#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteDataQualityRuleset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteDataQualityRulesetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteDatabaseKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteDatabase',
    '/#X-Amz-Target=AWSGlue.DeleteDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDatabase']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteDatabase'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteDevEndpointKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteDevEndpoint',
    '/#X-Amz-Target=AWSGlue.DeleteDevEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteDevEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteDevEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteDevEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteDevEndpoint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteJobKey() {
  return ['#X-Amz-Target=AWSGlue.DeleteJob', '/#X-Amz-Target=AWSGlue.DeleteJob', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueDeleteJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteMLTransformKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteMLTransform',
    '/#X-Amz-Target=AWSGlue.DeleteMLTransform',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteMLTransform<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteMLTransformKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteMLTransform']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteMLTransform'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeletePartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeletePartition',
    '/#X-Amz-Target=AWSGlue.DeletePartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeletePartition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeletePartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartition']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeletePartition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeletePartitionIndexKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeletePartitionIndex',
    '/#X-Amz-Target=AWSGlue.DeletePartitionIndex',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeletePartitionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeletePartitionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeletePartitionIndex']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeletePartitionIndex'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteRegistryKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteRegistry',
    '/#X-Amz-Target=AWSGlue.DeleteRegistry',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteRegistry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteRegistryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteRegistry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteRegistry'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteResourcePolicyKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteResourcePolicy',
    '/#X-Amz-Target=AWSGlue.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteResourcePolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteSchemaKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteSchema',
    '/#X-Amz-Target=AWSGlue.DeleteSchema',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchema']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteSchema'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteSchemaVersionsKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteSchemaVersions',
    '/#X-Amz-Target=AWSGlue.DeleteSchemaVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteSchemaVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteSchemaVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteSchemaVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteSchemaVersions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteSecurityConfigurationKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration',
    '/#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteSecurityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteSessionKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteSession',
    '/#X-Amz-Target=AWSGlue.DeleteSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteSession']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteSession'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteTableKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteTable',
    '/#X-Amz-Target=AWSGlue.DeleteTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteTable'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteTableVersionKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteTableVersion',
    '/#X-Amz-Target=AWSGlue.DeleteTableVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteTableVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteTableVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteTableVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteTableVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteTriggerKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteTrigger',
    '/#X-Amz-Target=AWSGlue.DeleteTrigger',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteTrigger']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteTrigger'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteUserDefinedFunctionKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction',
    '/#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteUserDefinedFunction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteUserDefinedFunctionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueDeleteWorkflowKey() {
  return [
    '#X-Amz-Target=AWSGlue.DeleteWorkflow',
    '/#X-Amz-Target=AWSGlue.DeleteWorkflow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueDeleteWorkflow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueDeleteWorkflowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.DeleteWorkflow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.DeleteWorkflow'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetBlueprintKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetBlueprint',
    '/#X-Amz-Target=AWSGlue.GetBlueprint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetBlueprint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetBlueprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprint']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetBlueprint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetBlueprintRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetBlueprintRun',
    '/#X-Amz-Target=AWSGlue.GetBlueprintRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetBlueprintRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetBlueprintRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetBlueprintRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetBlueprintRunsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetBlueprintRuns',
    '/#X-Amz-Target=AWSGlue.GetBlueprintRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetBlueprintRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetBlueprintRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetBlueprintRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetBlueprintRuns'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetCatalogImportStatusKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetCatalogImportStatus',
    '/#X-Amz-Target=AWSGlue.GetCatalogImportStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetCatalogImportStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetCatalogImportStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCatalogImportStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCatalogImportStatus'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetClassifierKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetClassifier',
    '/#X-Amz-Target=AWSGlue.GetClassifier',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetClassifier<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetClassifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifier']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetClassifier'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetClassifiersKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetClassifiers',
    '/#X-Amz-Target=AWSGlue.GetClassifiers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetClassifiers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetClassifiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetClassifiers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetClassifiers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetColumnStatisticsForPartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition',
    '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetColumnStatisticsForPartition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetColumnStatisticsForPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetColumnStatisticsForTableKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable',
    '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetColumnStatisticsForTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetColumnStatisticsForTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetConnectionKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetConnection',
    '/#X-Amz-Target=AWSGlue.GetConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetConnection'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetConnectionsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetConnections',
    '/#X-Amz-Target=AWSGlue.GetConnections',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetConnections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetConnections'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetCrawlerKey() {
  return ['#X-Amz-Target=AWSGlue.GetCrawler', '/#X-Amz-Target=AWSGlue.GetCrawler', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetCrawlerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawler']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCrawler'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetCrawlerMetricsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
    '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetCrawlerMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetCrawlerMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCrawlerMetrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCrawlerMetrics'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetCrawlersKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetCrawlers',
    '/#X-Amz-Target=AWSGlue.GetCrawlers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetCrawlers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetCrawlersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCrawlers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCrawlers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetCustomEntityTypeKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetCustomEntityType',
    '/#X-Amz-Target=AWSGlue.GetCustomEntityType',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetCustomEntityType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetCustomEntityTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetCustomEntityType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetCustomEntityType'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
    '/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDataCatalogEncryptionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDataCatalogEncryptionSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDataQualityResultKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataQualityResult',
    '/#X-Amz-Target=AWSGlue.GetDataQualityResult',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDataQualityResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDataQualityResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityResult']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDataQualityResult'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun',
    '/#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDataQualityRuleRecommendationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDataQualityRuleRecommendationRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDataQualityRulesetKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataQualityRuleset',
    '/#X-Amz-Target=AWSGlue.GetDataQualityRuleset',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDataQualityRuleset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDataQualityRulesetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRuleset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDataQualityRuleset'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun',
    '/#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDatabaseKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDatabase',
    '/#X-Amz-Target=AWSGlue.GetDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabase']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDatabase'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDatabasesKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDatabases',
    '/#X-Amz-Target=AWSGlue.GetDatabases',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDatabases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDatabases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDatabases'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDataflowGraphKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDataflowGraph',
    '/#X-Amz-Target=AWSGlue.GetDataflowGraph',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDataflowGraph<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDataflowGraphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetDataflowGraph']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDataflowGraph'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDevEndpointKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDevEndpoint',
    '/#X-Amz-Target=AWSGlue.GetDevEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDevEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDevEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoint']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDevEndpoint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetDevEndpointsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetDevEndpoints',
    '/#X-Amz-Target=AWSGlue.GetDevEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetDevEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetDevEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetDevEndpoints']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetDevEndpoints'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetJobKey() {
  return ['#X-Amz-Target=AWSGlue.GetJob', '/#X-Amz-Target=AWSGlue.GetJob', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetJobBookmarkKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetJobBookmark',
    '/#X-Amz-Target=AWSGlue.GetJobBookmark',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetJobBookmark<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetJobBookmarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobBookmark']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJobBookmark'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetJobRunKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobRun', '/#X-Amz-Target=AWSGlue.GetJobRun', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetJobRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetJobRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJobRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetJobRunsKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobRuns', '/#X-Amz-Target=AWSGlue.GetJobRuns', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetJobRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetJobRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobRuns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJobRuns'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetJobsKey() {
  return ['#X-Amz-Target=AWSGlue.GetJobs', '/#X-Amz-Target=AWSGlue.GetJobs', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetJobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetMLTaskRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetMLTaskRun',
    '/#X-Amz-Target=AWSGlue.GetMLTaskRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetMLTaskRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetMLTaskRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMLTaskRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetMLTaskRunsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetMLTaskRuns',
    '/#X-Amz-Target=AWSGlue.GetMLTaskRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetMLTaskRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetMLTaskRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTaskRuns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMLTaskRuns'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetMLTransformKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetMLTransform',
    '/#X-Amz-Target=AWSGlue.GetMLTransform',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetMLTransform<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetMLTransformKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransform']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMLTransform'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetMLTransformsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetMLTransforms',
    '/#X-Amz-Target=AWSGlue.GetMLTransforms',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetMLTransforms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetMLTransformsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMLTransforms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMLTransforms'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetMappingKey() {
  return ['#X-Amz-Target=AWSGlue.GetMapping', '/#X-Amz-Target=AWSGlue.GetMapping', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetMapping']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetMapping'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetPartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetPartition',
    '/#X-Amz-Target=AWSGlue.GetPartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetPartition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartition']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetPartition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetPartitionIndexesKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetPartitionIndexes',
    '/#X-Amz-Target=AWSGlue.GetPartitionIndexes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetPartitionIndexes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetPartitionIndexesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetPartitionIndexes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetPartitionIndexes'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetPartitionsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetPartitions',
    '/#X-Amz-Target=AWSGlue.GetPartitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetPartitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetPartitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPartitions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetPartitions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetPlanKey() {
  return ['#X-Amz-Target=AWSGlue.GetPlan', '/#X-Amz-Target=AWSGlue.GetPlan', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetPlan<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetPlan']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetPlan'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetRegistryKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetRegistry',
    '/#X-Amz-Target=AWSGlue.GetRegistry',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetRegistry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetRegistryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetRegistry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetRegistry'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetResourcePoliciesKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetResourcePolicies',
    '/#X-Amz-Target=AWSGlue.GetResourcePolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetResourcePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetResourcePoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetResourcePolicies'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetResourcePolicyKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetResourcePolicy',
    '/#X-Amz-Target=AWSGlue.GetResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetResourcePolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetSchemaKey() {
  return ['#X-Amz-Target=AWSGlue.GetSchema', '/#X-Amz-Target=AWSGlue.GetSchema', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchema']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSchema'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetSchemaByDefinitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSchemaByDefinition',
    '/#X-Amz-Target=AWSGlue.GetSchemaByDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetSchemaByDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetSchemaByDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaByDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSchemaByDefinition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetSchemaVersionKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSchemaVersion',
    '/#X-Amz-Target=AWSGlue.GetSchemaVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetSchemaVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetSchemaVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSchemaVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetSchemaVersionsDiffKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff',
    '/#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetSchemaVersionsDiff<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetSchemaVersionsDiffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetSecurityConfigurationKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSecurityConfiguration',
    '/#X-Amz-Target=AWSGlue.GetSecurityConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetSecurityConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetSecurityConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSecurityConfiguration'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetSecurityConfigurationsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
    '/#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetSecurityConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetSecurityConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetSecurityConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetSecurityConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetSessionKey() {
  return ['#X-Amz-Target=AWSGlue.GetSession', '/#X-Amz-Target=AWSGlue.GetSession', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetSession']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetSession'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetStatementKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetStatement',
    '/#X-Amz-Target=AWSGlue.GetStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetStatement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetStatement']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetStatement'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetTableKey() {
  return ['#X-Amz-Target=AWSGlue.GetTable', '/#X-Amz-Target=AWSGlue.GetTable', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTable'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetTableVersionKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetTableVersion',
    '/#X-Amz-Target=AWSGlue.GetTableVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetTableVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetTableVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersion']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTableVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetTableVersionsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetTableVersions',
    '/#X-Amz-Target=AWSGlue.GetTableVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetTableVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetTableVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetTableVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTableVersions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetTablesKey() {
  return ['#X-Amz-Target=AWSGlue.GetTables', '/#X-Amz-Target=AWSGlue.GetTables', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetTables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTables'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetTagsKey() {
  return ['#X-Amz-Target=AWSGlue.GetTags', '/#X-Amz-Target=AWSGlue.GetTags', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTags'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetTriggerKey() {
  return ['#X-Amz-Target=AWSGlue.GetTrigger', '/#X-Amz-Target=AWSGlue.GetTrigger', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueGetTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTrigger']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTrigger'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetTriggersKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetTriggers',
    '/#X-Amz-Target=AWSGlue.GetTriggers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetTriggers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetTriggers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetTriggers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetUnfilteredPartitionMetadataKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata',
    '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetUnfilteredPartitionMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetUnfilteredPartitionMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata',
    '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetUnfilteredPartitionsMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetUnfilteredPartitionsMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetUnfilteredTableMetadataKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata',
    '/#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetUnfilteredTableMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetUnfilteredTableMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetUserDefinedFunctionKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUserDefinedFunction',
    '/#X-Amz-Target=AWSGlue.GetUserDefinedFunction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetUserDefinedFunction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetUserDefinedFunctionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetUserDefinedFunction'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetUserDefinedFunctionsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetUserDefinedFunctions',
    '/#X-Amz-Target=AWSGlue.GetUserDefinedFunctions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetUserDefinedFunctions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetUserDefinedFunctionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetUserDefinedFunctions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetWorkflowKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetWorkflow',
    '/#X-Amz-Target=AWSGlue.GetWorkflow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetWorkflow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetWorkflowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetWorkflow'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetWorkflowRun',
    '/#X-Amz-Target=AWSGlue.GetWorkflowRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetWorkflowRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetWorkflowRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetWorkflowRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunPropertiesKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetWorkflowRunProperties',
    '/#X-Amz-Target=AWSGlue.GetWorkflowRunProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetWorkflowRunProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetWorkflowRunPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetWorkflowRunProperties'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueGetWorkflowRunsKey() {
  return [
    '#X-Amz-Target=AWSGlue.GetWorkflowRuns',
    '/#X-Amz-Target=AWSGlue.GetWorkflowRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueGetWorkflowRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueGetWorkflowRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.GetWorkflowRuns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.GetWorkflowRuns'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueImportCatalogToGlueKey() {
  return [
    '#X-Amz-Target=AWSGlue.ImportCatalogToGlue',
    '/#X-Amz-Target=AWSGlue.ImportCatalogToGlue',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueImportCatalogToGlue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueImportCatalogToGlueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ImportCatalogToGlue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ImportCatalogToGlue'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListBlueprintsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListBlueprints',
    '/#X-Amz-Target=AWSGlue.ListBlueprints',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListBlueprints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListBlueprintsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListBlueprints']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListBlueprints'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListCrawlersKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListCrawlers',
    '/#X-Amz-Target=AWSGlue.ListCrawlers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListCrawlers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListCrawlersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawlers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListCrawlers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListCrawlsKey() {
  return ['#X-Amz-Target=AWSGlue.ListCrawls', '/#X-Amz-Target=AWSGlue.ListCrawls', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueListCrawls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListCrawlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCrawls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListCrawls'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListCustomEntityTypesKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
    '/#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListCustomEntityTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListCustomEntityTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListCustomEntityTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListCustomEntityTypes'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListDataQualityResultsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDataQualityResults',
    '/#X-Amz-Target=AWSGlue.ListDataQualityResults',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListDataQualityResults<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListDataQualityResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityResults']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListDataQualityResults'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
    '/#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListDataQualityRuleRecommendationRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListDataQualityRuleRecommendationRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
    '/#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListDataQualityRulesetEvaluationRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListDataQualityRulesetEvaluationRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListDataQualityRulesetsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDataQualityRulesets',
    '/#X-Amz-Target=AWSGlue.ListDataQualityRulesets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListDataQualityRulesets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListDataQualityRulesetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDataQualityRulesets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListDataQualityRulesets'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListDevEndpointsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListDevEndpoints',
    '/#X-Amz-Target=AWSGlue.ListDevEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListDevEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListDevEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListDevEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListDevEndpoints'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListJobsKey() {
  return ['#X-Amz-Target=AWSGlue.ListJobs', '/#X-Amz-Target=AWSGlue.ListJobs', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueListJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListJobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListJobs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListMLTransformsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListMLTransforms',
    '/#X-Amz-Target=AWSGlue.ListMLTransforms',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListMLTransforms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListMLTransformsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListMLTransforms']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListMLTransforms'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListRegistriesKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListRegistries',
    '/#X-Amz-Target=AWSGlue.ListRegistries',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListRegistries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListRegistriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListRegistries']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListRegistries'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListSchemaVersionsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListSchemaVersions',
    '/#X-Amz-Target=AWSGlue.ListSchemaVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListSchemaVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListSchemaVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ListSchemaVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListSchemaVersions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListSchemasKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListSchemas',
    '/#X-Amz-Target=AWSGlue.ListSchemas',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListSchemas<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListSchemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSchemas']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListSchemas'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListSessionsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListSessions',
    '/#X-Amz-Target=AWSGlue.ListSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListSessions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListSessions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListStatementsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListStatements',
    '/#X-Amz-Target=AWSGlue.ListStatements',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListStatements<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListStatementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListStatements']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListStatements'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListTriggersKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListTriggers',
    '/#X-Amz-Target=AWSGlue.ListTriggers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListTriggers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListTriggers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListTriggers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueListWorkflowsKey() {
  return [
    '#X-Amz-Target=AWSGlue.ListWorkflows',
    '/#X-Amz-Target=AWSGlue.ListWorkflows',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueListWorkflows<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueListWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ListWorkflows']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ListWorkflows'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGluePutDataCatalogEncryptionSettingsKey() {
  return [
    '#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings',
    '/#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGluePutDataCatalogEncryptionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGluePutDataCatalogEncryptionSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGluePutResourcePolicyKey() {
  return [
    '#X-Amz-Target=AWSGlue.PutResourcePolicy',
    '/#X-Amz-Target=AWSGlue.PutResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGluePutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGluePutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.PutResourcePolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGluePutSchemaVersionMetadataKey() {
  return [
    '#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
    '/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGluePutSchemaVersionMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGluePutSchemaVersionMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGluePutWorkflowRunPropertiesKey() {
  return [
    '#X-Amz-Target=AWSGlue.PutWorkflowRunProperties',
    '/#X-Amz-Target=AWSGlue.PutWorkflowRunProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGluePutWorkflowRunProperties<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGluePutWorkflowRunPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.PutWorkflowRunProperties'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueQuerySchemaVersionMetadataKey() {
  return [
    '#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata',
    '/#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueQuerySchemaVersionMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueQuerySchemaVersionMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueRegisterSchemaVersionKey() {
  return [
    '#X-Amz-Target=AWSGlue.RegisterSchemaVersion',
    '/#X-Amz-Target=AWSGlue.RegisterSchemaVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueRegisterSchemaVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueRegisterSchemaVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.RegisterSchemaVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.RegisterSchemaVersion'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueRemoveSchemaVersionMetadataKey() {
  return [
    '#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata',
    '/#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueRemoveSchemaVersionMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueRemoveSchemaVersionMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueResetJobBookmarkKey() {
  return [
    '#X-Amz-Target=AWSGlue.ResetJobBookmark',
    '/#X-Amz-Target=AWSGlue.ResetJobBookmark',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueResetJobBookmark<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueResetJobBookmarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ResetJobBookmark']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ResetJobBookmark'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueResumeWorkflowRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.ResumeWorkflowRun',
    '/#X-Amz-Target=AWSGlue.ResumeWorkflowRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueResumeWorkflowRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueResumeWorkflowRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.ResumeWorkflowRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.ResumeWorkflowRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueRunStatementKey() {
  return [
    '#X-Amz-Target=AWSGlue.RunStatement',
    '/#X-Amz-Target=AWSGlue.RunStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueRunStatement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueRunStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.RunStatement']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.RunStatement'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueSearchTablesKey() {
  return [
    '#X-Amz-Target=AWSGlue.SearchTables',
    '/#X-Amz-Target=AWSGlue.SearchTables',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueSearchTables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueSearchTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.SearchTables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.SearchTables'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartBlueprintRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartBlueprintRun',
    '/#X-Amz-Target=AWSGlue.StartBlueprintRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartBlueprintRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartBlueprintRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartBlueprintRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartBlueprintRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartCrawlerKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartCrawler',
    '/#X-Amz-Target=AWSGlue.StartCrawler',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartCrawlerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawler']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartCrawler'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartCrawlerScheduleKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
    '/#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartCrawlerSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartCrawlerScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartCrawlerSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartCrawlerSchedule'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun',
    '/#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartDataQualityRuleRecommendationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartDataQualityRuleRecommendationRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun',
    '/#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartExportLabelsTaskRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun',
    '/#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartExportLabelsTaskRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartExportLabelsTaskRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartImportLabelsTaskRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun',
    '/#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartImportLabelsTaskRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartImportLabelsTaskRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartJobRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartJobRun',
    '/#X-Amz-Target=AWSGlue.StartJobRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartJobRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartJobRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartJobRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartJobRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartMLEvaluationTaskRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun',
    '/#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartMLEvaluationTaskRun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartMLEvaluationTaskRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun',
    '/#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartTriggerKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartTrigger',
    '/#X-Amz-Target=AWSGlue.StartTrigger',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartTrigger']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartTrigger'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStartWorkflowRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StartWorkflowRun',
    '/#X-Amz-Target=AWSGlue.StartWorkflowRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStartWorkflowRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStartWorkflowRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StartWorkflowRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StartWorkflowRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStopCrawlerKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopCrawler',
    '/#X-Amz-Target=AWSGlue.StopCrawler',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStopCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStopCrawlerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawler']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StopCrawler'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStopCrawlerScheduleKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
    '/#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStopCrawlerSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStopCrawlerScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.StopCrawlerSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StopCrawlerSchedule'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStopSessionKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopSession',
    '/#X-Amz-Target=AWSGlue.StopSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStopSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStopSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopSession']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StopSession'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStopTriggerKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopTrigger',
    '/#X-Amz-Target=AWSGlue.StopTrigger',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStopTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStopTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopTrigger']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StopTrigger'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueStopWorkflowRunKey() {
  return [
    '#X-Amz-Target=AWSGlue.StopWorkflowRun',
    '/#X-Amz-Target=AWSGlue.StopWorkflowRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueStopWorkflowRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueStopWorkflowRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.StopWorkflowRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.StopWorkflowRun'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueTagResourceKey() {
  return [
    '#X-Amz-Target=AWSGlue.TagResource',
    '/#X-Amz-Target=AWSGlue.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.TagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUntagResourceKey() {
  return [
    '#X-Amz-Target=AWSGlue.UntagResource',
    '/#X-Amz-Target=AWSGlue.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UntagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UntagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateBlueprintKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateBlueprint',
    '/#X-Amz-Target=AWSGlue.UpdateBlueprint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateBlueprint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateBlueprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateBlueprint']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateBlueprint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateClassifierKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateClassifier',
    '/#X-Amz-Target=AWSGlue.UpdateClassifier',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateClassifier<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateClassifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateClassifier']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateClassifier'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition',
    '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateColumnStatisticsForPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateColumnStatisticsForPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateColumnStatisticsForTableKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable',
    '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateColumnStatisticsForTable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateColumnStatisticsForTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateConnectionKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateConnection',
    '/#X-Amz-Target=AWSGlue.UpdateConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateConnection'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateCrawlerKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateCrawler',
    '/#X-Amz-Target=AWSGlue.UpdateCrawler',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateCrawler<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateCrawlerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawler']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateCrawler'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateCrawlerScheduleKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
    '/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateCrawlerSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateCrawlerScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateDataQualityRulesetKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset',
    '/#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateDataQualityRuleset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateDataQualityRulesetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateDatabaseKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateDatabase',
    '/#X-Amz-Target=AWSGlue.UpdateDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDatabase']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateDatabase'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateDevEndpointKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateDevEndpoint',
    '/#X-Amz-Target=AWSGlue.UpdateDevEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateDevEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateDevEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateDevEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateDevEndpoint'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateJobKey() {
  return ['#X-Amz-Target=AWSGlue.UpdateJob', '/#X-Amz-Target=AWSGlue.UpdateJob', 'POST'] as const
}

export function usePostXAmzTargetAWSGlueUpdateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJob']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateJob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateJobFromSourceControlKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl',
    '/#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateJobFromSourceControl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateJobFromSourceControlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateMLTransformKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateMLTransform',
    '/#X-Amz-Target=AWSGlue.UpdateMLTransform',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateMLTransform<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateMLTransformKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateMLTransform']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateMLTransform'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdatePartitionKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdatePartition',
    '/#X-Amz-Target=AWSGlue.UpdatePartition',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdatePartition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdatePartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdatePartition']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdatePartition'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateRegistryKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateRegistry',
    '/#X-Amz-Target=AWSGlue.UpdateRegistry',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateRegistry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateRegistryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateRegistry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateRegistry'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateSchemaKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateSchema',
    '/#X-Amz-Target=AWSGlue.UpdateSchema',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSchema']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateSchema'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateSourceControlFromJobKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob',
    '/#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateSourceControlFromJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateSourceControlFromJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateTableKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateTable',
    '/#X-Amz-Target=AWSGlue.UpdateTable',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateTable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateTable'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateTriggerKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateTrigger',
    '/#X-Amz-Target=AWSGlue.UpdateTrigger',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateTrigger<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateTrigger']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateTrigger'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateUserDefinedFunctionKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction',
    '/#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateUserDefinedFunction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateUserDefinedFunctionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSGlueUpdateWorkflowKey() {
  return [
    '#X-Amz-Target=AWSGlue.UpdateWorkflow',
    '/#X-Amz-Target=AWSGlue.UpdateWorkflow',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSGlueUpdateWorkflow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSGlueUpdateWorkflowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSGlue.UpdateWorkflow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSGlue.UpdateWorkflow'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
