import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const TelemetryTeamNameSchema = Schema.Struct({
  name: Schema.String,
  clusterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type TelemetryTeamName = Schema.Schema.Type<typeof TelemetryTeamNameSchema>

export const TelemetryClusterNameSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  clientId: Schema.optionalKey(Schema.String),
})

export type TelemetryClusterName = Schema.Schema.Type<typeof TelemetryClusterNameSchema>

export const TelemetryNamesSchema = Schema.Struct({
  teams: Schema.Record(Schema.String, TelemetryTeamNameSchema),
  clusters: Schema.Array(TelemetryClusterNameSchema),
})

export type TelemetryNames = Schema.Schema.Type<typeof TelemetryNamesSchema>

export const RigSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Rig identifier (e.g. "default")' }),
  provider: Schema.String.annotate({
    description: 'Cloud provider backing the rig ("aws" or "gcp")',
  }),
  resourceID: Schema.String.annotate({
    description:
      'Canonical cloud resource ID of the scaling group backing the rig (ARN on AWS, self-link on GCP)',
  }),
  capacityDesired: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Desired number of instances in the rig',
  }),
  capacityMin: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Minimum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
    }),
  ),
  capacityMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Maximum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
    }),
  ),
  capacityCurrent: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of instances currently attached to the rig',
  }),
}).annotate({ description: 'An orchestrator node pool backed by one cloud scaling group' })

export type Rig = Schema.Schema.Type<typeof RigSchema>

export const RigCapacityChangeSchema = Schema.Struct({
  desired: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Absolute desired number of instances in the rig',
  }),
}).annotate({ description: "Desired capacity to set on the rig's scaling group" })

export type RigCapacityChange = Schema.Schema.Type<typeof RigCapacityChangeSchema>

export const RigInstanceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'Provider instance ID (EC2 instance ID on AWS, instance name on GCP), also the node ID the orchestrator reports',
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the provider created the instance. Omitted while the instance is transitioning.',
    }),
  ),
  transitioning: Schema.Boolean.annotate({
    description:
      'The provider is creating, deleting, recreating or otherwise mutating the instance',
  }),
  terminating: Schema.Boolean.annotate({
    description: 'The instance is on its way out of the group and can never become healthy again',
  }),
}).annotate({ description: "An instance attached to a rig's scaling group" })

export type RigInstance = Schema.Schema.Type<typeof RigInstanceSchema>

export const RigErrorSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the error occurred' }),
  code: Schema.String.annotate({
    description: 'Provider-specific error code (e.g. ZONE_RESOURCE_POOL_EXHAUSTED, Failed)',
  }),
  message: Schema.String.annotate({ description: 'Human-readable error message' }),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instance the error relates to, if any' }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Action being performed when the error occurred (e.g. CREATING)',
    }),
  ),
}).annotate({
  description:
    "Scaling error on the rig's scaling group, e.g. a failed instance creation due to resource exhaustion\n",
})

export type RigError = Schema.Schema.Type<typeof RigErrorSchema>

export const TeamUserSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the user' }),
  email: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Email of the user', jsonSchemaDeprecated: true }),
})

export type TeamUser = Schema.Schema.Type<typeof TeamUserSchema>

export const TemplateUpdateRequestSchema = Schema.Struct({
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the template is public or only accessible by the team',
    }),
  ),
})

export type TemplateUpdateRequest = Schema.Schema.Type<typeof TemplateUpdateRequestSchema>

export const TemplateUpdateResponseSchema = Schema.Struct({
  names: Schema.Array(Schema.String).annotate({
    description: 'Names of the template (namespace/alias format when namespaced)',
  }),
})

export type TemplateUpdateResponse = Schema.Schema.Type<typeof TemplateUpdateResponseSchema>

export const CPUCountSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({ description: 'CPU cores for the sandbox' })

export type CPUCount = Schema.Schema.Type<typeof CPUCountSchema>

export const MemoryMBSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(128),
).annotate({ description: 'Memory for the sandbox in MiB' })

export type MemoryMB = Schema.Schema.Type<typeof MemoryMBSchema>

export const DiskSizeMBSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'Disk size for the sandbox in MiB' })

export type DiskSizeMB = Schema.Schema.Type<typeof DiskSizeMBSchema>

export const MinFreeDiskMbSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({
  description:
    "Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum.",
})

export type MinFreeDiskMb = Schema.Schema.Type<typeof MinFreeDiskMbSchema>

export const EnvdVersionSchema = Schema.String.annotate({
  description: 'Version of the envd running in the sandbox',
})

export type EnvdVersion = Schema.Schema.Type<typeof EnvdVersionSchema>

export const SandboxMetadataSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({ description: 'Metadata of the sandbox' }),
)

export type SandboxMetadata = Schema.Schema.Type<typeof SandboxMetadataSchema>

export const SandboxStateSchema = Schema.Literals(['running', 'paused']).annotate({
  description: 'State of the sandbox',
})

export type SandboxState = Schema.Schema.Type<typeof SandboxStateSchema>

export const OrderDirectionSchema = Schema.Literals(['asc', 'desc'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
  .annotate({ description: 'Sort direction' })

export type OrderDirection = Schema.Schema.Type<typeof OrderDirectionSchema>

export const SnapshotInfoSchema = Schema.Struct({
  snapshotID: Schema.String.annotate({
    description:
      'Identifier of the snapshot template including the tag. Uses namespace/alias when a name was provided (e.g. team-slug/my-snapshot:default), otherwise falls back to the raw template ID (e.g. abc123:default).',
  }),
  names: Schema.Array(Schema.String).annotate({
    description:
      'Full names of the snapshot template including team namespace and tag (e.g. team-slug/my-snapshot:v2)',
  }),
})

export type SnapshotInfo = Schema.Schema.Type<typeof SnapshotInfoSchema>

export const EnvVarsSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({ description: 'Environment variables for the sandbox' }),
)

export type EnvVars = Schema.Schema.Type<typeof EnvVarsSchema>

export const McpSchema = Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
  description: 'MCP configuration for the sandbox',
})

export type Mcp = Schema.Schema.Type<typeof McpSchema>

export const SandboxEgressProxyTLSConfigSchema = Schema.NullOr(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description:
        'Connect to the proxy over TLS. When false, no other field in this object may be set.',
    }),
    serverName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 253, {
          expected: 'a string of at most 253 characters',
        }),
      ).annotate({
        description:
          'Name to verify the proxy certificate against, and to send as SNI. Defaults to the host part of address. Set this only when the certificate does not match the address the proxy is reached at.',
      }),
    ),
    caCert: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 8192, {
          expected: 'a string of at most 8192 characters',
        }),
      ).annotate({
        description:
          'One or more PEM-encoded certificates to verify the proxy against, for a proxy fronted by a private CA. These replace the system trust store, which is what is used when this is omitted. The system trust store depends on the host the orchestrator runs on, so set this to get the same verification everywhere.',
      }),
    ),
  }),
).annotate({
  description:
    'TLS for the connection to the SOCKS5 proxy. The SOCKS5 negotiation and the tunneled traffic both run inside the TLS session, so the proxy credentials are not sent in the clear. This secures only the hop to the proxy; what the proxy does onward is its own concern. A half-close from the sandbox reaches the proxy as a TLS close_notify, not a TCP FIN, and a proxy that treats close_notify as a full close cuts the reply short.',
})

export type SandboxEgressProxyTLSConfig = Schema.Schema.Type<
  typeof SandboxEgressProxyTLSConfigSchema
>

export const SandboxEgressProxyConfigSchema = Schema.NullOr(
  Schema.Struct({
    address: Schema.String.annotate({
      description: 'SOCKS5 proxy address in host:port format (e.g. "proxy.example.com:1080").',
    }),
    username: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Optional SOCKS5 username (RFC 1929), max 255 bytes.' }),
    ),
    password: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Optional SOCKS5 password (RFC 1929), max 255 bytes.' }),
    ),
    tls: Schema.optionalKey(SandboxEgressProxyTLSConfigSchema),
  }),
).annotate({
  description:
    'SOCKS5 proxy for sandbox egress. Outbound TCP is tunneled through the proxy after allow/deny filtering; the sandbox is unaware. Domain-matched flows use remote DNS (ATYP=domain).',
})

export type SandboxEgressProxyConfig = Schema.Schema.Type<typeof SandboxEgressProxyConfigSchema>

export const SandboxNetworkTransformSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'HTTP headers to inject or override in matching requests. An existing header with the same name is replaced. Values are plain strings; secret resolution happens client-side before sending to the API.\n',
    }),
  ),
}).annotate({
  description: 'Transformations applied to matching egress requests before forwarding.',
})

export type SandboxNetworkTransform = Schema.Schema.Type<typeof SandboxNetworkTransformSchema>

export const SandboxNetworkRuleSchema = Schema.Struct({
  transform: Schema.optionalKey(SandboxNetworkTransformSchema),
}).annotate({ description: 'Transform rule applied to egress requests matching a domain pattern.' })

export type SandboxNetworkRule = Schema.Schema.Type<typeof SandboxNetworkRuleSchema>

export const SandboxNetworkConfigSchema = Schema.Struct({
  allowPublicTraffic: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Whether sandbox URLs accept traffic without the sandbox's traffic access token. When omitted or null on create, the project's default applies, which is true unless the project changed it.",
    }),
  ),
  exposeLocalhostPorts: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Whether services listening only on loopback (127.0.0.1, localhost, ::1) inside the sandbox are reachable through sandbox URLs. Services listening on all interfaces are reachable either way. When omitted or null on create, the project's default applies, which is true unless the project changed it. A sandbox keeps the value it was created with through pause and resume. Setting it to false needs a template built with a recent envd: for an older template the create is refused until the template is rebuilt, and a project default of false does not apply, so its sandboxes keep exposing them.",
    }),
  ),
  allowOut: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
    }),
  ),
  denyOut: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
    }),
  ),
  dnsServers: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to allow the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
      }),
  ),
  egressProxy: Schema.optionalKey(SandboxEgressProxyConfigSchema),
  maskRequestHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify host mask which will be used for all sandbox requests',
    }),
  ),
  httpsPorts: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isUint32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    )
      .check(Schema.isMaxLength(128), Schema.isUnique())
      .annotate({
        description:
          'Sandbox ports that serve HTTPS rather than plaintext HTTP. Affects how the proxy reaches the service inside the sandbox; the public URL is HTTPS either way. Certificates are not verified, so self-signed ones work. The envd port (49983) cannot be listed.',
      }),
  ),
  rules: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(SandboxNetworkRuleSchema)).annotate({
      description:
        'Per-domain transform rules applied to matching outbound HTTPS requests. Keys may be exact DNS names (for example, "api.example.com") or a leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
    }),
  ),
})

export type SandboxNetworkConfig = Schema.Schema.Type<typeof SandboxNetworkConfigSchema>

export const SandboxNetworkUpdateConfigSchema = Schema.Struct({
  allowOut: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
    }),
  ),
  denyOut: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
    }),
  ),
  dnsServers: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to reset to the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
      }),
  ),
  egressProxy: Schema.optionalKey(SandboxEgressProxyConfigSchema),
  rules: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(SandboxNetworkRuleSchema)).annotate({
      description:
        'Per-domain transform rules applied to matching outbound HTTPS requests. Replaces all existing rules when provided. Keys may be exact DNS names or a single leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
    }),
  ),
  allow_internet_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
    }),
  ),
}).annotate({
  description:
    'Network configuration update for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting a field clears it.',
})

export type SandboxNetworkUpdateConfig = Schema.Schema.Type<typeof SandboxNetworkUpdateConfigSchema>

export const SandboxAutoResumeEnabledSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Auto-resume enabled flag for paused sandboxes. Default false.' })

export type SandboxAutoResumeEnabled = Schema.Schema.Type<typeof SandboxAutoResumeEnabledSchema>

export const SandboxAutoResumeConfigSchema = Schema.Struct({
  enabled: SandboxAutoResumeEnabledSchema,
}).annotate({ description: 'Auto-resume configuration for paused sandboxes.' })

export type SandboxAutoResumeConfig = Schema.Schema.Type<typeof SandboxAutoResumeConfigSchema>

export const SandboxPausedRetentionSecondsSchema = Schema.NullOr(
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(3600n),
      Schema.isLessThanOrEqualToBigInt(3153600000n),
    ),
).annotate({
  description:
    'Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically.',
})

export type SandboxPausedRetentionSeconds = Schema.Schema.Type<
  typeof SandboxPausedRetentionSecondsSchema
>

export const SandboxOnTimeoutSchema = Schema.Literals(['kill', 'pause']).annotate({
  description: 'Action taken when the sandbox times out.',
})

export type SandboxOnTimeout = Schema.Schema.Type<typeof SandboxOnTimeoutSchema>

export const SandboxLifecycleSchema = Schema.Struct({
  autoResume: Schema.Boolean.annotate({ description: 'Whether the sandbox can auto-resume.' }),
  onTimeout: SandboxOnTimeoutSchema,
}).annotate({ description: 'Sandbox lifecycle policy returned by sandbox info.' })

export type SandboxLifecycle = Schema.Schema.Type<typeof SandboxLifecycleSchema>

export const EnvdUnresponsiveAtPauseSchema = Schema.Boolean.annotate({
  description:
    'True when the snapshot a paused sandbox would resume from was taken while the sandbox guest agent was not responding. A plain resume of it is refused with 409 and error_code sandbox_snapshot_guest_agent_unresponsive, because restoring that memory would bring the unresponsive agent back; resume it without memory (`memory: false`), which cold-boots the sandbox from its disk. Omitted for a running sandbox and for a snapshot whose agent answered.',
})

export type EnvdUnresponsiveAtPause = Schema.Schema.Type<typeof EnvdUnresponsiveAtPauseSchema>

