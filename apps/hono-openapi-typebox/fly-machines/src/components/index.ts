import { Type, type Static } from 'typebox'

export const OrganizationSchema = Type.Object(
  { name: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) },
  { ref: 'Organization', examples: [{ name: 'name', slug: 'slug' }] },
)

export type Organization = Static<typeof OrganizationSchema>

export const AppSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    organization: Type.Optional(OrganizationSchema),
    status: Type.Optional(Type.String()),
  },
  {
    ref: 'App',
    examples: [
      { organization: { name: 'name', slug: 'slug' }, name: 'name', id: 'id', status: 'status' },
    ],
  },
)

export type App = Static<typeof AppSchema>

export const CheckStatusSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    output: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  {
    ref: 'CheckStatus',
    examples: [{ output: 'output', updated_at: 'updated_at', name: 'name', status: 'status' }],
  },
)

export type CheckStatus = Static<typeof CheckStatusSchema>

export const CreateAppRequestSchema = Type.Object(
  {
    app_name: Type.Optional(Type.String()),
    app_role_id: Type.Optional(Type.String()),
    network: Type.Optional(Type.String()),
    org_slug: Type.Optional(Type.String()),
  },
  {
    ref: 'CreateAppRequest',
    examples: [
      {
        app_name: 'app_name',
        org_slug: 'org_slug',
        app_role_id: 'app_role_id',
        network: 'network',
      },
    ],
  },
)

export type CreateAppRequest = Static<typeof CreateAppRequestSchema>

export const CreateLeaseRequestSchema = Type.Object(
  { description: Type.Optional(Type.String()), ttl: Type.Optional(Type.Integer()) },
  { ref: 'CreateLeaseRequest', examples: [{ description: 'description', ttl: 0 }] },
)

export type CreateLeaseRequest = Static<typeof CreateLeaseRequestSchema>

export const ApiMachineHTTPHeaderSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The header name' })),
    values: Type.Optional(Type.Array(Type.String(), { description: 'The header value' })),
  },
  {
    ref: 'api.MachineHTTPHeader',
    description:
      'For http checks, an array of objects with string field Name and array of strings field Values. The key/value pairs specify header and header values that will get passed with the check call.',
    examples: [{ values: ['values', 'values'], name: 'name' }],
  },
)

export type ApiMachineHTTPHeader = Static<typeof ApiMachineHTTPHeaderSchema>

export const ApiMachineCheckSchema = Type.Object(
  {
    grace_period: Type.Optional(
      Type.String({ description: 'The time to wait after a VM starts before checking its health' }),
    ),
    headers: Type.Optional(Type.Array(ApiMachineHTTPHeaderSchema)),
    interval: Type.Optional(Type.String({ description: 'The time between connectivity checks' })),
    method: Type.Optional(
      Type.String({
        description: 'For http checks, the HTTP method to use to when making the request',
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'For http checks, the path to send the request to' }),
    ),
    port: Type.Optional(
      Type.Integer({ description: 'The port to connect to, often the same as internal_port' }),
    ),
    protocol: Type.Optional(
      Type.String({ description: 'For http checks, whether to use http or https' }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'The maximum time a connection can take before being reported as failing its health check',
      }),
    ),
    tls_server_name: Type.Optional(
      Type.String({
        description: 'If the protocol is https, the hostname to use for TLS certificate validation',
      }),
    ),
    tls_skip_verify: Type.Optional(
      Type.Boolean({
        description:
          'For http checks with https protocol, whether or not to verify the TLS certificate',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'tcp or http' })),
  },
  {
    ref: 'api.MachineCheck',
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
  },
)

export type ApiMachineCheck = Static<typeof ApiMachineCheckSchema>

export const ApiDNSConfigSchema = Type.Object(
  { skip_registration: Type.Optional(Type.Boolean()) },
  { ref: 'api.DNSConfig', examples: [{ skip_registration: true }] },
)

export type ApiDNSConfig = Static<typeof ApiDNSConfigSchema>

