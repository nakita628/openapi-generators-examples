import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const TelemetryTeamNameSchema = Type.Object(
  { name: Type.String(), clusterId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'TelemetryTeamName' },
)

export type TelemetryTeamName = Static<typeof TelemetryTeamNameSchema>

export const TelemetryClusterNameSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    clientId: Type.Optional(Type.String()),
  },
  { ref: 'TelemetryClusterName' },
)

export type TelemetryClusterName = Static<typeof TelemetryClusterNameSchema>

export const TelemetryNamesSchema = Type.Object(
  {
    teams: Type.Record(Type.String(), TelemetryTeamNameSchema),
    clusters: Type.Array(TelemetryClusterNameSchema),
  },
  { ref: 'TelemetryNames' },
)

export type TelemetryNames = Static<typeof TelemetryNamesSchema>

export const RigSchema = Type.Object(
  {
    id: Type.String({ description: 'Rig identifier (e.g. "default")' }),
    provider: Type.String({ description: 'Cloud provider backing the rig ("aws" or "gcp")' }),
    resourceID: Type.String({
      description:
        'Canonical cloud resource ID of the scaling group backing the rig (ARN on AWS, self-link on GCP)',
    }),
    capacityDesired: Type.Integer({ description: 'Desired number of instances in the rig' }),
    capacityMin: Type.Optional(
      Type.Integer({
        description:
          "Minimum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
      }),
    ),
    capacityMax: Type.Optional(
      Type.Integer({
        description:
          "Maximum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
      }),
    ),
    capacityCurrent: Type.Integer({
      description: 'Number of instances currently attached to the rig',
    }),
  },
  { ref: 'Rig', description: 'An orchestrator node pool backed by one cloud scaling group' },
)

export type Rig = Static<typeof RigSchema>

export const RigCapacityChangeSchema = Type.Object(
  {
    desired: Type.Integer({
      minimum: 0,
      description: 'Absolute desired number of instances in the rig',
    }),
  },
  { ref: 'RigCapacityChange', description: "Desired capacity to set on the rig's scaling group" },
)

export type RigCapacityChange = Static<typeof RigCapacityChangeSchema>

export const RigInstanceSchema = Type.Object(
  {
    id: Type.String({
      description:
        'Provider instance ID (EC2 instance ID on AWS, instance name on GCP), also the node ID the orchestrator reports',
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the provider created the instance. Omitted while the instance is transitioning.',
      }),
    ),
    transitioning: Type.Boolean({
      description:
        'The provider is creating, deleting, recreating or otherwise mutating the instance',
    }),
    terminating: Type.Boolean({
      description: 'The instance is on its way out of the group and can never become healthy again',
    }),
  },
  { ref: 'RigInstance', description: "An instance attached to a rig's scaling group" },
)

export type RigInstance = Static<typeof RigInstanceSchema>

export const RigErrorSchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time', description: 'When the error occurred' }),
    code: Type.String({
      description: 'Provider-specific error code (e.g. ZONE_RESOURCE_POOL_EXHAUSTED, Failed)',
    }),
    message: Type.String({ description: 'Human-readable error message' }),
    instance: Type.Optional(Type.String({ description: 'Instance the error relates to, if any' })),
    action: Type.Optional(
      Type.String({
        description: 'Action being performed when the error occurred (e.g. CREATING)',
      }),
    ),
  },
  {
    ref: 'RigError',
    description:
      "Scaling error on the rig's scaling group, e.g. a failed instance creation due to resource exhaustion\n",
  },
)

export type RigError = Static<typeof RigErrorSchema>

export const TeamUserSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Identifier of the user' }),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'Email of the user', deprecated: true, default: null }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TeamUser' },
)

export type TeamUser = Static<typeof TeamUserSchema>

export const TemplateUpdateRequestSchema = Type.Object(
  {
    public: Type.Optional(
      Type.Boolean({
        description: 'Whether the template is public or only accessible by the team',
      }),
    ),
  },
  { ref: 'TemplateUpdateRequest' },
)

export type TemplateUpdateRequest = Static<typeof TemplateUpdateRequestSchema>

export const TemplateUpdateResponseSchema = Type.Object(
  {
    names: Type.Array(Type.String(), {
      description: 'Names of the template (namespace/alias format when namespaced)',
    }),
  },
  { ref: 'TemplateUpdateResponse' },
)

export type TemplateUpdateResponse = Static<typeof TemplateUpdateResponseSchema>

export const CPUCountSchema = Type.Integer({
  ref: 'CPUCount',
  minimum: 1,
  description: 'CPU cores for the sandbox',
})

export type CPUCount = Static<typeof CPUCountSchema>

export const MemoryMBSchema = Type.Integer({
  ref: 'MemoryMB',
  minimum: 128,
  description: 'Memory for the sandbox in MiB',
})

export type MemoryMB = Static<typeof MemoryMBSchema>

export const DiskSizeMBSchema = Type.Integer({
  ref: 'DiskSizeMB',
  minimum: 0,
  description: 'Disk size for the sandbox in MiB',
})

export type DiskSizeMB = Static<typeof DiskSizeMBSchema>

export const MinFreeDiskMbSchema = Type.Integer({
  ref: 'MinFreeDiskMb',
  minimum: 0,
  description:
    "Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum.",
})

export type MinFreeDiskMb = Static<typeof MinFreeDiskMbSchema>

export const EnvdVersionSchema = Type.String({
  ref: 'EnvdVersion',
  description: 'Version of the envd running in the sandbox',
})

export type EnvdVersion = Static<typeof EnvdVersionSchema>

export const SandboxMetadataSchema = Type.Record(
  Type.String(),
  Type.String({ description: 'Metadata of the sandbox' }),
  { ref: 'SandboxMetadata' },
)

export type SandboxMetadata = Static<typeof SandboxMetadataSchema>

export const SandboxStateSchema = Type.Union([Type.Literal('running'), Type.Literal('paused')], {
  ref: 'SandboxState',
  description: 'State of the sandbox',
})

export type SandboxState = Static<typeof SandboxStateSchema>

export const OrderDirectionSchema = Type.Optional(
  Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
    ref: 'OrderDirection',
    description: 'Sort direction',
    default: 'desc',
  }),
)

export type OrderDirection = Static<typeof OrderDirectionSchema>

export const SnapshotInfoSchema = Type.Object(
  {
    snapshotID: Type.String({
      description:
        'Identifier of the snapshot template including the tag. Uses namespace/alias when a name was provided (e.g. team-slug/my-snapshot:default), otherwise falls back to the raw template ID (e.g. abc123:default).',
    }),
    names: Type.Array(Type.String(), {
      description:
        'Full names of the snapshot template including team namespace and tag (e.g. team-slug/my-snapshot:v2)',
    }),
  },
  { ref: 'SnapshotInfo' },
)

export type SnapshotInfo = Static<typeof SnapshotInfoSchema>

export const EnvVarsSchema = Type.Record(
  Type.String(),
  Type.String({ description: 'Environment variables for the sandbox' }),
  { ref: 'EnvVars' },
)

export type EnvVars = Static<typeof EnvVarsSchema>

export const McpSchema = Type.Union([
  Type.Record(Type.String(), Type.Any(), {
    ref: 'Mcp',
    description: 'MCP configuration for the sandbox',
  }),
  Type.Null(),
])

export type Mcp = Static<typeof McpSchema>

export const SandboxEgressProxyTLSConfigSchema = Type.Union([
  Type.Object(
    {
      enabled: Type.Boolean({
        description:
          'Connect to the proxy over TLS. When false, no other field in this object may be set.',
      }),
      serverName: Type.Optional(
        Type.String({
          maxLength: 253,
          description:
            'Name to verify the proxy certificate against, and to send as SNI. Defaults to the host part of address. Set this only when the certificate does not match the address the proxy is reached at.',
        }),
      ),
      caCert: Type.Optional(
        Type.String({
          maxLength: 8192,
          description:
            'One or more PEM-encoded certificates to verify the proxy against, for a proxy fronted by a private CA. These replace the system trust store, which is what is used when this is omitted. The system trust store depends on the host the orchestrator runs on, so set this to get the same verification everywhere.',
        }),
      ),
    },
    {
      ref: 'SandboxEgressProxyTLSConfig',
      description:
        'TLS for the connection to the SOCKS5 proxy. The SOCKS5 negotiation and the tunneled traffic both run inside the TLS session, so the proxy credentials are not sent in the clear. This secures only the hop to the proxy; what the proxy does onward is its own concern. A half-close from the sandbox reaches the proxy as a TLS close_notify, not a TCP FIN, and a proxy that treats close_notify as a full close cuts the reply short.',
    },
  ),
  Type.Null(),
])

export type SandboxEgressProxyTLSConfig = Static<typeof SandboxEgressProxyTLSConfigSchema>

export const SandboxEgressProxyConfigSchema = Type.Union([
  Type.Object(
    {
      address: Type.String({
        description: 'SOCKS5 proxy address in host:port format (e.g. "proxy.example.com:1080").',
      }),
      username: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'Optional SOCKS5 username (RFC 1929), max 255 bytes.',
        }),
      ),
      password: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'Optional SOCKS5 password (RFC 1929), max 255 bytes.',
        }),
      ),
      tls: Type.Optional(SandboxEgressProxyTLSConfigSchema),
    },
    {
      ref: 'SandboxEgressProxyConfig',
      description:
        'SOCKS5 proxy for sandbox egress. Outbound TCP is tunneled through the proxy after allow/deny filtering; the sandbox is unaware. Domain-matched flows use remote DNS (ATYP=domain).',
    },
  ),
  Type.Null(),
])

export type SandboxEgressProxyConfig = Static<typeof SandboxEgressProxyConfigSchema>

export const SandboxNetworkTransformSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'HTTP headers to inject or override in matching requests. An existing header with the same name is replaced. Values are plain strings; secret resolution happens client-side before sending to the API.\n',
      }),
    ),
  },
  {
    ref: 'SandboxNetworkTransform',
    description: 'Transformations applied to matching egress requests before forwarding.',
  },
)

export type SandboxNetworkTransform = Static<typeof SandboxNetworkTransformSchema>

export const SandboxNetworkRuleSchema = Type.Object(
  { transform: Type.Optional(SandboxNetworkTransformSchema) },
  {
    ref: 'SandboxNetworkRule',
    description: 'Transform rule applied to egress requests matching a domain pattern.',
  },
)

export type SandboxNetworkRule = Static<typeof SandboxNetworkRuleSchema>

export const SandboxNetworkConfigSchema = Type.Object(
  {
    allowPublicTraffic: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Whether sandbox URLs accept traffic without the sandbox's traffic access token. When omitted or null on create, the project's default applies, which is true unless the project changed it.",
        }),
        Type.Null(),
      ]),
    ),
    exposeLocalhostPorts: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Whether services listening only on loopback (127.0.0.1, localhost, ::1) inside the sandbox are reachable through sandbox URLs. Services listening on all interfaces are reachable either way. When omitted or null on create, the project's default applies, which is true unless the project changed it. A sandbox keeps the value it was created with through pause and resume. Setting it to false needs a template built with a recent envd: for an older template the create is refused until the template is rebuilt, and a project default of false does not apply, so its sandboxes keep exposing them.",
        }),
        Type.Null(),
      ]),
    ),
    allowOut: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
      }),
    ),
    denyOut: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
      }),
    ),
    dnsServers: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 10,
        description:
          "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to allow the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
      }),
    ),
    egressProxy: Type.Optional(SandboxEgressProxyConfigSchema),
    maskRequestHost: Type.Optional(
      Type.String({ description: 'Specify host mask which will be used for all sandbox requests' }),
    ),
    httpsPorts: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
        maxItems: 128,
        uniqueItems: true,
        description:
          'Sandbox ports that serve HTTPS rather than plaintext HTTP. Affects how the proxy reaches the service inside the sandbox; the public URL is HTTPS either way. Certificates are not verified, so self-signed ones work. The envd port (49983) cannot be listed.',
      }),
    ),
    rules: Type.Optional(
      Type.Record(Type.String(), Type.Array(SandboxNetworkRuleSchema), {
        description:
          'Per-domain transform rules applied to matching outbound HTTPS requests. Keys may be exact DNS names (for example, "api.example.com") or a leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
      }),
    ),
  },
  { ref: 'SandboxNetworkConfig' },
)

export type SandboxNetworkConfig = Static<typeof SandboxNetworkConfigSchema>

export const SandboxNetworkUpdateConfigSchema = Type.Object(
  {
    allowOut: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
      }),
    ),
    denyOut: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
      }),
    ),
    dnsServers: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 10,
        description:
          "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to reset to the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
      }),
    ),
    egressProxy: Type.Optional(SandboxEgressProxyConfigSchema),
    rules: Type.Optional(
      Type.Record(Type.String(), Type.Array(SandboxNetworkRuleSchema), {
        description:
          'Per-domain transform rules applied to matching outbound HTTPS requests. Replaces all existing rules when provided. Keys may be exact DNS names or a single leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
      }),
    ),
    allow_internet_access: Type.Optional(
      Type.Boolean({
        description:
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
      }),
    ),
  },
  {
    ref: 'SandboxNetworkUpdateConfig',
    description:
      'Network configuration update for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting a field clears it.',
  },
)

export type SandboxNetworkUpdateConfig = Static<typeof SandboxNetworkUpdateConfigSchema>

export const SandboxAutoResumeEnabledSchema = Type.Optional(
  Type.Boolean({
    ref: 'SandboxAutoResumeEnabled',
    description: 'Auto-resume enabled flag for paused sandboxes. Default false.',
    default: false,
  }),
)

export type SandboxAutoResumeEnabled = Static<typeof SandboxAutoResumeEnabledSchema>

