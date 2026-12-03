import { initTRPC } from '@trpc/server'
import { ActionAddRoleToDBClusterRouter } from './action-add-role-to-db-cluster'
import { ActionAddRoleToDBInstanceRouter } from './action-add-role-to-db-instance'
import { ActionAddSourceIdentifierToSubscriptionRouter } from './action-add-source-identifier-to-subscription'
import { ActionAddTagsToResourceRouter } from './action-add-tags-to-resource'
import { ActionApplyPendingMaintenanceActionRouter } from './action-apply-pending-maintenance-action'
import { ActionAuthorizeDBSecurityGroupIngressRouter } from './action-authorize-db-security-group-ingress'
import { ActionBacktrackDBClusterRouter } from './action-backtrack-db-cluster'
import { ActionCancelExportTaskRouter } from './action-cancel-export-task'
import { ActionCopyDBClusterParameterGroupRouter } from './action-copy-db-cluster-parameter-group'
import { ActionCopyDBClusterSnapshotRouter } from './action-copy-db-cluster-snapshot'
import { ActionCopyDBParameterGroupRouter } from './action-copy-db-parameter-group'
import { ActionCopyDBSnapshotRouter } from './action-copy-db-snapshot'
import { ActionCopyOptionGroupRouter } from './action-copy-option-group'
import { ActionCreateBlueGreenDeploymentRouter } from './action-create-blue-green-deployment'
import { ActionCreateCustomDBEngineVersionRouter } from './action-create-custom-db-engine-version'
import { ActionCreateDBClusterRouter } from './action-create-db-cluster'
import { ActionCreateDBClusterEndpointRouter } from './action-create-db-cluster-endpoint'
import { ActionCreateDBClusterParameterGroupRouter } from './action-create-db-cluster-parameter-group'
import { ActionCreateDBClusterSnapshotRouter } from './action-create-db-cluster-snapshot'
import { ActionCreateDBInstanceRouter } from './action-create-db-instance'
import { ActionCreateDBInstanceReadReplicaRouter } from './action-create-db-instance-read-replica'
import { ActionCreateDBParameterGroupRouter } from './action-create-db-parameter-group'
import { ActionCreateDBProxyRouter } from './action-create-db-proxy'
import { ActionCreateDBProxyEndpointRouter } from './action-create-db-proxy-endpoint'
import { ActionCreateDBSecurityGroupRouter } from './action-create-db-security-group'
import { ActionCreateDBSnapshotRouter } from './action-create-db-snapshot'
import { ActionCreateDBSubnetGroupRouter } from './action-create-db-subnet-group'
import { ActionCreateEventSubscriptionRouter } from './action-create-event-subscription'
import { ActionCreateGlobalClusterRouter } from './action-create-global-cluster'
import { ActionCreateOptionGroupRouter } from './action-create-option-group'
import { ActionDeleteBlueGreenDeploymentRouter } from './action-delete-blue-green-deployment'
import { ActionDeleteCustomDBEngineVersionRouter } from './action-delete-custom-db-engine-version'
import { ActionDeleteDBClusterRouter } from './action-delete-db-cluster'
import { ActionDeleteDBClusterAutomatedBackupRouter } from './action-delete-db-cluster-automated-backup'
import { ActionDeleteDBClusterEndpointRouter } from './action-delete-db-cluster-endpoint'
import { ActionDeleteDBClusterParameterGroupRouter } from './action-delete-db-cluster-parameter-group'
import { ActionDeleteDBClusterSnapshotRouter } from './action-delete-db-cluster-snapshot'
import { ActionDeleteDBInstanceRouter } from './action-delete-db-instance'
import { ActionDeleteDBInstanceAutomatedBackupRouter } from './action-delete-db-instance-automated-backup'
import { ActionDeleteDBParameterGroupRouter } from './action-delete-db-parameter-group'
import { ActionDeleteDBProxyRouter } from './action-delete-db-proxy'
import { ActionDeleteDBProxyEndpointRouter } from './action-delete-db-proxy-endpoint'
import { ActionDeleteDBSecurityGroupRouter } from './action-delete-db-security-group'
import { ActionDeleteDBSnapshotRouter } from './action-delete-db-snapshot'
import { ActionDeleteDBSubnetGroupRouter } from './action-delete-db-subnet-group'
import { ActionDeleteEventSubscriptionRouter } from './action-delete-event-subscription'
import { ActionDeleteGlobalClusterRouter } from './action-delete-global-cluster'
import { ActionDeleteOptionGroupRouter } from './action-delete-option-group'
import { ActionDeregisterDBProxyTargetsRouter } from './action-deregister-db-proxy-targets'
import { ActionDescribeAccountAttributesRouter } from './action-describe-account-attributes'
import { ActionDescribeBlueGreenDeploymentsRouter } from './action-describe-blue-green-deployments'
import { ActionDescribeCertificatesRouter } from './action-describe-certificates'
import { ActionDescribeDBClusterAutomatedBackupsRouter } from './action-describe-db-cluster-automated-backups'
import { ActionDescribeDBClusterBacktracksRouter } from './action-describe-db-cluster-backtracks'
import { ActionDescribeDBClusterEndpointsRouter } from './action-describe-db-cluster-endpoints'
import { ActionDescribeDBClusterParameterGroupsRouter } from './action-describe-db-cluster-parameter-groups'
import { ActionDescribeDBClusterParametersRouter } from './action-describe-db-cluster-parameters'
import { ActionDescribeDBClusterSnapshotAttributesRouter } from './action-describe-db-cluster-snapshot-attributes'
import { ActionDescribeDBClusterSnapshotsRouter } from './action-describe-db-cluster-snapshots'
import { ActionDescribeDBClustersRouter } from './action-describe-db-clusters'
import { ActionDescribeDBEngineVersionsRouter } from './action-describe-db-engine-versions'
import { ActionDescribeDBInstanceAutomatedBackupsRouter } from './action-describe-db-instance-automated-backups'
import { ActionDescribeDBInstancesRouter } from './action-describe-db-instances'
import { ActionDescribeDBLogFilesRouter } from './action-describe-db-log-files'
import { ActionDescribeDBParameterGroupsRouter } from './action-describe-db-parameter-groups'
import { ActionDescribeDBParametersRouter } from './action-describe-db-parameters'
import { ActionDescribeDBProxiesRouter } from './action-describe-db-proxies'
import { ActionDescribeDBProxyEndpointsRouter } from './action-describe-db-proxy-endpoints'
import { ActionDescribeDBProxyTargetGroupsRouter } from './action-describe-db-proxy-target-groups'
import { ActionDescribeDBProxyTargetsRouter } from './action-describe-db-proxy-targets'
import { ActionDescribeDBSecurityGroupsRouter } from './action-describe-db-security-groups'
import { ActionDescribeDBSnapshotAttributesRouter } from './action-describe-db-snapshot-attributes'
import { ActionDescribeDBSnapshotsRouter } from './action-describe-db-snapshots'
import { ActionDescribeDBSubnetGroupsRouter } from './action-describe-db-subnet-groups'
import { ActionDescribeEngineDefaultClusterParametersRouter } from './action-describe-engine-default-cluster-parameters'
import { ActionDescribeEngineDefaultParametersRouter } from './action-describe-engine-default-parameters'
import { ActionDescribeEventCategoriesRouter } from './action-describe-event-categories'
import { ActionDescribeEventSubscriptionsRouter } from './action-describe-event-subscriptions'
import { ActionDescribeEventsRouter } from './action-describe-events'
import { ActionDescribeExportTasksRouter } from './action-describe-export-tasks'
import { ActionDescribeGlobalClustersRouter } from './action-describe-global-clusters'
import { ActionDescribeOptionGroupOptionsRouter } from './action-describe-option-group-options'
import { ActionDescribeOptionGroupsRouter } from './action-describe-option-groups'
import { ActionDescribeOrderableDBInstanceOptionsRouter } from './action-describe-orderable-db-instance-options'
import { ActionDescribePendingMaintenanceActionsRouter } from './action-describe-pending-maintenance-actions'
import { ActionDescribeReservedDBInstancesRouter } from './action-describe-reserved-db-instances'
import { ActionDescribeReservedDBInstancesOfferingsRouter } from './action-describe-reserved-db-instances-offerings'
import { ActionDescribeSourceRegionsRouter } from './action-describe-source-regions'
import { ActionDescribeValidDBInstanceModificationsRouter } from './action-describe-valid-db-instance-modifications'
import { ActionDownloadDBLogFilePortionRouter } from './action-download-db-log-file-portion'
import { ActionFailoverDBClusterRouter } from './action-failover-db-cluster'
import { ActionFailoverGlobalClusterRouter } from './action-failover-global-cluster'
import { ActionListTagsForResourceRouter } from './action-list-tags-for-resource'
import { ActionModifyActivityStreamRouter } from './action-modify-activity-stream'
import { ActionModifyCertificatesRouter } from './action-modify-certificates'
import { ActionModifyCurrentDBClusterCapacityRouter } from './action-modify-current-db-cluster-capacity'
import { ActionModifyCustomDBEngineVersionRouter } from './action-modify-custom-db-engine-version'
import { ActionModifyDBClusterRouter } from './action-modify-db-cluster'
import { ActionModifyDBClusterEndpointRouter } from './action-modify-db-cluster-endpoint'
import { ActionModifyDBClusterParameterGroupRouter } from './action-modify-db-cluster-parameter-group'
import { ActionModifyDBClusterSnapshotAttributeRouter } from './action-modify-db-cluster-snapshot-attribute'
import { ActionModifyDBInstanceRouter } from './action-modify-db-instance'
import { ActionModifyDBParameterGroupRouter } from './action-modify-db-parameter-group'
import { ActionModifyDBProxyRouter } from './action-modify-db-proxy'
import { ActionModifyDBProxyEndpointRouter } from './action-modify-db-proxy-endpoint'
import { ActionModifyDBProxyTargetGroupRouter } from './action-modify-db-proxy-target-group'
import { ActionModifyDBSnapshotRouter } from './action-modify-db-snapshot'
import { ActionModifyDBSnapshotAttributeRouter } from './action-modify-db-snapshot-attribute'
import { ActionModifyDBSubnetGroupRouter } from './action-modify-db-subnet-group'
import { ActionModifyEventSubscriptionRouter } from './action-modify-event-subscription'
import { ActionModifyGlobalClusterRouter } from './action-modify-global-cluster'
import { ActionModifyOptionGroupRouter } from './action-modify-option-group'
import { ActionPromoteReadReplicaRouter } from './action-promote-read-replica'
import { ActionPromoteReadReplicaDBClusterRouter } from './action-promote-read-replica-db-cluster'
import { ActionPurchaseReservedDBInstancesOfferingRouter } from './action-purchase-reserved-db-instances-offering'
import { ActionRebootDBClusterRouter } from './action-reboot-db-cluster'
import { ActionRebootDBInstanceRouter } from './action-reboot-db-instance'
import { ActionRegisterDBProxyTargetsRouter } from './action-register-db-proxy-targets'
import { ActionRemoveFromGlobalClusterRouter } from './action-remove-from-global-cluster'
import { ActionRemoveRoleFromDBClusterRouter } from './action-remove-role-from-db-cluster'
import { ActionRemoveRoleFromDBInstanceRouter } from './action-remove-role-from-db-instance'
import { ActionRemoveSourceIdentifierFromSubscriptionRouter } from './action-remove-source-identifier-from-subscription'
import { ActionRemoveTagsFromResourceRouter } from './action-remove-tags-from-resource'
import { ActionResetDBClusterParameterGroupRouter } from './action-reset-db-cluster-parameter-group'
import { ActionResetDBParameterGroupRouter } from './action-reset-db-parameter-group'
import { ActionRestoreDBClusterFromS3Router } from './action-restore-db-cluster-from-s3'
import { ActionRestoreDBClusterFromSnapshotRouter } from './action-restore-db-cluster-from-snapshot'
import { ActionRestoreDBClusterToPointInTimeRouter } from './action-restore-db-cluster-to-point-in-time'
import { ActionRestoreDBInstanceFromDBSnapshotRouter } from './action-restore-db-instance-from-db-snapshot'
import { ActionRestoreDBInstanceFromS3Router } from './action-restore-db-instance-from-s3'
import { ActionRestoreDBInstanceToPointInTimeRouter } from './action-restore-db-instance-to-point-in-time'
import { ActionRevokeDBSecurityGroupIngressRouter } from './action-revoke-db-security-group-ingress'
import { ActionStartActivityStreamRouter } from './action-start-activity-stream'
import { ActionStartDBClusterRouter } from './action-start-db-cluster'
import { ActionStartDBInstanceRouter } from './action-start-db-instance'
import { ActionStartDBInstanceAutomatedBackupsReplicationRouter } from './action-start-db-instance-automated-backups-replication'
import { ActionStartExportTaskRouter } from './action-start-export-task'
import { ActionStopActivityStreamRouter } from './action-stop-activity-stream'
import { ActionStopDBClusterRouter } from './action-stop-db-cluster'
import { ActionStopDBInstanceRouter } from './action-stop-db-instance'
import { ActionStopDBInstanceAutomatedBackupsReplicationRouter } from './action-stop-db-instance-automated-backups-replication'
import { ActionSwitchoverBlueGreenDeploymentRouter } from './action-switchover-blue-green-deployment'
import { ActionSwitchoverReadReplicaRouter } from './action-switchover-read-replica'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAddRoleToDBCluster: ActionAddRoleToDBClusterRouter,
  ActionAddRoleToDBInstance: ActionAddRoleToDBInstanceRouter,
  ActionAddSourceIdentifierToSubscription: ActionAddSourceIdentifierToSubscriptionRouter,
  ActionAddTagsToResource: ActionAddTagsToResourceRouter,
  ActionApplyPendingMaintenanceAction: ActionApplyPendingMaintenanceActionRouter,
  ActionAuthorizeDBSecurityGroupIngress: ActionAuthorizeDBSecurityGroupIngressRouter,
  ActionBacktrackDBCluster: ActionBacktrackDBClusterRouter,
  ActionCancelExportTask: ActionCancelExportTaskRouter,
  ActionCopyDBClusterParameterGroup: ActionCopyDBClusterParameterGroupRouter,
  ActionCopyDBClusterSnapshot: ActionCopyDBClusterSnapshotRouter,
  ActionCopyDBParameterGroup: ActionCopyDBParameterGroupRouter,
  ActionCopyDBSnapshot: ActionCopyDBSnapshotRouter,
  ActionCopyOptionGroup: ActionCopyOptionGroupRouter,
  ActionCreateBlueGreenDeployment: ActionCreateBlueGreenDeploymentRouter,
  ActionCreateCustomDBEngineVersion: ActionCreateCustomDBEngineVersionRouter,
  ActionCreateDBCluster: ActionCreateDBClusterRouter,
  ActionCreateDBClusterEndpoint: ActionCreateDBClusterEndpointRouter,
  ActionCreateDBClusterParameterGroup: ActionCreateDBClusterParameterGroupRouter,
  ActionCreateDBClusterSnapshot: ActionCreateDBClusterSnapshotRouter,
  ActionCreateDBInstance: ActionCreateDBInstanceRouter,
  ActionCreateDBInstanceReadReplica: ActionCreateDBInstanceReadReplicaRouter,
  ActionCreateDBParameterGroup: ActionCreateDBParameterGroupRouter,
  ActionCreateDBProxy: ActionCreateDBProxyRouter,
  ActionCreateDBProxyEndpoint: ActionCreateDBProxyEndpointRouter,
  ActionCreateDBSecurityGroup: ActionCreateDBSecurityGroupRouter,
  ActionCreateDBSnapshot: ActionCreateDBSnapshotRouter,
  ActionCreateDBSubnetGroup: ActionCreateDBSubnetGroupRouter,
  ActionCreateEventSubscription: ActionCreateEventSubscriptionRouter,
  ActionCreateGlobalCluster: ActionCreateGlobalClusterRouter,
  ActionCreateOptionGroup: ActionCreateOptionGroupRouter,
  ActionDeleteBlueGreenDeployment: ActionDeleteBlueGreenDeploymentRouter,
  ActionDeleteCustomDBEngineVersion: ActionDeleteCustomDBEngineVersionRouter,
  ActionDeleteDBCluster: ActionDeleteDBClusterRouter,
  ActionDeleteDBClusterAutomatedBackup: ActionDeleteDBClusterAutomatedBackupRouter,
  ActionDeleteDBClusterEndpoint: ActionDeleteDBClusterEndpointRouter,
  ActionDeleteDBClusterParameterGroup: ActionDeleteDBClusterParameterGroupRouter,
  ActionDeleteDBClusterSnapshot: ActionDeleteDBClusterSnapshotRouter,
  ActionDeleteDBInstance: ActionDeleteDBInstanceRouter,
  ActionDeleteDBInstanceAutomatedBackup: ActionDeleteDBInstanceAutomatedBackupRouter,
  ActionDeleteDBParameterGroup: ActionDeleteDBParameterGroupRouter,
  ActionDeleteDBProxy: ActionDeleteDBProxyRouter,
  ActionDeleteDBProxyEndpoint: ActionDeleteDBProxyEndpointRouter,
  ActionDeleteDBSecurityGroup: ActionDeleteDBSecurityGroupRouter,
  ActionDeleteDBSnapshot: ActionDeleteDBSnapshotRouter,
  ActionDeleteDBSubnetGroup: ActionDeleteDBSubnetGroupRouter,
  ActionDeleteEventSubscription: ActionDeleteEventSubscriptionRouter,
  ActionDeleteGlobalCluster: ActionDeleteGlobalClusterRouter,
  ActionDeleteOptionGroup: ActionDeleteOptionGroupRouter,
  ActionDeregisterDBProxyTargets: ActionDeregisterDBProxyTargetsRouter,
  ActionDescribeAccountAttributes: ActionDescribeAccountAttributesRouter,
  ActionDescribeBlueGreenDeployments: ActionDescribeBlueGreenDeploymentsRouter,
  ActionDescribeCertificates: ActionDescribeCertificatesRouter,
  ActionDescribeDBClusterAutomatedBackups: ActionDescribeDBClusterAutomatedBackupsRouter,
  ActionDescribeDBClusterBacktracks: ActionDescribeDBClusterBacktracksRouter,
  ActionDescribeDBClusterEndpoints: ActionDescribeDBClusterEndpointsRouter,
  ActionDescribeDBClusterParameterGroups: ActionDescribeDBClusterParameterGroupsRouter,
  ActionDescribeDBClusterParameters: ActionDescribeDBClusterParametersRouter,
  ActionDescribeDBClusterSnapshotAttributes: ActionDescribeDBClusterSnapshotAttributesRouter,
  ActionDescribeDBClusterSnapshots: ActionDescribeDBClusterSnapshotsRouter,
  ActionDescribeDBClusters: ActionDescribeDBClustersRouter,
  ActionDescribeDBEngineVersions: ActionDescribeDBEngineVersionsRouter,
  ActionDescribeDBInstanceAutomatedBackups: ActionDescribeDBInstanceAutomatedBackupsRouter,
  ActionDescribeDBInstances: ActionDescribeDBInstancesRouter,
  ActionDescribeDBLogFiles: ActionDescribeDBLogFilesRouter,
  ActionDescribeDBParameterGroups: ActionDescribeDBParameterGroupsRouter,
  ActionDescribeDBParameters: ActionDescribeDBParametersRouter,
  ActionDescribeDBProxies: ActionDescribeDBProxiesRouter,
  ActionDescribeDBProxyEndpoints: ActionDescribeDBProxyEndpointsRouter,
  ActionDescribeDBProxyTargetGroups: ActionDescribeDBProxyTargetGroupsRouter,
  ActionDescribeDBProxyTargets: ActionDescribeDBProxyTargetsRouter,
  ActionDescribeDBSecurityGroups: ActionDescribeDBSecurityGroupsRouter,
  ActionDescribeDBSnapshotAttributes: ActionDescribeDBSnapshotAttributesRouter,
  ActionDescribeDBSnapshots: ActionDescribeDBSnapshotsRouter,
  ActionDescribeDBSubnetGroups: ActionDescribeDBSubnetGroupsRouter,
  ActionDescribeEngineDefaultClusterParameters: ActionDescribeEngineDefaultClusterParametersRouter,
  ActionDescribeEngineDefaultParameters: ActionDescribeEngineDefaultParametersRouter,
  ActionDescribeEventCategories: ActionDescribeEventCategoriesRouter,
  ActionDescribeEventSubscriptions: ActionDescribeEventSubscriptionsRouter,
  ActionDescribeEvents: ActionDescribeEventsRouter,
  ActionDescribeExportTasks: ActionDescribeExportTasksRouter,
  ActionDescribeGlobalClusters: ActionDescribeGlobalClustersRouter,
  ActionDescribeOptionGroupOptions: ActionDescribeOptionGroupOptionsRouter,
  ActionDescribeOptionGroups: ActionDescribeOptionGroupsRouter,
  ActionDescribeOrderableDBInstanceOptions: ActionDescribeOrderableDBInstanceOptionsRouter,
  ActionDescribePendingMaintenanceActions: ActionDescribePendingMaintenanceActionsRouter,
  ActionDescribeReservedDBInstances: ActionDescribeReservedDBInstancesRouter,
  ActionDescribeReservedDBInstancesOfferings: ActionDescribeReservedDBInstancesOfferingsRouter,
  ActionDescribeSourceRegions: ActionDescribeSourceRegionsRouter,
  ActionDescribeValidDBInstanceModifications: ActionDescribeValidDBInstanceModificationsRouter,
  ActionDownloadDBLogFilePortion: ActionDownloadDBLogFilePortionRouter,
  ActionFailoverDBCluster: ActionFailoverDBClusterRouter,
  ActionFailoverGlobalCluster: ActionFailoverGlobalClusterRouter,
  ActionListTagsForResource: ActionListTagsForResourceRouter,
  ActionModifyActivityStream: ActionModifyActivityStreamRouter,
  ActionModifyCertificates: ActionModifyCertificatesRouter,
  ActionModifyCurrentDBClusterCapacity: ActionModifyCurrentDBClusterCapacityRouter,
  ActionModifyCustomDBEngineVersion: ActionModifyCustomDBEngineVersionRouter,
  ActionModifyDBCluster: ActionModifyDBClusterRouter,
  ActionModifyDBClusterEndpoint: ActionModifyDBClusterEndpointRouter,
  ActionModifyDBClusterParameterGroup: ActionModifyDBClusterParameterGroupRouter,
  ActionModifyDBClusterSnapshotAttribute: ActionModifyDBClusterSnapshotAttributeRouter,
  ActionModifyDBInstance: ActionModifyDBInstanceRouter,
  ActionModifyDBParameterGroup: ActionModifyDBParameterGroupRouter,
  ActionModifyDBProxy: ActionModifyDBProxyRouter,
  ActionModifyDBProxyEndpoint: ActionModifyDBProxyEndpointRouter,
  ActionModifyDBProxyTargetGroup: ActionModifyDBProxyTargetGroupRouter,
  ActionModifyDBSnapshot: ActionModifyDBSnapshotRouter,
  ActionModifyDBSnapshotAttribute: ActionModifyDBSnapshotAttributeRouter,
  ActionModifyDBSubnetGroup: ActionModifyDBSubnetGroupRouter,
  ActionModifyEventSubscription: ActionModifyEventSubscriptionRouter,
  ActionModifyGlobalCluster: ActionModifyGlobalClusterRouter,
  ActionModifyOptionGroup: ActionModifyOptionGroupRouter,
  ActionPromoteReadReplica: ActionPromoteReadReplicaRouter,
  ActionPromoteReadReplicaDBCluster: ActionPromoteReadReplicaDBClusterRouter,
  ActionPurchaseReservedDBInstancesOffering: ActionPurchaseReservedDBInstancesOfferingRouter,
  ActionRebootDBCluster: ActionRebootDBClusterRouter,
  ActionRebootDBInstance: ActionRebootDBInstanceRouter,
  ActionRegisterDBProxyTargets: ActionRegisterDBProxyTargetsRouter,
  ActionRemoveFromGlobalCluster: ActionRemoveFromGlobalClusterRouter,
  ActionRemoveRoleFromDBCluster: ActionRemoveRoleFromDBClusterRouter,
  ActionRemoveRoleFromDBInstance: ActionRemoveRoleFromDBInstanceRouter,
  ActionRemoveSourceIdentifierFromSubscription: ActionRemoveSourceIdentifierFromSubscriptionRouter,
  ActionRemoveTagsFromResource: ActionRemoveTagsFromResourceRouter,
  ActionResetDBClusterParameterGroup: ActionResetDBClusterParameterGroupRouter,
  ActionResetDBParameterGroup: ActionResetDBParameterGroupRouter,
  ActionRestoreDBClusterFromS3: ActionRestoreDBClusterFromS3Router,
  ActionRestoreDBClusterFromSnapshot: ActionRestoreDBClusterFromSnapshotRouter,
  ActionRestoreDBClusterToPointInTime: ActionRestoreDBClusterToPointInTimeRouter,
  ActionRestoreDBInstanceFromDBSnapshot: ActionRestoreDBInstanceFromDBSnapshotRouter,
  ActionRestoreDBInstanceFromS3: ActionRestoreDBInstanceFromS3Router,
  ActionRestoreDBInstanceToPointInTime: ActionRestoreDBInstanceToPointInTimeRouter,
  ActionRevokeDBSecurityGroupIngress: ActionRevokeDBSecurityGroupIngressRouter,
  ActionStartActivityStream: ActionStartActivityStreamRouter,
  ActionStartDBCluster: ActionStartDBClusterRouter,
  ActionStartDBInstance: ActionStartDBInstanceRouter,
  ActionStartDBInstanceAutomatedBackupsReplication:
    ActionStartDBInstanceAutomatedBackupsReplicationRouter,
  ActionStartExportTask: ActionStartExportTaskRouter,
  ActionStopActivityStream: ActionStopActivityStreamRouter,
  ActionStopDBCluster: ActionStopDBClusterRouter,
  ActionStopDBInstance: ActionStopDBInstanceRouter,
  ActionStopDBInstanceAutomatedBackupsReplication:
    ActionStopDBInstanceAutomatedBackupsReplicationRouter,
  ActionSwitchoverBlueGreenDeployment: ActionSwitchoverBlueGreenDeploymentRouter,
  ActionSwitchoverReadReplica: ActionSwitchoverReadReplicaRouter,
})