export const ApiFileSchema = Type.Object(
  {
    guest_path: Type.Optional(
      Type.String({
        description:
          'GuestPath is the path on the machine where the file will be written and must be an absolute path.\nFor example: /full/path/to/file.json',
      }),
    ),
    raw_value: Type.Optional(
      Type.String({ description: 'The base64 encoded string of the file contents.' }),
    ),
    secret_name: Type.Optional(
      Type.String({
        description: 'The name of the secret that contains the base64 encoded file contents.',
      }),
    ),
  },
  {
    ref: 'api.File',
    description:
      'A file that will be written to the Machine. One of RawValue or SecretName must be set.',
    examples: [{ secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' }],
  },
)

export type ApiFile = Static<typeof ApiFileSchema>

export const ApiMachineGuestSchema = Type.Object(
  {
    cpu_kind: Type.Optional(Type.String()),
    cpus: Type.Optional(Type.Integer()),
    gpu_kind: Type.Optional(Type.String()),
    host_dedication_id: Type.Optional(Type.String()),
    kernel_args: Type.Optional(Type.Array(Type.String())),
    memory_mb: Type.Optional(Type.Integer()),
  },
  {
    ref: 'api.MachineGuest',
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
  },
)

export type ApiMachineGuest = Static<typeof ApiMachineGuestSchema>

export const ApiMachineInitSchema = Type.Object(
  {
    cmd: Type.Optional(Type.Array(Type.String())),
    entrypoint: Type.Optional(Type.Array(Type.String())),
    exec: Type.Optional(Type.Array(Type.String())),
    kernel_args: Type.Optional(Type.Array(Type.String())),
    swap_size_mb: Type.Optional(Type.Integer()),
    tty: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'api.MachineInit',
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
  },
)

export type ApiMachineInit = Static<typeof ApiMachineInitSchema>

export const ApiMachineMetricsSchema = Type.Object(
  { path: Type.Optional(Type.String()), port: Type.Optional(Type.Integer()) },
  { ref: 'api.MachineMetrics', examples: [{ path: 'path', port: 5 }] },
)

export type ApiMachineMetrics = Static<typeof ApiMachineMetricsSchema>

export const ApiMachineMountSchema = Type.Object(
  {
    add_size_gb: Type.Optional(Type.Integer()),
    encrypted: Type.Optional(Type.Boolean()),
    extend_threshold_percent: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    size_gb: Type.Optional(Type.Integer()),
    size_gb_limit: Type.Optional(Type.Integer()),
    volume: Type.Optional(Type.String()),
  },
  {
    ref: 'api.MachineMount',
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
  },
)

export type ApiMachineMount = Static<typeof ApiMachineMountSchema>

export const ApiMachineProcessSchema = Type.Object(
  {
    cmd: Type.Optional(Type.Array(Type.String())),
    entrypoint: Type.Optional(Type.Array(Type.String())),
    env: Type.Optional(Type.Record(Type.String(), Type.String())),
    exec: Type.Optional(Type.Array(Type.String())),
    user: Type.Optional(Type.String()),
  },
  {
    ref: 'api.MachineProcess',
    examples: [
      {
        entrypoint: ['entrypoint', 'entrypoint'],
        cmd: ['cmd', 'cmd'],
        env: { key: 'env' },
        user: 'user',
        exec: ['exec', 'exec'],
      },
    ],
  },
)

export type ApiMachineProcess = Static<typeof ApiMachineProcessSchema>

export const ApiMachineRestartSchema = Type.Object(
  {
    max_retries: Type.Optional(
      Type.Integer({
        description:
          'When policy is on-failure, the maximum number of times to attempt to restart the Machine before letting it stop.',
      }),
    ),
    policy: Type.Optional(
      Type.Union([Type.Literal('no'), Type.Literal('always'), Type.Literal('on-failure')], {
        description:
          '* no - Never try to restart a Machine automatically when its main process exits, whether that’s on purpose or on a crash.\n* always - Always restart a Machine automatically and never let it enter a stopped state, even when the main process exits cleanly.\n* on-failure - Try up to MaxRetries times to automatically restart the Machine if it exits with a non-zero exit code. Default when no explicit policy is set, and for Machines with schedules.',
      }),
    ),
  },
  {
    ref: 'api.MachineRestart',
    description:
      'The Machine restart policy defines whether and how flyd restarts a Machine after its main process exits. See https://fly.io/docs/machines/guides-examples/machine-restart-policy/.',
    examples: [{ max_retries: 2, policy: 'no' }],
  },
)

export type ApiMachineRestart = Static<typeof ApiMachineRestartSchema>

export const ApiMachineServiceConcurrencySchema = Type.Object(
  {
    hard_limit: Type.Optional(Type.Integer()),
    soft_limit: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  {
    ref: 'api.MachineServiceConcurrency',
    examples: [{ soft_limit: 7, type: 'type', hard_limit: 4 }],
  },
)

export type ApiMachineServiceConcurrency = Static<typeof ApiMachineServiceConcurrencySchema>

export const ApiHTTPResponseOptionsSchema = Type.Object(
  { headers: Type.Optional(Type.Record(Type.String(), Type.Object({}))) },
  { ref: 'api.HTTPResponseOptions', examples: [{ headers: { key: '{}' } }] },
)

export type ApiHTTPResponseOptions = Static<typeof ApiHTTPResponseOptionsSchema>

export const ApiHTTPOptionsSchema = Type.Object(
  {
    compress: Type.Optional(Type.Boolean()),
    h2_backend: Type.Optional(Type.Boolean()),
    response: Type.Optional(ApiHTTPResponseOptionsSchema),
  },
  {
    ref: 'api.HTTPOptions',
    examples: [{ compress: true, response: { headers: { key: '{}' } }, h2_backend: true }],
  },
)

export type ApiHTTPOptions = Static<typeof ApiHTTPOptionsSchema>

export const ApiProxyProtoOptionsSchema = Type.Object(
  { version: Type.Optional(Type.String()) },
  { ref: 'api.ProxyProtoOptions', examples: [{ version: 'version' }] },
)

export type ApiProxyProtoOptions = Static<typeof ApiProxyProtoOptionsSchema>

export const ApiTLSOptionsSchema = Type.Object(
  {
    alpn: Type.Optional(Type.Array(Type.String())),
    default_self_signed: Type.Optional(Type.Boolean()),
    versions: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'api.TLSOptions',
    examples: [
      { alpn: ['alpn', 'alpn'], default_self_signed: true, versions: ['versions', 'versions'] },
    ],
  },
)

export type ApiTLSOptions = Static<typeof ApiTLSOptionsSchema>

export const ApiMachinePortSchema = Type.Object(
  {
    end_port: Type.Optional(Type.Integer()),
    force_https: Type.Optional(Type.Boolean()),
    handlers: Type.Optional(Type.Array(Type.String())),
    http_options: Type.Optional(ApiHTTPOptionsSchema),
    port: Type.Optional(Type.Integer()),
    proxy_proto_options: Type.Optional(ApiProxyProtoOptionsSchema),
    start_port: Type.Optional(Type.Integer()),
    tls_options: Type.Optional(ApiTLSOptionsSchema),
  },
  {
    ref: 'api.MachinePort',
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
  },
)

export type ApiMachinePort = Static<typeof ApiMachinePortSchema>

export const ApiMachineServiceSchema = Type.Object(
  {
    autostart: Type.Optional(Type.Boolean()),
    autostop: Type.Optional(Type.Boolean()),
    checks: Type.Optional(Type.Array(ApiMachineCheckSchema)),
    concurrency: Type.Optional(ApiMachineServiceConcurrencySchema),
    force_instance_description: Type.Optional(Type.String()),
    force_instance_key: Type.Optional(Type.String()),
    internal_port: Type.Optional(Type.Integer()),
    min_machines_running: Type.Optional(Type.Integer()),
    ports: Type.Optional(Type.Array(ApiMachinePortSchema)),
    protocol: Type.Optional(Type.String()),
  },
  {
    ref: 'api.MachineService',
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
  },
)

export type ApiMachineService = Static<typeof ApiMachineServiceSchema>

export const ApiStaticSchema = Type.Object(
  { guest_path: Type.String(), url_prefix: Type.String() },
  { ref: 'api.Static', examples: [{ guest_path: 'guest_path', url_prefix: 'url_prefix' }] },
)

export type ApiStatic = Static<typeof ApiStaticSchema>

export const ApiStopConfigSchema = Type.Object(
  { signal: Type.Optional(Type.String()), timeout: Type.Optional(Type.String()) },
  { ref: 'api.StopConfig', examples: [{ signal: 'signal', timeout: 'timeout' }] },
)

export type ApiStopConfig = Static<typeof ApiStopConfigSchema>

export const ApiMachineConfigSchema = Type.Object(
  {
    auto_destroy: Type.Optional(
      Type.Boolean({
        description:
          'Optional boolean telling the Machine to destroy itself once it’s complete (default false)',
      }),
    ),
    checks: Type.Optional(Type.Record(Type.String(), ApiMachineCheckSchema)),
    disable_machine_autostart: Type.Optional(
      Type.Boolean({ description: 'Deprecated: use Service.Autostart instead' }),
    ),
    dns: Type.Optional(ApiDNSConfigSchema),
    env: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'An object filled with key/value pairs to be set as environment variables',
      }),
    ),
    files: Type.Optional(Type.Array(ApiFileSchema)),
    guest: Type.Optional(ApiMachineGuestSchema),
    image: Type.Optional(Type.String({ description: 'The docker image to run' })),
    init: Type.Optional(ApiMachineInitSchema),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    metrics: Type.Optional(ApiMachineMetricsSchema),
    mounts: Type.Optional(Type.Array(ApiMachineMountSchema)),
    processes: Type.Optional(Type.Array(ApiMachineProcessSchema)),
    restart: Type.Optional(ApiMachineRestartSchema),
    schedule: Type.Optional(Type.String()),
    services: Type.Optional(Type.Array(ApiMachineServiceSchema)),
    size: Type.Optional(Type.String({ description: 'Deprecated: use Guest instead' })),
    standbys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Standbys enable a machine to be a standby for another. In the event of a hardware failure,\nthe standby machine will be started.',
      }),
    ),
    statics: Type.Optional(Type.Array(ApiStaticSchema)),
    stop_config: Type.Optional(ApiStopConfigSchema),
  },
  {
    ref: 'api.MachineConfig',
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
  },
)

