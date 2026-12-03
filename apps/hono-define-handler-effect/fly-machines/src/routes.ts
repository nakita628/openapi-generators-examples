import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const OrganizationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ name: 'name', slug: 'slug' }] })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const AppSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(OrganizationSchema),
  status: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { organization: { name: 'name', slug: 'slug' }, name: 'name', id: 'id', status: 'status' },
  ],
})

export type App = Schema.Schema.Type<typeof AppSchema>

export const CheckStatusSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  output: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { output: 'output', updated_at: 'updated_at', name: 'name', status: 'status' },
  ],
})

export type CheckStatus = Schema.Schema.Type<typeof CheckStatusSchema>

export const CreateAppRequestSchema = Schema.Struct({
  app_name: Schema.optionalKey(Schema.String),
  app_role_id: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.String),
  org_slug: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { app_name: 'app_name', org_slug: 'org_slug', app_role_id: 'app_role_id', network: 'network' },
  ],
})

export type CreateAppRequest = Schema.Schema.Type<typeof CreateAppRequestSchema>

export const CreateLeaseRequestSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ jsonSchemaExamples: [{ description: 'description', ttl: 0 }] })

export type CreateLeaseRequest = Schema.Schema.Type<typeof CreateLeaseRequestSchema>

export const ApiMachineHTTPHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The header name' })),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The header value' }),
  ),
}).annotate({
  description:
    'For http checks, an array of objects with string field Name and array of strings field Values. The key/value pairs specify header and header values that will get passed with the check call.',
  jsonSchemaExamples: [{ values: ['values', 'values'], name: 'name' }],
})

export type ApiMachineHTTPHeader = Schema.Schema.Type<typeof ApiMachineHTTPHeaderSchema>

export const ApiMachineCheckSchema = Schema.Struct({
  grace_period: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time to wait after a VM starts before checking its health',
    }),
  ),
  headers: Schema.optionalKey(Schema.Array(ApiMachineHTTPHeaderSchema)),
  interval: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time between connectivity checks' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'For http checks, the HTTP method to use to when making the request',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'For http checks, the path to send the request to' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The port to connect to, often the same as internal_port',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({ description: 'For http checks, whether to use http or https' }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum time a connection can take before being reported as failing its health check',
    }),
  ),
  tls_server_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the protocol is https, the hostname to use for TLS certificate validation',
    }),
  ),
  tls_skip_verify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For http checks with https protocol, whether or not to verify the TLS certificate',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'tcp or http' })),
}).annotate({
  description:
    'An optional object that defines one or more named checks. The key for each check is the check name.',
  jsonSchemaExamples: [
    {
      headers: [
        { values: ['values', 'values'], name: 'name' },
        { values: ['values', 'values'], name: 'name' },
      ],
      path: 'path',
      protocol: 'protocol',
      method: 'method',
      port: 0,
      tls_server_name: 'tls_server_name',
      interval: 'interval',
      tls_skip_verify: true,
      type: 'type',
      grace_period: 'grace_period',
      timeout: 'timeout',
    },
  ],
})

export type ApiMachineCheck = Schema.Schema.Type<typeof ApiMachineCheckSchema>

export const ApiDNSConfigSchema = Schema.Struct({
  skip_registration: Schema.optionalKey(Schema.Boolean),
}).annotate({ jsonSchemaExamples: [{ skip_registration: true }] })

export type ApiDNSConfig = Schema.Schema.Type<typeof ApiDNSConfigSchema>

export const ApiFileSchema = Schema.Struct({
  guest_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GuestPath is the path on the machine where the file will be written and must be an absolute path.\nFor example: /full/path/to/file.json',
    }),
  ),
  raw_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The base64 encoded string of the file contents.' }),
  ),
  secret_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the secret that contains the base64 encoded file contents.',
    }),
  ),
}).annotate({
  description:
    'A file that will be written to the Machine. One of RawValue or SecretName must be set.',
  jsonSchemaExamples: [
    { secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' },
  ],
})

export type ApiFile = Schema.Schema.Type<typeof ApiFileSchema>

export const ApiMachineGuestSchema = Schema.Struct({
  cpu_kind: Schema.optionalKey(Schema.String),
  cpus: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  gpu_kind: Schema.optionalKey(Schema.String),
  host_dedication_id: Schema.optionalKey(Schema.String),
  kernel_args: Schema.optionalKey(Schema.Array(Schema.String)),
  memory_mb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  jsonSchemaExamples: [
    {
      gpu_kind: 'gpu_kind',
      cpus: 6,
      host_dedication_id: 'host_dedication_id',
      cpu_kind: 'cpu_kind',
      memory_mb: 1,
      kernel_args: ['kernel_args', 'kernel_args'],
    },
  ],
})

export type ApiMachineGuest = Schema.Schema.Type<typeof ApiMachineGuestSchema>

export const ApiMachineInitSchema = Schema.Struct({
  cmd: Schema.optionalKey(Schema.Array(Schema.String)),
  entrypoint: Schema.optionalKey(Schema.Array(Schema.String)),
  exec: Schema.optionalKey(Schema.Array(Schema.String)),
  kernel_args: Schema.optionalKey(Schema.Array(Schema.String)),
  swap_size_mb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tty: Schema.optionalKey(Schema.Boolean),
}).annotate({
  jsonSchemaExamples: [
    {
      entrypoint: ['entrypoint', 'entrypoint'],
      swap_size_mb: 5,
      tty: true,
      cmd: ['cmd', 'cmd'],
      kernel_args: ['kernel_args', 'kernel_args'],
      exec: ['exec', 'exec'],
    },
  ],
})

export type ApiMachineInit = Schema.Schema.Type<typeof ApiMachineInitSchema>

export const ApiMachineMetricsSchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ jsonSchemaExamples: [{ path: 'path', port: 5 }] })

export type ApiMachineMetrics = Schema.Schema.Type<typeof ApiMachineMetricsSchema>

export const ApiMachineMountSchema = Schema.Struct({
  add_size_gb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  encrypted: Schema.optionalKey(Schema.Boolean),
  extend_threshold_percent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  size_gb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  size_gb_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  volume: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      volume: 'volume',
      path: 'path',
      encrypted: true,
      size_gb_limit: 3,
      extend_threshold_percent: 7,
      name: 'name',
      add_size_gb: 2,
      size_gb: 9,
    },
  ],
})

export type ApiMachineMount = Schema.Schema.Type<typeof ApiMachineMountSchema>

