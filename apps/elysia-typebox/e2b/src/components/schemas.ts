import { t } from 'elysia'

export const TelemetryTeamNameSchema = t.Object({
  name: t.String(),
  clusterId: t.Optional(t.String({ format: 'uuid' })),
})

export const TelemetryClusterNameSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  name: t.String(),
  clientId: t.Optional(t.String()),
})

export const TelemetryNamesSchema = t.Object({
  teams: t.Record(t.String(), TelemetryTeamNameSchema),
  clusters: t.Array(TelemetryClusterNameSchema),
})

export const RigSchema = t.Object(
  {
    id: t.String({ description: 'Rig identifier (e.g. "default")' }),
    provider: t.String({ description: 'Cloud provider backing the rig ("aws" or "gcp")' }),
    resourceID: t.String({
      description:
        'Canonical cloud resource ID of the scaling group backing the rig (ARN on AWS, self-link on GCP)',
    }),
    capacityDesired: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Desired number of instances in the rig',
    }),
    capacityMin: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Minimum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
      }),
    ),
    capacityMax: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Maximum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
      }),
    ),
    capacityCurrent: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of instances currently attached to the rig',
    }),
  },
  { description: 'An orchestrator node pool backed by one cloud scaling group' },
)

export const RigCapacityChangeSchema = t.Object(
  {
    desired: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Absolute desired number of instances in the rig',
    }),
  },
  { description: "Desired capacity to set on the rig's scaling group" },
)

export const RigInstanceSchema = t.Object(
  {
    id: t.String({
      description:
        'Provider instance ID (EC2 instance ID on AWS, instance name on GCP), also the node ID the orchestrator reports',
    }),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the provider created the instance. Omitted while the instance is transitioning.',
      }),
    ),
    transitioning: t.Boolean({
      description:
        'The provider is creating, deleting, recreating or otherwise mutating the instance',
    }),
    terminating: t.Boolean({
      description: 'The instance is on its way out of the group and can never become healthy again',
    }),
  },
  { description: "An instance attached to a rig's scaling group" },
)

export const RigErrorSchema = t.Object(
  {
    timestamp: t.Date({ description: 'When the error occurred' }),
    code: t.String({
      description: 'Provider-specific error code (e.g. ZONE_RESOURCE_POOL_EXHAUSTED, Failed)',
    }),
    message: t.String({ description: 'Human-readable error message' }),
    instance: t.Optional(t.String({ description: 'Instance the error relates to, if any' })),
    action: t.Optional(
      t.String({ description: 'Action being performed when the error occurred (e.g. CREATING)' }),
    ),
  },
  {
    description:
      "Scaling error on the rig's scaling group, e.g. a failed instance creation due to resource exhaustion\n",
  },
)

export const TeamUserSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Identifier of the user' }),
  email: t.Union([
    t.String({ description: 'Email of the user', default: null, deprecated: true }),
    t.Null(),
  ]),
})

export const TemplateUpdateRequestSchema = t.Object({
  public: t.Optional(
    t.Boolean({ description: 'Whether the template is public or only accessible by the team' }),
  ),
})

export const TemplateUpdateResponseSchema = t.Object({
  names: t.Array(t.String(), {
    description: 'Names of the template (namespace/alias format when namespaced)',
  }),
})

export const CPUCountSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  description: 'CPU cores for the sandbox',
})

export const MemoryMBSchema = t.Integer({
  format: 'int32',
  minimum: 128,
  maximum: 2147483647,
  description: 'Memory for the sandbox in MiB',
})

export const DiskSizeMBSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  description: 'Disk size for the sandbox in MiB',
})

export const MinFreeDiskMbSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  description:
    "Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum.",
})

export const EnvdVersionSchema = t.String({
  description: 'Version of the envd running in the sandbox',
})

export const SandboxMetadataSchema = t.Record(
  t.String(),
  t.String({ description: 'Metadata of the sandbox' }),
)

export const SandboxStateSchema = t.UnionEnum(['running', 'paused'], {
  description: 'State of the sandbox',
  default: undefined,
})

export const OrderDirectionSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'Sort direction',
  default: 'desc',
})

export const SnapshotInfoSchema = t.Object({
  snapshotID: t.String({
    description:
      'Identifier of the snapshot template including the tag. Uses namespace/alias when a name was provided (e.g. team-slug/my-snapshot:default), otherwise falls back to the raw template ID (e.g. abc123:default).',
  }),
  names: t.Array(t.String(), {
    description:
      'Full names of the snapshot template including team namespace and tag (e.g. team-slug/my-snapshot:v2)',
  }),
})

export const EnvVarsSchema = t.Record(
  t.String(),
  t.String({ description: 'Environment variables for the sandbox' }),
)

export const McpSchema = t.Union([
  t.Record(t.String(), t.Unknown(), { description: 'MCP configuration for the sandbox' }),
  t.Null(),
])

export const SandboxEgressProxyTLSConfigSchema = t.Union([
  t.Object(
    {
      enabled: t.Boolean({
        description:
          'Connect to the proxy over TLS. When false, no other field in this object may be set.',
      }),
      serverName: t.Optional(
        t.String({
          maxLength: 253,
          description:
            'Name to verify the proxy certificate against, and to send as SNI. Defaults to the host part of address. Set this only when the certificate does not match the address the proxy is reached at.',
        }),
      ),
      caCert: t.Optional(
        t.String({
          maxLength: 8192,
          description:
            'One or more PEM-encoded certificates to verify the proxy against, for a proxy fronted by a private CA. These replace the system trust store, which is what is used when this is omitted. The system trust store depends on the host the orchestrator runs on, so set this to get the same verification everywhere.',
        }),
      ),
    },
    {
      description:
        'TLS for the connection to the SOCKS5 proxy. The SOCKS5 negotiation and the tunneled traffic both run inside the TLS session, so the proxy credentials are not sent in the clear. This secures only the hop to the proxy; what the proxy does onward is its own concern. A half-close from the sandbox reaches the proxy as a TLS close_notify, not a TCP FIN, and a proxy that treats close_notify as a full close cuts the reply short.',
    },
  ),
  t.Null(),
])

export const SandboxEgressProxyConfigSchema = t.Union([
  t.Object(
    {
      address: t.String({
        description: 'SOCKS5 proxy address in host:port format (e.g. "proxy.example.com:1080").',
      }),
      username: t.Optional(
        t.String({
          maxLength: 255,
          description: 'Optional SOCKS5 username (RFC 1929), max 255 bytes.',
        }),
      ),
      password: t.Optional(
        t.String({
          maxLength: 255,
          description: 'Optional SOCKS5 password (RFC 1929), max 255 bytes.',
        }),
      ),
      tls: t.Optional(SandboxEgressProxyTLSConfigSchema),
    },
    {
      description:
        'SOCKS5 proxy for sandbox egress. Outbound TCP is tunneled through the proxy after allow/deny filtering; the sandbox is unaware. Domain-matched flows use remote DNS (ATYP=domain).',
    },
  ),
  t.Null(),
])

export const SandboxNetworkTransformSchema = t.Object(
  {
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'HTTP headers to inject or override in matching requests. An existing header with the same name is replaced. Values are plain strings; secret resolution happens client-side before sending to the API.\n',
      }),
    ),
  },
  { description: 'Transformations applied to matching egress requests before forwarding.' },
)

export const SandboxNetworkRuleSchema = t.Object(
  { transform: t.Optional(SandboxNetworkTransformSchema) },
  { description: 'Transform rule applied to egress requests matching a domain pattern.' },
)

export const SandboxNetworkConfigSchema = t.Object({
  allowPublicTraffic: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Whether sandbox URLs accept traffic without the sandbox's traffic access token. When omitted or null on create, the project's default applies, which is true unless the project changed it.",
      }),
      t.Null(),
    ]),
  ),
  exposeLocalhostPorts: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Whether services listening only on loopback (127.0.0.1, localhost, ::1) inside the sandbox are reachable through sandbox URLs. Services listening on all interfaces are reachable either way. When omitted or null on create, the project's default applies, which is true unless the project changed it. A sandbox keeps the value it was created with through pause and resume. Setting it to false needs a template built with a recent envd: for an older template the create is refused until the template is rebuilt, and a project default of false does not apply, so its sandboxes keep exposing them.",
      }),
      t.Null(),
    ]),
  ),
  allowOut: t.Optional(
    t.Array(t.String(), {
      description:
        'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
    }),
  ),
  denyOut: t.Optional(
    t.Array(t.String(), {
      description:
        'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
    }),
  ),
  dnsServers: t.Optional(
    t.Array(t.String(), {
      maxItems: 10,
      description:
        "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to allow the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
    }),
  ),
  egressProxy: t.Optional(SandboxEgressProxyConfigSchema),
  maskRequestHost: t.Optional(
    t.String({ description: 'Specify host mask which will be used for all sandbox requests' }),
  ),
  httpsPorts: t.Optional(
    t.Array(t.Integer({ format: 'uint32', minimum: 1, maximum: 65535 }), {
      maxItems: 128,
      uniqueItems: true,
      description:
        'Sandbox ports that serve HTTPS rather than plaintext HTTP. Affects how the proxy reaches the service inside the sandbox; the public URL is HTTPS either way. Certificates are not verified, so self-signed ones work. The envd port (49983) cannot be listed.',
    }),
  ),
  rules: t.Optional(
    t.Record(t.String(), t.Array(SandboxNetworkRuleSchema), {
      description:
        'Per-domain transform rules applied to matching outbound HTTPS requests. Keys may be exact DNS names (for example, "api.example.com") or a leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
    }),
  ),
})

export const SandboxNetworkUpdateConfigSchema = t.Object(
  {
    allowOut: t.Optional(
      t.Array(t.String(), {
        description:
          'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
      }),
    ),
    denyOut: t.Optional(
      t.Array(t.String(), {
        description:
          'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
      }),
    ),
    dnsServers: t.Optional(
      t.Array(t.String(), {
        maxItems: 10,
        description:
          "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to reset to the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
      }),
    ),
    egressProxy: t.Optional(SandboxEgressProxyConfigSchema),
    rules: t.Optional(
      t.Record(t.String(), t.Array(SandboxNetworkRuleSchema), {
        description:
          'Per-domain transform rules applied to matching outbound HTTPS requests. Replaces all existing rules when provided. Keys may be exact DNS names or a single leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
      }),
    ),
    allow_internet_access: t.Optional(
      t.Boolean({
        description:
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
      }),
    ),
  },
  {
    description:
      'Network configuration update for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting a field clears it.',
  },
)

