import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OrganizationSchema = v.pipe(
  v.partial(v.object({ name: v.string(), slug: v.string() })),
  v.metadata({ examples: [{ name: 'name', slug: 'slug' }] }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const AppSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      organization: OrganizationSchema,
      status: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      { organization: { name: 'name', slug: 'slug' }, name: 'name', id: 'id', status: 'status' },
    ],
  }),
)

export type App = v.InferOutput<typeof AppSchema>

export const CheckStatusSchema = v.pipe(
  v.partial(
    v.object({ name: v.string(), output: v.string(), status: v.string(), updated_at: v.string() }),
  ),
  v.metadata({
    examples: [{ output: 'output', updated_at: 'updated_at', name: 'name', status: 'status' }],
  }),
)

export type CheckStatus = v.InferOutput<typeof CheckStatusSchema>

export const CreateAppRequestSchema = v.pipe(
  v.partial(
    v.object({
      app_name: v.string(),
      app_role_id: v.string(),
      network: v.string(),
      org_slug: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        app_name: 'app_name',
        org_slug: 'org_slug',
        app_role_id: 'app_role_id',
        network: 'network',
      },
    ],
  }),
)

export type CreateAppRequest = v.InferOutput<typeof CreateAppRequestSchema>

export const CreateLeaseRequestSchema = v.pipe(
  v.partial(v.object({ description: v.string(), ttl: v.pipe(v.number(), v.integer()) })),
  v.metadata({ examples: [{ description: 'description', ttl: 0 }] }),
)

export type CreateLeaseRequest = v.InferOutput<typeof CreateLeaseRequestSchema>

export const ApiMachineHTTPHeaderSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The header name')),
      values: v.pipe(v.array(v.string()), v.description('The header value')),
    }),
  ),
  v.description(
    'For http checks, an array of objects with string field Name and array of strings field Values. The key/value pairs specify header and header values that will get passed with the check call.',
  ),
  v.metadata({ examples: [{ values: ['values', 'values'], name: 'name' }] }),
)

export type ApiMachineHTTPHeader = v.InferOutput<typeof ApiMachineHTTPHeaderSchema>

export const ApiMachineCheckSchema = v.pipe(
  v.partial(
    v.object({
      grace_period: v.pipe(
        v.string(),
        v.description('The time to wait after a VM starts before checking its health'),
      ),
      headers: v.array(ApiMachineHTTPHeaderSchema),
      interval: v.pipe(v.string(), v.description('The time between connectivity checks')),
      method: v.pipe(
        v.string(),
        v.description('For http checks, the HTTP method to use to when making the request'),
      ),
      path: v.pipe(v.string(), v.description('For http checks, the path to send the request to')),
      port: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The port to connect to, often the same as internal_port'),
      ),
      protocol: v.pipe(v.string(), v.description('For http checks, whether to use http or https')),
      timeout: v.pipe(
        v.string(),
        v.description(
          'The maximum time a connection can take before being reported as failing its health check',
        ),
      ),
      tls_server_name: v.pipe(
        v.string(),
        v.description(
          'If the protocol is https, the hostname to use for TLS certificate validation',
        ),
      ),
      tls_skip_verify: v.pipe(
        v.boolean(),
        v.description(
          'For http checks with https protocol, whether or not to verify the TLS certificate',
        ),
      ),
      type: v.pipe(v.string(), v.description('tcp or http')),
    }),
  ),
  v.description(
    'An optional object that defines one or more named checks. The key for each check is the check name.',
  ),
  v.metadata({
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
  }),
)

export type ApiMachineCheck = v.InferOutput<typeof ApiMachineCheckSchema>

export const ApiDNSConfigSchema = v.pipe(
  v.partial(v.object({ skip_registration: v.boolean() })),
  v.metadata({ examples: [{ skip_registration: true }] }),
)

export type ApiDNSConfig = v.InferOutput<typeof ApiDNSConfigSchema>