export const ApiMachineProcessSchema = Schema.Struct({
  cmd: Schema.optionalKey(Schema.Array(Schema.String)),
  entrypoint: Schema.optionalKey(Schema.Array(Schema.String)),
  env: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  exec: Schema.optionalKey(Schema.Array(Schema.String)),
  user: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      entrypoint: ['entrypoint', 'entrypoint'],
      cmd: ['cmd', 'cmd'],
      env: { key: 'env' },
      user: 'user',
      exec: ['exec', 'exec'],
    },
  ],
})

export type ApiMachineProcess = Schema.Schema.Type<typeof ApiMachineProcessSchema>

export const ApiMachineRestartSchema = Schema.Struct({
  max_retries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When policy is on-failure, the maximum number of times to attempt to restart the Machine before letting it stop.',
    }),
  ),
  policy: Schema.optionalKey(
    Schema.Literals(['no', 'always', 'on-failure']).annotate({
      description:
        '* no - Never try to restart a Machine automatically when its main process exits, whether that’s on purpose or on a crash.\n* always - Always restart a Machine automatically and never let it enter a stopped state, even when the main process exits cleanly.\n* on-failure - Try up to MaxRetries times to automatically restart the Machine if it exits with a non-zero exit code. Default when no explicit policy is set, and for Machines with schedules.',
    }),
  ),
}).annotate({
  description:
    'The Machine restart policy defines whether and how flyd restarts a Machine after its main process exits. See https://fly.io/docs/machines/guides-examples/machine-restart-policy/.',
  jsonSchemaExamples: [{ max_retries: 2, policy: 'no' }],
})

export type ApiMachineRestart = Schema.Schema.Type<typeof ApiMachineRestartSchema>

export const ApiMachineServiceConcurrencySchema = Schema.Struct({
  hard_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  soft_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ soft_limit: 7, type: 'type', hard_limit: 4 }] })

export type ApiMachineServiceConcurrency = Schema.Schema.Type<
  typeof ApiMachineServiceConcurrencySchema
>

export const ApiHTTPResponseOptionsSchema = Schema.Struct({
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
}).annotate({ jsonSchemaExamples: [{ headers: { key: '{}' } }] })

export type ApiHTTPResponseOptions = Schema.Schema.Type<typeof ApiHTTPResponseOptionsSchema>

export const ApiHTTPOptionsSchema = Schema.Struct({
  compress: Schema.optionalKey(Schema.Boolean),
  h2_backend: Schema.optionalKey(Schema.Boolean),
  response: Schema.optionalKey(ApiHTTPResponseOptionsSchema),
}).annotate({
  jsonSchemaExamples: [{ compress: true, response: { headers: { key: '{}' } }, h2_backend: true }],
})

export type ApiHTTPOptions = Schema.Schema.Type<typeof ApiHTTPOptionsSchema>

export const ApiProxyProtoOptionsSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ version: 'version' }] })

export type ApiProxyProtoOptions = Schema.Schema.Type<typeof ApiProxyProtoOptionsSchema>

export const ApiTLSOptionsSchema = Schema.Struct({
  alpn: Schema.optionalKey(Schema.Array(Schema.String)),
  default_self_signed: Schema.optionalKey(Schema.Boolean),
  versions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
    { alpn: ['alpn', 'alpn'], default_self_signed: true, versions: ['versions', 'versions'] },
  ],
})

export type ApiTLSOptions = Schema.Schema.Type<typeof ApiTLSOptionsSchema>

export const ApiMachinePortSchema = Schema.Struct({
  end_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  force_https: Schema.optionalKey(Schema.Boolean),
  handlers: Schema.optionalKey(Schema.Array(Schema.String)),
  http_options: Schema.optionalKey(ApiHTTPOptionsSchema),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  proxy_proto_options: Schema.optionalKey(ApiProxyProtoOptionsSchema),
  start_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tls_options: Schema.optionalKey(ApiTLSOptionsSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      force_https: true,
      port: 6,
      handlers: ['handlers', 'handlers'],
      start_port: 7,
      tls_options: {
        alpn: ['alpn', 'alpn'],
        default_self_signed: true,
        versions: ['versions', 'versions'],
      },
      proxy_proto_options: { version: 'version' },
      end_port: 1,
      http_options: { compress: true, response: { headers: { key: '{}' } }, h2_backend: true },
    },
  ],
})

export type ApiMachinePort = Schema.Schema.Type<typeof ApiMachinePortSchema>

export const ApiMachineServiceSchema = Schema.Struct({
  autostart: Schema.optionalKey(Schema.Boolean),
  autostop: Schema.optionalKey(Schema.Boolean),
  checks: Schema.optionalKey(Schema.Array(ApiMachineCheckSchema)),
  concurrency: Schema.optionalKey(ApiMachineServiceConcurrencySchema),
  force_instance_description: Schema.optionalKey(Schema.String),
  force_instance_key: Schema.optionalKey(Schema.String),
  internal_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  min_machines_running: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ports: Schema.optionalKey(Schema.Array(ApiMachinePortSchema)),
  protocol: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      min_machines_running: 1,
      protocol: 'protocol',
      checks: [
        {
          headers: [
            { values: ['values', 'values'], name: 'name' },
            { values: ['values', 'values'], name: 'name' },
          ],
          path: 'path',
          protocol: 'protocol',
          method: 'method',
          port: 0,
          tls_server_name: 'tls_server_name',
          interval: 'interval',
          tls_skip_verify: true,
          type: 'type',
          grace_period: 'grace_period',
          timeout: 'timeout',
        },
        {
          headers: [
            { values: ['values', 'values'], name: 'name' },
            { values: ['values', 'values'], name: 'name' },
          ],
          path: 'path',
          protocol: 'protocol',
          method: 'method',
          port: 0,
          tls_server_name: 'tls_server_name',
          interval: 'interval',
          tls_skip_verify: true,
          type: 'type',
          grace_period: 'grace_period',
          timeout: 'timeout',
        },
      ],
      force_instance_key: 'force_instance_key',
      autostart: true,
      internal_port: 1,
      ports: [
        {
          force_https: true,
          port: 6,
          handlers: ['handlers', 'handlers'],
          start_port: 7,
          tls_options: {
            alpn: ['alpn', 'alpn'],
            default_self_signed: true,
            versions: ['versions', 'versions'],
          },
          proxy_proto_options: { version: 'version' },
          end_port: 1,
          http_options: { compress: true, response: { headers: { key: '{}' } }, h2_backend: true },
        },
        {
          force_https: true,
          port: 6,
          handlers: ['handlers', 'handlers'],
          start_port: 7,
          tls_options: {
            alpn: ['alpn', 'alpn'],
            default_self_signed: true,
            versions: ['versions', 'versions'],
          },
          proxy_proto_options: { version: 'version' },
          end_port: 1,
          http_options: { compress: true, response: { headers: { key: '{}' } }, h2_backend: true },
        },
      ],
      force_instance_description: 'force_instance_description',
      autostop: true,
      concurrency: { soft_limit: 7, type: 'type', hard_limit: 4 },
    },
  ],
})

