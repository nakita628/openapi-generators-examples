import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  VaultSettingsSchema,
  AzureKeyVaultSettingsSchema,
  AwsSecretsManagerSettingsSchema,
  HttpStoreSettingsSchema,
  SecretMigrationReportSchema,
  ClientIpDiagnosticsSchema,
  CustomInstanceDbTagSchema,
  ExternalInstancePgSetupReportSchema,
  ExternalInstancePgStatusSchema,
  DatatableRoleClusterSchema,
  InstanceDatatableRoleSchema,
  CustomInstanceDbSchema,
  GlobalSettingSchema,
  InstanceConfigSchema,
  CriticalAlertSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const settingsHandler = new Hono()
  .post(
    '/settings/refresh_custom_instance_user_pwd',
    describeRoute({
      summary:
        'Refreshes the passwords for the custom_instance_user and the custom_instance_replication_user (used by postgres triggers)',
      operationId: 'refreshCustomInstanceUserPwd',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/external_instance_pg/status',
    describeRoute({
      summary:
        'Returns whether the external instance cluster is configured and how its last setup went',
      operationId: 'getExternalInstancePgStatus',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'external instance cluster status',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExternalInstancePgStatusSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/external_instance_pg/setup',
    describeRoute({
      summary:
        'Sets up the external instance cluster with its saved admin login, optionally rotating the passwords Windmill manages on it (enterprise edition only)',
      operationId: 'setupExternalInstancePg',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'the setup report, also stored as the last setup',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExternalInstancePgSetupReportSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ rotate_passwords: Type.Optional(Type.Boolean()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/external_instance_pg/databases',
    describeRoute({
      summary:
        'Lists the databases Windmill created on the external instance cluster, with the workspaces whose data tables, Ducklake catalogs or pending fork cleanups use each',
      operationId: 'listExternalInstancePgDatabases',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'databases by name',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Record(Type.String(), CustomInstanceDbSchema)),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/external_instance_pg/databases/:name',
    describeRoute({
      summary: 'Creates a database on the external instance cluster (enterprise edition only)',
      operationId: 'createExternalInstancePgDatabase',
      tags: ['setting'],
      responses: {
        '200': { description: 'database created', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ tag: Type.Optional(CustomInstanceDbTagSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/external_instance_pg/databases/:name',
    describeRoute({
      summary:
        'Drops a database Windmill created on the external instance cluster, refused while a data table, Ducklake catalog or pending fork cleanup uses it',
      operationId: 'dropExternalInstancePgDatabase',
      tags: ['setting'],
      responses: {
        '200': { description: 'database dropped', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/list_custom_instance_pg_databases',
    describeRoute({
      summary: 'Returns the set-up statuses of custom instance pg databases',
      operationId: 'listCustomInstanceDbs',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Statuses of all custom instance dbs',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Record(Type.String(), CustomInstanceDbSchema)),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/datatable_roles',
    describeRoute({
      summary: 'list the data table roles of one Windmill-managed Postgres cluster',
      operationId: 'listInstanceDatatableRoles',
      tags: ['setting'],
      responses: {
        '200': {
          description: "the cluster's role catalog",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InstanceDatatableRoleSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ cluster: Type.Optional(DatatableRoleClusterSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles',
    describeRoute({
      summary: 'create a data table role on a Windmill-managed Postgres cluster',
      operationId: 'createInstanceDatatableRole',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'the created role',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InstanceDatatableRoleSchema)),
            },
          },
        },
        '409': {
          description:
            'a Postgres role of that name already exists on the cluster and take_over was not set',
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/datatable_roles/:id',
    describeRoute({
      summary: 'rename a data table role or turn its login on and off',
      operationId: 'updateInstanceDatatableRole',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'the updated role',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InstanceDatatableRoleSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ name: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/datatable_roles/:id',
    describeRoute({
      summary: 'drop a data table role from the cluster and from every workspace that named it',
      operationId: 'deleteInstanceDatatableRole',
      tags: ['setting'],
      responses: { '200': { description: 'deleted' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/setup_custom_instance_pg_database/:name',
    describeRoute({
      summary:
        'Runs CREATE DATABASE on the Windmill Postgres and grants access to the custom_instance_user',
      operationId: 'setupCustomInstanceDb',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomInstanceDbSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ tag: Type.Optional(CustomInstanceDbTagSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/drop_custom_instance_pg_database/:name',
    describeRoute({
      summary: 'Drops a custom instance database (superadmin only, irreversible)',
      operationId: 'dropCustomInstanceDb',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/global/:key',
    describeRoute({
      summary: 'get global settings',
      operationId: 'getGlobal',
      tags: ['setting'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/global/:key',
    describeRoute({
      summary: 'post global settings',
      operationId: 'setGlobal',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ value: Type.Optional(Type.Any()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/instance_ui',
    describeRoute({
      summary: 'get the instance-wide announcement banner, accent color and API base url',
      description:
        'Readable by any authenticated user; every page load reads it. Each value\nis the raw stored setting, or null when unset.\n',
      operationId: 'getInstanceUi',
      tags: ['setting'],
      responses: {
        '200': {
          description:
            'the instance_banner, accent_color, api_base_url and api_base_url_applies_to settings',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    instance_banner: Type.Optional(Type.Any()),
                    accent_color: Type.Optional(Type.Any()),
                    api_base_url: Type.Optional(Type.Any()),
                    api_base_url_applies_to: Type.Optional(Type.Any()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/local',
    describeRoute({
      summary: 'get local settings',
      operationId: 'getLocal',
      tags: ['setting'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/client_ip_trust',
    describeRoute({
      summary: 'whether a whole private range is trusted as proxies',
      description:
        "Any signed-in user. True while a whole private range is trusted as proxies (the default\nwith nothing configured, `private`, or a range such as 10.0.0.0/8): a host on the\ninstance's private network can then claim an address a token's allowlist accepts.\n",
      operationId: 'getClientIpTrust',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'whether a whole private range is trusted as proxies',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ private_ranges_trusted: Type.Boolean() })),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/client_ip_diagnostics',
    describeRoute({
      summary: "what the server believes about the caller's client IP and the proxies it has seen",
      description:
        'Superadmin only. How the server resolves the client address of this very request, which\nproxies it trusts for token IP allowlists (enforced) and, when it differs by Cloudflare, for\naudit entries and login rate limits (attributed), and the peers whose forwarding headers\nwere not believed, as seen by the server process answering.\n',
      operationId: 'getClientIpDiagnostics',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'client IP diagnostics',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientIpDiagnosticsSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/smtp_configured',
    describeRoute({
      summary: 'whether instance SMTP is configured',
      description:
        'Readable by any authenticated user. True when this build can send email\nand SMTP is set, either in the smtp_settings instance setting or through\nthe SMTP_* environment variables.\n',
      operationId: 'getSmtpConfigured',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'whether email notifications can be sent',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_smtp',
    describeRoute({
      summary: 'test smtp',
      operationId: 'testSmtp',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_critical_channels',
    describeRoute({
      summary: 'test critical channels',
      operationId: 'testCriticalChannels',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            email: Type.Optional(Type.String()),
            slack_channel: Type.Optional(Type.String()),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/critical_alerts',
    describeRoute({
      summary: 'Get all critical alerts',
      operationId: 'getCriticalAlerts',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully retrieved all critical alerts',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    alerts: Type.Optional(Type.Array(CriticalAlertSchema)),
                    total_rows: Type.Optional(
                      Type.Integer({
                        description: 'Total number of rows matching the query.',
                        examples: [100],
                      }),
                    ),
                    total_pages: Type.Optional(
                      Type.Integer({
                        description: 'Total number of pages based on the page size.',
                        examples: [10],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/critical_alerts/:id/acknowledge',
    describeRoute({
      summary: 'Acknowledge a critical alert',
      operationId: 'acknowledgeCriticalAlert',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully acknowledged the critical alert',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ examples: ['Critical alert acknowledged'] })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/critical_alerts/acknowledge_all',
    describeRoute({
      summary: 'Acknowledge all unacknowledged critical alerts',
      operationId: 'acknowledgeAllCriticalAlerts',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully acknowledged all unacknowledged critical alerts.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ examples: ['All unacknowledged critical alerts acknowledged'] }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_license_key',
    describeRoute({
      summary: 'test license key',
      operationId: 'testLicenseKey',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ license_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_object_storage_config',
    describeRoute({
      summary: 'test object storage config',
      operationId: 'testObjectStorageConfig',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/object_storage_usage',
    describeRoute({
      summary: 'get current or last object storage usage computation (null if never run)',
      operationId: 'getObjectStorageUsage',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'current or last storage-usage computation state',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      running: Type.Boolean(),
                      started_at: Type.String({ format: 'date-time' }),
                      finished_at: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      current_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      scanned_objects: Type.Integer(),
                      folders: Type.Array(
                        Type.Object({
                          prefix: Type.String(),
                          size: Type.Integer(),
                          partial: Type.Optional(Type.Boolean()),
                        }),
                      ),
                      error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/object_storage_usage',
    describeRoute({
      summary: 'start a background computation of object storage usage by top-level folder',
      operationId: 'computeObjectStorageUsage',
      tags: ['setting'],
      responses: {
        '202': {
          description: 'computation started',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/run_log_cleanup',
    describeRoute({
      summary: 'start a manual cleanup of expired logs from object storage',
      operationId: 'runLogCleanup',
      tags: ['setting'],
      responses: {
        '202': {
          description: 'cleanup started',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/log_cleanup_status',
    describeRoute({
      summary: 'get status of the manual log cleanup task',
      operationId: 'getLogCleanupStatus',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'current or last log cleanup status (null if never run)',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      running: Type.Boolean(),
                      started_at: Type.String({ format: 'date-time' }),
                      finished_at: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      phase: Type.String(),
                      total_service: Type.Integer(),
                      processed_service: Type.Integer(),
                      total_jobs: Type.Integer(),
                      processed_jobs: Type.Integer(),
                      s3_deleted: Type.Integer(),
                      s3_not_found: Type.Optional(Type.Integer()),
                      orphans_scanned: Type.Integer(),
                      orphans_deleted: Type.Integer(),
                      errors: Type.Integer(),
                      last_error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/audit_logs_s3_status',
    describeRoute({
      summary: 'get status of the audit-log object-store export cursor',
      operationId: 'getAuditLogsS3Status',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'current export status (null if the feature was never enabled)',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      last_xmin: Type.Integer(),
                      last_ts: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      bootstrapping: Type.Boolean(),
                      last_exported_audit_ts: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      last_run_at: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      last_run_exported: Type.Integer(),
                      updated_at: Type.String({ format: 'date-time' }),
                      owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/audit_logs_s3_backfill',
    describeRoute({
      summary: 'start an opt-in historical backfill of audit logs to object storage',
      operationId: 'runAuditLogsS3Backfill',
      tags: ['setting'],
      responses: { '202': { description: 'backfill started' } },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/audit_logs_s3_backfill_status',
    describeRoute({
      summary: 'get status of the audit-log object-store historical backfill',
      operationId: 'getAuditLogsS3BackfillStatus',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'current backfill status (null if never run)',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      running: Type.Boolean(),
                      started_at: Type.String({ format: 'date-time' }),
                      finished_at: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      phase: Type.String(),
                      from: Type.String({ format: 'date-time' }),
                      to: Type.String({ format: 'date-time' }),
                      rows_written: Type.Integer(),
                      objects_written: Type.Integer(),
                      last_ts: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      errors: Type.Integer(),
                      last_error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/send_stats',
    describeRoute({
      summary: 'send stats',
      operationId: 'sendStats',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/restart_worker_group/:worker_group',
    describeRoute({
      summary: 'restart worker group',
      description:
        'Send a restart signal to all workers in the specified worker group. Workers will gracefully shut down and are expected to be restarted by their supervisor. Requires devops role.',
      operationId: 'restartWorkerGroup',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'restart signal sent',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ worker_group: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/get_stats',
    describeRoute({
      summary: 'get telemetry stats with HMAC signature (EE only)',
      operationId: 'getStats',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'telemetry stats JSON with signature',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    signature: Type.Optional(Type.String()),
                    data: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/latest_key_renewal_attempt',
    describeRoute({
      summary: 'get latest key renewal attempt',
      operationId: 'getLatestKeyRenewalAttempt',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      result: Type.String(),
                      attempted_at: Type.String({ format: 'date-time' }),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/renew_license_key',
    describeRoute({
      summary: 'renew license key',
      operationId: 'renewLicenseKey',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ license_key: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/offline_license_status',
    describeRoute({
      summary: 'get cap-usage status for the currently-loaded offline license',
      description:
        'Returns the live cap status (seats used vs cap, current CU vs cap) for\nthe offline license key currently in use. Returns `null` if no offline\nlicense is loaded. Super-admin only.\n',
      operationId: 'getOfflineLicenseStatus',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'cap status (or null when no offline license)',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      seats_used: Type.Optional(
                        Type.Number({
                          description:
                            'Author-equivalent seats consumed (authors + 0.5 × operators)',
                        }),
                      ),
                      seats_cap: Type.Optional(Type.Integer()),
                      author_count: Type.Optional(Type.Integer()),
                      operator_count: Type.Optional(Type.Integer()),
                      current_cu: Type.Optional(
                        Type.Number({
                          description:
                            'Sum of CU rate across workers that pinged in the last 2 minutes.',
                        }),
                      ),
                      cu_cap: Type.Optional(Type.Number()),
                      cu_over_cap: Type.Optional(Type.Boolean()),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/instance_hash',
    describeRoute({
      summary: 'per-instance binding hash for offline license issuance',
      description:
        'Returns the hash a superadmin shares with Windmill support when\nrequesting an offline license. Super-admin only.\n',
      operationId: 'getInstanceHash',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'instance hash',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    instance_hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/customer_portal',
    describeRoute({
      summary: 'create customer portal session',
      operationId: 'createCustomerPortalSession',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'url to portal',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ license_key: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/list_global',
    describeRoute({
      summary: 'list global settings',
      operationId: 'listGlobalSettings',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'list of settings',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GlobalSettingSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/github_app_stale_webhooks',
    describeRoute({
      summary: 'list git-sync repositories whose webhook still points at a previous receiver',
      operationId: 'githubAppStaleWebhooks',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'repositories needing their git sync settings re-saved',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      workspace_id: Type.String(),
                      git_repo_resource_path: Type.String(),
                      registered_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/instance_config',
    describeRoute({
      summary: 'get full instance config (global settings + worker configs)',
      operationId: 'getInstanceConfig',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'full instance configuration',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstanceConfigSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/instance_config',
    describeRoute({
      summary:
        'update instance config (bulk upsert, no deletes). Empty or missing global_settings/worker_configs are skipped.',
      operationId: 'setInstanceConfig',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'instance config updated',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(InstanceConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_secret_backend',
    describeRoute({
      summary: 'test secret backend connection (HashiCorp Vault)',
      operationId: 'testSecretBackend',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'connection successful',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(VaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_vault',
    describeRoute({
      summary: 'migrate secrets from database to HashiCorp Vault',
      operationId: 'migrateSecretsToVault',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(VaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_database',
    describeRoute({
      summary: 'migrate secrets from HashiCorp Vault to database',
      operationId: 'migrateSecretsToDatabase',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(VaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_azure_kv_backend',
    describeRoute({
      summary: 'test Azure Key Vault connection',
      operationId: 'testAzureKvBackend',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'connection successful',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_azure_kv',
    describeRoute({
      summary: 'migrate secrets from database to Azure Key Vault',
      operationId: 'migrateSecretsToAzureKv',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_azure_kv',
    describeRoute({
      summary: 'migrate secrets from Azure Key Vault to database',
      operationId: 'migrateSecretsFromAzureKv',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_aws_sm_backend',
    describeRoute({
      summary: 'test connection to AWS Secrets Manager',
      operationId: 'testAwsSmBackend',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'connection test result',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_to_aws_sm',
    describeRoute({
      summary: 'migrate secrets from database to AWS Secrets Manager',
      operationId: 'migrateSecretsToAwsSm',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_aws_sm',
    describeRoute({
      summary: 'migrate secrets from AWS Secrets Manager to database',
      operationId: 'migrateSecretsFromAwsSm',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/test_http_store_backend',
    describeRoute({
      summary: 'test the HTTP secret store by reading one secret',
      operationId: 'testHttpStoreBackend',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'connection test result',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          settings: HttpStoreSettingsSchema,
          workspace_id: Type.String({
            description: 'workspace of a variable whose secret exists in the store',
          }),
          path: Type.String({ description: 'path of a variable whose secret exists in the store' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/migrate_secrets_from_http_store',
    describeRoute({
      summary: 'copy the values of HTTP secret store references into the database',
      operationId: 'migrateSecretsFromHttpStore',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(HttpStoreSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