export const SandboxAutoResumeConfigSchema = Type.Object(
  { enabled: SandboxAutoResumeEnabledSchema },
  {
    ref: 'SandboxAutoResumeConfig',
    description: 'Auto-resume configuration for paused sandboxes.',
  },
)

export type SandboxAutoResumeConfig = Static<typeof SandboxAutoResumeConfigSchema>

export const SandboxPausedRetentionSecondsSchema = Type.Union([
  Type.Integer({
    ref: 'SandboxPausedRetentionSeconds',
    minimum: 3600,
    maximum: 3153600000,
    description:
      'Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically.',
  }),
  Type.Null(),
])

export type SandboxPausedRetentionSeconds = Static<typeof SandboxPausedRetentionSecondsSchema>

export const SandboxOnTimeoutSchema = Type.Union([Type.Literal('kill'), Type.Literal('pause')], {
  ref: 'SandboxOnTimeout',
  description: 'Action taken when the sandbox times out.',
})

export type SandboxOnTimeout = Static<typeof SandboxOnTimeoutSchema>

export const SandboxLifecycleSchema = Type.Object(
  {
    autoResume: Type.Boolean({ description: 'Whether the sandbox can auto-resume.' }),
    onTimeout: SandboxOnTimeoutSchema,
  },
  { ref: 'SandboxLifecycle', description: 'Sandbox lifecycle policy returned by sandbox info.' },
)

export type SandboxLifecycle = Static<typeof SandboxLifecycleSchema>

export const EnvdUnresponsiveAtPauseSchema = Type.Boolean({
  ref: 'EnvdUnresponsiveAtPause',
  description:
    'True when the snapshot a paused sandbox would resume from was taken while the sandbox guest agent was not responding. A plain resume of it is refused with 409 and error_code sandbox_snapshot_guest_agent_unresponsive, because restoring that memory would bring the unresponsive agent back; resume it without memory (`memory: false`), which cold-boots the sandbox from its disk. Omitted for a running sandbox and for a snapshot whose agent answered.',
})

export type EnvdUnresponsiveAtPause = Static<typeof EnvdUnresponsiveAtPauseSchema>

export const SandboxPauseModeSchema = Type.Union(
  [Type.Literal('full'), Type.Literal('filesystem')],
  {
    ref: 'SandboxPauseMode',
    description:
      "What the sandbox's latest pause saved. `full` saved the filesystem and the memory, and resuming restores the sandbox where it left off. `filesystem` saved only the filesystem, and resuming reboots the sandbox from disk. Returned for a paused sandbox once its pause has finished, and omitted while it is still pausing.",
  },
)

export type SandboxPauseMode = Static<typeof SandboxPauseModeSchema>

export const SandboxLogSchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time', description: 'Timestamp of the log entry' }),
    line: Type.String({ description: 'Log line content' }),
  },
  { ref: 'SandboxLog', description: 'Log entry with timestamp and line' },
)

export type SandboxLog = Static<typeof SandboxLogSchema>

export const LogLevelSchema = Type.Union(
  [Type.Literal('debug'), Type.Literal('info'), Type.Literal('warn'), Type.Literal('error')],
  { ref: 'LogLevel', description: 'State of the sandbox' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const SandboxLogEntrySchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time', description: 'Timestamp of the log entry' }),
    message: Type.String({ description: 'Log message content' }),
    level: LogLevelSchema,
    fields: Type.Record(Type.String(), Type.String()),
  },
  { ref: 'SandboxLogEntry' },
)

export type SandboxLogEntry = Static<typeof SandboxLogEntrySchema>

export const SandboxLogsSchema = Type.Object(
  {
    logs: Type.Array(SandboxLogSchema, { description: 'Logs of the sandbox' }),
    logEntries: Type.Array(SandboxLogEntrySchema, {
      description: 'Structured logs of the sandbox',
    }),
  },
  { ref: 'SandboxLogs' },
)

export type SandboxLogs = Static<typeof SandboxLogsSchema>

export const SandboxLogsV2ResponseSchema = Type.Object(
  {
    logs: Type.Optional(
      Type.Array(SandboxLogEntrySchema, { description: 'Sandbox logs structured', default: [] }),
    ),
  },
  { ref: 'SandboxLogsV2Response' },
)

export type SandboxLogsV2Response = Static<typeof SandboxLogsV2ResponseSchema>

export const SandboxMetricSchema = Type.Object(
  {
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp of the metric entry',
      deprecated: true,
    }),
    timestampUnix: Type.Integer({
      description: 'Timestamp of the metric entry in Unix time (seconds since epoch)',
    }),
    cpuCount: Type.Integer({ description: 'Number of CPU cores' }),
    cpuUsedPct: Type.Number({ description: 'CPU usage percentage' }),
    memUsed: Type.Integer({ description: 'Memory used in bytes' }),
    memTotal: Type.Integer({ description: 'Total memory in bytes' }),
    memCache: Type.Integer({ description: 'Cached memory (page cache) in bytes' }),
    diskUsed: Type.Integer({ description: 'Disk used in bytes' }),
    diskTotal: Type.Integer({ description: 'Total disk space in bytes' }),
  },
  { ref: 'SandboxMetric', description: 'Metric entry with timestamp and line' },
)

export type SandboxMetric = Static<typeof SandboxMetricSchema>

export const SandboxVolumeMountSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the volume' }),
    path: Type.String({ description: 'Path of the volume' }),
  },
  { ref: 'SandboxVolumeMount' },
)

export type SandboxVolumeMount = Static<typeof SandboxVolumeMountSchema>

export const SandboxSchema = Type.Object(
  {
    templateID: Type.String({
      description: 'Identifier of the template from which is the sandbox created',
    }),
    sandboxID: Type.String({ description: 'Identifier of the sandbox' }),
    alias: Type.Optional(Type.String({ description: 'Alias of the template' })),
    clientID: Type.String({ description: 'Identifier of the client', deprecated: true }),
    envdVersion: EnvdVersionSchema,
    envdAccessToken: Type.Optional(
      Type.String({ description: 'Access token used for envd communication' }),
    ),
    trafficAccessToken: Type.Optional(
      Type.Union([
        Type.String({ description: 'Token required for accessing sandbox via proxy.' }),
        Type.Null(),
      ]),
    ),
    domain: Type.Optional(
      Type.Union([
        Type.String({ description: 'Base domain where the sandbox traffic is accessible' }),
        Type.Null(),
      ]),
    ),
    cpuCount: Type.Optional(CPUCountSchema),
    memoryMB: Type.Optional(MemoryMBSchema),
  },
  { ref: 'Sandbox' },
)

export type Sandbox = Static<typeof SandboxSchema>

export const SandboxDetailSchema = Type.Object(
  {
    templateID: Type.String({
      description: 'Identifier of the template from which is the sandbox created',
    }),
    alias: Type.Optional(Type.String({ description: 'Alias of the template' })),
    sandboxID: Type.String({ description: 'Identifier of the sandbox' }),
    clientID: Type.String({ description: 'Identifier of the client', deprecated: true }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'Time when the sandbox was started',
    }),
    endAt: Type.String({ format: 'date-time', description: 'Time when the sandbox will expire' }),
    envdVersion: EnvdVersionSchema,
    envdUnresponsiveAtPause: Type.Optional(EnvdUnresponsiveAtPauseSchema),
    envdAccessToken: Type.Optional(
      Type.String({ description: 'Access token used for envd communication' }),
    ),
    allowInternetAccess: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether internet access was explicitly enabled or disabled for the sandbox. Null means it was not explicitly set.',
        }),
        Type.Null(),
      ]),
    ),
    domain: Type.Optional(
      Type.Union([
        Type.String({ description: 'Base domain where the sandbox traffic is accessible' }),
        Type.Null(),
      ]),
    ),
    cpuCount: CPUCountSchema,
    memoryMB: MemoryMBSchema,
    diskSizeMB: DiskSizeMBSchema,
    metadata: Type.Optional(SandboxMetadataSchema),
    state: SandboxStateSchema,
    network: Type.Optional(SandboxNetworkConfigSchema),
    lifecycle: Type.Optional(SandboxLifecycleSchema),
    pauseMode: Type.Optional(SandboxPauseModeSchema),
    pausedRetentionSeconds: Type.Union([
      Type.Integer({
        description:
          'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
      }),
      Type.Null(),
    ]),
    expiresAt: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
      }),
      Type.Null(),
    ]),
    volumeMounts: Type.Optional(Type.Array(SandboxVolumeMountSchema)),
  },
  { ref: 'SandboxDetail' },
)

export type SandboxDetail = Static<typeof SandboxDetailSchema>

export const SandboxRecordSchema = Type.Object(
  {
    templateID: Type.String({
      description: 'Identifier of the template from which is the sandbox created',
    }),
    alias: Type.Optional(Type.String({ description: 'Alias of the template' })),
    sandboxID: Type.String({ description: 'Identifier of the sandbox' }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'Time when the sandbox was started',
    }),
    stoppedAt: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Time when the sandbox was stopped' }),
        Type.Null(),
      ]),
    ),
    domain: Type.Optional(
      Type.Union([
        Type.String({ description: 'Base domain where the sandbox traffic is accessible' }),
        Type.Null(),
      ]),
    ),
    cpuCount: CPUCountSchema,
    memoryMB: MemoryMBSchema,
    diskSizeMB: DiskSizeMBSchema,
    retentionExpired: Type.Boolean({
      description:
        'Whether the sandbox ended more than the fixed retention window ago, so its monitoring and logs data is no longer available',
    }),
    eventsRetentionExpired: Type.Boolean({
      description:
        "Whether the sandbox ended more than the team's events retention window ago, so its events data is no longer available",
    }),
  },
  { ref: 'SandboxRecord' },
)

export type SandboxRecord = Static<typeof SandboxRecordSchema>

export const ListedSandboxSchema = Type.Object(
  {
    templateID: Type.String({
      description: 'Identifier of the template from which is the sandbox created',
    }),
    alias: Type.Optional(Type.String({ description: 'Alias of the template' })),
    sandboxID: Type.String({ description: 'Identifier of the sandbox' }),
    clientID: Type.String({ description: 'Identifier of the client', deprecated: true }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'Time when the sandbox was started',
    }),
    endAt: Type.String({ format: 'date-time', description: 'Time when the sandbox will expire' }),
    cpuCount: CPUCountSchema,
    memoryMB: MemoryMBSchema,
    diskSizeMB: DiskSizeMBSchema,
    metadata: Type.Optional(SandboxMetadataSchema),
    state: SandboxStateSchema,
    envdVersion: EnvdVersionSchema,
    envdUnresponsiveAtPause: Type.Optional(EnvdUnresponsiveAtPauseSchema),
    pausedRetentionSeconds: Type.Union([
      Type.Integer({
        description:
          'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
      }),
      Type.Null(),
    ]),
    expiresAt: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
      }),
      Type.Null(),
    ]),
    volumeMounts: Type.Optional(Type.Array(SandboxVolumeMountSchema)),
  },
  { ref: 'ListedSandbox' },
)

export type ListedSandbox = Static<typeof ListedSandboxSchema>

export const SandboxesWithMetricsSchema = Type.Object(
  { sandboxes: Type.Record(Type.String(), SandboxMetricSchema) },
  { ref: 'SandboxesWithMetrics' },
)

export type SandboxesWithMetrics = Static<typeof SandboxesWithMetricsSchema>

export const SandboxIamTokenSchema = Type.Object(
  {
    audience: Type.String({
      description: 'Audience of the workload token, stored exactly as provided.',
    }),
    tokenType: Type.String({ description: 'Workload token type.' }),
  },
  { ref: 'SandboxIamToken' },
)

export type SandboxIamToken = Static<typeof SandboxIamTokenSchema>

export const SandboxIamTokensSchema = Type.Record(Type.String(), SandboxIamTokenSchema, {
  ref: 'SandboxIamTokens',
  description: 'Named workload-token definitions, keyed by a caller-chosen token name.',
})

export type SandboxIamTokens = Static<typeof SandboxIamTokensSchema>

export const SandboxIamSchema = Type.Object(
  { tokens: Type.Optional(SandboxIamTokensSchema) },
  {
    ref: 'SandboxIam',
    description:
      'Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.',
  },
)

export type SandboxIam = Static<typeof SandboxIamSchema>

export const NewSandboxSchema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the required template' }),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Time to live for the sandbox in seconds.',
        default: 15,
      }),
    ),
    cpuCount: Type.Optional(CPUCountSchema),
    memoryMB: Type.Optional(MemoryMBSchema),
    autoPause: Type.Optional(
      Type.Boolean({
        description: 'Automatically pauses the sandbox after the timeout',
        default: false,
      }),
    ),
    autoPauseMemory: Type.Optional(
      Type.Boolean({
        description:
          'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
        default: true,
      }),
    ),
    autoResume: Type.Optional(SandboxAutoResumeConfigSchema),
    secure: Type.Optional(
      Type.Boolean({
        description:
          "Ignored. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
        deprecated: true,
      }),
    ),
    allow_internet_access: Type.Optional(
      Type.Boolean({
        description:
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
      }),
    ),
    network: Type.Optional(SandboxNetworkConfigSchema),
    metadata: Type.Optional(SandboxMetadataSchema),
    envVars: Type.Optional(EnvVarsSchema),
    mcp: Type.Optional(McpSchema),
    iam: Type.Optional(SandboxIamSchema),
    volumeMounts: Type.Optional(Type.Array(SandboxVolumeMountSchema)),
  },
  { ref: 'NewSandbox' },
)

export type NewSandbox = Static<typeof NewSandboxSchema>