export const SandboxAutoResumeEnabledSchema = t.Boolean({
  description: 'Auto-resume enabled flag for paused sandboxes. Default false.',
  default: false,
})

export const SandboxAutoResumeConfigSchema = t.Object(
  { enabled: SandboxAutoResumeEnabledSchema },
  { description: 'Auto-resume configuration for paused sandboxes.' },
)

export const SandboxPausedRetentionSecondsSchema = t.Union([
  t.Integer({
    format: 'int64',
    minimum: 3600,
    maximum: 3153600000,
    description:
      'Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically.',
  }),
  t.Null(),
])

export const SandboxOnTimeoutSchema = t.UnionEnum(['kill', 'pause'], {
  description: 'Action taken when the sandbox times out.',
  default: undefined,
})

export const SandboxLifecycleSchema = t.Object(
  {
    autoResume: t.Boolean({ description: 'Whether the sandbox can auto-resume.' }),
    onTimeout: SandboxOnTimeoutSchema,
  },
  { description: 'Sandbox lifecycle policy returned by sandbox info.' },
)

export const EnvdUnresponsiveAtPauseSchema = t.Boolean({
  description:
    'True when the snapshot a paused sandbox would resume from was taken while the sandbox guest agent was not responding. A plain resume of it is refused with 409 and error_code sandbox_snapshot_guest_agent_unresponsive, because restoring that memory would bring the unresponsive agent back; resume it without memory (`memory: false`), which cold-boots the sandbox from its disk. Omitted for a running sandbox and for a snapshot whose agent answered.',
})

export const SandboxPauseModeSchema = t.UnionEnum(['full', 'filesystem'], {
  description:
    "What the sandbox's latest pause saved. `full` saved the filesystem and the memory, and resuming restores the sandbox where it left off. `filesystem` saved only the filesystem, and resuming reboots the sandbox from disk. Returned for a paused sandbox once its pause has finished, and omitted while it is still pausing.",
  default: undefined,
})

export const SandboxLogSchema = t.Object(
  {
    timestamp: t.Date({ description: 'Timestamp of the log entry' }),
    line: t.String({ description: 'Log line content' }),
  },
  { description: 'Log entry with timestamp and line' },
)

export const LogLevelSchema = t.UnionEnum(['debug', 'info', 'warn', 'error'], {
  description: 'State of the sandbox',
  default: undefined,
})

export const SandboxLogEntrySchema = t.Object({
  timestamp: t.Date({ description: 'Timestamp of the log entry' }),
  message: t.String({ description: 'Log message content' }),
  level: LogLevelSchema,
  fields: t.Record(t.String(), t.String()),
})

export const SandboxLogsSchema = t.Object({
  logs: t.Array(SandboxLogSchema, { description: 'Logs of the sandbox' }),
  logEntries: t.Array(SandboxLogEntrySchema, { description: 'Structured logs of the sandbox' }),
})

export const SandboxLogsV2ResponseSchema = t.Object({
  logs: t.Array(SandboxLogEntrySchema, { description: 'Sandbox logs structured', default: [] }),
})

export const SandboxMetricSchema = t.Object(
  {
    timestamp: t.Date({ description: 'Timestamp of the metric entry', deprecated: true }),
    timestampUnix: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Timestamp of the metric entry in Unix time (seconds since epoch)',
    }),
    cpuCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of CPU cores',
    }),
    cpuUsedPct: t.Number({ format: 'float', description: 'CPU usage percentage' }),
    memUsed: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Memory used in bytes',
    }),
    memTotal: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total memory in bytes',
    }),
    memCache: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Cached memory (page cache) in bytes',
    }),
    diskUsed: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Disk used in bytes',
    }),
    diskTotal: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total disk space in bytes',
    }),
  },
  { description: 'Metric entry with timestamp and line' },
)

export const SandboxVolumeMountSchema = t.Object({
  name: t.String({ description: 'Name of the volume' }),
  path: t.String({ description: 'Path of the volume' }),
})

export const SandboxSchema = t.Object({
  templateID: t.String({
    description: 'Identifier of the template from which is the sandbox created',
  }),
  sandboxID: t.String({ description: 'Identifier of the sandbox' }),
  alias: t.Optional(t.String({ description: 'Alias of the template' })),
  clientID: t.String({ description: 'Identifier of the client', deprecated: true }),
  envdVersion: EnvdVersionSchema,
  envdAccessToken: t.Optional(
    t.String({ description: 'Access token used for envd communication' }),
  ),
  trafficAccessToken: t.Optional(
    t.Union([
      t.String({ description: 'Token required for accessing sandbox via proxy.' }),
      t.Null(),
    ]),
  ),
  domain: t.Optional(
    t.Union([
      t.String({ description: 'Base domain where the sandbox traffic is accessible' }),
      t.Null(),
    ]),
  ),
  cpuCount: t.Optional(CPUCountSchema),
  memoryMB: t.Optional(MemoryMBSchema),
})

export const SandboxDetailSchema = t.Object({
  templateID: t.String({
    description: 'Identifier of the template from which is the sandbox created',
  }),
  alias: t.Optional(t.String({ description: 'Alias of the template' })),
  sandboxID: t.String({ description: 'Identifier of the sandbox' }),
  clientID: t.String({ description: 'Identifier of the client', deprecated: true }),
  startedAt: t.Date({ description: 'Time when the sandbox was started' }),
  endAt: t.Date({ description: 'Time when the sandbox will expire' }),
  envdVersion: EnvdVersionSchema,
  envdUnresponsiveAtPause: t.Optional(EnvdUnresponsiveAtPauseSchema),
  envdAccessToken: t.Optional(
    t.String({ description: 'Access token used for envd communication' }),
  ),
  allowInternetAccess: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether internet access was explicitly enabled or disabled for the sandbox. Null means it was not explicitly set.',
      }),
      t.Null(),
    ]),
  ),
  domain: t.Optional(
    t.Union([
      t.String({ description: 'Base domain where the sandbox traffic is accessible' }),
      t.Null(),
    ]),
  ),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  metadata: t.Optional(SandboxMetadataSchema),
  state: SandboxStateSchema,
  network: t.Optional(SandboxNetworkConfigSchema),
  lifecycle: t.Optional(SandboxLifecycleSchema),
  pauseMode: t.Optional(SandboxPauseModeSchema),
  pausedRetentionSeconds: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
    }),
    t.Null(),
  ]),
  expiresAt: t.Union([
    t.Date({
      description:
        'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
    }),
    t.Null(),
  ]),
  volumeMounts: t.Optional(t.Array(SandboxVolumeMountSchema)),
})

export const SandboxRecordSchema = t.Object({
  templateID: t.String({
    description: 'Identifier of the template from which is the sandbox created',
  }),
  alias: t.Optional(t.String({ description: 'Alias of the template' })),
  sandboxID: t.String({ description: 'Identifier of the sandbox' }),
  startedAt: t.Date({ description: 'Time when the sandbox was started' }),
  stoppedAt: t.Optional(
    t.Union([t.Date({ description: 'Time when the sandbox was stopped' }), t.Null()]),
  ),
  domain: t.Optional(
    t.Union([
      t.String({ description: 'Base domain where the sandbox traffic is accessible' }),
      t.Null(),
    ]),
  ),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  retentionExpired: t.Boolean({
    description:
      'Whether the sandbox ended more than the fixed retention window ago, so its monitoring and logs data is no longer available',
  }),
  eventsRetentionExpired: t.Boolean({
    description:
      "Whether the sandbox ended more than the team's events retention window ago, so its events data is no longer available",
  }),
})

export const ListedSandboxSchema = t.Object({
  templateID: t.String({
    description: 'Identifier of the template from which is the sandbox created',
  }),
  alias: t.Optional(t.String({ description: 'Alias of the template' })),
  sandboxID: t.String({ description: 'Identifier of the sandbox' }),
  clientID: t.String({ description: 'Identifier of the client', deprecated: true }),
  startedAt: t.Date({ description: 'Time when the sandbox was started' }),
  endAt: t.Date({ description: 'Time when the sandbox will expire' }),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  metadata: t.Optional(SandboxMetadataSchema),
  state: SandboxStateSchema,
  envdVersion: EnvdVersionSchema,
  envdUnresponsiveAtPause: t.Optional(EnvdUnresponsiveAtPauseSchema),
  pausedRetentionSeconds: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
    }),
    t.Null(),
  ]),
  expiresAt: t.Union([
    t.Date({
      description:
        'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
    }),
    t.Null(),
  ]),
  volumeMounts: t.Optional(t.Array(SandboxVolumeMountSchema)),
})

export const SandboxesWithMetricsSchema = t.Object({
  sandboxes: t.Record(t.String(), SandboxMetricSchema),
})

export const SandboxIamTokenSchema = t.Object({
  audience: t.String({
    description: 'Audience of the workload token, stored exactly as provided.',
  }),
  tokenType: t.String({ description: 'Workload token type.' }),
})

export const SandboxIamTokensSchema = t.Record(t.String(), SandboxIamTokenSchema, {
  description: 'Named workload-token definitions, keyed by a caller-chosen token name.',
})

export const SandboxIamSchema = t.Object(
  { tokens: t.Optional(SandboxIamTokensSchema) },
  {
    description:
      'Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.',
  },
)

export const NewSandboxSchema = t.Object({
  templateID: t.String({ description: 'Identifier of the required template' }),
  timeout: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Time to live for the sandbox in seconds.',
      default: 15,
    }),
  ),
  cpuCount: t.Optional(CPUCountSchema),
  memoryMB: t.Optional(MemoryMBSchema),
  autoPause: t.Optional(
    t.Boolean({
      description: 'Automatically pauses the sandbox after the timeout',
      default: false,
    }),
  ),
  autoPauseMemory: t.Optional(
    t.Boolean({
      description:
        'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
      default: true,
    }),
  ),
  autoResume: t.Optional(SandboxAutoResumeConfigSchema),
  secure: t.Optional(
    t.Boolean({
      description:
        "Ignored. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
      deprecated: true,
    }),
  ),
  allow_internet_access: t.Optional(
    t.Boolean({
      description:
        'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
    }),
  ),
  network: t.Optional(SandboxNetworkConfigSchema),
  metadata: t.Optional(SandboxMetadataSchema),
  envVars: t.Optional(EnvVarsSchema),
  mcp: t.Optional(McpSchema),
  iam: t.Optional(SandboxIamSchema),
  volumeMounts: t.Optional(t.Array(SandboxVolumeMountSchema)),
})