export type ApiMachineService = Schema.Schema.Type<typeof ApiMachineServiceSchema>

export const ApiStaticSchema = Schema.Struct({
  guest_path: Schema.String,
  url_prefix: Schema.String,
}).annotate({ jsonSchemaExamples: [{ guest_path: 'guest_path', url_prefix: 'url_prefix' }] })

export type ApiStatic = Schema.Schema.Type<typeof ApiStaticSchema>

export const ApiStopConfigSchema = Schema.Struct({
  signal: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ signal: 'signal', timeout: 'timeout' }] })

export type ApiStopConfig = Schema.Schema.Type<typeof ApiStopConfigSchema>

export const ApiMachineConfigSchema = Schema.Struct({
  auto_destroy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional boolean telling the Machine to destroy itself once it’s complete (default false)',
    }),
  ),
  checks: Schema.optionalKey(Schema.Record(Schema.String, ApiMachineCheckSchema)),
  disable_machine_autostart: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated: use Service.Autostart instead' }),
  ),
  dns: Schema.optionalKey(ApiDNSConfigSchema),
  env: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'An object filled with key/value pairs to be set as environment variables',
    }),
  ),
  files: Schema.optionalKey(Schema.Array(ApiFileSchema)),
  guest: Schema.optionalKey(ApiMachineGuestSchema),
  image: Schema.optionalKey(Schema.String.annotate({ description: 'The docker image to run' })),
  init: Schema.optionalKey(ApiMachineInitSchema),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  metrics: Schema.optionalKey(ApiMachineMetricsSchema),
  mounts: Schema.optionalKey(Schema.Array(ApiMachineMountSchema)),
  processes: Schema.optionalKey(Schema.Array(ApiMachineProcessSchema)),
  restart: Schema.optionalKey(ApiMachineRestartSchema),
  schedule: Schema.optionalKey(Schema.String),
  services: Schema.optionalKey(Schema.Array(ApiMachineServiceSchema)),
  size: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: use Guest instead' }),
  ),
  standbys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Standbys enable a machine to be a standby for another. In the event of a hardware failure,\nthe standby machine will be started.',
    }),
  ),
  statics: Schema.optionalKey(Schema.Array(ApiStaticSchema)),
  stop_config: Schema.optionalKey(ApiStopConfigSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      image: 'image',
      init: {
        entrypoint: ['entrypoint', 'entrypoint'],
        swap_size_mb: 5,
        tty: true,
        cmd: ['cmd', 'cmd'],
        kernel_args: ['kernel_args', 'kernel_args'],
        exec: ['exec', 'exec'],
      },
      metadata: { key: 'metadata' },
      processes: [
        {
          entrypoint: ['entrypoint', 'entrypoint'],
          cmd: ['cmd', 'cmd'],
          env: { key: 'env' },
          user: 'user',
          exec: ['exec', 'exec'],
        },
        {
          entrypoint: ['entrypoint', 'entrypoint'],
          cmd: ['cmd', 'cmd'],
          env: { key: 'env' },
          user: 'user',
          exec: ['exec', 'exec'],
        },
      ],
      restart: { max_retries: 2, policy: 'no' },
      auto_destroy: true,
      dns: { skip_registration: true },
      mounts: [
        {
          volume: 'volume',
          path: 'path',
          encrypted: true,
          size_gb_limit: 3,
          extend_threshold_percent: 7,
          name: 'name',
          add_size_gb: 2,
          size_gb: 9,
        },
        {
          volume: 'volume',
          path: 'path',
          encrypted: true,
          size_gb_limit: 3,
          extend_threshold_percent: 7,
          name: 'name',
          add_size_gb: 2,
          size_gb: 9,
        },
      ],
      services: [
        {
          min_machines_running: 1,
          protocol: 'protocol',
          checks: [
            {
              headers: [
                { values: ['values', 'values'], name: 'name' },
                { values: ['values', 'values'], name: 'name' },
              ],
              path: 'path',
              protocol: 'protocol',
              method: 'method',
              port: 0,
              tls_server_name: 'tls_server_name',
              interval: 'interval',
              tls_skip_verify: true,
              type: 'type',
              grace_period: 'grace_period',
              timeout: 'timeout',
            },
            {
              headers: [
                { values: ['values', 'values'], name: 'name' },
                { values: ['values', 'values'], name: 'name' },
              ],
              path: 'path',
              protocol: 'protocol',
              method: 'method',
              port: 0,
              tls_server_name: 'tls_server_name',
              interval: 'interval',
              tls_skip_verify: true,
              type: 'type',
              grace_period: 'grace_period',
              timeout: 'timeout',
            },
          ],
          force_instance_key: 'force_instance_key',
          autostart: true,
          internal_port: 1,
          ports: [
            {
              force_https: true,
              port: 6,
              handlers: ['handlers', 'handlers'],
              start_port: 7,
              tls_options: {
                alpn: ['alpn', 'alpn'],
                default_self_signed: true,
                versions: ['versions', 'versions'],
              },
              proxy_proto_options: { version: 'version' },
              end_port: 1,
              http_options: {
                compress: true,
                response: { headers: { key: '{}' } },
                h2_backend: true,
              },
            },
            {
              force_https: true,
              port: 6,
              handlers: ['handlers', 'handlers'],
              start_port: 7,
              tls_options: {
                alpn: ['alpn', 'alpn'],
                default_self_signed: true,
                versions: ['versions', 'versions'],
              },
              proxy_proto_options: { version: 'version' },
              end_port: 1,
              http_options: {
                compress: true,
                response: { headers: { key: '{}' } },
                h2_backend: true,
              },
            },
          ],
          force_instance_description: 'force_instance_description',
          autostop: true,
          concurrency: { soft_limit: 7, type: 'type', hard_limit: 4 },
        },
        {
          min_machines_running: 1,
          protocol: 'protocol',
          checks: [
            {
              headers: [
                { values: ['values', 'values'], name: 'name' },
                { values: ['values', 'values'], name: 'name' },
              ],
              path: 'path',
              protocol: 'protocol',
              method: 'method',
              port: 0,
              tls_server_name: 'tls_server_name',
              interval: 'interval',
              tls_skip_verify: true,
              type: 'type',
              grace_period: 'grace_period',
              timeout: 'timeout',
            },
            {
              headers: [
                { values: ['values', 'values'], name: 'name' },
                { values: ['values', 'values'], name: 'name' },
              ],
              path: 'path',
              protocol: 'protocol',
              method: 'method',
              port: 0,
              tls_server_name: 'tls_server_name',
              interval: 'interval',
              tls_skip_verify: true,
              type: 'type',
              grace_period: 'grace_period',
              timeout: 'timeout',
            },
          ],
          force_instance_key: 'force_instance_key',
          autostart: true,
          internal_port: 1,
          ports: [
            {
              force_https: true,
              port: 6,
              handlers: ['handlers', 'handlers'],
              start_port: 7,
              tls_options: {
                alpn: ['alpn', 'alpn'],
                default_self_signed: true,
                versions: ['versions', 'versions'],
              },
              proxy_proto_options: { version: 'version' },
              end_port: 1,
              http_options: {
                compress: true,
                response: { headers: { key: '{}' } },
                h2_backend: true,
              },
            },
            {
              force_https: true,
              port: 6,
              handlers: ['handlers', 'handlers'],
              start_port: 7,
              tls_options: {
                alpn: ['alpn', 'alpn'],
                default_self_signed: true,
                versions: ['versions', 'versions'],
              },
              proxy_proto_options: { version: 'version' },
              end_port: 1,
              http_options: {
                compress: true,
                response: { headers: { key: '{}' } },
                h2_backend: true,
              },
            },
          ],
          force_instance_description: 'force_instance_description',
          autostop: true,
          concurrency: { soft_limit: 7, type: 'type', hard_limit: 4 },
        },
      ],
      env: { key: 'env' },
      statics: [
        { guest_path: 'guest_path', url_prefix: 'url_prefix' },
        { guest_path: 'guest_path', url_prefix: 'url_prefix' },
      ],
      schedule: 'schedule',
      checks: {
        key: {
          headers: [
            { values: ['values', 'values'], name: 'name' },
            { values: ['values', 'values'], name: 'name' },
          ],
          path: 'path',
          protocol: 'protocol',
          method: 'method',
          port: 0,
          tls_server_name: 'tls_server_name',
          interval: 'interval',
          tls_skip_verify: true,
          type: 'type',
          grace_period: 'grace_period',
          timeout: 'timeout',
        },
      },
      size: 'size',
      files: [
        { secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' },
        { secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' },
      ],
      guest: {
        gpu_kind: 'gpu_kind',
        cpus: 6,
        host_dedication_id: 'host_dedication_id',
        cpu_kind: 'cpu_kind',
        memory_mb: 1,
        kernel_args: ['kernel_args', 'kernel_args'],
      },
      disable_machine_autostart: true,
      metrics: { path: 'path', port: 5 },
      standbys: ['standbys', 'standbys'],
      stop_config: { signal: 'signal', timeout: 'timeout' },
    },
  ],
})