export const NewSandboxV2Schema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the required template' }),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Time to live for the sandbox in seconds.',
        default: 300,
      }),
    ),
    cpuCount: Type.Optional(CPUCountSchema),
    memoryMB: Type.Optional(MemoryMBSchema),
    autoPause: Type.Optional(
      Type.Boolean({
        description: 'Automatically pauses the sandbox after the timeout',
        default: false,
      }),
    ),
    autoPauseMemory: Type.Optional(
      Type.Boolean({
        description:
          'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
        default: true,
      }),
    ),
    autoResume: Type.Optional(SandboxAutoResumeConfigSchema),
    pausedRetentionSeconds: Type.Optional(SandboxPausedRetentionSecondsSchema),
    allow_internet_access: Type.Optional(
      Type.Boolean({
        description:
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
      }),
    ),
    network: Type.Optional(SandboxNetworkConfigSchema),
    metadata: Type.Optional(SandboxMetadataSchema),
    envVars: Type.Optional(EnvVarsSchema),
    mcp: Type.Optional(McpSchema),
    iam: Type.Optional(SandboxIamSchema),
    volumeMounts: Type.Optional(Type.Array(SandboxVolumeMountSchema)),
  },
  {
    ref: 'NewSandboxV2',
    description:
      "Sandbox creation request. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
  },
)

export type NewSandboxV2 = Static<typeof NewSandboxV2Schema>

export const ResumedSandboxSchema = Type.Object(
  {
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Time to live for the sandbox in seconds.',
        default: 15,
      }),
    ),
    cpuCount: Type.Optional(CPUCountSchema),
    memoryMB: Type.Optional(MemoryMBSchema),
    autoPause: Type.Optional(
      Type.Boolean({
        description: 'Automatically pauses the sandbox after the timeout',
        deprecated: true,
      }),
    ),
    memory: Type.Optional(
      Type.Boolean({
        description:
          'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
      }),
    ),
  },
  { ref: 'ResumedSandbox' },
)

export type ResumedSandbox = Static<typeof ResumedSandboxSchema>

export const ConnectSandboxSchema = Type.Object(
  {
    timeout: Type.Integer({
      minimum: 0,
      description: 'Timeout in seconds from the current time after which the sandbox should expire',
    }),
    memory: Type.Optional(
      Type.Boolean({
        description:
          'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
      }),
    ),
  },
  { ref: 'ConnectSandbox' },
)

export type ConnectSandbox = Static<typeof ConnectSandboxSchema>

export const ConnectSandboxV2Schema = Type.Object(
  {
    timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Timeout in seconds from the current time after which the sandbox should expire',
        default: 300,
      }),
    ),
    memory: Type.Optional(
      Type.Boolean({
        description:
          'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
      }),
    ),
    memoryMB: Type.Optional(MemoryMBSchema),
    cpuCount: Type.Optional(CPUCountSchema),
  },
  { ref: 'ConnectSandboxV2' },
)

export type ConnectSandboxV2 = Static<typeof ConnectSandboxV2Schema>

export const SandboxPausedRetentionRequestSchema = Type.Object(
  { pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema },
  { ref: 'SandboxPausedRetentionRequest' },
)

export type SandboxPausedRetentionRequest = Static<typeof SandboxPausedRetentionRequestSchema>

export const SandboxTimeoutRequestSchema = Type.Object(
  {
    timeout: Type.Integer({
      minimum: 0,
      description: 'Timeout in seconds from the current time after which the sandbox should expire',
    }),
  },
  { ref: 'SandboxTimeoutRequest' },
)

export type SandboxTimeoutRequest = Static<typeof SandboxTimeoutRequestSchema>

export const SandboxRefreshRequestSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 3600,
        description: 'Duration for which the sandbox should be kept alive in seconds',
      }),
    ),
  },
  { ref: 'SandboxRefreshRequest' },
)

export type SandboxRefreshRequest = Static<typeof SandboxRefreshRequestSchema>

export const SandboxSnapshotRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
      }),
    ),
    memory: Type.Optional(
      Type.Boolean({
        description:
          "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
      }),
    ),
  },
  { ref: 'SandboxSnapshotRequest' },
)

export type SandboxSnapshotRequest = Static<typeof SandboxSnapshotRequestSchema>

export const SandboxPauseRequestSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.Boolean({
        description:
          'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
        default: true,
      }),
    ),
    requireHealthyGuest: Type.Optional(
      Type.Boolean({
        description:
          'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
        default: false,
      }),
    ),
  },
  { ref: 'SandboxPauseRequest' },
)

export type SandboxPauseRequest = Static<typeof SandboxPauseRequestSchema>

export const SandboxForkRequestSchema = Type.Object(
  {
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Time to live for the new forked sandboxes in seconds.',
        default: 15,
      }),
    ),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
        default: 1,
      }),
    ),
  },
  { ref: 'SandboxForkRequest' },
)

export type SandboxForkRequest = Static<typeof SandboxForkRequestSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code' }),
    error_code: Type.Optional(
      Type.String({
        description:
          'Machine-readable semantic error code. Not a closed set; initial values: sandbox_capacity_unavailable, sandbox_placement_timeout, sandbox_no_compatible_node, sandbox_create_failed (a node could not create the sandbox this time; retry), sandbox_create_refused (a node refused the sandbox for a reason no retry changes, such as a vcpu count out of bounds in the stored build; a server error, since no request field reaches that check), internal_server_error, secret_limit_reached, idempotency_request_mismatch, idempotency_in_progress, idempotency_outcome_unknown, sandbox_snapshot_guest_agent_unresponsive (a plain resume of a snapshot taken while the sandbox guest agent was not responding; resume it with memory: false).',
      }),
    ),
    message: Type.String({ description: 'Error' }),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const SandboxForkResultSchema = Type.Object(
  { sandbox: Type.Optional(SandboxSchema), error: Type.Optional(ErrorSchema) },
  {
    ref: 'SandboxForkResult',
    description:
      'Result of one requested fork. Exactly one of sandbox or error is set: sandbox when the fork started successfully, error when it failed to start.',
  },
)

export type SandboxForkResult = Static<typeof SandboxForkResultSchema>

export const TeamMetricSchema = Type.Object(
  {
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp of the metric entry',
      deprecated: true,
    }),
    timestampUnix: Type.Integer({
      description: 'Timestamp of the metric entry in Unix time (seconds since epoch)',
    }),
    concurrentSandboxes: Type.Integer({
      description: 'The number of concurrent sandboxes for the team',
    }),
    sandboxStartRate: Type.Number({ description: 'Number of sandboxes started per second' }),
  },
  { ref: 'TeamMetric', description: 'Team metric with timestamp' },
)

export type TeamMetric = Static<typeof TeamMetricSchema>

export const MaxTeamMetricSchema = Type.Object(
  {
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp of the metric entry',
      deprecated: true,
    }),
    timestampUnix: Type.Integer({
      description: 'Timestamp of the metric entry in Unix time (seconds since epoch)',
    }),
    value: Type.Number({
      description: 'The maximum value of the requested metric in the given interval',
    }),
  },
  { ref: 'MaxTeamMetric', description: 'Team metric with timestamp' },
)

export type MaxTeamMetric = Static<typeof MaxTeamMetricSchema>

export const TeamStatusResponseSchema = Type.Object(
  {
    isBanned: Type.Boolean({ description: 'Whether the team is banned' }),
    isBlocked: Type.Boolean({ description: 'Whether the team is blocked' }),
    blockedReason: Type.Union([
      Type.String({ description: 'Why the team is blocked, if a reason was recorded' }),
      Type.Null(),
    ]),
  },
  { ref: 'TeamStatusResponse' },
)

export type TeamStatusResponse = Static<typeof TeamStatusResponseSchema>

export const TeamLimitsSchema = Type.Object(
  {
    maxLengthHours: Type.Integer({ description: 'Maximum sandbox lifetime, in hours' }),
    concurrentSandboxes: Type.Integer({
      description: 'Maximum number of sandboxes running at once',
    }),
    concurrentTemplateBuilds: Type.Integer({
      description: 'Maximum number of template builds running at once',
    }),
    maxVcpu: Type.Integer({ description: 'Maximum vCPUs per sandbox' }),
    maxRamMb: Type.Integer({ description: 'Maximum memory per sandbox, in MiB' }),
    diskMb: Type.Integer({ description: 'Disk size per sandbox, in MiB' }),
    eventsTtlDays: Type.Integer({ description: 'Number of days sandbox events are kept' }),
    defaultFreeDiskSizeMb: Type.Integer({
      description: 'Free disk space a template build gets when it requests none, in MiB',
    }),
    maxFreeDiskSizeMb: Type.Integer({
      description: 'Maximum free disk space a template build may request, in MiB',
    }),
    apiTeamRpsList: Type.Integer({
      description: 'Requests per second the team may make to list endpoints',
    }),
    apiTeamRpsDelete: Type.Integer({
      description: 'Requests per second the team may make to delete endpoints',
    }),
    maxSecrets: Type.Integer({ description: 'Maximum number of secrets the team may store' }),
  },
  { ref: 'TeamLimits', description: "The team's effective resource limits" },
)

export type TeamLimits = Static<typeof TeamLimitsSchema>

export const TeamLimitsResponseSchema = Type.Object(
  { limits: TeamLimitsSchema },
  { ref: 'TeamLimitsResponse' },
)

export type TeamLimitsResponse = Static<typeof TeamLimitsResponseSchema>

export const ClusterTeamListItemSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    email: Type.String(),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    slug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isBanned: Type.Boolean(),
    createdAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'ClusterTeamListItem' },
)

export type ClusterTeamListItem = Static<typeof ClusterTeamListItemSchema>

export const ClusterTeamCountSchema = Type.Object(
  {
    clusterId: Type.String({ format: 'uuid' }),
    teamCount: Type.Integer({ description: 'Number of live teams assigned to the cluster' }),
  },
  { ref: 'ClusterTeamCount' },
)

export type ClusterTeamCount = Static<typeof ClusterTeamCountSchema>

export const ClusterTeamCountListSchema = Type.Object(
  { items: Type.Array(ClusterTeamCountSchema) },
  { ref: 'ClusterTeamCountList' },
)

export type ClusterTeamCountList = Static<typeof ClusterTeamCountListSchema>

export const ClusterTeamListResponseSchema = Type.Object(
  {
    items: Type.Array(ClusterTeamListItemSchema),
    total: Type.Integer({
      description: 'Number of teams assigned to the cluster, ignoring limit and offset',
    }),
  },
  { ref: 'ClusterTeamListResponse' },
)

export type ClusterTeamListResponse = Static<typeof ClusterTeamListResponseSchema>

export const AdminSandboxKillResultSchema = Type.Object(
  {
    killedCount: Type.Integer({ description: 'Number of sandboxes successfully killed' }),
    failedCount: Type.Integer({ description: 'Number of sandboxes that failed to kill' }),
  },
  { ref: 'AdminSandboxKillResult' },
)

export type AdminSandboxKillResult = Static<typeof AdminSandboxKillResultSchema>

export const AdminSandboxStateSchema = Type.Union(
  [Type.Literal('running'), Type.Literal('paused'), Type.Literal('killed')],
  {
    ref: 'AdminSandboxState',
    description: "State after the sandbox's latest create, resume, pause or kill event",
  },
)

export type AdminSandboxState = Static<typeof AdminSandboxStateSchema>

export const AdminSandboxSchema = Type.Object(
  {
    sandboxID: Type.String({ description: 'Identifier of the sandbox' }),
    teamID: Type.String({
      format: 'uuid',
      description: 'Identifier of the team that owns the sandbox',
    }),
    state: AdminSandboxStateSchema,
  },
  { ref: 'AdminSandbox' },
)

export type AdminSandbox = Static<typeof AdminSandboxSchema>

export const AdminSandboxBuildStatusGroupSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('in_progress'),
    Type.Literal('ready'),
    Type.Literal('failed'),
  ],
  {
    ref: 'AdminSandboxBuildStatusGroup',
    description:
      'Coarse build state derived from the build status: pending (pending,\nwaiting), in_progress (in_progress, building, snapshotting), ready\n(ready, uploaded, success) or failed (any other status)\n',
  },
)

export type AdminSandboxBuildStatusGroup = Static<typeof AdminSandboxBuildStatusGroupSchema>

export const AdminSandboxBuildSchema = Type.Object(
  {
    buildID: Type.String({ format: 'uuid', description: 'Identifier of the build' }),
    templateID: Type.String({
      description: 'Identifier of the snapshot template the build is assigned to',
    }),
    tag: Type.String({ description: 'Tag the build is assigned under' }),
    status: Type.String({ description: 'Same value as statusGroup', deprecated: true }),
    statusGroup: AdminSandboxBuildStatusGroupSchema,
    clusterNodeID: Type.Union([
      Type.String({ description: 'Node that produced the build, null when it was not recorded' }),
      Type.Null(),
    ]),
    assignedAt: Type.String({
      format: 'date-time',
      description: 'When the build was assigned to the template under this tag',
    }),
    isCurrent: Type.Boolean({
      description:
        "Whether this build is the template's newest ready assignment under\nthe tag, the build a resume uses, regardless of the status filter\n",
    }),
    restorable: Type.Boolean({
      description:
        'Whether the restore route would accept this build: it is ready,\nassigned under the default tag, not the current build, and its\nsnapshot template is not deleted\n',
    }),
  },
  {
    ref: 'AdminSandboxBuild',
    description: "A build assigned to a sandbox's snapshot template under a tag",
  },
)

export type AdminSandboxBuild = Static<typeof AdminSandboxBuildSchema>

export const AdminSandboxBuildListSchema = Type.Object(
  {
    items: Type.Array(AdminSandboxBuildSchema),
    total: Type.Integer({
      description:
        'Number of assignments matching the tag and status filter, ignoring limit and offset',
    }),
    snapshotTemplateID: Type.Union([
      Type.String({
        description:
          "Identifier of the template that holds the sandbox's snapshot, null\nwhen the sandbox has no snapshot\n",
      }),
      Type.Null(),
    ]),
  },
  { ref: 'AdminSandboxBuildList' },
)