export type ApiMachineConfig = Static<typeof ApiMachineConfigSchema>

export const CreateMachineRequestSchema = Type.Object(
  {
    config: Type.Optional(ApiMachineConfigSchema),
    lease_ttl: Type.Optional(Type.Integer()),
    lsvd: Type.Optional(Type.Boolean()),
    name: Type.Optional(
      Type.String({
        description: 'Unique name for this Machine. If omitted, one is generated for you',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
      }),
    ),
    skip_launch: Type.Optional(Type.Boolean()),
    skip_service_registration: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'CreateMachineRequest',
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
  },
)

export type CreateMachineRequest = Static<typeof CreateMachineRequestSchema>

export const CreateVolumeRequestSchema = Type.Object(
  {
    compute: Type.Optional(ApiMachineGuestSchema),
    encrypted: Type.Optional(Type.Boolean()),
    fstype: Type.Optional(Type.String()),
    machines_only: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    require_unique_zone: Type.Optional(Type.Boolean()),
    size_gb: Type.Optional(Type.Integer()),
    snapshot_id: Type.Optional(Type.String({ description: 'restore from snapshot' })),
    snapshot_retention: Type.Optional(Type.Integer()),
    source_volume_id: Type.Optional(Type.String({ description: 'fork from remote volume' })),
  },
  {
    ref: 'CreateVolumeRequest',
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
  },
)