export const SandboxPauseModeSchema = Schema.Literals(['full', 'filesystem']).annotate({
  description:
    "What the sandbox's latest pause saved. `full` saved the filesystem and the memory, and resuming restores the sandbox where it left off. `filesystem` saved only the filesystem, and resuming reboots the sandbox from disk. Returned for a paused sandbox once its pause has finished, and omitted while it is still pausing.",
})

export type SandboxPauseMode = Schema.Schema.Type<typeof SandboxPauseModeSchema>

export const SandboxLogSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the log entry' }),
  line: Schema.String.annotate({ description: 'Log line content' }),
}).annotate({ description: 'Log entry with timestamp and line' })

export type SandboxLog = Schema.Schema.Type<typeof SandboxLogSchema>

export const LogLevelSchema = Schema.Literals(['debug', 'info', 'warn', 'error']).annotate({
  description: 'State of the sandbox',
})

export type LogLevel = Schema.Schema.Type<typeof LogLevelSchema>

export const SandboxLogEntrySchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the log entry' }),
  message: Schema.String.annotate({ description: 'Log message content' }),
  level: LogLevelSchema,
  fields: Schema.Record(Schema.String, Schema.String),
})

export type SandboxLogEntry = Schema.Schema.Type<typeof SandboxLogEntrySchema>

export const SandboxLogsSchema = Schema.Struct({
  logs: Schema.Array(SandboxLogSchema).annotate({ description: 'Logs of the sandbox' }),
  logEntries: Schema.Array(SandboxLogEntrySchema).annotate({
    description: 'Structured logs of the sandbox',
  }),
})

export type SandboxLogs = Schema.Schema.Type<typeof SandboxLogsSchema>

export const SandboxLogsV2ResponseSchema = Schema.Struct({
  logs: Schema.Array(SandboxLogEntrySchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Sandbox logs structured' }),
})

export type SandboxLogsV2Response = Schema.Schema.Type<typeof SandboxLogsV2ResponseSchema>

export const SandboxMetricSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the metric entry', jsonSchemaDeprecated: true }),
  timestampUnix: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Timestamp of the metric entry in Unix time (seconds since epoch)' }),
  cpuCount: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of CPU cores' }),
  cpuUsedPct: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'CPU usage percentage' }),
  memUsed: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Memory used in bytes' }),
  memTotal: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total memory in bytes' }),
  memCache: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Cached memory (page cache) in bytes' }),
  diskUsed: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Disk used in bytes' }),
  diskTotal: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total disk space in bytes' }),
}).annotate({ description: 'Metric entry with timestamp and line' })

export type SandboxMetric = Schema.Schema.Type<typeof SandboxMetricSchema>

export const SandboxVolumeMountSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the volume' }),
  path: Schema.String.annotate({ description: 'Path of the volume' }),
})

export type SandboxVolumeMount = Schema.Schema.Type<typeof SandboxVolumeMountSchema>

export const SandboxSchema = Schema.Struct({
  templateID: Schema.String.annotate({
    description: 'Identifier of the template from which is the sandbox created',
  }),
  sandboxID: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'Alias of the template' })),
  clientID: Schema.String.annotate({
    description: 'Identifier of the client',
    jsonSchemaDeprecated: true,
  }),
  envdVersion: EnvdVersionSchema,
  envdAccessToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access token used for envd communication' }),
  ),
  trafficAccessToken: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Token required for accessing sandbox via proxy.',
    }),
  ),
  domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Base domain where the sandbox traffic is accessible',
    }),
  ),
  cpuCount: Schema.optionalKey(
    CPUCountSchema.annotate({
      description:
        'Online vCPUs the sandbox runs with. A connect reports the count of the sandbox it returns, which differs from a requested cpuCount when the request was ignored. Absent from older API versions.',
    }),
  ),
  memoryMB: Schema.optionalKey(
    MemoryMBSchema.annotate({
      description:
        "Memory the sandbox runs with in MiB. A connect reports the size of the sandbox it returns, which differs from a requested memoryMB when the request was ignored. While the API does not know a sandbox's size (it was started by an older API version, for example), this reports its boot RAM. Absent from older API versions.",
    }),
  ),
})

export type Sandbox = Schema.Schema.Type<typeof SandboxSchema>

export const SandboxDetailSchema = Schema.Struct({
  templateID: Schema.String.annotate({
    description: 'Identifier of the template from which is the sandbox created',
  }),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'Alias of the template' })),
  sandboxID: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  clientID: Schema.String.annotate({
    description: 'Identifier of the client',
    jsonSchemaDeprecated: true,
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the sandbox was started' }),
  endAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the sandbox will expire' }),
  envdVersion: EnvdVersionSchema,
  envdUnresponsiveAtPause: Schema.optionalKey(EnvdUnresponsiveAtPauseSchema),
  envdAccessToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access token used for envd communication' }),
  ),
  allowInternetAccess: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether internet access was explicitly enabled or disabled for the sandbox. Null means it was not explicitly set.',
    }),
  ),
  domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Base domain where the sandbox traffic is accessible',
    }),
  ),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  metadata: Schema.optionalKey(SandboxMetadataSchema),
  state: SandboxStateSchema,
  network: Schema.optionalKey(SandboxNetworkConfigSchema),
  lifecycle: Schema.optionalKey(SandboxLifecycleSchema),
  pauseMode: Schema.optionalKey(SandboxPauseModeSchema),
  pausedRetentionSeconds: Schema.NullOr(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({
    description:
      'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
  }),
  expiresAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
  }),
  volumeMounts: Schema.optionalKey(Schema.Array(SandboxVolumeMountSchema)),
})

export type SandboxDetail = Schema.Schema.Type<typeof SandboxDetailSchema>

export const SandboxRecordSchema = Schema.Struct({
  templateID: Schema.String.annotate({
    description: 'Identifier of the template from which is the sandbox created',
  }),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'Alias of the template' })),
  sandboxID: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the sandbox was started' }),
  stoppedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Time when the sandbox was stopped' }),
  ),
  domain: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Base domain where the sandbox traffic is accessible',
    }),
  ),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  retentionExpired: Schema.Boolean.annotate({
    description:
      'Whether the sandbox ended more than the fixed retention window ago, so its monitoring and logs data is no longer available',
  }),
  eventsRetentionExpired: Schema.Boolean.annotate({
    description:
      "Whether the sandbox ended more than the team's events retention window ago, so its events data is no longer available",
  }),
})

export type SandboxRecord = Schema.Schema.Type<typeof SandboxRecordSchema>

export const ListedSandboxSchema = Schema.Struct({
  templateID: Schema.String.annotate({
    description: 'Identifier of the template from which is the sandbox created',
  }),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'Alias of the template' })),
  sandboxID: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  clientID: Schema.String.annotate({
    description: 'Identifier of the client',
    jsonSchemaDeprecated: true,
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the sandbox was started' }),
  endAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the sandbox will expire' }),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  metadata: Schema.optionalKey(SandboxMetadataSchema),
  state: SandboxStateSchema,
  envdVersion: EnvdVersionSchema,
  envdUnresponsiveAtPause: Schema.optionalKey(EnvdUnresponsiveAtPauseSchema),
  pausedRetentionSeconds: Schema.NullOr(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({
    description:
      'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
  }),
  expiresAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
  }),
  volumeMounts: Schema.optionalKey(Schema.Array(SandboxVolumeMountSchema)),
})

export type ListedSandbox = Schema.Schema.Type<typeof ListedSandboxSchema>

export const SandboxesWithMetricsSchema = Schema.Struct({
  sandboxes: Schema.Record(Schema.String, SandboxMetricSchema),
})

export type SandboxesWithMetrics = Schema.Schema.Type<typeof SandboxesWithMetricsSchema>

export const SandboxIamTokenSchema = Schema.Struct({
  audience: Schema.String.annotate({
    description: 'Audience of the workload token, stored exactly as provided.',
  }),
  tokenType: Schema.String.annotate({ description: 'Workload token type.' }),
})

export type SandboxIamToken = Schema.Schema.Type<typeof SandboxIamTokenSchema>

export const SandboxIamTokensSchema = Schema.Record(Schema.String, SandboxIamTokenSchema).annotate({
  description: 'Named workload-token definitions, keyed by a caller-chosen token name.',
})

export type SandboxIamTokens = Schema.Schema.Type<typeof SandboxIamTokensSchema>

export const SandboxIamSchema = Schema.Struct({
  tokens: Schema.optionalKey(SandboxIamTokensSchema),
}).annotate({
  description:
    'Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.',
})

export type SandboxIam = Schema.Schema.Type<typeof SandboxIamSchema>

export const NewSandboxSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the required template' }),
  timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(15)))
    .annotate({ description: 'Time to live for the sandbox in seconds.' }),
  cpuCount: Schema.optionalKey(
    CPUCountSchema.annotate({
      description:
        "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
    }),
  ),
  memoryMB: Schema.optionalKey(
    MemoryMBSchema.annotate({
      description:
        "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
    }),
  ),
  autoPause: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Automatically pauses the sandbox after the timeout',
  }),
  autoPauseMemory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
  }),
  autoResume: Schema.optionalKey(SandboxAutoResumeConfigSchema),
  secure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Ignored. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
      jsonSchemaDeprecated: true,
    }),
  ),
  allow_internet_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
    }),
  ),
  network: Schema.optionalKey(SandboxNetworkConfigSchema),
  metadata: Schema.optionalKey(SandboxMetadataSchema),
  envVars: Schema.optionalKey(EnvVarsSchema),
  mcp: Schema.optionalKey(McpSchema),
  iam: Schema.optionalKey(SandboxIamSchema),
  volumeMounts: Schema.optionalKey(Schema.Array(SandboxVolumeMountSchema)),
})

export type NewSandbox = Schema.Schema.Type<typeof NewSandboxSchema>

export const NewSandboxV2Schema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the required template' }),
  timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
    .annotate({ description: 'Time to live for the sandbox in seconds.' }),
  cpuCount: Schema.optionalKey(
    CPUCountSchema.annotate({
      description:
        "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
    }),
  ),
  memoryMB: Schema.optionalKey(
    MemoryMBSchema.annotate({
      description:
        "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
    }),
  ),
  autoPause: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Automatically pauses the sandbox after the timeout',
  }),
  autoPauseMemory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
  }),
  autoResume: Schema.optionalKey(SandboxAutoResumeConfigSchema),
  pausedRetentionSeconds: Schema.optionalKey(SandboxPausedRetentionSecondsSchema),
  allow_internet_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
    }),
  ),
  network: Schema.optionalKey(SandboxNetworkConfigSchema),
  metadata: Schema.optionalKey(SandboxMetadataSchema),
  envVars: Schema.optionalKey(EnvVarsSchema),
  mcp: Schema.optionalKey(McpSchema),
  iam: Schema.optionalKey(SandboxIamSchema),
  volumeMounts: Schema.optionalKey(Schema.Array(SandboxVolumeMountSchema)),
}).annotate({
  description:
    "Sandbox creation request. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
})

export type NewSandboxV2 = Schema.Schema.Type<typeof NewSandboxV2Schema>

export const ResumedSandboxSchema = Schema.Struct({
  timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(15)))
    .annotate({ description: 'Time to live for the sandbox in seconds.' }),
  cpuCount: Schema.optionalKey(
    CPUCountSchema.annotate({
      description:
        "Online vCPU target for the resumed sandbox. Defaults to the snapshot's cpuCount; at most the template's maxCpuCount (fixed-size templates accept only their cpuCount).",
    }),
  ),
  memoryMB: Schema.optionalKey(
    MemoryMBSchema.annotate({
      description:
        "Memory for the resumed sandbox in MiB. Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB.",
    }),
  ),
  autoPause: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Automatically pauses the sandbox after the timeout',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    }),
  ),
})

export type ResumedSandbox = Schema.Schema.Type<typeof ResumedSandboxSchema>

export const ConnectSandboxSchema = Schema.Struct({
  timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Timeout in seconds from the current time after which the sandbox should expire',
  }),
  memory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    }),
  ),
})

export type ConnectSandbox = Schema.Schema.Type<typeof ConnectSandboxSchema>

export const ConnectSandboxV2Schema = Schema.Struct({
  timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
    .annotate({
      description: 'Timeout in seconds from the current time after which the sandbox should expire',
    }),
  memory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    }),
  ),
  memoryMB: Schema.optionalKey(
    MemoryMBSchema.annotate({
      description:
        "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
    }),
  ),
  cpuCount: Schema.optionalKey(
    CPUCountSchema.annotate({
      description:
        "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
    }),
  ),
})

export type ConnectSandboxV2 = Schema.Schema.Type<typeof ConnectSandboxV2Schema>

export const SandboxPausedRetentionRequestSchema = Schema.Struct({
  pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema,
})

export type SandboxPausedRetentionRequest = Schema.Schema.Type<
  typeof SandboxPausedRetentionRequestSchema
>

export const SandboxTimeoutRequestSchema = Schema.Struct({
  timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Timeout in seconds from the current time after which the sandbox should expire',
  }),
})

export type SandboxTimeoutRequest = Schema.Schema.Type<typeof SandboxTimeoutRequestSchema>

export const SandboxRefreshRequestSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(3600),
    ).annotate({ description: 'Duration for which the sandbox should be kept alive in seconds' }),
  ),
})

export type SandboxRefreshRequest = Schema.Schema.Type<typeof SandboxRefreshRequestSchema>

export const SandboxSnapshotRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
    }),
  ),
})

export type SandboxSnapshotRequest = Schema.Schema.Type<typeof SandboxSnapshotRequestSchema>

export const SandboxPauseRequestSchema = Schema.Struct({
  memory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
  }),
  requireHealthyGuest: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
  }),
})

export type SandboxPauseRequest = Schema.Schema.Type<typeof SandboxPauseRequestSchema>

export const SandboxForkRequestSchema = Schema.Struct({
  timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(15)))
    .annotate({ description: 'Time to live for the new forked sandboxes in seconds.' }),
  count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
    }),
})

