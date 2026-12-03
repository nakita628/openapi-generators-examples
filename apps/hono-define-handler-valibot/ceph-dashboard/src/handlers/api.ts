import { Hono } from 'hono'
import {
  postApiAuthHandler,
  postApiAuthCheckHandler,
  postApiAuthLogoutHandler,
  getApiBlockImageHandler,
  postApiBlockImageHandler,
  getApiBlockImageCloneFormatVersionHandler,
  getApiBlockImageDefaultFeaturesHandler,
  getApiBlockImageTrashHandler,
  postApiBlockImageTrashPurgeHandler,
  deleteApiBlockImageTrashImageIdSpecHandler,
  postApiBlockImageTrashImageIdSpecRestoreHandler,
  getApiBlockImageImageSpecHandler,
  putApiBlockImageImageSpecHandler,
  deleteApiBlockImageImageSpecHandler,
  postApiBlockImageImageSpecCopyHandler,
  postApiBlockImageImageSpecFlattenHandler,
  postApiBlockImageImageSpecMoveTrashHandler,
  postApiBlockImageImageSpecSnapHandler,
  putApiBlockImageImageSpecSnapSnapshotNameHandler,
  deleteApiBlockImageImageSpecSnapSnapshotNameHandler,
  postApiBlockImageImageSpecSnapSnapshotNameCloneHandler,
  postApiBlockImageImageSpecSnapSnapshotNameRollbackHandler,
  getApiBlockMirroringPoolPoolNameHandler,
  putApiBlockMirroringPoolPoolNameHandler,
  postApiBlockMirroringPoolPoolNameBootstrapPeerHandler,
  postApiBlockMirroringPoolPoolNameBootstrapTokenHandler,
  getApiBlockMirroringPoolPoolNamePeerHandler,
  postApiBlockMirroringPoolPoolNamePeerHandler,
  getApiBlockMirroringPoolPoolNamePeerPeerUuidHandler,
  putApiBlockMirroringPoolPoolNamePeerPeerUuidHandler,
  deleteApiBlockMirroringPoolPoolNamePeerPeerUuidHandler,
  getApiBlockMirroringSiteNameHandler,
  putApiBlockMirroringSiteNameHandler,
  getApiBlockMirroringSummaryHandler,
  getApiBlockMirroringPoolNameImageNameSummaryHandler,
  getApiBlockPoolPoolNameGroupHandler,
  postApiBlockPoolPoolNameGroupHandler,
  getApiBlockPoolPoolNameGroupGroupNameHandler,
  putApiBlockPoolPoolNameGroupGroupNameHandler,
  deleteApiBlockPoolPoolNameGroupGroupNameHandler,
  postApiBlockPoolPoolNameGroupGroupNameImageHandler,
  deleteApiBlockPoolPoolNameGroupGroupNameImageHandler,
  getApiBlockPoolPoolNameGroupGroupNameSnapHandler,
  postApiBlockPoolPoolNameGroupGroupNameSnapHandler,
  getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler,
  putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler,
  deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler,
  postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackHandler,
  getApiBlockPoolPoolNameNamespaceHandler,
  postApiBlockPoolPoolNameNamespaceHandler,
  deleteApiBlockPoolPoolNameNamespaceNamespaceHandler,
  getApiCephfsHandler,
  postApiCephfsHandler,
  putApiCephfsAuthHandler,
  postApiCephfsMirrorHandler,
  getApiCephfsMirrorDaemonStatusHandler,
  postApiCephfsMirrorDirectoryHandler,
  deleteApiCephfsMirrorDirectoryHandler,
  getApiCephfsMirrorDirectoryFsNameHandler,
  postApiCephfsMirrorDisableHandler,
  postApiCephfsMirrorEnableHandler,
  postApiCephfsMirrorTokenHandler,
  getApiCephfsMirrorFsNameHandler,
  getApiCephfsMirrorFsNameCheckpointHandler,
  postApiCephfsMirrorFsNameCheckpointHandler,
  deleteApiCephfsMirrorFsNameCheckpointHandler,
  postApiCephfsMirrorFsNameCheckpointNowHandler,
  getApiCephfsMirrorFsNameStatusHandler,
  deleteApiCephfsMirrorFsNamePeerUuidHandler,
  deleteApiCephfsRemoveNameHandler,
  putApiCephfsRenameHandler,
  postApiCephfsSnapshotScheduleHandler,
  getApiCephfsSnapshotScheduleFsHandler,
  putApiCephfsSnapshotScheduleFsPathHandler,
  postApiCephfsSnapshotScheduleFsPathActivateHandler,
  postApiCephfsSnapshotScheduleFsPathDeactivateHandler,
  deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotHandler,
  postApiCephfsSubvolumeHandler,
  postApiCephfsSubvolumeGroupHandler,
  getApiCephfsSubvolumeGroupVolNameHandler,
  putApiCephfsSubvolumeGroupVolNameHandler,
  deleteApiCephfsSubvolumeGroupVolNameHandler,
  getApiCephfsSubvolumeGroupVolNameInfoHandler,
  postApiCephfsSubvolumeSnapshotHandler,
  postApiCephfsSubvolumeSnapshotCloneHandler,
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameHandler,
  deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameHandler,
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoHandler,
  getApiCephfsSubvolumeVolNameHandler,
  putApiCephfsSubvolumeVolNameHandler,
  deleteApiCephfsSubvolumeVolNameHandler,
  getApiCephfsSubvolumeVolNameExistsHandler,
  getApiCephfsSubvolumeVolNameInfoHandler,
  getApiCephfsSubvolumeVolNameSnapshotVisibilityHandler,
  putApiCephfsSubvolumeVolNameSnapshotVisibilityHandler,
  getApiCephfsFsIdHandler,
  deleteApiCephfsFsIdClientClientIdHandler,
  getApiCephfsFsIdClientsHandler,
  getApiCephfsFsIdGetRootDirectoryHandler,
  getApiCephfsFsIdLsDirHandler,
  getApiCephfsFsIdMdsCountersHandler,
  getApiCephfsFsIdQuotaHandler,
  putApiCephfsFsIdQuotaHandler,
  putApiCephfsFsIdRenamePathHandler,
  postApiCephfsFsIdSnapshotHandler,
  deleteApiCephfsFsIdSnapshotHandler,
  getApiCephfsFsIdStatfsHandler,
  postApiCephfsFsIdTreeHandler,
  deleteApiCephfsFsIdTreeHandler,
  deleteApiCephfsFsIdUnlinkHandler,
  postApiCephfsFsIdWriteToFileHandler,
  getApiClusterHandler,
  putApiClusterHandler,
  getApiClusterUpgradeHandler,
  putApiClusterUpgradePauseHandler,
  putApiClusterUpgradeResumeHandler,
  postApiClusterUpgradeStartHandler,
  getApiClusterUpgradeStatusHandler,
  putApiClusterUpgradeStopHandler,
  getApiClusterUserHandler,
  putApiClusterUserHandler,
  postApiClusterUserHandler,
  postApiClusterUserExportHandler,
  deleteApiClusterUserUserEntitiesHandler,
  getApiClusterConfHandler,
  putApiClusterConfHandler,
  postApiClusterConfHandler,
  getApiClusterConfFilterHandler,
  getApiClusterConfNameHandler,
  deleteApiClusterConfNameHandler,
  getApiCrushRuleHandler,
  postApiCrushRuleHandler,
  getApiCrushRuleNameHandler,
  deleteApiCrushRuleNameHandler,
  getApiDaemonHandler,
  putApiDaemonDaemonNameHandler,
  getApiErasureCodeProfileHandler,
  postApiErasureCodeProfileHandler,
  getApiErasureCodeProfileNameHandler,
  deleteApiErasureCodeProfileNameHandler,
  getApiFeatureTogglesHandler,
  getApiFeedbackHandler,
  postApiFeedbackHandler,
  getApiFeedbackApiKeyHandler,
  postApiFeedbackApiKeyHandler,
  deleteApiFeedbackApiKeyHandler,
  postApiGrafanaDashboardsHandler,
  getApiGrafanaUrlHandler,
  getApiGrafanaValidationParamsHandler,
  getApiHardwareCompressionHandler,
  getApiHardwareHostsHandler,
  getApiHardwareHostsHostnameHandler,
  getApiHardwareSummaryHandler,
  getApiHealthFullHandler,
  getApiHealthGetClusterCapacityHandler,
  getApiHealthGetClusterFsidHandler,
  getApiHealthGetTelemetryStatusHandler,
  getApiHealthMinimalHandler,
  getApiHealthSnapshotHandler,
  getApiHostHandler,
  postApiHostHandler,
  getApiHostHostnameHandler,
  putApiHostHostnameHandler,
  deleteApiHostHostnameHandler,
  getApiHostHostnameDaemonsHandler,
  getApiHostHostnameDevicesHandler,
  postApiHostHostnameIdentifyDeviceHandler,
  getApiHostHostnameInventoryHandler,
  getApiHostHostnameSmartHandler,
  getApiIscsiDiscoveryauthHandler,
  putApiIscsiDiscoveryauthHandler,
  getApiIscsiTargetHandler,
  postApiIscsiTargetHandler,
  getApiIscsiTargetTargetIqnHandler,
  putApiIscsiTargetTargetIqnHandler,
  deleteApiIscsiTargetTargetIqnHandler,
  getApiLogsAllHandler,
  getApiLokiLabelNameValuesHandler,
  getApiLokiLabelsHandler,
  getApiLokiQueryHandler,
  getApiLokiQueryRangeHandler,
  getApiMgrModuleHandler,
  getApiMgrModuleModuleNameHandler,
  putApiMgrModuleModuleNameHandler,
  postApiMgrModuleModuleNameDisableHandler,
  postApiMgrModuleModuleNameEnableHandler,
  getApiMgrModuleModuleNameOptionsHandler,
  getApiMonitorHandler,
  postApiMotdHandler,
  deleteApiMotdClearHandler,
  postApiMultiClusterAuthHandler,
  getApiMultiClusterCheckTokenStatusHandler,
  deleteApiMultiClusterDeleteClusterClusterNameClusterUserHandler,
  putApiMultiClusterEditClusterHandler,
  getApiMultiClusterGetConfigHandler,
  getApiMultiClusterGetPrometheusApiUrlHandler,
  putApiMultiClusterReconnectClusterHandler,
  getApiMultiClusterSecurityConfigHandler,
  putApiMultiClusterSetConfigHandler,
  getApiNfsGaneshaClusterHandler,
  postApiNfsGaneshaClusterHandler,
  getApiNfsGaneshaClusterClusterIdHandler,
  deleteApiNfsGaneshaClusterClusterIdHandler,
  getApiNfsGaneshaExportHandler,
  postApiNfsGaneshaExportHandler,
  getApiNfsGaneshaExportClusterIdExportIdHandler,
  putApiNfsGaneshaExportClusterIdExportIdHandler,
  deleteApiNfsGaneshaExportClusterIdExportIdHandler,
  getApiNvmeofGatewayHandler,
  getApiNvmeofGatewayGroupHandler,
  putApiNvmeofGatewayIoStatsHandler,
  getApiNvmeofGatewayListenerInfoNqnHandler,
  getApiNvmeofGatewayLogLevelHandler,
  putApiNvmeofGatewayLogLevelHandler,
  putApiNvmeofGatewayRefreshNetworkHandler,
  getApiNvmeofGatewayStatsHandler,
  getApiNvmeofGatewayThreadStatsHandler,
  getApiNvmeofGatewayVersionHandler,
  getApiNvmeofSpdkLogLevelHandler,
  putApiNvmeofSpdkLogLevelHandler,
  putApiNvmeofSpdkLogLevelDisableHandler,
  getApiNvmeofSubsystemHandler,
  postApiNvmeofSubsystemHandler,
  getApiNvmeofSubsystemNqnHandler,
  deleteApiNvmeofSubsystemNqnHandler,
  putApiNvmeofSubsystemNqnChangeKeyHandler,
  getApiNvmeofSubsystemNqnConnectionHandler,
  getApiNvmeofSubsystemNqnHostHandler,
  postApiNvmeofSubsystemNqnHostHandler,
  deleteApiNvmeofSubsystemNqnHostHostNqnHandler,
  putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyHandler,
  putApiNvmeofSubsystemNqnHostHostNqnChangeKeyHandler,
  putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyHandler,
  putApiNvmeofSubsystemNqnHostHostNqnDelKeyHandler,
  getApiNvmeofSubsystemNqnListenerHandler,
  postApiNvmeofSubsystemNqnListenerHandler,
  deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidHandler,
  getApiNvmeofSubsystemNqnNamespaceHandler,
  postApiNvmeofSubsystemNqnNamespaceHandler,
  getApiNvmeofSubsystemNqnNamespaceListHostsHandler,
  getApiNvmeofSubsystemNqnNamespaceListLocationsHandler,
  getApiNvmeofSubsystemNqnNamespaceNsidHandler,
  deleteApiNvmeofSubsystemNqnNamespaceNsidHandler,
  patchApiNvmeofSubsystemNqnNamespaceNsidHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidAddHostHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidDelHostHandler,
  getApiNvmeofSubsystemNqnNamespaceNsidIoStatsHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidResizeHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidSetQosHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageHandler,
  putApiNvmeofSubsystemNqnNamespaceNsidUnpinHandler,
  putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksHandler,
  getApiOsdHandler,
  postApiOsdHandler,
  getApiOsdFlagsHandler,
  putApiOsdFlagsHandler,
  getApiOsdFlagsIndividualHandler,
  putApiOsdFlagsIndividualHandler,
  getApiOsdSafeToDeleteHandler,
  getApiOsdSafeToDestroyHandler,
  getApiOsdSettingsHandler,
  getApiOsdSvcIdHandler,
  putApiOsdSvcIdHandler,
  deleteApiOsdSvcIdHandler,
  postApiOsdSvcIdDestroyHandler,
  getApiOsdSvcIdDevicesHandler,
  getApiOsdSvcIdHistogramHandler,
  putApiOsdSvcIdMarkHandler,
  postApiOsdSvcIdPurgeHandler,
  postApiOsdSvcIdReweightHandler,
  postApiOsdSvcIdScrubHandler,
  getApiOsdSvcIdSmartHandler,
  getApiPerfCountersHandler,
  getApiPerfCountersMdsServiceIdHandler,
  getApiPerfCountersMgrServiceIdHandler,
  getApiPerfCountersMonServiceIdHandler,
  getApiPerfCountersOsdServiceIdHandler,
  getApiPerfCountersRbdMirrorServiceIdHandler,
  getApiPerfCountersRgwServiceIdHandler,
  getApiPerfCountersTcmuRunnerServiceIdHandler,
  getApiPoolHandler,
  postApiPoolHandler,
  getApiPoolPoolNameHandler,
  putApiPoolPoolNameHandler,
  deleteApiPoolPoolNameHandler,
  getApiPoolPoolNameConfigurationHandler,
  postApiPoolPoolNameMigrateHandler,
  getApiPrometheusHandler,
  getApiPrometheusAlertgroupHandler,
  getApiPrometheusDataHandler,
  getApiPrometheusNotificationsHandler,
  getApiPrometheusPrometheusQueryDataHandler,
  putApiPrometheusRemoveRemoteWriteHandler,
  getApiPrometheusRulesHandler,
  putApiPrometheusSetRemoteWriteHandler,
  postApiPrometheusSilenceHandler,
  deleteApiPrometheusSilenceSIdHandler,
  getApiPrometheusSilencesHandler,
  getApiRgwAccountsHandler,
  postApiRgwAccountsHandler,
  getApiRgwAccountsExistsHandler,
  getApiRgwAccountsAccountIdHandler,
  putApiRgwAccountsAccountIdHandler,
  deleteApiRgwAccountsAccountIdHandler,
  putApiRgwAccountsAccountIdQuotaHandler,
  putApiRgwAccountsAccountIdQuotaStatusHandler,
  getApiRgwAccountsAccountIdRolesHandler,
  putApiRgwAccountsAccountIdRolesHandler,
  postApiRgwAccountsAccountIdRolesHandler,
  getApiRgwAccountsAccountIdRolesRoleNameHandler,
  deleteApiRgwAccountsAccountIdRolesRoleNameHandler,
  getApiRgwAccountsAccountIdRolesRoleNamePolicyHandler,
  postApiRgwAccountsAccountIdRolesRoleNamePolicyHandler,
  getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameHandler,
  deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameHandler,
  getApiRgwBucketHandler,
  postApiRgwBucketHandler,
  deleteApiRgwBucketDeleteEncryptionHandler,
  getApiRgwBucketGetEncryptionHandler,
  getApiRgwBucketGetEncryptionConfigHandler,
  getApiRgwBucketLifecycleHandler,
  putApiRgwBucketLifecycleHandler,
  getApiRgwBucketNotificationHandler,
  putApiRgwBucketNotificationHandler,
  deleteApiRgwBucketNotificationHandler,
  getApiRgwBucketRatelimitHandler,
  putApiRgwBucketSetEncryptionConfigHandler,
  getApiRgwBucketBucketHandler,
  putApiRgwBucketBucketHandler,
  deleteApiRgwBucketBucketHandler,
  getApiRgwBucketUidRatelimitHandler,
  putApiRgwBucketUidRatelimitHandler,
  getApiRgwDaemonHandler,
  putApiRgwDaemonSetMultisiteConfigHandler,
  getApiRgwDaemonSvcIdHandler,
  putApiRgwMultisiteSyncFlowHandler,
  deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdHandler,
  putApiRgwMultisiteSyncPipeHandler,
  deleteApiRgwMultisiteSyncPipeGroupIdPipeIdHandler,
  getApiRgwMultisiteSyncPolicyHandler,
  putApiRgwMultisiteSyncPolicyGroupHandler,
  postApiRgwMultisiteSyncPolicyGroupHandler,
  getApiRgwMultisiteSyncPolicyGroupGroupIdHandler,
  deleteApiRgwMultisiteSyncPolicyGroupGroupIdHandler,
  getApiRgwMultisiteSyncStatusHandler,
  getApiRgwRealmHandler,
  postApiRgwRealmHandler,
  getApiRgwRealmGetAllRealmsInfoHandler,
  getApiRgwRealmGetRealmTokensHandler,
  postApiRgwRealmImportRealmTokenHandler,
  getApiRgwRealmRealmNameHandler,
  putApiRgwRealmRealmNameHandler,
  deleteApiRgwRealmRealmNameHandler,
  getApiRgwSiteHandler,
  getApiRgwTopicHandler,
  postApiRgwTopicHandler,
  getApiRgwTopicKeyHandler,
  deleteApiRgwTopicKeyHandler,
  getApiRgwUserHandler,
  postApiRgwUserHandler,
  getApiRgwUserGetEmailsHandler,
  getApiRgwUserRatelimitHandler,
  getApiRgwUserUidHandler,
  putApiRgwUserUidHandler,
  deleteApiRgwUserUidHandler,
  postApiRgwUserUidCapabilityHandler,
  deleteApiRgwUserUidCapabilityHandler,
  postApiRgwUserUidKeyHandler,
  deleteApiRgwUserUidKeyHandler,
  getApiRgwUserUidQuotaHandler,
  putApiRgwUserUidQuotaHandler,
  getApiRgwUserUidRatelimitHandler,
  putApiRgwUserUidRatelimitHandler,
  postApiRgwUserUidSubuserHandler,
  deleteApiRgwUserUidSubuserSubuserHandler,
  getApiRgwZoneHandler,
  postApiRgwZoneHandler,
  putApiRgwZoneCreateSystemUserHandler,
  getApiRgwZoneGetAllZonesInfoHandler,
  getApiRgwZoneGetPoolNamesHandler,
  getApiRgwZoneGetUserListHandler,
  putApiRgwZoneStorageClassHandler,
  postApiRgwZoneStorageClassHandler,
  getApiRgwZoneZoneNameHandler,
  putApiRgwZoneZoneNameHandler,
  deleteApiRgwZoneZoneNameHandler,
  getApiRgwZonegroupHandler,
  postApiRgwZonegroupHandler,
  getApiRgwZonegroupGetAllZonegroupsInfoHandler,
  getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdHandler,
  putApiRgwZonegroupStorageClassHandler,
  postApiRgwZonegroupStorageClassHandler,
  deleteApiRgwZonegroupStorageClassPlacementIdStorageClassHandler,
  getApiRgwZonegroupZonegroupNameHandler,
  putApiRgwZonegroupZonegroupNameHandler,
  deleteApiRgwZonegroupZonegroupNameHandler,
  getApiRoleHandler,
  postApiRoleHandler,
  getApiRoleNameHandler,
  putApiRoleNameHandler,
  deleteApiRoleNameHandler,
  postApiRoleNameCloneHandler,
  getApiServiceHandler,
  postApiServiceHandler,
  getApiServiceCertificateHandler,
  getApiServiceCertificateRootCaHandler,
  getApiServiceCertificateServiceNameHandler,
  getApiServiceKnownTypesHandler,
  getApiServiceServiceNameHandler,
  putApiServiceServiceNameHandler,
  deleteApiServiceServiceNameHandler,
  getApiServiceServiceNameDaemonsHandler,
  getApiSettingsHandler,
  putApiSettingsHandler,
  getApiSettingsNameHandler,
  putApiSettingsNameHandler,
  deleteApiSettingsNameHandler,
  getApiSmbClusterHandler,
  postApiSmbClusterHandler,
  getApiSmbClusterClusterIdHandler,
  deleteApiSmbClusterClusterIdHandler,
  getApiSmbJoinauthHandler,
  postApiSmbJoinauthHandler,
  getApiSmbJoinauthAuthIdHandler,
  deleteApiSmbJoinauthAuthIdHandler,
  getApiSmbShareHandler,
  postApiSmbShareHandler,
  putApiSmbShareQosHandler,
  getApiSmbShareClusterIdShareIdHandler,
  deleteApiSmbShareClusterIdShareIdHandler,
  getApiSmbUsersgroupsHandler,
  postApiSmbUsersgroupsHandler,
  getApiSmbUsersgroupsUsersGroupsIdHandler,
  deleteApiSmbUsersgroupsUsersGroupsIdHandler,
  getApiSummaryHandler,
  getApiTaskHandler,
  putApiTelemetryHandler,
  getApiTelemetryReportHandler,
  getApiUserHandler,
  postApiUserHandler,
  postApiUserValidatePasswordHandler,
  getApiUserUsernameHandler,
  putApiUserUsernameHandler,
  deleteApiUserUsernameHandler,
  postApiUserUsernameChangePasswordHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/auth',
    postApiAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/check',
    postApiAuthCheckHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/logout',
    postApiAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/image',
    getApiBlockImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image',
    postApiBlockImageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/image/clone_format_version',
    getApiBlockImageCloneFormatVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/image/default_features',
    getApiBlockImageDefaultFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/image/trash',
    getApiBlockImageTrashHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image/trash/purge',
    postApiBlockImageTrashPurgeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/block/image/trash/:image_id_spec',
    deleteApiBlockImageTrashImageIdSpecHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image/trash/:image_id_spec/restore',
    postApiBlockImageTrashImageIdSpecRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/image/:image_spec',
    getApiBlockImageImageSpecHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/block/image/:image_spec',
    putApiBlockImageImageSpecHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/block/image/:image_spec',
    deleteApiBlockImageImageSpecHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image/:image_spec/copy',
    postApiBlockImageImageSpecCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image/:image_spec/flatten',
    postApiBlockImageImageSpecFlattenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image/:image_spec/move_trash',
    postApiBlockImageImageSpecMoveTrashHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image/:image_spec/snap',
    postApiBlockImageImageSpecSnapHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    putApiBlockImageImageSpecSnapSnapshotNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    deleteApiBlockImageImageSpecSnapSnapshotNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/clone',
    postApiBlockImageImageSpecSnapSnapshotNameCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/rollback',
    postApiBlockImageImageSpecSnapSnapshotNameRollbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/mirroring/pool/:pool_name',
    getApiBlockMirroringPoolPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/block/mirroring/pool/:pool_name',
    putApiBlockMirroringPoolPoolNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer',
    postApiBlockMirroringPoolPoolNameBootstrapPeerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/token',
    postApiBlockMirroringPoolPoolNameBootstrapTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer',
    getApiBlockMirroringPoolPoolNamePeerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/peer',
    postApiBlockMirroringPoolPoolNamePeerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    getApiBlockMirroringPoolPoolNamePeerPeerUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    putApiBlockMirroringPoolPoolNamePeerPeerUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    deleteApiBlockMirroringPoolPoolNamePeerPeerUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/mirroring/site_name',
    getApiBlockMirroringSiteNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/block/mirroring/site_name',
    putApiBlockMirroringSiteNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/mirroring/summary',
    getApiBlockMirroringSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/mirroring/:pool_name/:image_name/summary',
    getApiBlockMirroringPoolNameImageNameSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/pool/:pool_name/group',
    getApiBlockPoolPoolNameGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/pool/:pool_name/group',
    postApiBlockPoolPoolNameGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name',
    getApiBlockPoolPoolNameGroupGroupNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name',
    putApiBlockPoolPoolNameGroupGroupNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name',
    deleteApiBlockPoolPoolNameGroupGroupNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/image',
    postApiBlockPoolPoolNameGroupGroupNameImageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/image',
    deleteApiBlockPoolPoolNameGroupGroupNameImageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    getApiBlockPoolPoolNameGroupGroupNameSnapHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    postApiBlockPoolPoolNameGroupGroupNameSnapHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/block/pool/:pool_name/namespace',
    getApiBlockPoolPoolNameNamespaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/block/pool/:pool_name/namespace',
    postApiBlockPoolPoolNameNamespaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/block/pool/:pool_name/namespace/:namespace',
    deleteApiBlockPoolPoolNameNamespaceNamespaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs',
    getApiCephfsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs',
    postApiCephfsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cephfs/auth',
    putApiCephfsAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/mirror',
    postApiCephfsMirrorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/mirror/daemon/status',
    getApiCephfsMirrorDaemonStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/mirror/directory',
    postApiCephfsMirrorDirectoryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/mirror/directory',
    deleteApiCephfsMirrorDirectoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/mirror/directory/:fs_name',
    getApiCephfsMirrorDirectoryFsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/mirror/disable',
    postApiCephfsMirrorDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/mirror/enable',
    postApiCephfsMirrorEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/mirror/token',
    postApiCephfsMirrorTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/mirror/:fs_name',
    getApiCephfsMirrorFsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    getApiCephfsMirrorFsNameCheckpointHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    postApiCephfsMirrorFsNameCheckpointHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    deleteApiCephfsMirrorFsNameCheckpointHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint/now',
    postApiCephfsMirrorFsNameCheckpointNowHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/mirror/:fs_name/status',
    getApiCephfsMirrorFsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/:peer_uuid',
    deleteApiCephfsMirrorFsNamePeerUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/remove/:name',
    deleteApiCephfsRemoveNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cephfs/rename',
    putApiCephfsRenameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/snapshot/schedule',
    postApiCephfsSnapshotScheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/snapshot/schedule/:fs',
    getApiCephfsSnapshotScheduleFsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cephfs/snapshot/schedule/:fs/:path',
    putApiCephfsSnapshotScheduleFsPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/activate',
    postApiCephfsSnapshotScheduleFsPathActivateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate',
    postApiCephfsSnapshotScheduleFsPathDeactivateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot',
    deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/subvolume',
    postApiCephfsSubvolumeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/subvolume/group',
    postApiCephfsSubvolumeGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name',
    getApiCephfsSubvolumeGroupVolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cephfs/subvolume/group/:vol_name',
    putApiCephfsSubvolumeGroupVolNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/subvolume/group/:vol_name',
    deleteApiCephfsSubvolumeGroupVolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name/info',
    getApiCephfsSubvolumeGroupVolNameInfoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/subvolume/snapshot',
    postApiCephfsSubvolumeSnapshotHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/subvolume/snapshot/clone',
    postApiCephfsSubvolumeSnapshotCloneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    getApiCephfsSubvolumeSnapshotVolNameSubvolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info',
    getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/subvolume/:vol_name',
    getApiCephfsSubvolumeVolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cephfs/subvolume/:vol_name',
    putApiCephfsSubvolumeVolNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/subvolume/:vol_name',
    deleteApiCephfsSubvolumeVolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/exists',
    getApiCephfsSubvolumeVolNameExistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/info',
    getApiCephfsSubvolumeVolNameInfoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    getApiCephfsSubvolumeVolNameSnapshotVisibilityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    putApiCephfsSubvolumeVolNameSnapshotVisibilityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/:fs_id',
    getApiCephfsFsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/:fs_id/client/:client_id',
    deleteApiCephfsFsIdClientClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/:fs_id/clients',
    getApiCephfsFsIdClientsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/:fs_id/get_root_directory',
    getApiCephfsFsIdGetRootDirectoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/:fs_id/ls_dir',
    getApiCephfsFsIdLsDirHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/:fs_id/mds_counters',
    getApiCephfsFsIdMdsCountersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/:fs_id/quota',
    getApiCephfsFsIdQuotaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cephfs/:fs_id/quota',
    putApiCephfsFsIdQuotaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cephfs/:fs_id/rename-path',
    putApiCephfsFsIdRenamePathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/:fs_id/snapshot',
    postApiCephfsFsIdSnapshotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/:fs_id/snapshot',
    deleteApiCephfsFsIdSnapshotHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cephfs/:fs_id/statfs',
    getApiCephfsFsIdStatfsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/:fs_id/tree',
    postApiCephfsFsIdTreeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/:fs_id/tree',
    deleteApiCephfsFsIdTreeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cephfs/:fs_id/unlink',
    deleteApiCephfsFsIdUnlinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cephfs/:fs_id/write_to_file',
    postApiCephfsFsIdWriteToFileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cluster',
    getApiClusterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cluster',
    putApiClusterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cluster/upgrade',
    getApiClusterUpgradeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cluster/upgrade/pause',
    putApiClusterUpgradePauseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cluster/upgrade/resume',
    putApiClusterUpgradeResumeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cluster/upgrade/start',
    postApiClusterUpgradeStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cluster/upgrade/status',
    getApiClusterUpgradeStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cluster/upgrade/stop',
    putApiClusterUpgradeStopHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cluster/user',
    getApiClusterUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cluster/user',
    putApiClusterUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cluster/user',
    postApiClusterUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cluster/user/export',
    postApiClusterUserExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cluster/user/:user_entities',
    deleteApiClusterUserUserEntitiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cluster_conf',
    getApiClusterConfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/cluster_conf',
    putApiClusterConfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cluster_conf',
    postApiClusterConfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cluster_conf/filter',
    getApiClusterConfFilterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cluster_conf/:name',
    getApiClusterConfNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cluster_conf/:name',
    deleteApiClusterConfNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/crush_rule',
    getApiCrushRuleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/crush_rule',
    postApiCrushRuleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/crush_rule/:name',
    getApiCrushRuleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/crush_rule/:name',
    deleteApiCrushRuleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/daemon',
    getApiDaemonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/daemon/:daemon_name',
    putApiDaemonDaemonNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/erasure_code_profile',
    getApiErasureCodeProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/erasure_code_profile',
    postApiErasureCodeProfileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/erasure_code_profile/:name',
    getApiErasureCodeProfileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/erasure_code_profile/:name',
    deleteApiErasureCodeProfileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/feature_toggles',
    getApiFeatureTogglesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/feedback',
    getApiFeedbackHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/feedback',
    postApiFeedbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/feedback/api_key',
    getApiFeedbackApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/feedback/api_key',
    postApiFeedbackApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/feedback/api_key',
    deleteApiFeedbackApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/grafana/dashboards',
    postApiGrafanaDashboardsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/grafana/url',
    getApiGrafanaUrlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/grafana/validation/:params',
    getApiGrafanaValidationParamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/hardware/compression',
    getApiHardwareCompressionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/hardware/hosts',
    getApiHardwareHostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/hardware/hosts/:hostname',
    getApiHardwareHostsHostnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/hardware/summary',
    getApiHardwareSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health/full',
    getApiHealthFullHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health/get_cluster_capacity',
    getApiHealthGetClusterCapacityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health/get_cluster_fsid',
    getApiHealthGetClusterFsidHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health/get_telemetry_status',
    getApiHealthGetTelemetryStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health/minimal',
    getApiHealthMinimalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health/snapshot',
    getApiHealthSnapshotHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/host',
    getApiHostHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/host',
    postApiHostHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/host/:hostname',
    getApiHostHostnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/host/:hostname',
    putApiHostHostnameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/host/:hostname',
    deleteApiHostHostnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/host/:hostname/daemons',
    getApiHostHostnameDaemonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/host/:hostname/devices',
    getApiHostHostnameDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/host/:hostname/identify_device',
    postApiHostHostnameIdentifyDeviceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/host/:hostname/inventory',
    getApiHostHostnameInventoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/host/:hostname/smart',
    getApiHostHostnameSmartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/iscsi/discoveryauth',
    getApiIscsiDiscoveryauthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/iscsi/discoveryauth',
    putApiIscsiDiscoveryauthHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/iscsi/target',
    getApiIscsiTargetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/iscsi/target',
    postApiIscsiTargetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/iscsi/target/:target_iqn',
    getApiIscsiTargetTargetIqnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/iscsi/target/:target_iqn',
    putApiIscsiTargetTargetIqnHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/iscsi/target/:target_iqn',
    deleteApiIscsiTargetTargetIqnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logs/all',
    getApiLogsAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/loki/label/:name/values',
    getApiLokiLabelNameValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/loki/labels',
    getApiLokiLabelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/loki/query',
    getApiLokiQueryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/loki/query_range',
    getApiLokiQueryRangeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/mgr/module',
    getApiMgrModuleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/mgr/module/:module_name',
    getApiMgrModuleModuleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/mgr/module/:module_name',
    putApiMgrModuleModuleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/mgr/module/:module_name/disable',
    postApiMgrModuleModuleNameDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/mgr/module/:module_name/enable',
    postApiMgrModuleModuleNameEnableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/mgr/module/:module_name/options',
    getApiMgrModuleModuleNameOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor',
    getApiMonitorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/motd',
    postApiMotdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/motd/clear',
    deleteApiMotdClearHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/multi-cluster/auth',
    postApiMultiClusterAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/multi-cluster/check_token_status',
    getApiMultiClusterCheckTokenStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user',
    deleteApiMultiClusterDeleteClusterClusterNameClusterUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/multi-cluster/edit_cluster',
    putApiMultiClusterEditClusterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/multi-cluster/get_config',
    getApiMultiClusterGetConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/multi-cluster/get_prometheus_api_url',
    getApiMultiClusterGetPrometheusApiUrlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/multi-cluster/reconnect_cluster',
    putApiMultiClusterReconnectClusterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/multi-cluster/security_config',
    getApiMultiClusterSecurityConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/multi-cluster/set_config',
    putApiMultiClusterSetConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nfs-ganesha/cluster',
    getApiNfsGaneshaClusterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/nfs-ganesha/cluster',
    postApiNfsGaneshaClusterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nfs-ganesha/cluster/:cluster_id',
    getApiNfsGaneshaClusterClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/nfs-ganesha/cluster/:cluster_id',
    deleteApiNfsGaneshaClusterClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nfs-ganesha/export',
    getApiNfsGaneshaExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/nfs-ganesha/export',
    postApiNfsGaneshaExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    getApiNfsGaneshaExportClusterIdExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    putApiNfsGaneshaExportClusterIdExportIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    deleteApiNfsGaneshaExportClusterIdExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/gateway',
    getApiNvmeofGatewayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/gateway/group',
    getApiNvmeofGatewayGroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/gateway/io_stats',
    putApiNvmeofGatewayIoStatsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/gateway/listener_info/:nqn',
    getApiNvmeofGatewayListenerInfoNqnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/gateway/log_level',
    getApiNvmeofGatewayLogLevelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/gateway/log_level',
    putApiNvmeofGatewayLogLevelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/gateway/refresh_network',
    putApiNvmeofGatewayRefreshNetworkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/gateway/stats',
    getApiNvmeofGatewayStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/gateway/thread_stats',
    getApiNvmeofGatewayThreadStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/gateway/version',
    getApiNvmeofGatewayVersionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/spdk/log_level',
    getApiNvmeofSpdkLogLevelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/spdk/log_level',
    putApiNvmeofSpdkLogLevelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/spdk/log_level/disable',
    putApiNvmeofSpdkLogLevelDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem',
    getApiNvmeofSubsystemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/nvmeof/subsystem',
    postApiNvmeofSubsystemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn',
    getApiNvmeofSubsystemNqnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn',
    deleteApiNvmeofSubsystemNqnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/change_key',
    putApiNvmeofSubsystemNqnChangeKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/connection',
    getApiNvmeofSubsystemNqnConnectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/host',
    getApiNvmeofSubsystemNqnHostHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/host',
    postApiNvmeofSubsystemNqnHostHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn',
    deleteApiNvmeofSubsystemNqnHostHostNqnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key',
    putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key',
    putApiNvmeofSubsystemNqnHostHostNqnChangeKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key',
    putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key',
    putApiNvmeofSubsystemNqnHostHostNqnDelKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/listener',
    getApiNvmeofSubsystemNqnListenerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/listener',
    postApiNvmeofSubsystemNqnListenerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace',
    getApiNvmeofSubsystemNqnNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/namespace',
    postApiNvmeofSubsystemNqnNamespaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_hosts',
    getApiNvmeofSubsystemNqnNamespaceListHostsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_locations',
    getApiNvmeofSubsystemNqnNamespaceListLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    getApiNvmeofSubsystemNqnNamespaceNsidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    deleteApiNvmeofSubsystemNqnNamespaceNsidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    patchApiNvmeofSubsystemNqnNamespaceNsidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host',
    putApiNvmeofSubsystemNqnNamespaceNsidAddHostHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location',
    putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility',
    putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host',
    putApiNvmeofSubsystemNqnNamespaceNsidDelHostHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats',
    getApiNvmeofSubsystemNqnNamespaceNsidIoStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size',
    putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize',
    putApiNvmeofSubsystemNqnNamespaceNsidResizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize',
    putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos',
    putApiNvmeofSubsystemNqnNamespaceNsidSetQosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image',
    putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin',
    putApiNvmeofSubsystemNqnNamespaceNsidUnpinHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks',
    putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd',
    getApiOsdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/osd',
    postApiOsdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/flags',
    getApiOsdFlagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/osd/flags',
    putApiOsdFlagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/flags/individual',
    getApiOsdFlagsIndividualHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/osd/flags/individual',
    putApiOsdFlagsIndividualHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/safe_to_delete',
    getApiOsdSafeToDeleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/safe_to_destroy',
    getApiOsdSafeToDestroyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/settings',
    getApiOsdSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/:svc_id',
    getApiOsdSvcIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/osd/:svc_id',
    putApiOsdSvcIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/osd/:svc_id',
    deleteApiOsdSvcIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/osd/:svc_id/destroy',
    postApiOsdSvcIdDestroyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/:svc_id/devices',
    getApiOsdSvcIdDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/:svc_id/histogram',
    getApiOsdSvcIdHistogramHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/osd/:svc_id/mark',
    putApiOsdSvcIdMarkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/osd/:svc_id/purge',
    postApiOsdSvcIdPurgeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/osd/:svc_id/reweight',
    postApiOsdSvcIdReweightHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/osd/:svc_id/scrub',
    postApiOsdSvcIdScrubHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/osd/:svc_id/smart',
    getApiOsdSvcIdSmartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf_counters',
    getApiPerfCountersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf_counters/mds/:service_id',
    getApiPerfCountersMdsServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf_counters/mgr/:service_id',
    getApiPerfCountersMgrServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf_counters/mon/:service_id',
    getApiPerfCountersMonServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf_counters/osd/:service_id',
    getApiPerfCountersOsdServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf_counters/rbd-mirror/:service_id',
    getApiPerfCountersRbdMirrorServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf_counters/rgw/:service_id',
    getApiPerfCountersRgwServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf_counters/tcmu-runner/:service_id',
    getApiPerfCountersTcmuRunnerServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pool',
    getApiPoolHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pool',
    postApiPoolHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pool/:pool_name',
    getApiPoolPoolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/pool/:pool_name',
    putApiPoolPoolNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/pool/:pool_name',
    deleteApiPoolPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pool/:pool_name/configuration',
    getApiPoolPoolNameConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pool/:pool_name/migrate',
    postApiPoolPoolNameMigrateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prometheus',
    getApiPrometheusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prometheus/alertgroup',
    getApiPrometheusAlertgroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prometheus/data',
    getApiPrometheusDataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prometheus/notifications',
    getApiPrometheusNotificationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prometheus/prometheus_query_data',
    getApiPrometheusPrometheusQueryDataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/prometheus/remove_remote_write',
    putApiPrometheusRemoveRemoteWriteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prometheus/rules',
    getApiPrometheusRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/prometheus/set_remote_write',
    putApiPrometheusSetRemoteWriteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/prometheus/silence',
    postApiPrometheusSilenceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/prometheus/silence/:s_id',
    deleteApiPrometheusSilenceSIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prometheus/silences',
    getApiPrometheusSilencesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/accounts',
    getApiRgwAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/accounts',
    postApiRgwAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/accounts/exists',
    getApiRgwAccountsExistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/accounts/:account_id',
    getApiRgwAccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/accounts/:account_id',
    putApiRgwAccountsAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/accounts/:account_id',
    deleteApiRgwAccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/accounts/:account_id/quota',
    putApiRgwAccountsAccountIdQuotaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/accounts/:account_id/quota/status',
    putApiRgwAccountsAccountIdQuotaStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/accounts/:account_id/roles',
    getApiRgwAccountsAccountIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/accounts/:account_id/roles',
    putApiRgwAccountsAccountIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/accounts/:account_id/roles',
    postApiRgwAccountsAccountIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    getApiRgwAccountsAccountIdRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    deleteApiRgwAccountsAccountIdRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    getApiRgwAccountsAccountIdRolesRoleNamePolicyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    postApiRgwAccountsAccountIdRolesRoleNamePolicyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/bucket',
    getApiRgwBucketHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/bucket',
    postApiRgwBucketHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/bucket/deleteEncryption',
    deleteApiRgwBucketDeleteEncryptionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/bucket/getEncryption',
    getApiRgwBucketGetEncryptionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/bucket/getEncryptionConfig',
    getApiRgwBucketGetEncryptionConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/bucket/lifecycle',
    getApiRgwBucketLifecycleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/bucket/lifecycle',
    putApiRgwBucketLifecycleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/bucket/notification',
    getApiRgwBucketNotificationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/bucket/notification',
    putApiRgwBucketNotificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/bucket/notification',
    deleteApiRgwBucketNotificationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/bucket/ratelimit',
    getApiRgwBucketRatelimitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/bucket/setEncryptionConfig',
    putApiRgwBucketSetEncryptionConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/bucket/:bucket',
    getApiRgwBucketBucketHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/bucket/:bucket',
    putApiRgwBucketBucketHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/bucket/:bucket',
    deleteApiRgwBucketBucketHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/bucket/:uid/ratelimit',
    getApiRgwBucketUidRatelimitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/bucket/:uid/ratelimit',
    putApiRgwBucketUidRatelimitHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/daemon',
    getApiRgwDaemonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/daemon/set_multisite_config',
    putApiRgwDaemonSetMultisiteConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/daemon/:svc_id',
    getApiRgwDaemonSvcIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/multisite/sync-flow',
    putApiRgwMultisiteSyncFlowHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id',
    deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/multisite/sync-pipe',
    putApiRgwMultisiteSyncPipeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id',
    deleteApiRgwMultisiteSyncPipeGroupIdPipeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/multisite/sync-policy',
    getApiRgwMultisiteSyncPolicyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/multisite/sync-policy-group',
    putApiRgwMultisiteSyncPolicyGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/multisite/sync-policy-group',
    postApiRgwMultisiteSyncPolicyGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    getApiRgwMultisiteSyncPolicyGroupGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    deleteApiRgwMultisiteSyncPolicyGroupGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/multisite/sync_status',
    getApiRgwMultisiteSyncStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/realm',
    getApiRgwRealmHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/realm',
    postApiRgwRealmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/realm/get_all_realms_info',
    getApiRgwRealmGetAllRealmsInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/realm/get_realm_tokens',
    getApiRgwRealmGetRealmTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/realm/import_realm_token',
    postApiRgwRealmImportRealmTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/realm/:realm_name',
    getApiRgwRealmRealmNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/realm/:realm_name',
    putApiRgwRealmRealmNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/realm/:realm_name',
    deleteApiRgwRealmRealmNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/site',
    getApiRgwSiteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/topic',
    getApiRgwTopicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/topic',
    postApiRgwTopicHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/topic/:key',
    getApiRgwTopicKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/topic/:key',
    deleteApiRgwTopicKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/user',
    getApiRgwUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/user',
    postApiRgwUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/user/get_emails',
    getApiRgwUserGetEmailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/user/ratelimit',
    getApiRgwUserRatelimitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/user/:uid',
    getApiRgwUserUidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/user/:uid',
    putApiRgwUserUidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/user/:uid',
    deleteApiRgwUserUidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/user/:uid/capability',
    postApiRgwUserUidCapabilityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/user/:uid/capability',
    deleteApiRgwUserUidCapabilityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/user/:uid/key',
    postApiRgwUserUidKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/user/:uid/key',
    deleteApiRgwUserUidKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/user/:uid/quota',
    getApiRgwUserUidQuotaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/user/:uid/quota',
    putApiRgwUserUidQuotaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/user/:uid/ratelimit',
    getApiRgwUserUidRatelimitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/user/:uid/ratelimit',
    putApiRgwUserUidRatelimitHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/user/:uid/subuser',
    postApiRgwUserUidSubuserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/user/:uid/subuser/:subuser',
    deleteApiRgwUserUidSubuserSubuserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/zone',
    getApiRgwZoneHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/zone',
    postApiRgwZoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/zone/create_system_user',
    putApiRgwZoneCreateSystemUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/zone/get_all_zones_info',
    getApiRgwZoneGetAllZonesInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/zone/get_pool_names',
    getApiRgwZoneGetPoolNamesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/zone/get_user_list',
    getApiRgwZoneGetUserListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/zone/storage-class',
    putApiRgwZoneStorageClassHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/zone/storage-class',
    postApiRgwZoneStorageClassHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/zone/:zone_name',
    getApiRgwZoneZoneNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/zone/:zone_name',
    putApiRgwZoneZoneNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/zone/:zone_name',
    deleteApiRgwZoneZoneNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/zonegroup',
    getApiRgwZonegroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/zonegroup',
    postApiRgwZonegroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/zonegroup/get_all_zonegroups_info',
    getApiRgwZonegroupGetAllZonegroupsInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/zonegroup/storage-class',
    putApiRgwZonegroupStorageClassHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rgw/zonegroup/storage-class',
    postApiRgwZonegroupStorageClassHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    deleteApiRgwZonegroupStorageClassPlacementIdStorageClassHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/rgw/zonegroup/:zonegroup_name',
    getApiRgwZonegroupZonegroupNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rgw/zonegroup/:zonegroup_name',
    putApiRgwZonegroupZonegroupNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rgw/zonegroup/:zonegroup_name',
    deleteApiRgwZonegroupZonegroupNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/role',
    getApiRoleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/role',
    postApiRoleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/role/:name',
    getApiRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/role/:name',
    putApiRoleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/role/:name',
    deleteApiRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/role/:name/clone',
    postApiRoleNameCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/service',
    getApiServiceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/service',
    postApiServiceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/service/certificate',
    getApiServiceCertificateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/service/certificate/root-ca',
    getApiServiceCertificateRootCaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/service/certificate/:service_name',
    getApiServiceCertificateServiceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/service/known_types',
    getApiServiceKnownTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/service/:service_name',
    getApiServiceServiceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/service/:service_name',
    putApiServiceServiceNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/service/:service_name',
    deleteApiServiceServiceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/service/:service_name/daemons',
    getApiServiceServiceNameDaemonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings',
    getApiSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/settings',
    putApiSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/:name',
    getApiSettingsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/settings/:name',
    putApiSettingsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/settings/:name',
    deleteApiSettingsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/smb/cluster',
    getApiSmbClusterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/smb/cluster',
    postApiSmbClusterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/smb/cluster/:cluster_id',
    getApiSmbClusterClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/smb/cluster/:cluster_id',
    deleteApiSmbClusterClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/smb/joinauth',
    getApiSmbJoinauthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/smb/joinauth',
    postApiSmbJoinauthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/smb/joinauth/:auth_id',
    getApiSmbJoinauthAuthIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/smb/joinauth/:auth_id',
    deleteApiSmbJoinauthAuthIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/smb/share',
    getApiSmbShareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/smb/share',
    postApiSmbShareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/smb/share/qos',
    putApiSmbShareQosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/smb/share/:cluster_id/:share_id',
    getApiSmbShareClusterIdShareIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/smb/share/:cluster_id/:share_id',
    deleteApiSmbShareClusterIdShareIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/smb/usersgroups',
    getApiSmbUsersgroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/smb/usersgroups',
    postApiSmbUsersgroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/smb/usersgroups/:users_groups_id',
    getApiSmbUsersgroupsUsersGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/smb/usersgroups/:users_groups_id',
    deleteApiSmbUsersgroupsUsersGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/summary',
    getApiSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/task',
    getApiTaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/telemetry',
    putApiTelemetryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/report',
    getApiTelemetryReportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user',
    getApiUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user',
    postApiUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/validate_password',
    postApiUserValidatePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/:username',
    getApiUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user/:username',
    putApiUserUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/:username',
    deleteApiUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/:username/change_password',
    postApiUserUsernameChangePasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