export type AdminSandboxBuildList = Static<typeof AdminSandboxBuildListSchema>

export const AdminSandboxBuildRestoreRequestSchema = Type.Object(
  {
    buildID: Type.String({
      format: 'uuid',
      description:
        "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
    }),
  },
  { ref: 'AdminSandboxBuildRestoreRequest' },
)

export type AdminSandboxBuildRestoreRequest = Static<typeof AdminSandboxBuildRestoreRequestSchema>

export const AdminSandboxBuildRestoreResultSchema = Type.Object(
  {
    sandboxID: Type.String({ description: 'Identifier of the sandbox' }),
    templateID: Type.String({
      description: 'Identifier of the snapshot template that received the assignment',
    }),
    buildID: Type.String({
      format: 'uuid',
      description: "Build that is now the template's current default build",
    }),
    assignedAt: Type.String({
      format: 'date-time',
      description: 'When the new assignment was written',
    }),
    previousBuildID: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Build that was current before the restore, null when there was none',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'AdminSandboxBuildRestoreResult' },
)

export type AdminSandboxBuildRestoreResult = Static<typeof AdminSandboxBuildRestoreResultSchema>

export const AdminSandboxOverviewTeamSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Identifier of the team' }),
    name: Type.Union([Type.String({ description: 'Name of the team' }), Type.Null()]),
    email: Type.Union([Type.String({ description: 'Contact email of the team' }), Type.Null()]),
  },
  { ref: 'AdminSandboxOverviewTeam', description: 'The team the sandbox belongs to' },
)

export type AdminSandboxOverviewTeam = Static<typeof AdminSandboxOverviewTeamSchema>

export const AdminSandboxPauseKindSchema = Type.Union(
  [Type.Literal('memory'), Type.Literal('filesystem')],
  {
    ref: 'AdminSandboxPauseKind',
    description:
      'What a pause kept: memory is a full snapshot that resumes where the\nsandbox left off, filesystem keeps only the root filesystem and boots\nit again on resume\n',
  },
)

export type AdminSandboxPauseKind = Static<typeof AdminSandboxPauseKindSchema>

export const AdminSandboxLastPauseSchema = Type.Object(
  {
    kind: AdminSandboxPauseKindSchema,
    autoPause: Type.Boolean({
      description:
        'Whether the sandbox pauses instead of being killed on timeout, as of the most recent pause',
    }),
    autoPauseKind: AdminSandboxPauseKindSchema,
  },
  {
    ref: 'AdminSandboxLastPause',
    description:
      'The snapshot as the most recent pause left it. A resume can change\nwhether the sandbox auto-pauses without rewriting it, and restoring an\nolder build does not change it.\n',
  },
)

export type AdminSandboxLastPause = Static<typeof AdminSandboxLastPauseSchema>

export const AdminSandboxOverviewBuildSchema = Type.Object(
  {
    buildId: Type.String({ format: 'uuid', description: 'Identifier of the build' }),
    templateId: Type.String({
      description: 'Identifier of the snapshot template the build is assigned to',
    }),
    tag: Type.String({ description: 'Tag the build is assigned under' }),
    status: Type.String({ description: 'Same value as statusGroup', deprecated: true }),
    statusGroup: Type.Union([AdminSandboxBuildStatusGroupSchema, Type.Null()]),
    clusterNodeId: Type.Union([
      Type.String({ description: 'Node that produced the build, null when it was not recorded' }),
      Type.Null(),
    ]),
    assignedAt: Type.String({
      format: 'date-time',
      description: 'When the build was assigned to the template under the tag',
    }),
    isCurrent: Type.Boolean({
      description: 'Always true, the newest assignment is the one the template resolves to',
    }),
    restorable: Type.Boolean({
      description: 'Always false, the newest assignment is already current',
    }),
  },
  {
    ref: 'AdminSandboxOverviewBuild',
    description: "The newest default-tag build assignment of a sandbox's snapshot template",
  },
)

export type AdminSandboxOverviewBuild = Static<typeof AdminSandboxOverviewBuildSchema>

export const AdminSandboxOverviewSchema = Type.Object(
  {
    sandboxId: Type.String({ description: 'Identifier of the sandbox' }),
    team: AdminSandboxOverviewTeamSchema,
    snapshotTemplateId: Type.Union([
      Type.String({
        description:
          "Template that holds the sandbox's snapshot, null when the sandbox has no snapshot",
      }),
      Type.Null(),
    ]),
    lastPause: Type.Union([AdminSandboxLastPauseSchema, Type.Null()]),
    latestBuild: Type.Union([AdminSandboxOverviewBuildSchema, Type.Null()]),
    buildCount: Type.Integer({
      description: 'Number of default-tag build assignments of the snapshot template',
    }),
  },
  {
    ref: 'AdminSandboxOverview',
    description:
      'Who owns a sandbox and what its snapshot holds, read from the database:\nthe team, the snapshot template and its most recent pause, and the\nnewest default-tag build assignment of that template\n',
  },
)

export type AdminSandboxOverview = Static<typeof AdminSandboxOverviewSchema>

export const AdminTeamRunningSandboxCountsSchema = Type.Record(
  Type.String(),
  Type.Integer({ minimum: 1 }),
  {
    ref: 'AdminTeamRunningSandboxCounts',
    description:
      'Cached live sandbox index count keyed by team ID. Counts may briefly\ninclude sandboxes transitioning out of running; teams without indexed\nsandboxes are omitted.\n',
  },
)

export type AdminTeamRunningSandboxCounts = Static<typeof AdminTeamRunningSandboxCountsSchema>

export const AdminBuildCancelResultSchema = Type.Object(
  {
    cancelledCount: Type.Integer({ description: 'Number of builds successfully cancelled' }),
    failedCount: Type.Integer({ description: 'Number of builds that failed to cancel' }),
  },
  { ref: 'AdminBuildCancelResult' },
)

export type AdminBuildCancelResult = Static<typeof AdminBuildCancelResultSchema>

export const AdminTeamListSortFieldSchema = Type.Union(
  [
    Type.Literal('name'),
    Type.Literal('email'),
    Type.Literal('createdAt'),
    Type.Literal('runningSandboxes'),
  ],
  {
    ref: 'AdminTeamListSortField',
    description:
      'Column to order by, with newer teams first among equal values. Omit it\nto list the newest teams first.\n',
  },
)

export type AdminTeamListSortField = Static<typeof AdminTeamListSortFieldSchema>

export const AdminTeamListRequestSchema = Type.Object(
  {
    projectIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Only list these teams. An empty list matches no team; omit it to list every team.',
      }),
    ),
    search: Type.Optional(
      Type.String({
        description:
          'A team ID, as a UUID or public project ID, matches that team exactly. Any other text matches a substring of the email, name or slug, ignoring case.',
      }),
    ),
    hideBanned: Type.Optional(
      Type.Boolean({ description: 'Leave out banned teams', default: false }),
    ),
    hideBlocked: Type.Optional(
      Type.Boolean({ description: 'Leave out blocked teams', default: false }),
    ),
    createdAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Only list teams created at or after this time',
      }),
    ),
    createdBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Only list teams created at or before this time',
      }),
    ),
    sortBy: Type.Optional(AdminTeamListSortFieldSchema),
    sortOrder: Type.Optional(OrderDirectionSchema),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of teams to return',
        default: 50,
      }),
    ),
    offset: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of matching teams to skip', default: 0 }),
    ),
  },
  { ref: 'AdminTeamListRequest' },
)

export type AdminTeamListRequest = Static<typeof AdminTeamListRequestSchema>

export const AdminTeamListItemSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    email: Type.String(),
    name: Type.String(),
    isBanned: Type.Boolean(),
    isBlocked: Type.Boolean(),
    createdAt: Type.String({ format: 'date-time' }),
    memberCount: Type.Integer({ description: 'Number of users in the team' }),
    runningSandboxCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Running sandboxes from the same cached snapshot as `GET /admin/sandboxes/running-counts`. Present only when the list is sorted by `runningSandboxes`.',
      }),
    ),
  },
  { ref: 'AdminTeamListItem' },
)

export type AdminTeamListItem = Static<typeof AdminTeamListItemSchema>

export const AdminTeamListSchema = Type.Object(
  {
    items: Type.Array(AdminTeamListItemSchema),
    total: Type.Integer({
      description: 'Number of teams matching the filters, ignoring limit and offset',
    }),
  },
  { ref: 'AdminTeamList' },
)

export type AdminTeamList = Static<typeof AdminTeamListSchema>

export const AdminTeamSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    email: Type.String(),
    name: Type.String(),
    slug: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    isBlocked: Type.Boolean(),
    isBanned: Type.Boolean(),
    blockedReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sandboxSchedulingLabels: Type.Array(Type.String()),
    clusterId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    clusterName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AdminTeam' },
)

export type AdminTeam = Static<typeof AdminTeamSchema>

export const AdminTeamSchedulingLabelsSchema = Type.Object(
  {
    labels: Type.Array(
      Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', minLength: 1, maxLength: 63 }),
      {
        maxItems: 20,
        description: "The team's full set of labels. A request's labels replace the current ones.",
      },
    ),
  },
  { ref: 'AdminTeamSchedulingLabels' },
)

export type AdminTeamSchedulingLabels = Static<typeof AdminTeamSchedulingLabelsSchema>

export const AdminTeamBanResultSchema = Type.Object(
  {
    teamID: Type.String({ format: 'uuid' }),
    sandboxesKilled: Type.Integer({ description: "Number of the team's sandboxes killed" }),
    sandboxesFailedToKill: Type.Integer({
      description: "Number of the team's sandboxes that failed to kill",
    }),
    sandboxKillError: Type.Optional(
      Type.String({
        description:
          'Set when the kill step failed or ran out of time; the counts cover what it did until then.',
      }),
    ),
    buildsCancelled: Type.Integer({ description: "Number of the team's builds cancelled" }),
    buildsFailedToCancel: Type.Integer({
      description: "Number of the team's builds that failed to cancel",
    }),
    buildCancelError: Type.Optional(
      Type.String({
        description:
          'Set when the cancel step failed or ran out of time; the counts cover what it did until then.',
      }),
    ),
  },
  {
    ref: 'AdminTeamBanResult',
    description:
      "The outcome of banning one team. The ban is stored before the team's\nsandboxes are killed and its builds cancelled, so it holds even when\neither step fails.\n",
  },
)

export type AdminTeamBanResult = Static<typeof AdminTeamBanResultSchema>

export const AdminTeamsBanRequestSchema = Type.Object(
  {
    teamIDs: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 100,
      uniqueItems: true,
    }),
  },
  { ref: 'AdminTeamsBanRequest' },
)

export type AdminTeamsBanRequest = Static<typeof AdminTeamsBanRequestSchema>

export const AdminTeamBanFailureSchema = Type.Object(
  { teamID: Type.String({ format: 'uuid' }), error: Type.String() },
  { ref: 'AdminTeamBanFailure' },
)

export type AdminTeamBanFailure = Static<typeof AdminTeamBanFailureSchema>

export const AdminTeamsBanResultSchema = Type.Object(
  {
    banned: Type.Array(AdminTeamBanResultSchema, {
      description:
        'Teams whose ban is stored, with the outcome of killing their sandboxes and cancelling their builds',
    }),
    notFound: Type.Array(Type.String({ format: 'uuid' }), {
      description: 'Requested teams that do not exist',
    }),
    failed: Type.Array(AdminTeamBanFailureSchema, {
      description:
        'Teams whose ban could not be stored or put into force; retrying repeats every step',
    }),
  },
  { ref: 'AdminTeamsBanResult' },
)

export type AdminTeamsBanResult = Static<typeof AdminTeamsBanResultSchema>

export const AdminTemplateTeamSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'Identifier of the team that owns the template',
    }),
    name: Type.String({ description: 'Name of the team' }),
    email: Type.String({ description: 'Contact email of the team' }),
  },
  { ref: 'AdminTemplateTeam' },
)

export type AdminTemplateTeam = Static<typeof AdminTemplateTeamSchema>

export const AdminTemplateAliasSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Identifier of the alias' }),
    templateID: Type.String({ description: 'Identifier of the template the alias resolves to' }),
    alias: Type.String({ description: 'The alias' }),
    namespace: Type.Union([
      Type.String({
        description: 'Namespace of the alias, or null for an alias that resolves for every team',
      }),
      Type.Null(),
    ]),
    isRenamable: Type.Boolean({
      description: 'Whether building the template under another name replaces the alias',
    }),
  },
  { ref: 'AdminTemplateAlias' },
)

export type AdminTemplateAlias = Static<typeof AdminTemplateAliasSchema>

export const AdminTemplateAliasesSchema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the template' }),
    public: Type.Boolean({ description: 'Whether the template is public' }),
    team: AdminTemplateTeamSchema,
    aliases: Type.Array(AdminTemplateAliasSchema, {
      description: 'All aliases of the template, those without a namespace first',
    }),
  },
  { ref: 'AdminTemplateAliases' },
)

export type AdminTemplateAliases = Static<typeof AdminTemplateAliasesSchema>

export const AdminTemplateAliasResolveRequestSchema = Type.Object(
  {
    namespace: Type.String({
      minLength: 1,
      description: 'Namespace to resolve each name in, next to the alias without a namespace',
    }),
    names: Type.Array(Type.String({ minLength: 1 }), {
      minItems: 1,
      maxItems: 200,
      uniqueItems: true,
      description: 'Aliases to resolve, matched exactly',
    }),
  },
  { ref: 'AdminTemplateAliasResolveRequest' },
)

export type AdminTemplateAliasResolveRequest = Static<typeof AdminTemplateAliasResolveRequestSchema>