export type ApiMachineConfig = Schema.Schema.Type<typeof ApiMachineConfigSchema>

export const CreateMachineRequestSchema = Schema.Struct({
  config: Schema.optionalKey(
    ApiMachineConfigSchema.annotate({
      description: 'An object defining the Machine configuration',
    }),
  ),
  lease_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lsvd: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique name for this Machine. If omitted, one is generated for you',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
    }),
  ),
  skip_launch: Schema.optionalKey(Schema.Boolean),
  skip_service_registration: Schema.optionalKey(Schema.Boolean),
}).annotate({
  jsonSchemaExamples: [
    {
      skip_service_registration: true,
      lsvd: true,
      name: 'name',
      lease_ttl: 0,
      region: 'region',
      config: '{}',
      skip_launch: true,
    },
  ],
})

export type CreateMachineRequest = Schema.Schema.Type<typeof CreateMachineRequestSchema>

export const CreateVolumeRequestSchema = Schema.Struct({
  compute: Schema.optionalKey(ApiMachineGuestSchema),
  encrypted: Schema.optionalKey(Schema.Boolean),
  fstype: Schema.optionalKey(Schema.String),
  machines_only: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  require_unique_zone: Schema.optionalKey(Schema.Boolean),
  size_gb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  snapshot_id: Schema.optionalKey(Schema.String.annotate({ description: 'restore from snapshot' })),
  snapshot_retention: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  source_volume_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'fork from remote volume' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      compute: {
        gpu_kind: 'gpu_kind',
        cpus: 6,
        host_dedication_id: 'host_dedication_id',
        cpu_kind: 'cpu_kind',
        memory_mb: 1,
        kernel_args: ['kernel_args', 'kernel_args'],
      },
      encrypted: true,
      require_unique_zone: true,
      snapshot_id: 'snapshot_id',
      name: 'name',
      size_gb: 0,
      machines_only: true,
      region: 'region',
      snapshot_retention: 6,
      fstype: 'fstype',
      source_volume_id: 'source_volume_id',
    },
  ],
})

export type CreateVolumeRequest = Schema.Schema.Type<typeof CreateVolumeRequestSchema>

export const MainStatusCodeSchema = Schema.Literals(['unknown', 'insufficient_capacity'])

export type MainStatusCode = Schema.Schema.Type<typeof MainStatusCodeSchema>

export const ErrorResponseSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Deprecated' })),
  error: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(MainStatusCodeSchema),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ExtendVolumeRequestSchema = Schema.Struct({
  size_gb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ jsonSchemaExamples: [{ size_gb: 0 }] })

export type ExtendVolumeRequest = Schema.Schema.Type<typeof ExtendVolumeRequestSchema>