export type SandboxForkRequest = Schema.Schema.Type<typeof SandboxForkRequestSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Error code' }),
  error_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Machine-readable semantic error code. Not a closed set; initial values: sandbox_capacity_unavailable, sandbox_placement_timeout, sandbox_no_compatible_node, sandbox_create_failed (a node could not create the sandbox this time; retry), sandbox_create_refused (a node refused the sandbox for a reason no retry changes, such as a vcpu count out of bounds in the stored build; a server error, since no request field reaches that check), internal_server_error, secret_limit_reached, idempotency_request_mismatch, idempotency_in_progress, idempotency_outcome_unknown, sandbox_snapshot_guest_agent_unresponsive (a plain resume of a snapshot taken while the sandbox guest agent was not responding; resume it with memory: false).',
    }),
  ),
  message: Schema.String.annotate({ description: 'Error' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const SandboxForkResultSchema = Schema.Struct({
  sandbox: Schema.optionalKey(SandboxSchema),
  error: Schema.optionalKey(ErrorSchema),
}).annotate({
  description:
    'Result of one requested fork. Exactly one of sandbox or error is set: sandbox when the fork started successfully, error when it failed to start.',
})

export type SandboxForkResult = Schema.Schema.Type<typeof SandboxForkResultSchema>

export const TeamMetricSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the metric entry', jsonSchemaDeprecated: true }),
  timestampUnix: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Timestamp of the metric entry in Unix time (seconds since epoch)' }),
  concurrentSandboxes: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of concurrent sandboxes for the team',
  }),
  sandboxStartRate: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Number of sandboxes started per second' }),
}).annotate({ description: 'Team metric with timestamp' })

export type TeamMetric = Schema.Schema.Type<typeof TeamMetricSchema>

export const MaxTeamMetricSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the metric entry', jsonSchemaDeprecated: true }),
  timestampUnix: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Timestamp of the metric entry in Unix time (seconds since epoch)' }),
  value: Schema.Number.annotate({
    description: 'The maximum value of the requested metric in the given interval',
  }),
}).annotate({ description: 'Team metric with timestamp' })

export type MaxTeamMetric = Schema.Schema.Type<typeof MaxTeamMetricSchema>

export const TeamStatusResponseSchema = Schema.Struct({
  isBanned: Schema.Boolean.annotate({ description: 'Whether the team is banned' }),
  isBlocked: Schema.Boolean.annotate({ description: 'Whether the team is blocked' }),
  blockedReason: Schema.NullOr(Schema.String).annotate({
    description: 'Why the team is blocked, if a reason was recorded',
  }),
})

export type TeamStatusResponse = Schema.Schema.Type<typeof TeamStatusResponseSchema>

export const TeamLimitsSchema = Schema.Struct({
  maxLengthHours: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum sandbox lifetime, in hours' }),
  concurrentSandboxes: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum number of sandboxes running at once' }),
  concurrentTemplateBuilds: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum number of template builds running at once' }),
  maxVcpu: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum vCPUs per sandbox' }),
  maxRamMb: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum memory per sandbox, in MiB' }),
  diskMb: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Disk size per sandbox, in MiB' }),
  eventsTtlDays: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of days sandbox events are kept' }),
  defaultFreeDiskSizeMb: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Free disk space a template build gets when it requests none, in MiB',
    }),
  maxFreeDiskSizeMb: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum free disk space a template build may request, in MiB' }),
  apiTeamRpsList: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Requests per second the team may make to list endpoints' }),
  apiTeamRpsDelete: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Requests per second the team may make to delete endpoints' }),
  maxSecrets: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum number of secrets the team may store' }),
}).annotate({ description: "The team's effective resource limits" })

export type TeamLimits = Schema.Schema.Type<typeof TeamLimitsSchema>

export const TeamLimitsResponseSchema = Schema.Struct({ limits: TeamLimitsSchema })

export type TeamLimitsResponse = Schema.Schema.Type<typeof TeamLimitsResponseSchema>

export const ClusterTeamListItemSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  email: Schema.String,
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slug: Schema.optionalKey(Schema.NullOr(Schema.String)),
  isBanned: Schema.Boolean,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ClusterTeamListItem = Schema.Schema.Type<typeof ClusterTeamListItemSchema>

export const ClusterTeamCountSchema = Schema.Struct({
  clusterId: Schema.String.check(Schema.isUUID()),
  teamCount: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of live teams assigned to the cluster' }),
})

export type ClusterTeamCount = Schema.Schema.Type<typeof ClusterTeamCountSchema>

export const ClusterTeamCountListSchema = Schema.Struct({
  items: Schema.Array(ClusterTeamCountSchema),
})

export type ClusterTeamCountList = Schema.Schema.Type<typeof ClusterTeamCountListSchema>

export const ClusterTeamListResponseSchema = Schema.Struct({
  items: Schema.Array(ClusterTeamListItemSchema),
  total: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Number of teams assigned to the cluster, ignoring limit and offset',
    }),
})

export type ClusterTeamListResponse = Schema.Schema.Type<typeof ClusterTeamListResponseSchema>

export const AdminSandboxKillResultSchema = Schema.Struct({
  killedCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of sandboxes successfully killed',
  }),
  failedCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of sandboxes that failed to kill',
  }),
})

export type AdminSandboxKillResult = Schema.Schema.Type<typeof AdminSandboxKillResultSchema>

export const AdminSandboxStateSchema = Schema.Literals(['running', 'paused', 'killed']).annotate({
  description: "State after the sandbox's latest create, resume, pause or kill event",
})

export type AdminSandboxState = Schema.Schema.Type<typeof AdminSandboxStateSchema>

export const AdminSandboxSchema = Schema.Struct({
  sandboxID: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  teamID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the team that owns the sandbox',
  }),
  state: AdminSandboxStateSchema,
})

export type AdminSandbox = Schema.Schema.Type<typeof AdminSandboxSchema>

export const AdminSandboxBuildStatusGroupSchema = Schema.Literals([
  'pending',
  'in_progress',
  'ready',
  'failed',
]).annotate({
  description:
    'Coarse build state derived from the build status: pending (pending,\nwaiting), in_progress (in_progress, building, snapshotting), ready\n(ready, uploaded, success) or failed (any other status)\n',
})

export type AdminSandboxBuildStatusGroup = Schema.Schema.Type<
  typeof AdminSandboxBuildStatusGroupSchema
>

export const AdminSandboxBuildSchema = Schema.Struct({
  buildID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the build',
  }),
  templateID: Schema.String.annotate({
    description: 'Identifier of the snapshot template the build is assigned to',
  }),
  tag: Schema.String.annotate({ description: 'Tag the build is assigned under' }),
  status: Schema.String.annotate({
    description: 'Same value as statusGroup',
    jsonSchemaDeprecated: true,
  }),
  statusGroup: AdminSandboxBuildStatusGroupSchema,
  clusterNodeID: Schema.NullOr(Schema.String).annotate({
    description: 'Node that produced the build, null when it was not recorded',
  }),
  assignedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the build was assigned to the template under this tag' }),
  isCurrent: Schema.Boolean.annotate({
    description:
      "Whether this build is the template's newest ready assignment under\nthe tag, the build a resume uses, regardless of the status filter\n",
  }),
  restorable: Schema.Boolean.annotate({
    description:
      'Whether the restore route would accept this build: it is ready,\nassigned under the default tag, not the current build, and its\nsnapshot template is not deleted\n',
  }),
}).annotate({ description: "A build assigned to a sandbox's snapshot template under a tag" })

export type AdminSandboxBuild = Schema.Schema.Type<typeof AdminSandboxBuildSchema>

export const AdminSandboxBuildListSchema = Schema.Struct({
  items: Schema.Array(AdminSandboxBuildSchema),
  total: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Number of assignments matching the tag and status filter, ignoring limit and offset',
    }),
  snapshotTemplateID: Schema.NullOr(Schema.String).annotate({
    description:
      "Identifier of the template that holds the sandbox's snapshot, null\nwhen the sandbox has no snapshot\n",
  }),
})

export type AdminSandboxBuildList = Schema.Schema.Type<typeof AdminSandboxBuildListSchema>

export const AdminSandboxBuildRestoreRequestSchema = Schema.Struct({
  buildID: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
  }),
})

export type AdminSandboxBuildRestoreRequest = Schema.Schema.Type<
  typeof AdminSandboxBuildRestoreRequestSchema
>

export const AdminSandboxBuildRestoreResultSchema = Schema.Struct({
  sandboxID: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  templateID: Schema.String.annotate({
    description: 'Identifier of the snapshot template that received the assignment',
  }),
  buildID: Schema.String.check(Schema.isUUID()).annotate({
    description: "Build that is now the template's current default build",
  }),
  assignedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the new assignment was written' }),
  previousBuildID: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Build that was current before the restore, null when there was none',
  }),
})

export type AdminSandboxBuildRestoreResult = Schema.Schema.Type<
  typeof AdminSandboxBuildRestoreResultSchema
>

export const AdminSandboxOverviewTeamSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the team' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'Name of the team' }),
  email: Schema.NullOr(Schema.String).annotate({ description: 'Contact email of the team' }),
}).annotate({ description: 'The team the sandbox belongs to' })

export type AdminSandboxOverviewTeam = Schema.Schema.Type<typeof AdminSandboxOverviewTeamSchema>

export const AdminSandboxPauseKindSchema = Schema.Literals(['memory', 'filesystem']).annotate({
  description:
    'What a pause kept: memory is a full snapshot that resumes where the\nsandbox left off, filesystem keeps only the root filesystem and boots\nit again on resume\n',
})

export type AdminSandboxPauseKind = Schema.Schema.Type<typeof AdminSandboxPauseKindSchema>

export const AdminSandboxLastPauseSchema = Schema.Struct({
  kind: AdminSandboxPauseKindSchema.annotate({
    description: 'Kind of snapshot the most recent pause took',
  }),
  autoPause: Schema.Boolean.annotate({
    description:
      'Whether the sandbox pauses instead of being killed on timeout, as of the most recent pause',
  }),
  autoPauseKind: AdminSandboxPauseKindSchema.annotate({
    description: 'Kind of snapshot an auto-pause takes, as of the most recent pause',
  }),
}).annotate({
  description:
    'The snapshot as the most recent pause left it. A resume can change\nwhether the sandbox auto-pauses without rewriting it, and restoring an\nolder build does not change it.\n',
})

export type AdminSandboxLastPause = Schema.Schema.Type<typeof AdminSandboxLastPauseSchema>

export const AdminSandboxOverviewBuildSchema = Schema.Struct({
  buildId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the build',
  }),
  templateId: Schema.String.annotate({
    description: 'Identifier of the snapshot template the build is assigned to',
  }),
  tag: Schema.String.annotate({ description: 'Tag the build is assigned under' }),
  status: Schema.String.annotate({
    description: 'Same value as statusGroup',
    jsonSchemaDeprecated: true,
  }),
  statusGroup: Schema.NullOr(AdminSandboxBuildStatusGroupSchema).annotate({
    description: 'Coarse build state, null when the stored group is not one of the known values',
  }),
  clusterNodeId: Schema.NullOr(Schema.String).annotate({
    description: 'Node that produced the build, null when it was not recorded',
  }),
  assignedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the build was assigned to the template under the tag' }),
  isCurrent: Schema.Boolean.annotate({
    description: 'Always true, the newest assignment is the one the template resolves to',
  }),
  restorable: Schema.Boolean.annotate({
    description: 'Always false, the newest assignment is already current',
  }),
}).annotate({
  description: "The newest default-tag build assignment of a sandbox's snapshot template",
})

export type AdminSandboxOverviewBuild = Schema.Schema.Type<typeof AdminSandboxOverviewBuildSchema>

export const AdminSandboxOverviewSchema = Schema.Struct({
  sandboxId: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  team: AdminSandboxOverviewTeamSchema,
  snapshotTemplateId: Schema.NullOr(Schema.String).annotate({
    description:
      "Template that holds the sandbox's snapshot, null when the sandbox has no snapshot",
  }),
  lastPause: Schema.NullOr(AdminSandboxLastPauseSchema).annotate({
    description: 'What the most recent pause recorded, null when the sandbox has no snapshot',
  }),
  latestBuild: Schema.NullOr(AdminSandboxOverviewBuildSchema).annotate({
    description:
      'Newest default-tag build assignment of the snapshot template, null\nwhen there is no snapshot or no assignment\n',
  }),
  buildCount: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of default-tag build assignments of the snapshot template' }),
}).annotate({
  description:
    'Who owns a sandbox and what its snapshot holds, read from the database:\nthe team, the snapshot template and its most recent pause, and the\nnewest default-tag build assignment of that template\n',
})

export type AdminSandboxOverview = Schema.Schema.Type<typeof AdminSandboxOverviewSchema>

export const AdminTeamRunningSandboxCountsSchema = Schema.Record(
  Schema.String,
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    ),
).annotate({
  description:
    'Cached live sandbox index count keyed by team ID. Counts may briefly\ninclude sandboxes transitioning out of running; teams without indexed\nsandboxes are omitted.\n',
})

export type AdminTeamRunningSandboxCounts = Schema.Schema.Type<
  typeof AdminTeamRunningSandboxCountsSchema
>

export const AdminBuildCancelResultSchema = Schema.Struct({
  cancelledCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of builds successfully cancelled',
  }),
  failedCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of builds that failed to cancel',
  }),
})

export type AdminBuildCancelResult = Schema.Schema.Type<typeof AdminBuildCancelResultSchema>

export const AdminTeamListSortFieldSchema = Schema.Literals([
  'name',
  'email',
  'createdAt',
  'runningSandboxes',
]).annotate({
  description:
    'Column to order by, with newer teams first among equal values. Omit it\nto list the newest teams first.\n',
})

export type AdminTeamListSortField = Schema.Schema.Type<typeof AdminTeamListSortFieldSchema>

