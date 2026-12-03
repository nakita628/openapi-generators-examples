import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('json', v.partial(v.object({ rotate_passwords: v.boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/external_instance_pg/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/external_instance_pg/databases/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.partial(v.object({ tag: CustomInstanceDbTagSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/external_instance_pg/databases/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/list_custom_instance_pg_databases', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/datatable_roles',
    sValidator('query', v.partial(v.object({ cluster: DatatableRoleClusterSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles',
    sValidator(
      'json',
      v.object({
        name: v.string(),
        cluster: v.optional(DatatableRoleClusterSchema),
        take_over: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.partial(v.object({ name: v.string(), enabled: v.boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/datatable_roles/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/setup_custom_instance_pg_database/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.partial(v.object({ tag: CustomInstanceDbTagSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/drop_custom_instance_pg_database/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/global/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          dangerously_reveal_secrets: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/global/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', v.partial(v.object({ value: v.any() }))),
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
      v.object({
        to: v.string(),
        smtp: v.object({
          host: v.string(),
          username: v.string(),
          password: v.string(),
          port: v.pipe(v.number(), v.integer()),
          from: v.string(),
          tls_implicit: v.boolean(),
          disable_tls: v.boolean(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_critical_channels',
    sValidator(
      'json',
      v.array(v.partial(v.object({ email: v.string(), slack_channel: v.string() }))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/critical_alerts',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.description('The page number to retrieve (minimum value is 1)'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description('Number of alerts per page (maximum is 100)'),
          v.metadata({ default: 10 }),
        ),
        acknowledged: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/critical_alerts/:id/acknowledge',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/critical_alerts/acknowledge_all', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/test_license_key',
    sValidator('json', v.object({ license_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/test_object_storage_config', sValidator('json', v.any()), (c) => { throw new Error('Not implemented') })
  .get('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/run_log_cleanup', (c) => { throw new Error('Not implemented') })
  .get('/settings/log_cleanup_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/audit_logs_s3_status', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/audit_logs_s3_backfill',
    sValidator(
      'json',
      v.object({
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('inclusive lower bound of the window to export'),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('exclusive upper bound of the window to export'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/audit_logs_s3_backfill_status', (c) => { throw new Error('Not implemented') })
  .post('/settings/send_stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/restart_worker_group/:worker_group',
    sValidator('param', v.object({ worker_group: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/get_stats', (c) => { throw new Error('Not implemented') })
  .get('/settings/latest_key_renewal_attempt', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/renew_license_key',
    sValidator('query', v.partial(v.object({ license_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/offline_license_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/instance_hash', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/customer_portal',
    sValidator('query', v.partial(v.object({ license_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/list_global',
    sValidator(
      'query',
      v.partial(
        v.object({
          dangerously_reveal_secrets: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/github_app_stale_webhooks', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/instance_config',
    sValidator(
      'query',
      v.partial(
        v.object({
          dangerously_reveal_secrets: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
      v.object({
        settings: HttpStoreSettingsSchema,
        workspace_id: v.pipe(
          v.string(),
          v.description('workspace of a variable whose secret exists in the store'),
        ),
        path: v.pipe(
          v.string(),
          v.description('path of a variable whose secret exists in the store'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_http_store',
    sValidator('json', HttpStoreSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