export const VolumeSchema = Schema.Struct({
  attached_alloc_id: Schema.optionalKey(Schema.String),
  attached_machine_id: Schema.optionalKey(Schema.String),
  block_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  blocks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  blocks_avail: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  blocks_free: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.String),
  encrypted: Schema.optionalKey(Schema.Boolean),
  fstype: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  size_gb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  snapshot_retention: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  state: Schema.optionalKey(Schema.String),
  zone: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      blocks: 6,
      attached_machine_id: 'attached_machine_id',
      created_at: 'created_at',
      snapshot_retention: 2,
      blocks_free: 5,
      encrypted: true,
      zone: 'zone',
      blocks_avail: 1,
      name: 'name',
      size_gb: 5,
      attached_alloc_id: 'attached_alloc_id',
      id: 'id',
      state: 'state',
      region: 'region',
      block_size: 0,
      fstype: 'fstype',
    },
  ],
})

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const ExtendVolumeResponseSchema = Schema.Struct({
  needs_restart: Schema.optionalKey(Schema.Boolean),
  volume: Schema.optionalKey(VolumeSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      volume: {
        blocks: 6,
        attached_machine_id: 'attached_machine_id',
        created_at: 'created_at',
        snapshot_retention: 2,
        blocks_free: 5,
        encrypted: true,
        zone: 'zone',
        blocks_avail: 1,
        name: 'name',
        size_gb: 5,
        attached_alloc_id: 'attached_alloc_id',
        id: 'id',
        state: 'state',
        region: 'region',
        block_size: 0,
        fstype: 'fstype',
      },
      needs_restart: true,
    },
  ],
})

export type ExtendVolumeResponse = Schema.Schema.Type<typeof ExtendVolumeResponseSchema>

export const ImageRefSchema = Schema.Struct({
  digest: Schema.optionalKey(Schema.String),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  registry: Schema.optionalKey(Schema.String),
  repository: Schema.optionalKey(Schema.String),
  tag: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      registry: 'registry',
      digest: 'digest',
      tag: 'tag',
      repository: 'repository',
      labels: { key: 'labels' },
    },
  ],
})

export type ImageRef = Schema.Schema.Type<typeof ImageRefSchema>

export const LeaseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description or reason for the Lease.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ExpiresAt is the unix timestamp in UTC to denote when the Lease will no longer be valid.',
    }),
  ),
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Nonce is the unique ID autogenerated and associated with the Lease.',
    }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Owner is the user identifier which acquired the Lease.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Machine version' })),
}).annotate({
  jsonSchemaExamples: [
    {
      owner: 'owner',
      expires_at: 0,
      description: 'description',
      nonce: 'nonce',
      version: 'version',
    },
  ],
})

export type Lease = Schema.Schema.Type<typeof LeaseSchema>

export const ListAppSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  machine_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.Struct({})),
}).annotate({ jsonSchemaExamples: [{ name: 'name', id: 'id', machine_count: 0, network: '{}' }] })

export type ListApp = Schema.Schema.Type<typeof ListAppSchema>

export const ListAppsResponseSchema = Schema.Struct({
  apps: Schema.optionalKey(Schema.Array(ListAppSchema)),
  total_apps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  jsonSchemaExamples: [
    {
      total_apps: 6,
      apps: [
        { name: 'name', id: 'id', machine_count: 0, network: '{}' },
        { name: 'name', id: 'id', machine_count: 0, network: '{}' },
      ],
    },
  ],
})

export type ListAppsResponse = Schema.Schema.Type<typeof ListAppsResponseSchema>

export const ListenSocketSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  proto: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ address: 'address', proto: 'proto' }] })

export type ListenSocket = Schema.Schema.Type<typeof ListenSocketSchema>

export const MachineEventSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  request: Schema.optionalKey(Schema.Struct({})),
  source: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { request: '{}', id: 'id', source: 'source', type: 'type', status: 'status', timestamp: 1 },
  ],
})

export type MachineEvent = Schema.Schema.Type<typeof MachineEventSchema>