export const NewSandboxV2Schema = t.Object(
  {
    templateID: t.String({ description: 'Identifier of the required template' }),
    timeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description: 'Time to live for the sandbox in seconds.',
        default: 300,
      }),
    ),
    cpuCount: t.Optional(CPUCountSchema),
    memoryMB: t.Optional(MemoryMBSchema),
    autoPause: t.Optional(
      t.Boolean({
        description: 'Automatically pauses the sandbox after the timeout',
        default: false,
      }),
    ),
    autoPauseMemory: t.Optional(
      t.Boolean({
        description:
          'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
        default: true,
      }),
    ),
    autoResume: t.Optional(SandboxAutoResumeConfigSchema),
    pausedRetentionSeconds: t.Optional(SandboxPausedRetentionSecondsSchema),
    allow_internet_access: t.Optional(
      t.Boolean({
        description:
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
      }),
    ),
    network: t.Optional(SandboxNetworkConfigSchema),
    metadata: t.Optional(SandboxMetadataSchema),
    envVars: t.Optional(EnvVarsSchema),
    mcp: t.Optional(McpSchema),
    iam: t.Optional(SandboxIamSchema),
    volumeMounts: t.Optional(t.Array(SandboxVolumeMountSchema)),
  },
  {
    description:
      "Sandbox creation request. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
  },
)

export const ResumedSandboxSchema = t.Object({
  timeout: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Time to live for the sandbox in seconds.',
      default: 15,
    }),
  ),
  cpuCount: t.Optional(CPUCountSchema),
  memoryMB: t.Optional(MemoryMBSchema),
  autoPause: t.Optional(
    t.Boolean({
      description: 'Automatically pauses the sandbox after the timeout',
      deprecated: true,
    }),
  ),
  memory: t.Optional(
    t.Boolean({
      description:
        'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    }),
  ),
})

export const ConnectSandboxSchema = t.Object({
  timeout: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    description: 'Timeout in seconds from the current time after which the sandbox should expire',
  }),
  memory: t.Optional(
    t.Boolean({
      description:
        'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    }),
  ),
})

export const ConnectSandboxV2Schema = t.Object({
  timeout: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      description: 'Timeout in seconds from the current time after which the sandbox should expire',
      default: 300,
    }),
  ),
  memory: t.Optional(
    t.Boolean({
      description:
        'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    }),
  ),
  memoryMB: t.Optional(MemoryMBSchema),
  cpuCount: t.Optional(CPUCountSchema),
})

export const SandboxPausedRetentionRequestSchema = t.Object({
  pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema,
})

export const SandboxTimeoutRequestSchema = t.Object({
  timeout: t.Integer({
    format: 'int32',
    minimum: 0,
    maximum: 2147483647,
    description: 'Timeout in seconds from the current time after which the sandbox should expire',
  }),
})

export const SandboxRefreshRequestSchema = t.Object({
  duration: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 3600,
      description: 'Duration for which the sandbox should be kept alive in seconds',
    }),
  ),
})

export const SandboxSnapshotRequestSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
    }),
  ),
  memory: t.Optional(
    t.Boolean({
      description:
        "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
    }),
  ),
})

export const SandboxPauseRequestSchema = t.Object({
  memory: t.Optional(
    t.Boolean({
      description:
        'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
      default: true,
    }),
  ),
  requireHealthyGuest: t.Optional(
    t.Boolean({
      description:
        'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
      default: false,
    }),
  ),
})

export const SandboxForkRequestSchema = t.Object({
  timeout: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Time to live for the new forked sandboxes in seconds.',
      default: 15,
    }),
  ),
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 100,
      description:
        'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
      default: 1,
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Error code',
  }),
  error_code: t.Optional(
    t.String({
      description:
        'Machine-readable semantic error code. Not a closed set; initial values: sandbox_capacity_unavailable, sandbox_placement_timeout, sandbox_no_compatible_node, sandbox_create_failed (a node could not create the sandbox this time; retry), sandbox_create_refused (a node refused the sandbox for a reason no retry changes, such as a vcpu count out of bounds in the stored build; a server error, since no request field reaches that check), internal_server_error, secret_limit_reached, idempotency_request_mismatch, idempotency_in_progress, idempotency_outcome_unknown, sandbox_snapshot_guest_agent_unresponsive (a plain resume of a snapshot taken while the sandbox guest agent was not responding; resume it with memory: false).',
    }),
  ),
  message: t.String({ description: 'Error' }),
})

export const SandboxForkResultSchema = t.Object(
  { sandbox: t.Optional(SandboxSchema), error: t.Optional(ErrorSchema) },
  {
    description:
      'Result of one requested fork. Exactly one of sandbox or error is set: sandbox when the fork started successfully, error when it failed to start.',
  },
)

export const TeamMetricSchema = t.Object(
  {
    timestamp: t.Date({ description: 'Timestamp of the metric entry', deprecated: true }),
    timestampUnix: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Timestamp of the metric entry in Unix time (seconds since epoch)',
    }),
    concurrentSandboxes: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of concurrent sandboxes for the team',
    }),
    sandboxStartRate: t.Number({
      format: 'float',
      description: 'Number of sandboxes started per second',
    }),
  },
  { description: 'Team metric with timestamp' },
)

export const MaxTeamMetricSchema = t.Object(
  {
    timestamp: t.Date({ description: 'Timestamp of the metric entry', deprecated: true }),
    timestampUnix: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Timestamp of the metric entry in Unix time (seconds since epoch)',
    }),
    value: t.Number({
      description: 'The maximum value of the requested metric in the given interval',
    }),
  },
  { description: 'Team metric with timestamp' },
)

export const TeamStatusResponseSchema = t.Object({
  isBanned: t.Boolean({ description: 'Whether the team is banned' }),
  isBlocked: t.Boolean({ description: 'Whether the team is blocked' }),
  blockedReason: t.Union([
    t.String({ description: 'Why the team is blocked, if a reason was recorded' }),
    t.Null(),
  ]),
})

export const TeamLimitsSchema = t.Object(
  {
    maxLengthHours: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum sandbox lifetime, in hours',
    }),
    concurrentSandboxes: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum number of sandboxes running at once',
    }),
    concurrentTemplateBuilds: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum number of template builds running at once',
    }),
    maxVcpu: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum vCPUs per sandbox',
    }),
    maxRamMb: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum memory per sandbox, in MiB',
    }),
    diskMb: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Disk size per sandbox, in MiB',
    }),
    eventsTtlDays: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of days sandbox events are kept',
    }),
    defaultFreeDiskSizeMb: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Free disk space a template build gets when it requests none, in MiB',
    }),
    maxFreeDiskSizeMb: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum free disk space a template build may request, in MiB',
    }),
    apiTeamRpsList: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Requests per second the team may make to list endpoints',
    }),
    apiTeamRpsDelete: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Requests per second the team may make to delete endpoints',
    }),
    maxSecrets: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum number of secrets the team may store',
    }),
  },
  { description: "The team's effective resource limits" },
)

export const TeamLimitsResponseSchema = t.Object({ limits: TeamLimitsSchema })

export const ClusterTeamListItemSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  email: t.String(),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  slug: t.Optional(t.Union([t.String(), t.Null()])),
  isBanned: t.Boolean(),
  createdAt: t.Date(),
})

export const ClusterTeamCountSchema = t.Object({
  clusterId: t.String({ format: 'uuid' }),
  teamCount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of live teams assigned to the cluster',
  }),
})

export const ClusterTeamCountListSchema = t.Object({ items: t.Array(ClusterTeamCountSchema) })

export const ClusterTeamListResponseSchema = t.Object({
  items: t.Array(ClusterTeamListItemSchema),
  total: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of teams assigned to the cluster, ignoring limit and offset',
  }),
})

export const AdminSandboxKillResultSchema = t.Object({
  killedCount: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of sandboxes successfully killed',
  }),
  failedCount: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of sandboxes that failed to kill',
  }),
})

export const AdminSandboxStateSchema = t.UnionEnum(['running', 'paused', 'killed'], {
  description: "State after the sandbox's latest create, resume, pause or kill event",
  default: undefined,
})

export const AdminSandboxSchema = t.Object({
  sandboxID: t.String({ description: 'Identifier of the sandbox' }),
  teamID: t.String({ format: 'uuid', description: 'Identifier of the team that owns the sandbox' }),
  state: AdminSandboxStateSchema,
})

export const AdminSandboxBuildStatusGroupSchema = t.UnionEnum(
  ['pending', 'in_progress', 'ready', 'failed'],
  {
    description:
      'Coarse build state derived from the build status: pending (pending,\nwaiting), in_progress (in_progress, building, snapshotting), ready\n(ready, uploaded, success) or failed (any other status)\n',
    default: undefined,
  },
)

export const AdminSandboxBuildSchema = t.Object(
  {
    buildID: t.String({ format: 'uuid', description: 'Identifier of the build' }),
    templateID: t.String({
      description: 'Identifier of the snapshot template the build is assigned to',
    }),
    tag: t.String({ description: 'Tag the build is assigned under' }),
    status: t.String({ description: 'Same value as statusGroup', deprecated: true }),
    statusGroup: AdminSandboxBuildStatusGroupSchema,
    clusterNodeID: t.Union([
      t.String({ description: 'Node that produced the build, null when it was not recorded' }),
      t.Null(),
    ]),
    assignedAt: t.Date({
      description: 'When the build was assigned to the template under this tag',
    }),
    isCurrent: t.Boolean({
      description:
        "Whether this build is the template's newest ready assignment under\nthe tag, the build a resume uses, regardless of the status filter\n",
    }),
    restorable: t.Boolean({
      description:
        'Whether the restore route would accept this build: it is ready,\nassigned under the default tag, not the current build, and its\nsnapshot template is not deleted\n',
    }),
  },
  { description: "A build assigned to a sandbox's snapshot template under a tag" },
)

