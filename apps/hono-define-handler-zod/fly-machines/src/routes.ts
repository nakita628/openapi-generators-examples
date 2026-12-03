import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OrganizationSchema = z
  .object({ name: z.string().exactOptional(), slug: z.string().exactOptional() })
  .meta({ examples: [{ name: 'name', slug: 'slug' }] })

export type Organization = z.infer<typeof OrganizationSchema>

export const AppSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    organization: OrganizationSchema.exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({
    examples: [
      { organization: { name: 'name', slug: 'slug' }, name: 'name', id: 'id', status: 'status' },
    ],
  })

export type App = z.infer<typeof AppSchema>

export const CheckStatusSchema = z
  .object({
    name: z.string().exactOptional(),
    output: z.string().exactOptional(),
    status: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({
    examples: [{ output: 'output', updated_at: 'updated_at', name: 'name', status: 'status' }],
  })

export type CheckStatus = z.infer<typeof CheckStatusSchema>

export const CreateAppRequestSchema = z
  .object({
    app_name: z.string().exactOptional(),
    app_role_id: z.string().exactOptional(),
    network: z.string().exactOptional(),
    org_slug: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        app_name: 'app_name',
        org_slug: 'org_slug',
        app_role_id: 'app_role_id',
        network: 'network',
      },
    ],
  })

export type CreateAppRequest = z.infer<typeof CreateAppRequestSchema>

export const CreateLeaseRequestSchema = z
  .object({ description: z.string().exactOptional(), ttl: z.int().exactOptional() })
  .meta({ examples: [{ description: 'description', ttl: 0 }] })

export type CreateLeaseRequest = z.infer<typeof CreateLeaseRequestSchema>

export const ApiMachineHTTPHeaderSchema = z
  .object({
    name: z.string().meta({ description: 'The header name' }).exactOptional(),
    values: z.array(z.string()).meta({ description: 'The header value' }).exactOptional(),
  })
  .meta({
    description:
      'For http checks, an array of objects with string field Name and array of strings field Values. The key/value pairs specify header and header values that will get passed with the check call.',
    examples: [{ values: ['values', 'values'], name: 'name' }],
  })

export type ApiMachineHTTPHeader = z.infer<typeof ApiMachineHTTPHeaderSchema>

