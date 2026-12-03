import { t } from 'elysia'

export const OrganizationSchema = t.Object(
  { name: t.Optional(t.String()), slug: t.Optional(t.String()) },
  { example: { name: 'name', slug: 'slug' } },
)

export const AppSchema = t.Object(
  {
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    organization: t.Optional(OrganizationSchema),
    status: t.Optional(t.String()),
  },
  {
    example: {
      organization: { name: 'name', slug: 'slug' },
      name: 'name',
      id: 'id',
      status: 'status',
    },
  },
)

export const CheckStatusSchema = t.Object(
  {
    name: t.Optional(t.String()),
    output: t.Optional(t.String()),
    status: t.Optional(t.String()),
    updated_at: t.Optional(t.String()),
  },
  { example: { output: 'output', updated_at: 'updated_at', name: 'name', status: 'status' } },
)

export const CreateAppRequestSchema = t.Object(
  {
    app_name: t.Optional(t.String()),
    app_role_id: t.Optional(t.String()),
    network: t.Optional(t.String()),
    org_slug: t.Optional(t.String()),
  },
  {
    example: {
      app_name: 'app_name',
      org_slug: 'org_slug',
      app_role_id: 'app_role_id',
      network: 'network',
    },
  },
)

export const CreateLeaseRequestSchema = t.Object(
  {
    description: t.Optional(t.String()),
    ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { example: { description: 'description', ttl: 0 } },
)

export const ApiMachineHTTPHeaderSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The header name' })),
    values: t.Optional(t.Array(t.String(), { description: 'The header value' })),
  },
  {
    example: { values: ['values', 'values'], name: 'name' },
    description:
      'For http checks, an array of objects with string field Name and array of strings field Values. The key/value pairs specify header and header values that will get passed with the check call.',
  },
)

export const ApiMachineCheckSchema = t.Object(
  {
    grace_period: t.Optional(
      t.String({ description: 'The time to wait after a VM starts before checking its health' }),
    ),
    headers: t.Optional(t.Array(ApiMachineHTTPHeaderSchema)),
    interval: t.Optional(t.String({ description: 'The time between connectivity checks' })),
    method: t.Optional(
      t.String({
        description: 'For http checks, the HTTP method to use to when making the request',
      }),
    ),
    path: t.Optional(t.String({ description: 'For http checks, the path to send the request to' })),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The port to connect to, often the same as internal_port',
      }),
    ),
    protocol: t.Optional(
      t.String({ description: 'For http checks, whether to use http or https' }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'The maximum time a connection can take before being reported as failing its health check',
      }),
    ),
    tls_server_name: t.Optional(
      t.String({
        description: 'If the protocol is https, the hostname to use for TLS certificate validation',
      }),
    ),
    tls_skip_verify: t.Optional(
      t.Boolean({
        description:
          'For http checks with https protocol, whether or not to verify the TLS certificate',
      }),
    ),
    type: t.Optional(t.String({ description: 'tcp or http' })),
  },
  {
    example: {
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
    description:
      'An optional object that defines one or more named checks. The key for each check is the check name.',
  },
)

export const ApiDNSConfigSchema = t.Object(
  { skip_registration: t.Optional(t.Boolean()) },
  { example: { skip_registration: true } },
)