export const AdminSandboxBuildListSchema = t.Object({
  items: t.Array(AdminSandboxBuildSchema),
  total: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Number of assignments matching the tag and status filter, ignoring limit and offset',
  }),
  snapshotTemplateID: t.Union([
    t.String({
      description:
        "Identifier of the template that holds the sandbox's snapshot, null\nwhen the sandbox has no snapshot\n",
    }),
    t.Null(),
  ]),
})

export const AdminSandboxBuildRestoreRequestSchema = t.Object({
  buildID: t.String({
    format: 'uuid',
    description:
      "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
  }),
})

export const AdminSandboxBuildRestoreResultSchema = t.Object({
  sandboxID: t.String({ description: 'Identifier of the sandbox' }),
  templateID: t.String({
    description: 'Identifier of the snapshot template that received the assignment',
  }),
  buildID: t.String({
    format: 'uuid',
    description: "Build that is now the template's current default build",
  }),
  assignedAt: t.Date({ description: 'When the new assignment was written' }),
  previousBuildID: t.Union([
    t.String({
      format: 'uuid',
      description: 'Build that was current before the restore, null when there was none',
    }),
    t.Null(),
  ]),
})

export const AdminSandboxOverviewTeamSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Identifier of the team' }),
    name: t.Union([t.String({ description: 'Name of the team' }), t.Null()]),
    email: t.Union([t.String({ description: 'Contact email of the team' }), t.Null()]),
  },
  { description: 'The team the sandbox belongs to' },
)

export const AdminSandboxPauseKindSchema = t.UnionEnum(['memory', 'filesystem'], {
  description:
    'What a pause kept: memory is a full snapshot that resumes where the\nsandbox left off, filesystem keeps only the root filesystem and boots\nit again on resume\n',
  default: undefined,
})

export const AdminSandboxLastPauseSchema = t.Object(
  {
    kind: AdminSandboxPauseKindSchema,
    autoPause: t.Boolean({
      description:
        'Whether the sandbox pauses instead of being killed on timeout, as of the most recent pause',
    }),
    autoPauseKind: AdminSandboxPauseKindSchema,
  },
  {
    description:
      'The snapshot as the most recent pause left it. A resume can change\nwhether the sandbox auto-pauses without rewriting it, and restoring an\nolder build does not change it.\n',
  },
)

export const AdminSandboxOverviewBuildSchema = t.Object(
  {
    buildId: t.String({ format: 'uuid', description: 'Identifier of the build' }),
    templateId: t.String({
      description: 'Identifier of the snapshot template the build is assigned to',
    }),
    tag: t.String({ description: 'Tag the build is assigned under' }),
    status: t.String({ description: 'Same value as statusGroup', deprecated: true }),
    statusGroup: t.Union([AdminSandboxBuildStatusGroupSchema, t.Null()]),
    clusterNodeId: t.Union([
      t.String({ description: 'Node that produced the build, null when it was not recorded' }),
      t.Null(),
    ]),
    assignedAt: t.Date({
      description: 'When the build was assigned to the template under the tag',
    }),
    isCurrent: t.Boolean({
      description: 'Always true, the newest assignment is the one the template resolves to',
    }),
    restorable: t.Boolean({
      description: 'Always false, the newest assignment is already current',
    }),
  },
  { description: "The newest default-tag build assignment of a sandbox's snapshot template" },
)

export const AdminSandboxOverviewSchema = t.Object(
  {
    sandboxId: t.String({ description: 'Identifier of the sandbox' }),
    team: AdminSandboxOverviewTeamSchema,
    snapshotTemplateId: t.Union([
      t.String({
        description:
          "Template that holds the sandbox's snapshot, null when the sandbox has no snapshot",
      }),
      t.Null(),
    ]),
    lastPause: t.Union([AdminSandboxLastPauseSchema, t.Null()]),
    latestBuild: t.Union([AdminSandboxOverviewBuildSchema, t.Null()]),
    buildCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of default-tag build assignments of the snapshot template',
    }),
  },
  {
    description:
      'Who owns a sandbox and what its snapshot holds, read from the database:\nthe team, the snapshot template and its most recent pause, and the\nnewest default-tag build assignment of that template\n',
  },
)

export const AdminTeamRunningSandboxCountsSchema = t.Record(
  t.String(),
  t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  {
    description:
      'Cached live sandbox index count keyed by team ID. Counts may briefly\ninclude sandboxes transitioning out of running; teams without indexed\nsandboxes are omitted.\n',
  },
)

export const AdminBuildCancelResultSchema = t.Object({
  cancelledCount: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of builds successfully cancelled',
  }),
  failedCount: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of builds that failed to cancel',
  }),
})

export const AdminTeamListSortFieldSchema = t.UnionEnum(
  ['name', 'email', 'createdAt', 'runningSandboxes'],
  {
    description:
      'Column to order by, with newer teams first among equal values. Omit it\nto list the newest teams first.\n',
    default: undefined,
  },
)

export const AdminTeamListRequestSchema = t.Object({
  projectIds: t.Optional(
    t.Array(t.String({ format: 'uuid' }), {
      description:
        'Only list these teams. An empty list matches no team; omit it to list every team.',
    }),
  ),
  search: t.Optional(
    t.String({
      description:
        'A team ID, as a UUID or public project ID, matches that team exactly. Any other text matches a substring of the email, name or slug, ignoring case.',
    }),
  ),
  hideBanned: t.Optional(t.Boolean({ description: 'Leave out banned teams', default: false })),
  hideBlocked: t.Optional(t.Boolean({ description: 'Leave out blocked teams', default: false })),
  createdAfter: t.Optional(
    t.Date({ description: 'Only list teams created at or after this time' }),
  ),
  createdBefore: t.Optional(
    t.Date({ description: 'Only list teams created at or before this time' }),
  ),
  sortBy: t.Optional(AdminTeamListSortFieldSchema),
  sortOrder: t.Optional(OrderDirectionSchema),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of teams to return',
      default: 50,
    }),
  ),
  offset: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Number of matching teams to skip',
      default: 0,
    }),
  ),
})

export const AdminTeamListItemSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  email: t.String(),
  name: t.String(),
  isBanned: t.Boolean(),
  isBlocked: t.Boolean(),
  createdAt: t.Date(),
  memberCount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of users in the team',
  }),
  runningSandboxCount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Running sandboxes from the same cached snapshot as `GET /admin/sandboxes/running-counts`. Present only when the list is sorted by `runningSandboxes`.',
    }),
  ),
})

export const AdminTeamListSchema = t.Object({
  items: t.Array(AdminTeamListItemSchema),
  total: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of teams matching the filters, ignoring limit and offset',
  }),
})

export const AdminTeamSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  email: t.String(),
  name: t.String(),
  slug: t.String(),
  createdAt: t.Date(),
  isBlocked: t.Boolean(),
  isBanned: t.Boolean(),
  blockedReason: t.Optional(t.Union([t.String(), t.Null()])),
  sandboxSchedulingLabels: t.Array(t.String()),
  clusterId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  clusterName: t.Optional(t.Union([t.String(), t.Null()])),
})

export const AdminTeamSchedulingLabelsSchema = t.Object({
  labels: t.Array(
    t.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', minLength: 1, maxLength: 63 }),
    {
      maxItems: 20,
      description: "The team's full set of labels. A request's labels replace the current ones.",
    },
  ),
})

export const AdminTeamBanResultSchema = t.Object(
  {
    teamID: t.String({ format: 'uuid' }),
    sandboxesKilled: t.Integer({
      maximum: 9007199254740991,
      description: "Number of the team's sandboxes killed",
    }),
    sandboxesFailedToKill: t.Integer({
      maximum: 9007199254740991,
      description: "Number of the team's sandboxes that failed to kill",
    }),
    sandboxKillError: t.Optional(
      t.String({
        description:
          'Set when the kill step failed or ran out of time; the counts cover what it did until then.',
      }),
    ),
    buildsCancelled: t.Integer({
      maximum: 9007199254740991,
      description: "Number of the team's builds cancelled",
    }),
    buildsFailedToCancel: t.Integer({
      maximum: 9007199254740991,
      description: "Number of the team's builds that failed to cancel",
    }),
    buildCancelError: t.Optional(
      t.String({
        description:
          'Set when the cancel step failed or ran out of time; the counts cover what it did until then.',
      }),
    ),
  },
  {
    description:
      "The outcome of banning one team. The ban is stored before the team's\nsandboxes are killed and its builds cancelled, so it holds even when\neither step fails.\n",
  },
)

export const AdminTeamsBanRequestSchema = t.Object({
  teamIDs: t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 100, uniqueItems: true }),
})

export const AdminTeamBanFailureSchema = t.Object({
  teamID: t.String({ format: 'uuid' }),
  error: t.String(),
})

export const AdminTeamsBanResultSchema = t.Object({
  banned: t.Array(AdminTeamBanResultSchema, {
    description:
      'Teams whose ban is stored, with the outcome of killing their sandboxes and cancelling their builds',
  }),
  notFound: t.Array(t.String({ format: 'uuid' }), {
    description: 'Requested teams that do not exist',
  }),
  failed: t.Array(AdminTeamBanFailureSchema, {
    description:
      'Teams whose ban could not be stored or put into force; retrying repeats every step',
  }),
})

export const AdminTemplateTeamSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Identifier of the team that owns the template' }),
  name: t.String({ description: 'Name of the team' }),
  email: t.String({ description: 'Contact email of the team' }),
})

export const AdminTemplateAliasSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Identifier of the alias' }),
  templateID: t.String({ description: 'Identifier of the template the alias resolves to' }),
  alias: t.String({ description: 'The alias' }),
  namespace: t.Union([
    t.String({
      description: 'Namespace of the alias, or null for an alias that resolves for every team',
    }),
    t.Null(),
  ]),
  isRenamable: t.Boolean({
    description: 'Whether building the template under another name replaces the alias',
  }),
})

export const AdminTemplateAliasesSchema = t.Object({
  templateID: t.String({ description: 'Identifier of the template' }),
  public: t.Boolean({ description: 'Whether the template is public' }),
  team: AdminTemplateTeamSchema,
  aliases: t.Array(AdminTemplateAliasSchema, {
    description: 'All aliases of the template, those without a namespace first',
  }),
})