export const MachineSchema = Schema.Struct({
  checks: Schema.optionalKey(Schema.Array(CheckStatusSchema)),
  config: Schema.optionalKey(ApiMachineConfigSchema),
  created_at: Schema.optionalKey(Schema.String),
  events: Schema.optionalKey(Schema.Array(MachineEventSchema)),
  id: Schema.optionalKey(Schema.String),
  image_ref: Schema.optionalKey(ImageRefSchema),
  instance_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'InstanceID is unique for each version of the machine' }),
  ),
  name: Schema.optionalKey(Schema.String),
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Nonce is only every returned on machine creation if a lease_duration was provided.',
    }),
  ),
  private_ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PrivateIP is the internal 6PN address of the machine.',
    }),
  ),
  region: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      image_ref: {
        registry: 'registry',
        digest: 'digest',
        tag: 'tag',
        repository: 'repository',
        labels: { key: 'labels' },
      },
      created_at: 'created_at',
      nonce: 'nonce',
      private_ip: 'private_ip',
      checks: [
        { output: 'output', updated_at: 'updated_at', name: 'name', status: 'status' },
        { output: 'output', updated_at: 'updated_at', name: 'name', status: 'status' },
      ],
      instance_id: 'instance_id',
      updated_at: 'updated_at',
      name: 'name',
      id: 'id',
      state: 'state',
      region: 'region',
      config: {
        image: 'image',
        init: {
          entrypoint: ['entrypoint', 'entrypoint'],
          swap_size_mb: 5,
          tty: true,
          cmd: ['cmd', 'cmd'],
          kernel_args: ['kernel_args', 'kernel_args'],
          exec: ['exec', 'exec'],
        },
        metadata: { key: 'metadata' },
        processes: [
          {
            entrypoint: ['entrypoint', 'entrypoint'],
            cmd: ['cmd', 'cmd'],
            env: { key: 'env' },
            user: 'user',
            exec: ['exec', 'exec'],
          },
          {
            entrypoint: ['entrypoint', 'entrypoint'],
            cmd: ['cmd', 'cmd'],
            env: { key: 'env' },
            user: 'user',
            exec: ['exec', 'exec'],
          },
        ],
        restart: { max_retries: 2, policy: 'no' },
        auto_destroy: true,
        dns: { skip_registration: true },
        mounts: [
          {
            volume: 'volume',
            path: 'path',
            encrypted: true,
            size_gb_limit: 3,
            extend_threshold_percent: 7,
            name: 'name',
            add_size_gb: 2,
            size_gb: 9,
          },
          {
            volume: 'volume',
            path: 'path',
            encrypted: true,
            size_gb_limit: 3,
            extend_threshold_percent: 7,
            name: 'name',
            add_size_gb: 2,
            size_gb: 9,
          },
        ],
        services: [
          {
            min_machines_running: 1,
            protocol: 'protocol',
            checks: [
              {
                headers: [
                  { values: ['values', 'values'], name: 'name' },
                  { values: ['values', 'values'], name: 'name' },
                ],
                path: 'path',
                protocol: 'protocol',
                method: 'method',
                port: 0,
                tls_server_name: 'tls_server_name',
                interval: 'interval',
                tls_skip_verify: true,
                type: 'type',
                grace_period: 'grace_period',
                timeout: 'timeout',
              },
              {
                headers: [
                  { values: ['values', 'values'], name: 'name' },
                  { values: ['values', 'values'], name: 'name' },
                ],
                path: 'path',
                protocol: 'protocol',
                method: 'method',
                port: 0,
                tls_server_name: 'tls_server_name',
                interval: 'interval',
                tls_skip_verify: true,
                type: 'type',
                grace_period: 'grace_period',
                timeout: 'timeout',
              },
            ],
            force_instance_key: 'force_instance_key',
            autostart: true,
            internal_port: 1,
            ports: [
              {
                force_https: true,
                port: 6,
                handlers: ['handlers', 'handlers'],
                start_port: 7,
                tls_options: {
                  alpn: ['alpn', 'alpn'],
                  default_self_signed: true,
                  versions: ['versions', 'versions'],
                },
                proxy_proto_options: { version: 'version' },
                end_port: 1,
                http_options: {
                  compress: true,
                  response: { headers: { key: '{}' } },
                  h2_backend: true,
                },
              },
              {
                force_https: true,
                port: 6,
                handlers: ['handlers', 'handlers'],
                start_port: 7,
                tls_options: {
                  alpn: ['alpn', 'alpn'],
                  default_self_signed: true,
                  versions: ['versions', 'versions'],
                },
                proxy_proto_options: { version: 'version' },
                end_port: 1,
                http_options: {
                  compress: true,
                  response: { headers: { key: '{}' } },
                  h2_backend: true,
                },
              },
            ],
            force_instance_description: 'force_instance_description',
            autostop: true,
            concurrency: { soft_limit: 7, type: 'type', hard_limit: 4 },
          },
          {
            min_machines_running: 1,
            protocol: 'protocol',
            checks: [
              {
                headers: [
                  { values: ['values', 'values'], name: 'name' },
                  { values: ['values', 'values'], name: 'name' },
                ],
                path: 'path',
                protocol: 'protocol',
                method: 'method',
                port: 0,
                tls_server_name: 'tls_server_name',
                interval: 'interval',
                tls_skip_verify: true,
                type: 'type',
                grace_period: 'grace_period',
                timeout: 'timeout',
              },
              {
                headers: [
                  { values: ['values', 'values'], name: 'name' },
                  { values: ['values', 'values'], name: 'name' },
                ],
                path: 'path',
                protocol: 'protocol',
                method: 'method',
                port: 0,
                tls_server_name: 'tls_server_name',
                interval: 'interval',
                tls_skip_verify: true,
                type: 'type',
                grace_period: 'grace_period',
                timeout: 'timeout',
              },
            ],
            force_instance_key: 'force_instance_key',
            autostart: true,
            internal_port: 1,
            ports: [
              {
                force_https: true,
                port: 6,
                handlers: ['handlers', 'handlers'],
                start_port: 7,
                tls_options: {
                  alpn: ['alpn', 'alpn'],
                  default_self_signed: true,
                  versions: ['versions', 'versions'],
                },
                proxy_proto_options: { version: 'version' },
                end_port: 1,
                http_options: {
                  compress: true,
                  response: { headers: { key: '{}' } },
                  h2_backend: true,
                },
              },
              {
                force_https: true,
                port: 6,
                handlers: ['handlers', 'handlers'],
                start_port: 7,
                tls_options: {
                  alpn: ['alpn', 'alpn'],
                  default_self_signed: true,
                  versions: ['versions', 'versions'],
                },
                proxy_proto_options: { version: 'version' },
                end_port: 1,
                http_options: {
                  compress: true,
                  response: { headers: { key: '{}' } },
                  h2_backend: true,
                },
              },
            ],
            force_instance_description: 'force_instance_description',
            autostop: true,
            concurrency: { soft_limit: 7, type: 'type', hard_limit: 4 },
          },
        ],
        env: { key: 'env' },
        statics: [
          { guest_path: 'guest_path', url_prefix: 'url_prefix' },
          { guest_path: 'guest_path', url_prefix: 'url_prefix' },
        ],
        schedule: 'schedule',
        checks: {
          key: {
            headers: [
              { values: ['values', 'values'], name: 'name' },
              { values: ['values', 'values'], name: 'name' },
            ],
            path: 'path',
            protocol: 'protocol',
            method: 'method',
            port: 0,
            tls_server_name: 'tls_server_name',
            interval: 'interval',
            tls_skip_verify: true,
            type: 'type',
            grace_period: 'grace_period',
            timeout: 'timeout',
          },
        },
        size: 'size',
        files: [
          { secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' },
          { secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' },
        ],
        guest: {
          gpu_kind: 'gpu_kind',
          cpus: 6,
          host_dedication_id: 'host_dedication_id',
          cpu_kind: 'cpu_kind',
          memory_mb: 1,
          kernel_args: ['kernel_args', 'kernel_args'],
        },
        disable_machine_autostart: true,
        metrics: { path: 'path', port: 5 },
        standbys: ['standbys', 'standbys'],
        stop_config: { signal: 'signal', timeout: 'timeout' },
      },
      events: [
        { request: '{}', id: 'id', source: 'source', type: 'type', status: 'status', timestamp: 1 },
        { request: '{}', id: 'id', source: 'source', type: 'type', status: 'status', timestamp: 1 },
      ],
    },
  ],
})

export type Machine = Schema.Schema.Type<typeof MachineSchema>

export const MachineExecRequestSchema = Schema.Struct({
  cmd: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: use Command instead' }),
  ),
  command: Schema.optionalKey(Schema.Array(Schema.String)),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ jsonSchemaExamples: [{ cmd: 'cmd', command: ['command', 'command'], timeout: 0 }] })

export type MachineExecRequest = Schema.Schema.Type<typeof MachineExecRequestSchema>