export const AdminTeamListRequestSchema = Schema.Struct({
  projectIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Only list these teams. An empty list matches no team; omit it to list every team.',
    }),
  ),
  search: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A team ID, as a UUID or public project ID, matches that team exactly. Any other text matches a substring of the email, name or slug, ignoring case.',
    }),
  ),
  hideBanned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Leave out banned teams',
  }),
  hideBlocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Leave out blocked teams',
  }),
  createdAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Only list teams created at or after this time' }),
  ),
  createdBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Only list teams created at or before this time' }),
  ),
  sortBy: Schema.optionalKey(AdminTeamListSortFieldSchema),
  sortOrder: Schema.optionalKey(
    OrderDirectionSchema.annotate({ description: 'Ignored when `sortBy` is omitted.' }),
  ),
  limit: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
    .annotate({ description: 'Maximum number of teams to return' }),
  offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Number of matching teams to skip' }),
})

export type AdminTeamListRequest = Schema.Schema.Type<typeof AdminTeamListRequestSchema>

export const AdminTeamListItemSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  email: Schema.String,
  name: Schema.String,
  isBanned: Schema.Boolean,
  isBlocked: Schema.Boolean,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  memberCount: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of users in the team' }),
  runningSandboxCount: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          'Running sandboxes from the same cached snapshot as `GET /admin/sandboxes/running-counts`. Present only when the list is sorted by `runningSandboxes`.',
      }),
  ),
})

export type AdminTeamListItem = Schema.Schema.Type<typeof AdminTeamListItemSchema>

export const AdminTeamListSchema = Schema.Struct({
  items: Schema.Array(AdminTeamListItemSchema),
  total: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of teams matching the filters, ignoring limit and offset' }),
})

export type AdminTeamList = Schema.Schema.Type<typeof AdminTeamListSchema>

export const AdminTeamSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  email: Schema.String,
  name: Schema.String,
  slug: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  isBlocked: Schema.Boolean,
  isBanned: Schema.Boolean,
  blockedReason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sandboxSchedulingLabels: Schema.Array(Schema.String),
  clusterId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  clusterName: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type AdminTeam = Schema.Schema.Type<typeof AdminTeamSchema>

export const AdminTeamSchedulingLabelsSchema = Schema.Struct({
  labels: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 63, {
        expected: 'a string of at most 63 characters',
      }),
    ),
  )
    .check(Schema.isMaxLength(20))
    .annotate({
      description: "The team's full set of labels. A request's labels replace the current ones.",
    }),
})

export type AdminTeamSchedulingLabels = Schema.Schema.Type<typeof AdminTeamSchedulingLabelsSchema>

export const AdminTeamBanResultSchema = Schema.Struct({
  teamID: Schema.String.check(Schema.isUUID()),
  sandboxesKilled: Schema.Number.check(Schema.isInt()).annotate({
    description: "Number of the team's sandboxes killed",
  }),
  sandboxesFailedToKill: Schema.Number.check(Schema.isInt()).annotate({
    description: "Number of the team's sandboxes that failed to kill",
  }),
  sandboxKillError: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set when the kill step failed or ran out of time; the counts cover what it did until then.',
    }),
  ),
  buildsCancelled: Schema.Number.check(Schema.isInt()).annotate({
    description: "Number of the team's builds cancelled",
  }),
  buildsFailedToCancel: Schema.Number.check(Schema.isInt()).annotate({
    description: "Number of the team's builds that failed to cancel",
  }),
  buildCancelError: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set when the cancel step failed or ran out of time; the counts cover what it did until then.',
    }),
  ),
}).annotate({
  description:
    "The outcome of banning one team. The ban is stored before the team's\nsandboxes are killed and its builds cancelled, so it holds even when\neither step fails.\n",
})

export type AdminTeamBanResult = Schema.Schema.Type<typeof AdminTeamBanResultSchema>

export const AdminTeamsBanRequestSchema = Schema.Struct({
  teamIDs: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
    Schema.isUnique(),
  ),
})

export type AdminTeamsBanRequest = Schema.Schema.Type<typeof AdminTeamsBanRequestSchema>

export const AdminTeamBanFailureSchema = Schema.Struct({
  teamID: Schema.String.check(Schema.isUUID()),
  error: Schema.String,
})

export type AdminTeamBanFailure = Schema.Schema.Type<typeof AdminTeamBanFailureSchema>

export const AdminTeamsBanResultSchema = Schema.Struct({
  banned: Schema.Array(AdminTeamBanResultSchema).annotate({
    description:
      'Teams whose ban is stored, with the outcome of killing their sandboxes and cancelling their builds',
  }),
  notFound: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Requested teams that do not exist',
  }),
  failed: Schema.Array(AdminTeamBanFailureSchema).annotate({
    description:
      'Teams whose ban could not be stored or put into force; retrying repeats every step',
  }),
})

export type AdminTeamsBanResult = Schema.Schema.Type<typeof AdminTeamsBanResultSchema>

export const AdminTemplateTeamSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the team that owns the template',
  }),
  name: Schema.String.annotate({ description: 'Name of the team' }),
  email: Schema.String.annotate({ description: 'Contact email of the team' }),
})

export type AdminTemplateTeam = Schema.Schema.Type<typeof AdminTemplateTeamSchema>

export const AdminTemplateAliasSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the alias' }),
  templateID: Schema.String.annotate({
    description: 'Identifier of the template the alias resolves to',
  }),
  alias: Schema.String.annotate({ description: 'The alias' }),
  namespace: Schema.NullOr(Schema.String).annotate({
    description: 'Namespace of the alias, or null for an alias that resolves for every team',
  }),
  isRenamable: Schema.Boolean.annotate({
    description: 'Whether building the template under another name replaces the alias',
  }),
})

export type AdminTemplateAlias = Schema.Schema.Type<typeof AdminTemplateAliasSchema>

export const AdminTemplateAliasesSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  public: Schema.Boolean.annotate({ description: 'Whether the template is public' }),
  team: AdminTemplateTeamSchema,
  aliases: Schema.Array(AdminTemplateAliasSchema).annotate({
    description: 'All aliases of the template, those without a namespace first',
  }),
})

export type AdminTemplateAliases = Schema.Schema.Type<typeof AdminTemplateAliasesSchema>

export const AdminTemplateAliasResolveRequestSchema = Schema.Struct({
  namespace: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Namespace to resolve each name in, next to the alias without a namespace',
  }),
  names: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(200), Schema.isUnique())
    .annotate({ description: 'Aliases to resolve, matched exactly' }),
})

export type AdminTemplateAliasResolveRequest = Schema.Schema.Type<
  typeof AdminTemplateAliasResolveRequestSchema
>

export const AdminResolvedTemplateAliasSchema = Schema.Struct({
  alias: Schema.String.annotate({ description: 'The alias' }),
  namespace: Schema.NullOr(Schema.String).annotate({
    description: 'Namespace of the alias, or null for an alias that resolves for every team',
  }),
})

export type AdminResolvedTemplateAlias = Schema.Schema.Type<typeof AdminResolvedTemplateAliasSchema>

export const AdminResolvedTemplateSchema = Schema.Struct({
  templateID: Schema.String.annotate({
    description: 'Identifier of the template that holds the alias',
  }),
  public: Schema.Boolean.annotate({ description: 'Whether the template is public' }),
  aliases: Schema.optionalKey(
    Schema.Array(AdminResolvedTemplateAliasSchema).annotate({
      description: 'Every alias of the template, in any namespace',
    }),
  ),
})

export type AdminResolvedTemplate = Schema.Schema.Type<typeof AdminResolvedTemplateSchema>

export const AdminTemplateAliasResolutionSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name as given' }),
  naked: Schema.NullOr(AdminResolvedTemplateSchema).annotate({
    description:
      'The template holding the name as an alias without a namespace, null when none does',
  }),
  namespaced: Schema.NullOr(AdminResolvedTemplateSchema).annotate({
    description: 'The template holding the name in the requested namespace, null when none does',
  }),
})

export type AdminTemplateAliasResolution = Schema.Schema.Type<
  typeof AdminTemplateAliasResolutionSchema
>

export const AdminTemplateAliasResolveResponseSchema = Schema.Struct({
  results: Schema.Array(AdminTemplateAliasResolutionSchema).annotate({
    description: 'One entry per requested name, in request order',
  }),
})

export type AdminTemplateAliasResolveResponse = Schema.Schema.Type<
  typeof AdminTemplateAliasResolveResponseSchema
>

export const AdminTemplateAliasCreateRequestSchema = Schema.Struct({
  templateID: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Identifier of the template the alias resolves to' }),
  alias: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'The alias, without a namespace or tag' }),
})

export type AdminTemplateAliasCreateRequest = Schema.Schema.Type<
  typeof AdminTemplateAliasCreateRequestSchema
>

export const AdminTemplateAliasDeletedSchema = Schema.Struct({
  aliasID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the removed alias',
  }),
  templateID: Schema.String.annotate({
    description: 'Identifier of the template the alias resolved to',
  }),
  alias: Schema.String.annotate({ description: 'The removed alias' }),
})

export type AdminTemplateAliasDeleted = Schema.Schema.Type<typeof AdminTemplateAliasDeletedSchema>

export const AdminDefaultTemplateSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the default template' }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Description of the default template',
  }),
})

export type AdminDefaultTemplate = Schema.Schema.Type<typeof AdminDefaultTemplateSchema>

export const AdminDefaultTemplateCreateRequestSchema = Schema.Struct({
  templateID: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Identifier of the template to make a default template' }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'Description of the default template; blank is stored as none' }),
  ),
})

export type AdminDefaultTemplateCreateRequest = Schema.Schema.Type<
  typeof AdminDefaultTemplateCreateRequestSchema
>

export const AdminDefaultTemplateUpdateRequestSchema = Schema.Struct({
  description: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ).annotate({ description: 'New description of the default template; null or blank clears it' }),
})

export type AdminDefaultTemplateUpdateRequest = Schema.Schema.Type<
  typeof AdminDefaultTemplateUpdateRequestSchema
>

export const TemplateBuildStatusSchema = Schema.Literals([
  'building',
  'waiting',
  'ready',
  'error',
]).annotate({ description: 'Status of the template build' })

export type TemplateBuildStatus = Schema.Schema.Type<typeof TemplateBuildStatusSchema>

export const TemplateBuildSchema = Schema.Struct({
  buildID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the build',
  }),
  status: TemplateBuildStatusSchema,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the build was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the build was last updated' }),
  finishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when the build was finished' }),
  ),
  cpuCount: CPUCountSchema,
  maxCpuCount: Schema.optionalKey(
    CPUCountSchema.annotate({
      description: 'Maximum CPU count for resizable templates; absent for fixed-size templates.',
    }),
  ),
  memoryMB: MemoryMBSchema.annotate({
    description:
      "Memory in MiB a sandbox created from this build starts with: the build's memory, or for a snapshot of a grown sandbox the size it was taken at. A create that names no memoryMB starts at this size.",
  }),
  maxMemoryMB: Schema.optionalKey(
    MemoryMBSchema.annotate({
      description:
        "Memory the template's sandboxes can grow to, in MiB; absent for templates whose memory cannot grow.",
    }),
  ),
  diskSizeMB: Schema.optionalKey(DiskSizeMBSchema),
  envdVersion: Schema.optionalKey(EnvdVersionSchema),
})

export type TemplateBuild = Schema.Schema.Type<typeof TemplateBuildSchema>

export const AdminTemplateLookupSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  team: AdminTemplateTeamSchema,
  names: Schema.Array(Schema.String).annotate({
    description: 'Names of the template (namespace/alias format when namespaced)',
  }),
  aliases: Schema.Array(AdminTemplateAliasSchema).annotate({
    description:
      "The template's aliases, those without a namespace first, then by namespace and alias\n",
  }),
  public: Schema.Boolean.annotate({ description: 'Whether the template is public' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the template was created' }),
  lastSpawnedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Time when the template was last used' }),
  spawnCount: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of times the template was used' }),
  isSnapshot: Schema.Boolean.annotate({
    description: 'Whether the template is a snapshot of a sandbox',
  }),
  snapshotSandboxID: Schema.NullOr(Schema.String).annotate({
    description: 'The sandbox a snapshot template was taken from',
  }),
  matchedBuildID: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The build the query matched, when it was a build ID',
  }),
  builds: Schema.Array(TemplateBuildSchema).annotate({
    description: "The template's newest builds of any tag and status, newest first, at most 100",
  }),
})

export type AdminTemplateLookup = Schema.Schema.Type<typeof AdminTemplateLookupSchema>

export const VolumeTokenSchema = Schema.Struct({ token: Schema.String })

export type VolumeToken = Schema.Schema.Type<typeof VolumeTokenSchema>

export const TemplateSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  buildID: Schema.String.annotate({
    description: 'Identifier of the last successful build for given template',
  }),
  cpuCount: CPUCountSchema,
  maxCpuCount: Schema.optionalKey(
    CPUCountSchema.annotate({
      description: 'Maximum CPU count for resizable templates; absent for fixed-size templates.',
    }),
  ),
  memoryMB: MemoryMBSchema.annotate({
    description:
      "Memory in MiB a sandbox created from this template starts with: the build's memory, or for a snapshot template of a grown sandbox the size it was taken at. A create that names no memoryMB starts at this size.",
  }),
  maxMemoryMB: Schema.optionalKey(
    MemoryMBSchema.annotate({
      description:
        "Memory the template's sandboxes can grow to, in MiB; absent for templates whose memory cannot grow.",
    }),
  ),
  diskSizeMB: DiskSizeMBSchema,
  public: Schema.Boolean.annotate({
    description: 'Whether the template is public or only accessible by the team',
  }),
  aliases: Schema.Array(Schema.String).annotate({
    description: 'Aliases of the template',
    jsonSchemaDeprecated: true,
  }),
  names: Schema.Array(Schema.String).annotate({
    description: 'Names of the template (namespace/alias format when namespaced)',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the template was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the template was last updated' }),
  createdBy: Schema.NullOr(TeamUserSchema),
  lastSpawnedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Time when the template was last used' }),
  spawnCount: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of times the template was used' }),
  buildCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of times the template was built',
  }),
  envdVersion: EnvdVersionSchema,
  buildStatus: TemplateBuildStatusSchema,
  isDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the template is one of the platform's default templates. A default template owned by another team carries zero or null usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`).\n",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the template' }),
  ),
})

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateSearchResponseSchema = Schema.Struct({
  data: Schema.Array(TemplateSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor of the next page, or null on the last page',
  }),
})