export const ApiFileSchema = v.pipe(
  v.partial(
    v.object({
      guest_path: v.pipe(
        v.string(),
        v.description(
          'GuestPath is the path on the machine where the file will be written and must be an absolute path.\nFor example: /full/path/to/file.json',
        ),
      ),
      raw_value: v.pipe(
        v.string(),
        v.description('The base64 encoded string of the file contents.'),
      ),
      secret_name: v.pipe(
        v.string(),
        v.description('The name of the secret that contains the base64 encoded file contents.'),
      ),
    }),
  ),
  v.description(
    'A file that will be written to the Machine. One of RawValue or SecretName must be set.',
  ),
  v.metadata({
    examples: [{ secret_name: 'secret_name', raw_value: 'raw_value', guest_path: 'guest_path' }],
  }),
)

export type ApiFile = v.InferOutput<typeof ApiFileSchema>

export const ApiMachineGuestSchema = v.pipe(
  v.partial(
    v.object({
      cpu_kind: v.string(),
      cpus: v.pipe(v.number(), v.integer()),
      gpu_kind: v.string(),
      host_dedication_id: v.string(),
      kernel_args: v.array(v.string()),
      memory_mb: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({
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
  }),
)

export type ApiMachineGuest = v.InferOutput<typeof ApiMachineGuestSchema>

export const ApiMachineInitSchema = v.pipe(
  v.partial(
    v.object({
      cmd: v.array(v.string()),
      entrypoint: v.array(v.string()),
      exec: v.array(v.string()),
      kernel_args: v.array(v.string()),
      swap_size_mb: v.pipe(v.number(), v.integer()),
      tty: v.boolean(),
    }),
  ),
  v.metadata({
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
  }),
)

export type ApiMachineInit = v.InferOutput<typeof ApiMachineInitSchema>

export const ApiMachineMetricsSchema = v.pipe(
  v.partial(v.object({ path: v.string(), port: v.pipe(v.number(), v.integer()) })),
  v.metadata({ examples: [{ path: 'path', port: 5 }] }),
)

export type ApiMachineMetrics = v.InferOutput<typeof ApiMachineMetricsSchema>

export const ApiMachineMountSchema = v.pipe(
  v.partial(
    v.object({
      add_size_gb: v.pipe(v.number(), v.integer()),
      encrypted: v.boolean(),
      extend_threshold_percent: v.pipe(v.number(), v.integer()),
      name: v.string(),
      path: v.string(),
      size_gb: v.pipe(v.number(), v.integer()),
      size_gb_limit: v.pipe(v.number(), v.integer()),
      volume: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type ApiMachineMount = v.InferOutput<typeof ApiMachineMountSchema>

export const ApiMachineProcessSchema = v.pipe(
  v.partial(
    v.object({
      cmd: v.array(v.string()),
      entrypoint: v.array(v.string()),
      env: v.record(v.string(), v.string()),
      exec: v.array(v.string()),
      user: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        entrypoint: ['entrypoint', 'entrypoint'],
        cmd: ['cmd', 'cmd'],
        env: { key: 'env' },
        user: 'user',
        exec: ['exec', 'exec'],
      },
    ],
  }),
)

export type ApiMachineProcess = v.InferOutput<typeof ApiMachineProcessSchema>

export const ApiMachineRestartSchema = v.pipe(
  v.partial(
    v.object({
      max_retries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When policy is on-failure, the maximum number of times to attempt to restart the Machine before letting it stop.',
        ),
      ),
      policy: v.pipe(
        v.picklist(['no', 'always', 'on-failure']),
        v.description(
          '* no - Never try to restart a Machine automatically when its main process exits, whether that’s on purpose or on a crash.\n* always - Always restart a Machine automatically and never let it enter a stopped state, even when the main process exits cleanly.\n* on-failure - Try up to MaxRetries times to automatically restart the Machine if it exits with a non-zero exit code. Default when no explicit policy is set, and for Machines with schedules.',
        ),
      ),
    }),
  ),
  v.description(
    'The Machine restart policy defines whether and how flyd restarts a Machine after its main process exits. See https://fly.io/docs/machines/guides-examples/machine-restart-policy/.',
  ),
  v.metadata({ examples: [{ max_retries: 2, policy: 'no' }] }),
)

export type ApiMachineRestart = v.InferOutput<typeof ApiMachineRestartSchema>

export const ApiMachineServiceConcurrencySchema = v.pipe(
  v.partial(
    v.object({
      hard_limit: v.pipe(v.number(), v.integer()),
      soft_limit: v.pipe(v.number(), v.integer()),
      type: v.string(),
    }),
  ),
  v.metadata({ examples: [{ soft_limit: 7, type: 'type', hard_limit: 4 }] }),
)

export type ApiMachineServiceConcurrency = v.InferOutput<typeof ApiMachineServiceConcurrencySchema>

export const ApiHTTPResponseOptionsSchema = v.pipe(
  v.partial(v.object({ headers: v.record(v.string(), v.object({})) })),
  v.metadata({ examples: [{ headers: { key: '{}' } }] }),
)

export type ApiHTTPResponseOptions = v.InferOutput<typeof ApiHTTPResponseOptionsSchema>

export const ApiHTTPOptionsSchema = v.pipe(
  v.partial(
    v.object({
      compress: v.boolean(),
      h2_backend: v.boolean(),
      response: ApiHTTPResponseOptionsSchema,
    }),
  ),
  v.metadata({
    examples: [{ compress: true, response: { headers: { key: '{}' } }, h2_backend: true }],
  }),
)

export type ApiHTTPOptions = v.InferOutput<typeof ApiHTTPOptionsSchema>

export const ApiProxyProtoOptionsSchema = v.pipe(
  v.partial(v.object({ version: v.string() })),
  v.metadata({ examples: [{ version: 'version' }] }),
)

export type ApiProxyProtoOptions = v.InferOutput<typeof ApiProxyProtoOptionsSchema>

export const ApiTLSOptionsSchema = v.pipe(
  v.partial(
    v.object({
      alpn: v.array(v.string()),
      default_self_signed: v.boolean(),
      versions: v.array(v.string()),
    }),
  ),
  v.metadata({
    examples: [
      { alpn: ['alpn', 'alpn'], default_self_signed: true, versions: ['versions', 'versions'] },
    ],
  }),
)

export type ApiTLSOptions = v.InferOutput<typeof ApiTLSOptionsSchema>

export const ApiMachinePortSchema = v.pipe(
  v.partial(
    v.object({
      end_port: v.pipe(v.number(), v.integer()),
      force_https: v.boolean(),
      handlers: v.array(v.string()),
      http_options: ApiHTTPOptionsSchema,
      port: v.pipe(v.number(), v.integer()),
      proxy_proto_options: ApiProxyProtoOptionsSchema,
      start_port: v.pipe(v.number(), v.integer()),
      tls_options: ApiTLSOptionsSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type ApiMachinePort = v.InferOutput<typeof ApiMachinePortSchema>

export const ApiMachineServiceSchema = v.pipe(
  v.partial(
    v.object({
      autostart: v.boolean(),
      autostop: v.boolean(),
      checks: v.array(ApiMachineCheckSchema),
      concurrency: ApiMachineServiceConcurrencySchema,
      force_instance_description: v.string(),
      force_instance_key: v.string(),
      internal_port: v.pipe(v.number(), v.integer()),
      min_machines_running: v.pipe(v.number(), v.integer()),
      ports: v.array(ApiMachinePortSchema),
      protocol: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type ApiMachineService = v.InferOutput<typeof ApiMachineServiceSchema>

export const ApiStaticSchema = v.pipe(
  v.object({ guest_path: v.string(), url_prefix: v.string() }),
  v.metadata({ examples: [{ guest_path: 'guest_path', url_prefix: 'url_prefix' }] }),
)

export type ApiStatic = v.InferOutput<typeof ApiStaticSchema>

export const ApiStopConfigSchema = v.pipe(
  v.partial(v.object({ signal: v.string(), timeout: v.string() })),
  v.metadata({ examples: [{ signal: 'signal', timeout: 'timeout' }] }),
)

export type ApiStopConfig = v.InferOutput<typeof ApiStopConfigSchema>

export const ApiMachineConfigSchema = v.pipe(
  v.partial(
    v.object({
      auto_destroy: v.pipe(
        v.boolean(),
        v.description(
          'Optional boolean telling the Machine to destroy itself once it’s complete (default false)',
        ),
      ),
      checks: v.record(v.string(), ApiMachineCheckSchema),
      disable_machine_autostart: v.pipe(
        v.boolean(),
        v.description('Deprecated: use Service.Autostart instead'),
      ),
      dns: ApiDNSConfigSchema,
      env: v.pipe(
        v.record(v.string(), v.string()),
        v.description('An object filled with key/value pairs to be set as environment variables'),
      ),
      files: v.array(ApiFileSchema),
      guest: ApiMachineGuestSchema,
      image: v.pipe(v.string(), v.description('The docker image to run')),
      init: ApiMachineInitSchema,
      metadata: v.record(v.string(), v.string()),
      metrics: ApiMachineMetricsSchema,
      mounts: v.array(ApiMachineMountSchema),
      processes: v.array(ApiMachineProcessSchema),
      restart: ApiMachineRestartSchema,
      schedule: v.string(),
      services: v.array(ApiMachineServiceSchema),
      size: v.pipe(v.string(), v.description('Deprecated: use Guest instead')),
      standbys: v.pipe(
        v.array(v.string()),
        v.description(
          'Standbys enable a machine to be a standby for another. In the event of a hardware failure,\nthe standby machine will be started.',
        ),
      ),
      statics: v.array(ApiStaticSchema),
      stop_config: ApiStopConfigSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type ApiMachineConfig = v.InferOutput<typeof ApiMachineConfigSchema>

export const CreateMachineRequestSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        ApiMachineConfigSchema,
        v.description('An object defining the Machine configuration'),
      ),
      lease_ttl: v.pipe(v.number(), v.integer()),
      lsvd: v.boolean(),
      name: v.pipe(
        v.string(),
        v.description('Unique name for this Machine. If omitted, one is generated for you'),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
        ),
      ),
      skip_launch: v.boolean(),
      skip_service_registration: v.boolean(),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreateMachineRequest = v.InferOutput<typeof CreateMachineRequestSchema>

export const CreateVolumeRequestSchema = v.pipe(
  v.partial(
    v.object({
      compute: ApiMachineGuestSchema,
      encrypted: v.boolean(),
      fstype: v.string(),
      machines_only: v.boolean(),
      name: v.string(),
      region: v.string(),
      require_unique_zone: v.boolean(),
      size_gb: v.pipe(v.number(), v.integer()),
      snapshot_id: v.pipe(v.string(), v.description('restore from snapshot')),
      snapshot_retention: v.pipe(v.number(), v.integer()),
      source_volume_id: v.pipe(v.string(), v.description('fork from remote volume')),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreateVolumeRequest = v.InferOutput<typeof CreateVolumeRequestSchema>

export const MainStatusCodeSchema = v.picklist(['unknown', 'insufficient_capacity'])

export type MainStatusCode = v.InferOutput<typeof MainStatusCodeSchema>

export const ErrorResponseSchema = v.partial(
  v.object({
    details: v.pipe(v.object({}), v.description('Deprecated')),
    error: v.string(),
    status: MainStatusCodeSchema,
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ExtendVolumeRequestSchema = v.pipe(
  v.partial(v.object({ size_gb: v.pipe(v.number(), v.integer()) })),
  v.metadata({ examples: [{ size_gb: 0 }] }),
)

export type ExtendVolumeRequest = v.InferOutput<typeof ExtendVolumeRequestSchema>

export const VolumeSchema = v.pipe(
  v.partial(
    v.object({
      attached_alloc_id: v.string(),
      attached_machine_id: v.string(),
      block_size: v.pipe(v.number(), v.integer()),
      blocks: v.pipe(v.number(), v.integer()),
      blocks_avail: v.pipe(v.number(), v.integer()),
      blocks_free: v.pipe(v.number(), v.integer()),
      created_at: v.string(),
      encrypted: v.boolean(),
      fstype: v.string(),
      id: v.string(),
      name: v.string(),
      region: v.string(),
      size_gb: v.pipe(v.number(), v.integer()),
      snapshot_retention: v.pipe(v.number(), v.integer()),
      state: v.string(),
      zone: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const ExtendVolumeResponseSchema = v.pipe(
  v.partial(v.object({ needs_restart: v.boolean(), volume: VolumeSchema })),
  v.metadata({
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
  }),
)

export type ExtendVolumeResponse = v.InferOutput<typeof ExtendVolumeResponseSchema>

export const ImageRefSchema = v.pipe(
  v.partial(
    v.object({
      digest: v.string(),
      labels: v.record(v.string(), v.string()),
      registry: v.string(),
      repository: v.string(),
      tag: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        registry: 'registry',
        digest: 'digest',
        tag: 'tag',
        repository: 'repository',
        labels: { key: 'labels' },
      },
    ],
  }),
)

export type ImageRef = v.InferOutput<typeof ImageRefSchema>

export const LeaseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description or reason for the Lease.')),
      expires_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ExpiresAt is the unix timestamp in UTC to denote when the Lease will no longer be valid.',
        ),
      ),
      nonce: v.pipe(
        v.string(),
        v.description('Nonce is the unique ID autogenerated and associated with the Lease.'),
      ),
      owner: v.pipe(
        v.string(),
        v.description('Owner is the user identifier which acquired the Lease.'),
      ),
      version: v.pipe(v.string(), v.description('Machine version')),
    }),
  ),
  v.metadata({
    examples: [
      {
        owner: 'owner',
        expires_at: 0,
        description: 'description',
        nonce: 'nonce',
        version: 'version',
      },
    ],
  }),
)

export type Lease = v.InferOutput<typeof LeaseSchema>

export const ListAppSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      machine_count: v.pipe(v.number(), v.integer()),
      name: v.string(),
      network: v.object({}),
    }),
  ),
  v.metadata({ examples: [{ name: 'name', id: 'id', machine_count: 0, network: '{}' }] }),
)

export type ListApp = v.InferOutput<typeof ListAppSchema>

export const ListAppsResponseSchema = v.pipe(
  v.partial(
    v.object({ apps: v.array(ListAppSchema), total_apps: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({
    examples: [
      {
        total_apps: 6,
        apps: [
          { name: 'name', id: 'id', machine_count: 0, network: '{}' },
          { name: 'name', id: 'id', machine_count: 0, network: '{}' },
        ],
      },
    ],
  }),
)

export type ListAppsResponse = v.InferOutput<typeof ListAppsResponseSchema>

export const ListenSocketSchema = v.pipe(
  v.partial(v.object({ address: v.string(), proto: v.string() })),
  v.metadata({ examples: [{ address: 'address', proto: 'proto' }] }),
)

export type ListenSocket = v.InferOutput<typeof ListenSocketSchema>

export const MachineEventSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      request: v.object({}),
      source: v.string(),
      status: v.string(),
      timestamp: v.pipe(v.number(), v.integer()),
      type: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      { request: '{}', id: 'id', source: 'source', type: 'type', status: 'status', timestamp: 1 },
    ],
  }),
)

export type MachineEvent = v.InferOutput<typeof MachineEventSchema>

export const MachineSchema = v.pipe(
  v.partial(
    v.object({
      checks: v.array(CheckStatusSchema),
      config: ApiMachineConfigSchema,
      created_at: v.string(),
      events: v.array(MachineEventSchema),
      id: v.string(),
      image_ref: ImageRefSchema,
      instance_id: v.pipe(
        v.string(),
        v.description('InstanceID is unique for each version of the machine'),
      ),
      name: v.string(),
      nonce: v.pipe(
        v.string(),
        v.description(
          'Nonce is only every returned on machine creation if a lease_duration was provided.',
        ),
      ),
      private_ip: v.pipe(
        v.string(),
        v.description('PrivateIP is the internal 6PN address of the machine.'),
      ),
      region: v.string(),
      state: v.string(),
      updated_at: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type Machine = v.InferOutput<typeof MachineSchema>

export const MachineExecRequestSchema = v.pipe(
  v.partial(
    v.object({
      cmd: v.pipe(v.string(), v.description('Deprecated: use Command instead')),
      command: v.array(v.string()),
      timeout: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ examples: [{ cmd: 'cmd', command: ['command', 'command'], timeout: 0 }] }),
)

export type MachineExecRequest = v.InferOutput<typeof MachineExecRequestSchema>

export const MachineVersionSchema = v.pipe(
  v.partial(v.object({ user_config: ApiMachineConfigSchema, version: v.string() })),
  v.metadata({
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
  }),
)

export type MachineVersion = v.InferOutput<typeof MachineVersionSchema>

export const ProcessStatSchema = v.pipe(
  v.partial(
    v.object({
      command: v.string(),
      cpu: v.pipe(v.number(), v.integer()),
      directory: v.string(),
      listen_sockets: v.array(ListenSocketSchema),
      pid: v.pipe(v.number(), v.integer()),
      rss: v.pipe(v.number(), v.integer()),
      rtime: v.pipe(v.number(), v.integer()),
      stime: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({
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
  }),
)

export type ProcessStat = v.InferOutput<typeof ProcessStatSchema>

export const SignalRequestSchema = v.pipe(
  v.partial(
    v.object({
      signal: v.picklist([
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
    }),
  ),
  v.metadata({ examples: [{ signal: 'SIGABRT' }] }),
)

export type SignalRequest = v.InferOutput<typeof SignalRequestSchema>

export const StopRequestSchema = v.pipe(
  v.partial(v.object({ signal: v.string(), timeout: v.string() })),
  v.metadata({ examples: [{ signal: 'signal', timeout: 'timeout' }] }),
)

export type StopRequest = v.InferOutput<typeof StopRequestSchema>

export const UpdateMachineRequestSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        ApiMachineConfigSchema,
        v.description('An object defining the Machine configuration'),
      ),
      current_version: v.string(),
      lease_ttl: v.pipe(v.number(), v.integer()),
      lsvd: v.boolean(),
      name: v.pipe(
        v.string(),
        v.description('Unique name for this Machine. If omitted, one is generated for you'),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
        ),
      ),
      skip_launch: v.boolean(),
      skip_service_registration: v.boolean(),
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdateMachineRequest = v.InferOutput<typeof UpdateMachineRequestSchema>

export const UpdateVolumeRequestSchema = v.pipe(
  v.partial(v.object({ snapshot_retention: v.pipe(v.number(), v.integer()) })),
  v.metadata({ examples: [{ snapshot_retention: 0 }] }),
)

export type UpdateVolumeRequest = v.InferOutput<typeof UpdateVolumeRequestSchema>

export const VolumeSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.string(),
      digest: v.string(),
      id: v.string(),
      size: v.pipe(v.number(), v.integer()),
      status: v.string(),
    }),
  ),
  v.metadata({
    examples: [{ size: 0, digest: 'digest', created_at: 'created_at', id: 'id', status: 'status' }],
  }),
)

export type VolumeSnapshot = v.InferOutput<typeof VolumeSnapshotSchema>

export const getAppsHandler = defineHandler({
  query: v.object({ org_slug: v.string() }),
  response: ListAppsResponseSchema,
})

export const postAppsHandler = defineHandler({ json: CreateAppRequestSchema })

export const getAppsAppNameHandler = defineHandler({
  param: v.object({ app_name: v.string() }),
  response: AppSchema,
})

export const deleteAppsAppNameHandler = defineHandler({ param: v.object({ app_name: v.string() }) })

export const getAppsAppNameMachinesHandler = defineHandler({
  param: v.object({ app_name: v.string() }),
  query: v.partial(
    v.object({
      include_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      region: v.string(),
    }),
  ),
  response: v.array(MachineSchema),
})

export const postAppsAppNameMachinesHandler = defineHandler({
  param: v.object({ app_name: v.string() }),
  json: CreateMachineRequestSchema,
  response: MachineSchema,
})

export const getAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  response: MachineSchema,
})

export const postAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  json: UpdateMachineRequestSchema,
  response: MachineSchema,
})

export const deleteAppsAppNameMachinesMachineIdHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
})

export const postAppsAppNameMachinesMachineIdCordonHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
})

export const getAppsAppNameMachinesMachineIdEventsHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  response: v.array(MachineEventSchema),
})

export const postAppsAppNameMachinesMachineIdExecHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  json: MachineExecRequestSchema,
  response: v.string(),
})

export const getAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  response: LeaseSchema,
})

export const postAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  json: CreateLeaseRequestSchema,
  response: LeaseSchema,
})

export const deleteAppsAppNameMachinesMachineIdLeaseHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
})