export const AdminTemplateAliasResolveRequestSchema = t.Object({
  namespace: t.String({
    minLength: 1,
    description: 'Namespace to resolve each name in, next to the alias without a namespace',
  }),
  names: t.Array(t.String({ minLength: 1 }), {
    minItems: 1,
    maxItems: 200,
    uniqueItems: true,
    description: 'Aliases to resolve, matched exactly',
  }),
})

export const AdminResolvedTemplateAliasSchema = t.Object({
  alias: t.String({ description: 'The alias' }),
  namespace: t.Union([
    t.String({
      description: 'Namespace of the alias, or null for an alias that resolves for every team',
    }),
    t.Null(),
  ]),
})

export const AdminResolvedTemplateSchema = t.Object({
  templateID: t.String({ description: 'Identifier of the template that holds the alias' }),
  public: t.Boolean({ description: 'Whether the template is public' }),
  aliases: t.Optional(
    t.Array(AdminResolvedTemplateAliasSchema, {
      description: 'Every alias of the template, in any namespace',
    }),
  ),
})

export const AdminTemplateAliasResolutionSchema = t.Object({
  name: t.String({ description: 'The name as given' }),
  naked: t.Union([AdminResolvedTemplateSchema, t.Null()]),
  namespaced: t.Union([AdminResolvedTemplateSchema, t.Null()]),
})

export const AdminTemplateAliasResolveResponseSchema = t.Object({
  results: t.Array(AdminTemplateAliasResolutionSchema, {
    description: 'One entry per requested name, in request order',
  }),
})

export const AdminTemplateAliasCreateRequestSchema = t.Object({
  templateID: t.String({
    minLength: 1,
    description: 'Identifier of the template the alias resolves to',
  }),
  alias: t.String({
    minLength: 1,
    maxLength: 128,
    description: 'The alias, without a namespace or tag',
  }),
})

export const AdminTemplateAliasDeletedSchema = t.Object({
  aliasID: t.String({ format: 'uuid', description: 'Identifier of the removed alias' }),
  templateID: t.String({ description: 'Identifier of the template the alias resolved to' }),
  alias: t.String({ description: 'The removed alias' }),
})

export const AdminDefaultTemplateSchema = t.Object({
  templateID: t.String({ description: 'Identifier of the default template' }),
  description: t.Union([
    t.String({ description: 'Description of the default template' }),
    t.Null(),
  ]),
})

export const AdminDefaultTemplateCreateRequestSchema = t.Object({
  templateID: t.String({
    minLength: 1,
    description: 'Identifier of the template to make a default template',
  }),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 1000,
        description: 'Description of the default template; blank is stored as none',
      }),
      t.Null(),
    ]),
  ),
})

export const AdminDefaultTemplateUpdateRequestSchema = t.Object({
  description: t.Union([
    t.String({
      maxLength: 1000,
      description: 'New description of the default template; null or blank clears it',
    }),
    t.Null(),
  ]),
})

export const TemplateBuildStatusSchema = t.UnionEnum(['building', 'waiting', 'ready', 'error'], {
  description: 'Status of the template build',
  default: undefined,
})

export const TemplateBuildSchema = t.Object({
  buildID: t.String({ format: 'uuid', description: 'Identifier of the build' }),
  status: TemplateBuildStatusSchema,
  createdAt: t.Date({ description: 'Time when the build was created' }),
  updatedAt: t.Date({ description: 'Time when the build was last updated' }),
  finishedAt: t.Optional(t.Date({ description: 'Time when the build was finished' })),
  cpuCount: CPUCountSchema,
  maxCpuCount: t.Optional(CPUCountSchema),
  memoryMB: MemoryMBSchema,
  maxMemoryMB: t.Optional(MemoryMBSchema),
  diskSizeMB: t.Optional(DiskSizeMBSchema),
  envdVersion: t.Optional(EnvdVersionSchema),
})

export const AdminTemplateLookupSchema = t.Object({
  templateID: t.String({ description: 'Identifier of the template' }),
  team: AdminTemplateTeamSchema,
  names: t.Array(t.String(), {
    description: 'Names of the template (namespace/alias format when namespaced)',
  }),
  aliases: t.Array(AdminTemplateAliasSchema, {
    description:
      "The template's aliases, those without a namespace first, then by namespace and alias\n",
  }),
  public: t.Boolean({ description: 'Whether the template is public' }),
  createdAt: t.Date({ description: 'Time when the template was created' }),
  lastSpawnedAt: t.Union([
    t.Date({ description: 'Time when the template was last used' }),
    t.Null(),
  ]),
  spawnCount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of times the template was used',
  }),
  isSnapshot: t.Boolean({ description: 'Whether the template is a snapshot of a sandbox' }),
  snapshotSandboxID: t.Union([
    t.String({ description: 'The sandbox a snapshot template was taken from' }),
    t.Null(),
  ]),
  matchedBuildID: t.Union([
    t.String({
      format: 'uuid',
      description: 'The build the query matched, when it was a build ID',
    }),
    t.Null(),
  ]),
  builds: t.Array(TemplateBuildSchema, {
    description: "The template's newest builds of any tag and status, newest first, at most 100",
  }),
})

export const VolumeTokenSchema = t.Object({ token: t.String() })

export const TemplateSchema = t.Object({
  templateID: t.String({ description: 'Identifier of the template' }),
  buildID: t.String({ description: 'Identifier of the last successful build for given template' }),
  cpuCount: CPUCountSchema,
  maxCpuCount: t.Optional(CPUCountSchema),
  memoryMB: MemoryMBSchema,
  maxMemoryMB: t.Optional(MemoryMBSchema),
  diskSizeMB: DiskSizeMBSchema,
  public: t.Boolean({
    description: 'Whether the template is public or only accessible by the team',
  }),
  aliases: t.Array(t.String(), { description: 'Aliases of the template', deprecated: true }),
  names: t.Array(t.String(), {
    description: 'Names of the template (namespace/alias format when namespaced)',
  }),
  createdAt: t.Date({ description: 'Time when the template was created' }),
  updatedAt: t.Date({ description: 'Time when the template was last updated' }),
  createdBy: t.Union([TeamUserSchema, t.Null()]),
  lastSpawnedAt: t.Union([
    t.Date({ description: 'Time when the template was last used' }),
    t.Null(),
  ]),
  spawnCount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of times the template was used',
  }),
  buildCount: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Number of times the template was built',
  }),
  envdVersion: EnvdVersionSchema,
  buildStatus: TemplateBuildStatusSchema,
  isDefault: t.Optional(
    t.Boolean({
      description:
        "Whether the template is one of the platform's default templates. A default template owned by another team carries zero or null usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`).\n",
    }),
  ),
  description: t.Optional(t.String({ description: 'Description of the template' })),
})

export const TemplateSearchResponseSchema = t.Object({
  data: t.Array(TemplateSchema),
  nextCursor: t.Union([
    t.String({ description: 'Cursor of the next page, or null on the last page' }),
    t.Null(),
  ]),
})

export const BuildStatusSchema = t.UnionEnum(['building', 'failed', 'success'], {
  description: 'Build status as the builds list reports it.',
  default: undefined,
})

export const ListedBuildSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Identifier of the build.' }),
  template: t.String({ description: 'Template alias when present, otherwise template ID.' }),
  templateId: t.String({ description: 'Identifier of the template.' }),
  status: BuildStatusSchema,
  statusMessage: t.Union([
    t.String({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
    t.Null(),
  ]),
  createdAt: t.Date({ description: 'Build creation timestamp in RFC3339 format.' }),
  finishedAt: t.Union([
    t.Date({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
    t.Null(),
  ]),
  cpuCount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'CPU cores configured for the build.',
  }),
  memoryMB: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Memory in MiB configured for the build.',
  }),
  diskSizeMB: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Disk size in MiB configured for the build, if recorded.',
    }),
    t.Null(),
  ]),
  envdVersion: t.Union([
    t.String({ description: 'envd version the build was created with, if recorded.' }),
    t.Null(),
  ]),
})

export const BuildsListResponseSchema = t.Object({
  data: t.Array(ListedBuildSchema),
  nextCursor: t.Union([
    t.String({
      description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
    }),
    t.Null(),
  ]),
})

export const BuildStatusItemSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Identifier of the build.' }),
  status: BuildStatusSchema,
  finishedAt: t.Union([
    t.Date({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
    t.Null(),
  ]),
  statusMessage: t.Union([
    t.String({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
    t.Null(),
  ]),
})

export const BuildsStatusesResponseSchema = t.Object({
  buildStatuses: t.Array(BuildStatusItemSchema, { description: 'List of build statuses' }),
})

export const BuildInfoSchema = t.Object({
  names: t.Optional(
    t.Union([
      t.Array(t.String(), { description: 'Template names related to this build, if available.' }),
      t.Null(),
    ]),
  ),
  createdAt: t.Date({ description: 'Build creation timestamp in RFC3339 format.' }),
  finishedAt: t.Union([
    t.Date({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
    t.Null(),
  ]),
  status: BuildStatusSchema,
  statusMessage: t.Union([
    t.String({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
    t.Null(),
  ]),
})

export const TemplateRequestResponseV3Schema = t.Object({
  templateID: t.String({ description: 'Identifier of the template' }),
  buildID: t.String({ description: 'Identifier of the last successful build for given template' }),
  public: t.Boolean({
    description: 'Whether the template is public or only accessible by the team',
  }),
  names: t.Array(t.String(), { description: 'Names of the template' }),
  tags: t.Array(t.String(), { description: 'Tags assigned to the template build' }),
  aliases: t.Array(t.String(), { description: 'Aliases of the template', deprecated: true }),
})

export const TemplateBuildWithTagsSchema = t.Intersect([
  TemplateBuildSchema,
  t.Object({
    tags: t.Array(t.String(), {
      description:
        'Tags of the template that point at this build. A tag points at the latest ready build it was assigned to, the build a sandbox created with that tag starts from.',
    }),
  }),
])

export const TemplateV2Schema = t.Object(
  {
    templateID: t.String({ description: 'Identifier of the template' }),
    names: t.Array(t.String(), {
      description: 'Names of the template (namespace/alias format when namespaced)',
    }),
    public: t.Boolean({
      description: 'Whether the template is public or only accessible by the team',
    }),
    createdAt: t.Date({ description: 'Time when the template was created' }),
    updatedAt: t.Date({ description: 'Time when the template was last updated' }),
    createdBy: t.Union([TeamUserSchema, t.Null()]),
    lastSpawnedAt: t.Union([
      t.Date({ description: 'Time when the template was last used' }),
      t.Null(),
    ]),
    spawnCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of times the template was used',
    }),
    buildCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of times the template was built',
    }),
    isDefault: t.Boolean({
      description: "Whether the template is one of the platform's default templates",
    }),
    description: t.Optional(t.String({ description: 'Description of the template' })),
    buildStatus: TemplateBuildStatusSchema,
    defaultBuild: t.Optional(TemplateBuildSchema),
  },
  {
    description:
      'A template with its default build. `defaultBuild` is the build a sandbox created without a tag starts from, the latest ready build tagged default; it is absent until such a build is ready. `buildStatus` is the status of the latest build tagged default in any state: it is `building` while a rebuild runs, although sandboxes still start from the default build.\n',
  },
)

export const TemplateWithBuildsSchema = t.Intersect([
  TemplateSchema,
  t.Object({
    builds: t.Array(TemplateBuildSchema, { description: 'List of builds for the template' }),
  }),
])

export const TemplateAliasResponseSchema = t.Object({
  templateID: t.String({ description: 'Identifier of the template' }),
  public: t.Boolean({
    description: 'Whether the template is public or only accessible by the team',
  }),
})

export const TemplateStepSchema = t.Object(
  {
    type: t.String({ description: 'Type of the step' }),
    args: t.Optional(t.Array(t.String(), { description: 'Arguments for the step', default: [] })),
    filesHash: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{64}$',
        description: 'Hash of the files used in the step (lowercase hex SHA-256)',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'Whether the step should be forced to run regardless of the cache',
        default: false,
      }),
    ),
  },
  { description: 'Step in the template build process' },
)