export const ApiFileSchema = t.Object(
  {
    guest_path: t.Optional(
      t.String({
        description:
          'GuestPath is the path on the machine where the file will be written and must be an absolute path.\nFor example: /full/path/to/file.json',
      }),
    ),
    raw_value: t.Optional(
      t.String({ description: 'The base64 encoded string of the file contents.' }),
    ),
    secret_name: t.Optional(
      t.String({
        description: 'The name of the secret that contains the base64 encoded file contents.',
      }),
    ),
  },
  {
    example: { secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' },
    description:
      'A file that will be written to the Machine. One of RawValue or SecretName must be set.',
  },
)

export const ApiMachineGuestSchema = t.Object(
  {
    cpu_kind: t.Optional(t.String()),
    cpus: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    gpu_kind: t.Optional(t.String()),
    host_dedication_id: t.Optional(t.String()),
    kernel_args: t.Optional(t.Array(t.String())),
    memory_mb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    example: {
      gpu_kind: 'gpu_kind',
      cpus: 6,
      host_dedication_id: 'host_dedication_id',
      cpu_kind: 'cpu_kind',
      memory_mb: 1,
      kernel_args: ['kernel_args', 'kernel_args'],
    },
  },
)

export const ApiMachineInitSchema = t.Object(
  {
    cmd: t.Optional(t.Array(t.String())),
    entrypoint: t.Optional(t.Array(t.String())),
    exec: t.Optional(t.Array(t.String())),
    kernel_args: t.Optional(t.Array(t.String())),
    swap_size_mb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tty: t.Optional(t.Boolean()),
  },
  {
    example: {
      entrypoint: ['entrypoint', 'entrypoint'],
      swap_size_mb: 5,
      tty: true,
      cmd: ['cmd', 'cmd'],
      kernel_args: ['kernel_args', 'kernel_args'],
      exec: ['exec', 'exec'],
    },
  },
)

export const ApiMachineMetricsSchema = t.Object(
  { path: t.Optional(t.String()), port: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { example: { path: 'path', port: 5 } },
)

export const ApiMachineMountSchema = t.Object(
  {
    add_size_gb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    encrypted: t.Optional(t.Boolean()),
    extend_threshold_percent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    path: t.Optional(t.String()),
    size_gb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size_gb_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    volume: t.Optional(t.String()),
  },
  {
    example: {
      volume: 'volume',
      path: 'path',
      encrypted: true,
      size_gb_limit: 3,
      extend_threshold_percent: 7,
      name: 'name',
      add_size_gb: 2,
      size_gb: 9,
    },
  },
)

export const ApiMachineProcessSchema = t.Object(
  {
    cmd: t.Optional(t.Array(t.String())),
    entrypoint: t.Optional(t.Array(t.String())),
    env: t.Optional(t.Record(t.String(), t.String())),
    exec: t.Optional(t.Array(t.String())),
    user: t.Optional(t.String()),
  },
  {
    example: {
      entrypoint: ['entrypoint', 'entrypoint'],
      cmd: ['cmd', 'cmd'],
      env: { key: 'env' },
      user: 'user',
      exec: ['exec', 'exec'],
    },
  },
)

export const ApiMachineRestartSchema = t.Object(
  {
    max_retries: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When policy is on-failure, the maximum number of times to attempt to restart the Machine before letting it stop.',
      }),
    ),
    policy: t.Optional(
      t.UnionEnum(['no', 'always', 'on-failure'], {
        description:
          '* no - Never try to restart a Machine automatically when its main process exits, whether that’s on purpose or on a crash.\n* always - Always restart a Machine automatically and never let it enter a stopped state, even when the main process exits cleanly.\n* on-failure - Try up to MaxRetries times to automatically restart the Machine if it exits with a non-zero exit code. Default when no explicit policy is set, and for Machines with schedules.',
        default: undefined,
      }),
    ),
  },
  {
    example: { max_retries: 2, policy: 'no' },
    description:
      'The Machine restart policy defines whether and how flyd restarts a Machine after its main process exits. See https://fly.io/docs/machines/guides-examples/machine-restart-policy/.',
  },
)

export const ApiMachineServiceConcurrencySchema = t.Object(
  {
    hard_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    soft_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.String()),
  },
  { example: { soft_limit: 7, type: 'type', hard_limit: 4 } },
)

export const ApiHTTPResponseOptionsSchema = t.Object(
  { headers: t.Optional(t.Record(t.String(), t.Object({}))) },
  { example: { headers: { key: '{}' } } },
)

