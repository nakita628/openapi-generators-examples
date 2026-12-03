import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  VaultSettingsSchema,
  AzureKeyVaultSettingsSchema,
  AwsSecretsManagerSettingsSchema,
  HttpStoreSettingsSchema,
  CustomInstanceDbTagSchema,
  DatatableRoleClusterSchema,
  InstanceConfigSchema,
} from '../components'

export const settingsHandler = new Hono()
  .post('/settings/refresh_custom_instance_user_pwd', (c) => { throw new Error('Not implemented') })
  .get('/settings/external_instance_pg/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/external_instance_pg/setup',
    sValidator('json', z.object({ rotate_passwords: z.boolean().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/external_instance_pg/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/external_instance_pg/databases/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.object({ tag: CustomInstanceDbTagSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/external_instance_pg/databases/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/list_custom_instance_pg_databases', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/datatable_roles',
    sValidator('query', z.object({ cluster: DatatableRoleClusterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles',
    sValidator(
      'json',
      z.object({
        name: z.string(),
        cluster: DatatableRoleClusterSchema.exactOptional(),
        take_over: z
          .boolean()
          .meta({
            description:
              'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({ name: z.string().exactOptional(), enabled: z.boolean().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/datatable_roles/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/setup_custom_instance_pg_database/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.object({ tag: CustomInstanceDbTagSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/drop_custom_instance_pg_database/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/global/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/global/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', z.object({ value: z.any().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/instance_ui', (c) => { throw new Error('Not implemented') })
  .get('/settings/local', (c) => { throw new Error('Not implemented') })
  .get('/settings/client_ip_trust', (c) => { throw new Error('Not implemented') })
  .get('/settings/client_ip_diagnostics', (c) => { throw new Error('Not implemented') })
  .get('/settings/smtp_configured', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/test_smtp',
    sValidator(
      'json',
      z.object({
        to: z.string(),
        smtp: z.object({
          host: z.string(),
          username: z.string(),
          password: z.string(),
          port: z.int(),
          from: z.string(),
          tls_implicit: z.boolean(),
          disable_tls: z.boolean(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_critical_channels',
    sValidator(
      'json',
      z.array(
        z.object({ email: z.string().exactOptional(), slack_channel: z.string().exactOptional() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/critical_alerts',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ description: 'The page number to retrieve (minimum value is 1)' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .meta({ description: 'Number of alerts per page (maximum is 100)' })
          .exactOptional(),
        acknowledged: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/critical_alerts/:id/acknowledge',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/critical_alerts/acknowledge_all', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/test_license_key',
    sValidator('json', z.object({ license_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/test_object_storage_config', sValidator('json', z.any()), (c) => { throw new Error('Not implemented') })
  .get('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/run_log_cleanup', (c) => { throw new Error('Not implemented') })
  .get('/settings/log_cleanup_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/audit_logs_s3_status', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/audit_logs_s3_backfill',
    sValidator(
      'json',
      z.object({
        from: z.iso
          .datetime({ offset: true })
          .meta({ description: 'inclusive lower bound of the window to export' }),
        to: z.iso
          .datetime({ offset: true })
          .meta({ description: 'exclusive upper bound of the window to export' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/audit_logs_s3_backfill_status', (c) => { throw new Error('Not implemented') })
  .post('/settings/send_stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/restart_worker_group/:worker_group',
    sValidator('param', z.object({ worker_group: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/get_stats', (c) => { throw new Error('Not implemented') })
  .get('/settings/latest_key_renewal_attempt', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/renew_license_key',
    sValidator('query', z.object({ license_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/offline_license_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/instance_hash', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/customer_portal',
    sValidator('query', z.object({ license_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/list_global',
    sValidator('query', z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/github_app_stale_webhooks', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/instance_config',
    sValidator('query', z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/settings/instance_config', sValidator('json', InstanceConfigSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/test_secret_backend', sValidator('json', VaultSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/migrate_secrets_to_vault', sValidator('json', VaultSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/migrate_secrets_to_database', sValidator('json', VaultSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/test_azure_kv_backend',
    sValidator('json', AzureKeyVaultSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_azure_kv',
    sValidator('json', AzureKeyVaultSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_azure_kv',
    sValidator('json', AzureKeyVaultSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_aws_sm_backend',
    sValidator('json', AwsSecretsManagerSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_aws_sm',
    sValidator('json', AwsSecretsManagerSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_aws_sm',
    sValidator('json', AwsSecretsManagerSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_http_store_backend',
    sValidator(
      'json',
      z.object({
        settings: HttpStoreSettingsSchema,
        workspace_id: z
          .string()
          .meta({ description: 'workspace of a variable whose secret exists in the store' }),
        path: z
          .string()
          .meta({ description: 'path of a variable whose secret exists in the store' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_http_store',
    sValidator('json', HttpStoreSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