export type TemplateSearchResponse = Schema.Schema.Type<typeof TemplateSearchResponseSchema>

export const BuildStatusSchema = Schema.Literals(['building', 'failed', 'success']).annotate({
  description: 'Build status as the builds list reports it.',
})

export type BuildStatus = Schema.Schema.Type<typeof BuildStatusSchema>

export const ListedBuildSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the build.' }),
  template: Schema.String.annotate({
    description: 'Template alias when present, otherwise template ID.',
  }),
  templateId: Schema.String.annotate({ description: 'Identifier of the template.' }),
  status: BuildStatusSchema,
  statusMessage: Schema.NullOr(Schema.String).annotate({
    description: 'Failure message when status is `failed`, otherwise `null`.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Build creation timestamp in RFC3339 format.' }),
  finishedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
  cpuCount: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'CPU cores configured for the build.' }),
  memoryMB: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Memory in MiB configured for the build.' }),
  diskSizeMB: Schema.NullOr(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({ description: 'Disk size in MiB configured for the build, if recorded.' }),
  envdVersion: Schema.NullOr(Schema.String).annotate({
    description: 'envd version the build was created with, if recorded.',
  }),
})

export type ListedBuild = Schema.Schema.Type<typeof ListedBuildSchema>

export const BuildsListResponseSchema = Schema.Struct({
  data: Schema.Array(ListedBuildSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
  }),
})

export type BuildsListResponse = Schema.Schema.Type<typeof BuildsListResponseSchema>

export const BuildStatusItemSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the build.' }),
  status: BuildStatusSchema,
  finishedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
  statusMessage: Schema.NullOr(Schema.String).annotate({
    description: 'Failure message when status is `failed`, otherwise `null`.',
  }),
})

export type BuildStatusItem = Schema.Schema.Type<typeof BuildStatusItemSchema>

export const BuildsStatusesResponseSchema = Schema.Struct({
  buildStatuses: Schema.Array(BuildStatusItemSchema).annotate({
    description: 'List of build statuses',
  }),
})

export type BuildsStatusesResponse = Schema.Schema.Type<typeof BuildsStatusesResponseSchema>

export const BuildInfoSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Template names related to this build, if available.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Build creation timestamp in RFC3339 format.' }),
  finishedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
  status: BuildStatusSchema,
  statusMessage: Schema.NullOr(Schema.String).annotate({
    description: 'Failure message when status is `failed`, otherwise `null`.',
  }),
})

export type BuildInfo = Schema.Schema.Type<typeof BuildInfoSchema>

export const TemplateRequestResponseV3Schema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  buildID: Schema.String.annotate({
    description: 'Identifier of the last successful build for given template',
  }),
  public: Schema.Boolean.annotate({
    description: 'Whether the template is public or only accessible by the team',
  }),
  names: Schema.Array(Schema.String).annotate({ description: 'Names of the template' }),
  tags: Schema.Array(Schema.String).annotate({
    description: 'Tags assigned to the template build',
  }),
  aliases: Schema.Array(Schema.String).annotate({
    description: 'Aliases of the template',
    jsonSchemaDeprecated: true,
  }),
})

export type TemplateRequestResponseV3 = Schema.Schema.Type<typeof TemplateRequestResponseV3Schema>

export const TemplateBuildWithTagsSchema = (() => {
  const M0 = TemplateBuildSchema
  const M1 = Schema.Struct({
    tags: Schema.Array(Schema.String).annotate({
      description:
        'Tags of the template that point at this build. A tag points at the latest ready build it was assigned to, the build a sandbox created with that tag starts from.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TemplateBuildWithTags = Schema.Schema.Type<typeof TemplateBuildWithTagsSchema>

export const TemplateV2Schema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  names: Schema.Array(Schema.String).annotate({
    description: 'Names of the template (namespace/alias format when namespaced)',
  }),
  public: Schema.Boolean.annotate({
    description: 'Whether the template is public or only accessible by the team',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the template was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the template was last updated' }),
  createdBy: Schema.NullOr(TeamUserSchema),
  lastSpawnedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Time when the template was last used' }),
  spawnCount: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of times the template was used' }),
  buildCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of times the template was built',
  }),
  isDefault: Schema.Boolean.annotate({
    description: "Whether the template is one of the platform's default templates",
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the template' }),
  ),
  buildStatus: TemplateBuildStatusSchema,
  defaultBuild: Schema.optionalKey(TemplateBuildSchema),
}).annotate({
  description:
    'A template with its default build. `defaultBuild` is the build a sandbox created without a tag starts from, the latest ready build tagged default; it is absent until such a build is ready. `buildStatus` is the status of the latest build tagged default in any state: it is `building` while a rebuild runs, although sandboxes still start from the default build.\n',
})

export type TemplateV2 = Schema.Schema.Type<typeof TemplateV2Schema>

export const TemplateWithBuildsSchema = (() => {
  const M0 = TemplateSchema
  const M1 = Schema.Struct({
    builds: Schema.Array(TemplateBuildSchema).annotate({
      description: 'List of builds for the template',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TemplateWithBuilds = Schema.Schema.Type<typeof TemplateWithBuildsSchema>

export const TemplateAliasResponseSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  public: Schema.Boolean.annotate({
    description: 'Whether the template is public or only accessible by the team',
  }),
})

export type TemplateAliasResponse = Schema.Schema.Type<typeof TemplateAliasResponseSchema>

export const TemplateStepSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Type of the step' }),
  args: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Arguments for the step' }),
  filesHash: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/)).annotate({
      description: 'Hash of the files used in the step (lowercase hex SHA-256)',
    }),
  ),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the step should be forced to run regardless of the cache',
  }),
}).annotate({ description: 'Step in the template build process' })

export type TemplateStep = Schema.Schema.Type<typeof TemplateStepSchema>

export const TemplateBuildRequestV3Schema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'Name of the template. Can include a tag with colon separator (e.g. "my-template" or "my-template:v1"). If tag is included, it will be treated as if the tag was provided in the tags array.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags to assign to the template build' }),
  ),
  alias: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'Alias of the template. Deprecated, use name instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  teamID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
      jsonSchemaDeprecated: true,
    }),
  ),
  cpuCount: Schema.optionalKey(CPUCountSchema),
  maxCpuCount: Schema.optionalKey(
    CPUCountSchema.annotate({
      description:
        "Maximum CPU count the template's sandboxes can be resized to; makes the template resizable. Must be at least cpuCount.",
    }),
  ),
  memoryMB: Schema.optionalKey(MemoryMBSchema),
  maxMemoryMB: Schema.optionalKey(
    MemoryMBSchema.annotate({
      description:
        "Memory the template's sandboxes can grow to, in MiB. memoryMB is what they boot with; the rest is added when a sandbox asks for it. Must be at least memoryMB, and the difference a multiple of 128 MiB.",
    }),
  ),
  minFreeDiskMb: Schema.optionalKey(MinFreeDiskMbSchema),
})

export type TemplateBuildRequestV3 = Schema.Schema.Type<typeof TemplateBuildRequestV3Schema>

export const AWSRegistrySchema = Schema.Struct({
  type: Schema.Literal('aws').annotate({ description: 'Type of registry authentication' }),
  awsAccessKeyId: Schema.String.annotate({
    description: 'AWS Access Key ID for ECR authentication',
  }),
  awsSecretAccessKey: Schema.String.annotate({
    description: 'AWS Secret Access Key for ECR authentication',
  }),
  awsRegion: Schema.String.annotate({
    description: 'AWS Region where the ECR registry is located',
  }),
})

export type AWSRegistry = Schema.Schema.Type<typeof AWSRegistrySchema>

export const GCPRegistrySchema = Schema.Struct({
  type: Schema.Literal('gcp').annotate({ description: 'Type of registry authentication' }),
  serviceAccountJson: Schema.String.annotate({
    description: 'Service Account JSON for GCP authentication',
  }),
})

export type GCPRegistry = Schema.Schema.Type<typeof GCPRegistrySchema>

export const GeneralRegistrySchema = Schema.Struct({
  type: Schema.Literal('registry').annotate({ description: 'Type of registry authentication' }),
  username: Schema.String.annotate({ description: 'Username to use for the registry' }),
  password: Schema.String.annotate({ description: 'Password to use for the registry' }),
})

export type GeneralRegistry = Schema.Schema.Type<typeof GeneralRegistrySchema>

export const FromImageRegistrySchema = Schema.Union([
  (() => {
    const M0 = AWSRegistrySchema
    const M1 = Schema.Struct({ type: Schema.Literal('aws') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GCPRegistrySchema
    const M1 = Schema.Struct({ type: Schema.Literal('gcp') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GeneralRegistrySchema
    const M1 = Schema.Struct({ type: Schema.Literal('registry') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type FromImageRegistry = Schema.Schema.Type<typeof FromImageRegistrySchema>

export const TemplateBuildStartV2Schema = Schema.Struct({
  fromImage: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Image to use as a base for the template build' }),
  ),
  fromTemplate: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Template to use as a base for the template build' }),
  ),
  fromImageRegistry: Schema.optionalKey(FromImageRegistrySchema),
  force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the whole build should be forced to run regardless of the cache',
  }),
  steps: Schema.Array(TemplateStepSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'List of steps to execute in the template build' }),
  startCmd: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Start command to execute in the template after the build',
    }),
  ),
  readyCmd: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ready check command to execute in the template after the build',
    }),
  ),
}).annotate({
  description: 'Exactly one of fromImage or fromTemplate must be given and non-empty.',
})

export type TemplateBuildStartV2 = Schema.Schema.Type<typeof TemplateBuildStartV2Schema>

export const TemplateBuildFileUploadSchema = Schema.Struct({
  present: Schema.Boolean.annotate({
    description: 'Whether the file is already present in the cache',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url where the file should be uploaded to' }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Request headers that must be sent with the upload request',
    }),
  ),
})

export type TemplateBuildFileUpload = Schema.Schema.Type<typeof TemplateBuildFileUploadSchema>

export const BuildLogEntrySchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the log entry' }),
  message: Schema.String.annotate({ description: 'Log message content' }),
  level: LogLevelSchema,
  step: Schema.optionalKey(
    Schema.String.annotate({ description: 'Step in the build process related to the log entry' }),
  ),
})

export type BuildLogEntry = Schema.Schema.Type<typeof BuildLogEntrySchema>

export const BuildStatusReasonSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'Message with the status reason, currently reporting only for error status',
  }),
  step: Schema.optionalKey(Schema.String.annotate({ description: 'Step that failed' })),
  logEntries: Schema.Array(BuildLogEntrySchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Log entries related to the status reason' }),
})

export type BuildStatusReason = Schema.Schema.Type<typeof BuildStatusReasonSchema>

export const TemplateBuildInfoSchema = Schema.Struct({
  logs: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'Build logs (always empty since the V1 build path was removed, use logEntries)',
      jsonSchemaDeprecated: true,
    }),
  logEntries: Schema.Array(BuildLogEntrySchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Build logs structured' }),
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  buildID: Schema.String.annotate({ description: 'Identifier of the build' }),
  status: TemplateBuildStatusSchema,
  reason: Schema.optionalKey(BuildStatusReasonSchema),
})

export type TemplateBuildInfo = Schema.Schema.Type<typeof TemplateBuildInfoSchema>

export const TemplateBuildLogsResponseSchema = Schema.Struct({
  logs: Schema.Array(BuildLogEntrySchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Build logs structured' }),
})

export type TemplateBuildLogsResponse = Schema.Schema.Type<typeof TemplateBuildLogsResponseSchema>

export const LogsDirectionSchema = Schema.Literals(['forward', 'backward']).annotate({
  description: 'Direction of the logs that should be returned',
})

export type LogsDirection = Schema.Schema.Type<typeof LogsDirectionSchema>

export const LogsSourceSchema = Schema.Literals(['temporary', 'persistent']).annotate({
  description: 'Source of the logs that should be returned',
})

export type LogsSource = Schema.Schema.Type<typeof LogsSourceSchema>

export const NodeStatusSchema = Schema.Literals([
  'ready',
  'draining',
  'connecting',
  'unhealthy',
  'standby',
  'shutting_down',
  'not_ready',
]).annotate({
  description:
    'Status of the node.\n- standby: the node refuses new sandboxes and keeps serving the ones it holds; it can return to ready.\n- not_ready: the node is starting and cannot take new work yet. It becomes ready by itself and cannot be set through the API.\n',
})

export type NodeStatus = Schema.Schema.Type<typeof NodeStatusSchema>

export const NodeStatusChangeSchema = Schema.Struct({
  clusterID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the cluster' }),
  ),
  status: NodeStatusSchema,
  owner: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 63, {
        expected: 'a string of at most 63 characters',
      }),
    ).annotate({
      description: 'Owner of a standby override; required to release a standby that carries one',
    }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Apply the status and owner regardless of the recorded owner',
    }),
  ),
})

export type NodeStatusChange = Schema.Schema.Type<typeof NodeStatusChangeSchema>

export const DiskMetricsSchema = Schema.Struct({
  mountPoint: Schema.String.annotate({ description: 'Mount point of the disk' }),
  device: Schema.String.annotate({ description: 'Device name' }),
  filesystemType: Schema.String.annotate({ description: 'Filesystem type (e.g., ext4, xfs)' }),
  usedBytes: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Used space in bytes' }),
  totalBytes: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Total space in bytes' }),
})

export type DiskMetrics = Schema.Schema.Type<typeof DiskMetricsSchema>

