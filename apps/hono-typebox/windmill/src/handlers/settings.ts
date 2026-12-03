import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('json', Type.Object({ rotate_passwords: Type.Optional(Type.Boolean()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/external_instance_pg/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/external_instance_pg/databases/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Object({ tag: Type.Optional(CustomInstanceDbTagSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/external_instance_pg/databases/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/list_custom_instance_pg_databases', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/datatable_roles',
    tbValidator('query', Type.Object({ cluster: Type.Optional(DatatableRoleClusterSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        cluster: Type.Optional(DatatableRoleClusterSchema),
        take_over: Type.Optional(
          Type.Boolean({
            description:
              'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ name: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/datatable_roles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/setup_custom_instance_pg_database/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Object({ tag: Type.Optional(CustomInstanceDbTagSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/drop_custom_instance_pg_database/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/global/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        dangerously_reveal_secrets: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/global/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', Type.Object({ value: Type.Optional(Type.Any()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/instance_ui', (c) => { throw new Error('Not implemented') })
  .get('/settings/local', (c) => { throw new Error('Not implemented') })
  .get('/settings/client_ip_trust', (c) => { throw new Error('Not implemented') })
  .get('/settings/client_ip_diagnostics', (c) => { throw new Error('Not implemented') })
  .get('/settings/smtp_configured', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/test_smtp',
    tbValidator(
      'json',
      Type.Object({
        to: Type.String(),
        smtp: Type.Object({
          host: Type.String(),
          username: Type.String(),
          password: Type.String(),
          port: Type.Integer(),
          from: Type.String(),
          tls_implicit: Type.Boolean(),
          disable_tls: Type.Boolean(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_critical_channels',
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          email: Type.Optional(Type.String()),
          slack_channel: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/critical_alerts',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        acknowledged: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/critical_alerts/:id/acknowledge',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/critical_alerts/acknowledge_all', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/test_license_key',
    tbValidator('json', Type.Object({ license_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/test_object_storage_config', tbValidator('json', Type.Any()), (c) => { throw new Error('Not implemented') })
  .get('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/run_log_cleanup', (c) => { throw new Error('Not implemented') })
  .get('/settings/log_cleanup_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/audit_logs_s3_status', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/audit_logs_s3_backfill',
    tbValidator(
      'json',
      Type.Object({
        from: Type.String({
          format: 'date-time',
          description: 'inclusive lower bound of the window to export',
        }),
        to: Type.String({
          format: 'date-time',
          description: 'exclusive upper bound of the window to export',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/audit_logs_s3_backfill_status', (c) => { throw new Error('Not implemented') })
  .post('/settings/send_stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/restart_worker_group/:worker_group',
    tbValidator('param', Type.Object({ worker_group: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/get_stats', (c) => { throw new Error('Not implemented') })
  .get('/settings/latest_key_renewal_attempt', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/renew_license_key',
    tbValidator('query', Type.Object({ license_key: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/offline_license_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/instance_hash', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/customer_portal',
    tbValidator('query', Type.Object({ license_key: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/list_global',
    tbValidator(
      'query',
      Type.Object({
        dangerously_reveal_secrets: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/github_app_stale_webhooks', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/instance_config',
    tbValidator(
      'query',
      Type.Object({
        dangerously_reveal_secrets: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/settings/instance_config', tbValidator('json', InstanceConfigSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/test_secret_backend', tbValidator('json', VaultSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/migrate_secrets_to_vault', tbValidator('json', VaultSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/migrate_secrets_to_database',
    tbValidator('json', VaultSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_azure_kv_backend',
    tbValidator('json', AzureKeyVaultSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_azure_kv',
    tbValidator('json', AzureKeyVaultSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_azure_kv',
    tbValidator('json', AzureKeyVaultSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_aws_sm_backend',
    tbValidator('json', AwsSecretsManagerSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_aws_sm',
    tbValidator('json', AwsSecretsManagerSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_aws_sm',
    tbValidator('json', AwsSecretsManagerSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_http_store_backend',
    tbValidator(
      'json',
      Type.Object({
        settings: HttpStoreSettingsSchema,
        workspace_id: Type.String({
          description: 'workspace of a variable whose secret exists in the store',
        }),
        path: Type.String({ description: 'path of a variable whose secret exists in the store' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_http_store',
    tbValidator('json', HttpStoreSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