export const TemplateBuildRequestV3Schema = t.Object({
  name: t.Optional(
    t.String({
      maxLength: 128,
      description:
        'Name of the template. Can include a tag with colon separator (e.g. "my-template" or "my-template:v1"). If tag is included, it will be treated as if the tag was provided in the tags array.',
    }),
  ),
  tags: t.Optional(t.Array(t.String(), { description: 'Tags to assign to the template build' })),
  alias: t.Optional(
    t.String({
      maxLength: 128,
      description: 'Alias of the template. Deprecated, use name instead.',
      deprecated: true,
    }),
  ),
  teamID: t.Optional(
    t.String({
      description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
      deprecated: true,
    }),
  ),
  cpuCount: t.Optional(CPUCountSchema),
  maxCpuCount: t.Optional(CPUCountSchema),
  memoryMB: t.Optional(MemoryMBSchema),
  maxMemoryMB: t.Optional(MemoryMBSchema),
  minFreeDiskMb: t.Optional(MinFreeDiskMbSchema),
})

export const AWSRegistrySchema = t.Object({
  type: t.Literal('aws', { description: 'Type of registry authentication' }),
  awsAccessKeyId: t.String({ description: 'AWS Access Key ID for ECR authentication' }),
  awsSecretAccessKey: t.String({ description: 'AWS Secret Access Key for ECR authentication' }),
  awsRegion: t.String({ description: 'AWS Region where the ECR registry is located' }),
})

export const GCPRegistrySchema = t.Object({
  type: t.Literal('gcp', { description: 'Type of registry authentication' }),
  serviceAccountJson: t.String({ description: 'Service Account JSON for GCP authentication' }),
})

export const GeneralRegistrySchema = t.Object({
  type: t.Literal('registry', { description: 'Type of registry authentication' }),
  username: t.String({ description: 'Username to use for the registry' }),
  password: t.String({ description: 'Password to use for the registry' }),
})

export const FromImageRegistrySchema = t.Union([
  AWSRegistrySchema,
  GCPRegistrySchema,
  GeneralRegistrySchema,
])

export const TemplateBuildStartV2Schema = t.Object(
  {
    fromImage: t.Optional(
      t.String({ minLength: 1, description: 'Image to use as a base for the template build' }),
    ),
    fromTemplate: t.Optional(
      t.String({ minLength: 1, description: 'Template to use as a base for the template build' }),
    ),
    fromImageRegistry: t.Optional(FromImageRegistrySchema),
    force: t.Optional(
      t.Boolean({
        description: 'Whether the whole build should be forced to run regardless of the cache',
        default: false,
      }),
    ),
    steps: t.Optional(
      t.Array(TemplateStepSchema, {
        description: 'List of steps to execute in the template build',
        default: [],
      }),
    ),
    startCmd: t.Optional(
      t.String({ description: 'Start command to execute in the template after the build' }),
    ),
    readyCmd: t.Optional(
      t.String({ description: 'Ready check command to execute in the template after the build' }),
    ),
  },
  { description: 'Exactly one of fromImage or fromTemplate must be given and non-empty.' },
)

export const TemplateBuildFileUploadSchema = t.Object({
  present: t.Boolean({ description: 'Whether the file is already present in the cache' }),
  url: t.Optional(t.String({ description: 'Url where the file should be uploaded to' })),
  headers: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Request headers that must be sent with the upload request',
    }),
  ),
})

export const BuildLogEntrySchema = t.Object({
  timestamp: t.Date({ description: 'Timestamp of the log entry' }),
  message: t.String({ description: 'Log message content' }),
  level: LogLevelSchema,
  step: t.Optional(t.String({ description: 'Step in the build process related to the log entry' })),
})

export const BuildStatusReasonSchema = t.Object({
  message: t.String({
    description: 'Message with the status reason, currently reporting only for error status',
  }),
  step: t.Optional(t.String({ description: 'Step that failed' })),
  logEntries: t.Optional(
    t.Array(BuildLogEntrySchema, {
      description: 'Log entries related to the status reason',
      default: [],
    }),
  ),
})

export const TemplateBuildInfoSchema = t.Object({
  logs: t.Array(t.String(), {
    description: 'Build logs (always empty since the V1 build path was removed, use logEntries)',
    default: [],
    deprecated: true,
  }),
  logEntries: t.Array(BuildLogEntrySchema, { description: 'Build logs structured', default: [] }),
  templateID: t.String({ description: 'Identifier of the template' }),
  buildID: t.String({ description: 'Identifier of the build' }),
  status: TemplateBuildStatusSchema,
  reason: t.Optional(BuildStatusReasonSchema),
})

export const TemplateBuildLogsResponseSchema = t.Object({
  logs: t.Array(BuildLogEntrySchema, { description: 'Build logs structured', default: [] }),
})

export const LogsDirectionSchema = t.UnionEnum(['forward', 'backward'], {
  description: 'Direction of the logs that should be returned',
  default: undefined,
})

export const LogsSourceSchema = t.UnionEnum(['temporary', 'persistent'], {
  description: 'Source of the logs that should be returned',
  default: undefined,
})

export const NodeStatusSchema = t.UnionEnum(
  ['ready', 'draining', 'connecting', 'unhealthy', 'standby', 'shutting_down', 'not_ready'],
  {
    description:
      'Status of the node.\n- standby: the node refuses new sandboxes and keeps serving the ones it holds; it can return to ready.\n- not_ready: the node is starting and cannot take new work yet. It becomes ready by itself and cannot be set through the API.\n',
    default: undefined,
  },
)

export const NodeStatusChangeSchema = t.Object({
  clusterID: t.Optional(t.String({ format: 'uuid', description: 'Identifier of the cluster' })),
  status: NodeStatusSchema,
  owner: t.Optional(
    t.String({
      pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
      minLength: 1,
      maxLength: 63,
      description: 'Owner of a standby override; required to release a standby that carries one',
    }),
  ),
  force: t.Optional(
    t.Boolean({ description: 'Apply the status and owner regardless of the recorded owner' }),
  ),
})

export const DiskMetricsSchema = t.Object({
  mountPoint: t.String({ description: 'Mount point of the disk' }),
  device: t.String({ description: 'Device name' }),
  filesystemType: t.String({ description: 'Filesystem type (e.g., ext4, xfs)' }),
  usedBytes: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description: 'Used space in bytes',
  }),
  totalBytes: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description: 'Total space in bytes',
  }),
})

export const NodeMetricsSchema = t.Object(
  {
    allocatedCPU: t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of allocated CPU cores',
    }),
    cpuPercent: t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Node CPU usage percentage',
    }),
    cpuCount: t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Total number of CPU cores on the node',
    }),
    allocatedMemoryBytes: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Amount of allocated memory in bytes',
    }),
    memoryUsedBytes: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Node memory used in bytes',
    }),
    memoryTotalBytes: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Total node memory in bytes',
    }),
    hugePagesTotal: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Total number of preallocated hugepages on the node',
    }),
    hugePagesUsed: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Number of hugepages in use (total - free)',
    }),
    hugePagesReserved: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Number of reserved hugepages (committed but not yet faulted)',
    }),
    hugePageSizeBytes: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Size of a single hugepage in bytes',
    }),
    disks: t.Array(DiskMetricsSchema, {
      description: 'Detailed metrics for each disk/mount point',
    }),
  },
  { description: 'Node metrics' },
)

export const MachineInfoSchema = t.Object({
  cpuFamily: t.String({ description: 'CPU family of the node' }),
  cpuModel: t.String({ description: 'CPU model of the node' }),
  cpuModelName: t.String({ description: 'CPU model name of the node' }),
  cpuArchitecture: t.String({ description: 'CPU architecture of the node' }),
})

export const NodeSchema = t.Object({
  version: t.String({ description: 'Version of the orchestrator' }),
  commit: t.String({ description: 'Commit of the orchestrator' }),
  id: t.String({ description: 'Identifier of the node' }),
  serviceInstanceID: t.String({ description: 'Service instance identifier of the node' }),
  clusterID: t.String({ description: 'Identifier of the cluster' }),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: t.Date({ description: 'Time when the node status was last changed' }),
  statusOwner: t.Optional(
    t.String({ description: 'Owner recorded by the current standby override' }),
  ),
  capabilities: t.Optional(
    t.Array(t.String(), {
      description: 'Capabilities of the orchestrator build, for example park-owner',
    }),
  ),
  sandboxCount: t.Integer({
    format: 'uint32',
    maximum: 9007199254740991,
    description: 'Number of sandboxes running on the node',
  }),
  maxSandboxes: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
  }),
  outstandingWork: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description:
      'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
  }),
  metrics: NodeMetricsSchema,
  createSuccesses: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description: 'Number of sandbox create successes',
  }),
  createFails: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description: 'Number of sandbox create fails',
  }),
  sandboxStartingCount: t.Integer({
    format: 'int',
    maximum: 9007199254740991,
    description: 'Number of starting Sandboxes',
  }),
})