export const NodeMetricsSchema = Schema.Struct({
  allocatedCPU: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Number of allocated CPU cores',
  }),
  cpuPercent: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Node CPU usage percentage',
  }),
  cpuCount: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Total number of CPU cores on the node',
  }),
  allocatedMemoryBytes: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Amount of allocated memory in bytes' }),
  memoryUsedBytes: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Node memory used in bytes' }),
  memoryTotalBytes: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Total node memory in bytes' }),
  hugePagesTotal: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Total number of preallocated hugepages on the node' }),
  hugePagesUsed: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Number of hugepages in use (total - free)' }),
  hugePagesReserved: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Number of reserved hugepages (committed but not yet faulted)' }),
  hugePageSizeBytes: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Size of a single hugepage in bytes' }),
  disks: Schema.Array(DiskMetricsSchema).annotate({
    description: 'Detailed metrics for each disk/mount point',
  }),
}).annotate({ description: 'Node metrics' })

export type NodeMetrics = Schema.Schema.Type<typeof NodeMetricsSchema>

export const MachineInfoSchema = Schema.Struct({
  cpuFamily: Schema.String.annotate({ description: 'CPU family of the node' }),
  cpuModel: Schema.String.annotate({ description: 'CPU model of the node' }),
  cpuModelName: Schema.String.annotate({ description: 'CPU model name of the node' }),
  cpuArchitecture: Schema.String.annotate({ description: 'CPU architecture of the node' }),
})

export type MachineInfo = Schema.Schema.Type<typeof MachineInfoSchema>

export const NodeSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Version of the orchestrator' }),
  commit: Schema.String.annotate({ description: 'Commit of the orchestrator' }),
  id: Schema.String.annotate({ description: 'Identifier of the node' }),
  serviceInstanceID: Schema.String.annotate({
    description: 'Service instance identifier of the node',
  }),
  clusterID: Schema.String.annotate({ description: 'Identifier of the cluster' }),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the node status was last changed' }),
  statusOwner: Schema.optionalKey(
    Schema.String.annotate({ description: 'Owner recorded by the current standby override' }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Capabilities of the orchestrator build, for example park-owner',
    }),
  ),
  sandboxCount: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Number of sandboxes running on the node',
  }),
  maxSandboxes: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
    }),
  outstandingWork: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    }),
  metrics: NodeMetricsSchema,
  createSuccesses: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Number of sandbox create successes' }),
  createFails: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Number of sandbox create fails' }),
  sandboxStartingCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of starting Sandboxes',
  }),
})

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeSandboxSchema = Schema.Struct({
  teamID: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the team' }),
  sandboxID: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  executionID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the running execution',
  }),
  lifecycleHoldUntil: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Deadline of the operation holding the sandbox's lifecycle, absent when it is not held",
    }),
  ),
  networkMode: Schema.String.annotate({
    description: 'Network the execution runs on, legacy, egress-router or full-router',
  }),
  volumesAttached: Schema.Boolean.annotate({
    description: 'Whether the sandbox runs with managed volumes attached',
  }),
})

export type NodeSandbox = Schema.Schema.Type<typeof NodeSandboxSchema>

export const NodeSandboxesSchema = Schema.Struct({
  nodeID: Schema.String.annotate({ description: 'Identifier of the node' }),
  observedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "Time the node's sandboxes were read" }),
  items: Schema.Array(NodeSandboxSchema),
}).annotate({
  description:
    "The sandboxes the API confirms are running on a node, as the node and the API's records agree on them when read. A guest the node runs for an execution the API records elsewhere, or does not record, is left out.",
})

export type NodeSandboxes = Schema.Schema.Type<typeof NodeSandboxesSchema>

export const NodeDetailSchema = Schema.Struct({
  clusterID: Schema.String.annotate({ description: 'Identifier of the cluster' }),
  version: Schema.String.annotate({ description: 'Version of the orchestrator' }),
  commit: Schema.String.annotate({ description: 'Commit of the orchestrator' }),
  id: Schema.String.annotate({ description: 'Identifier of the node' }),
  serviceInstanceID: Schema.String.annotate({
    description: 'Service instance identifier of the node',
  }),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the node status was last changed' }),
  statusOwner: Schema.optionalKey(
    Schema.String.annotate({ description: 'Owner recorded by the current standby override' }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Capabilities of the orchestrator build, for example park-owner',
    }),
  ),
  sandboxCount: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Number of sandboxes running on the node',
  }),
  maxSandboxes: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
    }),
  outstandingWork: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    }),
  metrics: NodeMetricsSchema,
  createSuccesses: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Number of sandbox create successes' }),
  createFails: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Number of sandbox create fails' }),
})

export type NodeDetail = Schema.Schema.Type<typeof NodeDetailSchema>

export const IdentifierMaskingDetailsSchema = Schema.Struct({
  prefix: Schema.String.annotate({ description: 'Prefix that identifies the token or key type' }),
  valueLength: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Length of the token or key',
  }),
  maskedValuePrefix: Schema.String.annotate({
    description: 'Prefix used in masked version of the token or key',
  }),
  maskedValueSuffix: Schema.String.annotate({
    description: 'Suffix used in masked version of the token or key',
  }),
})

export type IdentifierMaskingDetails = Schema.Schema.Type<typeof IdentifierMaskingDetailsSchema>

export const TeamAPIKeySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the API key' }),
  name: Schema.String.annotate({ description: 'Name of the API key' }),
  mask: IdentifierMaskingDetailsSchema,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of API key creation' }),
  createdBy: Schema.optionalKey(Schema.NullOr(TeamUserSchema)),
  lastUsed: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Last time this API key was used' }),
  ),
})

export type TeamAPIKey = Schema.Schema.Type<typeof TeamAPIKeySchema>

export const CreatedTeamAPIKeySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the API key' }),
  key: Schema.String.annotate({ description: 'Raw value of the API key' }),
  mask: IdentifierMaskingDetailsSchema,
  name: Schema.String.annotate({ description: 'Name of the API key' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of API key creation' }),
  createdBy: Schema.optionalKey(Schema.NullOr(TeamUserSchema)),
  lastUsed: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Last time this API key was used' }),
  ),
})

export type CreatedTeamAPIKey = Schema.Schema.Type<typeof CreatedTeamAPIKeySchema>

export const NewTeamAPIKeySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the API key' }),
})

export type NewTeamAPIKey = Schema.Schema.Type<typeof NewTeamAPIKeySchema>

export const UpdateTeamAPIKeySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'New name for the API key' }),
})

export type UpdateTeamAPIKey = Schema.Schema.Type<typeof UpdateTeamAPIKeySchema>

export const AssignedTemplateTagsSchema = Schema.Struct({
  tags: Schema.Array(Schema.String).annotate({ description: 'Assigned tags of the template' }),
  buildID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the build associated with these tags',
  }),
})

export type AssignedTemplateTags = Schema.Schema.Type<typeof AssignedTemplateTagsSchema>

export const TemplateTagSchema = Schema.Struct({
  tag: Schema.String.annotate({ description: 'The tag name' }),
  buildID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the build associated with this tag',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the tag was assigned' }),
})

export type TemplateTag = Schema.Schema.Type<typeof TemplateTagSchema>

export const TemplateTagAssignmentSchema = Schema.Struct({
  assignmentId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the tag assignment event.',
  }),
  buildId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the assigned build.',
  }),
  assignedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the tag was assigned to the build.' }),
  buildCreatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the assigned build was created.' }),
  buildFinishedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Time when the assigned build finished.' }),
})

export type TemplateTagAssignment = Schema.Schema.Type<typeof TemplateTagAssignmentSchema>

export const TemplateTagGroupSchema = Schema.Struct({
  tag: Schema.String.annotate({ description: 'Template tag name.' }),
  assignments: Schema.Array(TemplateTagAssignmentSchema).annotate({
    description: 'Ready assignment events for this tag, sorted latest first.',
  }),
  hasMore: Schema.Boolean.annotate({
    description:
      'Whether more ready assignment events exist beyond the requested assignment limit.',
  }),
})

export type TemplateTagGroup = Schema.Schema.Type<typeof TemplateTagGroupSchema>

export const TemplateTagGroupsResponseSchema = Schema.Struct({
  tags: Schema.Array(TemplateTagGroupSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description:
      'Cursor to pass as `tagsCursor` for the next page, or `null` if there is no next page.',
  }),
})

export type TemplateTagGroupsResponse = Schema.Schema.Type<typeof TemplateTagGroupsResponseSchema>

export const TemplateTagsCountResponseSchema = Schema.Struct({
  total: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total distinct ready tags for the template.' }),
})

export type TemplateTagsCountResponse = Schema.Schema.Type<typeof TemplateTagsCountResponseSchema>

export const TemplateTagExistsResponseSchema = Schema.Struct({
  exists: Schema.Boolean.annotate({
    description: 'Whether the template tag has at least one ready assignment.',
  }),
  normalizedTag: Schema.String.annotate({ description: 'Normalized template tag name.' }),
})

export type TemplateTagExistsResponse = Schema.Schema.Type<typeof TemplateTagExistsResponseSchema>

export const TemplateTagAssignmentsResponseSchema = Schema.Struct({
  data: Schema.Array(TemplateTagAssignmentSchema).annotate({
    description: 'Ready assignment events for the tag, sorted latest first.',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
  }),
})

export type TemplateTagAssignmentsResponse = Schema.Schema.Type<
  typeof TemplateTagAssignmentsResponseSchema
>

export const AssignTemplateTagsRequestSchema = Schema.Struct({
  target: Schema.String.annotate({ description: 'Target template in "name:tag" format' }),
  tags: Schema.Array(Schema.String).annotate({ description: 'Tags to assign to the template' }),
})

export type AssignTemplateTagsRequest = Schema.Schema.Type<typeof AssignTemplateTagsRequestSchema>

export const DeleteTemplateTagsRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the template' }),
  tags: Schema.Array(Schema.String).annotate({ description: 'Tags to delete' }),
})

export type DeleteTemplateTagsRequest = Schema.Schema.Type<typeof DeleteTemplateTagsRequestSchema>

export const VolumeSchema = Schema.Struct({
  volumeID: Schema.String.annotate({ description: 'ID of the volume' }),
  name: Schema.String.annotate({ description: 'Name of the volume' }),
})

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const VolumeAndTokenSchema = Schema.Struct({
  volumeID: Schema.String.annotate({ description: 'ID of the volume' }),
  name: Schema.String.annotate({ description: 'Name of the volume' }),
  token: Schema.String.annotate({
    description: 'Auth token to use for interacting with volume content',
  }),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Domain to use as the destination for volume content requests,\nreplacing the default `api.<E2B_DOMAIN>`. Only returned when the\nteam is connected to a custom (BYOC) cluster; absent otherwise, in\nwhich case the default domain is used.\n',
    }),
  ),
})

export type VolumeAndToken = Schema.Schema.Type<typeof VolumeAndTokenSchema>

export const NewVolumeSchema = Schema.Struct({
  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]+$/)).annotate({
    description: 'Name of the volume',
  }),
})

export type NewVolume = Schema.Schema.Type<typeof NewVolumeSchema>

export const SecretMetadataSchema = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
).annotate({
  description:
    "Customer metadata of the secret. Always present, empty when unset. At most 32 entries; keys are limited to 128 bytes, values to 1024 bytes, and a secret's metadata to 8192 bytes in total.\n",
})

export type SecretMetadata = Schema.Schema.Type<typeof SecretMetadataSchema>

export const SecretSchema = Schema.Struct({
  secretID: Schema.String.annotate({ description: 'Identifier of the secret' }),
  name: Schema.String.annotate({ description: 'Name of the secret, unique within the project' }),
  currentVersion: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Version served to readers that do not name one' }),
  metadata: SecretMetadataSchema,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the secret was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the secret was last updated' }),
}).annotate({ description: 'Metadata of a secret. It never carries the secret value.' })

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const NewSecretSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'Name of the secret, unique within the project. Names are lower-cased before storage and returned in that canonical form; the sec_ prefix is reserved for secret identifiers.\n',
  }),
  value: Schema.String.annotate({
    description:
      "Runtime marker stored as the secret's first version. The runtime resolves it to a value at sandbox egress.",
  }),
  metadata: Schema.optionalKey(SecretMetadataSchema),
})

export type NewSecret = Schema.Schema.Type<typeof NewSecretSchema>

export const SecretUpdateSchema = Schema.Struct({
  value: Schema.String.annotate({
    description:
      "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
  }),
  metadata: Schema.optionalKey(SecretMetadataSchema),
})

export type SecretUpdate = Schema.Schema.Type<typeof SecretUpdateSchema>

export const SandboxEventSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Event unique identifier' }),
  version: Schema.String.annotate({ description: 'Event structure version' }),
  type: Schema.String.annotate({ description: 'Event name' }),
  eventCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: "Category of the event (e.g., 'lifecycle', 'process', etc.)",
      jsonSchemaDeprecated: true,
    }),
  ),
  eventLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Label for the specific event type (e.g., 'sandbox_started', 'process_oom', etc.)",
      jsonSchemaDeprecated: true,
    }),
  ),
  eventData: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Optional JSON data associated with the event',
    }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the event' }),
  sandboxId: Schema.String.annotate({ description: 'Unique identifier for the sandbox' }),
  sandboxExecutionId: Schema.String.annotate({
    description: 'Unique identifier for the sandbox execution',
  }),
  sandboxTemplateId: Schema.String.annotate({
    description: 'Unique identifier for the sandbox template',
  }),
  sandboxBuildId: Schema.String.annotate({
    description: 'Unique identifier for the sandbox build',
  }),
  sandboxTeamId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Team identifier associated with the sandbox',
  }),
}).annotate({ description: 'Sandbox event' })

export type SandboxEvent = Schema.Schema.Type<typeof SandboxEventSchema>

export const WebhookCreateSchema = Schema.Struct({
  name: Schema.String,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  events: Schema.Array(Schema.String),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  signatureSecret: Schema.String.annotate({
    description: 'Secret used to sign the webhook payloads',
  }),
}).annotate({ description: 'Configuration for registering new webhooks' })