export const getAppsAppNameMachinesMachineIdMetadataHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  response: v.record(v.string(), v.string()),
})

export const postAppsAppNameMachinesMachineIdMetadataKeyHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() }),
})

export const deleteAppsAppNameMachinesMachineIdMetadataKeyHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() }),
})

export const getAppsAppNameMachinesMachineIdPsHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  query: v.partial(v.object({ sort_by: v.string(), order: v.string() })),
  response: v.array(ProcessStatSchema),
})

export const postAppsAppNameMachinesMachineIdRestartHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  query: v.partial(v.object({ timeout: v.string() })),
})

export const postAppsAppNameMachinesMachineIdSignalHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  json: SignalRequestSchema,
})

export const postAppsAppNameMachinesMachineIdStartHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
})

export const postAppsAppNameMachinesMachineIdStopHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  json: StopRequestSchema,
})

export const postAppsAppNameMachinesMachineIdUncordonHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
})

export const getAppsAppNameMachinesMachineIdVersionsHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  response: v.array(MachineVersionSchema),
})

export const getAppsAppNameMachinesMachineIdWaitHandler = defineHandler({
  param: v.object({ app_name: v.string(), machine_id: v.string() }),
  query: v.partial(
    v.object({
      instance_id: v.string(),
      timeout: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      state: v.picklist(['started', 'stopped', 'destroyed']),
    }),
  ),
})