export const ApiHTTPOptionsSchema = t.Object(
  {
    compress: t.Optional(t.Boolean()),
    h2_backend: t.Optional(t.Boolean()),
    response: t.Optional(ApiHTTPResponseOptionsSchema),
  },
  { example: { compress: true, response: { headers: { key: '{}' } }, h2_backend: true } },
)

export const ApiProxyProtoOptionsSchema = t.Object(
  { version: t.Optional(t.String()) },
  { example: { version: 'version' } },
)

export const ApiTLSOptionsSchema = t.Object(
  {
    alpn: t.Optional(t.Array(t.String())),
    default_self_signed: t.Optional(t.Boolean()),
    versions: t.Optional(t.Array(t.String())),
  },
  {
    example: {
      alpn: ['alpn', 'alpn'],
      default_self_signed: true,
      versions: ['versions', 'versions'],
    },
  },
)

export const ApiMachinePortSchema = t.Object(
  {
    end_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_https: t.Optional(t.Boolean()),
    handlers: t.Optional(t.Array(t.String())),
    http_options: t.Optional(ApiHTTPOptionsSchema),
    port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    proxy_proto_options: t.Optional(ApiProxyProtoOptionsSchema),
    start_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tls_options: t.Optional(ApiTLSOptionsSchema),
  },
  {
    example: {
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
  },
)

export const ApiMachineServiceSchema = t.Object(
  {
    autostart: t.Optional(t.Boolean()),
    autostop: t.Optional(t.Boolean()),
    checks: t.Optional(t.Array(ApiMachineCheckSchema)),
    concurrency: t.Optional(ApiMachineServiceConcurrencySchema),
    force_instance_description: t.Optional(t.String()),
    force_instance_key: t.Optional(t.String()),
    internal_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_machines_running: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ports: t.Optional(t.Array(ApiMachinePortSchema)),
    protocol: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const ApiStaticSchema = t.Object(
  { guest_path: t.String(), url_prefix: t.String() },
  { example: { guest_path: 'guest_path', url_prefix: 'url_prefix' } },
)

export const ApiStopConfigSchema = t.Object(
  { signal: t.Optional(t.String()), timeout: t.Optional(t.String()) },
  { example: { signal: 'signal', timeout: 'timeout' } },
)

export const ApiMachineConfigSchema = t.Object(
  {
    auto_destroy: t.Optional(
      t.Boolean({
        description:
          'Optional boolean telling the Machine to destroy itself once it’s complete (default false)',
      }),
    ),
    checks: t.Optional(t.Record(t.String(), ApiMachineCheckSchema)),
    disable_machine_autostart: t.Optional(
      t.Boolean({ description: 'Deprecated: use Service.Autostart instead' }),
    ),
    dns: t.Optional(ApiDNSConfigSchema),
    env: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'An object filled with key/value pairs to be set as environment variables',
      }),
    ),
    files: t.Optional(t.Array(ApiFileSchema)),
    guest: t.Optional(ApiMachineGuestSchema),
    image: t.Optional(t.String({ description: 'The docker image to run' })),
    init: t.Optional(ApiMachineInitSchema),
    metadata: t.Optional(t.Record(t.String(), t.String())),
    metrics: t.Optional(ApiMachineMetricsSchema),
    mounts: t.Optional(t.Array(ApiMachineMountSchema)),
    processes: t.Optional(t.Array(ApiMachineProcessSchema)),
    restart: t.Optional(ApiMachineRestartSchema),
    schedule: t.Optional(t.String()),
    services: t.Optional(t.Array(ApiMachineServiceSchema)),
    size: t.Optional(t.String({ description: 'Deprecated: use Guest instead' })),
    standbys: t.Optional(
      t.Array(t.String(), {
        description:
          'Standbys enable a machine to be a standby for another. In the event of a hardware failure,\nthe standby machine will be started.',
      }),
    ),
    statics: t.Optional(t.Array(ApiStaticSchema)),
    stop_config: t.Optional(ApiStopConfigSchema),
  },
  {
    example: {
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
)

export const CreateMachineRequestSchema = t.Object(
  {
    config: t.Optional(ApiMachineConfigSchema),
    lease_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lsvd: t.Optional(t.Boolean()),
    name: t.Optional(
      t.String({
        description: 'Unique name for this Machine. If omitted, one is generated for you',
      }),
    ),
    region: t.Optional(
      t.String({
        description:
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
      }),
    ),
    skip_launch: t.Optional(t.Boolean()),
    skip_service_registration: t.Optional(t.Boolean()),
  },
  {
    example: {
      skip_service_registration: true,
      lsvd: true,
      name: 'name',
      lease_ttl: 0,
      region: 'region',
      config: '{}',
      skip_launch: true,
    },
  },
)

export const CreateVolumeRequestSchema = t.Object(
  {
    compute: t.Optional(ApiMachineGuestSchema),
    encrypted: t.Optional(t.Boolean()),
    fstype: t.Optional(t.String()),
    machines_only: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    region: t.Optional(t.String()),
    require_unique_zone: t.Optional(t.Boolean()),
    size_gb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    snapshot_id: t.Optional(t.String({ description: 'restore from snapshot' })),
    snapshot_retention: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source_volume_id: t.Optional(t.String({ description: 'fork from remote volume' })),
  },
  {
    example: {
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
  },
)

export const MainStatusCodeSchema = t.UnionEnum(['unknown', 'insufficient_capacity'], {
  default: undefined,
})

export const ErrorResponseSchema = t.Object({
  details: t.Optional(t.Object({}, { description: 'Deprecated' })),
  error: t.Optional(t.String()),
  status: t.Optional(MainStatusCodeSchema),
})

export const ExtendVolumeRequestSchema = t.Object(
  { size_gb: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { example: { size_gb: 0 } },
)

export const VolumeSchema = t.Object(
  {
    attached_alloc_id: t.Optional(t.String()),
    attached_machine_id: t.Optional(t.String()),
    block_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    blocks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    blocks_avail: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    blocks_free: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at: t.Optional(t.String()),
    encrypted: t.Optional(t.Boolean()),
    fstype: t.Optional(t.String()),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    region: t.Optional(t.String()),
    size_gb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    snapshot_retention: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    state: t.Optional(t.String()),
    zone: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const ExtendVolumeResponseSchema = t.Object(
  { needs_restart: t.Optional(t.Boolean()), volume: t.Optional(VolumeSchema) },
  {
    example: {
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
  },
)

export const ImageRefSchema = t.Object(
  {
    digest: t.Optional(t.String()),
    labels: t.Optional(t.Record(t.String(), t.String())),
    registry: t.Optional(t.String()),
    repository: t.Optional(t.String()),
    tag: t.Optional(t.String()),
  },
  {
    example: {
      registry: 'registry',
      digest: 'digest',
      tag: 'tag',
      repository: 'repository',
      labels: { key: 'labels' },
    },
  },
)

export const LeaseSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description or reason for the Lease.' })),
    expires_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ExpiresAt is the unix timestamp in UTC to denote when the Lease will no longer be valid.',
      }),
    ),
    nonce: t.Optional(
      t.String({
        description: 'Nonce is the unique ID autogenerated and associated with the Lease.',
      }),
    ),
    owner: t.Optional(
      t.String({ description: 'Owner is the user identifier which acquired the Lease.' }),
    ),
    version: t.Optional(t.String({ description: 'Machine version' })),
  },
  {
    example: {
      owner: 'owner',
      expires_at: 0,
      description: 'description',
      nonce: 'nonce',
      version: 'version',
    },
  },
)

export const ListAppSchema = t.Object(
  {
    id: t.Optional(t.String()),
    machine_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    network: t.Optional(t.Object({})),
  },
  { example: { name: 'name', id: 'id', machine_count: 0, network: '{}' } },
)

export const ListAppsResponseSchema = t.Object(
  {
    apps: t.Optional(t.Array(ListAppSchema)),
    total_apps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    example: {
      total_apps: 6,
      apps: [
        { name: 'name', id: 'id', machine_count: 0, network: '{}' },
        { name: 'name', id: 'id', machine_count: 0, network: '{}' },
      ],
    },
  },
)

export const ListenSocketSchema = t.Object(
  { address: t.Optional(t.String()), proto: t.Optional(t.String()) },
  { example: { address: 'address', proto: 'proto' } },
)

export const MachineEventSchema = t.Object(
  {
    id: t.Optional(t.String()),
    request: t.Optional(t.Object({})),
    source: t.Optional(t.String()),
    status: t.Optional(t.String()),
    timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.String()),
  },
  {
    example: {
      request: '{}',
      id: 'id',
      source: 'source',
      type: 'type',
      status: 'status',
      timestamp: 1,
    },
  },
)

export const MachineSchema = t.Object(
  {
    checks: t.Optional(t.Array(CheckStatusSchema)),
    config: t.Optional(ApiMachineConfigSchema),
    created_at: t.Optional(t.String()),
    events: t.Optional(t.Array(MachineEventSchema)),
    id: t.Optional(t.String()),
    image_ref: t.Optional(ImageRefSchema),
    instance_id: t.Optional(
      t.String({ description: 'InstanceID is unique for each version of the machine' }),
    ),
    name: t.Optional(t.String()),
    nonce: t.Optional(
      t.String({
        description:
          'Nonce is only every returned on machine creation if a lease_duration was provided.',
      }),
    ),
    private_ip: t.Optional(
      t.String({ description: 'PrivateIP is the internal 6PN address of the machine.' }),
    ),
    region: t.Optional(t.String()),
    state: t.Optional(t.String()),
    updated_at: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const MachineExecRequestSchema = t.Object(
  {
    cmd: t.Optional(t.String({ description: 'Deprecated: use Command instead' })),
    command: t.Optional(t.Array(t.String())),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { example: { cmd: 'cmd', command: ['command', 'command'], timeout: 0 } },
)

export const MachineVersionSchema = t.Object(
  { user_config: t.Optional(ApiMachineConfigSchema), version: t.Optional(t.String()) },
  {
    example: {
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
  },
)

export const ProcessStatSchema = t.Object(
  {
    command: t.Optional(t.String()),
    cpu: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    directory: t.Optional(t.String()),
    listen_sockets: t.Optional(t.Array(ListenSocketSchema)),
    pid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rss: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rtime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    example: {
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
  },
)

export const SignalRequestSchema = t.Object(
  {
    signal: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  },
  { example: { signal: 'SIGABRT' } },
)

export const StopRequestSchema = t.Object(
  { signal: t.Optional(t.String()), timeout: t.Optional(t.String()) },
  { example: { signal: 'signal', timeout: 'timeout' } },
)

export const UpdateMachineRequestSchema = t.Object(
  {
    config: t.Optional(ApiMachineConfigSchema),
    current_version: t.Optional(t.String()),
    lease_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lsvd: t.Optional(t.Boolean()),
    name: t.Optional(
      t.String({
        description: 'Unique name for this Machine. If omitted, one is generated for you',
      }),
    ),
    region: t.Optional(
      t.String({
        description:
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
      }),
    ),
    skip_launch: t.Optional(t.Boolean()),
    skip_service_registration: t.Optional(t.Boolean()),
  },
  {
    example: {
      skip_service_registration: true,
      lsvd: true,
      name: 'name',
      current_version: 'current_version',
      lease_ttl: 0,
      region: 'region',
      config: '{}',
      skip_launch: true,
    },
  },
)

export const UpdateVolumeRequestSchema = t.Object(
  { snapshot_retention: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { example: { snapshot_retention: 0 } },
)

export const VolumeSnapshotSchema = t.Object(
  {
    created_at: t.Optional(t.String()),
    digest: t.Optional(t.String()),
    id: t.Optional(t.String()),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.String()),
  },
  { example: { size: 0, digest: 'digest', created_at: 'created_at', id: 'id', status: 'status' } },
)
