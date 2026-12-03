import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type({})) } },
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
          content: { 'application/json': { schema: resolver(ExternalInstancePgStatusSchema) } },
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
            'application/json': { schema: resolver(ExternalInstancePgSetupReportSchema) },
          },
        },
      },
    }),
    validator('json', type({ 'rotate_passwords?': 'boolean' })),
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
            'application/json': { schema: resolver(type({ '[string]': CustomInstanceDbSchema })) },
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
    validator('param', type({ name: 'string' })),
    validator('json', type({ 'tag?': CustomInstanceDbTagSchema })),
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
    validator('param', type({ name: 'string' })),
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
            'application/json': { schema: resolver(type({ '[string]': CustomInstanceDbSchema })) },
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
            'application/json': { schema: resolver(type(InstanceDatatableRoleSchema).array()) },
          },
        },
      },
    }),
    validator('query', type({ 'cluster?': DatatableRoleClusterSchema })),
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
          content: { 'application/json': { schema: resolver(InstanceDatatableRoleSchema) } },
        },
        '409': {
          description:
            'a Postgres role of that name already exists on the cluster and take_over was not set',
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'rename a data table role or turn its login on and off',
      operationId: 'updateInstanceDatatableRole',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'the updated role',
          content: { 'application/json': { schema: resolver(InstanceDatatableRoleSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ 'name?': 'string', 'enabled?': 'boolean' })),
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
    validator('param', type({ id: 'string' })),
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
          content: { 'application/json': { schema: resolver(CustomInstanceDbSchema) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
    validator('json', type({ 'tag?': CustomInstanceDbTagSchema })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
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
    validator('param', type({ key: 'string' })),
    validator(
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
    describeRoute({
      summary: 'post global settings',
      operationId: 'setGlobal',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ key: 'string' })),
    validator('json', type({ 'value?': 'unknown' })),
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
                type({
                  'instance_banner?': 'unknown',
                  'accent_color?': 'unknown',
                  'api_base_url?': 'unknown',
                  'api_base_url_applies_to?': 'unknown',
                }),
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
            'application/json': { schema: resolver(type({ private_ranges_trusted: 'boolean' })) },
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
          content: { 'application/json': { schema: resolver(ClientIpDiagnosticsSchema) } },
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
          content: { 'application/json': { schema: resolver(type('boolean')) } },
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'test critical channels',
      operationId: 'testCriticalChannels',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', type(type({ 'email?': 'string', 'slack_channel?': 'string' })).array()),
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
                type({
                  'alerts?': type(CriticalAlertSchema).array(),
                  'total_rows?': type('number.integer').describe(
                    'Total number of rows matching the query.',
                  ),
                  'total_pages?': type('number.integer').describe(
                    'Total number of pages based on the page size.',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Acknowledge a critical alert',
      operationId: 'acknowledgeCriticalAlert',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully acknowledged the critical alert',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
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
  .post(
    '/settings/critical_alerts/acknowledge_all',
    describeRoute({
      summary: 'Acknowledge all unacknowledged critical alerts',
      operationId: 'acknowledgeAllCriticalAlerts',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully acknowledged all unacknowledged critical alerts.',
          content: { 'application/json': { schema: resolver(type('string')) } },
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', type({ license_key: 'string' })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', type('unknown')),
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
                type(
                  type({
                    running: 'boolean',
                    started_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'finished_at?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    'current_prefix?': 'string | null',
                    scanned_objects: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    folders: type(
                      type({
                        prefix: 'string',
                        size: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'partial?': 'boolean',
                      }),
                    ).array(),
                    'error?': 'string | null',
                  }),
                ).or('null'),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
                type(
                  type({
                    running: 'boolean',
                    started_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'finished_at?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    phase: 'string',
                    total_service: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    processed_service: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    total_jobs: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    processed_jobs: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    s3_deleted: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    's3_not_found?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    orphans_scanned: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    orphans_deleted: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    errors: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'last_error?': 'string | null',
                  }),
                ).or('null'),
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
                type(
                  type({
                    last_xmin: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'last_ts?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    bootstrapping: 'boolean',
                    'last_exported_audit_ts?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    'last_run_at?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    last_run_exported: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    updated_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'owner?': 'string | null',
                  }),
                ).or('null'),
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
                type(
                  type({
                    running: 'boolean',
                    started_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'finished_at?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    phase: 'string',
                    from: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    to: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    rows_written: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    objects_written: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'last_ts?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    errors: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'last_error?': 'string | null',
                  }),
                ).or('null'),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ worker_group: 'string' })),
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
              schema: resolver(type({ 'signature?': 'string', 'data?': 'string' })),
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
                type(
                  type({
                    result: 'string',
                    attempted_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  }),
                ).or('null'),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('query', type({ 'license_key?': 'string' })),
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
                type(
                  type({
                    'seats_used?': type('number').describe(
                      'Author-equivalent seats consumed (authors + 0.5 × operators)',
                    ),
                    'seats_cap?': 'number.integer',
                    'author_count?': 'number.integer',
                    'operator_count?': 'number.integer',
                    'current_cu?': type('number').describe(
                      'Sum of CU rate across workers that pinged in the last 2 minutes.',
                    ),
                    'cu_cap?': 'number',
                    'cu_over_cap?': 'boolean',
                  }),
                ).or('null'),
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
            'application/json': { schema: resolver(type({ 'instance_hash?': 'string | null' })) },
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('query', type({ 'license_key?': 'string' })),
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
          content: { 'application/json': { schema: resolver(type(GlobalSettingSchema).array()) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'dangerously_reveal_secrets?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
                type(
                  type({
                    workspace_id: 'string',
                    git_repo_resource_path: 'string',
                    'registered_url?': 'string | null',
                  }),
                ).array(),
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
          content: { 'application/json': { schema: resolver(InstanceConfigSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'dangerously_reveal_secrets?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', InstanceConfigSchema),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', VaultSettingsSchema),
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
          content: { 'application/json': { schema: resolver(SecretMigrationReportSchema) } },
        },
      },
    }),
    validator('json', VaultSettingsSchema),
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
          content: { 'application/json': { schema: resolver(SecretMigrationReportSchema) } },
        },
      },
    }),
    validator('json', VaultSettingsSchema),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', AzureKeyVaultSettingsSchema),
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
          content: { 'application/json': { schema: resolver(SecretMigrationReportSchema) } },
        },
      },
    }),
    validator('json', AzureKeyVaultSettingsSchema),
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
          content: { 'application/json': { schema: resolver(SecretMigrationReportSchema) } },
        },
      },
    }),
    validator('json', AzureKeyVaultSettingsSchema),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', AwsSecretsManagerSettingsSchema),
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
          content: { 'application/json': { schema: resolver(SecretMigrationReportSchema) } },
        },
      },
    }),
    validator('json', AwsSecretsManagerSettingsSchema),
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
          content: { 'application/json': { schema: resolver(SecretMigrationReportSchema) } },
        },
      },
    }),
    validator('json', AwsSecretsManagerSettingsSchema),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'copy the values of HTTP secret store references into the database',
      operationId: 'migrateSecretsFromHttpStore',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'migration report',
          content: { 'application/json': { schema: resolver(SecretMigrationReportSchema) } },
        },
      },
    }),
    validator('json', HttpStoreSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