export type CreateVolumeRequest = Static<typeof CreateVolumeRequestSchema>

export const MainStatusCodeSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('insufficient_capacity')],
  { ref: 'main.statusCode' },
)

export type MainStatusCode = Static<typeof MainStatusCodeSchema>

export const ErrorResponseSchema = Type.Object(
  {
    details: Type.Optional(Type.Object({}, { description: 'Deprecated' })),
    error: Type.Optional(Type.String()),
    status: Type.Optional(MainStatusCodeSchema),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ExtendVolumeRequestSchema = Type.Object(
  { size_gb: Type.Optional(Type.Integer()) },
  { ref: 'ExtendVolumeRequest', examples: [{ size_gb: 0 }] },
)

export type ExtendVolumeRequest = Static<typeof ExtendVolumeRequestSchema>

export const VolumeSchema = Type.Object(
  {
    attached_alloc_id: Type.Optional(Type.String()),
    attached_machine_id: Type.Optional(Type.String()),
    block_size: Type.Optional(Type.Integer()),
    blocks: Type.Optional(Type.Integer()),
    blocks_avail: Type.Optional(Type.Integer()),
    blocks_free: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    encrypted: Type.Optional(Type.Boolean()),
    fstype: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    size_gb: Type.Optional(Type.Integer()),
    snapshot_retention: Type.Optional(Type.Integer()),
    state: Type.Optional(Type.String()),
    zone: Type.Optional(Type.String()),
  },
  {
    ref: 'Volume',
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
  },
)

export type Volume = Static<typeof VolumeSchema>

export const ExtendVolumeResponseSchema = Type.Object(
  { needs_restart: Type.Optional(Type.Boolean()), volume: Type.Optional(VolumeSchema) },
  {
    ref: 'ExtendVolumeResponse',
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
  },
)

export type ExtendVolumeResponse = Static<typeof ExtendVolumeResponseSchema>

export const ImageRefSchema = Type.Object(
  {
    digest: Type.Optional(Type.String()),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    registry: Type.Optional(Type.String()),
    repository: Type.Optional(Type.String()),
    tag: Type.Optional(Type.String()),
  },
  {
    ref: 'ImageRef',
    examples: [
      {
        registry: 'registry',
        digest: 'digest',
        tag: 'tag',
        repository: 'repository',
        labels: { key: 'labels' },
      },
    ],
  },
)

export type ImageRef = Static<typeof ImageRefSchema>

export const LeaseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description or reason for the Lease.' }),
    ),
    expires_at: Type.Optional(
      Type.Integer({
        description:
          'ExpiresAt is the unix timestamp in UTC to denote when the Lease will no longer be valid.',
      }),
    ),
    nonce: Type.Optional(
      Type.String({
        description: 'Nonce is the unique ID autogenerated and associated with the Lease.',
      }),
    ),
    owner: Type.Optional(
      Type.String({ description: 'Owner is the user identifier which acquired the Lease.' }),
    ),
    version: Type.Optional(Type.String({ description: 'Machine version' })),
  },
  {
    ref: 'Lease',
    examples: [
      {
        owner: 'owner',
        expires_at: 0,
        description: 'description',
        nonce: 'nonce',
        version: 'version',
      },
    ],
  },
)