export const MachineVersionSchema = Schema.Struct({
  user_config: Schema.optionalKey(ApiMachineConfigSchema),
  version: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      version: 'version',
      user_config: {
        image: 'image',
        init: {
          entrypoint: ['entrypoint', 'entrypoint'],
          swap_size_mb: 5,
          tty: true,
          cmd: ['cmd', 'cmd'],
          kernel_args: ['kernel_args', 'kernel_args'],
          exec: ['exec', 'exec'],
        },
        metadata: { key: 'metadata' },
        processes: [
          {
            entrypoint: ['entrypoint', 'entrypoint'],
            cmd: ['cmd', 'cmd'],
            env: { key: 'env' },
            user: 'user',
            exec: ['exec', 'exec'],
          },
          {
            entrypoint: ['entrypoint', 'entrypoint'],
            cmd: ['cmd', 'cmd'],
            env: { key: 'env' },
            user: 'user',
            exec: ['exec', 'exec'],
          },
        ],
        restart: { max_retries: 2, policy: 'no' },
        auto_destroy: true,
        dns: { skip_registration: true },
        mounts: [
          {
            volume: 'volume',
            path: 'path',
            encrypted: true,
            size_gb_limit: 3,
            extend_threshold_percent: 7,
            name: 'name',
            add_size_gb: 2,
            size_gb: 9,
          },
          {
            volume: 'volume',
            path: 'path',
            encrypted: true,
            size_gb_limit: 3,
            extend_threshold_percent: 7,
            name: 'name',
            add_size_gb: 2,
            size_gb: 9,
          },
        ],
        services: [
          {
            min_machines_running: 1,
            protocol: 'protocol',
            checks: [
              {
                headers: [
                  { values: ['values', 'values'], name: 'name' },
                  { values: ['values', 'values'], name: 'name' },
                ],
                path: 'path',
                protocol: 'protocol',
                method: 'method',
                port: 0,
                tls_server_name: 'tls_server_name',
                interval: 'interval',
                tls_skip_verify: true,
                type: 'type',
                grace_period: 'grace_period',
                timeout: 'timeout',
              },
              {
                headers: [
                  { values: ['values', 'values'], name: 'name' },
                  { values: ['values', 'values'], name: 'name' },
                ],
                path: 'path',
                protocol: 'protocol',
                method: 'method',
                port: 0,
                tls_server_name: 'tls_server_name',
                interval: 'interval',
                tls_skip_verify: true,
                type: 'type',
                grace_period: 'grace_period',
                timeout: 'timeout',
              },
            ],
            force_instance_key: 'force_instance_key',
            autostart: true,
            internal_port: 1,
            ports: [
              {
                force_https: true,
                port: 6,
                handlers: ['handlers', 'handlers'],
                start_port: 7,
                tls_options: {
                  alpn: ['alpn', 'alpn'],
                  default_self_signed: true,
                  versions: ['versions', 'versions'],
                },
                proxy_proto_options: { version: 'version' },
                end_port: 1,
                http_options: {
                  compress: true,
                  response: { headers: { key: '{}' } },
                  h2_backend: true,
                },
              },
              {
                force_https: true,
                port: 6,
                handlers: ['handlers', 'handlers'],
                start_port: 7,
                tls_options: {
                  alpn: ['alpn', 'alpn'],
                  default_self_signed: true,
                  versions: ['versions', 'versions'],
                },
                proxy_proto_options: { version: 'version' },
                end_port: 1,
                http_options: {
                  compress: true,
                  response: { headers: { key: '{}' } },
                  h2_backend: true,
                },
              },
            ],
            force_instance_description: 'force_instance_description',
            autostop: true,
            concurrency: { soft_limit: 7, type: 'type', hard_limit: 4 },
          },
          {
            min_machines_running: 1,
            protocol: 'protocol',
            checks: [
              {
                headers: [
                  { values: ['values', 'values'], name: 'name' },
                  { values: ['values', 'values'], name: 'name' },
                ],
                path: 'path',
                protocol: 'protocol',
                method: 'method',
                port: 0,
                tls_server_name: 'tls_server_name',
                interval: 'interval',
                tls_skip_verify: true,
                type: 'type',
                grace_period: 'grace_period',
                timeout: 'timeout',
              },
              {
                headers: [
                  { values: ['values', 'values'], name: 'name' },
                  { values: ['values', 'values'], name: 'name' },
                ],
                path: 'path',
                protocol: 'protocol',
                method: 'method',
                port: 0,
                tls_server_name: 'tls_server_name',
                interval: 'interval',
                tls_skip_verify: true,
                type: 'type',
                grace_period: 'grace_period',
                timeout: 'timeout',
              },
            ],
            force_instance_key: 'force_instance_key',
            autostart: true,
            internal_port: 1,
            ports: [
              {
                force_https: true,
                port: 6,
                handlers: ['handlers', 'handlers'],
                start_port: 7,
                tls_options: {
                  alpn: ['alpn', 'alpn'],
                  default_self_signed: true,
                  versions: ['versions', 'versions'],
                },
                proxy_proto_options: { version: 'version' },
                end_port: 1,
                http_options: {
                  compress: true,
                  response: { headers: { key: '{}' } },
                  h2_backend: true,
                },
              },
              {
                force_https: true,
                port: 6,
                handlers: ['handlers', 'handlers'],
                start_port: 7,
                tls_options: {
                  alpn: ['alpn', 'alpn'],
                  default_self_signed: true,
                  versions: ['versions', 'versions'],
                },
                proxy_proto_options: { version: 'version' },
                end_port: 1,
                http_options: {
                  compress: true,
                  response: { headers: { key: '{}' } },
                  h2_backend: true,
                },
              },
            ],
            force_instance_description: 'force_instance_description',
            autostop: true,
            concurrency: { soft_limit: 7, type: 'type', hard_limit: 4 },
          },
        ],
        env: { key: 'env' },
        statics: [
          { guest_path: 'guest_path', url_prefix: 'url_prefix' },
          { guest_path: 'guest_path', url_prefix: 'url_prefix' },
        ],
        schedule: 'schedule',
        checks: {
          key: {
            headers: [
              { values: ['values', 'values'], name: 'name' },
              { values: ['values', 'values'], name: 'name' },
            ],
            path: 'path',
            protocol: 'protocol',
            method: 'method',
            port: 0,
            tls_server_name: 'tls_server_name',
            interval: 'interval',
            tls_skip_verify: true,
            type: 'type',
            grace_period: 'grace_period',
            timeout: 'timeout',
          },
        },
        size: 'size',
        files: [
          { secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' },
          { secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' },
        ],
        guest: {
          gpu_kind: 'gpu_kind',
          cpus: 6,
          host_dedication_id: 'host_dedication_id',
          cpu_kind: 'cpu_kind',
          memory_mb: 1,
          kernel_args: ['kernel_args', 'kernel_args'],
        },
        disable_machine_autostart: true,
        metrics: { path: 'path', port: 5 },
        standbys: ['standbys', 'standbys'],
        stop_config: { signal: 'signal', timeout: 'timeout' },
      },
    },
  ],
})

