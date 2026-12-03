import { Elysia, t } from 'elysia'
import {
  AwsSecretsManagerSettingsSchema,
  AzureKeyVaultSettingsSchema,
  ClientIpDiagnosticsSchema,
  ClientIpTrustViewSchema,
  CriticalAlertSchema,
  CustomInstanceDbSchema,
  CustomInstanceDbLogsSchema,
  CustomInstanceDbTagSchema,
  DatatableRoleClusterSchema,
  ExternalInstancePgSetupReportSchema,
  ExternalInstancePgSetupStepSchema,
  ExternalInstancePgStatusSchema,
  GlobalSettingSchema,
  HttpStoreAuthSchema,
  HttpStoreSettingsSchema,
  InstanceConfigSchema,
  InstanceDatatableRoleSchema,
  LoggedWizardStatusSchema,
  SecretMigrationFailureSchema,
  SecretMigrationReportSchema,
  VaultSettingsSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    AwsSecretsManagerSettings: AwsSecretsManagerSettingsSchema,
    AzureKeyVaultSettings: AzureKeyVaultSettingsSchema,
    ClientIpDiagnostics: ClientIpDiagnosticsSchema,
    ClientIpTrustView: ClientIpTrustViewSchema,
    CriticalAlert: CriticalAlertSchema,
    CustomInstanceDb: CustomInstanceDbSchema,
    CustomInstanceDbLogs: CustomInstanceDbLogsSchema,
    CustomInstanceDbTag: CustomInstanceDbTagSchema,
    DatatableRoleCluster: DatatableRoleClusterSchema,
    ExternalInstancePgSetupReport: ExternalInstancePgSetupReportSchema,
    ExternalInstancePgSetupStep: ExternalInstancePgSetupStepSchema,
    ExternalInstancePgStatus: ExternalInstancePgStatusSchema,
    GlobalSetting: GlobalSettingSchema,
    HttpStoreAuth: HttpStoreAuthSchema,
    HttpStoreSettings: HttpStoreSettingsSchema,
    InstanceConfig: InstanceConfigSchema,
    InstanceDatatableRole: InstanceDatatableRoleSchema,
    LoggedWizardStatus: LoggedWizardStatusSchema,
    SecretMigrationFailure: SecretMigrationFailureSchema,
    SecretMigrationReport: SecretMigrationReportSchema,
    VaultSettings: VaultSettingsSchema,
  })
  .post('/settings/refresh_custom_instance_user_pwd', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.refreshCustomInstanceUserPwdResponse200 },
    detail: {
      tags: ['setting'],
      summary:
        'Refreshes the passwords for the custom_instance_user and the custom_instance_replication_user (used by postgres triggers)',
      operationId: 'refreshCustomInstanceUserPwd',
    },
  })
  .get('/settings/external_instance_pg/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ExternalInstancePgStatus' },
    detail: {
      tags: ['setting'],
      summary:
        'Returns whether the external instance cluster is configured and how its last setup went',
      operationId: 'getExternalInstancePgStatus',
    },
  })
  .post('/settings/external_instance_pg/setup', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.setupExternalInstancePgBody,
    response: { 200: 'ExternalInstancePgSetupReport' },
    detail: {
      tags: ['setting'],
      summary:
        'Sets up the external instance cluster with its saved admin login, optionally rotating the passwords Windmill manages on it (enterprise edition only)',
      operationId: 'setupExternalInstancePg',
    },
  })
  .get('/settings/external_instance_pg/databases', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.listExternalInstancePgDatabasesResponse200 },
    detail: {
      tags: ['setting'],
      summary:
        'Lists the databases Windmill created on the external instance cluster, with the workspaces whose data tables, Ducklake catalogs or pending fork cleanups use each',
      operationId: 'listExternalInstancePgDatabases',
    },
  })
  .post('/settings/external_instance_pg/databases/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.createExternalInstancePgDatabaseParams,
    body: SettingsModel.createExternalInstancePgDatabaseBody,
    response: { 200: SettingsModel.createExternalInstancePgDatabaseResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Creates a database on the external instance cluster (enterprise edition only)',
      operationId: 'createExternalInstancePgDatabase',
    },
  })
  .delete('/settings/external_instance_pg/databases/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.dropExternalInstancePgDatabaseParams,
    response: { 200: SettingsModel.dropExternalInstancePgDatabaseResponse200 },
    detail: {
      tags: ['setting'],
      summary:
        'Drops a database Windmill created on the external instance cluster, refused while a data table, Ducklake catalog or pending fork cleanup uses it',
      operationId: 'dropExternalInstancePgDatabase',
    },
  })
  .post('/settings/list_custom_instance_pg_databases', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.listCustomInstanceDbsResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Returns the set-up statuses of custom instance pg databases',
      operationId: 'listCustomInstanceDbs',
    },
  })
  .get('/settings/datatable_roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.listInstanceDatatableRolesQuery,
    response: { 200: SettingsModel.listInstanceDatatableRolesResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'list the data table roles of one Windmill-managed Postgres cluster',
      operationId: 'listInstanceDatatableRoles',
    },
  })
  .post('/settings/datatable_roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.createInstanceDatatableRoleBody,
    response: { 200: 'InstanceDatatableRole', 409: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'create a data table role on a Windmill-managed Postgres cluster',
      operationId: 'createInstanceDatatableRole',
    },
  })
  .post('/settings/datatable_roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.updateInstanceDatatableRoleParams,
    body: SettingsModel.updateInstanceDatatableRoleBody,
    response: { 200: 'InstanceDatatableRole' },
    detail: {
      tags: ['setting'],
      summary: 'rename a data table role or turn its login on and off',
      operationId: 'updateInstanceDatatableRole',
    },
  })
  .delete('/settings/datatable_roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.deleteInstanceDatatableRoleParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'drop a data table role from the cluster and from every workspace that named it',
      operationId: 'deleteInstanceDatatableRole',
    },
  })
  .post('/settings/setup_custom_instance_pg_database/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.setupCustomInstanceDbParams,
    body: SettingsModel.setupCustomInstanceDbBody,
    response: { 200: 'CustomInstanceDb' },
    detail: {
      tags: ['setting'],
      summary:
        'Runs CREATE DATABASE on the Windmill Postgres and grants access to the custom_instance_user',
      operationId: 'setupCustomInstanceDb',
    },
  })
  .post('/settings/drop_custom_instance_pg_database/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.dropCustomInstanceDbParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'Drops a custom instance database (superadmin only, irreversible)',
      operationId: 'dropCustomInstanceDb',
    },
  })
  .get('/settings/global/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getGlobalParams,
    query: SettingsModel.getGlobalQuery,
    response: { 200: SettingsModel.getGlobalResponse200 },
    detail: { tags: ['setting'], summary: 'get global settings', operationId: 'getGlobal' },
  })
  .post('/settings/global/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.setGlobalParams,
    body: SettingsModel.setGlobalBody,
    response: { 200: t.Void() },
    detail: { tags: ['setting'], summary: 'post global settings', operationId: 'setGlobal' },
  })
  .get('/settings/instance_ui', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getInstanceUiResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get the instance-wide announcement banner, accent color and API base url',
      description:
        'Readable by any authenticated user; every page load reads it. Each value\nis the raw stored setting, or null when unset.\n',
      operationId: 'getInstanceUi',
    },
  })
  .get('/settings/local', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getLocalResponse200 },
    detail: { tags: ['setting'], summary: 'get local settings', operationId: 'getLocal' },
  })
  .get('/settings/client_ip_trust', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getClientIpTrustResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'whether a whole private range is trusted as proxies',
      description:
        "Any signed-in user. True while a whole private range is trusted as proxies (the default\nwith nothing configured, `private`, or a range such as 10.0.0.0/8): a host on the\ninstance's private network can then claim an address a token's allowlist accepts.\n",
      operationId: 'getClientIpTrust',
    },
  })
  .get('/settings/client_ip_diagnostics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ClientIpDiagnostics' },
    detail: {
      tags: ['setting'],
      summary: "what the server believes about the caller's client IP and the proxies it has seen",
      description:
        'Superadmin only. How the server resolves the client address of this very request, which\nproxies it trusts for token IP allowlists (enforced) and, when it differs by Cloudflare, for\naudit entries and login rate limits (attributed), and the peers whose forwarding headers\nwere not believed, as seen by the server process answering.\n',
      operationId: 'getClientIpDiagnostics',
    },
  })
  .get('/settings/smtp_configured', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSmtpConfiguredResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'whether instance SMTP is configured',
      description:
        'Readable by any authenticated user. True when this build can send email\nand SMTP is set, either in the smtp_settings instance setting or through\nthe SMTP_* environment variables.\n',
      operationId: 'getSmtpConfigured',
    },
  })
  .post('/settings/test_smtp', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.testSmtpBody,
    response: { 200: t.Void() },
    detail: { tags: ['setting'], summary: 'test smtp', operationId: 'testSmtp' },
  })
  .post('/settings/test_critical_channels', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.testCriticalChannelsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'test critical channels',
      operationId: 'testCriticalChannels',
    },
  })
  .get('/settings/critical_alerts', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getCriticalAlertsQuery,
    response: { 200: SettingsModel.getCriticalAlertsResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Get all critical alerts',
      operationId: 'getCriticalAlerts',
    },
  })
  .post('/settings/critical_alerts/:id/acknowledge', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.acknowledgeCriticalAlertParams,
    response: { 200: SettingsModel.acknowledgeCriticalAlertResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Acknowledge a critical alert',
      operationId: 'acknowledgeCriticalAlert',
    },
  })
  .post('/settings/critical_alerts/acknowledge_all', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.acknowledgeAllCriticalAlertsResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Acknowledge all unacknowledged critical alerts',
      operationId: 'acknowledgeAllCriticalAlerts',
    },
  })
  .post('/settings/test_license_key', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.testLicenseKeyBody,
    response: { 200: t.Void() },
    detail: { tags: ['setting'], summary: 'test license key', operationId: 'testLicenseKey' },
  })
  .post('/settings/test_object_storage_config', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.testObjectStorageConfigBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'test object storage config',
      operationId: 'testObjectStorageConfig',
    },
  })
  .get('/settings/object_storage_usage', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getObjectStorageUsageResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get current or last object storage usage computation (null if never run)',
      operationId: 'getObjectStorageUsage',
    },
  })
  .post('/settings/object_storage_usage', () => { throw new Error('Not implemented') }, {
    response: { 202: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'start a background computation of object storage usage by top-level folder',
      operationId: 'computeObjectStorageUsage',
    },
  })
  .post('/settings/run_log_cleanup', () => { throw new Error('Not implemented') }, {
    response: { 202: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'start a manual cleanup of expired logs from object storage',
      operationId: 'runLogCleanup',
    },
  })
  .get('/settings/log_cleanup_status', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getLogCleanupStatusResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get status of the manual log cleanup task',
      operationId: 'getLogCleanupStatus',
    },
  })
  .get('/settings/audit_logs_s3_status', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getAuditLogsS3StatusResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get status of the audit-log object-store export cursor',
      operationId: 'getAuditLogsS3Status',
    },
  })
  .post('/settings/audit_logs_s3_backfill', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.runAuditLogsS3BackfillBody,
    response: { 202: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'start an opt-in historical backfill of audit logs to object storage',
      operationId: 'runAuditLogsS3Backfill',
    },
  })
  .get('/settings/audit_logs_s3_backfill_status', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getAuditLogsS3BackfillStatusResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get status of the audit-log object-store historical backfill',
      operationId: 'getAuditLogsS3BackfillStatus',
    },
  })
  .post('/settings/send_stats', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['setting'], summary: 'send stats', operationId: 'sendStats' },
  })
  .post('/settings/restart_worker_group/:worker_group', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.restartWorkerGroupParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'restart worker group',
      description:
        'Send a restart signal to all workers in the specified worker group. Workers will gracefully shut down and are expected to be restarted by their supervisor. Requires devops role.',
      operationId: 'restartWorkerGroup',
    },
  })
  .get('/settings/get_stats', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getStatsResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get telemetry stats with HMAC signature (EE only)',
      operationId: 'getStats',
    },
  })
  .get('/settings/latest_key_renewal_attempt', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getLatestKeyRenewalAttemptResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get latest key renewal attempt',
      operationId: 'getLatestKeyRenewalAttempt',
    },
  })
  .post('/settings/renew_license_key', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.renewLicenseKeyQuery,
    response: { 200: t.Void() },
    detail: { tags: ['setting'], summary: 'renew license key', operationId: 'renewLicenseKey' },
  })
  .get('/settings/offline_license_status', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getOfflineLicenseStatusResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get cap-usage status for the currently-loaded offline license',
      description:
        'Returns the live cap status (seats used vs cap, current CU vs cap) for\nthe offline license key currently in use. Returns `null` if no offline\nlicense is loaded. Super-admin only.\n',
      operationId: 'getOfflineLicenseStatus',
    },
  })
  .get('/settings/instance_hash', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getInstanceHashResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'per-instance binding hash for offline license issuance',
      description:
        'Returns the hash a superadmin shares with Windmill support when\nrequesting an offline license. Super-admin only.\n',
      operationId: 'getInstanceHash',
    },
  })
  .post('/settings/customer_portal', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.createCustomerPortalSessionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'create customer portal session',
      operationId: 'createCustomerPortalSession',
    },
  })
  .get('/settings/list_global', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.listGlobalSettingsQuery,
    response: { 200: SettingsModel.listGlobalSettingsResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'list global settings',
      operationId: 'listGlobalSettings',
    },
  })
  .get('/settings/github_app_stale_webhooks', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.githubAppStaleWebhooksResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'list git-sync repositories whose webhook still points at a previous receiver',
      operationId: 'githubAppStaleWebhooks',
    },
  })
  .get('/settings/instance_config', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getInstanceConfigQuery,
    response: { 200: 'InstanceConfig' },
    detail: {
      tags: ['setting'],
      summary: 'get full instance config (global settings + worker configs)',
      operationId: 'getInstanceConfig',
    },
  })
  .put('/settings/instance_config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InstanceConfig',
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary:
        'update instance config (bulk upsert, no deletes). Empty or missing global_settings/worker_configs are skipped.',
      operationId: 'setInstanceConfig',
    },
  })
  .post('/settings/test_secret_backend', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VaultSettings',
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'test secret backend connection (HashiCorp Vault)',
      operationId: 'testSecretBackend',
    },
  })
  .post('/settings/migrate_secrets_to_vault', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VaultSettings',
    response: { 200: 'SecretMigrationReport' },
    detail: {
      tags: ['setting'],
      summary: 'migrate secrets from database to HashiCorp Vault',
      operationId: 'migrateSecretsToVault',
    },
  })
  .post('/settings/migrate_secrets_to_database', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VaultSettings',
    response: { 200: 'SecretMigrationReport' },
    detail: {
      tags: ['setting'],
      summary: 'migrate secrets from HashiCorp Vault to database',
      operationId: 'migrateSecretsToDatabase',
    },
  })
  .post('/settings/test_azure_kv_backend', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AzureKeyVaultSettings',
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'test Azure Key Vault connection',
      operationId: 'testAzureKvBackend',
    },
  })
  .post('/settings/migrate_secrets_to_azure_kv', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AzureKeyVaultSettings',
    response: { 200: 'SecretMigrationReport' },
    detail: {
      tags: ['setting'],
      summary: 'migrate secrets from database to Azure Key Vault',
      operationId: 'migrateSecretsToAzureKv',
    },
  })
  .post('/settings/migrate_secrets_from_azure_kv', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AzureKeyVaultSettings',
    response: { 200: 'SecretMigrationReport' },
    detail: {
      tags: ['setting'],
      summary: 'migrate secrets from Azure Key Vault to database',
      operationId: 'migrateSecretsFromAzureKv',
    },
  })
  .post('/settings/test_aws_sm_backend', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AwsSecretsManagerSettings',
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'test connection to AWS Secrets Manager',
      operationId: 'testAwsSmBackend',
    },
  })
  .post('/settings/migrate_secrets_to_aws_sm', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AwsSecretsManagerSettings',
    response: { 200: 'SecretMigrationReport' },
    detail: {
      tags: ['setting'],
      summary: 'migrate secrets from database to AWS Secrets Manager',
      operationId: 'migrateSecretsToAwsSm',
    },
  })
  .post('/settings/migrate_secrets_from_aws_sm', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AwsSecretsManagerSettings',
    response: { 200: 'SecretMigrationReport' },
    detail: {
      tags: ['setting'],
      summary: 'migrate secrets from AWS Secrets Manager to database',
      operationId: 'migrateSecretsFromAwsSm',
    },
  })
  .post('/settings/test_http_store_backend', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.testHttpStoreBackendBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['setting'],
      summary: 'test the HTTP secret store by reading one secret',
      operationId: 'testHttpStoreBackend',
    },
  })
  .post('/settings/migrate_secrets_from_http_store', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HttpStoreSettings',
    response: { 200: 'SecretMigrationReport' },
    detail: {
      tags: ['setting'],
      summary: 'copy the values of HTTP secret store references into the database',
      operationId: 'migrateSecretsFromHttpStore',
    },
  })
