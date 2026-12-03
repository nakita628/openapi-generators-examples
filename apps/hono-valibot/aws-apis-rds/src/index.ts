import { Hono } from 'hono'
import {
  actionAddRoleToDbClusterHandler,
  actionAddRoleToDbInstanceHandler,
  actionAddSourceIdentifierToSubscriptionHandler,
  actionAddTagsToResourceHandler,
  actionApplyPendingMaintenanceActionHandler,
  actionAuthorizeDbSecurityGroupIngressHandler,
  actionBacktrackDbClusterHandler,
  actionCancelExportTaskHandler,
  actionCopyDbClusterParameterGroupHandler,
  actionCopyDbClusterSnapshotHandler,
  actionCopyDbParameterGroupHandler,
  actionCopyDbSnapshotHandler,
  actionCopyOptionGroupHandler,
  actionCreateBlueGreenDeploymentHandler,
  actionCreateCustomDbEngineVersionHandler,
  actionCreateDbClusterHandler,
  actionCreateDbClusterEndpointHandler,
  actionCreateDbClusterParameterGroupHandler,
  actionCreateDbClusterSnapshotHandler,
  actionCreateDbInstanceHandler,
  actionCreateDbInstanceReadReplicaHandler,
  actionCreateDbParameterGroupHandler,
  actionCreateDbProxyHandler,
  actionCreateDbProxyEndpointHandler,
  actionCreateDbSecurityGroupHandler,
  actionCreateDbSnapshotHandler,
  actionCreateDbSubnetGroupHandler,
  actionCreateEventSubscriptionHandler,
  actionCreateGlobalClusterHandler,
  actionCreateOptionGroupHandler,
  actionDeleteBlueGreenDeploymentHandler,
  actionDeleteCustomDbEngineVersionHandler,
  actionDeleteDbClusterHandler,
  actionDeleteDbClusterAutomatedBackupHandler,
  actionDeleteDbClusterEndpointHandler,
  actionDeleteDbClusterParameterGroupHandler,
  actionDeleteDbClusterSnapshotHandler,
  actionDeleteDbInstanceHandler,
  actionDeleteDbInstanceAutomatedBackupHandler,
  actionDeleteDbParameterGroupHandler,
  actionDeleteDbProxyHandler,
  actionDeleteDbProxyEndpointHandler,
  actionDeleteDbSecurityGroupHandler,
  actionDeleteDbSnapshotHandler,
  actionDeleteDbSubnetGroupHandler,
  actionDeleteEventSubscriptionHandler,
  actionDeleteGlobalClusterHandler,
  actionDeleteOptionGroupHandler,
  actionDeregisterDbProxyTargetsHandler,
  actionDescribeAccountAttributesHandler,
  actionDescribeBlueGreenDeploymentsHandler,
  actionDescribeCertificatesHandler,
  actionDescribeDbClusterAutomatedBackupsHandler,
  actionDescribeDbClusterBacktracksHandler,
  actionDescribeDbClusterEndpointsHandler,
  actionDescribeDbClusterParameterGroupsHandler,
  actionDescribeDbClusterParametersHandler,
  actionDescribeDbClusterSnapshotAttributesHandler,
  actionDescribeDbClusterSnapshotsHandler,
  actionDescribeDbClustersHandler,
  actionDescribeDbEngineVersionsHandler,
  actionDescribeDbInstanceAutomatedBackupsHandler,
  actionDescribeDbInstancesHandler,
  actionDescribeDbLogFilesHandler,
  actionDescribeDbParameterGroupsHandler,
  actionDescribeDbParametersHandler,
  actionDescribeDbProxiesHandler,
  actionDescribeDbProxyEndpointsHandler,
  actionDescribeDbProxyTargetGroupsHandler,
  actionDescribeDbProxyTargetsHandler,
  actionDescribeDbSecurityGroupsHandler,
  actionDescribeDbSnapshotAttributesHandler,
  actionDescribeDbSnapshotsHandler,
  actionDescribeDbSubnetGroupsHandler,
  actionDescribeEngineDefaultClusterParametersHandler,
  actionDescribeEngineDefaultParametersHandler,
  actionDescribeEventCategoriesHandler,
  actionDescribeEventSubscriptionsHandler,
  actionDescribeEventsHandler,
  actionDescribeExportTasksHandler,
  actionDescribeGlobalClustersHandler,
  actionDescribeOptionGroupOptionsHandler,
  actionDescribeOptionGroupsHandler,
  actionDescribeOrderableDbInstanceOptionsHandler,
  actionDescribePendingMaintenanceActionsHandler,
  actionDescribeReservedDbInstancesHandler,
  actionDescribeReservedDbInstancesOfferingsHandler,
  actionDescribeSourceRegionsHandler,
  actionDescribeValidDbInstanceModificationsHandler,
  actionDownloadDbLogFilePortionHandler,
  actionFailoverDbClusterHandler,
  actionFailoverGlobalClusterHandler,
  actionListTagsForResourceHandler,
  actionModifyActivityStreamHandler,
  actionModifyCertificatesHandler,
  actionModifyCurrentDbClusterCapacityHandler,
  actionModifyCustomDbEngineVersionHandler,
  actionModifyDbClusterHandler,
  actionModifyDbClusterEndpointHandler,
  actionModifyDbClusterParameterGroupHandler,
  actionModifyDbClusterSnapshotAttributeHandler,
  actionModifyDbInstanceHandler,
  actionModifyDbParameterGroupHandler,
  actionModifyDbProxyHandler,
  actionModifyDbProxyEndpointHandler,
  actionModifyDbProxyTargetGroupHandler,
  actionModifyDbSnapshotHandler,
  actionModifyDbSnapshotAttributeHandler,
  actionModifyDbSubnetGroupHandler,
  actionModifyEventSubscriptionHandler,
  actionModifyGlobalClusterHandler,
  actionModifyOptionGroupHandler,
  actionPromoteReadReplicaHandler,
  actionPromoteReadReplicaDbClusterHandler,
  actionPurchaseReservedDbInstancesOfferingHandler,
  actionRebootDbClusterHandler,
  actionRebootDbInstanceHandler,
  actionRegisterDbProxyTargetsHandler,
  actionRemoveFromGlobalClusterHandler,
  actionRemoveRoleFromDbClusterHandler,
  actionRemoveRoleFromDbInstanceHandler,
  actionRemoveSourceIdentifierFromSubscriptionHandler,
  actionRemoveTagsFromResourceHandler,
  actionResetDbClusterParameterGroupHandler,
  actionResetDbParameterGroupHandler,
  actionRestoreDbClusterFromS3Handler,
  actionRestoreDbClusterFromSnapshotHandler,
  actionRestoreDbClusterToPointInTimeHandler,
  actionRestoreDbInstanceFromDbSnapshotHandler,
  actionRestoreDbInstanceFromS3Handler,
  actionRestoreDbInstanceToPointInTimeHandler,
  actionRevokeDbSecurityGroupIngressHandler,
  actionStartActivityStreamHandler,
  actionStartDbClusterHandler,
  actionStartDbInstanceHandler,
  actionStartDbInstanceAutomatedBackupsReplicationHandler,
  actionStartExportTaskHandler,
  actionStopActivityStreamHandler,
  actionStopDbClusterHandler,
  actionStopDbInstanceHandler,
  actionStopDbInstanceAutomatedBackupsReplicationHandler,
  actionSwitchoverBlueGreenDeploymentHandler,
  actionSwitchoverReadReplicaHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', actionAddRoleToDbClusterHandler)
  .route('/', actionAddRoleToDbInstanceHandler)
  .route('/', actionAddSourceIdentifierToSubscriptionHandler)
  .route('/', actionAddTagsToResourceHandler)
  .route('/', actionApplyPendingMaintenanceActionHandler)
  .route('/', actionAuthorizeDbSecurityGroupIngressHandler)
  .route('/', actionBacktrackDbClusterHandler)
  .route('/', actionCancelExportTaskHandler)
  .route('/', actionCopyDbClusterParameterGroupHandler)
  .route('/', actionCopyDbClusterSnapshotHandler)
  .route('/', actionCopyDbParameterGroupHandler)
  .route('/', actionCopyDbSnapshotHandler)
  .route('/', actionCopyOptionGroupHandler)
  .route('/', actionCreateBlueGreenDeploymentHandler)
  .route('/', actionCreateCustomDbEngineVersionHandler)
  .route('/', actionCreateDbClusterHandler)
  .route('/', actionCreateDbClusterEndpointHandler)
  .route('/', actionCreateDbClusterParameterGroupHandler)
  .route('/', actionCreateDbClusterSnapshotHandler)
  .route('/', actionCreateDbInstanceHandler)
  .route('/', actionCreateDbInstanceReadReplicaHandler)
  .route('/', actionCreateDbParameterGroupHandler)
  .route('/', actionCreateDbProxyHandler)
  .route('/', actionCreateDbProxyEndpointHandler)
  .route('/', actionCreateDbSecurityGroupHandler)
  .route('/', actionCreateDbSnapshotHandler)
  .route('/', actionCreateDbSubnetGroupHandler)
  .route('/', actionCreateEventSubscriptionHandler)
  .route('/', actionCreateGlobalClusterHandler)
  .route('/', actionCreateOptionGroupHandler)
  .route('/', actionDeleteBlueGreenDeploymentHandler)
  .route('/', actionDeleteCustomDbEngineVersionHandler)
  .route('/', actionDeleteDbClusterHandler)
  .route('/', actionDeleteDbClusterAutomatedBackupHandler)
  .route('/', actionDeleteDbClusterEndpointHandler)
  .route('/', actionDeleteDbClusterParameterGroupHandler)
  .route('/', actionDeleteDbClusterSnapshotHandler)
  .route('/', actionDeleteDbInstanceHandler)
  .route('/', actionDeleteDbInstanceAutomatedBackupHandler)
  .route('/', actionDeleteDbParameterGroupHandler)
  .route('/', actionDeleteDbProxyHandler)
  .route('/', actionDeleteDbProxyEndpointHandler)
  .route('/', actionDeleteDbSecurityGroupHandler)
  .route('/', actionDeleteDbSnapshotHandler)
  .route('/', actionDeleteDbSubnetGroupHandler)
  .route('/', actionDeleteEventSubscriptionHandler)
  .route('/', actionDeleteGlobalClusterHandler)
  .route('/', actionDeleteOptionGroupHandler)
  .route('/', actionDeregisterDbProxyTargetsHandler)
  .route('/', actionDescribeAccountAttributesHandler)
  .route('/', actionDescribeBlueGreenDeploymentsHandler)
  .route('/', actionDescribeCertificatesHandler)
  .route('/', actionDescribeDbClusterAutomatedBackupsHandler)
  .route('/', actionDescribeDbClusterBacktracksHandler)
  .route('/', actionDescribeDbClusterEndpointsHandler)
  .route('/', actionDescribeDbClusterParameterGroupsHandler)
  .route('/', actionDescribeDbClusterParametersHandler)
  .route('/', actionDescribeDbClusterSnapshotAttributesHandler)
  .route('/', actionDescribeDbClusterSnapshotsHandler)
  .route('/', actionDescribeDbClustersHandler)
  .route('/', actionDescribeDbEngineVersionsHandler)
  .route('/', actionDescribeDbInstanceAutomatedBackupsHandler)
  .route('/', actionDescribeDbInstancesHandler)
  .route('/', actionDescribeDbLogFilesHandler)
  .route('/', actionDescribeDbParameterGroupsHandler)
  .route('/', actionDescribeDbParametersHandler)
  .route('/', actionDescribeDbProxiesHandler)
  .route('/', actionDescribeDbProxyEndpointsHandler)
  .route('/', actionDescribeDbProxyTargetGroupsHandler)
  .route('/', actionDescribeDbProxyTargetsHandler)
  .route('/', actionDescribeDbSecurityGroupsHandler)
  .route('/', actionDescribeDbSnapshotAttributesHandler)
  .route('/', actionDescribeDbSnapshotsHandler)
  .route('/', actionDescribeDbSubnetGroupsHandler)
  .route('/', actionDescribeEngineDefaultClusterParametersHandler)
  .route('/', actionDescribeEngineDefaultParametersHandler)
  .route('/', actionDescribeEventCategoriesHandler)
  .route('/', actionDescribeEventSubscriptionsHandler)
  .route('/', actionDescribeEventsHandler)
  .route('/', actionDescribeExportTasksHandler)
  .route('/', actionDescribeGlobalClustersHandler)
  .route('/', actionDescribeOptionGroupOptionsHandler)
  .route('/', actionDescribeOptionGroupsHandler)
  .route('/', actionDescribeOrderableDbInstanceOptionsHandler)
  .route('/', actionDescribePendingMaintenanceActionsHandler)
  .route('/', actionDescribeReservedDbInstancesHandler)
  .route('/', actionDescribeReservedDbInstancesOfferingsHandler)
  .route('/', actionDescribeSourceRegionsHandler)
  .route('/', actionDescribeValidDbInstanceModificationsHandler)
  .route('/', actionDownloadDbLogFilePortionHandler)
  .route('/', actionFailoverDbClusterHandler)
  .route('/', actionFailoverGlobalClusterHandler)
  .route('/', actionListTagsForResourceHandler)
  .route('/', actionModifyActivityStreamHandler)
  .route('/', actionModifyCertificatesHandler)
  .route('/', actionModifyCurrentDbClusterCapacityHandler)
  .route('/', actionModifyCustomDbEngineVersionHandler)
  .route('/', actionModifyDbClusterHandler)
  .route('/', actionModifyDbClusterEndpointHandler)
  .route('/', actionModifyDbClusterParameterGroupHandler)
  .route('/', actionModifyDbClusterSnapshotAttributeHandler)
  .route('/', actionModifyDbInstanceHandler)
  .route('/', actionModifyDbParameterGroupHandler)
  .route('/', actionModifyDbProxyHandler)
  .route('/', actionModifyDbProxyEndpointHandler)
  .route('/', actionModifyDbProxyTargetGroupHandler)
  .route('/', actionModifyDbSnapshotHandler)
  .route('/', actionModifyDbSnapshotAttributeHandler)
  .route('/', actionModifyDbSubnetGroupHandler)
  .route('/', actionModifyEventSubscriptionHandler)
  .route('/', actionModifyGlobalClusterHandler)
  .route('/', actionModifyOptionGroupHandler)
  .route('/', actionPromoteReadReplicaHandler)
  .route('/', actionPromoteReadReplicaDbClusterHandler)
  .route('/', actionPurchaseReservedDbInstancesOfferingHandler)
  .route('/', actionRebootDbClusterHandler)
  .route('/', actionRebootDbInstanceHandler)
  .route('/', actionRegisterDbProxyTargetsHandler)
  .route('/', actionRemoveFromGlobalClusterHandler)
  .route('/', actionRemoveRoleFromDbClusterHandler)
  .route('/', actionRemoveRoleFromDbInstanceHandler)
  .route('/', actionRemoveSourceIdentifierFromSubscriptionHandler)
  .route('/', actionRemoveTagsFromResourceHandler)
  .route('/', actionResetDbClusterParameterGroupHandler)
  .route('/', actionResetDbParameterGroupHandler)
  .route('/', actionRestoreDbClusterFromS3Handler)
  .route('/', actionRestoreDbClusterFromSnapshotHandler)
  .route('/', actionRestoreDbClusterToPointInTimeHandler)
  .route('/', actionRestoreDbInstanceFromDbSnapshotHandler)
  .route('/', actionRestoreDbInstanceFromS3Handler)
  .route('/', actionRestoreDbInstanceToPointInTimeHandler)
  .route('/', actionRevokeDbSecurityGroupIngressHandler)
  .route('/', actionStartActivityStreamHandler)
  .route('/', actionStartDbClusterHandler)
  .route('/', actionStartDbInstanceHandler)
  .route('/', actionStartDbInstanceAutomatedBackupsReplicationHandler)
  .route('/', actionStartExportTaskHandler)
  .route('/', actionStopActivityStreamHandler)
  .route('/', actionStopDbClusterHandler)
  .route('/', actionStopDbInstanceHandler)
  .route('/', actionStopDbInstanceAutomatedBackupsReplicationHandler)
  .route('/', actionSwitchoverBlueGreenDeploymentHandler)
  .route('/', actionSwitchoverReadReplicaHandler)

export default app