export const AdminResolvedTemplateAliasSchema = Type.Object(
  {
    alias: Type.String({ description: 'The alias' }),
    namespace: Type.Union([
      Type.String({
        description: 'Namespace of the alias, or null for an alias that resolves for every team',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'AdminResolvedTemplateAlias' },
)

export type AdminResolvedTemplateAlias = Static<typeof AdminResolvedTemplateAliasSchema>

export const AdminResolvedTemplateSchema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the template that holds the alias' }),
    public: Type.Boolean({ description: 'Whether the template is public' }),
    aliases: Type.Optional(
      Type.Array(AdminResolvedTemplateAliasSchema, {
        description: 'Every alias of the template, in any namespace',
      }),
    ),
  },
  { ref: 'AdminResolvedTemplate' },
)

export type AdminResolvedTemplate = Static<typeof AdminResolvedTemplateSchema>

export const AdminTemplateAliasResolutionSchema = Type.Object(
  {
    name: Type.String({ description: 'The name as given' }),
    naked: Type.Union([AdminResolvedTemplateSchema, Type.Null()]),
    namespaced: Type.Union([AdminResolvedTemplateSchema, Type.Null()]),
  },
  { ref: 'AdminTemplateAliasResolution' },
)

export type AdminTemplateAliasResolution = Static<typeof AdminTemplateAliasResolutionSchema>

export const AdminTemplateAliasResolveResponseSchema = Type.Object(
  {
    results: Type.Array(AdminTemplateAliasResolutionSchema, {
      description: 'One entry per requested name, in request order',
    }),
  },
  { ref: 'AdminTemplateAliasResolveResponse' },
)

export type AdminTemplateAliasResolveResponse = Static<
  typeof AdminTemplateAliasResolveResponseSchema
>

export const AdminTemplateAliasCreateRequestSchema = Type.Object(
  {
    templateID: Type.String({
      minLength: 1,
      description: 'Identifier of the template the alias resolves to',
    }),
    alias: Type.String({
      minLength: 1,
      maxLength: 128,
      description: 'The alias, without a namespace or tag',
    }),
  },
  { ref: 'AdminTemplateAliasCreateRequest' },
)

export type AdminTemplateAliasCreateRequest = Static<typeof AdminTemplateAliasCreateRequestSchema>

export const AdminTemplateAliasDeletedSchema = Type.Object(
  {
    aliasID: Type.String({ format: 'uuid', description: 'Identifier of the removed alias' }),
    templateID: Type.String({ description: 'Identifier of the template the alias resolved to' }),
    alias: Type.String({ description: 'The removed alias' }),
  },
  { ref: 'AdminTemplateAliasDeleted' },
)

export type AdminTemplateAliasDeleted = Static<typeof AdminTemplateAliasDeletedSchema>

export const AdminDefaultTemplateSchema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the default template' }),
    description: Type.Union([
      Type.String({ description: 'Description of the default template' }),
      Type.Null(),
    ]),
  },
  { ref: 'AdminDefaultTemplate' },
)

export type AdminDefaultTemplate = Static<typeof AdminDefaultTemplateSchema>

export const AdminDefaultTemplateCreateRequestSchema = Type.Object(
  {
    templateID: Type.String({
      minLength: 1,
      description: 'Identifier of the template to make a default template',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1000,
          description: 'Description of the default template; blank is stored as none',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AdminDefaultTemplateCreateRequest' },
)

export type AdminDefaultTemplateCreateRequest = Static<
  typeof AdminDefaultTemplateCreateRequestSchema
>

export const AdminDefaultTemplateUpdateRequestSchema = Type.Object(
  {
    description: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'New description of the default template; null or blank clears it',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'AdminDefaultTemplateUpdateRequest' },
)

export type AdminDefaultTemplateUpdateRequest = Static<
  typeof AdminDefaultTemplateUpdateRequestSchema
>

export const TemplateBuildStatusSchema = Type.Union(
  [Type.Literal('building'), Type.Literal('waiting'), Type.Literal('ready'), Type.Literal('error')],
  { ref: 'TemplateBuildStatus', description: 'Status of the template build' },
)

export type TemplateBuildStatus = Static<typeof TemplateBuildStatusSchema>

export const TemplateBuildSchema = Type.Object(
  {
    buildID: Type.String({ format: 'uuid', description: 'Identifier of the build' }),
    status: TemplateBuildStatusSchema,
    createdAt: Type.String({ format: 'date-time', description: 'Time when the build was created' }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Time when the build was last updated',
    }),
    finishedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time when the build was finished' }),
    ),
    cpuCount: CPUCountSchema,
    maxCpuCount: Type.Optional(CPUCountSchema),
    memoryMB: MemoryMBSchema,
    maxMemoryMB: Type.Optional(MemoryMBSchema),
    diskSizeMB: Type.Optional(DiskSizeMBSchema),
    envdVersion: Type.Optional(EnvdVersionSchema),
  },
  { ref: 'TemplateBuild' },
)

export type TemplateBuild = Static<typeof TemplateBuildSchema>

export const AdminTemplateLookupSchema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the template' }),
    team: AdminTemplateTeamSchema,
    names: Type.Array(Type.String(), {
      description: 'Names of the template (namespace/alias format when namespaced)',
    }),
    aliases: Type.Array(AdminTemplateAliasSchema, {
      description:
        "The template's aliases, those without a namespace first, then by namespace and alias\n",
    }),
    public: Type.Boolean({ description: 'Whether the template is public' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time when the template was created',
    }),
    lastSpawnedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Time when the template was last used' }),
      Type.Null(),
    ]),
    spawnCount: Type.Integer({ description: 'Number of times the template was used' }),
    isSnapshot: Type.Boolean({ description: 'Whether the template is a snapshot of a sandbox' }),
    snapshotSandboxID: Type.Union([
      Type.String({ description: 'The sandbox a snapshot template was taken from' }),
      Type.Null(),
    ]),
    matchedBuildID: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The build the query matched, when it was a build ID',
      }),
      Type.Null(),
    ]),
    builds: Type.Array(TemplateBuildSchema, {
      description: "The template's newest builds of any tag and status, newest first, at most 100",
    }),
  },
  { ref: 'AdminTemplateLookup' },
)

export type AdminTemplateLookup = Static<typeof AdminTemplateLookupSchema>

export const VolumeTokenSchema = Type.Object({ token: Type.String() }, { ref: 'VolumeToken' })

export type VolumeToken = Static<typeof VolumeTokenSchema>

export const TemplateSchema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the template' }),
    buildID: Type.String({
      description: 'Identifier of the last successful build for given template',
    }),
    cpuCount: CPUCountSchema,
    maxCpuCount: Type.Optional(CPUCountSchema),
    memoryMB: MemoryMBSchema,
    maxMemoryMB: Type.Optional(MemoryMBSchema),
    diskSizeMB: DiskSizeMBSchema,
    public: Type.Boolean({
      description: 'Whether the template is public or only accessible by the team',
    }),
    aliases: Type.Array(Type.String(), {
      description: 'Aliases of the template',
      deprecated: true,
    }),
    names: Type.Array(Type.String(), {
      description: 'Names of the template (namespace/alias format when namespaced)',
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time when the template was created',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Time when the template was last updated',
    }),
    createdBy: Type.Union([TeamUserSchema, Type.Null()]),
    lastSpawnedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Time when the template was last used' }),
      Type.Null(),
    ]),
    spawnCount: Type.Integer({ description: 'Number of times the template was used' }),
    buildCount: Type.Integer({ description: 'Number of times the template was built' }),
    envdVersion: EnvdVersionSchema,
    buildStatus: TemplateBuildStatusSchema,
    isDefault: Type.Optional(
      Type.Boolean({
        description:
          "Whether the template is one of the platform's default templates. A default template owned by another team carries zero or null usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`).\n",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the template' })),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateSearchResponseSchema = Type.Object(
  {
    data: Type.Array(TemplateSchema),
    nextCursor: Type.Union([
      Type.String({ description: 'Cursor of the next page, or null on the last page' }),
      Type.Null(),
    ]),
  },
  { ref: 'TemplateSearchResponse' },
)

export type TemplateSearchResponse = Static<typeof TemplateSearchResponseSchema>

export const BuildStatusSchema = Type.Union(
  [Type.Literal('building'), Type.Literal('failed'), Type.Literal('success')],
  { ref: 'BuildStatus', description: 'Build status as the builds list reports it.' },
)

export type BuildStatus = Static<typeof BuildStatusSchema>

export const ListedBuildSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Identifier of the build.' }),
    template: Type.String({ description: 'Template alias when present, otherwise template ID.' }),
    templateId: Type.String({ description: 'Identifier of the template.' }),
    status: BuildStatusSchema,
    statusMessage: Type.Union([
      Type.String({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
      Type.Null(),
    ]),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Build creation timestamp in RFC3339 format.',
    }),
    finishedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Build completion timestamp in RFC3339 format, if finished.',
      }),
      Type.Null(),
    ]),
    cpuCount: Type.Integer({ description: 'CPU cores configured for the build.' }),
    memoryMB: Type.Integer({ description: 'Memory in MiB configured for the build.' }),
    diskSizeMB: Type.Union([
      Type.Integer({ description: 'Disk size in MiB configured for the build, if recorded.' }),
      Type.Null(),
    ]),
    envdVersion: Type.Union([
      Type.String({ description: 'envd version the build was created with, if recorded.' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListedBuild' },
)

export type ListedBuild = Static<typeof ListedBuildSchema>

export const BuildsListResponseSchema = Type.Object(
  {
    data: Type.Array(ListedBuildSchema),
    nextCursor: Type.Union([
      Type.String({
        description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'BuildsListResponse' },
)

export type BuildsListResponse = Static<typeof BuildsListResponseSchema>

export const BuildStatusItemSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Identifier of the build.' }),
    status: BuildStatusSchema,
    finishedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Build completion timestamp in RFC3339 format, if finished.',
      }),
      Type.Null(),
    ]),
    statusMessage: Type.Union([
      Type.String({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
      Type.Null(),
    ]),
  },
  { ref: 'BuildStatusItem' },
)

export type BuildStatusItem = Static<typeof BuildStatusItemSchema>

export const BuildsStatusesResponseSchema = Type.Object(
  { buildStatuses: Type.Array(BuildStatusItemSchema, { description: 'List of build statuses' }) },
  { ref: 'BuildsStatusesResponse' },
)

export type BuildsStatusesResponse = Static<typeof BuildsStatusesResponseSchema>

export const BuildInfoSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Template names related to this build, if available.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Build creation timestamp in RFC3339 format.',
    }),
    finishedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Build completion timestamp in RFC3339 format, if finished.',
      }),
      Type.Null(),
    ]),
    status: BuildStatusSchema,
    statusMessage: Type.Union([
      Type.String({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
      Type.Null(),
    ]),
  },
  { ref: 'BuildInfo' },
)

export type BuildInfo = Static<typeof BuildInfoSchema>

export const TemplateRequestResponseV3Schema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the template' }),
    buildID: Type.String({
      description: 'Identifier of the last successful build for given template',
    }),
    public: Type.Boolean({
      description: 'Whether the template is public or only accessible by the team',
    }),
    names: Type.Array(Type.String(), { description: 'Names of the template' }),
    tags: Type.Array(Type.String(), { description: 'Tags assigned to the template build' }),
    aliases: Type.Array(Type.String(), {
      description: 'Aliases of the template',
      deprecated: true,
    }),
  },
  { ref: 'TemplateRequestResponseV3' },
)

export type TemplateRequestResponseV3 = Static<typeof TemplateRequestResponseV3Schema>

export const TemplateBuildWithTagsSchema = Type.Intersect(
  [
    TemplateBuildSchema,
    Type.Object({
      tags: Type.Array(Type.String(), {
        description:
          'Tags of the template that point at this build. A tag points at the latest ready build it was assigned to, the build a sandbox created with that tag starts from.',
      }),
    }),
  ],
  { ref: 'TemplateBuildWithTags' },
)

export type TemplateBuildWithTags = Static<typeof TemplateBuildWithTagsSchema>

export const TemplateV2Schema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the template' }),
    names: Type.Array(Type.String(), {
      description: 'Names of the template (namespace/alias format when namespaced)',
    }),
    public: Type.Boolean({
      description: 'Whether the template is public or only accessible by the team',
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time when the template was created',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Time when the template was last updated',
    }),
    createdBy: Type.Union([TeamUserSchema, Type.Null()]),
    lastSpawnedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Time when the template was last used' }),
      Type.Null(),
    ]),
    spawnCount: Type.Integer({ description: 'Number of times the template was used' }),
    buildCount: Type.Integer({ description: 'Number of times the template was built' }),
    isDefault: Type.Boolean({
      description: "Whether the template is one of the platform's default templates",
    }),
    description: Type.Optional(Type.String({ description: 'Description of the template' })),
    buildStatus: TemplateBuildStatusSchema,
    defaultBuild: Type.Optional(TemplateBuildSchema),
  },
  {
    ref: 'TemplateV2',
    description:
      'A template with its default build. `defaultBuild` is the build a sandbox created without a tag starts from, the latest ready build tagged default; it is absent until such a build is ready. `buildStatus` is the status of the latest build tagged default in any state: it is `building` while a rebuild runs, although sandboxes still start from the default build.\n',
  },
)

export type TemplateV2 = Static<typeof TemplateV2Schema>

export const TemplateWithBuildsSchema = Type.Intersect(
  [
    TemplateSchema,
    Type.Object({
      builds: Type.Array(TemplateBuildSchema, { description: 'List of builds for the template' }),
    }),
  ],
  { ref: 'TemplateWithBuilds' },
)

export type TemplateWithBuilds = Static<typeof TemplateWithBuildsSchema>

export const TemplateAliasResponseSchema = Type.Object(
  {
    templateID: Type.String({ description: 'Identifier of the template' }),
    public: Type.Boolean({
      description: 'Whether the template is public or only accessible by the team',
    }),
  },
  { ref: 'TemplateAliasResponse' },
)