export type MachineVersion = Schema.Schema.Type<typeof MachineVersionSchema>

export const ProcessStatSchema = Schema.Struct({
  command: Schema.optionalKey(Schema.String),
  cpu: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  directory: Schema.optionalKey(Schema.String),
  listen_sockets: Schema.optionalKey(Schema.Array(ListenSocketSchema)),
  pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rss: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rtime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  jsonSchemaExamples: [
    {
      listen_sockets: [
        { address: 'address', proto: 'proto' },
        { address: 'address', proto: 'proto' },
      ],
      rss: 1,
      rtime: 5,
      cpu: 0,
      pid: 6,
      stime: 5,
      directory: 'directory',
      command: 'command',
    },
  ],
})

export type ProcessStat = Schema.Schema.Type<typeof ProcessStatSchema>

export const SignalRequestSchema = Schema.Struct({
  signal: Schema.optionalKey(
    Schema.Literals([
      'SIGABRT',
      'SIGALRM',
      'SIGFPE',
      'SIGHUP',
      'SIGILL',
      'SIGINT',
      'SIGKILL',
      'SIGPIPE',
      'SIGQUIT',
      'SIGSEGV',
      'SIGTERM',
      'SIGTRAP',
      'SIGUSR1',
    ]),
  ),
}).annotate({ jsonSchemaExamples: [{ signal: 'SIGABRT' }] })

export type SignalRequest = Schema.Schema.Type<typeof SignalRequestSchema>

export const StopRequestSchema = Schema.Struct({
  signal: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ signal: 'signal', timeout: 'timeout' }] })

export type StopRequest = Schema.Schema.Type<typeof StopRequestSchema>

export const UpdateMachineRequestSchema = Schema.Struct({
  config: Schema.optionalKey(
    ApiMachineConfigSchema.annotate({
      description: 'An object defining the Machine configuration',
    }),
  ),
  current_version: Schema.optionalKey(Schema.String),
  lease_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lsvd: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique name for this Machine. If omitted, one is generated for you',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
    }),
  ),
  skip_launch: Schema.optionalKey(Schema.Boolean),
  skip_service_registration: Schema.optionalKey(Schema.Boolean),
}).annotate({
  jsonSchemaExamples: [
    {
      skip_service_registration: true,
      lsvd: true,
      name: 'name',
      current_version: 'current_version',
      lease_ttl: 0,
      region: 'region',
      config: '{}',
      skip_launch: true,
    },
  ],
})

export type UpdateMachineRequest = Schema.Schema.Type<typeof UpdateMachineRequestSchema>

export const UpdateVolumeRequestSchema = Schema.Struct({
  snapshot_retention: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ jsonSchemaExamples: [{ snapshot_retention: 0 }] })

export type UpdateVolumeRequest = Schema.Schema.Type<typeof UpdateVolumeRequestSchema>

export const VolumeSnapshotSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.String),
  digest: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { size: 0, digest: 'digest', created_at: 'created_at', id: 'id', status: 'status' },
  ],
})

export type VolumeSnapshot = Schema.Schema.Type<typeof VolumeSnapshotSchema>

export const getAppsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ org_slug: Schema.String })),
  response: Schema.toStandardSchemaV1(ListAppsResponseSchema),
})

export const postAppsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAppRequestSchema),
})

export const getAppsAppNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })),
  response: Schema.toStandardSchemaV1(AppSchema),
})

export const deleteAppsAppNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })),
})

export const getAppsAppNameMachinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_deleted: Schema.optionalKey(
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
      region: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MachineSchema)),
})

export const postAppsAppNameMachinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateMachineRequestSchema),
  response: Schema.toStandardSchemaV1(MachineSchema),
})

export const getAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MachineSchema),
})

export const postAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateMachineRequestSchema),
  response: Schema.toStandardSchemaV1(MachineSchema),
})

export const deleteAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
})

export const postAppsAppNameMachinesMachineIdCordonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
})

export const getAppsAppNameMachinesMachineIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MachineEventSchema)),
})

export const postAppsAppNameMachinesMachineIdExecHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(MachineExecRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(LeaseSchema),
})

export const postAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateLeaseRequestSchema),
  response: Schema.toStandardSchemaV1(LeaseSchema),
})

export const deleteAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
})

export const getAppsAppNameMachinesMachineIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const postAppsAppNameMachinesMachineIdMetadataKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String, key: Schema.String }),
  ),
})

export const deleteAppsAppNameMachinesMachineIdMetadataKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String, key: Schema.String }),
  ),
})

export const getAppsAppNameMachinesMachineIdPsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort_by: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProcessStatSchema)),
})

export const postAppsAppNameMachinesMachineIdRestartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timeout: Schema.optionalKey(Schema.String) })),
})

export const postAppsAppNameMachinesMachineIdSignalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SignalRequestSchema),
})

export const postAppsAppNameMachinesMachineIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
})

export const postAppsAppNameMachinesMachineIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StopRequestSchema),
})

export const postAppsAppNameMachinesMachineIdUncordonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
})

export const getAppsAppNameMachinesMachineIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MachineVersionSchema)),
})

export const getAppsAppNameMachinesMachineIdWaitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, machine_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      instance_id: Schema.optionalKey(Schema.String),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      state: Schema.optionalKey(Schema.Literals(['started', 'stopped', 'destroyed'])),
    }),
  ),
})

export const getAppsAppNameVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(VolumeSchema)),
})

export const postAppsAppNameVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_name: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateVolumeRequestSchema),
  response: Schema.toStandardSchemaV1(VolumeSchema),
})

export const getAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(VolumeSchema),
})

export const postAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateVolumeRequestSchema),
  response: Schema.toStandardSchemaV1(VolumeSchema),
})

export const deleteAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(VolumeSchema),
})

export const putAppsAppNameVolumesVolumeIdExtendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ExtendVolumeRequestSchema),
  response: Schema.toStandardSchemaV1(ExtendVolumeResponseSchema),
})

export const getAppsAppNameVolumesVolumeIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VolumeSnapshotSchema)),
})

export const postAppsAppNameVolumesVolumeIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app_name: Schema.String, volume_id: Schema.String }),
  ),
})