export const getAppsAppNameVolumesHandler = defineHandler({
  param: v.object({ app_name: v.string() }),
  response: v.array(VolumeSchema),
})

export const postAppsAppNameVolumesHandler = defineHandler({
  param: v.object({ app_name: v.string() }),
  json: CreateVolumeRequestSchema,
  response: VolumeSchema,
})

export const getAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: v.object({ app_name: v.string(), volume_id: v.string() }),
  response: VolumeSchema,
})

export const postAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: v.object({ app_name: v.string(), volume_id: v.string() }),
  json: UpdateVolumeRequestSchema,
  response: VolumeSchema,
})

export const deleteAppsAppNameVolumesVolumeIdHandler = defineHandler({
  param: v.object({ app_name: v.string(), volume_id: v.string() }),
  response: VolumeSchema,
})

export const putAppsAppNameVolumesVolumeIdExtendHandler = defineHandler({
  param: v.object({ app_name: v.string(), volume_id: v.string() }),
  json: ExtendVolumeRequestSchema,
  response: ExtendVolumeResponseSchema,
})

export const getAppsAppNameVolumesVolumeIdSnapshotsHandler = defineHandler({
  param: v.object({ app_name: v.string(), volume_id: v.string() }),
  response: v.array(VolumeSnapshotSchema),
})

export const postAppsAppNameVolumesVolumeIdSnapshotsHandler = defineHandler({
  param: v.object({ app_name: v.string(), volume_id: v.string() }),
})