export const ApiMachineCheckSchema = z
  .object({
    grace_period: z
      .string()
      .meta({ description: 'The time to wait after a VM starts before checking its health' })
      .exactOptional(),
    headers: z.array(ApiMachineHTTPHeaderSchema).exactOptional(),
    interval: z
      .string()
      .meta({ description: 'The time between connectivity checks' })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'For http checks, the HTTP method to use to when making the request' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'For http checks, the path to send the request to' })
      .exactOptional(),
    port: z
      .int()
      .meta({ description: 'The port to connect to, often the same as internal_port' })
      .exactOptional(),
    protocol: z
      .string()
      .meta({ description: 'For http checks, whether to use http or https' })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'The maximum time a connection can take before being reported as failing its health check',
      })
      .exactOptional(),
    tls_server_name: z
      .string()
      .meta({
        description: 'If the protocol is https, the hostname to use for TLS certificate validation',
      })
      .exactOptional(),
    tls_skip_verify: z
      .boolean()
      .meta({
        description:
          'For http checks with https protocol, whether or not to verify the TLS certificate',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'tcp or http' }).exactOptional(),
  })
  .meta({
    description:
      'An optional object that defines one or more named checks. The key for each check is the check name.',
    examples: [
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

export type ApiMachineCheck = z.infer<typeof ApiMachineCheckSchema>

export const ApiDNSConfigSchema = z
  .object({ skip_registration: z.boolean().exactOptional() })
  .meta({ examples: [{ skip_registration: true }] })

export type ApiDNSConfig = z.infer<typeof ApiDNSConfigSchema>

export const ApiFileSchema = z
  .object({
    guest_path: z
      .string()
      .meta({
        description:
          'GuestPath is the path on the machine where the file will be written and must be an absolute path.\nFor example: /full/path/to/file.json',
      })
      .exactOptional(),
    raw_value: z
      .string()
      .meta({ description: 'The base64 encoded string of the file contents.' })
      .exactOptional(),
    secret_name: z
      .string()
      .meta({
        description: 'The name of the secret that contains the base64 encoded file contents.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A file that will be written to the Machine. One of RawValue or SecretName must be set.',
    examples: [{ secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' }],
  })

export type ApiFile = z.infer<typeof ApiFileSchema>

export const ApiMachineGuestSchema = z
  .object({
    cpu_kind: z.string().exactOptional(),
    cpus: z.int().exactOptional(),
    gpu_kind: z.string().exactOptional(),
    host_dedication_id: z.string().exactOptional(),
    kernel_args: z.array(z.string()).exactOptional(),
    memory_mb: z.int().exactOptional(),
  })
  .meta({
    examples: [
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

export type ApiMachineGuest = z.infer<typeof ApiMachineGuestSchema>

export const ApiMachineInitSchema = z
  .object({
    cmd: z.array(z.string()).exactOptional(),
    entrypoint: z.array(z.string()).exactOptional(),
    exec: z.array(z.string()).exactOptional(),
    kernel_args: z.array(z.string()).exactOptional(),
    swap_size_mb: z.int().exactOptional(),
    tty: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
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

export type ApiMachineInit = z.infer<typeof ApiMachineInitSchema>

export const ApiMachineMetricsSchema = z
  .object({ path: z.string().exactOptional(), port: z.int().exactOptional() })
  .meta({ examples: [{ path: 'path', port: 5 }] })

export type ApiMachineMetrics = z.infer<typeof ApiMachineMetricsSchema>

export const ApiMachineMountSchema = z
  .object({
    add_size_gb: z.int().exactOptional(),
    encrypted: z.boolean().exactOptional(),
    extend_threshold_percent: z.int().exactOptional(),
    name: z.string().exactOptional(),
    path: z.string().exactOptional(),
    size_gb: z.int().exactOptional(),
    size_gb_limit: z.int().exactOptional(),
    volume: z.string().exactOptional(),
  })
  .meta({
    examples: [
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

export type ApiMachineMount = z.infer<typeof ApiMachineMountSchema>

export const ApiMachineProcessSchema = z
  .object({
    cmd: z.array(z.string()).exactOptional(),
    entrypoint: z.array(z.string()).exactOptional(),
    env: z.record(z.string(), z.string()).exactOptional(),
    exec: z.array(z.string()).exactOptional(),
    user: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        entrypoint: ['entrypoint', 'entrypoint'],
        cmd: ['cmd', 'cmd'],
        env: { key: 'env' },
        user: 'user',
        exec: ['exec', 'exec'],
      },
    ],
  })

export type ApiMachineProcess = z.infer<typeof ApiMachineProcessSchema>

export const ApiMachineRestartSchema = z
  .object({
    max_retries: z
      .int()
      .meta({
        description:
          'When policy is on-failure, the maximum number of times to attempt to restart the Machine before letting it stop.',
      })
      .exactOptional(),
    policy: z
      .enum(['no', 'always', 'on-failure'])
      .meta({
        description:
          '* no - Never try to restart a Machine automatically when its main process exits, whether that’s on purpose or on a crash.\n* always - Always restart a Machine automatically and never let it enter a stopped state, even when the main process exits cleanly.\n* on-failure - Try up to MaxRetries times to automatically restart the Machine if it exits with a non-zero exit code. Default when no explicit policy is set, and for Machines with schedules.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Machine restart policy defines whether and how flyd restarts a Machine after its main process exits. See https://fly.io/docs/machines/guides-examples/machine-restart-policy/.',
    examples: [{ max_retries: 2, policy: 'no' }],
  })

export type ApiMachineRestart = z.infer<typeof ApiMachineRestartSchema>

export const ApiMachineServiceConcurrencySchema = z
  .object({
    hard_limit: z.int().exactOptional(),
    soft_limit: z.int().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ examples: [{ soft_limit: 7, type: 'type', hard_limit: 4 }] })

export type ApiMachineServiceConcurrency = z.infer<typeof ApiMachineServiceConcurrencySchema>

export const ApiHTTPResponseOptionsSchema = z
  .object({ headers: z.record(z.string(), z.object({})).exactOptional() })
  .meta({ examples: [{ headers: { key: '{}' } }] })

export type ApiHTTPResponseOptions = z.infer<typeof ApiHTTPResponseOptionsSchema>

export const ApiHTTPOptionsSchema = z
  .object({
    compress: z.boolean().exactOptional(),
    h2_backend: z.boolean().exactOptional(),
    response: ApiHTTPResponseOptionsSchema.exactOptional(),
  })
  .meta({ examples: [{ compress: true, response: { headers: { key: '{}' } }, h2_backend: true }] })

export type ApiHTTPOptions = z.infer<typeof ApiHTTPOptionsSchema>

export const ApiProxyProtoOptionsSchema = z
  .object({ version: z.string().exactOptional() })
  .meta({ examples: [{ version: 'version' }] })

export type ApiProxyProtoOptions = z.infer<typeof ApiProxyProtoOptionsSchema>

export const ApiTLSOptionsSchema = z
  .object({
    alpn: z.array(z.string()).exactOptional(),
    default_self_signed: z.boolean().exactOptional(),
    versions: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      { alpn: ['alpn', 'alpn'], default_self_signed: true, versions: ['versions', 'versions'] },
    ],
  })

export type ApiTLSOptions = z.infer<typeof ApiTLSOptionsSchema>

export const ApiMachinePortSchema = z
  .object({
    end_port: z.int().exactOptional(),
    force_https: z.boolean().exactOptional(),
    handlers: z.array(z.string()).exactOptional(),
    http_options: ApiHTTPOptionsSchema.exactOptional(),
    port: z.int().exactOptional(),
    proxy_proto_options: ApiProxyProtoOptionsSchema.exactOptional(),
    start_port: z.int().exactOptional(),
    tls_options: ApiTLSOptionsSchema.exactOptional(),
  })
  .meta({
    examples: [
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

export type ApiMachinePort = z.infer<typeof ApiMachinePortSchema>

export const ApiMachineServiceSchema = z
  .object({
    autostart: z.boolean().exactOptional(),
    autostop: z.boolean().exactOptional(),
    checks: z.array(ApiMachineCheckSchema).exactOptional(),
    concurrency: ApiMachineServiceConcurrencySchema.exactOptional(),
    force_instance_description: z.string().exactOptional(),
    force_instance_key: z.string().exactOptional(),
    internal_port: z.int().exactOptional(),
    min_machines_running: z.int().exactOptional(),
    ports: z.array(ApiMachinePortSchema).exactOptional(),
    protocol: z.string().exactOptional(),
  })
  .meta({
    examples: [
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
  })

export type ApiMachineService = z.infer<typeof ApiMachineServiceSchema>

export const ApiStaticSchema = z
  .object({ guest_path: z.string(), url_prefix: z.string() })
  .meta({ examples: [{ guest_path: 'guest_path', url_prefix: 'url_prefix' }] })

export type ApiStatic = z.infer<typeof ApiStaticSchema>

export const ApiStopConfigSchema = z
  .object({ signal: z.string().exactOptional(), timeout: z.string().exactOptional() })
  .meta({ examples: [{ signal: 'signal', timeout: 'timeout' }] })

export type ApiStopConfig = z.infer<typeof ApiStopConfigSchema>

export const ApiMachineConfigSchema = z
  .object({
    auto_destroy: z
      .boolean()
      .meta({
        description:
          'Optional boolean telling the Machine to destroy itself once it’s complete (default false)',
      })
      .exactOptional(),
    checks: z.record(z.string(), ApiMachineCheckSchema).exactOptional(),
    disable_machine_autostart: z
      .boolean()
      .meta({ description: 'Deprecated: use Service.Autostart instead' })
      .exactOptional(),
    dns: ApiDNSConfigSchema.exactOptional(),
    env: z
      .record(z.string(), z.string())
      .meta({
        description: 'An object filled with key/value pairs to be set as environment variables',
      })
      .exactOptional(),
    files: z.array(ApiFileSchema).exactOptional(),
    guest: ApiMachineGuestSchema.exactOptional(),
    image: z.string().meta({ description: 'The docker image to run' }).exactOptional(),
    init: ApiMachineInitSchema.exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    metrics: ApiMachineMetricsSchema.exactOptional(),
    mounts: z.array(ApiMachineMountSchema).exactOptional(),
    processes: z.array(ApiMachineProcessSchema).exactOptional(),
    restart: ApiMachineRestartSchema.exactOptional(),
    schedule: z.string().exactOptional(),
    services: z.array(ApiMachineServiceSchema).exactOptional(),
    size: z.string().meta({ description: 'Deprecated: use Guest instead' }).exactOptional(),
    standbys: z
      .array(z.string())
      .meta({
        description:
          'Standbys enable a machine to be a standby for another. In the event of a hardware failure,\nthe standby machine will be started.',
      })
      .exactOptional(),
    statics: z.array(ApiStaticSchema).exactOptional(),
    stop_config: ApiStopConfigSchema.exactOptional(),
  })
  .meta({
    examples: [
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

export type ApiMachineConfig = z.infer<typeof ApiMachineConfigSchema>

export const CreateMachineRequestSchema = z
  .object({
    config: ApiMachineConfigSchema.meta({
      description: 'An object defining the Machine configuration',
    }).exactOptional(),
    lease_ttl: z.int().exactOptional(),
    lsvd: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ description: 'Unique name for this Machine. If omitted, one is generated for you' })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
      })
      .exactOptional(),
    skip_launch: z.boolean().exactOptional(),
    skip_service_registration: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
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

export type CreateMachineRequest = z.infer<typeof CreateMachineRequestSchema>

export const CreateVolumeRequestSchema = z
  .object({
    compute: ApiMachineGuestSchema.exactOptional(),
    encrypted: z.boolean().exactOptional(),
    fstype: z.string().exactOptional(),
    machines_only: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    region: z.string().exactOptional(),
    require_unique_zone: z.boolean().exactOptional(),
    size_gb: z.int().exactOptional(),
    snapshot_id: z.string().meta({ description: 'restore from snapshot' }).exactOptional(),
    snapshot_retention: z.int().exactOptional(),
    source_volume_id: z.string().meta({ description: 'fork from remote volume' }).exactOptional(),
  })
  .meta({
    examples: [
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

export type CreateVolumeRequest = z.infer<typeof CreateVolumeRequestSchema>

export const MainStatusCodeSchema = z.enum(['unknown', 'insufficient_capacity'])

export type MainStatusCode = z.infer<typeof MainStatusCodeSchema>

export const ErrorResponseSchema = z.object({
  details: z.object({}).meta({ description: 'Deprecated' }).exactOptional(),
  error: z.string().exactOptional(),
  status: MainStatusCodeSchema.exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ExtendVolumeRequestSchema = z
  .object({ size_gb: z.int().exactOptional() })
  .meta({ examples: [{ size_gb: 0 }] })

export type ExtendVolumeRequest = z.infer<typeof ExtendVolumeRequestSchema>

export const VolumeSchema = z
  .object({
    attached_alloc_id: z.string().exactOptional(),
    attached_machine_id: z.string().exactOptional(),
    block_size: z.int().exactOptional(),
    blocks: z.int().exactOptional(),
    blocks_avail: z.int().exactOptional(),
    blocks_free: z.int().exactOptional(),
    created_at: z.string().exactOptional(),
    encrypted: z.boolean().exactOptional(),
    fstype: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    region: z.string().exactOptional(),
    size_gb: z.int().exactOptional(),
    snapshot_retention: z.int().exactOptional(),
    state: z.string().exactOptional(),
    zone: z.string().exactOptional(),
  })
  .meta({
    examples: [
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

export type Volume = z.infer<typeof VolumeSchema>

export const ExtendVolumeResponseSchema = z
  .object({ needs_restart: z.boolean().exactOptional(), volume: VolumeSchema.exactOptional() })
  .meta({
    examples: [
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

export type ExtendVolumeResponse = z.infer<typeof ExtendVolumeResponseSchema>

export const ImageRefSchema = z
  .object({
    digest: z.string().exactOptional(),
    labels: z.record(z.string(), z.string()).exactOptional(),
    registry: z.string().exactOptional(),
    repository: z.string().exactOptional(),
    tag: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        registry: 'registry',
        digest: 'digest',
        tag: 'tag',
        repository: 'repository',
        labels: { key: 'labels' },
      },
    ],
  })

export type ImageRef = z.infer<typeof ImageRefSchema>

export const LeaseSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description or reason for the Lease.' })
      .exactOptional(),
    expires_at: z
      .int()
      .meta({
        description:
          'ExpiresAt is the unix timestamp in UTC to denote when the Lease will no longer be valid.',
      })
      .exactOptional(),
    nonce: z
      .string()
      .meta({ description: 'Nonce is the unique ID autogenerated and associated with the Lease.' })
      .exactOptional(),
    owner: z
      .string()
      .meta({ description: 'Owner is the user identifier which acquired the Lease.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Machine version' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        owner: 'owner',
        expires_at: 0,
        description: 'description',
        nonce: 'nonce',
        version: 'version',
      },
    ],
  })

export type Lease = z.infer<typeof LeaseSchema>

export const ListAppSchema = z
  .object({
    id: z.string().exactOptional(),
    machine_count: z.int().exactOptional(),
    name: z.string().exactOptional(),
    network: z.object({}).exactOptional(),
  })
  .meta({ examples: [{ name: 'name', id: 'id', machine_count: 0, network: '{}' }] })

export type ListApp = z.infer<typeof ListAppSchema>

export const ListAppsResponseSchema = z
  .object({ apps: z.array(ListAppSchema).exactOptional(), total_apps: z.int().exactOptional() })
  .meta({
    examples: [
      {
        total_apps: 6,
        apps: [
          { name: 'name', id: 'id', machine_count: 0, network: '{}' },
          { name: 'name', id: 'id', machine_count: 0, network: '{}' },
        ],
      },
    ],
  })

export type ListAppsResponse = z.infer<typeof ListAppsResponseSchema>

export const ListenSocketSchema = z
  .object({ address: z.string().exactOptional(), proto: z.string().exactOptional() })
  .meta({ examples: [{ address: 'address', proto: 'proto' }] })

export type ListenSocket = z.infer<typeof ListenSocketSchema>

export const MachineEventSchema = z
  .object({
    id: z.string().exactOptional(),
    request: z.object({}).exactOptional(),
    source: z.string().exactOptional(),
    status: z.string().exactOptional(),
    timestamp: z.int().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({
    examples: [
      { request: '{}', id: 'id', source: 'source', type: 'type', status: 'status', timestamp: 1 },
    ],
  })

export type MachineEvent = z.infer<typeof MachineEventSchema>

export const MachineSchema = z
  .object({
    checks: z.array(CheckStatusSchema).exactOptional(),
    config: ApiMachineConfigSchema.exactOptional(),
    created_at: z.string().exactOptional(),
    events: z.array(MachineEventSchema).exactOptional(),
    id: z.string().exactOptional(),
    image_ref: ImageRefSchema.exactOptional(),
    instance_id: z
      .string()
      .meta({ description: 'InstanceID is unique for each version of the machine' })
      .exactOptional(),
    name: z.string().exactOptional(),
    nonce: z
      .string()
      .meta({
        description:
          'Nonce is only every returned on machine creation if a lease_duration was provided.',
      })
      .exactOptional(),
    private_ip: z
      .string()
      .meta({ description: 'PrivateIP is the internal 6PN address of the machine.' })
      .exactOptional(),
    region: z.string().exactOptional(),
    state: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
  })
  .meta({
    examples: [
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
          {
            request: '{}',
            id: 'id',
            source: 'source',
            type: 'type',
            status: 'status',
            timestamp: 1,
          },
          {
            request: '{}',
            id: 'id',
            source: 'source',
            type: 'type',
            status: 'status',
            timestamp: 1,
          },
        ],
      },
    ],
  })

export type Machine = z.infer<typeof MachineSchema>

export const MachineExecRequestSchema = z
  .object({
    cmd: z.string().meta({ description: 'Deprecated: use Command instead' }).exactOptional(),
    command: z.array(z.string()).exactOptional(),
    timeout: z.int().exactOptional(),
  })
  .meta({ examples: [{ cmd: 'cmd', command: ['command', 'command'], timeout: 0 }] })

export type MachineExecRequest = z.infer<typeof MachineExecRequestSchema>

export const MachineVersionSchema = z
  .object({
    user_config: ApiMachineConfigSchema.exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({
    examples: [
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

export type MachineVersion = z.infer<typeof MachineVersionSchema>

export const ProcessStatSchema = z
  .object({
    command: z.string().exactOptional(),
    cpu: z.int().exactOptional(),
    directory: z.string().exactOptional(),
    listen_sockets: z.array(ListenSocketSchema).exactOptional(),
    pid: z.int().exactOptional(),
    rss: z.int().exactOptional(),
    rtime: z.int().exactOptional(),
    stime: z.int().exactOptional(),
  })
  .meta({
    examples: [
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

export type ProcessStat = z.infer<typeof ProcessStatSchema>

export const SignalRequestSchema = z
  .object({
    signal: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({ examples: [{ signal: 'SIGABRT' }] })

export type SignalRequest = z.infer<typeof SignalRequestSchema>

export const StopRequestSchema = z
  .object({ signal: z.string().exactOptional(), timeout: z.string().exactOptional() })
  .meta({ examples: [{ signal: 'signal', timeout: 'timeout' }] })

export type StopRequest = z.infer<typeof StopRequestSchema>

export const UpdateMachineRequestSchema = z
  .object({
    config: ApiMachineConfigSchema.meta({
      description: 'An object defining the Machine configuration',
    }).exactOptional(),
    current_version: z.string().exactOptional(),
    lease_ttl: z.int().exactOptional(),
    lsvd: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ description: 'Unique name for this Machine. If omitted, one is generated for you' })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
      })
      .exactOptional(),
    skip_launch: z.boolean().exactOptional(),
    skip_service_registration: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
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

export type UpdateMachineRequest = z.infer<typeof UpdateMachineRequestSchema>

export const UpdateVolumeRequestSchema = z
  .object({ snapshot_retention: z.int().exactOptional() })
  .meta({ examples: [{ snapshot_retention: 0 }] })

export type UpdateVolumeRequest = z.infer<typeof UpdateVolumeRequestSchema>

export const VolumeSnapshotSchema = z
  .object({
    created_at: z.string().exactOptional(),
    digest: z.string().exactOptional(),
    id: z.string().exactOptional(),
    size: z.int().exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({
    examples: [{ size: 0, digest: 'digest', created_at: 'created_at', id: 'id', status: 'status' }],
  })

export type VolumeSnapshot = z.infer<typeof VolumeSnapshotSchema>

export const getAppsHandler = defineHandler({
  query: z.object({ org_slug: z.string() }),
  response: ListAppsResponseSchema,
})

export const postAppsHandler = defineHandler({ json: CreateAppRequestSchema })

export const getAppsAppNameHandler = defineHandler({
  param: z.object({ app_name: z.string() }),
  response: AppSchema,
})

export const deleteAppsAppNameHandler = defineHandler({ param: z.object({ app_name: z.string() }) })

export const getAppsAppNameMachinesHandler = defineHandler({
  param: z.object({ app_name: z.string() }),
  query: z.object({
    include_deleted: z.stringbool().exactOptional(),
    region: z.string().exactOptional(),
  }),
  response: z.array(MachineSchema),
})

export const postAppsAppNameMachinesHandler = defineHandler({
  param: z.object({ app_name: z.string() }),
  json: CreateMachineRequestSchema,
  response: MachineSchema,
})

export const getAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  response: MachineSchema,
})

export const postAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  json: UpdateMachineRequestSchema,
  response: MachineSchema,
})

export const deleteAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
})

export const postAppsAppNameMachinesMachineIdCordonHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
})

export const getAppsAppNameMachinesMachineIdEventsHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  response: z.array(MachineEventSchema),
})

export const postAppsAppNameMachinesMachineIdExecHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  json: MachineExecRequestSchema,
  response: z.string(),
})

export const getAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  response: LeaseSchema,
})

export const postAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  json: CreateLeaseRequestSchema,
  response: LeaseSchema,
})

export const deleteAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
})

export const getAppsAppNameMachinesMachineIdMetadataHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  response: z.record(z.string(), z.string()),
})

export const postAppsAppNameMachinesMachineIdMetadataKeyHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() }),
})

export const deleteAppsAppNameMachinesMachineIdMetadataKeyHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() }),
})

export const getAppsAppNameMachinesMachineIdPsHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  query: z.object({ sort_by: z.string().exactOptional(), order: z.string().exactOptional() }),
  response: z.array(ProcessStatSchema),
})

export const postAppsAppNameMachinesMachineIdRestartHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  query: z.object({ timeout: z.string().exactOptional() }),
})

export const postAppsAppNameMachinesMachineIdSignalHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  json: SignalRequestSchema,
})

export const postAppsAppNameMachinesMachineIdStartHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
})

export const postAppsAppNameMachinesMachineIdStopHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  json: StopRequestSchema,
})

export const postAppsAppNameMachinesMachineIdUncordonHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
})

export const getAppsAppNameMachinesMachineIdVersionsHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  response: z.array(MachineVersionSchema),
})

export const getAppsAppNameMachinesMachineIdWaitHandler = defineHandler({
  param: z.object({ app_name: z.string(), machine_id: z.string() }),
  query: z.object({
    instance_id: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    state: z.enum(['started', 'stopped', 'destroyed']).exactOptional(),
  }),
})

export const getAppsAppNameVolumesHandler = defineHandler({
  param: z.object({ app_name: z.string() }),
  response: z.array(VolumeSchema),
})

export const postAppsAppNameVolumesHandler = defineHandler({
  param: z.object({ app_name: z.string() }),
  json: CreateVolumeRequestSchema,
  response: VolumeSchema,
})

export const getAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: z.object({ app_name: z.string(), volume_id: z.string() }),
  response: VolumeSchema,
})

export const postAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: z.object({ app_name: z.string(), volume_id: z.string() }),
  json: UpdateVolumeRequestSchema,
  response: VolumeSchema,
})

export const deleteAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: z.object({ app_name: z.string(), volume_id: z.string() }),
  response: VolumeSchema,
})

export const putAppsAppNameVolumesVolumeIdExtendHandler = defineHandler({
  param: z.object({ app_name: z.string(), volume_id: z.string() }),
  json: ExtendVolumeRequestSchema,
  response: ExtendVolumeResponseSchema,
})

export const getAppsAppNameVolumesVolumeIdSnapshotsHandler = defineHandler({
  param: z.object({ app_name: z.string(), volume_id: z.string() }),
  response: z.array(VolumeSnapshotSchema),
})

export const postAppsAppNameVolumesVolumeIdSnapshotsHandler = defineHandler({
  param: z.object({ app_name: z.string(), volume_id: z.string() }),
})