export type Lease = Static<typeof LeaseSchema>

export const ListAppSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    machine_count: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    network: Type.Optional(Type.Object({})),
  },
  { ref: 'ListApp', examples: [{ name: 'name', id: 'id', machine_count: 0, network: '{}' }] },
)

export type ListApp = Static<typeof ListAppSchema>

export const ListAppsResponseSchema = Type.Object(
  { apps: Type.Optional(Type.Array(ListAppSchema)), total_apps: Type.Optional(Type.Integer()) },
  {
    ref: 'ListAppsResponse',
    examples: [
      {
        total_apps: 6,
        apps: [
          { name: 'name', id: 'id', machine_count: 0, network: '{}' },
          { name: 'name', id: 'id', machine_count: 0, network: '{}' },
        ],
      },
    ],
  },
)

export type ListAppsResponse = Static<typeof ListAppsResponseSchema>

export const ListenSocketSchema = Type.Object(
  { address: Type.Optional(Type.String()), proto: Type.Optional(Type.String()) },
  { ref: 'ListenSocket', examples: [{ address: 'address', proto: 'proto' }] },
)

export type ListenSocket = Static<typeof ListenSocketSchema>

export const MachineEventSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    request: Type.Optional(Type.Object({})),
    source: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  {
    ref: 'MachineEvent',
    examples: [
      { request: '{}', id: 'id', source: 'source', type: 'type', status: 'status', timestamp: 1 },
    ],
  },
)

export type MachineEvent = Static<typeof MachineEventSchema>

