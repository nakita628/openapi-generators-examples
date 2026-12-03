import { t, type UnwrapSchema } from 'elysia'
import {
  CriticalAlertSchema,
  CustomInstanceDbSchema,
  CustomInstanceDbTagSchema,
  DatatableRoleClusterSchema,
  GlobalSettingSchema,
  HttpStoreSettingsSchema,
  InstanceDatatableRoleSchema,
} from '../../components/schemas'

export const SettingsModel = {
  refreshCustomInstanceUserPwdResponse200: t.Object({}),
  setupExternalInstancePgBody: t.Object({ rotate_passwords: t.Optional(t.Boolean()) }),
  listExternalInstancePgDatabasesResponse200: t.Record(t.String(), CustomInstanceDbSchema),
  createExternalInstancePgDatabaseParams: t.Object({ name: t.String() }),
  createExternalInstancePgDatabaseBody: t.Object({ tag: t.Optional(CustomInstanceDbTagSchema) }),
  createExternalInstancePgDatabaseResponse200: t.Unknown(),
  dropExternalInstancePgDatabaseParams: t.Object({ name: t.String() }),
  dropExternalInstancePgDatabaseResponse200: t.Unknown(),
  listCustomInstanceDbsResponse200: t.Record(t.String(), CustomInstanceDbSchema),
  listInstanceDatatableRolesQuery: t.Object({
    cluster: t.Optional(
      t.UnionEnum(['instance', 'external_instance'], {
        description:
          "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
        default: undefined,
      }),
    ),
  }),
  listInstanceDatatableRolesResponse200: t.Array(InstanceDatatableRoleSchema),
  createInstanceDatatableRoleBody: t.Object({
    name: t.String(),
    cluster: t.Optional(DatatableRoleClusterSchema),
    take_over: t.Optional(
      t.Boolean({
        description:
          'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
      }),
    ),
  }),
  updateInstanceDatatableRoleParams: t.Object({ id: t.String() }),
  updateInstanceDatatableRoleBody: t.Object({
    name: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
  }),
  deleteInstanceDatatableRoleParams: t.Object({ id: t.String() }),
  setupCustomInstanceDbParams: t.Object({ name: t.String() }),
  setupCustomInstanceDbBody: t.Object({ tag: t.Optional(CustomInstanceDbTagSchema) }),
  dropCustomInstanceDbParams: t.Object({ name: t.String() }),
  getGlobalParams: t.Object({ key: t.String() }),
  getGlobalQuery: t.Object({ dangerously_reveal_secrets: t.Optional(t.Boolean()) }),
  getGlobalResponse200: t.Unknown(),
  setGlobalParams: t.Object({ key: t.String() }),
  setGlobalBody: t.Object({ value: t.Optional(t.Unknown()) }),
  getInstanceUiResponse200: t.Object({
    instance_banner: t.Optional(t.Unknown()),
    accent_color: t.Optional(t.Unknown()),
    api_base_url: t.Optional(t.Unknown()),
    api_base_url_applies_to: t.Optional(t.Unknown()),
  }),
  getLocalResponse200: t.Unknown(),
  getClientIpTrustResponse200: t.Object({ private_ranges_trusted: t.Boolean() }),
  getSmtpConfiguredResponse200: t.Boolean(),
  testSmtpBody: t.Object({
    to: t.String(),
    smtp: t.Object({
      host: t.String(),
      username: t.String(),
      password: t.String(),
      port: t.Integer({ maximum: 9007199254740991 }),
      from: t.String(),
      tls_implicit: t.Boolean(),
      disable_tls: t.Boolean(),
    }),
  }),
  testCriticalChannelsBody: t.Array(
    t.Object({ email: t.Optional(t.String()), slack_channel: t.Optional(t.String()) }),
  ),
  getCriticalAlertsQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number to retrieve (minimum value is 1)',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        description: 'Number of alerts per page (maximum is 100)',
        default: 10,
      }),
    ),
    acknowledged: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getCriticalAlertsResponse200: t.Object({
    alerts: t.Optional(t.Array(CriticalAlertSchema)),
    total_rows: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Total number of rows matching the query.',
      }),
    ),
    total_pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Total number of pages based on the page size.',
      }),
    ),
  }),
  acknowledgeCriticalAlertParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  acknowledgeCriticalAlertResponse200: t.String({ example: 'Critical alert acknowledged' }),
  acknowledgeAllCriticalAlertsResponse200: t.String({
    example: 'All unacknowledged critical alerts acknowledged',
  }),
  testLicenseKeyBody: t.Object({ license_key: t.String() }),
  testObjectStorageConfigBody: t.Object({}),
  getObjectStorageUsageResponse200: t.Union([
    t.Object({
      running: t.Boolean(),
      started_at: t.Date(),
      finished_at: t.Optional(t.Union([t.Date(), t.Null()])),
      current_prefix: t.Optional(t.Union([t.String(), t.Null()])),
      scanned_objects: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      folders: t.Array(
        t.Object({
          prefix: t.String(),
          size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          partial: t.Optional(t.Boolean()),
        }),
      ),
      error: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    t.Null(),
  ]),
  getLogCleanupStatusResponse200: t.Union([
    t.Object({
      running: t.Boolean(),
      started_at: t.Date(),
      finished_at: t.Optional(t.Union([t.Date(), t.Null()])),
      phase: t.String(),
      total_service: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      processed_service: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      total_jobs: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      processed_jobs: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      s3_deleted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      s3_not_found: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      orphans_scanned: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      orphans_deleted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      errors: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      last_error: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    t.Null(),
  ]),
  getAuditLogsS3StatusResponse200: t.Union([
    t.Object({
      last_xmin: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      last_ts: t.Optional(t.Union([t.Date(), t.Null()])),
      bootstrapping: t.Boolean(),
      last_exported_audit_ts: t.Optional(t.Union([t.Date(), t.Null()])),
      last_run_at: t.Optional(t.Union([t.Date(), t.Null()])),
      last_run_exported: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      updated_at: t.Date(),
      owner: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    t.Null(),
  ]),
  runAuditLogsS3BackfillBody: t.Object({
    from: t.Date({ description: 'inclusive lower bound of the window to export' }),
    to: t.Date({ description: 'exclusive upper bound of the window to export' }),
  }),
  getAuditLogsS3BackfillStatusResponse200: t.Union([
    t.Object({
      running: t.Boolean(),
      started_at: t.Date(),
      finished_at: t.Optional(t.Union([t.Date(), t.Null()])),
      phase: t.String(),
      from: t.Date(),
      to: t.Date(),
      rows_written: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      objects_written: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      last_ts: t.Optional(t.Union([t.Date(), t.Null()])),
      errors: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      last_error: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    t.Null(),
  ]),
  restartWorkerGroupParams: t.Object({ worker_group: t.String() }),
  getStatsResponse200: t.Object({
    signature: t.Optional(t.String()),
    data: t.Optional(t.String()),
  }),
  getLatestKeyRenewalAttemptResponse200: t.Union([
    t.Object({ result: t.String(), attempted_at: t.Date() }),
    t.Null(),
  ]),
  renewLicenseKeyQuery: t.Object({ license_key: t.Optional(t.String()) }),
  getOfflineLicenseStatusResponse200: t.Union([
    t.Object({
      seats_used: t.Optional(
        t.Number({ description: 'Author-equivalent seats consumed (authors + 0.5 × operators)' }),
      ),
      seats_cap: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      author_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      operator_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      current_cu: t.Optional(
        t.Number({
          description: 'Sum of CU rate across workers that pinged in the last 2 minutes.',
        }),
      ),
      cu_cap: t.Optional(t.Number()),
      cu_over_cap: t.Optional(t.Boolean()),
    }),
    t.Null(),
  ]),
  getInstanceHashResponse200: t.Object({
    instance_hash: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  createCustomerPortalSessionQuery: t.Object({ license_key: t.Optional(t.String()) }),
  listGlobalSettingsQuery: t.Object({ dangerously_reveal_secrets: t.Optional(t.Boolean()) }),
  listGlobalSettingsResponse200: t.Array(GlobalSettingSchema),
  githubAppStaleWebhooksResponse200: t.Array(
    t.Object({
      workspace_id: t.String(),
      git_repo_resource_path: t.String(),
      registered_url: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  ),
  getInstanceConfigQuery: t.Object({ dangerously_reveal_secrets: t.Optional(t.Boolean()) }),
  testHttpStoreBackendBody: t.Object({
    settings: HttpStoreSettingsSchema,
    workspace_id: t.String({
      description: 'workspace of a variable whose secret exists in the store',
    }),
    path: t.String({ description: 'path of a variable whose secret exists in the store' }),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