export type WebhookCreate = Schema.Schema.Type<typeof WebhookCreateSchema>

export const WebhookCreationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Webhook unique identifier' }),
  name: Schema.String.annotate({ description: 'Webhook user friendly name' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the template was created' }),
  teamId: Schema.String.annotate({ description: 'Unique identifier for the team' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  enabled: Schema.Boolean,
  events: Schema.Array(Schema.String),
}).annotate({ description: 'Webhook creation response' })

export type WebhookCreation = Schema.Schema.Type<typeof WebhookCreationSchema>

export const WebhookDetailSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Webhook unique identifier' }),
  teamId: Schema.String.annotate({ description: 'Unique identifier for the team' }),
  name: Schema.String.annotate({ description: 'Webhook user friendly name' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the template was created' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  enabled: Schema.Boolean,
  events: Schema.Array(Schema.String),
}).annotate({ description: 'Webhook detail response' })

export type WebhookDetail = Schema.Schema.Type<typeof WebhookDetailSchema>

export const WebhookConfigurationSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Webhook user friendly name' })),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  events: Schema.optionalKey(Schema.Array(Schema.String)),
  signatureSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret used to sign the webhook payloads' }),
  ),
}).annotate({ description: 'Configuration for updating existing webhooks' })

export type WebhookConfiguration = Schema.Schema.Type<typeof WebhookConfigurationSchema>

export const WebhookDeliverySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Delivery attempt identifier' }),
  teamId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Team identifier' }),
  webhookId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Webhook configuration identifier',
  }),
  eventId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Sandbox event identifier',
  }),
  sandboxId: Schema.String.annotate({ description: 'Sandbox identifier' }),
  eventType: Schema.String.annotate({ description: 'Sandbox event type' }),
  status: Schema.Literals(['success', 'failed']).annotate({
    description: 'Delivery attempt status',
  }),
  durationMs: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Delivery request duration in milliseconds',
  }),
  requestBody: Schema.String.annotate({ description: 'Serialized webhook request body' }),
  requestHeaders: Schema.String.annotate({
    description: 'JSON-encoded request headers with sensitive values redacted',
  }),
  requestUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'URL attempted for this delivery',
  }),
  responseBody: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Truncated response body, if a response was received',
    }),
  ),
  responseHeaders: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'JSON-encoded response headers, if a response was received',
    }),
  ),
  responseHttpStatusCode: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'HTTP response status code, if a response was received',
    }),
  ),
  errorClass: Schema.NullOr(
    Schema.Literals([
      'http_error',
      'dns_error',
      'timeout',
      'transport_error',
      'request_error',
      'signature_error',
      'canceled',
    ]),
  ).annotate({ description: 'Machine-readable non-HTTP or HTTP failure class' }),
  errorMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Error message for failures without a useful response body',
    }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when the delivery attempt started' }),
}).annotate({ description: 'Webhook delivery attempt' })

export type WebhookDelivery = Schema.Schema.Type<typeof WebhookDeliverySchema>

export const WebhookDeliveryDurationStatsSchema = Schema.Struct({
  minimum: Schema.Number,
  average: Schema.Number,
  maximum: Schema.Number,
}).annotate({ description: 'Webhook delivery duration statistics in milliseconds' })

export type WebhookDeliveryDurationStats = Schema.Schema.Type<
  typeof WebhookDeliveryDurationStatsSchema
>

export const WebhookDeliveryStatsBucketSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  total: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  failed: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  durationMs: WebhookDeliveryDurationStatsSchema,
}).annotate({ description: 'Webhook delivery stats for a time bucket' })

export type WebhookDeliveryStatsBucket = Schema.Schema.Type<typeof WebhookDeliveryStatsBucketSchema>

export const WebhookDeliveryStatsSchema = Schema.Struct({
  buckets: Schema.Array(WebhookDeliveryStatsBucketSchema),
  total: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  failed: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  durationMs: WebhookDeliveryDurationStatsSchema,
}).annotate({ description: 'Webhook delivery aggregate stats' })

export type WebhookDeliveryStats = Schema.Schema.Type<typeof WebhookDeliveryStatsSchema>

export const WebhookDeliveryGroupSchema = Schema.Struct({
  eventId: Schema.String.check(Schema.isUUID()),
  eventType: Schema.String,
  sandboxId: Schema.String,
  attempts: Schema.Array(WebhookDeliverySchema),
}).annotate({ description: 'Webhook delivery attempts grouped by sandbox event' })

export type WebhookDeliveryGroup = Schema.Schema.Type<typeof WebhookDeliveryGroupSchema>

export const WebhookDeliveriesListPayloadSchema = Schema.Struct({
  data: Schema.Array(WebhookDeliveryGroupSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor to pass to the next list request, or null when there is no next page.',
  }),
}).annotate({ description: 'Paginated webhook delivery attempts grouped by event' })

export type WebhookDeliveriesListPayload = Schema.Schema.Type<
  typeof WebhookDeliveriesListPayloadSchema
>

export const ManagementClusterProjectsSchema = Schema.Struct({
  project_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
})

export type ManagementClusterProjects = Schema.Schema.Type<typeof ManagementClusterProjectsSchema>

export const SandboxSettingsSchema = Schema.Struct({
  defaultAllowPublicTraffic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether new sandboxes without an explicit network.allowPublicTraffic accept traffic without a traffic access token. Omission uses the public default. Existing sandboxes, resumes and forks keep their settings.',
    }),
  ),
  defaultExposeLocalhostPorts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether new sandboxes without an explicit network.exposeLocalhostPorts make services listening only on loopback reachable through sandbox URLs. Omission exposes them. Existing sandboxes, resumes and forks keep their settings.',
    }),
  ),
})

export type SandboxSettings = Schema.Schema.Type<typeof SandboxSettingsSchema>

export const ProjectSettingsSchema = Schema.Struct({
  sandboxSettings: SandboxSettingsSchema,
}).annotate({ description: "The project's stored settings. PUT replaces the complete document." })

export type ProjectSettings = Schema.Schema.Type<typeof ProjectSettingsSchema>

export const ManagementProjectSettingsRequestSchema = Schema.Struct({
  revision: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
  settings: ProjectSettingsSchema,
})

export type ManagementProjectSettingsRequest = Schema.Schema.Type<
  typeof ManagementProjectSettingsRequestSchema
>

export const ManagementProjectUpsertRequestSchema = Schema.Struct({
  cluster_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 63, {
      expected: 'a string of at most 63 characters',
    }),
  ).annotate({
    description:
      'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
  }),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Contact address recorded on the project.' }),
}).annotate({
  description:
    "The properties of a project this side stores. Name, slug and email are synchronized on every accepted push. The cluster is fixed at creation.\n\nA project's tier is not among them, and this side assigns none. Limits arrive separately and in full through managementUpsertProjectLimits.",
})

export type ManagementProjectUpsertRequest = Schema.Schema.Type<
  typeof ManagementProjectUpsertRequestSchema
>

export const ManagementProjectSchema = (() => {
  const M0 = ManagementProjectUpsertRequestSchema
  const M1 = Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ManagementProject = Schema.Schema.Type<typeof ManagementProjectSchema>

export const ManagementProjectMemberIdentitySchema = Schema.Struct({
  issuer: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ),
})

export type ManagementProjectMemberIdentity = Schema.Schema.Type<
  typeof ManagementProjectMemberIdentitySchema
>

export const ManagementProjectMemberApplyRequestSchema = Schema.Struct({
  revision: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    ),
  present: Schema.Boolean,
  is_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
  }),
  role: Schema.optionalKey(
    Schema.Literals(['owner', 'member', 'viewer']).annotate({
      description:
        "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
    }),
  ),
  identities: Schema.optionalKey(
    Schema.Array(ManagementProjectMemberIdentitySchema).check(Schema.isMaxLength(16)),
  ),
})

export type ManagementProjectMemberApplyRequest = Schema.Schema.Type<
  typeof ManagementProjectMemberApplyRequestSchema
>

export const ManagementDecidedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'When the caller decided this revision, in RFC 3339. Stored with the revision and used to measure how long the decision took to apply here. Omit it when the caller does not know; the delivery is then counted as origin unknown rather than as zero lag.',
})

export type ManagementDecidedAt = Schema.Schema.Type<typeof ManagementDecidedAtSchema>

export const ManagementProjectBlockRequestSchema = Schema.Struct({
  revision: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
  blocked: Schema.Boolean.annotate({
    description: 'Whether the project is refused billable work.',
  }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason included in blocked-request errors. Cleared when blocked is false.',
    }),
  ),
  decided_at: Schema.optionalKey(ManagementDecidedAtSchema),
}).annotate({
  description:
    'Desired project block state. A newer revision replaces the state, including any intervening manual block or unblock.',
})

export type ManagementProjectBlockRequest = Schema.Schema.Type<
  typeof ManagementProjectBlockRequestSchema
>

export const ManagementProjectBanRequestSchema = Schema.Struct({
  revision: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
  banned: Schema.Boolean.annotate({
    description: 'Whether the project is refused at authentication.',
  }),
  decided_at: Schema.optionalKey(ManagementDecidedAtSchema),
}).annotate({
  description:
    'Desired project ban state. A newer revision replaces the state, including any intervening manual ban or unban.',
})

export type ManagementProjectBanRequest = Schema.Schema.Type<
  typeof ManagementProjectBanRequestSchema
>

export const ManagementProjectLimitsSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    "A project's effective limits, already resolved by the caller. Every field is absolute: this side stores what it is given and performs no arithmetic of its own.\n\nThe minimums below are the contract for what a limit may be, at least as strict as the CHECK constraints on default_limits. project_limits stores the same values under looser constraints on purpose — it is a push target, and a floor that only rejects the impossible keeps a future decision about what is allowed a change to this schema rather than a migration.\n\n`max_disk_size_mb` and `max_free_disk_size_mb` are one ceiling under two names, and either name alone carries it. A caller that sends both must send them equal; a caller that sends neither is refused. Sending both is what a caller does while receivers older than the second name are still running.",
})

export type ManagementProjectLimits = Schema.Schema.Type<typeof ManagementProjectLimitsSchema>

export const ClusterIDParamsSchema = Schema.String.check(Schema.isUUID())
export const RigIDParamsSchema = Schema.String
export const TemplateIDParamsSchema = Schema.String
export const BuildIDParamsSchema = Schema.String
export const SandboxIDParamsSchema = Schema.String
export const TeamIDParamsSchema = Schema.String
export const NodeIDParamsSchema = Schema.String
export const ApiKeyIDParamsSchema = Schema.String
export const AliasIDParamsSchema = Schema.String.check(Schema.isUUID())
export const SnapshotIDParamsSchema = Schema.String.annotate({
  description: 'Identifier of the snapshot (template ID)',
})
export const TagParamsSchema = Schema.String.annotate({ description: 'Tag name' })
export const TagQueryParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)
export const TagAssignmentLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(6)))
export const TagGroupsLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
export const TagGroupsCursorParamsSchema = Schema.String
export const TagGroupsSearchParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9._-]*$/),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)
export const TagGroupsSortParamsSchema = Schema.Literals([
  'latest_desc',
  'latest_asc',
  'name_asc',
  'name_desc',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('latest_desc')))
export const TagAssignmentsLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
export const TagAssignmentsCursorParamsSchema = Schema.String
export const PaginationLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const PaginationNextTokenParamsSchema = Schema.String
export const TemplatesSearchParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
export const TemplatesSortParamsSchema = Schema.Literals([
  'created_at_desc',
  'created_at_asc',
  'updated_at_desc',
  'updated_at_asc',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at_desc')))
export const TemplatesPublicParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const TemplatesCursorParamsSchema = Schema.String
export const TemplatesLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
export const BuildIDOrTemplateParamsSchema = Schema.String
export const BuildStatusesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(BuildStatusSchema)),
    ),
  ),
)
export const TemplateBuildStatusesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(TemplateBuildStatusSchema).check(Schema.isUnique())),
    ),
  ),
)
export const TemplateBuildTagsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
    ),
  ),
)
export const BuildsCursorParamsSchema = Schema.String
export const BuildsLimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
export const BuildIDsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(100)),
      ),
    ),
  ),
)
export const VolumeIDParamsSchema = Schema.String
export const SecretIDParamsSchema = Schema.String.annotate({
  description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
})
export const WebhookIDParamsSchema = Schema.String.check(Schema.isUUID())
export const IdempotencyKeyParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
)

export const ShouldRetryHeaderSchema = Schema.Boolean
export const XNextTokenHeaderSchema = Schema.String
export const XTotalRunningHeaderSchema = Schema.Number.check(Schema.isInt32())

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-API-Key' }
export const AuthProviderBearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'access_token',
}
export const AuthProviderTeamAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-Team-ID',
}
export const AdminApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Admin-Token' }
export const AdminJWTAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const AdminTeamAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Team-ID' }

export const _400Response = {
  description: 'Bad request',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _401Response = {
  description: 'Authentication error',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _403Response = {
  description: 'Forbidden',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _404Response = {
  description: 'Not found',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _409Response = {
  description: 'Conflict',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _429Response = {
  description: 'Too many requests',
  headers: {
    'Retry-After': {
      description: 'When present, the number of seconds to wait before retrying the request.',
      required: false,
      schema: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      example: 30,
    },
  },
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _500Response = {
  description: 'Server error',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _501Response = {
  description: 'Not implemented by this deployment',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _502Response = {
  description: 'Backend error',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _503Response = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _504Response = {
  description: 'Backend timeout',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const getHealthHandler = defineHandler({})

export const getTeamsTeamIDMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      end: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({
          description:
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamMetricSchema)),
})

export const getTeamsTeamIDMetricsMaxHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      end: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({
          description:
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
        }),
      ),
      metric: Schema.Literals(['concurrent_sandboxes', 'sandbox_start_rate']),
    }),
  ),
  response: Schema.toStandardSchemaV1(MaxTeamMetricSchema),
})

export const getUnstableTeamsTeamIDStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamStatusResponseSchema),
})

export const getUnstableTeamsTeamIDLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamLimitsResponseSchema),
})

export const getUnstableSandboxesSandboxIDRecordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  response: Schema.toStandardSchemaV1(SandboxRecordSchema),
})

export const getUnstableTemplatesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
      sort: Schema.Literals([
        'created_at_desc',
        'created_at_asc',
        'updated_at_desc',
        'updated_at_asc',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at_desc'))),
      public: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateSearchResponseSchema),
})

export const getUnstableBuildsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      build_id_or_template: Schema.optionalKey(Schema.String),
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(BuildStatusSchema)),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsListResponseSchema),
})

export const getUnstableBuildsStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      build_ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsStatusesResponseSchema),
})

export const getUnstableBuildsBuildIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buildID: Schema.String })),
  response: Schema.toStandardSchemaV1(BuildInfoSchema),
})

export const getUnstableAdminSandboxesSandboxIDOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminSandboxOverviewSchema),
})

export const getUnstableAdminSandboxesSandboxIDBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      statusGroup: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AdminSandboxBuildStatusGroupSchema)),
        ),
      ),
      tag: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
      order: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ description: 'Sort direction' }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdminSandboxBuildListSchema),
})

export const postUnstableAdminSandboxesSandboxIDBuildsRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(AdminSandboxBuildRestoreRequestSchema),
  response: Schema.toStandardSchemaV1(AdminSandboxBuildRestoreResultSchema),
})

export const getUnstableManagementTelemetryNamesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TelemetryNamesSchema),
})

export const deleteUnstableManagementClustersClusterIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const deleteUnstableManagementClustersClusterIDRegistrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getUnstableManagementClustersClusterIDProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ManagementClusterProjectsSchema),
})

export const putUnstableManagementClustersClusterIDDeletionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getUnstableManagementClustersClusterIDDestroyReadinessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const putUnstableManagementProjectsProjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ManagementProjectUpsertRequestSchema),
  response: Schema.toStandardSchemaV1(ManagementProjectSchema),
})

export const deleteUnstableManagementProjectsProjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const putUnstableManagementProjectsProjectIDMembersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectID: Schema.String.check(Schema.isUUID()),
      userID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ManagementProjectMemberApplyRequestSchema),
})

export const putUnstableManagementProjectsProjectIDLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ManagementProjectLimitsSchema),
})

export const putUnstableManagementProjectsProjectIDSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ManagementProjectSettingsRequestSchema),
})

export const putUnstableManagementProjectsProjectIDBlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ManagementProjectBlockRequestSchema),
})

export const putUnstableManagementProjectsProjectIDBanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ManagementProjectBanRequestSchema),
})

export const postUnstableAdminTeamsQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminTeamListRequestSchema),
  response: Schema.toStandardSchemaV1(AdminTeamListSchema),
})

export const postUnstableAdminTeamsBansHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminTeamsBanRequestSchema),
  response: Schema.toStandardSchemaV1(AdminTeamsBanResultSchema),
})

export const getUnstableAdminTeamsTeamIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(AdminTeamSchema),
})

export const putUnstableAdminTeamsTeamIDSchedulingLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(AdminTeamSchedulingLabelsSchema),
  response: Schema.toStandardSchemaV1(AdminTeamSchedulingLabelsSchema),
})

export const putUnstableAdminTeamsTeamIDBanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(AdminTeamBanResultSchema),
})

export const deleteUnstableAdminTeamsTeamIDBanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
})

export const getUnstableAdminClustersTeamCountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ClusterTeamCountListSchema),
})

export const getUnstableAdminClustersClusterIDTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      sortBy: Schema.Literals(['createdAt', 'name']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('createdAt')),
      ),
      sortOrder: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClusterTeamListResponseSchema),
})

export const getUnstableAdminTemplatesAliasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      nextToken: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AdminTemplateAliasesSchema)),
})

export const postUnstableAdminTemplatesAliasesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminTemplateAliasCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AdminTemplateAliasSchema),
})

export const postUnstableAdminTemplatesAliasesResolveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminTemplateAliasResolveRequestSchema),
  response: Schema.toStandardSchemaV1(AdminTemplateAliasResolveResponseSchema),
})

export const deleteUnstableAdminTemplatesAliasesAliasIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ aliasID: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AdminTemplateAliasDeletedSchema),
})

export const postUnstableAdminTemplatesDefaultsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminDefaultTemplateCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AdminDefaultTemplateSchema),
})

export const deleteUnstableAdminTemplatesDefaultsTemplateIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
})

export const patchUnstableAdminTemplatesDefaultsTemplateIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  json: Schema.toStandardSchemaV1(AdminDefaultTemplateUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AdminDefaultTemplateSchema),
})

export const getUnstableAdminTemplatesLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdminTemplateLookupSchema),
})

export const getSandboxesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ metadata: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ListedSandboxSchema)),
})

export const postSandboxesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewSandboxSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getSandboxesMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandbox_ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String).check(Schema.isMaxLength(100), Schema.isUnique()),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SandboxesWithMetricsSchema),
})

export const getSandboxesSandboxIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SandboxLogsSchema),
})

export const getSandboxesSandboxIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  response: Schema.toStandardSchemaV1(SandboxDetailSchema),
})

export const deleteSandboxesSandboxIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
})

export const getSandboxesSandboxIDMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      end: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({
          description:
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxMetricSchema)),
})

export const postSandboxesSandboxIDPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(SandboxPauseRequestSchema),
})

export const postSandboxesSandboxIDResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(ResumedSandboxSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxesSandboxIDForkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(SandboxForkRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxForkResultSchema)),
})

export const postSandboxesSandboxIDConnectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(ConnectSandboxSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxesSandboxIDTimeoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(SandboxTimeoutRequestSchema),
})

export const putSandboxesSandboxIDPausedRetentionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(SandboxPausedRetentionRequestSchema),
})

export const putSandboxesSandboxIDNetworkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(SandboxNetworkUpdateConfigSchema),
})

export const postSandboxesSandboxIDRefreshesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(SandboxRefreshRequestSchema),
})

export const postSandboxesSandboxIDSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9-]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SandboxSnapshotRequestSchema),
  response: Schema.toStandardSchemaV1(SnapshotInfoSchema),
})

export const getV2SandboxesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SandboxStateSchema)),
        ),
      ),
      order: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ description: 'Sort direction' }),
      startedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      template: Schema.optionalKey(Schema.String),
      nextToken: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ListedSandboxSchema)),
})

export const postV2SandboxesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9-]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NewSandboxV2Schema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getV2SandboxesSandboxIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      direction: Schema.optionalKey(LogsDirectionSchema),
      level: Schema.optionalKey(LogLevelSchema),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SandboxLogsV2ResponseSchema),
})

export const postV2SandboxesSandboxIDConnectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  json: Schema.toStandardSchemaV1(ConnectSandboxV2Schema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getV2TemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamID: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
        }),
      ),
      nextToken: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TemplateSchema)),
})

export const postV2TemplatesTemplateIDBuildsBuildIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ templateID: Schema.String, buildID: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9-]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TemplateBuildStartV2Schema),
})

export const getV2TemplatesTemplateIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  response: Schema.toStandardSchemaV1(TemplateV2Schema),
})

export const patchV2TemplatesTemplateIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  json: Schema.toStandardSchemaV1(TemplateUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(TemplateUpdateResponseSchema),
})

export const getSnapshotsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxID: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter snapshots by source sandbox ID' }),
      ),
      name: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SnapshotInfoSchema)),
})

export const postV3TemplatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9-]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TemplateBuildRequestV3Schema),
  response: Schema.toStandardSchemaV1(TemplateRequestResponseV3Schema),
})

export const getTemplatesTemplateIDFilesHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      templateID: Schema.String,
      hash: Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/)).annotate({
        description: 'Hash of the files (lowercase hex SHA-256)',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateBuildFileUploadSchema),
})

export const getTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamID: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TemplateSchema)),
})

export const getTemplatesTemplateIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nextToken: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateWithBuildsSchema),
})

export const deleteTemplatesTemplateIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
})

export const patchTemplatesTemplateIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  json: Schema.toStandardSchemaV1(TemplateUpdateRequestSchema),
})

export const getTemplatesTemplateIDBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nextToken: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TemplateBuildStatusSchema).check(Schema.isUnique())),
        ),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TemplateBuildWithTagsSchema)),
})

export const getTemplatesTemplateIDBuildsBuildIDStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ templateID: Schema.String, buildID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      logsOffset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      level: Schema.optionalKey(LogLevelSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateBuildInfoSchema),
})

export const getTemplatesTemplateIDBuildsBuildIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ templateID: Schema.String, buildID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      direction: Schema.optionalKey(LogsDirectionSchema),
      level: Schema.optionalKey(LogLevelSchema),
      source: Schema.optionalKey(LogsSourceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateBuildLogsResponseSchema),
})

export const postTemplatesTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9-]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AssignTemplateTagsRequestSchema),
  response: Schema.toStandardSchemaV1(AssignedTemplateTagsSchema),
})

export const deleteTemplatesTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteTemplateTagsRequestSchema),
})

export const getTemplatesTemplateIDTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TemplateTagSchema)),
})

export const getTemplatesTemplateIDTagsGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignmentLimit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(6))),
      tagsLimit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      tagsCursor: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9._-]*$/),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      ),
      sort: Schema.Literals(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('latest_desc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateTagGroupsResponseSchema),
})

export const getTemplatesTemplateIDTagsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  response: Schema.toStandardSchemaV1(TemplateTagsCountResponseSchema),
})

export const getTemplatesTemplateIDTagsExistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateTagExistsResponseSchema),
})

export const getTemplatesTemplateIDTagsTagAssignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      templateID: Schema.String,
      tag: Schema.String.annotate({ description: 'Tag name' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateTagAssignmentsResponseSchema),
})

export const getTemplatesAliasesAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ alias: Schema.String.annotate({ description: 'Template alias' }) }),
  ),
  response: Schema.toStandardSchemaV1(TemplateAliasResponseSchema),
})

export const getDefaultTemplatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TemplateSchema)),
})

export const getNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NodeSchema)),
})

export const getNodesNodeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nodeID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(NodeDetailSchema),
})

export const postNodesNodeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nodeID: Schema.String })),
  json: Schema.toStandardSchemaV1(NodeStatusChangeSchema),
})

export const getNodesNodeIDSandboxesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nodeID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(NodeSandboxesSchema),
})

export const postAdminTeamsTeamIDSandboxesKillHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(AdminSandboxKillResultSchema),
})

export const getAdminSandboxesRunningCountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AdminTeamRunningSandboxCountsSchema),
})

export const getAdminSandboxesSandboxIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminSandboxSchema),
})

export const postAdminTeamsTeamIDBuildsCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(AdminBuildCancelResultSchema),
})

export const getAdminTeamsTeamIDApiKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamAPIKeySchema)),
})

export const postAdminTeamsTeamIDApiKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(NewTeamAPIKeySchema),
  response: Schema.toStandardSchemaV1(CreatedTeamAPIKeySchema),
})

export const deleteAdminTeamsTeamIDApiKeysApiKeyIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()), apiKeyID: Schema.String }),
  ),
})

export const getApiKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TeamAPIKeySchema)),
})

export const postApiKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewTeamAPIKeySchema),
  response: Schema.toStandardSchemaV1(CreatedTeamAPIKeySchema),
})

export const deleteApiKeysApiKeyIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKeyID: Schema.String })),
})

export const patchApiKeysApiKeyIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKeyID: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTeamAPIKeySchema),
})

export const getVolumesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(VolumeSchema)),
})

export const postVolumesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewVolumeSchema),
  response: Schema.toStandardSchemaV1(VolumeAndTokenSchema),
})

export const getVolumesVolumeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.String })),
  response: Schema.toStandardSchemaV1(VolumeAndTokenSchema),
})

export const deleteVolumesVolumeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.String })),
})

export const getSecretsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nextToken: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SecretSchema)),
})

export const postSecretsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9-]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NewSecretSchema),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const getSecretsSecretIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      secretID: Schema.String.annotate({
        description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const postSecretsSecretIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      secretID: Schema.String.annotate({
        description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SecretUpdateSchema),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const deleteSecretsSecretIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      secretID: Schema.String.annotate({
        description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      }),
    }),
  ),
})

export const getClustersClusterIDRigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RigSchema)),
})

export const putClustersClusterIDRigsRigIDCapacityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()), rigID: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RigCapacityChangeSchema),
})

export const deleteClustersClusterIDRigsInstancesInstanceIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()), instanceID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      decrementDesired: Schema.String.check(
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
    }),
  ),
})

export const getClustersClusterIDRigsRigIDInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()), rigID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RigInstanceSchema)),
})

export const getClustersClusterIDRigsRigIDErrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()), rigID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RigErrorSchema)),
})

export const getEventsSandboxesSandboxIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      orderAsc: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxEventSchema)),
})

export const getEventsSandboxesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      orderAsc: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxEventSchema)),
})

export const getEventsWebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(WebhookDetailSchema)),
})

export const postEventsWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebhookCreateSchema),
  response: Schema.toStandardSchemaV1(WebhookCreationSchema),
})

export const getEventsWebhooksWebhookIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookID: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(WebhookDetailSchema),
})

export const deleteEventsWebhooksWebhookIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookID: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchEventsWebhooksWebhookIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookID: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(WebhookConfigurationSchema),
  response: Schema.toStandardSchemaV1(WebhookDetailSchema),
})

export const getEventsWebhooksWebhookIDDeliveriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      orderAsc: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      deliveryStatus: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['success', 'failed']))),
        ),
      ),
      eventType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookDeliveriesListPayloadSchema),
})

export const getEventsWebhooksWebhookIDStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookDeliveryStatsSchema),
})