export const MachineSchema = Type.Object(
  {
    checks: Type.Optional(Type.Array(CheckStatusSchema)),
    config: Type.Optional(ApiMachineConfigSchema),
    created_at: Type.Optional(Type.String()),
    events: Type.Optional(Type.Array(MachineEventSchema)),
    id: Type.Optional(Type.String()),
    image_ref: Type.Optional(ImageRefSchema),
    instance_id: Type.Optional(
      Type.String({ description: 'InstanceID is unique for each version of the machine' }),
    ),
    name: Type.Optional(Type.String()),
    nonce: Type.Optional(
      Type.String({
        description:
          'Nonce is only every returned on machine creation if a lease_duration was provided.',
      }),
    ),
    private_ip: Type.Optional(
      Type.String({ description: 'PrivateIP is the internal 6PN address of the machine.' }),
    ),
    region: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  {
    ref: 'Machine',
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
  },
)

export type Machine = Static<typeof MachineSchema>

export const MachineExecRequestSchema = Type.Object(
  {
    cmd: Type.Optional(Type.String({ description: 'Deprecated: use Command instead' })),
    command: Type.Optional(Type.Array(Type.String())),
    timeout: Type.Optional(Type.Integer()),
  },
  {
    ref: 'MachineExecRequest',
    examples: [{ cmd: 'cmd', command: ['command', 'command'], timeout: 0 }],
  },
)

export type MachineExecRequest = Static<typeof MachineExecRequestSchema>

export const MachineVersionSchema = Type.Object(
  { user_config: Type.Optional(ApiMachineConfigSchema), version: Type.Optional(Type.String()) },
  {
    ref: 'MachineVersion',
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
  },
)

export type MachineVersion = Static<typeof MachineVersionSchema>

export const ProcessStatSchema = Type.Object(
  {
    command: Type.Optional(Type.String()),
    cpu: Type.Optional(Type.Integer()),
    directory: Type.Optional(Type.String()),
    listen_sockets: Type.Optional(Type.Array(ListenSocketSchema)),
    pid: Type.Optional(Type.Integer()),
    rss: Type.Optional(Type.Integer()),
    rtime: Type.Optional(Type.Integer()),
    stime: Type.Optional(Type.Integer()),
  },
  {
    ref: 'ProcessStat',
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
  },
)

export type ProcessStat = Static<typeof ProcessStatSchema>

export const SignalRequestSchema = Type.Object(
  {
    signal: Type.Optional(
      Type.Union([
        Type.Literal('SIGABRT'),
        Type.Literal('SIGALRM'),
        Type.Literal('SIGFPE'),
        Type.Literal('SIGHUP'),
        Type.Literal('SIGILL'),
        Type.Literal('SIGINT'),
        Type.Literal('SIGKILL'),
        Type.Literal('SIGPIPE'),
        Type.Literal('SIGQUIT'),
        Type.Literal('SIGSEGV'),
        Type.Literal('SIGTERM'),
        Type.Literal('SIGTRAP'),
        Type.Literal('SIGUSR1'),
      ]),
    ),
  },
  { ref: 'SignalRequest', examples: [{ signal: 'SIGABRT' }] },
)

export type SignalRequest = Static<typeof SignalRequestSchema>

export const StopRequestSchema = Type.Object(
  { signal: Type.Optional(Type.String()), timeout: Type.Optional(Type.String()) },
  { ref: 'StopRequest', examples: [{ signal: 'signal', timeout: 'timeout' }] },
)

export type StopRequest = Static<typeof StopRequestSchema>

export const UpdateMachineRequestSchema = Type.Object(
  {
    config: Type.Optional(ApiMachineConfigSchema),
    current_version: Type.Optional(Type.String()),
    lease_ttl: Type.Optional(Type.Integer()),
    lsvd: Type.Optional(Type.Boolean()),
    name: Type.Optional(
      Type.String({
        description: 'Unique name for this Machine. If omitted, one is generated for you',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
      }),
    ),
    skip_launch: Type.Optional(Type.Boolean()),
    skip_service_registration: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'UpdateMachineRequest',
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
  },
)

export type UpdateMachineRequest = Static<typeof UpdateMachineRequestSchema>

export const UpdateVolumeRequestSchema = Type.Object(
  { snapshot_retention: Type.Optional(Type.Integer()) },
  { ref: 'UpdateVolumeRequest', examples: [{ snapshot_retention: 0 }] },
)

export type UpdateVolumeRequest = Static<typeof UpdateVolumeRequestSchema>

export const VolumeSnapshotSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String()),
    digest: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
  },
  {
    ref: 'VolumeSnapshot',
    examples: [{ size: 0, digest: 'digest', created_at: 'created_at', id: 'id', status: 'status' }],
  },
)

export type VolumeSnapshot = Static<typeof VolumeSnapshotSchema>