export const NodeSandboxSchema = t.Object({
  teamID: t.String({ format: 'uuid', description: 'Identifier of the team' }),
  sandboxID: t.String({ description: 'Identifier of the sandbox' }),
  executionID: t.String({ format: 'uuid', description: 'Identifier of the running execution' }),
  lifecycleHoldUntil: t.Optional(
    t.Date({
      description:
        "Deadline of the operation holding the sandbox's lifecycle, absent when it is not held",
    }),
  ),
  networkMode: t.String({
    description: 'Network the execution runs on, legacy, egress-router or full-router',
  }),
  volumesAttached: t.Boolean({
    description: 'Whether the sandbox runs with managed volumes attached',
  }),
})

export const NodeSandboxesSchema = t.Object(
  {
    nodeID: t.String({ description: 'Identifier of the node' }),
    observedAt: t.Date({ description: "Time the node's sandboxes were read" }),
    items: t.Array(NodeSandboxSchema),
  },
  {
    description:
      "The sandboxes the API confirms are running on a node, as the node and the API's records agree on them when read. A guest the node runs for an execution the API records elsewhere, or does not record, is left out.",
  },
)

export const NodeDetailSchema = t.Object({
  clusterID: t.String({ description: 'Identifier of the cluster' }),
  version: t.String({ description: 'Version of the orchestrator' }),
  commit: t.String({ description: 'Commit of the orchestrator' }),
  id: t.String({ description: 'Identifier of the node' }),
  serviceInstanceID: t.String({ description: 'Service instance identifier of the node' }),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: t.Date({ description: 'Time when the node status was last changed' }),
  statusOwner: t.Optional(
    t.String({ description: 'Owner recorded by the current standby override' }),
  ),
  capabilities: t.Optional(
    t.Array(t.String(), {
      description: 'Capabilities of the orchestrator build, for example park-owner',
    }),
  ),
  sandboxCount: t.Integer({
    format: 'uint32',
    maximum: 9007199254740991,
    description: 'Number of sandboxes running on the node',
  }),
  maxSandboxes: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
  }),
  outstandingWork: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description:
      'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
  }),
  metrics: NodeMetricsSchema,
  createSuccesses: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description: 'Number of sandbox create successes',
  }),
  createFails: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description: 'Number of sandbox create fails',
  }),
})

export const IdentifierMaskingDetailsSchema = t.Object({
  prefix: t.String({ description: 'Prefix that identifies the token or key type' }),
  valueLength: t.Integer({ maximum: 9007199254740991, description: 'Length of the token or key' }),
  maskedValuePrefix: t.String({ description: 'Prefix used in masked version of the token or key' }),
  maskedValueSuffix: t.String({ description: 'Suffix used in masked version of the token or key' }),
})

export const TeamAPIKeySchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Identifier of the API key' }),
  name: t.String({ description: 'Name of the API key' }),
  mask: IdentifierMaskingDetailsSchema,
  createdAt: t.Date({ description: 'Timestamp of API key creation' }),
  createdBy: t.Optional(t.Union([TeamUserSchema, t.Null()])),
  lastUsed: t.Optional(
    t.Union([t.Date({ description: 'Last time this API key was used' }), t.Null()]),
  ),
})

export const CreatedTeamAPIKeySchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Identifier of the API key' }),
  key: t.String({ description: 'Raw value of the API key' }),
  mask: IdentifierMaskingDetailsSchema,
  name: t.String({ description: 'Name of the API key' }),
  createdAt: t.Date({ description: 'Timestamp of API key creation' }),
  createdBy: t.Optional(t.Union([TeamUserSchema, t.Null()])),
  lastUsed: t.Optional(
    t.Union([t.Date({ description: 'Last time this API key was used' }), t.Null()]),
  ),
})

export const NewTeamAPIKeySchema = t.Object({
  name: t.String({ description: 'Name of the API key' }),
})

export const UpdateTeamAPIKeySchema = t.Object({
  name: t.String({ description: 'New name for the API key' }),
})

export const AssignedTemplateTagsSchema = t.Object({
  tags: t.Array(t.String(), { description: 'Assigned tags of the template' }),
  buildID: t.String({
    format: 'uuid',
    description: 'Identifier of the build associated with these tags',
  }),
})

export const TemplateTagSchema = t.Object({
  tag: t.String({ description: 'The tag name' }),
  buildID: t.String({
    format: 'uuid',
    description: 'Identifier of the build associated with this tag',
  }),
  createdAt: t.Date({ description: 'Time when the tag was assigned' }),
})

export const TemplateTagAssignmentSchema = t.Object({
  assignmentId: t.String({
    format: 'uuid',
    description: 'Identifier of the tag assignment event.',
  }),
  buildId: t.String({ format: 'uuid', description: 'Identifier of the assigned build.' }),
  assignedAt: t.Date({ description: 'Time when the tag was assigned to the build.' }),
  buildCreatedAt: t.Date({ description: 'Time when the assigned build was created.' }),
  buildFinishedAt: t.Union([
    t.Date({ description: 'Time when the assigned build finished.' }),
    t.Null(),
  ]),
})

export const TemplateTagGroupSchema = t.Object({
  tag: t.String({ description: 'Template tag name.' }),
  assignments: t.Array(TemplateTagAssignmentSchema, {
    description: 'Ready assignment events for this tag, sorted latest first.',
  }),
  hasMore: t.Boolean({
    description:
      'Whether more ready assignment events exist beyond the requested assignment limit.',
  }),
})

export const TemplateTagGroupsResponseSchema = t.Object({
  tags: t.Array(TemplateTagGroupSchema),
  nextCursor: t.Union([
    t.String({
      description:
        'Cursor to pass as `tagsCursor` for the next page, or `null` if there is no next page.',
    }),
    t.Null(),
  ]),
})

export const TemplateTagsCountResponseSchema = t.Object({
  total: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Total distinct ready tags for the template.',
  }),
})

export const TemplateTagExistsResponseSchema = t.Object({
  exists: t.Boolean({ description: 'Whether the template tag has at least one ready assignment.' }),
  normalizedTag: t.String({ description: 'Normalized template tag name.' }),
})

export const TemplateTagAssignmentsResponseSchema = t.Object({
  data: t.Array(TemplateTagAssignmentSchema, {
    description: 'Ready assignment events for the tag, sorted latest first.',
  }),
  nextCursor: t.Union([
    t.String({
      description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
    }),
    t.Null(),
  ]),
})

export const AssignTemplateTagsRequestSchema = t.Object({
  target: t.String({ description: 'Target template in "name:tag" format' }),
  tags: t.Array(t.String(), { description: 'Tags to assign to the template' }),
})

export const DeleteTemplateTagsRequestSchema = t.Object({
  name: t.String({ description: 'Name of the template' }),
  tags: t.Array(t.String(), { description: 'Tags to delete' }),
})

export const VolumeSchema = t.Object({
  volumeID: t.String({ description: 'ID of the volume' }),
  name: t.String({ description: 'Name of the volume' }),
})

export const VolumeAndTokenSchema = t.Object({
  volumeID: t.String({ description: 'ID of the volume' }),
  name: t.String({ description: 'Name of the volume' }),
  token: t.String({ description: 'Auth token to use for interacting with volume content' }),
  domain: t.Optional(
    t.String({
      description:
        'Domain to use as the destination for volume content requests,\nreplacing the default `api.<E2B_DOMAIN>`. Only returned when the\nteam is connected to a custom (BYOC) cluster; absent otherwise, in\nwhich case the default domain is used.\n',
    }),
  ),
})

export const NewVolumeSchema = t.Object({
  name: t.String({ pattern: '^[a-zA-Z0-9_-]+$', description: 'Name of the volume' }),
})

export const SecretMetadataSchema = t.Record(t.String(), t.String({ maxLength: 1024 }), {
  maxProperties: 32,
  description:
    "Customer metadata of the secret. Always present, empty when unset. At most 32 entries; keys are limited to 128 bytes, values to 1024 bytes, and a secret's metadata to 8192 bytes in total.\n",
})

export const SecretSchema = t.Object(
  {
    secretID: t.String({ description: 'Identifier of the secret' }),
    name: t.String({ description: 'Name of the secret, unique within the project' }),
    currentVersion: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Version served to readers that do not name one',
    }),
    metadata: SecretMetadataSchema,
    createdAt: t.Date({ description: 'Time when the secret was created' }),
    updatedAt: t.Date({ description: 'Time when the secret was last updated' }),
  },
  { description: 'Metadata of a secret. It never carries the secret value.' },
)

export const NewSecretSchema = t.Object({
  name: t.String({
    pattern: '^[a-zA-Z0-9_-]+$',
    minLength: 1,
    maxLength: 128,
    description:
      'Name of the secret, unique within the project. Names are lower-cased before storage and returned in that canonical form; the sec_ prefix is reserved for secret identifiers.\n',
  }),
  value: t.String({
    description:
      "Runtime marker stored as the secret's first version. The runtime resolves it to a value at sandbox egress.",
  }),
  metadata: t.Optional(SecretMetadataSchema),
})

export const SecretUpdateSchema = t.Object({
  value: t.String({
    description:
      "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
  }),
  metadata: t.Optional(SecretMetadataSchema),
})

