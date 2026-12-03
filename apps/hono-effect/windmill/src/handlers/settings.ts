import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ rotate_passwords: Schema.optionalKey(Schema.Boolean) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/external_instance_pg/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/external_instance_pg/databases/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: Schema.optionalKey(CustomInstanceDbTagSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/external_instance_pg/databases/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/list_custom_instance_pg_databases', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/datatable_roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.optionalKey(DatatableRoleClusterSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          cluster: Schema.optionalKey(DatatableRoleClusterSchema),
          take_over: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/datatable_roles/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/setup_custom_instance_pg_database/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: Schema.optionalKey(CustomInstanceDbTagSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/drop_custom_instance_pg_database/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/global/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dangerously_reveal_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/global/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(Schema.Unknown) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: Schema.String,
          smtp: Schema.Struct({
            host: Schema.String,
            username: Schema.String,
            password: Schema.String,
            port: Schema.Number.check(Schema.isInt()),
            from: Schema.String,
            tls_implicit: Schema.Boolean,
            disable_tls: Schema.Boolean,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_critical_channels',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(Schema.String),
            slack_channel: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/critical_alerts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page number to retrieve (minimum value is 1)' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'Number of alerts per page (maximum is 100)' }),
          acknowledged: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/critical_alerts/:id/acknowledge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/critical_alerts/acknowledge_all', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/test_license_key',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_object_storage_config',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/object_storage_usage', (c) => { throw new Error('Not implemented') })
  .post('/settings/run_log_cleanup', (c) => { throw new Error('Not implemented') })
  .get('/settings/log_cleanup_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/audit_logs_s3_status', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/audit_logs_s3_backfill',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'inclusive lower bound of the window to export' }),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'exclusive upper bound of the window to export' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/audit_logs_s3_backfill_status', (c) => { throw new Error('Not implemented') })
  .post('/settings/send_stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/restart_worker_group/:worker_group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/get_stats', (c) => { throw new Error('Not implemented') })
  .get('/settings/latest_key_renewal_attempt', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/renew_license_key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/offline_license_status', (c) => { throw new Error('Not implemented') })
  .get('/settings/instance_hash', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/customer_portal',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/list_global',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dangerously_reveal_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dangerously_reveal_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/instance_config',
    sValidator('json', Schema.toStandardSchemaV1(InstanceConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_secret_backend',
    sValidator('json', Schema.toStandardSchemaV1(VaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_vault',
    sValidator('json', Schema.toStandardSchemaV1(VaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_database',
    sValidator('json', Schema.toStandardSchemaV1(VaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_azure_kv_backend',
    sValidator('json', Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_azure_kv',
    sValidator('json', Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_azure_kv',
    sValidator('json', Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_aws_sm_backend',
    sValidator('json', Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_aws_sm',
    sValidator('json', Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_aws_sm',
    sValidator('json', Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_http_store_backend',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: HttpStoreSettingsSchema,
          workspace_id: Schema.String.annotate({
            description: 'workspace of a variable whose secret exists in the store',
          }),
          path: Schema.String.annotate({
            description: 'path of a variable whose secret exists in the store',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_http_store',
    sValidator('json', Schema.toStandardSchemaV1(HttpStoreSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
