import { Hono } from 'hono'
import {
  postSettingsRefreshCustomInstanceUserPwdHandler,
  getSettingsExternalInstancePgStatusHandler,
  postSettingsExternalInstancePgSetupHandler,
  getSettingsExternalInstancePgDatabasesHandler,
  postSettingsExternalInstancePgDatabasesNameHandler,
  deleteSettingsExternalInstancePgDatabasesNameHandler,
  postSettingsListCustomInstancePgDatabasesHandler,
  getSettingsDatatableRolesHandler,
  postSettingsDatatableRolesHandler,
  postSettingsDatatableRolesIdHandler,
  deleteSettingsDatatableRolesIdHandler,
  postSettingsSetupCustomInstancePgDatabaseNameHandler,
  postSettingsDropCustomInstancePgDatabaseNameHandler,
  getSettingsGlobalKeyHandler,
  postSettingsGlobalKeyHandler,
  getSettingsInstanceUiHandler,
  getSettingsLocalHandler,
  getSettingsClientIpTrustHandler,
  getSettingsClientIpDiagnosticsHandler,
  getSettingsSmtpConfiguredHandler,
  postSettingsTestSmtpHandler,
  postSettingsTestCriticalChannelsHandler,
  getSettingsCriticalAlertsHandler,
  postSettingsCriticalAlertsIdAcknowledgeHandler,
  postSettingsCriticalAlertsAcknowledgeAllHandler,
  postSettingsTestLicenseKeyHandler,
  postSettingsTestObjectStorageConfigHandler,
  getSettingsObjectStorageUsageHandler,
  postSettingsObjectStorageUsageHandler,
  postSettingsRunLogCleanupHandler,
  getSettingsLogCleanupStatusHandler,
  getSettingsAuditLogsS3StatusHandler,
  postSettingsAuditLogsS3BackfillHandler,
  getSettingsAuditLogsS3BackfillStatusHandler,
  postSettingsSendStatsHandler,
  postSettingsRestartWorkerGroupWorkerGroupHandler,
  getSettingsGetStatsHandler,
  getSettingsLatestKeyRenewalAttemptHandler,
  postSettingsRenewLicenseKeyHandler,
  getSettingsOfflineLicenseStatusHandler,
  getSettingsInstanceHashHandler,
  postSettingsCustomerPortalHandler,
  getSettingsListGlobalHandler,
  getSettingsGithubAppStaleWebhooksHandler,
  getSettingsInstanceConfigHandler,
  putSettingsInstanceConfigHandler,
  postSettingsTestSecretBackendHandler,
  postSettingsMigrateSecretsToVaultHandler,
  postSettingsMigrateSecretsToDatabaseHandler,
  postSettingsTestAzureKvBackendHandler,
  postSettingsMigrateSecretsToAzureKvHandler,
  postSettingsMigrateSecretsFromAzureKvHandler,
  postSettingsTestAwsSmBackendHandler,
  postSettingsMigrateSecretsToAwsSmHandler,
  postSettingsMigrateSecretsFromAwsSmHandler,
  postSettingsTestHttpStoreBackendHandler,
  postSettingsMigrateSecretsFromHttpStoreHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .post(
    '/settings/refresh_custom_instance_user_pwd',
    postSettingsRefreshCustomInstanceUserPwdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/external_instance_pg/status',
    getSettingsExternalInstancePgStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/external_instance_pg/setup',
    postSettingsExternalInstancePgSetupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/external_instance_pg/databases',
    getSettingsExternalInstancePgDatabasesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/external_instance_pg/databases/:name',
    postSettingsExternalInstancePgDatabasesNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/external_instance_pg/databases/:name',
    deleteSettingsExternalInstancePgDatabasesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/list_custom_instance_pg_databases',
    postSettingsListCustomInstancePgDatabasesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/datatable_roles',
    getSettingsDatatableRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/datatable_roles',
    postSettingsDatatableRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/datatable_roles/:id',
    postSettingsDatatableRolesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/datatable_roles/:id',
    deleteSettingsDatatableRolesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/setup_custom_instance_pg_database/:name',
    postSettingsSetupCustomInstancePgDatabaseNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/drop_custom_instance_pg_database/:name',
    postSettingsDropCustomInstancePgDatabaseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/global/:key',
    getSettingsGlobalKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/global/:key',
    postSettingsGlobalKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/instance_ui',
    getSettingsInstanceUiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/local',
    getSettingsLocalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/client_ip_trust',
    getSettingsClientIpTrustHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/client_ip_diagnostics',
    getSettingsClientIpDiagnosticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/smtp_configured',
    getSettingsSmtpConfiguredHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/test_smtp',
    postSettingsTestSmtpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/test_critical_channels',
    postSettingsTestCriticalChannelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/critical_alerts',
    getSettingsCriticalAlertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/critical_alerts/:id/acknowledge',
    postSettingsCriticalAlertsIdAcknowledgeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/critical_alerts/acknowledge_all',
    postSettingsCriticalAlertsAcknowledgeAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/test_license_key',
    postSettingsTestLicenseKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/test_object_storage_config',
    postSettingsTestObjectStorageConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/object_storage_usage',
    getSettingsObjectStorageUsageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/object_storage_usage',
    postSettingsObjectStorageUsageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/run_log_cleanup',
    postSettingsRunLogCleanupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/log_cleanup_status',
    getSettingsLogCleanupStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/audit_logs_s3_status',
    getSettingsAuditLogsS3StatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/audit_logs_s3_backfill',
    postSettingsAuditLogsS3BackfillHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/audit_logs_s3_backfill_status',
    getSettingsAuditLogsS3BackfillStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/send_stats',
    postSettingsSendStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/restart_worker_group/:worker_group',
    postSettingsRestartWorkerGroupWorkerGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/get_stats',
    getSettingsGetStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/latest_key_renewal_attempt',
    getSettingsLatestKeyRenewalAttemptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/renew_license_key',
    postSettingsRenewLicenseKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/offline_license_status',
    getSettingsOfflineLicenseStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/instance_hash',
    getSettingsInstanceHashHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/customer_portal',
    postSettingsCustomerPortalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/list_global',
    getSettingsListGlobalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/github_app_stale_webhooks',
    getSettingsGithubAppStaleWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/instance_config',
    getSettingsInstanceConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/instance_config',
    putSettingsInstanceConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/test_secret_backend',
    postSettingsTestSecretBackendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/migrate_secrets_to_vault',
    postSettingsMigrateSecretsToVaultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/migrate_secrets_to_database',
    postSettingsMigrateSecretsToDatabaseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/test_azure_kv_backend',
    postSettingsTestAzureKvBackendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/migrate_secrets_to_azure_kv',
    postSettingsMigrateSecretsToAzureKvHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/migrate_secrets_from_azure_kv',
    postSettingsMigrateSecretsFromAzureKvHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/test_aws_sm_backend',
    postSettingsTestAwsSmBackendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/migrate_secrets_to_aws_sm',
    postSettingsMigrateSecretsToAwsSmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/migrate_secrets_from_aws_sm',
    postSettingsMigrateSecretsFromAwsSmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/test_http_store_backend',
    postSettingsTestHttpStoreBackendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/migrate_secrets_from_http_store',
    postSettingsMigrateSecretsFromHttpStoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