export const SandboxEventSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Event unique identifier' }),
    version: t.String({ description: 'Event structure version' }),
    type: t.String({ description: 'Event name' }),
    eventCategory: t.Optional(
      t.String({
        description: "Category of the event (e.g., 'lifecycle', 'process', etc.)",
        deprecated: true,
      }),
    ),
    eventLabel: t.Optional(
      t.String({
        description:
          "Label for the specific event type (e.g., 'sandbox_started', 'process_oom', etc.)",
        deprecated: true,
      }),
    ),
    eventData: t.Optional(
      t.Union([
        t.Object({}, { description: 'Optional JSON data associated with the event' }),
        t.Null(),
      ]),
    ),
    timestamp: t.Date({ description: 'Timestamp of the event' }),
    sandboxId: t.String({ description: 'Unique identifier for the sandbox' }),
    sandboxExecutionId: t.String({ description: 'Unique identifier for the sandbox execution' }),
    sandboxTemplateId: t.String({ description: 'Unique identifier for the sandbox template' }),
    sandboxBuildId: t.String({ description: 'Unique identifier for the sandbox build' }),
    sandboxTeamId: t.String({
      format: 'uuid',
      description: 'Team identifier associated with the sandbox',
    }),
  },
  { description: 'Sandbox event' },
)

export const WebhookCreateSchema = t.Object(
  {
    name: t.String(),
    url: t.String({ format: 'uri' }),
    events: t.Array(t.String()),
    enabled: t.Optional(t.Boolean({ default: true })),
    signatureSecret: t.String({ description: 'Secret used to sign the webhook payloads' }),
  },
  { description: 'Configuration for registering new webhooks' },
)

export const WebhookCreationSchema = t.Object(
  {
    id: t.String({ description: 'Webhook unique identifier' }),
    name: t.String({ description: 'Webhook user friendly name' }),
    createdAt: t.Date({ description: 'Time when the template was created' }),
    teamId: t.String({ description: 'Unique identifier for the team' }),
    url: t.String({ format: 'uri' }),
    enabled: t.Boolean(),
    events: t.Array(t.String()),
  },
  { description: 'Webhook creation response' },
)

export const WebhookDetailSchema = t.Object(
  {
    id: t.String({ description: 'Webhook unique identifier' }),
    teamId: t.String({ description: 'Unique identifier for the team' }),
    name: t.String({ description: 'Webhook user friendly name' }),
    createdAt: t.Date({ description: 'Time when the template was created' }),
    url: t.String({ format: 'uri' }),
    enabled: t.Boolean(),
    events: t.Array(t.String()),
  },
  { description: 'Webhook detail response' },
)

export const WebhookConfigurationSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ description: 'Webhook user friendly name' })),
    url: t.Optional(t.String({ format: 'uri' })),
    events: t.Optional(t.Array(t.String())),
    signatureSecret: t.Optional(
      t.String({ description: 'Secret used to sign the webhook payloads' }),
    ),
  },
  { description: 'Configuration for updating existing webhooks' },
)

export const WebhookDeliverySchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Delivery attempt identifier' }),
    teamId: t.String({ format: 'uuid', description: 'Team identifier' }),
    webhookId: t.String({ format: 'uuid', description: 'Webhook configuration identifier' }),
    eventId: t.String({ format: 'uuid', description: 'Sandbox event identifier' }),
    sandboxId: t.String({ description: 'Sandbox identifier' }),
    eventType: t.String({ description: 'Sandbox event type' }),
    status: t.UnionEnum(['success', 'failed'], {
      description: 'Delivery attempt status',
      default: undefined,
    }),
    durationMs: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Delivery request duration in milliseconds',
    }),
    requestBody: t.String({ description: 'Serialized webhook request body' }),
    requestHeaders: t.String({
      description: 'JSON-encoded request headers with sensitive values redacted',
    }),
    requestUrl: t.String({ format: 'uri', description: 'URL attempted for this delivery' }),
    responseBody: t.Optional(
      t.Union([
        t.String({ description: 'Truncated response body, if a response was received' }),
        t.Null(),
      ]),
    ),
    responseHeaders: t.Optional(
      t.Union([
        t.String({ description: 'JSON-encoded response headers, if a response was received' }),
        t.Null(),
      ]),
    ),
    responseHttpStatusCode: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'HTTP response status code, if a response was received',
        }),
        t.Null(),
      ]),
    ),
    errorClass: t.Union([
      t.UnionEnum(
        [
          'http_error',
          'dns_error',
          'timeout',
          'transport_error',
          'request_error',
          'signature_error',
          'canceled',
        ],
        { description: 'Machine-readable non-HTTP or HTTP failure class', default: undefined },
      ),
      t.Null(),
    ]),
    errorMessage: t.Optional(
      t.Union([
        t.String({ description: 'Error message for failures without a useful response body' }),
        t.Null(),
      ]),
    ),
    timestamp: t.Date({ description: 'Time when the delivery attempt started' }),
  },
  { description: 'Webhook delivery attempt' },
)

export const WebhookDeliveryDurationStatsSchema = t.Object(
  {
    minimum: t.Number({ format: 'double' }),
    average: t.Number({ format: 'double' }),
    maximum: t.Number({ format: 'double' }),
  },
  { description: 'Webhook delivery duration statistics in milliseconds' },
)

export const WebhookDeliveryStatsBucketSchema = t.Object(
  {
    timestamp: t.Date(),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    failed: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    durationMs: WebhookDeliveryDurationStatsSchema,
  },
  { description: 'Webhook delivery stats for a time bucket' },
)

export const WebhookDeliveryStatsSchema = t.Object(
  {
    buckets: t.Array(WebhookDeliveryStatsBucketSchema),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    failed: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    durationMs: WebhookDeliveryDurationStatsSchema,
  },
  { description: 'Webhook delivery aggregate stats' },
)

export const WebhookDeliveryGroupSchema = t.Object(
  {
    eventId: t.String({ format: 'uuid' }),
    eventType: t.String(),
    sandboxId: t.String(),
    attempts: t.Array(WebhookDeliverySchema),
  },
  { description: 'Webhook delivery attempts grouped by sandbox event' },
)

export const WebhookDeliveriesListPayloadSchema = t.Object(
  {
    data: t.Array(WebhookDeliveryGroupSchema),
    nextCursor: t.Union([
      t.String({
        description: 'Cursor to pass to the next list request, or null when there is no next page.',
      }),
      t.Null(),
    ]),
  },
  { description: 'Paginated webhook delivery attempts grouped by event' },
)

export const ManagementClusterProjectsSchema = t.Object({
  project_ids: t.Array(t.String({ format: 'uuid' })),
})

export const SandboxSettingsSchema = t.Object({
  defaultAllowPublicTraffic: t.Optional(
    t.Boolean({
      description:
        'Whether new sandboxes without an explicit network.allowPublicTraffic accept traffic without a traffic access token. Omission uses the public default. Existing sandboxes, resumes and forks keep their settings.',
    }),
  ),
  defaultExposeLocalhostPorts: t.Optional(
    t.Boolean({
      description:
        'Whether new sandboxes without an explicit network.exposeLocalhostPorts make services listening only on loopback reachable through sandbox URLs. Omission exposes them. Existing sandboxes, resumes and forks keep their settings.',
    }),
  ),
})

export const ProjectSettingsSchema = t.Object(
  { sandboxSettings: SandboxSettingsSchema },
  { description: "The project's stored settings. PUT replaces the complete document." },
)

export const ManagementProjectSettingsRequestSchema = t.Object({
  revision: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    description:
      'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
  }),
  settings: ProjectSettingsSchema,
})

export const ManagementProjectUpsertRequestSchema = t.Object(
  {
    cluster_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
      }),
    ),
    name: t.String({ minLength: 1, maxLength: 255 }),
    slug: t.String({
      minLength: 1,
      maxLength: 63,
      description:
        'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
    }),
    email: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'Contact address recorded on the project.',
    }),
  },
  {
    description:
      "The properties of a project this side stores. Name, slug and email are synchronized on every accepted push. The cluster is fixed at creation.\n\nA project's tier is not among them, and this side assigns none. Limits arrive separately and in full through managementUpsertProjectLimits.",
  },
)

export const ManagementProjectSchema = t.Intersect([
  ManagementProjectUpsertRequestSchema,
  t.Object({ id: t.String({ format: 'uuid' }) }),
])

export const ManagementProjectMemberIdentitySchema = t.Object({
  issuer: t.String({ minLength: 1, maxLength: 2048 }),
  subject: t.String({ minLength: 1, maxLength: 2048 }),
})

export const ManagementProjectMemberApplyRequestSchema = t.Object({
  revision: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  present: t.Boolean(),
  is_default: t.Optional(
    t.Boolean({
      description:
        "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
      default: false,
    }),
  ),
  role: t.Optional(
    t.UnionEnum(['owner', 'member', 'viewer'], {
      description:
        "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
      default: undefined,
    }),
  ),
  identities: t.Optional(t.Array(ManagementProjectMemberIdentitySchema, { maxItems: 16 })),
})

export const ManagementDecidedAtSchema = t.Date({
  description:
    'When the caller decided this revision, in RFC 3339. Stored with the revision and used to measure how long the decision took to apply here. Omit it when the caller does not know; the delivery is then counted as origin unknown rather than as zero lag.',
})

export const ManagementProjectBlockRequestSchema = t.Object(
  {
    revision: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
    blocked: t.Boolean({ description: 'Whether the project is refused billable work.' }),
    reason: t.Optional(
      t.String({
        description: 'Reason included in blocked-request errors. Cleared when blocked is false.',
      }),
    ),
    decided_at: t.Optional(ManagementDecidedAtSchema),
  },
  {
    description:
      'Desired project block state. A newer revision replaces the state, including any intervening manual block or unblock.',
  },
)

export const ManagementProjectBanRequestSchema = t.Object(
  {
    revision: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
    banned: t.Boolean({ description: 'Whether the project is refused at authentication.' }),
    decided_at: t.Optional(ManagementDecidedAtSchema),
  },
  {
    description:
      'Desired project ban state. A newer revision replaces the state, including any intervening manual ban or unban.',
  },
)

export const ManagementProjectLimitsSchema = t.Union([t.Unknown(), t.Unknown()], {
  description:
    "A project's effective limits, already resolved by the caller. Every field is absolute: this side stores what it is given and performs no arithmetic of its own.\n\nThe minimums below are the contract for what a limit may be, at least as strict as the CHECK constraints on default_limits. project_limits stores the same values under looser constraints on purpose — it is a push target, and a floor that only rejects the impossible keeps a future decision about what is allowed a change to this schema rather than a migration.\n\n`max_disk_size_mb` and `max_free_disk_size_mb` are one ceiling under two names, and either name alone carries it. A caller that sends both must send them equal; a caller that sends neither is refused. Sending both is what a caller does while receivers older than the second name are still running.",
})