export type TemplateAliasResponse = Static<typeof TemplateAliasResponseSchema>

export const TemplateStepSchema = Type.Object(
  {
    type: Type.String({ description: 'Type of the step' }),
    args: Type.Optional(
      Type.Array(Type.String(), { description: 'Arguments for the step', default: [] }),
    ),
    filesHash: Type.Optional(
      Type.String({
        pattern: '^[0-9a-f]{64}$',
        description: 'Hash of the files used in the step (lowercase hex SHA-256)',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description: 'Whether the step should be forced to run regardless of the cache',
        default: false,
      }),
    ),
  },
  { ref: 'TemplateStep', description: 'Step in the template build process' },
)

export type TemplateStep = Static<typeof TemplateStepSchema>

export const TemplateBuildRequestV3Schema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'Name of the template. Can include a tag with colon separator (e.g. "my-template" or "my-template:v1"). If tag is included, it will be treated as if the tag was provided in the tags array.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags to assign to the template build' }),
    ),
    alias: Type.Optional(
      Type.String({
        maxLength: 128,
        description: 'Alias of the template. Deprecated, use name instead.',
        deprecated: true,
      }),
    ),
    teamID: Type.Optional(
      Type.String({
        description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
        deprecated: true,
      }),
    ),
    cpuCount: Type.Optional(CPUCountSchema),
    maxCpuCount: Type.Optional(CPUCountSchema),
    memoryMB: Type.Optional(MemoryMBSchema),
    maxMemoryMB: Type.Optional(MemoryMBSchema),
    minFreeDiskMb: Type.Optional(MinFreeDiskMbSchema),
  },
  { ref: 'TemplateBuildRequestV3' },
)

export type TemplateBuildRequestV3 = Static<typeof TemplateBuildRequestV3Schema>

export const AWSRegistrySchema = Type.Object(
  {
    type: Type.Literal('aws', { description: 'Type of registry authentication' }),
    awsAccessKeyId: Type.String({ description: 'AWS Access Key ID for ECR authentication' }),
    awsSecretAccessKey: Type.String({
      description: 'AWS Secret Access Key for ECR authentication',
    }),
    awsRegion: Type.String({ description: 'AWS Region where the ECR registry is located' }),
  },
  { ref: 'AWSRegistry' },
)

export type AWSRegistry = Static<typeof AWSRegistrySchema>

export const GCPRegistrySchema = Type.Object(
  {
    type: Type.Literal('gcp', { description: 'Type of registry authentication' }),
    serviceAccountJson: Type.String({ description: 'Service Account JSON for GCP authentication' }),
  },
  { ref: 'GCPRegistry' },
)

export type GCPRegistry = Static<typeof GCPRegistrySchema>

export const GeneralRegistrySchema = Type.Object(
  {
    type: Type.Literal('registry', { description: 'Type of registry authentication' }),
    username: Type.String({ description: 'Username to use for the registry' }),
    password: Type.String({ description: 'Password to use for the registry' }),
  },
  { ref: 'GeneralRegistry' },
)

export type GeneralRegistry = Static<typeof GeneralRegistrySchema>

export const FromImageRegistrySchema = Type.Union(
  [
    Type.Intersect([AWSRegistrySchema, Type.Object({ type: Type.Literal('aws') })]),
    Type.Intersect([GCPRegistrySchema, Type.Object({ type: Type.Literal('gcp') })]),
    Type.Intersect([GeneralRegistrySchema, Type.Object({ type: Type.Literal('registry') })]),
  ],
  { ref: 'FromImageRegistry' },
)

export type FromImageRegistry = Static<typeof FromImageRegistrySchema>

export const TemplateBuildStartV2Schema = Type.Object(
  {
    fromImage: Type.Optional(
      Type.String({ minLength: 1, description: 'Image to use as a base for the template build' }),
    ),
    fromTemplate: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Template to use as a base for the template build',
      }),
    ),
    fromImageRegistry: Type.Optional(FromImageRegistrySchema),
    force: Type.Optional(
      Type.Boolean({
        description: 'Whether the whole build should be forced to run regardless of the cache',
        default: false,
      }),
    ),
    steps: Type.Optional(
      Type.Array(TemplateStepSchema, {
        description: 'List of steps to execute in the template build',
        default: [],
      }),
    ),
    startCmd: Type.Optional(
      Type.String({ description: 'Start command to execute in the template after the build' }),
    ),
    readyCmd: Type.Optional(
      Type.String({
        description: 'Ready check command to execute in the template after the build',
      }),
    ),
  },
  {
    ref: 'TemplateBuildStartV2',
    description: 'Exactly one of fromImage or fromTemplate must be given and non-empty.',
  },
)

export type TemplateBuildStartV2 = Static<typeof TemplateBuildStartV2Schema>

export const TemplateBuildFileUploadSchema = Type.Object(
  {
    present: Type.Boolean({ description: 'Whether the file is already present in the cache' }),
    url: Type.Optional(Type.String({ description: 'Url where the file should be uploaded to' })),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Request headers that must be sent with the upload request',
      }),
    ),
  },
  { ref: 'TemplateBuildFileUpload' },
)

export type TemplateBuildFileUpload = Static<typeof TemplateBuildFileUploadSchema>

export const BuildLogEntrySchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time', description: 'Timestamp of the log entry' }),
    message: Type.String({ description: 'Log message content' }),
    level: LogLevelSchema,
    step: Type.Optional(
      Type.String({ description: 'Step in the build process related to the log entry' }),
    ),
  },
  { ref: 'BuildLogEntry' },
)

export type BuildLogEntry = Static<typeof BuildLogEntrySchema>

export const BuildStatusReasonSchema = Type.Object(
  {
    message: Type.String({
      description: 'Message with the status reason, currently reporting only for error status',
    }),
    step: Type.Optional(Type.String({ description: 'Step that failed' })),
    logEntries: Type.Optional(
      Type.Array(BuildLogEntrySchema, {
        description: 'Log entries related to the status reason',
        default: [],
      }),
    ),
  },
  { ref: 'BuildStatusReason' },
)

export type BuildStatusReason = Static<typeof BuildStatusReasonSchema>

export const TemplateBuildInfoSchema = Type.Object(
  {
    logs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Build logs (always empty since the V1 build path was removed, use logEntries)',
        deprecated: true,
        default: [],
      }),
    ),
    logEntries: Type.Optional(
      Type.Array(BuildLogEntrySchema, { description: 'Build logs structured', default: [] }),
    ),
    templateID: Type.String({ description: 'Identifier of the template' }),
    buildID: Type.String({ description: 'Identifier of the build' }),
    status: TemplateBuildStatusSchema,
    reason: Type.Optional(BuildStatusReasonSchema),
  },
  { ref: 'TemplateBuildInfo' },
)

export type TemplateBuildInfo = Static<typeof TemplateBuildInfoSchema>

export const TemplateBuildLogsResponseSchema = Type.Object(
  {
    logs: Type.Optional(
      Type.Array(BuildLogEntrySchema, { description: 'Build logs structured', default: [] }),
    ),
  },
  { ref: 'TemplateBuildLogsResponse' },
)

export type TemplateBuildLogsResponse = Static<typeof TemplateBuildLogsResponseSchema>

export const LogsDirectionSchema = Type.Union([Type.Literal('forward'), Type.Literal('backward')], {
  ref: 'LogsDirection',
  description: 'Direction of the logs that should be returned',
})

export type LogsDirection = Static<typeof LogsDirectionSchema>

export const LogsSourceSchema = Type.Union(
  [Type.Literal('temporary'), Type.Literal('persistent')],
  { ref: 'LogsSource', description: 'Source of the logs that should be returned' },
)

export type LogsSource = Static<typeof LogsSourceSchema>

export const NodeStatusSchema = Type.Union(
  [
    Type.Literal('ready'),
    Type.Literal('draining'),
    Type.Literal('connecting'),
    Type.Literal('unhealthy'),
    Type.Literal('standby'),
    Type.Literal('shutting_down'),
    Type.Literal('not_ready'),
  ],
  {
    ref: 'NodeStatus',
    description:
      'Status of the node.\n- standby: the node refuses new sandboxes and keeps serving the ones it holds; it can return to ready.\n- not_ready: the node is starting and cannot take new work yet. It becomes ready by itself and cannot be set through the API.\n',
  },
)

export type NodeStatus = Static<typeof NodeStatusSchema>

export const NodeStatusChangeSchema = Type.Object(
  {
    clusterID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Identifier of the cluster' }),
    ),
    status: NodeStatusSchema,
    owner: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
        minLength: 1,
        maxLength: 63,
        description: 'Owner of a standby override; required to release a standby that carries one',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({ description: 'Apply the status and owner regardless of the recorded owner' }),
    ),
  },
  { ref: 'NodeStatusChange' },
)

export type NodeStatusChange = Static<typeof NodeStatusChangeSchema>

export const DiskMetricsSchema = Type.Object(
  {
    mountPoint: Type.String({ description: 'Mount point of the disk' }),
    device: Type.String({ description: 'Device name' }),
    filesystemType: Type.String({ description: 'Filesystem type (e.g., ext4, xfs)' }),
    usedBytes: Type.Integer({ description: 'Used space in bytes' }),
    totalBytes: Type.Integer({ description: 'Total space in bytes' }),
  },
  { ref: 'DiskMetrics' },
)

export type DiskMetrics = Static<typeof DiskMetricsSchema>

export const NodeMetricsSchema = Type.Object(
  {
    allocatedCPU: Type.Integer({ description: 'Number of allocated CPU cores' }),
    cpuPercent: Type.Integer({ description: 'Node CPU usage percentage' }),
    cpuCount: Type.Integer({ description: 'Total number of CPU cores on the node' }),
    allocatedMemoryBytes: Type.Integer({ description: 'Amount of allocated memory in bytes' }),
    memoryUsedBytes: Type.Integer({ description: 'Node memory used in bytes' }),
    memoryTotalBytes: Type.Integer({ description: 'Total node memory in bytes' }),
    hugePagesTotal: Type.Integer({
      description: 'Total number of preallocated hugepages on the node',
    }),
    hugePagesUsed: Type.Integer({ description: 'Number of hugepages in use (total - free)' }),
    hugePagesReserved: Type.Integer({
      description: 'Number of reserved hugepages (committed but not yet faulted)',
    }),
    hugePageSizeBytes: Type.Integer({ description: 'Size of a single hugepage in bytes' }),
    disks: Type.Array(DiskMetricsSchema, {
      description: 'Detailed metrics for each disk/mount point',
    }),
  },
  { ref: 'NodeMetrics', description: 'Node metrics' },
)

export type NodeMetrics = Static<typeof NodeMetricsSchema>

export const MachineInfoSchema = Type.Object(
  {
    cpuFamily: Type.String({ description: 'CPU family of the node' }),
    cpuModel: Type.String({ description: 'CPU model of the node' }),
    cpuModelName: Type.String({ description: 'CPU model name of the node' }),
    cpuArchitecture: Type.String({ description: 'CPU architecture of the node' }),
  },
  { ref: 'MachineInfo' },
)

export type MachineInfo = Static<typeof MachineInfoSchema>

export const NodeSchema = Type.Object(
  {
    version: Type.String({ description: 'Version of the orchestrator' }),
    commit: Type.String({ description: 'Commit of the orchestrator' }),
    id: Type.String({ description: 'Identifier of the node' }),
    serviceInstanceID: Type.String({ description: 'Service instance identifier of the node' }),
    clusterID: Type.String({ description: 'Identifier of the cluster' }),
    machineInfo: MachineInfoSchema,
    status: NodeStatusSchema,
    statusChangedAt: Type.String({
      format: 'date-time',
      description: 'Time when the node status was last changed',
    }),
    statusOwner: Type.Optional(
      Type.String({ description: 'Owner recorded by the current standby override' }),
    ),
    capabilities: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Capabilities of the orchestrator build, for example park-owner',
      }),
    ),
    sandboxCount: Type.Integer({ description: 'Number of sandboxes running on the node' }),
    maxSandboxes: Type.Integer({
      description:
        'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
    }),
    outstandingWork: Type.Integer({
      minimum: 0,
      description:
        'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    }),
    metrics: NodeMetricsSchema,
    createSuccesses: Type.Integer({ description: 'Number of sandbox create successes' }),
    createFails: Type.Integer({ description: 'Number of sandbox create fails' }),
    sandboxStartingCount: Type.Integer({ description: 'Number of starting Sandboxes' }),
  },
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const NodeSandboxSchema = Type.Object(
  {
    teamID: Type.String({ format: 'uuid', description: 'Identifier of the team' }),
    sandboxID: Type.String({ description: 'Identifier of the sandbox' }),
    executionID: Type.String({
      format: 'uuid',
      description: 'Identifier of the running execution',
    }),
    lifecycleHoldUntil: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Deadline of the operation holding the sandbox's lifecycle, absent when it is not held",
      }),
    ),
    networkMode: Type.String({
      description: 'Network the execution runs on, legacy, egress-router or full-router',
    }),
    volumesAttached: Type.Boolean({
      description: 'Whether the sandbox runs with managed volumes attached',
    }),
  },
  { ref: 'NodeSandbox' },
)

export type NodeSandbox = Static<typeof NodeSandboxSchema>

export const NodeSandboxesSchema = Type.Object(
  {
    nodeID: Type.String({ description: 'Identifier of the node' }),
    observedAt: Type.String({
      format: 'date-time',
      description: "Time the node's sandboxes were read",
    }),
    items: Type.Array(NodeSandboxSchema),
  },
  {
    ref: 'NodeSandboxes',
    description:
      "The sandboxes the API confirms are running on a node, as the node and the API's records agree on them when read. A guest the node runs for an execution the API records elsewhere, or does not record, is left out.",
  },
)

