import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('json', type({ 'rotate_passwords?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/external_instance_pg/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/external_instance_pg/databases/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ 'tag?': CustomInstanceDbTagSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/external_instance_pg/databases/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/list_custom_instance_pg_databases', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/datatable_roles',
    sValidator('query', type({ 'cluster?': DatatableRoleClusterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles',
    sValidator(
      'json',
      type({
        name: 'string',
        'cluster?': DatatableRoleClusterSchema,
        'take_over?': type('boolean').describe(
          'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'name?': 'string', 'enabled?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/settings/datatable_roles/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/setup_custom_instance_pg_database/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ 'tag?': CustomInstanceDbTagSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/drop_custom_instance_pg_database/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/global/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator(
      'query',
      type({
        'dangerously_reveal_secrets?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/global/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', type({ 'value?': 'unknown' })),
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
      type({
        to: 'string',
        smtp: type({
          host: 'string',
          username: 'string',
          password: 'string',
          port: 'number.integer',
          from: 'string',
          tls_implicit: 'boolean',
          disable_tls: 'boolean',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_critical_channels',
    sValidator('json', type(type({ 'email?': 'string', 'slack_channel?': 'string' })).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/critical_alerts',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The page number to retrieve (minimum value is 1)'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100')
          .describe('Number of alerts per page (maximum is 100)'),
        'acknowledged?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/critical_alerts/acknowledge_all', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/test_license_key',
    sValidator('json', type({ license_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/test_object_storage_config', sValidator('json', type('unknown')), (c) => { throw new Error('Not implemented') })
  .get('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/run_log_cleanup', (c) => { throw new Error('Not implemented') })
  .get('/settings/log_cleanup_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/audit_logs_s3_status', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/audit_logs_s3_backfill',
    sValidator(
      'json',
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('inclusive lower bound of the window to export'),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('exclusive upper bound of the window to export'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/audit_logs_s3_backfill_status', (c) => { throw new Error('Not implemented') })
  .post('/settings/send_stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/restart_worker_group/:worker_group',
    sValidator('param', type({ worker_group: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/get_stats', (c) => { throw new Error('Not implemented') })
  .get('/settings/latest_key_renewal_attempt', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/renew_license_key',
    sValidator('query', type({ 'license_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/offline_license_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/instance_hash', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/customer_portal',
    sValidator('query', type({ 'license_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/list_global',
    sValidator(
      'query',
      type({
        'dangerously_reveal_secrets?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/github_app_stale_webhooks', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/instance_config',
    sValidator(
      'query',
      type({
        'dangerously_reveal_secrets?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
      type({
        settings: HttpStoreSettingsSchema,
        workspace_id: type('string').describe(
          'workspace of a variable whose secret exists in the store',
        ),
        path: type('string').describe('path of a variable whose secret exists in the store'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_http_store',
    sValidator('json', HttpStoreSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
