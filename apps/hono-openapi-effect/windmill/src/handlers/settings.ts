import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
              schema: resolver(Schema.toStandardSchemaV1(ExternalInstancePgStatusSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ExternalInstancePgSetupReportSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ rotate_passwords: Schema.optionalKey(Schema.Boolean) }),
      ),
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
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, CustomInstanceDbSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: Schema.optionalKey(CustomInstanceDbTagSchema) }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, CustomInstanceDbSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(InstanceDatatableRoleSchema)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.optionalKey(DatatableRoleClusterSchema) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(InstanceDatatableRoleSchema)),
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
    describeRoute({
      summary: 'rename a data table role or turn its login on and off',
      operationId: 'updateInstanceDatatableRole',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'the updated role',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstanceDatatableRoleSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      summary: 'drop a data table role from the cluster and from every workspace that named it',
      operationId: 'deleteInstanceDatatableRole',
      tags: ['setting'],
      responses: { '200': { description: 'deleted' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomInstanceDbSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: Schema.optionalKey(CustomInstanceDbTagSchema) }),
      ),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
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
    describeRoute({
      summary: 'post global settings',
      operationId: 'setGlobal',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(Schema.Unknown) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    instance_banner: Schema.optionalKey(Schema.Unknown),
                    accent_color: Schema.optionalKey(Schema.Unknown),
                    api_base_url: Schema.optionalKey(Schema.Unknown),
                    api_base_url_applies_to: Schema.optionalKey(Schema.Unknown),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ private_ranges_trusted: Schema.Boolean }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientIpDiagnosticsSchema)),
            },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'test critical channels',
      operationId: 'testCriticalChannels',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    alerts: Schema.optionalKey(Schema.Array(CriticalAlertSchema)),
                    total_rows: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of rows matching the query.',
                        jsonSchemaExamples: [100],
                      }),
                    ),
                    total_pages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of pages based on the page size.',
                        jsonSchemaExamples: [10],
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
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Critical alert acknowledged'] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['All unacknowledged critical alerts acknowledged'],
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
    '/settings/test_license_key',
    describeRoute({
      summary: 'test license key',
      operationId: 'testLicenseKey',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.String }))),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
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
                Schema.toStandardSchemaV1(
                  Schema.NullOr(
                    Schema.Struct({
                      running: Schema.Boolean,
                      started_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      finished_at: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      current_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      scanned_objects: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      folders: Schema.Array(
                        Schema.Struct({
                          prefix: Schema.String,
                          size: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          partial: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                      error: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  .post(
    '/settings/object_storage_usage',
    describeRoute({
      summary: 'start a background computation of object storage usage by top-level folder',
      operationId: 'computeObjectStorageUsage',
      tags: ['setting'],
      responses: {
        '202': {
          description: 'computation started',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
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
                Schema.toStandardSchemaV1(
                  Schema.NullOr(
                    Schema.Struct({
                      running: Schema.Boolean,
                      started_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      finished_at: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      phase: Schema.String,
                      total_service: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      processed_service: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      total_jobs: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      processed_jobs: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      s3_deleted: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      s3_not_found: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                      ),
                      orphans_scanned: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      orphans_deleted: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      errors: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      last_error: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
                Schema.toStandardSchemaV1(
                  Schema.NullOr(
                    Schema.Struct({
                      last_xmin: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      last_ts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      bootstrapping: Schema.Boolean,
                      last_exported_audit_ts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      last_run_at: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      last_run_exported: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      updated_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
                Schema.toStandardSchemaV1(
                  Schema.NullOr(
                    Schema.Struct({
                      running: Schema.Boolean,
                      started_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      finished_at: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      phase: Schema.String,
                      from: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      to: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      rows_written: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      objects_written: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      last_ts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      errors: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      last_error: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  .post(
    '/settings/send_stats',
    describeRoute({
      summary: 'send stats',
      operationId: 'sendStats',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    signature: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.NullOr(
                    Schema.Struct({
                      result: Schema.String,
                      attempted_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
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
  .post(
    '/settings/renew_license_key',
    describeRoute({
      summary: 'renew license key',
      operationId: 'renewLicenseKey',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.optionalKey(Schema.String) })),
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
                Schema.toStandardSchemaV1(
                  Schema.NullOr(
                    Schema.Struct({
                      seats_used: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'Author-equivalent seats consumed (authors + 0.5 × operators)',
                        }),
                      ),
                      seats_cap: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      author_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      operator_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      current_cu: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'Sum of CU rate across workers that pinged in the last 2 minutes.',
                        }),
                      ),
                      cu_cap: Schema.optionalKey(Schema.Number),
                      cu_over_cap: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    instance_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ license_key: Schema.optionalKey(Schema.String) })),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GlobalSettingSchema))),
            },
          },
        },
      },
    }),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      workspace_id: Schema.String,
                      git_repo_resource_path: Schema.String,
                      registered_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstanceConfigSchema)),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary:
        'update instance config (bulk upsert, no deletes). Empty or missing global_settings/worker_configs are skipped.',
      operationId: 'setInstanceConfig',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'instance config updated',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(InstanceConfigSchema)),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VaultSettingsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VaultSettingsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VaultSettingsSchema)),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AzureKeyVaultSettingsSchema)),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AwsSecretsManagerSettingsSchema)),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'copy the values of HTTP secret store references into the database',
      operationId: 'migrateSecretsFromHttpStore',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretMigrationReportSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(HttpStoreSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