export type NodeSandboxes = Static<typeof NodeSandboxesSchema>

export const NodeDetailSchema = Type.Object(
  {
    clusterID: Type.String({ description: 'Identifier of the cluster' }),
    version: Type.String({ description: 'Version of the orchestrator' }),
    commit: Type.String({ description: 'Commit of the orchestrator' }),
    id: Type.String({ description: 'Identifier of the node' }),
    serviceInstanceID: Type.String({ description: 'Service instance identifier of the node' }),
    machineInfo: MachineInfoSchema,
    status: NodeStatusSchema,
    statusChangedAt: Type.String({
      format: 'date-time',
      description: 'Time when the node status was last changed',
    }),
    statusOwner: Type.Optional(
      Type.String({ description: 'Owner recorded by the current standby override' }),
    ),
    capabilities: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Capabilities of the orchestrator build, for example park-owner',
      }),
    ),
    sandboxCount: Type.Integer({ description: 'Number of sandboxes running on the node' }),
    maxSandboxes: Type.Integer({
      description:
        'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
    }),
    outstandingWork: Type.Integer({
      minimum: 0,
      description:
        'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    }),
    metrics: NodeMetricsSchema,
    createSuccesses: Type.Integer({ description: 'Number of sandbox create successes' }),
    createFails: Type.Integer({ description: 'Number of sandbox create fails' }),
  },
  { ref: 'NodeDetail' },
)

export type NodeDetail = Static<typeof NodeDetailSchema>

export const IdentifierMaskingDetailsSchema = Type.Object(
  {
    prefix: Type.String({ description: 'Prefix that identifies the token or key type' }),
    valueLength: Type.Integer({ description: 'Length of the token or key' }),
    maskedValuePrefix: Type.String({
      description: 'Prefix used in masked version of the token or key',
    }),
    maskedValueSuffix: Type.String({
      description: 'Suffix used in masked version of the token or key',
    }),
  },
  { ref: 'IdentifierMaskingDetails' },
)

export type IdentifierMaskingDetails = Static<typeof IdentifierMaskingDetailsSchema>

export const TeamAPIKeySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Identifier of the API key' }),
    name: Type.String({ description: 'Name of the API key' }),
    mask: IdentifierMaskingDetailsSchema,
    createdAt: Type.String({ format: 'date-time', description: 'Timestamp of API key creation' }),
    createdBy: Type.Optional(Type.Union([TeamUserSchema, Type.Null()])),
    lastUsed: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Last time this API key was used' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TeamAPIKey' },
)

export type TeamAPIKey = Static<typeof TeamAPIKeySchema>

export const CreatedTeamAPIKeySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Identifier of the API key' }),
    key: Type.String({ description: 'Raw value of the API key' }),
    mask: IdentifierMaskingDetailsSchema,
    name: Type.String({ description: 'Name of the API key' }),
    createdAt: Type.String({ format: 'date-time', description: 'Timestamp of API key creation' }),
    createdBy: Type.Optional(Type.Union([TeamUserSchema, Type.Null()])),
    lastUsed: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Last time this API key was used' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreatedTeamAPIKey' },
)

export type CreatedTeamAPIKey = Static<typeof CreatedTeamAPIKeySchema>

export const NewTeamAPIKeySchema = Type.Object(
  { name: Type.String({ description: 'Name of the API key' }) },
  { ref: 'NewTeamAPIKey' },
)

export type NewTeamAPIKey = Static<typeof NewTeamAPIKeySchema>

export const UpdateTeamAPIKeySchema = Type.Object(
  { name: Type.String({ description: 'New name for the API key' }) },
  { ref: 'UpdateTeamAPIKey' },
)

export type UpdateTeamAPIKey = Static<typeof UpdateTeamAPIKeySchema>

export const AssignedTemplateTagsSchema = Type.Object(
  {
    tags: Type.Array(Type.String(), { description: 'Assigned tags of the template' }),
    buildID: Type.String({
      format: 'uuid',
      description: 'Identifier of the build associated with these tags',
    }),
  },
  { ref: 'AssignedTemplateTags' },
)

export type AssignedTemplateTags = Static<typeof AssignedTemplateTagsSchema>

export const TemplateTagSchema = Type.Object(
  {
    tag: Type.String({ description: 'The tag name' }),
    buildID: Type.String({
      format: 'uuid',
      description: 'Identifier of the build associated with this tag',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'Time when the tag was assigned' }),
  },
  { ref: 'TemplateTag' },
)

export type TemplateTag = Static<typeof TemplateTagSchema>

export const TemplateTagAssignmentSchema = Type.Object(
  {
    assignmentId: Type.String({
      format: 'uuid',
      description: 'Identifier of the tag assignment event.',
    }),
    buildId: Type.String({ format: 'uuid', description: 'Identifier of the assigned build.' }),
    assignedAt: Type.String({
      format: 'date-time',
      description: 'Time when the tag was assigned to the build.',
    }),
    buildCreatedAt: Type.String({
      format: 'date-time',
      description: 'Time when the assigned build was created.',
    }),
    buildFinishedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Time when the assigned build finished.' }),
      Type.Null(),
    ]),
  },
  { ref: 'TemplateTagAssignment' },
)

export type TemplateTagAssignment = Static<typeof TemplateTagAssignmentSchema>

export const TemplateTagGroupSchema = Type.Object(
  {
    tag: Type.String({ description: 'Template tag name.' }),
    assignments: Type.Array(TemplateTagAssignmentSchema, {
      description: 'Ready assignment events for this tag, sorted latest first.',
    }),
    hasMore: Type.Boolean({
      description:
        'Whether more ready assignment events exist beyond the requested assignment limit.',
    }),
  },
  { ref: 'TemplateTagGroup' },
)

export type TemplateTagGroup = Static<typeof TemplateTagGroupSchema>

export const TemplateTagGroupsResponseSchema = Type.Object(
  {
    tags: Type.Array(TemplateTagGroupSchema),
    nextCursor: Type.Union([
      Type.String({
        description:
          'Cursor to pass as `tagsCursor` for the next page, or `null` if there is no next page.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'TemplateTagGroupsResponse' },
)

export type TemplateTagGroupsResponse = Static<typeof TemplateTagGroupsResponseSchema>

export const TemplateTagsCountResponseSchema = Type.Object(
  { total: Type.Integer({ description: 'Total distinct ready tags for the template.' }) },
  { ref: 'TemplateTagsCountResponse' },
)

export type TemplateTagsCountResponse = Static<typeof TemplateTagsCountResponseSchema>

export const TemplateTagExistsResponseSchema = Type.Object(
  {
    exists: Type.Boolean({
      description: 'Whether the template tag has at least one ready assignment.',
    }),
    normalizedTag: Type.String({ description: 'Normalized template tag name.' }),
  },
  { ref: 'TemplateTagExistsResponse' },
)

export type TemplateTagExistsResponse = Static<typeof TemplateTagExistsResponseSchema>

export const TemplateTagAssignmentsResponseSchema = Type.Object(
  {
    data: Type.Array(TemplateTagAssignmentSchema, {
      description: 'Ready assignment events for the tag, sorted latest first.',
    }),
    nextCursor: Type.Union([
      Type.String({
        description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'TemplateTagAssignmentsResponse' },
)

export type TemplateTagAssignmentsResponse = Static<typeof TemplateTagAssignmentsResponseSchema>

export const AssignTemplateTagsRequestSchema = Type.Object(
  {
    target: Type.String({ description: 'Target template in "name:tag" format' }),
    tags: Type.Array(Type.String(), { description: 'Tags to assign to the template' }),
  },
  { ref: 'AssignTemplateTagsRequest' },
)

export type AssignTemplateTagsRequest = Static<typeof AssignTemplateTagsRequestSchema>

export const DeleteTemplateTagsRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the template' }),
    tags: Type.Array(Type.String(), { description: 'Tags to delete' }),
  },
  { ref: 'DeleteTemplateTagsRequest' },
)

export type DeleteTemplateTagsRequest = Static<typeof DeleteTemplateTagsRequestSchema>

export const VolumeSchema = Type.Object(
  {
    volumeID: Type.String({ description: 'ID of the volume' }),
    name: Type.String({ description: 'Name of the volume' }),
  },
  { ref: 'Volume' },
)

export type Volume = Static<typeof VolumeSchema>

export const VolumeAndTokenSchema = Type.Object(
  {
    volumeID: Type.String({ description: 'ID of the volume' }),
    name: Type.String({ description: 'Name of the volume' }),
    token: Type.String({ description: 'Auth token to use for interacting with volume content' }),
    domain: Type.Optional(
      Type.String({
        description:
          'Domain to use as the destination for volume content requests,\nreplacing the default `api.<E2B_DOMAIN>`. Only returned when the\nteam is connected to a custom (BYOC) cluster; absent otherwise, in\nwhich case the default domain is used.\n',
      }),
    ),
  },
  { ref: 'VolumeAndToken' },
)

export type VolumeAndToken = Static<typeof VolumeAndTokenSchema>

export const NewVolumeSchema = Type.Object(
  { name: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', description: 'Name of the volume' }) },
  { ref: 'NewVolume' },
)

export type NewVolume = Static<typeof NewVolumeSchema>

export const SecretMetadataSchema = Type.Record(Type.String(), Type.String({ maxLength: 1024 }), {
  ref: 'SecretMetadata',
  maxProperties: 32,
  description:
    "Customer metadata of the secret. Always present, empty when unset. At most 32 entries; keys are limited to 128 bytes, values to 1024 bytes, and a secret's metadata to 8192 bytes in total.\n",
})

export type SecretMetadata = Static<typeof SecretMetadataSchema>

export const SecretSchema = Type.Object(
  {
    secretID: Type.String({ description: 'Identifier of the secret' }),
    name: Type.String({ description: 'Name of the secret, unique within the project' }),
    currentVersion: Type.Integer({ description: 'Version served to readers that do not name one' }),
    metadata: SecretMetadataSchema,
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time when the secret was created',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Time when the secret was last updated',
    }),
  },
  { ref: 'Secret', description: 'Metadata of a secret. It never carries the secret value.' },
)

export type Secret = Static<typeof SecretSchema>

export const NewSecretSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      minLength: 1,
      maxLength: 128,
      description:
        'Name of the secret, unique within the project. Names are lower-cased before storage and returned in that canonical form; the sec_ prefix is reserved for secret identifiers.\n',
    }),
    value: Type.String({
      description:
        "Runtime marker stored as the secret's first version. The runtime resolves it to a value at sandbox egress.",
    }),
    metadata: Type.Optional(SecretMetadataSchema),
  },
  { ref: 'NewSecret' },
)

export type NewSecret = Static<typeof NewSecretSchema>

export const SecretUpdateSchema = Type.Object(
  {
    value: Type.String({
      description:
        "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
    }),
    metadata: Type.Optional(SecretMetadataSchema),
  },
  { ref: 'SecretUpdate' },
)

export type SecretUpdate = Static<typeof SecretUpdateSchema>

export const SandboxEventSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Event unique identifier' }),
    version: Type.String({ description: 'Event structure version' }),
    type: Type.String({ description: 'Event name' }),
    eventCategory: Type.Optional(
      Type.String({
        description: "Category of the event (e.g., 'lifecycle', 'process', etc.)",
        deprecated: true,
      }),
    ),
    eventLabel: Type.Optional(
      Type.String({
        description:
          "Label for the specific event type (e.g., 'sandbox_started', 'process_oom', etc.)",
        deprecated: true,
      }),
    ),
    eventData: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Optional JSON data associated with the event' }),
        Type.Null(),
      ]),
    ),
    timestamp: Type.String({ format: 'date-time', description: 'Timestamp of the event' }),
    sandboxId: Type.String({ description: 'Unique identifier for the sandbox' }),
    sandboxExecutionId: Type.String({ description: 'Unique identifier for the sandbox execution' }),
    sandboxTemplateId: Type.String({ description: 'Unique identifier for the sandbox template' }),
    sandboxBuildId: Type.String({ description: 'Unique identifier for the sandbox build' }),
    sandboxTeamId: Type.String({
      format: 'uuid',
      description: 'Team identifier associated with the sandbox',
    }),
  },
  { ref: 'SandboxEvent', description: 'Sandbox event' },
)

export type SandboxEvent = Static<typeof SandboxEventSchema>

export const WebhookCreateSchema = Type.Object(
  {
    name: Type.String(),
    url: Type.String({ format: 'uri' }),
    events: Type.Array(Type.String()),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    signatureSecret: Type.String({ description: 'Secret used to sign the webhook payloads' }),
  },
  { ref: 'WebhookCreate', description: 'Configuration for registering new webhooks' },
)

export type WebhookCreate = Static<typeof WebhookCreateSchema>

export const WebhookCreationSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook unique identifier' }),
    name: Type.String({ description: 'Webhook user friendly name' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time when the template was created',
    }),
    teamId: Type.String({ description: 'Unique identifier for the team' }),
    url: Type.String({ format: 'uri' }),
    enabled: Type.Boolean(),
    events: Type.Array(Type.String()),
  },
  { ref: 'WebhookCreation', description: 'Webhook creation response' },
)

export type WebhookCreation = Static<typeof WebhookCreationSchema>

export const WebhookDetailSchema = Type.Object(
  {
    id: Type.String({ description: 'Webhook unique identifier' }),
    teamId: Type.String({ description: 'Unique identifier for the team' }),
    name: Type.String({ description: 'Webhook user friendly name' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time when the template was created',
    }),
    url: Type.String({ format: 'uri' }),
    enabled: Type.Boolean(),
    events: Type.Array(Type.String()),
  },
  { ref: 'WebhookDetail', description: 'Webhook detail response' },
)

export type WebhookDetail = Static<typeof WebhookDetailSchema>

export const WebhookConfigurationSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String({ description: 'Webhook user friendly name' })),
    url: Type.Optional(Type.String({ format: 'uri' })),
    events: Type.Optional(Type.Array(Type.String())),
    signatureSecret: Type.Optional(
      Type.String({ description: 'Secret used to sign the webhook payloads' }),
    ),
  },
  { ref: 'WebhookConfiguration', description: 'Configuration for updating existing webhooks' },
)

export type WebhookConfiguration = Static<typeof WebhookConfigurationSchema>

export const WebhookDeliverySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Delivery attempt identifier' }),
    teamId: Type.String({ format: 'uuid', description: 'Team identifier' }),
    webhookId: Type.String({ format: 'uuid', description: 'Webhook configuration identifier' }),
    eventId: Type.String({ format: 'uuid', description: 'Sandbox event identifier' }),
    sandboxId: Type.String({ description: 'Sandbox identifier' }),
    eventType: Type.String({ description: 'Sandbox event type' }),
    status: Type.Union([Type.Literal('success'), Type.Literal('failed')], {
      description: 'Delivery attempt status',
    }),
    durationMs: Type.Integer({ description: 'Delivery request duration in milliseconds' }),
    requestBody: Type.String({ description: 'Serialized webhook request body' }),
    requestHeaders: Type.String({
      description: 'JSON-encoded request headers with sensitive values redacted',
    }),
    requestUrl: Type.String({ format: 'uri', description: 'URL attempted for this delivery' }),
    responseBody: Type.Optional(
      Type.Union([
        Type.String({ description: 'Truncated response body, if a response was received' }),
        Type.Null(),
      ]),
    ),
    responseHeaders: Type.Optional(
      Type.Union([
        Type.String({ description: 'JSON-encoded response headers, if a response was received' }),
        Type.Null(),
      ]),
    ),
    responseHttpStatusCode: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'HTTP response status code, if a response was received' }),
        Type.Null(),
      ]),
    ),
    errorClass: Type.Union([
      Type.Union(
        [
          Type.Literal('http_error'),
          Type.Literal('dns_error'),
          Type.Literal('timeout'),
          Type.Literal('transport_error'),
          Type.Literal('request_error'),
          Type.Literal('signature_error'),
          Type.Literal('canceled'),
        ],
        { description: 'Machine-readable non-HTTP or HTTP failure class' },
      ),
      Type.Null(),
    ]),
    errorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Error message for failures without a useful response body' }),
        Type.Null(),
      ]),
    ),
    timestamp: Type.String({
      format: 'date-time',
      description: 'Time when the delivery attempt started',
    }),
  },
  { ref: 'WebhookDelivery', description: 'Webhook delivery attempt' },
)

export type WebhookDelivery = Static<typeof WebhookDeliverySchema>

export const WebhookDeliveryDurationStatsSchema = Type.Object(
  { minimum: Type.Number(), average: Type.Number(), maximum: Type.Number() },
  {
    ref: 'WebhookDeliveryDurationStats',
    description: 'Webhook delivery duration statistics in milliseconds',
  },
)

export type WebhookDeliveryDurationStats = Static<typeof WebhookDeliveryDurationStatsSchema>

export const WebhookDeliveryStatsBucketSchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time' }),
    total: Type.Integer(),
    failed: Type.Integer(),
    durationMs: WebhookDeliveryDurationStatsSchema,
  },
  { ref: 'WebhookDeliveryStatsBucket', description: 'Webhook delivery stats for a time bucket' },
)

export type WebhookDeliveryStatsBucket = Static<typeof WebhookDeliveryStatsBucketSchema>

export const WebhookDeliveryStatsSchema = Type.Object(
  {
    buckets: Type.Array(WebhookDeliveryStatsBucketSchema),
    total: Type.Integer(),
    failed: Type.Integer(),
    durationMs: WebhookDeliveryDurationStatsSchema,
  },
  { ref: 'WebhookDeliveryStats', description: 'Webhook delivery aggregate stats' },
)

export type WebhookDeliveryStats = Static<typeof WebhookDeliveryStatsSchema>

export const WebhookDeliveryGroupSchema = Type.Object(
  {
    eventId: Type.String({ format: 'uuid' }),
    eventType: Type.String(),
    sandboxId: Type.String(),
    attempts: Type.Array(WebhookDeliverySchema),
  },
  {
    ref: 'WebhookDeliveryGroup',
    description: 'Webhook delivery attempts grouped by sandbox event',
  },
)

export type WebhookDeliveryGroup = Static<typeof WebhookDeliveryGroupSchema>

export const WebhookDeliveriesListPayloadSchema = Type.Object(
  {
    data: Type.Array(WebhookDeliveryGroupSchema),
    nextCursor: Type.Union([
      Type.String({
        description: 'Cursor to pass to the next list request, or null when there is no next page.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'WebhookDeliveriesListPayload',
    description: 'Paginated webhook delivery attempts grouped by event',
  },
)

export type WebhookDeliveriesListPayload = Static<typeof WebhookDeliveriesListPayloadSchema>

export const ManagementClusterProjectsSchema = Type.Object(
  { project_ids: Type.Array(Type.String({ format: 'uuid' })) },
  { ref: 'ManagementClusterProjects' },
)

export type ManagementClusterProjects = Static<typeof ManagementClusterProjectsSchema>

export const SandboxSettingsSchema = Type.Object(
  {
    defaultAllowPublicTraffic: Type.Optional(
      Type.Boolean({
        description:
          'Whether new sandboxes without an explicit network.allowPublicTraffic accept traffic without a traffic access token. Omission uses the public default. Existing sandboxes, resumes and forks keep their settings.',
      }),
    ),
    defaultExposeLocalhostPorts: Type.Optional(
      Type.Boolean({
        description:
          'Whether new sandboxes without an explicit network.exposeLocalhostPorts make services listening only on loopback reachable through sandbox URLs. Omission exposes them. Existing sandboxes, resumes and forks keep their settings.',
      }),
    ),
  },
  { ref: 'SandboxSettings' },
)

export type SandboxSettings = Static<typeof SandboxSettingsSchema>

export const ProjectSettingsSchema = Type.Object(
  { sandboxSettings: SandboxSettingsSchema },
  {
    ref: 'ProjectSettings',
    description: "The project's stored settings. PUT replaces the complete document.",
  },
)

export type ProjectSettings = Static<typeof ProjectSettingsSchema>

export const ManagementProjectSettingsRequestSchema = Type.Object(
  {
    revision: Type.Integer({
      minimum: 1,
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
    settings: ProjectSettingsSchema,
  },
  { ref: 'ManagementProjectSettingsRequest' },
)

export type ManagementProjectSettingsRequest = Static<typeof ManagementProjectSettingsRequestSchema>

export const ManagementProjectUpsertRequestSchema = Type.Object(
  {
    cluster_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 255 }),
    slug: Type.String({
      minLength: 1,
      maxLength: 63,
      description:
        'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
    }),
    email: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'Contact address recorded on the project.',
    }),
  },
  {
    ref: 'ManagementProjectUpsertRequest',
    description:
      "The properties of a project this side stores. Name, slug and email are synchronized on every accepted push. The cluster is fixed at creation.\n\nA project's tier is not among them, and this side assigns none. Limits arrive separately and in full through managementUpsertProjectLimits.",
  },
)

export type ManagementProjectUpsertRequest = Static<typeof ManagementProjectUpsertRequestSchema>

export const ManagementProjectSchema = Type.Intersect(
  [ManagementProjectUpsertRequestSchema, Type.Object({ id: Type.String({ format: 'uuid' }) })],
  { ref: 'ManagementProject' },
)

export type ManagementProject = Static<typeof ManagementProjectSchema>

export const ManagementProjectMemberIdentitySchema = Type.Object(
  {
    issuer: Type.String({ minLength: 1, maxLength: 2048 }),
    subject: Type.String({ minLength: 1, maxLength: 2048 }),
  },
  { ref: 'ManagementProjectMemberIdentity' },
)

export type ManagementProjectMemberIdentity = Static<typeof ManagementProjectMemberIdentitySchema>

export const ManagementProjectMemberApplyRequestSchema = Type.Object(
  {
    revision: Type.Integer({ minimum: 1 }),
    present: Type.Boolean(),
    is_default: Type.Optional(
      Type.Boolean({
        description:
          "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
        default: false,
      }),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('owner'), Type.Literal('member'), Type.Literal('viewer')], {
        description:
          "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
      }),
    ),
    identities: Type.Optional(Type.Array(ManagementProjectMemberIdentitySchema, { maxItems: 16 })),
  },
  { ref: 'ManagementProjectMemberApplyRequest' },
)

export type ManagementProjectMemberApplyRequest = Static<
  typeof ManagementProjectMemberApplyRequestSchema
>

export const ManagementDecidedAtSchema = Type.String({
  ref: 'ManagementDecidedAt',
  format: 'date-time',
  description:
    'When the caller decided this revision, in RFC 3339. Stored with the revision and used to measure how long the decision took to apply here. Omit it when the caller does not know; the delivery is then counted as origin unknown rather than as zero lag.',
})

export type ManagementDecidedAt = Static<typeof ManagementDecidedAtSchema>

export const ManagementProjectBlockRequestSchema = Type.Object(
  {
    revision: Type.Integer({
      minimum: 1,
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
    blocked: Type.Boolean({ description: 'Whether the project is refused billable work.' }),
    reason: Type.Optional(
      Type.String({
        description: 'Reason included in blocked-request errors. Cleared when blocked is false.',
      }),
    ),
    decided_at: Type.Optional(ManagementDecidedAtSchema),
  },
  {
    ref: 'ManagementProjectBlockRequest',
    description:
      'Desired project block state. A newer revision replaces the state, including any intervening manual block or unblock.',
  },
)

export type ManagementProjectBlockRequest = Static<typeof ManagementProjectBlockRequestSchema>

export const ManagementProjectBanRequestSchema = Type.Object(
  {
    revision: Type.Integer({
      minimum: 1,
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
    banned: Type.Boolean({ description: 'Whether the project is refused at authentication.' }),
    decided_at: Type.Optional(ManagementDecidedAtSchema),
  },
  {
    ref: 'ManagementProjectBanRequest',
    description:
      'Desired project ban state. A newer revision replaces the state, including any intervening manual ban or unban.',
  },
)

export type ManagementProjectBanRequest = Static<typeof ManagementProjectBanRequestSchema>

export const ManagementProjectLimitsSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'ManagementProjectLimits',
  description:
    "A project's effective limits, already resolved by the caller. Every field is absolute: this side stores what it is given and performs no arithmetic of its own.\n\nThe minimums below are the contract for what a limit may be, at least as strict as the CHECK constraints on default_limits. project_limits stores the same values under looser constraints on purpose — it is a push target, and a floor that only rejects the impossible keeps a future decision about what is allowed a change to this schema rather than a migration.\n\n`max_disk_size_mb` and `max_free_disk_size_mb` are one ceiling under two names, and either name alone carries it. A caller that sends both must send them equal; a caller that sends neither is refused. Sending both is what a caller does while receivers older than the second name are still running.",
})

export type ManagementProjectLimits = Static<typeof ManagementProjectLimitsSchema>

export const ClusterIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const RigIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TemplateIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BuildIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SandboxIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NodeIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApiKeyIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AliasIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const SnapshotIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Identifier of the snapshot (template ID)' })),
)
export const TagParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Tag name' })),
)
export const TagQueryParamsSchema = resolver(toStandardSchemaV1(Type.String({ minLength: 1 })))
export const TagAssignmentLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '6' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 25,
          () => 'must be <= 25',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TagGroupsLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TagGroupsCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagGroupsSearchParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-z0-9._-]*$', maxLength: 64 })),
)
export const TagGroupsSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('latest_desc'),
          Type.Literal('latest_asc'),
          Type.Literal('name_asc'),
          Type.Literal('name_desc'),
        ],
        { default: 'latest_desc' },
      ),
    ),
  ),
)
export const TagAssignmentsLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TagAssignmentsCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PaginationNextTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TemplatesSearchParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 256 })),
)
export const TemplatesSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('created_at_desc'),
          Type.Literal('created_at_asc'),
          Type.Literal('updated_at_desc'),
          Type.Literal('updated_at_asc'),
        ],
        { default: 'created_at_desc' },
      ),
    ),
  ),
)
export const TemplatesPublicParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const TemplatesCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TemplatesLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const BuildIDOrTemplateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BuildStatusesParamsSchema = resolver(toStandardSchemaV1(Type.Array(BuildStatusSchema)))
export const TemplateBuildStatusesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(TemplateBuildStatusSchema, { uniqueItems: true })),
)
export const TemplateBuildTagsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { maxItems: 100 })),
)
export const BuildsCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BuildsLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const BuildIDsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ format: 'uuid' }), { maxItems: 100 })),
)
export const VolumeIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SecretIDParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
    }),
  ),
)
export const WebhookIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const IdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 })),
)

export const ShouldRetryHeaderSchema = resolver(toStandardSchemaV1(Type.Boolean()))
export const XNextTokenHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const XTotalRunningHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _401Response = {
  description: 'Authentication error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _403Response = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _404Response = {
  description: 'Not found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _409Response = {
  description: 'Conflict',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _429Response = {
  description: 'Too many requests',
  headers: {
    'Retry-After': {
      description: 'When present, the number of seconds to wait before retrying the request.',
      required: false,
      schema: resolver(toStandardSchemaV1(Type.Integer({ minimum: 0 }))),
      example: 30,
    },
  },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _500Response = {
  description: 'Server error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _501Response = {
  description: 'Not implemented by this deployment',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _502Response = {
  description: 'Backend error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _503Response = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _504Response = {
  description: 'Backend timeout',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
