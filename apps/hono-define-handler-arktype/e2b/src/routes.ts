import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TelemetryTeamNameSchema = type({ name: 'string', 'clusterId?': 'string.uuid' })

export type TelemetryTeamName = typeof TelemetryTeamNameSchema.infer

export const TelemetryClusterNameSchema = type({
  id: 'string.uuid',
  name: 'string',
  'clientId?': 'string',
})

export type TelemetryClusterName = typeof TelemetryClusterNameSchema.infer

export const TelemetryNamesSchema = type({
  teams: type({ '[string]': TelemetryTeamNameSchema }),
  clusters: type(TelemetryClusterNameSchema).array(),
})

export type TelemetryNames = typeof TelemetryNamesSchema.infer

export const RigSchema = type({
  id: type('string').describe('Rig identifier (e.g. "default")'),
  provider: type('string').describe('Cloud provider backing the rig ("aws" or "gcp")'),
  resourceID: type('string').describe(
    'Canonical cloud resource ID of the scaling group backing the rig (ARN on AWS, self-link on GCP)',
  ),
  capacityDesired: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Desired number of instances in the rig',
  ),
  'capacityMin?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Minimum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
  ),
  'capacityMax?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Maximum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
  ),
  capacityCurrent: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of instances currently attached to the rig',
  ),
}).describe('An orchestrator node pool backed by one cloud scaling group')

export type Rig = typeof RigSchema.infer

export const RigCapacityChangeSchema = type({
  desired: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Absolute desired number of instances in the rig'),
}).describe("Desired capacity to set on the rig's scaling group")

export type RigCapacityChange = typeof RigCapacityChangeSchema.infer

export const RigInstanceSchema = type({
  id: type('string').describe(
    'Provider instance ID (EC2 instance ID on AWS, instance name on GCP), also the node ID the orchestrator reports',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the provider created the instance. Omitted while the instance is transitioning.',
  ),
  transitioning: type('boolean').describe(
    'The provider is creating, deleting, recreating or otherwise mutating the instance',
  ),
  terminating: type('boolean').describe(
    'The instance is on its way out of the group and can never become healthy again',
  ),
}).describe("An instance attached to a rig's scaling group")

export type RigInstance = typeof RigInstanceSchema.infer

export const RigErrorSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the error occurred'),
  code: type('string').describe(
    'Provider-specific error code (e.g. ZONE_RESOURCE_POOL_EXHAUSTED, Failed)',
  ),
  message: type('string').describe('Human-readable error message'),
  'instance?': type('string').describe('Instance the error relates to, if any'),
  'action?': type('string').describe(
    'Action being performed when the error occurred (e.g. CREATING)',
  ),
}).describe(
  "Scaling error on the rig's scaling group, e.g. a failed instance creation due to resource exhaustion\n",
)

export type RigError = typeof RigErrorSchema.infer

export const TeamUserSchema = type({
  id: type('string.uuid').describe('Identifier of the user'),
  email: type('string | null').describe('Email of the user'),
})

export type TeamUser = typeof TeamUserSchema.infer

export const TemplateUpdateRequestSchema = type({
  'public?': type('boolean').describe(
    'Whether the template is public or only accessible by the team',
  ),
})

export type TemplateUpdateRequest = typeof TemplateUpdateRequestSchema.infer

export const TemplateUpdateResponseSchema = type({
  names: type('string[]').describe(
    'Names of the template (namespace/alias format when namespaced)',
  ),
})

export type TemplateUpdateResponse = typeof TemplateUpdateResponseSchema.infer

export const CPUCountSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
).describe('CPU cores for the sandbox')

export type CPUCount = typeof CPUCountSchema.infer

export const MemoryMBSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 128',
).describe('Memory for the sandbox in MiB')

export type MemoryMB = typeof MemoryMBSchema.infer

export const DiskSizeMBSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
).describe('Disk size for the sandbox in MiB')

export type DiskSizeMB = typeof DiskSizeMBSchema.infer

export const MinFreeDiskMbSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
).describe(
  "Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum.",
)

export type MinFreeDiskMb = typeof MinFreeDiskMbSchema.infer

export const EnvdVersionSchema = type('string').describe(
  'Version of the envd running in the sandbox',
)

export type EnvdVersion = typeof EnvdVersionSchema.infer

export const SandboxMetadataSchema = type({
  '[string]': type('string').describe('Metadata of the sandbox'),
})

export type SandboxMetadata = typeof SandboxMetadataSchema.infer

export const SandboxStateSchema = type("'running' | 'paused'").describe('State of the sandbox')

export type SandboxState = typeof SandboxStateSchema.infer

export const OrderDirectionSchema = type("'asc' | 'desc'").describe('Sort direction')

export type OrderDirection = typeof OrderDirectionSchema.infer

export const SnapshotInfoSchema = type({
  snapshotID: type('string').describe(
    'Identifier of the snapshot template including the tag. Uses namespace/alias when a name was provided (e.g. team-slug/my-snapshot:default), otherwise falls back to the raw template ID (e.g. abc123:default).',
  ),
  names: type('string[]').describe(
    'Full names of the snapshot template including team namespace and tag (e.g. team-slug/my-snapshot:v2)',
  ),
})

export type SnapshotInfo = typeof SnapshotInfoSchema.infer

export const EnvVarsSchema = type({
  '[string]': type('string').describe('Environment variables for the sandbox'),
})

export type EnvVars = typeof EnvVarsSchema.infer

export const McpSchema = type(type({ '[string]': 'unknown' }))
  .or('null')
  .describe('MCP configuration for the sandbox')

export type Mcp = typeof McpSchema.infer

export const SandboxEgressProxyTLSConfigSchema = type(
  type({
    enabled: type('boolean').describe(
      'Connect to the proxy over TLS. When false, no other field in this object may be set.',
    ),
    'serverName?': type('string')
      .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
      .describe(
        'Name to verify the proxy certificate against, and to send as SNI. Defaults to the host part of address. Set this only when the certificate does not match the address the proxy is reached at.',
      ),
    'caCert?': type('string')
      .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
      .describe(
        'One or more PEM-encoded certificates to verify the proxy against, for a proxy fronted by a private CA. These replace the system trust store, which is what is used when this is omitted. The system trust store depends on the host the orchestrator runs on, so set this to get the same verification everywhere.',
      ),
  }),
)
  .or('null')
  .describe(
    'TLS for the connection to the SOCKS5 proxy. The SOCKS5 negotiation and the tunneled traffic both run inside the TLS session, so the proxy credentials are not sent in the clear. This secures only the hop to the proxy; what the proxy does onward is its own concern. A half-close from the sandbox reaches the proxy as a TLS close_notify, not a TCP FIN, and a proxy that treats close_notify as a full close cuts the reply short.',
  )

export type SandboxEgressProxyTLSConfig = typeof SandboxEgressProxyTLSConfigSchema.infer

export const SandboxEgressProxyConfigSchema = type(
  type({
    address: type('string').describe(
      'SOCKS5 proxy address in host:port format (e.g. "proxy.example.com:1080").',
    ),
    'username?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Optional SOCKS5 username (RFC 1929), max 255 bytes.'),
    'password?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Optional SOCKS5 password (RFC 1929), max 255 bytes.'),
    'tls?': SandboxEgressProxyTLSConfigSchema,
  }),
)
  .or('null')
  .describe(
    'SOCKS5 proxy for sandbox egress. Outbound TCP is tunneled through the proxy after allow/deny filtering; the sandbox is unaware. Domain-matched flows use remote DNS (ATYP=domain).',
  )

export type SandboxEgressProxyConfig = typeof SandboxEgressProxyConfigSchema.infer

export const SandboxNetworkTransformSchema = type({
  'headers?': type({ '[string]': 'string' }).describe(
    'HTTP headers to inject or override in matching requests. An existing header with the same name is replaced. Values are plain strings; secret resolution happens client-side before sending to the API.\n',
  ),
}).describe('Transformations applied to matching egress requests before forwarding.')

export type SandboxNetworkTransform = typeof SandboxNetworkTransformSchema.infer

export const SandboxNetworkRuleSchema = type({
  'transform?': SandboxNetworkTransformSchema,
}).describe('Transform rule applied to egress requests matching a domain pattern.')

export type SandboxNetworkRule = typeof SandboxNetworkRuleSchema.infer

export const SandboxNetworkConfigSchema = type({
  'allowPublicTraffic?': type('boolean | null').describe(
    "Whether sandbox URLs accept traffic without the sandbox's traffic access token. When omitted or null on create, the project's default applies, which is true unless the project changed it.",
  ),
  'exposeLocalhostPorts?': type('boolean | null').describe(
    "Whether services listening only on loopback (127.0.0.1, localhost, ::1) inside the sandbox are reachable through sandbox URLs. Services listening on all interfaces are reachable either way. When omitted or null on create, the project's default applies, which is true unless the project changed it. A sandbox keeps the value it was created with through pause and resume. Setting it to false needs a template built with a recent envd: for an older template the create is refused until the template is rebuilt, and a project default of false does not apply, so its sandboxes keep exposing them.",
  ),
  'allowOut?': type('string[]').describe(
    'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
  ),
  'denyOut?': type('string[]').describe(
    'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
  ),
  'dnsServers?': type('string[]')
    .and(type('unknown[] <= 10'))
    .describe(
      "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to allow the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
    ),
  'egressProxy?': SandboxEgressProxyConfigSchema,
  'maskRequestHost?': type('string').describe(
    'Specify host mask which will be used for all sandbox requests',
  ),
  'httpsPorts?': type(
    type(
      'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 & number.integer <= 65535',
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Sandbox ports that serve HTTPS rather than plaintext HTTP. Affects how the proxy reaches the service inside the sandbox; the public URL is HTTPS either way. Certificates are not verified, so self-signed ones work. The envd port (49983) cannot be listed.',
    ),
  'rules?': type({ '[string]': type(SandboxNetworkRuleSchema).array() }).describe(
    'Per-domain transform rules applied to matching outbound HTTPS requests. Keys may be exact DNS names (for example, "api.example.com") or a leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
  ),
})

export type SandboxNetworkConfig = typeof SandboxNetworkConfigSchema.infer

export const SandboxNetworkUpdateConfigSchema = type({
  'allowOut?': type('string[]').describe(
    'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
  ),
  'denyOut?': type('string[]').describe(
    'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
  ),
  'dnsServers?': type('string[]')
    .and(type('unknown[] <= 10'))
    .describe(
      "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to reset to the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
    ),
  'egressProxy?': SandboxEgressProxyConfigSchema,
  'rules?': type({ '[string]': type(SandboxNetworkRuleSchema).array() }).describe(
    'Per-domain transform rules applied to matching outbound HTTPS requests. Replaces all existing rules when provided. Keys may be exact DNS names or a single leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
  ),
  'allow_internet_access?': type('boolean').describe(
    'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
  ),
}).describe(
  'Network configuration update for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting a field clears it.',
)

export type SandboxNetworkUpdateConfig = typeof SandboxNetworkUpdateConfigSchema.infer

export const SandboxAutoResumeEnabledSchema = type('boolean').describe(
  'Auto-resume enabled flag for paused sandboxes. Default false.',
)

export type SandboxAutoResumeEnabled = typeof SandboxAutoResumeEnabledSchema.infer

export const SandboxAutoResumeConfigSchema = type({
  enabled: SandboxAutoResumeEnabledSchema,
}).describe('Auto-resume configuration for paused sandboxes.')

export type SandboxAutoResumeConfig = typeof SandboxAutoResumeConfigSchema.infer

export const SandboxPausedRetentionSecondsSchema = type(
  type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 3600n || ctx.mustBe('at least 3600'))
    .narrow((data, ctx) => data <= 3153600000n || ctx.mustBe('at most 3153600000')),
)
  .or('null')
  .describe(
    'Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically.',
  )

export type SandboxPausedRetentionSeconds = typeof SandboxPausedRetentionSecondsSchema.infer

export const SandboxOnTimeoutSchema = type("'kill' | 'pause'").describe(
  'Action taken when the sandbox times out.',
)

export type SandboxOnTimeout = typeof SandboxOnTimeoutSchema.infer

export const SandboxLifecycleSchema = type({
  autoResume: type('boolean').describe('Whether the sandbox can auto-resume.'),
  onTimeout: SandboxOnTimeoutSchema,
}).describe('Sandbox lifecycle policy returned by sandbox info.')

export type SandboxLifecycle = typeof SandboxLifecycleSchema.infer

export const EnvdUnresponsiveAtPauseSchema = type('boolean').describe(
  'True when the snapshot a paused sandbox would resume from was taken while the sandbox guest agent was not responding. A plain resume of it is refused with 409 and error_code sandbox_snapshot_guest_agent_unresponsive, because restoring that memory would bring the unresponsive agent back; resume it without memory (`memory: false`), which cold-boots the sandbox from its disk. Omitted for a running sandbox and for a snapshot whose agent answered.',
)

export type EnvdUnresponsiveAtPause = typeof EnvdUnresponsiveAtPauseSchema.infer

export const SandboxPauseModeSchema = type("'full' | 'filesystem'").describe(
  "What the sandbox's latest pause saved. `full` saved the filesystem and the memory, and resuming restores the sandbox where it left off. `filesystem` saved only the filesystem, and resuming reboots the sandbox from disk. Returned for a paused sandbox once its pause has finished, and omitted while it is still pausing.",
)

export type SandboxPauseMode = typeof SandboxPauseModeSchema.infer

export const SandboxLogSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the log entry'),
  line: type('string').describe('Log line content'),
}).describe('Log entry with timestamp and line')

export type SandboxLog = typeof SandboxLogSchema.infer

export const LogLevelSchema = type("'debug' | 'info' | 'warn' | 'error'").describe(
  'State of the sandbox',
)

export type LogLevel = typeof LogLevelSchema.infer

export const SandboxLogEntrySchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the log entry'),
  message: type('string').describe('Log message content'),
  level: LogLevelSchema,
  fields: type({ '[string]': 'string' }),
})

export type SandboxLogEntry = typeof SandboxLogEntrySchema.infer

export const SandboxLogsSchema = type({
  logs: type(SandboxLogSchema).array().describe('Logs of the sandbox'),
  logEntries: type(SandboxLogEntrySchema).array().describe('Structured logs of the sandbox'),
})

export type SandboxLogs = typeof SandboxLogsSchema.infer

export const SandboxLogsV2ResponseSchema = type({
  logs: type(SandboxLogEntrySchema).array().describe('Sandbox logs structured'),
})

export type SandboxLogsV2Response = typeof SandboxLogsV2ResponseSchema.infer

export const SandboxMetricSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the metric entry'),
  timestampUnix: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the metric entry in Unix time (seconds since epoch)'),
  cpuCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of CPU cores',
  ),
  cpuUsedPct: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('CPU usage percentage'),
  memUsed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Memory used in bytes'),
  memTotal: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total memory in bytes'),
  memCache: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Cached memory (page cache) in bytes'),
  diskUsed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Disk used in bytes'),
  diskTotal: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total disk space in bytes'),
}).describe('Metric entry with timestamp and line')

export type SandboxMetric = typeof SandboxMetricSchema.infer

export const SandboxVolumeMountSchema = type({
  name: type('string').describe('Name of the volume'),
  path: type('string').describe('Path of the volume'),
})

export type SandboxVolumeMount = typeof SandboxVolumeMountSchema.infer

export const SandboxSchema = type({
  templateID: type('string').describe(
    'Identifier of the template from which is the sandbox created',
  ),
  sandboxID: type('string').describe('Identifier of the sandbox'),
  'alias?': type('string').describe('Alias of the template'),
  clientID: type('string').describe('Identifier of the client'),
  envdVersion: EnvdVersionSchema,
  'envdAccessToken?': type('string').describe('Access token used for envd communication'),
  'trafficAccessToken?': type('string | null').describe(
    'Token required for accessing sandbox via proxy.',
  ),
  'domain?': type('string | null').describe('Base domain where the sandbox traffic is accessible'),
  'cpuCount?': CPUCountSchema.describe(
    'Online vCPUs the sandbox runs with. A connect reports the count of the sandbox it returns, which differs from a requested cpuCount when the request was ignored. Absent from older API versions.',
  ),
  'memoryMB?': MemoryMBSchema.describe(
    "Memory the sandbox runs with in MiB. A connect reports the size of the sandbox it returns, which differs from a requested memoryMB when the request was ignored. While the API does not know a sandbox's size (it was started by an older API version, for example), this reports its boot RAM. Absent from older API versions.",
  ),
})

export type Sandbox = typeof SandboxSchema.infer

export const SandboxDetailSchema = type({
  templateID: type('string').describe(
    'Identifier of the template from which is the sandbox created',
  ),
  'alias?': type('string').describe('Alias of the template'),
  sandboxID: type('string').describe('Identifier of the sandbox'),
  clientID: type('string').describe('Identifier of the client'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the sandbox was started'),
  endAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the sandbox will expire'),
  envdVersion: EnvdVersionSchema,
  'envdUnresponsiveAtPause?': EnvdUnresponsiveAtPauseSchema,
  'envdAccessToken?': type('string').describe('Access token used for envd communication'),
  'allowInternetAccess?': type('boolean | null').describe(
    'Whether internet access was explicitly enabled or disabled for the sandbox. Null means it was not explicitly set.',
  ),
  'domain?': type('string | null').describe('Base domain where the sandbox traffic is accessible'),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  'metadata?': SandboxMetadataSchema,
  state: SandboxStateSchema,
  'network?': SandboxNetworkConfigSchema,
  'lifecycle?': SandboxLifecycleSchema,
  'pauseMode?': SandboxPauseModeSchema,
  pausedRetentionSeconds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
    ),
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
    ),
  'volumeMounts?': type(SandboxVolumeMountSchema).array(),
})

export type SandboxDetail = typeof SandboxDetailSchema.infer

export const SandboxRecordSchema = type({
  templateID: type('string').describe(
    'Identifier of the template from which is the sandbox created',
  ),
  'alias?': type('string').describe('Alias of the template'),
  sandboxID: type('string').describe('Identifier of the sandbox'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the sandbox was started'),
  'stoppedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the sandbox was stopped'),
  'domain?': type('string | null').describe('Base domain where the sandbox traffic is accessible'),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  retentionExpired: type('boolean').describe(
    'Whether the sandbox ended more than the fixed retention window ago, so its monitoring and logs data is no longer available',
  ),
  eventsRetentionExpired: type('boolean').describe(
    "Whether the sandbox ended more than the team's events retention window ago, so its events data is no longer available",
  ),
})

export type SandboxRecord = typeof SandboxRecordSchema.infer

export const ListedSandboxSchema = type({
  templateID: type('string').describe(
    'Identifier of the template from which is the sandbox created',
  ),
  'alias?': type('string').describe('Alias of the template'),
  sandboxID: type('string').describe('Identifier of the sandbox'),
  clientID: type('string').describe('Identifier of the client'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the sandbox was started'),
  endAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the sandbox will expire'),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  'metadata?': SandboxMetadataSchema,
  state: SandboxStateSchema,
  envdVersion: EnvdVersionSchema,
  'envdUnresponsiveAtPause?': EnvdUnresponsiveAtPauseSchema,
  pausedRetentionSeconds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
    ),
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
    ),
  'volumeMounts?': type(SandboxVolumeMountSchema).array(),
})

export type ListedSandbox = typeof ListedSandboxSchema.infer

export const SandboxesWithMetricsSchema = type({
  sandboxes: type({ '[string]': SandboxMetricSchema }),
})

export type SandboxesWithMetrics = typeof SandboxesWithMetricsSchema.infer

export const SandboxIamTokenSchema = type({
  audience: type('string').describe('Audience of the workload token, stored exactly as provided.'),
  tokenType: type('string').describe('Workload token type.'),
})

export type SandboxIamToken = typeof SandboxIamTokenSchema.infer

export const SandboxIamTokensSchema = type({ '[string]': SandboxIamTokenSchema }).describe(
  'Named workload-token definitions, keyed by a caller-chosen token name.',
)

export type SandboxIamTokens = typeof SandboxIamTokensSchema.infer

export const SandboxIamSchema = type({ 'tokens?': SandboxIamTokensSchema }).describe(
  'Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.',
)

export type SandboxIam = typeof SandboxIamSchema.infer

export const NewSandboxSchema = type({
  templateID: type('string').describe('Identifier of the required template'),
  'timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Time to live for the sandbox in seconds.'),
  'cpuCount?': CPUCountSchema.describe(
    "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
  ),
  'memoryMB?': MemoryMBSchema.describe(
    "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
  ),
  'autoPause?': type('boolean').describe('Automatically pauses the sandbox after the timeout'),
  'autoPauseMemory?': type('boolean').describe(
    'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
  ),
  'autoResume?': SandboxAutoResumeConfigSchema,
  'secure?': type('boolean').describe(
    "Ignored. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
  ),
  'allow_internet_access?': type('boolean').describe(
    'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
  ),
  'network?': SandboxNetworkConfigSchema,
  'metadata?': SandboxMetadataSchema,
  'envVars?': EnvVarsSchema,
  'mcp?': McpSchema,
  'iam?': SandboxIamSchema,
  'volumeMounts?': type(SandboxVolumeMountSchema).array(),
})

export type NewSandbox = typeof NewSandboxSchema.infer

export const NewSandboxV2Schema = type({
  templateID: type('string').describe('Identifier of the required template'),
  'timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Time to live for the sandbox in seconds.'),
  'cpuCount?': CPUCountSchema.describe(
    "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
  ),
  'memoryMB?': MemoryMBSchema.describe(
    "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
  ),
  'autoPause?': type('boolean').describe('Automatically pauses the sandbox after the timeout'),
  'autoPauseMemory?': type('boolean').describe(
    'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
  ),
  'autoResume?': SandboxAutoResumeConfigSchema,
  'pausedRetentionSeconds?': SandboxPausedRetentionSecondsSchema,
  'allow_internet_access?': type('boolean').describe(
    'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
  ),
  'network?': SandboxNetworkConfigSchema,
  'metadata?': SandboxMetadataSchema,
  'envVars?': EnvVarsSchema,
  'mcp?': McpSchema,
  'iam?': SandboxIamSchema,
  'volumeMounts?': type(SandboxVolumeMountSchema).array(),
}).describe(
  "Sandbox creation request. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
)

export type NewSandboxV2 = typeof NewSandboxV2Schema.infer

export const ResumedSandboxSchema = type({
  'timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Time to live for the sandbox in seconds.'),
  'cpuCount?': CPUCountSchema.describe(
    "Online vCPU target for the resumed sandbox. Defaults to the snapshot's cpuCount; at most the template's maxCpuCount (fixed-size templates accept only their cpuCount).",
  ),
  'memoryMB?': MemoryMBSchema.describe(
    "Memory for the resumed sandbox in MiB. Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB.",
  ),
  'autoPause?': type('boolean').describe('Automatically pauses the sandbox after the timeout'),
  'memory?': type('boolean').describe(
    'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
  ),
})

export type ResumedSandbox = typeof ResumedSandboxSchema.infer

export const ConnectSandboxSchema = type({
  timeout: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Timeout in seconds from the current time after which the sandbox should expire'),
  'memory?': type('boolean').describe(
    'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
  ),
})

export type ConnectSandbox = typeof ConnectSandboxSchema.infer

export const ConnectSandboxV2Schema = type({
  'timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Timeout in seconds from the current time after which the sandbox should expire'),
  'memory?': type('boolean').describe(
    'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
  ),
  'memoryMB?': MemoryMBSchema.describe(
    "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
  ),
  'cpuCount?': CPUCountSchema.describe(
    "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
  ),
})

export type ConnectSandboxV2 = typeof ConnectSandboxV2Schema.infer

export const SandboxPausedRetentionRequestSchema = type({
  pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema,
})

export type SandboxPausedRetentionRequest = typeof SandboxPausedRetentionRequestSchema.infer

export const SandboxTimeoutRequestSchema = type({
  timeout: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Timeout in seconds from the current time after which the sandbox should expire'),
})

export type SandboxTimeoutRequest = typeof SandboxTimeoutRequestSchema.infer

export const SandboxRefreshRequestSchema = type({
  'duration?': type('number.integer >= 0 & number.integer <= 3600').describe(
    'Duration for which the sandbox should be kept alive in seconds',
  ),
})

export type SandboxRefreshRequest = typeof SandboxRefreshRequestSchema.infer

export const SandboxSnapshotRequestSchema = type({
  'name?': type('string').describe(
    'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
  ),
  'memory?': type('boolean').describe(
    "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
  ),
})

export type SandboxSnapshotRequest = typeof SandboxSnapshotRequestSchema.infer

export const SandboxPauseRequestSchema = type({
  'memory?': type('boolean').describe(
    'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
  ),
  'requireHealthyGuest?': type('boolean').describe(
    'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
  ),
})

export type SandboxPauseRequest = typeof SandboxPauseRequestSchema.infer

export const SandboxForkRequestSchema = type({
  'timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Time to live for the new forked sandboxes in seconds.'),
  'count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  ).describe(
    'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
  ),
})

export type SandboxForkRequest = typeof SandboxForkRequestSchema.infer

export const ErrorSchema = type({
  code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Error code'),
  'error_code?': type('string').describe(
    'Machine-readable semantic error code. Not a closed set; initial values: sandbox_capacity_unavailable, sandbox_placement_timeout, sandbox_no_compatible_node, sandbox_create_failed (a node could not create the sandbox this time; retry), sandbox_create_refused (a node refused the sandbox for a reason no retry changes, such as a vcpu count out of bounds in the stored build; a server error, since no request field reaches that check), internal_server_error, secret_limit_reached, idempotency_request_mismatch, idempotency_in_progress, idempotency_outcome_unknown, sandbox_snapshot_guest_agent_unresponsive (a plain resume of a snapshot taken while the sandbox guest agent was not responding; resume it with memory: false).',
  ),
  message: type('string').describe('Error'),
})

export type Error = typeof ErrorSchema.infer

export const SandboxForkResultSchema = type({
  'sandbox?': SandboxSchema,
  'error?': ErrorSchema,
}).describe(
  'Result of one requested fork. Exactly one of sandbox or error is set: sandbox when the fork started successfully, error when it failed to start.',
)

export type SandboxForkResult = typeof SandboxForkResultSchema.infer

export const TeamMetricSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the metric entry'),
  timestampUnix: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the metric entry in Unix time (seconds since epoch)'),
  concurrentSandboxes: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of concurrent sandboxes for the team'),
  sandboxStartRate: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Number of sandboxes started per second'),
}).describe('Team metric with timestamp')

export type TeamMetric = typeof TeamMetricSchema.infer

export const MaxTeamMetricSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the metric entry'),
  timestampUnix: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the metric entry in Unix time (seconds since epoch)'),
  value: type('number').describe('The maximum value of the requested metric in the given interval'),
}).describe('Team metric with timestamp')

export type MaxTeamMetric = typeof MaxTeamMetricSchema.infer

export const TeamStatusResponseSchema = type({
  isBanned: type('boolean').describe('Whether the team is banned'),
  isBlocked: type('boolean').describe('Whether the team is blocked'),
  blockedReason: type('string | null').describe(
    'Why the team is blocked, if a reason was recorded',
  ),
})

export type TeamStatusResponse = typeof TeamStatusResponseSchema.infer

export const TeamLimitsSchema = type({
  maxLengthHours: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum sandbox lifetime, in hours'),
  concurrentSandboxes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of sandboxes running at once'),
  concurrentTemplateBuilds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of template builds running at once'),
  maxVcpu: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum vCPUs per sandbox'),
  maxRamMb: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum memory per sandbox, in MiB'),
  diskMb: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Disk size per sandbox, in MiB'),
  eventsTtlDays: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of days sandbox events are kept'),
  defaultFreeDiskSizeMb: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Free disk space a template build gets when it requests none, in MiB'),
  maxFreeDiskSizeMb: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum free disk space a template build may request, in MiB'),
  apiTeamRpsList: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Requests per second the team may make to list endpoints'),
  apiTeamRpsDelete: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Requests per second the team may make to delete endpoints'),
  maxSecrets: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of secrets the team may store'),
}).describe("The team's effective resource limits")

export type TeamLimits = typeof TeamLimitsSchema.infer

export const TeamLimitsResponseSchema = type({ limits: TeamLimitsSchema })

export type TeamLimitsResponse = typeof TeamLimitsResponseSchema.infer

export const ClusterTeamListItemSchema = type({
  id: 'string.uuid',
  email: 'string',
  'name?': 'string | null',
  'slug?': 'string | null',
  isBanned: 'boolean',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ClusterTeamListItem = typeof ClusterTeamListItemSchema.infer

export const ClusterTeamCountSchema = type({
  clusterId: 'string.uuid',
  teamCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of live teams assigned to the cluster'),
})

export type ClusterTeamCount = typeof ClusterTeamCountSchema.infer

export const ClusterTeamCountListSchema = type({ items: type(ClusterTeamCountSchema).array() })

export type ClusterTeamCountList = typeof ClusterTeamCountListSchema.infer

export const ClusterTeamListResponseSchema = type({
  items: type(ClusterTeamListItemSchema).array(),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of teams assigned to the cluster, ignoring limit and offset'),
})

export type ClusterTeamListResponse = typeof ClusterTeamListResponseSchema.infer

export const AdminSandboxKillResultSchema = type({
  killedCount: type('number.integer').describe('Number of sandboxes successfully killed'),
  failedCount: type('number.integer').describe('Number of sandboxes that failed to kill'),
})

export type AdminSandboxKillResult = typeof AdminSandboxKillResultSchema.infer

export const AdminSandboxStateSchema = type("'running' | 'paused' | 'killed'").describe(
  "State after the sandbox's latest create, resume, pause or kill event",
)

export type AdminSandboxState = typeof AdminSandboxStateSchema.infer

export const AdminSandboxSchema = type({
  sandboxID: type('string').describe('Identifier of the sandbox'),
  teamID: type('string.uuid').describe('Identifier of the team that owns the sandbox'),
  state: AdminSandboxStateSchema,
})

export type AdminSandbox = typeof AdminSandboxSchema.infer

export const AdminSandboxBuildStatusGroupSchema = type(
  "'pending' | 'in_progress' | 'ready' | 'failed'",
).describe(
  'Coarse build state derived from the build status: pending (pending,\nwaiting), in_progress (in_progress, building, snapshotting), ready\n(ready, uploaded, success) or failed (any other status)\n',
)

export type AdminSandboxBuildStatusGroup = typeof AdminSandboxBuildStatusGroupSchema.infer

export const AdminSandboxBuildSchema = type({
  buildID: type('string.uuid').describe('Identifier of the build'),
  templateID: type('string').describe(
    'Identifier of the snapshot template the build is assigned to',
  ),
  tag: type('string').describe('Tag the build is assigned under'),
  status: type('string').describe('Same value as statusGroup'),
  statusGroup: AdminSandboxBuildStatusGroupSchema,
  clusterNodeID: type('string | null').describe(
    'Node that produced the build, null when it was not recorded',
  ),
  assignedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the build was assigned to the template under this tag'),
  isCurrent: type('boolean').describe(
    "Whether this build is the template's newest ready assignment under\nthe tag, the build a resume uses, regardless of the status filter\n",
  ),
  restorable: type('boolean').describe(
    'Whether the restore route would accept this build: it is ready,\nassigned under the default tag, not the current build, and its\nsnapshot template is not deleted\n',
  ),
}).describe("A build assigned to a sandbox's snapshot template under a tag")

export type AdminSandboxBuild = typeof AdminSandboxBuildSchema.infer

export const AdminSandboxBuildListSchema = type({
  items: type(AdminSandboxBuildSchema).array(),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of assignments matching the tag and status filter, ignoring limit and offset',
    ),
  snapshotTemplateID: type('string | null').describe(
    "Identifier of the template that holds the sandbox's snapshot, null\nwhen the sandbox has no snapshot\n",
  ),
})

export type AdminSandboxBuildList = typeof AdminSandboxBuildListSchema.infer

export const AdminSandboxBuildRestoreRequestSchema = type({
  buildID: type('string.uuid').describe(
    "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
  ),
})

export type AdminSandboxBuildRestoreRequest = typeof AdminSandboxBuildRestoreRequestSchema.infer

export const AdminSandboxBuildRestoreResultSchema = type({
  sandboxID: type('string').describe('Identifier of the sandbox'),
  templateID: type('string').describe(
    'Identifier of the snapshot template that received the assignment',
  ),
  buildID: type('string.uuid').describe("Build that is now the template's current default build"),
  assignedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the new assignment was written'),
  previousBuildID: type('string.uuid | null').describe(
    'Build that was current before the restore, null when there was none',
  ),
})

export type AdminSandboxBuildRestoreResult = typeof AdminSandboxBuildRestoreResultSchema.infer

export const AdminSandboxOverviewTeamSchema = type({
  id: type('string.uuid').describe('Identifier of the team'),
  name: type('string | null').describe('Name of the team'),
  email: type('string | null').describe('Contact email of the team'),
}).describe('The team the sandbox belongs to')

export type AdminSandboxOverviewTeam = typeof AdminSandboxOverviewTeamSchema.infer

export const AdminSandboxPauseKindSchema = type("'memory' | 'filesystem'").describe(
  'What a pause kept: memory is a full snapshot that resumes where the\nsandbox left off, filesystem keeps only the root filesystem and boots\nit again on resume\n',
)

export type AdminSandboxPauseKind = typeof AdminSandboxPauseKindSchema.infer

export const AdminSandboxLastPauseSchema = type({
  kind: AdminSandboxPauseKindSchema.describe('Kind of snapshot the most recent pause took'),
  autoPause: type('boolean').describe(
    'Whether the sandbox pauses instead of being killed on timeout, as of the most recent pause',
  ),
  autoPauseKind: AdminSandboxPauseKindSchema.describe(
    'Kind of snapshot an auto-pause takes, as of the most recent pause',
  ),
}).describe(
  'The snapshot as the most recent pause left it. A resume can change\nwhether the sandbox auto-pauses without rewriting it, and restoring an\nolder build does not change it.\n',
)

export type AdminSandboxLastPause = typeof AdminSandboxLastPauseSchema.infer

export const AdminSandboxOverviewBuildSchema = type({
  buildId: type('string.uuid').describe('Identifier of the build'),
  templateId: type('string').describe(
    'Identifier of the snapshot template the build is assigned to',
  ),
  tag: type('string').describe('Tag the build is assigned under'),
  status: type('string').describe('Same value as statusGroup'),
  statusGroup: type(AdminSandboxBuildStatusGroupSchema)
    .or('null')
    .describe('Coarse build state, null when the stored group is not one of the known values'),
  clusterNodeId: type('string | null').describe(
    'Node that produced the build, null when it was not recorded',
  ),
  assignedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the build was assigned to the template under the tag'),
  isCurrent: type('boolean').describe(
    'Always true, the newest assignment is the one the template resolves to',
  ),
  restorable: type('boolean').describe('Always false, the newest assignment is already current'),
}).describe("The newest default-tag build assignment of a sandbox's snapshot template")

export type AdminSandboxOverviewBuild = typeof AdminSandboxOverviewBuildSchema.infer

export const AdminSandboxOverviewSchema = type({
  sandboxId: type('string').describe('Identifier of the sandbox'),
  team: AdminSandboxOverviewTeamSchema,
  snapshotTemplateId: type('string | null').describe(
    "Template that holds the sandbox's snapshot, null when the sandbox has no snapshot",
  ),
  lastPause: type(AdminSandboxLastPauseSchema)
    .or('null')
    .describe('What the most recent pause recorded, null when the sandbox has no snapshot'),
  latestBuild: type(AdminSandboxOverviewBuildSchema)
    .or('null')
    .describe(
      'Newest default-tag build assignment of the snapshot template, null\nwhen there is no snapshot or no assignment\n',
    ),
  buildCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of default-tag build assignments of the snapshot template'),
}).describe(
  'Who owns a sandbox and what its snapshot holds, read from the database:\nthe team, the snapshot template and its most recent pause, and the\nnewest default-tag build assignment of that template\n',
)

export type AdminSandboxOverview = typeof AdminSandboxOverviewSchema.infer

export const AdminTeamRunningSandboxCountsSchema = type({
  '[string]': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
}).describe(
  'Cached live sandbox index count keyed by team ID. Counts may briefly\ninclude sandboxes transitioning out of running; teams without indexed\nsandboxes are omitted.\n',
)

export type AdminTeamRunningSandboxCounts = typeof AdminTeamRunningSandboxCountsSchema.infer

export const AdminBuildCancelResultSchema = type({
  cancelledCount: type('number.integer').describe('Number of builds successfully cancelled'),
  failedCount: type('number.integer').describe('Number of builds that failed to cancel'),
})

export type AdminBuildCancelResult = typeof AdminBuildCancelResultSchema.infer

export const AdminTeamListSortFieldSchema = type(
  "'name' | 'email' | 'createdAt' | 'runningSandboxes'",
).describe(
  'Column to order by, with newer teams first among equal values. Omit it\nto list the newest teams first.\n',
)

export type AdminTeamListSortField = typeof AdminTeamListSortFieldSchema.infer

export const AdminTeamListRequestSchema = type({
  'projectIds?': type('string.uuid[]').describe(
    'Only list these teams. An empty list matches no team; omit it to list every team.',
  ),
  'search?': type('string').describe(
    'A team ID, as a UUID or public project ID, matches that team exactly. Any other text matches a substring of the email, name or slug, ignoring case.',
  ),
  'hideBanned?': type('boolean').describe('Leave out banned teams'),
  'hideBlocked?': type('boolean').describe('Leave out blocked teams'),
  'createdAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Only list teams created at or after this time'),
  'createdBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Only list teams created at or before this time'),
  'sortBy?': AdminTeamListSortFieldSchema,
  'sortOrder?': OrderDirectionSchema.describe('Ignored when `sortBy` is omitted.'),
  'limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  ).describe('Maximum number of teams to return'),
  'offset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Number of matching teams to skip'),
})

export type AdminTeamListRequest = typeof AdminTeamListRequestSchema.infer

export const AdminTeamListItemSchema = type({
  id: 'string.uuid',
  email: 'string',
  name: 'string',
  isBanned: 'boolean',
  isBlocked: 'boolean',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  memberCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of users in the team'),
  'runningSandboxCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Running sandboxes from the same cached snapshot as `GET /admin/sandboxes/running-counts`. Present only when the list is sorted by `runningSandboxes`.',
    ),
})

export type AdminTeamListItem = typeof AdminTeamListItemSchema.infer

export const AdminTeamListSchema = type({
  items: type(AdminTeamListItemSchema).array(),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of teams matching the filters, ignoring limit and offset'),
})

export type AdminTeamList = typeof AdminTeamListSchema.infer

export const AdminTeamSchema = type({
  id: 'string.uuid',
  email: 'string',
  name: 'string',
  slug: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  isBlocked: 'boolean',
  isBanned: 'boolean',
  'blockedReason?': 'string | null',
  sandboxSchedulingLabels: 'string[]',
  'clusterId?': 'string.uuid | null',
  'clusterName?': 'string | null',
})

export type AdminTeam = typeof AdminTeamSchema.infer

export const AdminTeamSchedulingLabelsSchema = type({
  labels: type(
    type(
      type('string')
        .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
    ).array(),
  )
    .and(type('unknown[] <= 20'))
    .describe("The team's full set of labels. A request's labels replace the current ones."),
})

export type AdminTeamSchedulingLabels = typeof AdminTeamSchedulingLabelsSchema.infer

export const AdminTeamBanResultSchema = type({
  teamID: 'string.uuid',
  sandboxesKilled: type('number.integer').describe("Number of the team's sandboxes killed"),
  sandboxesFailedToKill: type('number.integer').describe(
    "Number of the team's sandboxes that failed to kill",
  ),
  'sandboxKillError?': type('string').describe(
    'Set when the kill step failed or ran out of time; the counts cover what it did until then.',
  ),
  buildsCancelled: type('number.integer').describe("Number of the team's builds cancelled"),
  buildsFailedToCancel: type('number.integer').describe(
    "Number of the team's builds that failed to cancel",
  ),
  'buildCancelError?': type('string').describe(
    'Set when the cancel step failed or ran out of time; the counts cover what it did until then.',
  ),
}).describe(
  "The outcome of banning one team. The ban is stored before the team's\nsandboxes are killed and its builds cancelled, so it holds even when\neither step fails.\n",
)

export type AdminTeamBanResult = typeof AdminTeamBanResultSchema.infer

export const AdminTeamsBanRequestSchema = type({
  teamIDs: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 100'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type AdminTeamsBanRequest = typeof AdminTeamsBanRequestSchema.infer

export const AdminTeamBanFailureSchema = type({ teamID: 'string.uuid', error: 'string' })

export type AdminTeamBanFailure = typeof AdminTeamBanFailureSchema.infer

export const AdminTeamsBanResultSchema = type({
  banned: type(AdminTeamBanResultSchema)
    .array()
    .describe(
      'Teams whose ban is stored, with the outcome of killing their sandboxes and cancelling their builds',
    ),
  notFound: type('string.uuid[]').describe('Requested teams that do not exist'),
  failed: type(AdminTeamBanFailureSchema)
    .array()
    .describe('Teams whose ban could not be stored or put into force; retrying repeats every step'),
})

export type AdminTeamsBanResult = typeof AdminTeamsBanResultSchema.infer

export const AdminTemplateTeamSchema = type({
  id: type('string.uuid').describe('Identifier of the team that owns the template'),
  name: type('string').describe('Name of the team'),
  email: type('string').describe('Contact email of the team'),
})

export type AdminTemplateTeam = typeof AdminTemplateTeamSchema.infer

export const AdminTemplateAliasSchema = type({
  id: type('string.uuid').describe('Identifier of the alias'),
  templateID: type('string').describe('Identifier of the template the alias resolves to'),
  alias: type('string').describe('The alias'),
  namespace: type('string | null').describe(
    'Namespace of the alias, or null for an alias that resolves for every team',
  ),
  isRenamable: type('boolean').describe(
    'Whether building the template under another name replaces the alias',
  ),
})

export type AdminTemplateAlias = typeof AdminTemplateAliasSchema.infer

export const AdminTemplateAliasesSchema = type({
  templateID: type('string').describe('Identifier of the template'),
  public: type('boolean').describe('Whether the template is public'),
  team: AdminTemplateTeamSchema,
  aliases: type(AdminTemplateAliasSchema)
    .array()
    .describe('All aliases of the template, those without a namespace first'),
})

export type AdminTemplateAliases = typeof AdminTemplateAliasesSchema.infer

export const AdminTemplateAliasResolveRequestSchema = type({
  namespace: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Namespace to resolve each name in, next to the alias without a namespace'),
  names: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 200'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Aliases to resolve, matched exactly'),
})

export type AdminTemplateAliasResolveRequest = typeof AdminTemplateAliasResolveRequestSchema.infer

export const AdminResolvedTemplateAliasSchema = type({
  alias: type('string').describe('The alias'),
  namespace: type('string | null').describe(
    'Namespace of the alias, or null for an alias that resolves for every team',
  ),
})

export type AdminResolvedTemplateAlias = typeof AdminResolvedTemplateAliasSchema.infer

export const AdminResolvedTemplateSchema = type({
  templateID: type('string').describe('Identifier of the template that holds the alias'),
  public: type('boolean').describe('Whether the template is public'),
  'aliases?': type(AdminResolvedTemplateAliasSchema)
    .array()
    .describe('Every alias of the template, in any namespace'),
})

export type AdminResolvedTemplate = typeof AdminResolvedTemplateSchema.infer

export const AdminTemplateAliasResolutionSchema = type({
  name: type('string').describe('The name as given'),
  naked: type(AdminResolvedTemplateSchema)
    .or('null')
    .describe('The template holding the name as an alias without a namespace, null when none does'),
  namespaced: type(AdminResolvedTemplateSchema)
    .or('null')
    .describe('The template holding the name in the requested namespace, null when none does'),
})

export type AdminTemplateAliasResolution = typeof AdminTemplateAliasResolutionSchema.infer

export const AdminTemplateAliasResolveResponseSchema = type({
  results: type(AdminTemplateAliasResolutionSchema)
    .array()
    .describe('One entry per requested name, in request order'),
})

export type AdminTemplateAliasResolveResponse = typeof AdminTemplateAliasResolveResponseSchema.infer

export const AdminTemplateAliasCreateRequestSchema = type({
  templateID: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Identifier of the template the alias resolves to'),
  alias: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The alias, without a namespace or tag'),
})

export type AdminTemplateAliasCreateRequest = typeof AdminTemplateAliasCreateRequestSchema.infer

export const AdminTemplateAliasDeletedSchema = type({
  aliasID: type('string.uuid').describe('Identifier of the removed alias'),
  templateID: type('string').describe('Identifier of the template the alias resolved to'),
  alias: type('string').describe('The removed alias'),
})

export type AdminTemplateAliasDeleted = typeof AdminTemplateAliasDeletedSchema.infer

export const AdminDefaultTemplateSchema = type({
  templateID: type('string').describe('Identifier of the default template'),
  description: type('string | null').describe('Description of the default template'),
})

export type AdminDefaultTemplate = typeof AdminDefaultTemplateSchema.infer

export const AdminDefaultTemplateCreateRequestSchema = type({
  templateID: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Identifier of the template to make a default template'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe('Description of the default template; blank is stored as none'),
})

export type AdminDefaultTemplateCreateRequest = typeof AdminDefaultTemplateCreateRequestSchema.infer

export const AdminDefaultTemplateUpdateRequestSchema = type({
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe('New description of the default template; null or blank clears it'),
})

export type AdminDefaultTemplateUpdateRequest = typeof AdminDefaultTemplateUpdateRequestSchema.infer

export const TemplateBuildStatusSchema = type(
  "'building' | 'waiting' | 'ready' | 'error'",
).describe('Status of the template build')

export type TemplateBuildStatus = typeof TemplateBuildStatusSchema.infer

export const TemplateBuildSchema = type({
  buildID: type('string.uuid').describe('Identifier of the build'),
  status: TemplateBuildStatusSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the build was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the build was last updated'),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the build was finished'),
  cpuCount: CPUCountSchema,
  'maxCpuCount?': CPUCountSchema.describe(
    'Maximum CPU count for resizable templates; absent for fixed-size templates.',
  ),
  memoryMB: MemoryMBSchema.describe(
    "Memory in MiB a sandbox created from this build starts with: the build's memory, or for a snapshot of a grown sandbox the size it was taken at. A create that names no memoryMB starts at this size.",
  ),
  'maxMemoryMB?': MemoryMBSchema.describe(
    "Memory the template's sandboxes can grow to, in MiB; absent for templates whose memory cannot grow.",
  ),
  'diskSizeMB?': DiskSizeMBSchema,
  'envdVersion?': EnvdVersionSchema,
})

export type TemplateBuild = typeof TemplateBuildSchema.infer

export const AdminTemplateLookupSchema = type({
  templateID: type('string').describe('Identifier of the template'),
  team: AdminTemplateTeamSchema,
  names: type('string[]').describe(
    'Names of the template (namespace/alias format when namespaced)',
  ),
  aliases: type(AdminTemplateAliasSchema)
    .array()
    .describe(
      "The template's aliases, those without a namespace first, then by namespace and alias\n",
    ),
  public: type('boolean').describe('Whether the template is public'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the template was created'),
  lastSpawnedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the template was last used'),
  spawnCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of times the template was used'),
  isSnapshot: type('boolean').describe('Whether the template is a snapshot of a sandbox'),
  snapshotSandboxID: type('string | null').describe(
    'The sandbox a snapshot template was taken from',
  ),
  matchedBuildID: type('string.uuid | null').describe(
    'The build the query matched, when it was a build ID',
  ),
  builds: type(TemplateBuildSchema)
    .array()
    .describe("The template's newest builds of any tag and status, newest first, at most 100"),
})

export type AdminTemplateLookup = typeof AdminTemplateLookupSchema.infer

export const VolumeTokenSchema = type({ token: 'string' })

export type VolumeToken = typeof VolumeTokenSchema.infer

export const TemplateSchema = type({
  templateID: type('string').describe('Identifier of the template'),
  buildID: type('string').describe('Identifier of the last successful build for given template'),
  cpuCount: CPUCountSchema,
  'maxCpuCount?': CPUCountSchema.describe(
    'Maximum CPU count for resizable templates; absent for fixed-size templates.',
  ),
  memoryMB: MemoryMBSchema.describe(
    "Memory in MiB a sandbox created from this template starts with: the build's memory, or for a snapshot template of a grown sandbox the size it was taken at. A create that names no memoryMB starts at this size.",
  ),
  'maxMemoryMB?': MemoryMBSchema.describe(
    "Memory the template's sandboxes can grow to, in MiB; absent for templates whose memory cannot grow.",
  ),
  diskSizeMB: DiskSizeMBSchema,
  public: type('boolean').describe('Whether the template is public or only accessible by the team'),
  aliases: type('string[]').describe('Aliases of the template'),
  names: type('string[]').describe(
    'Names of the template (namespace/alias format when namespaced)',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the template was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the template was last updated'),
  createdBy: type(TeamUserSchema).or('null'),
  lastSpawnedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the template was last used'),
  spawnCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of times the template was used'),
  buildCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of times the template was built',
  ),
  envdVersion: EnvdVersionSchema,
  buildStatus: TemplateBuildStatusSchema,
  'isDefault?': type('boolean').describe(
    "Whether the template is one of the platform's default templates. A default template owned by another team carries zero or null usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`).\n",
  ),
  'description?': type('string').describe('Description of the template'),
})

export type Template = typeof TemplateSchema.infer

export const TemplateSearchResponseSchema = type({
  data: type(TemplateSchema).array(),
  nextCursor: type('string | null').describe('Cursor of the next page, or null on the last page'),
})

export type TemplateSearchResponse = typeof TemplateSearchResponseSchema.infer

export const BuildStatusSchema = type("'building' | 'failed' | 'success'").describe(
  'Build status as the builds list reports it.',
)

export type BuildStatus = typeof BuildStatusSchema.infer

export const ListedBuildSchema = type({
  id: type('string.uuid').describe('Identifier of the build.'),
  template: type('string').describe('Template alias when present, otherwise template ID.'),
  templateId: type('string').describe('Identifier of the template.'),
  status: BuildStatusSchema,
  statusMessage: type('string | null').describe(
    'Failure message when status is `failed`, otherwise `null`.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Build creation timestamp in RFC3339 format.'),
  finishedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Build completion timestamp in RFC3339 format, if finished.'),
  cpuCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('CPU cores configured for the build.'),
  memoryMB: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Memory in MiB configured for the build.'),
  diskSizeMB: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Disk size in MiB configured for the build, if recorded.'),
  envdVersion: type('string | null').describe(
    'envd version the build was created with, if recorded.',
  ),
})

export type ListedBuild = typeof ListedBuildSchema.infer

export const BuildsListResponseSchema = type({
  data: type(ListedBuildSchema).array(),
  nextCursor: type('string | null').describe(
    'Cursor to pass to the next list request, or `null` if there is no next page.',
  ),
})

export type BuildsListResponse = typeof BuildsListResponseSchema.infer

export const BuildStatusItemSchema = type({
  id: type('string.uuid').describe('Identifier of the build.'),
  status: BuildStatusSchema,
  finishedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Build completion timestamp in RFC3339 format, if finished.'),
  statusMessage: type('string | null').describe(
    'Failure message when status is `failed`, otherwise `null`.',
  ),
})

export type BuildStatusItem = typeof BuildStatusItemSchema.infer

export const BuildsStatusesResponseSchema = type({
  buildStatuses: type(BuildStatusItemSchema).array().describe('List of build statuses'),
})

export type BuildsStatusesResponse = typeof BuildsStatusesResponseSchema.infer

export const BuildInfoSchema = type({
  'names?': type('string[] | null').describe('Template names related to this build, if available.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Build creation timestamp in RFC3339 format.'),
  finishedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Build completion timestamp in RFC3339 format, if finished.'),
  status: BuildStatusSchema,
  statusMessage: type('string | null').describe(
    'Failure message when status is `failed`, otherwise `null`.',
  ),
})

export type BuildInfo = typeof BuildInfoSchema.infer

export const TemplateRequestResponseV3Schema = type({
  templateID: type('string').describe('Identifier of the template'),
  buildID: type('string').describe('Identifier of the last successful build for given template'),
  public: type('boolean').describe('Whether the template is public or only accessible by the team'),
  names: type('string[]').describe('Names of the template'),
  tags: type('string[]').describe('Tags assigned to the template build'),
  aliases: type('string[]').describe('Aliases of the template'),
})

export type TemplateRequestResponseV3 = typeof TemplateRequestResponseV3Schema.infer

export const TemplateBuildWithTagsSchema = type(TemplateBuildSchema).and(
  type({
    tags: type('string[]').describe(
      'Tags of the template that point at this build. A tag points at the latest ready build it was assigned to, the build a sandbox created with that tag starts from.',
    ),
  }),
)

export type TemplateBuildWithTags = typeof TemplateBuildWithTagsSchema.infer

export const TemplateV2Schema = type({
  templateID: type('string').describe('Identifier of the template'),
  names: type('string[]').describe(
    'Names of the template (namespace/alias format when namespaced)',
  ),
  public: type('boolean').describe('Whether the template is public or only accessible by the team'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the template was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the template was last updated'),
  createdBy: type(TeamUserSchema).or('null'),
  lastSpawnedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the template was last used'),
  spawnCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of times the template was used'),
  buildCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of times the template was built',
  ),
  isDefault: type('boolean').describe(
    "Whether the template is one of the platform's default templates",
  ),
  'description?': type('string').describe('Description of the template'),
  buildStatus: TemplateBuildStatusSchema,
  'defaultBuild?': TemplateBuildSchema,
}).describe(
  'A template with its default build. `defaultBuild` is the build a sandbox created without a tag starts from, the latest ready build tagged default; it is absent until such a build is ready. `buildStatus` is the status of the latest build tagged default in any state: it is `building` while a rebuild runs, although sandboxes still start from the default build.\n',
)

export type TemplateV2 = typeof TemplateV2Schema.infer

export const TemplateWithBuildsSchema = type(TemplateSchema).and(
  type({ builds: type(TemplateBuildSchema).array().describe('List of builds for the template') }),
)

export type TemplateWithBuilds = typeof TemplateWithBuildsSchema.infer

export const TemplateAliasResponseSchema = type({
  templateID: type('string').describe('Identifier of the template'),
  public: type('boolean').describe('Whether the template is public or only accessible by the team'),
})

export type TemplateAliasResponse = typeof TemplateAliasResponseSchema.infer

export const TemplateStepSchema = type({
  type: type('string').describe('Type of the step'),
  'args?': type('string[]').describe('Arguments for the step'),
  'filesHash?': type('string')
    .and(/^[0-9a-f]{64}$/)
    .describe('Hash of the files used in the step (lowercase hex SHA-256)'),
  'force?': type('boolean').describe(
    'Whether the step should be forced to run regardless of the cache',
  ),
}).describe('Step in the template build process')

export type TemplateStep = typeof TemplateStepSchema.infer

export const TemplateBuildRequestV3Schema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'Name of the template. Can include a tag with colon separator (e.g. "my-template" or "my-template:v1"). If tag is included, it will be treated as if the tag was provided in the tags array.',
    ),
  'tags?': type('string[]').describe('Tags to assign to the template build'),
  'alias?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Alias of the template. Deprecated, use name instead.'),
  'teamID?': type('string').describe(
    'Identifier of the team, as its UUID or its public project ID (prj_)',
  ),
  'cpuCount?': CPUCountSchema,
  'maxCpuCount?': CPUCountSchema.describe(
    "Maximum CPU count the template's sandboxes can be resized to; makes the template resizable. Must be at least cpuCount.",
  ),
  'memoryMB?': MemoryMBSchema,
  'maxMemoryMB?': MemoryMBSchema.describe(
    "Memory the template's sandboxes can grow to, in MiB. memoryMB is what they boot with; the rest is added when a sandbox asks for it. Must be at least memoryMB, and the difference a multiple of 128 MiB.",
  ),
  'minFreeDiskMb?': MinFreeDiskMbSchema,
})

export type TemplateBuildRequestV3 = typeof TemplateBuildRequestV3Schema.infer

export const AWSRegistrySchema = type({
  type: type("'aws'").describe('Type of registry authentication'),
  awsAccessKeyId: type('string').describe('AWS Access Key ID for ECR authentication'),
  awsSecretAccessKey: type('string').describe('AWS Secret Access Key for ECR authentication'),
  awsRegion: type('string').describe('AWS Region where the ECR registry is located'),
})

export type AWSRegistry = typeof AWSRegistrySchema.infer

export const GCPRegistrySchema = type({
  type: type("'gcp'").describe('Type of registry authentication'),
  serviceAccountJson: type('string').describe('Service Account JSON for GCP authentication'),
})

export type GCPRegistry = typeof GCPRegistrySchema.infer

export const GeneralRegistrySchema = type({
  type: type("'registry'").describe('Type of registry authentication'),
  username: type('string').describe('Username to use for the registry'),
  password: type('string').describe('Password to use for the registry'),
})

export type GeneralRegistry = typeof GeneralRegistrySchema.infer

export const FromImageRegistrySchema = type(
  type(type(AWSRegistrySchema).and({ type: "'aws'" })).or(
    type(GCPRegistrySchema).and({ type: "'gcp'" }),
  ),
).or(type(GeneralRegistrySchema).and({ type: "'registry'" }))

export type FromImageRegistry = typeof FromImageRegistrySchema.infer

export const TemplateBuildStartV2Schema = type({
  'fromImage?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Image to use as a base for the template build'),
  'fromTemplate?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Template to use as a base for the template build'),
  'fromImageRegistry?': FromImageRegistrySchema,
  'force?': type('boolean').describe(
    'Whether the whole build should be forced to run regardless of the cache',
  ),
  'steps?': type(TemplateStepSchema)
    .array()
    .describe('List of steps to execute in the template build'),
  'startCmd?': type('string').describe('Start command to execute in the template after the build'),
  'readyCmd?': type('string').describe(
    'Ready check command to execute in the template after the build',
  ),
}).describe('Exactly one of fromImage or fromTemplate must be given and non-empty.')

export type TemplateBuildStartV2 = typeof TemplateBuildStartV2Schema.infer

export const TemplateBuildFileUploadSchema = type({
  present: type('boolean').describe('Whether the file is already present in the cache'),
  'url?': type('string').describe('Url where the file should be uploaded to'),
  'headers?': type({ '[string]': 'string' }).describe(
    'Request headers that must be sent with the upload request',
  ),
})

export type TemplateBuildFileUpload = typeof TemplateBuildFileUploadSchema.infer

export const BuildLogEntrySchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the log entry'),
  message: type('string').describe('Log message content'),
  level: LogLevelSchema,
  'step?': type('string').describe('Step in the build process related to the log entry'),
})

export type BuildLogEntry = typeof BuildLogEntrySchema.infer

export const BuildStatusReasonSchema = type({
  message: type('string').describe(
    'Message with the status reason, currently reporting only for error status',
  ),
  'step?': type('string').describe('Step that failed'),
  'logEntries?': type(BuildLogEntrySchema)
    .array()
    .describe('Log entries related to the status reason'),
})

export type BuildStatusReason = typeof BuildStatusReasonSchema.infer

export const TemplateBuildInfoSchema = type({
  logs: type('string[]').describe(
    'Build logs (always empty since the V1 build path was removed, use logEntries)',
  ),
  logEntries: type(BuildLogEntrySchema).array().describe('Build logs structured'),
  templateID: type('string').describe('Identifier of the template'),
  buildID: type('string').describe('Identifier of the build'),
  status: TemplateBuildStatusSchema,
  'reason?': BuildStatusReasonSchema,
})

export type TemplateBuildInfo = typeof TemplateBuildInfoSchema.infer

export const TemplateBuildLogsResponseSchema = type({
  logs: type(BuildLogEntrySchema).array().describe('Build logs structured'),
})

export type TemplateBuildLogsResponse = typeof TemplateBuildLogsResponseSchema.infer

export const LogsDirectionSchema = type("'forward' | 'backward'").describe(
  'Direction of the logs that should be returned',
)

export type LogsDirection = typeof LogsDirectionSchema.infer

export const LogsSourceSchema = type("'temporary' | 'persistent'").describe(
  'Source of the logs that should be returned',
)

export type LogsSource = typeof LogsSourceSchema.infer

export const NodeStatusSchema = type(
  "'ready' | 'draining' | 'connecting' | 'unhealthy' | 'standby' | 'shutting_down' | 'not_ready'",
).describe(
  'Status of the node.\n- standby: the node refuses new sandboxes and keeps serving the ones it holds; it can return to ready.\n- not_ready: the node is starting and cannot take new work yet. It becomes ready by itself and cannot be set through the API.\n',
)

export type NodeStatus = typeof NodeStatusSchema.infer

export const NodeStatusChangeSchema = type({
  'clusterID?': type('string.uuid').describe('Identifier of the cluster'),
  status: NodeStatusSchema,
  'owner?': type('string')
    .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
    .describe('Owner of a standby override; required to release a standby that carries one'),
  'force?': type('boolean').describe('Apply the status and owner regardless of the recorded owner'),
})

export type NodeStatusChange = typeof NodeStatusChangeSchema.infer

export const DiskMetricsSchema = type({
  mountPoint: type('string').describe('Mount point of the disk'),
  device: type('string').describe('Device name'),
  filesystemType: type('string').describe('Filesystem type (e.g., ext4, xfs)'),
  usedBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Used space in bytes'),
  totalBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Total space in bytes'),
})

export type DiskMetrics = typeof DiskMetricsSchema.infer

export const NodeMetricsSchema = type({
  allocatedCPU: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of allocated CPU cores',
  ),
  cpuPercent: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Node CPU usage percentage',
  ),
  cpuCount: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Total number of CPU cores on the node',
  ),
  allocatedMemoryBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Amount of allocated memory in bytes'),
  memoryUsedBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Node memory used in bytes'),
  memoryTotalBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Total node memory in bytes'),
  hugePagesTotal: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Total number of preallocated hugepages on the node'),
  hugePagesUsed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Number of hugepages in use (total - free)'),
  hugePagesReserved: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Number of reserved hugepages (committed but not yet faulted)'),
  hugePageSizeBytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Size of a single hugepage in bytes'),
  disks: type(DiskMetricsSchema).array().describe('Detailed metrics for each disk/mount point'),
}).describe('Node metrics')

export type NodeMetrics = typeof NodeMetricsSchema.infer

export const MachineInfoSchema = type({
  cpuFamily: type('string').describe('CPU family of the node'),
  cpuModel: type('string').describe('CPU model of the node'),
  cpuModelName: type('string').describe('CPU model name of the node'),
  cpuArchitecture: type('string').describe('CPU architecture of the node'),
})

export type MachineInfo = typeof MachineInfoSchema.infer

export const NodeSchema = type({
  version: type('string').describe('Version of the orchestrator'),
  commit: type('string').describe('Commit of the orchestrator'),
  id: type('string').describe('Identifier of the node'),
  serviceInstanceID: type('string').describe('Service instance identifier of the node'),
  clusterID: type('string').describe('Identifier of the cluster'),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the node status was last changed'),
  'statusOwner?': type('string').describe('Owner recorded by the current standby override'),
  'capabilities?': type('string[]').describe(
    'Capabilities of the orchestrator build, for example park-owner',
  ),
  sandboxCount: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of sandboxes running on the node',
  ),
  maxSandboxes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Cached node-scoped sandbox admission limit. Nonpositive values reject creation.'),
  outstandingWork: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    ),
  metrics: NodeMetricsSchema,
  createSuccesses: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Number of sandbox create successes'),
  createFails: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Number of sandbox create fails'),
  sandboxStartingCount: type('number.integer').describe('Number of starting Sandboxes'),
})

export type Node = typeof NodeSchema.infer

export const NodeSandboxSchema = type({
  teamID: type('string.uuid').describe('Identifier of the team'),
  sandboxID: type('string').describe('Identifier of the sandbox'),
  executionID: type('string.uuid').describe('Identifier of the running execution'),
  'lifecycleHoldUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Deadline of the operation holding the sandbox's lifecycle, absent when it is not held",
  ),
  networkMode: type('string').describe(
    'Network the execution runs on, legacy, egress-router or full-router',
  ),
  volumesAttached: type('boolean').describe(
    'Whether the sandbox runs with managed volumes attached',
  ),
})

export type NodeSandbox = typeof NodeSandboxSchema.infer

export const NodeSandboxesSchema = type({
  nodeID: type('string').describe('Identifier of the node'),
  observedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Time the node's sandboxes were read"),
  items: type(NodeSandboxSchema).array(),
}).describe(
  "The sandboxes the API confirms are running on a node, as the node and the API's records agree on them when read. A guest the node runs for an execution the API records elsewhere, or does not record, is left out.",
)

export type NodeSandboxes = typeof NodeSandboxesSchema.infer

export const NodeDetailSchema = type({
  clusterID: type('string').describe('Identifier of the cluster'),
  version: type('string').describe('Version of the orchestrator'),
  commit: type('string').describe('Commit of the orchestrator'),
  id: type('string').describe('Identifier of the node'),
  serviceInstanceID: type('string').describe('Service instance identifier of the node'),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the node status was last changed'),
  'statusOwner?': type('string').describe('Owner recorded by the current standby override'),
  'capabilities?': type('string[]').describe(
    'Capabilities of the orchestrator build, for example park-owner',
  ),
  sandboxCount: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of sandboxes running on the node',
  ),
  maxSandboxes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Cached node-scoped sandbox admission limit. Nonpositive values reject creation.'),
  outstandingWork: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    ),
  metrics: NodeMetricsSchema,
  createSuccesses: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Number of sandbox create successes'),
  createFails: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Number of sandbox create fails'),
})

export type NodeDetail = typeof NodeDetailSchema.infer

export const IdentifierMaskingDetailsSchema = type({
  prefix: type('string').describe('Prefix that identifies the token or key type'),
  valueLength: type('number.integer').describe('Length of the token or key'),
  maskedValuePrefix: type('string').describe('Prefix used in masked version of the token or key'),
  maskedValueSuffix: type('string').describe('Suffix used in masked version of the token or key'),
})

export type IdentifierMaskingDetails = typeof IdentifierMaskingDetailsSchema.infer

export const TeamAPIKeySchema = type({
  id: type('string.uuid').describe('Identifier of the API key'),
  name: type('string').describe('Name of the API key'),
  mask: IdentifierMaskingDetailsSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of API key creation'),
  'createdBy?': type(TeamUserSchema).or('null'),
  'lastUsed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last time this API key was used'),
})

export type TeamAPIKey = typeof TeamAPIKeySchema.infer

export const CreatedTeamAPIKeySchema = type({
  id: type('string.uuid').describe('Identifier of the API key'),
  key: type('string').describe('Raw value of the API key'),
  mask: IdentifierMaskingDetailsSchema,
  name: type('string').describe('Name of the API key'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of API key creation'),
  'createdBy?': type(TeamUserSchema).or('null'),
  'lastUsed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last time this API key was used'),
})

export type CreatedTeamAPIKey = typeof CreatedTeamAPIKeySchema.infer

export const NewTeamAPIKeySchema = type({ name: type('string').describe('Name of the API key') })

export type NewTeamAPIKey = typeof NewTeamAPIKeySchema.infer

export const UpdateTeamAPIKeySchema = type({
  name: type('string').describe('New name for the API key'),
})

export type UpdateTeamAPIKey = typeof UpdateTeamAPIKeySchema.infer

export const AssignedTemplateTagsSchema = type({
  tags: type('string[]').describe('Assigned tags of the template'),
  buildID: type('string.uuid').describe('Identifier of the build associated with these tags'),
})

export type AssignedTemplateTags = typeof AssignedTemplateTagsSchema.infer

export const TemplateTagSchema = type({
  tag: type('string').describe('The tag name'),
  buildID: type('string.uuid').describe('Identifier of the build associated with this tag'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the tag was assigned'),
})

export type TemplateTag = typeof TemplateTagSchema.infer

export const TemplateTagAssignmentSchema = type({
  assignmentId: type('string.uuid').describe('Identifier of the tag assignment event.'),
  buildId: type('string.uuid').describe('Identifier of the assigned build.'),
  assignedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the tag was assigned to the build.'),
  buildCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the assigned build was created.'),
  buildFinishedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the assigned build finished.'),
})

export type TemplateTagAssignment = typeof TemplateTagAssignmentSchema.infer

export const TemplateTagGroupSchema = type({
  tag: type('string').describe('Template tag name.'),
  assignments: type(TemplateTagAssignmentSchema)
    .array()
    .describe('Ready assignment events for this tag, sorted latest first.'),
  hasMore: type('boolean').describe(
    'Whether more ready assignment events exist beyond the requested assignment limit.',
  ),
})

export type TemplateTagGroup = typeof TemplateTagGroupSchema.infer

export const TemplateTagGroupsResponseSchema = type({
  tags: type(TemplateTagGroupSchema).array(),
  nextCursor: type('string | null').describe(
    'Cursor to pass as `tagsCursor` for the next page, or `null` if there is no next page.',
  ),
})

export type TemplateTagGroupsResponse = typeof TemplateTagGroupsResponseSchema.infer

export const TemplateTagsCountResponseSchema = type({
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total distinct ready tags for the template.'),
})

export type TemplateTagsCountResponse = typeof TemplateTagsCountResponseSchema.infer

export const TemplateTagExistsResponseSchema = type({
  exists: type('boolean').describe('Whether the template tag has at least one ready assignment.'),
  normalizedTag: type('string').describe('Normalized template tag name.'),
})

export type TemplateTagExistsResponse = typeof TemplateTagExistsResponseSchema.infer

export const TemplateTagAssignmentsResponseSchema = type({
  data: type(TemplateTagAssignmentSchema)
    .array()
    .describe('Ready assignment events for the tag, sorted latest first.'),
  nextCursor: type('string | null').describe(
    'Cursor to pass to the next list request, or `null` if there is no next page.',
  ),
})

export type TemplateTagAssignmentsResponse = typeof TemplateTagAssignmentsResponseSchema.infer

export const AssignTemplateTagsRequestSchema = type({
  target: type('string').describe('Target template in "name:tag" format'),
  tags: type('string[]').describe('Tags to assign to the template'),
})

export type AssignTemplateTagsRequest = typeof AssignTemplateTagsRequestSchema.infer

export const DeleteTemplateTagsRequestSchema = type({
  name: type('string').describe('Name of the template'),
  tags: type('string[]').describe('Tags to delete'),
})

export type DeleteTemplateTagsRequest = typeof DeleteTemplateTagsRequestSchema.infer

export const VolumeSchema = type({
  volumeID: type('string').describe('ID of the volume'),
  name: type('string').describe('Name of the volume'),
})

export type Volume = typeof VolumeSchema.infer

export const VolumeAndTokenSchema = type({
  volumeID: type('string').describe('ID of the volume'),
  name: type('string').describe('Name of the volume'),
  token: type('string').describe('Auth token to use for interacting with volume content'),
  'domain?': type('string').describe(
    'Domain to use as the destination for volume content requests,\nreplacing the default `api.<E2B_DOMAIN>`. Only returned when the\nteam is connected to a custom (BYOC) cluster; absent otherwise, in\nwhich case the default domain is used.\n',
  ),
})

export type VolumeAndToken = typeof VolumeAndTokenSchema.infer

export const NewVolumeSchema = type({
  name: type('string')
    .and(/^[a-zA-Z0-9_-]+$/)
    .describe('Name of the volume'),
})

export type NewVolume = typeof NewVolumeSchema.infer

export const SecretMetadataSchema = type({
  '[string]': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
}).describe(
  "Customer metadata of the secret. Always present, empty when unset. At most 32 entries; keys are limited to 128 bytes, values to 1024 bytes, and a secret's metadata to 8192 bytes in total.\n",
)

export type SecretMetadata = typeof SecretMetadataSchema.infer

export const SecretSchema = type({
  secretID: type('string').describe('Identifier of the secret'),
  name: type('string').describe('Name of the secret, unique within the project'),
  currentVersion: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Version served to readers that do not name one'),
  metadata: SecretMetadataSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the secret was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the secret was last updated'),
}).describe('Metadata of a secret. It never carries the secret value.')

export type Secret = typeof SecretSchema.infer

export const NewSecretSchema = type({
  name: type('string')
    .and(/^[a-zA-Z0-9_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'Name of the secret, unique within the project. Names are lower-cased before storage and returned in that canonical form; the sec_ prefix is reserved for secret identifiers.\n',
    ),
  value: type('string').describe(
    "Runtime marker stored as the secret's first version. The runtime resolves it to a value at sandbox egress.",
  ),
  'metadata?': SecretMetadataSchema,
})

export type NewSecret = typeof NewSecretSchema.infer

export const SecretUpdateSchema = type({
  value: type('string').describe(
    "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
  ),
  'metadata?': SecretMetadataSchema,
})

export type SecretUpdate = typeof SecretUpdateSchema.infer

export const SandboxEventSchema = type({
  id: type('string.uuid').describe('Event unique identifier'),
  version: type('string').describe('Event structure version'),
  type: type('string').describe('Event name'),
  'eventCategory?': type('string').describe(
    "Category of the event (e.g., 'lifecycle', 'process', etc.)",
  ),
  'eventLabel?': type('string').describe(
    "Label for the specific event type (e.g., 'sandbox_started', 'process_oom', etc.)",
  ),
  'eventData?': type(type({})).or('null').describe('Optional JSON data associated with the event'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the event'),
  sandboxId: type('string').describe('Unique identifier for the sandbox'),
  sandboxExecutionId: type('string').describe('Unique identifier for the sandbox execution'),
  sandboxTemplateId: type('string').describe('Unique identifier for the sandbox template'),
  sandboxBuildId: type('string').describe('Unique identifier for the sandbox build'),
  sandboxTeamId: type('string.uuid').describe('Team identifier associated with the sandbox'),
}).describe('Sandbox event')

export type SandboxEvent = typeof SandboxEventSchema.infer

export const WebhookCreateSchema = type({
  name: 'string',
  url: 'string.url',
  events: 'string[]',
  'enabled?': 'boolean',
  signatureSecret: type('string').describe('Secret used to sign the webhook payloads'),
}).describe('Configuration for registering new webhooks')

export type WebhookCreate = typeof WebhookCreateSchema.infer

export const WebhookCreationSchema = type({
  id: type('string').describe('Webhook unique identifier'),
  name: type('string').describe('Webhook user friendly name'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the template was created'),
  teamId: type('string').describe('Unique identifier for the team'),
  url: 'string.url',
  enabled: 'boolean',
  events: 'string[]',
}).describe('Webhook creation response')

export type WebhookCreation = typeof WebhookCreationSchema.infer

export const WebhookDetailSchema = type({
  id: type('string').describe('Webhook unique identifier'),
  teamId: type('string').describe('Unique identifier for the team'),
  name: type('string').describe('Webhook user friendly name'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the template was created'),
  url: 'string.url',
  enabled: 'boolean',
  events: 'string[]',
}).describe('Webhook detail response')

export type WebhookDetail = typeof WebhookDetailSchema.infer

export const WebhookConfigurationSchema = type({
  'enabled?': 'boolean',
  'name?': type('string').describe('Webhook user friendly name'),
  'url?': 'string.url',
  'events?': 'string[]',
  'signatureSecret?': type('string').describe('Secret used to sign the webhook payloads'),
}).describe('Configuration for updating existing webhooks')

export type WebhookConfiguration = typeof WebhookConfigurationSchema.infer

export const WebhookDeliverySchema = type({
  id: type('string.uuid').describe('Delivery attempt identifier'),
  teamId: type('string.uuid').describe('Team identifier'),
  webhookId: type('string.uuid').describe('Webhook configuration identifier'),
  eventId: type('string.uuid').describe('Sandbox event identifier'),
  sandboxId: type('string').describe('Sandbox identifier'),
  eventType: type('string').describe('Sandbox event type'),
  status: type("'success' | 'failed'").describe('Delivery attempt status'),
  durationMs: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Delivery request duration in milliseconds',
  ),
  requestBody: type('string').describe('Serialized webhook request body'),
  requestHeaders: type('string').describe(
    'JSON-encoded request headers with sensitive values redacted',
  ),
  requestUrl: type('string.url').describe('URL attempted for this delivery'),
  'responseBody?': type('string | null').describe(
    'Truncated response body, if a response was received',
  ),
  'responseHeaders?': type('string | null').describe(
    'JSON-encoded response headers, if a response was received',
  ),
  'responseHttpStatusCode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('HTTP response status code, if a response was received'),
  errorClass: type(
    "'http_error' | 'dns_error' | 'timeout' | 'transport_error' | 'request_error' | 'signature_error' | 'canceled' | null",
  ).describe('Machine-readable non-HTTP or HTTP failure class'),
  'errorMessage?': type('string | null').describe(
    'Error message for failures without a useful response body',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the delivery attempt started'),
}).describe('Webhook delivery attempt')

export type WebhookDelivery = typeof WebhookDeliverySchema.infer

export const WebhookDeliveryDurationStatsSchema = type({
  minimum: 'number',
  average: 'number',
  maximum: 'number',
}).describe('Webhook delivery duration statistics in milliseconds')

export type WebhookDeliveryDurationStats = typeof WebhookDeliveryDurationStatsSchema.infer

export const WebhookDeliveryStatsBucketSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  failed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  durationMs: WebhookDeliveryDurationStatsSchema,
}).describe('Webhook delivery stats for a time bucket')

export type WebhookDeliveryStatsBucket = typeof WebhookDeliveryStatsBucketSchema.infer

export const WebhookDeliveryStatsSchema = type({
  buckets: type(WebhookDeliveryStatsBucketSchema).array(),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  failed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  durationMs: WebhookDeliveryDurationStatsSchema,
}).describe('Webhook delivery aggregate stats')

export type WebhookDeliveryStats = typeof WebhookDeliveryStatsSchema.infer

export const WebhookDeliveryGroupSchema = type({
  eventId: 'string.uuid',
  eventType: 'string',
  sandboxId: 'string',
  attempts: type(WebhookDeliverySchema).array(),
}).describe('Webhook delivery attempts grouped by sandbox event')

export type WebhookDeliveryGroup = typeof WebhookDeliveryGroupSchema.infer

export const WebhookDeliveriesListPayloadSchema = type({
  data: type(WebhookDeliveryGroupSchema).array(),
  nextCursor: type('string | null').describe(
    'Cursor to pass to the next list request, or null when there is no next page.',
  ),
}).describe('Paginated webhook delivery attempts grouped by event')

export type WebhookDeliveriesListPayload = typeof WebhookDeliveriesListPayloadSchema.infer

export const ManagementClusterProjectsSchema = type({ project_ids: 'string.uuid[]' })

export type ManagementClusterProjects = typeof ManagementClusterProjectsSchema.infer

export const SandboxSettingsSchema = type({
  'defaultAllowPublicTraffic?': type('boolean').describe(
    'Whether new sandboxes without an explicit network.allowPublicTraffic accept traffic without a traffic access token. Omission uses the public default. Existing sandboxes, resumes and forks keep their settings.',
  ),
  'defaultExposeLocalhostPorts?': type('boolean').describe(
    'Whether new sandboxes without an explicit network.exposeLocalhostPorts make services listening only on loopback reachable through sandbox URLs. Omission exposes them. Existing sandboxes, resumes and forks keep their settings.',
  ),
})

export type SandboxSettings = typeof SandboxSettingsSchema.infer

export const ProjectSettingsSchema = type({ sandboxSettings: SandboxSettingsSchema }).describe(
  "The project's stored settings. PUT replaces the complete document.",
)

export type ProjectSettings = typeof ProjectSettingsSchema.infer

export const ManagementProjectSettingsRequestSchema = type({
  revision: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    ),
  settings: ProjectSettingsSchema,
})

export type ManagementProjectSettingsRequest = typeof ManagementProjectSettingsRequestSchema.infer

export const ManagementProjectUpsertRequestSchema = type({
  'cluster_id?': type('string.uuid').describe(
    "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  slug: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
    .describe(
      'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
    ),
  email: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Contact address recorded on the project.'),
}).describe(
  "The properties of a project this side stores. Name, slug and email are synchronized on every accepted push. The cluster is fixed at creation.\n\nA project's tier is not among them, and this side assigns none. Limits arrive separately and in full through managementUpsertProjectLimits.",
)

export type ManagementProjectUpsertRequest = typeof ManagementProjectUpsertRequestSchema.infer

export const ManagementProjectSchema = type(ManagementProjectUpsertRequestSchema).and(
  type({ id: 'string.uuid' }),
)

export type ManagementProject = typeof ManagementProjectSchema.infer

export const ManagementProjectMemberIdentitySchema = type({
  issuer: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
  subject: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
})

export type ManagementProjectMemberIdentity = typeof ManagementProjectMemberIdentitySchema.infer

export const ManagementProjectMemberApplyRequestSchema = type({
  revision: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
  present: 'boolean',
  'is_default?': type('boolean').describe(
    "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
  ),
  'role?': type("'owner' | 'member' | 'viewer'").describe(
    "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
  ),
  'identities?': type(type(ManagementProjectMemberIdentitySchema).array()).and(
    type('unknown[] <= 16'),
  ),
})

export type ManagementProjectMemberApplyRequest =
  typeof ManagementProjectMemberApplyRequestSchema.infer

export const ManagementDecidedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'When the caller decided this revision, in RFC 3339. Stored with the revision and used to measure how long the decision took to apply here. Omit it when the caller does not know; the delivery is then counted as origin unknown rather than as zero lag.',
)

export type ManagementDecidedAt = typeof ManagementDecidedAtSchema.infer

export const ManagementProjectBlockRequestSchema = type({
  revision: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    ),
  blocked: type('boolean').describe('Whether the project is refused billable work.'),
  'reason?': type('string').describe(
    'Reason included in blocked-request errors. Cleared when blocked is false.',
  ),
  'decided_at?': ManagementDecidedAtSchema,
}).describe(
  'Desired project block state. A newer revision replaces the state, including any intervening manual block or unblock.',
)

export type ManagementProjectBlockRequest = typeof ManagementProjectBlockRequestSchema.infer

export const ManagementProjectBanRequestSchema = type({
  revision: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    ),
  banned: type('boolean').describe('Whether the project is refused at authentication.'),
  'decided_at?': ManagementDecidedAtSchema,
}).describe(
  'Desired project ban state. A newer revision replaces the state, including any intervening manual ban or unban.',
)

export type ManagementProjectBanRequest = typeof ManagementProjectBanRequestSchema.infer

export const ManagementProjectLimitsSchema = type('unknown | unknown').describe(
  "A project's effective limits, already resolved by the caller. Every field is absolute: this side stores what it is given and performs no arithmetic of its own.\n\nThe minimums below are the contract for what a limit may be, at least as strict as the CHECK constraints on default_limits. project_limits stores the same values under looser constraints on purpose — it is a push target, and a floor that only rejects the impossible keeps a future decision about what is allowed a change to this schema rather than a migration.\n\n`max_disk_size_mb` and `max_free_disk_size_mb` are one ceiling under two names, and either name alone carries it. A caller that sends both must send them equal; a caller that sends neither is refused. Sending both is what a caller does while receivers older than the second name are still running.",
)

export type ManagementProjectLimits = typeof ManagementProjectLimitsSchema.infer

export const ClusterIDParamsSchema = type('string.uuid')
export const RigIDParamsSchema = type('string')
export const TemplateIDParamsSchema = type('string')
export const BuildIDParamsSchema = type('string')
export const SandboxIDParamsSchema = type('string')
export const TeamIDParamsSchema = type('string')
export const NodeIDParamsSchema = type('string')
export const ApiKeyIDParamsSchema = type('string')
export const AliasIDParamsSchema = type('string.uuid')
export const SnapshotIDParamsSchema = type('string').describe(
  'Identifier of the snapshot (template ID)',
)
export const TagParamsSchema = type('string').describe('Tag name')
export const TagQueryParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)
export const TagAssignmentLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 25',
  )
export const TagGroupsLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  )
export const TagGroupsCursorParamsSchema = type('string')
export const TagGroupsSearchParamsSchema = type('string')
  .and(/^[a-z0-9._-]*$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
export const TagGroupsSortParamsSchema = type(
  "'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'",
)
export const TagAssignmentsLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  )
export const TagAssignmentsCursorParamsSchema = type('string')
export const PaginationLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  )
export const PaginationNextTokenParamsSchema = type('string')
export const TemplatesSearchParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)
export const TemplatesSortParamsSchema = type(
  "'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'",
)
export const TemplatesPublicParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const TemplatesCursorParamsSchema = type('string')
export const TemplatesLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  )
export const BuildIDOrTemplateParamsSchema = type('string')
export const BuildStatusesParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(BuildStatusSchema).array(),
  ),
)
export const TemplateBuildStatusesParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(TemplateBuildStatusSchema)
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const TemplateBuildTagsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').and(type('unknown[] <= 100')),
  ),
)
export const BuildsCursorParamsSchema = type('string')
export const BuildsLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  )
export const BuildIDsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string.uuid[]').and(type('unknown[] <= 100')),
  ),
)
export const VolumeIDParamsSchema = type('string')
export const SecretIDParamsSchema = type('string').describe(
  'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
)
export const WebhookIDParamsSchema = type('string.uuid')
export const IdempotencyKeyParamsSchema = type('string')
  .and(/^[a-z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export const ShouldRetryHeaderSchema = type('boolean')
export const XNextTokenHeaderSchema = type('string')
export const XTotalRunningHeaderSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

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
      schema: type('number.integer >= 0'),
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
  param: { '~standard': type({ teamID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Unix timestamp for the end of the interval, in seconds, for which the metrics'),
    })['~standard'],
  },
  response: { '~standard': type(TeamMetricSchema).array()['~standard'] },
})

export const getTeamsTeamIDMetricsMaxHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Unix timestamp for the end of the interval, in seconds, for which the metrics'),
      metric: "'concurrent_sandboxes' | 'sandbox_start_rate'",
    })['~standard'],
  },
  response: { '~standard': MaxTeamMetricSchema['~standard'] },
})

export const getUnstableTeamsTeamIDStatusHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string' })['~standard'] },
  response: { '~standard': TeamStatusResponseSchema['~standard'] },
})

export const getUnstableTeamsTeamIDLimitsHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string' })['~standard'] },
  response: { '~standard': TeamLimitsResponseSchema['~standard'] },
})

export const getUnstableSandboxesSandboxIDRecordHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  response: { '~standard': SandboxRecordSchema['~standard'] },
})

export const getUnstableTemplatesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'sort?': "'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'",
      'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': TemplateSearchResponseSchema['~standard'] },
})

export const getUnstableBuildsHandler = defineHandler({
  query: {
    '~standard': type({
      'build_id_or_template?': 'string',
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BuildStatusSchema).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': BuildsListResponseSchema['~standard'] },
})

export const getUnstableBuildsStatusesHandler = defineHandler({
  query: {
    '~standard': type({
      build_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildsStatusesResponseSchema['~standard'] },
})

export const getUnstableBuildsBuildIDHandler = defineHandler({
  param: { '~standard': type({ buildID: 'string' })['~standard'] },
  response: { '~standard': BuildInfoSchema['~standard'] },
})

export const getUnstableAdminSandboxesSandboxIDOverviewHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  response: { '~standard': AdminSandboxOverviewSchema['~standard'] },
})

export const getUnstableAdminSandboxesSandboxIDBuildsHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'statusGroup?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdminSandboxBuildStatusGroupSchema).array(),
      ),
      'tag?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'order?': OrderDirectionSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': AdminSandboxBuildListSchema['~standard'] },
})

export const postUnstableAdminSandboxesSandboxIDBuildsRestoreHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': AdminSandboxBuildRestoreRequestSchema['~standard'] },
  response: { '~standard': AdminSandboxBuildRestoreResultSchema['~standard'] },
})

export const getUnstableManagementTelemetryNamesHandler = defineHandler({
  response: { '~standard': TelemetryNamesSchema['~standard'] },
})

export const deleteUnstableManagementClustersClusterIDHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid' })['~standard'] },
})

export const deleteUnstableManagementClustersClusterIDRegistrationHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid' })['~standard'] },
})

export const getUnstableManagementClustersClusterIDProjectsHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid' })['~standard'] },
  response: { '~standard': ManagementClusterProjectsSchema['~standard'] },
})

export const putUnstableManagementClustersClusterIDDeletionHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid' })['~standard'] },
})

export const getUnstableManagementClustersClusterIDDestroyReadinessHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid' })['~standard'] },
})

export const putUnstableManagementProjectsProjectIDHandler = defineHandler({
  param: { '~standard': type({ projectID: 'string.uuid' })['~standard'] },
  json: { '~standard': ManagementProjectUpsertRequestSchema['~standard'] },
  response: { '~standard': ManagementProjectSchema['~standard'] },
})

export const deleteUnstableManagementProjectsProjectIDHandler = defineHandler({
  param: { '~standard': type({ projectID: 'string.uuid' })['~standard'] },
})

export const putUnstableManagementProjectsProjectIDMembersUserIDHandler = defineHandler({
  param: { '~standard': type({ projectID: 'string.uuid', userID: 'string.uuid' })['~standard'] },
  json: { '~standard': ManagementProjectMemberApplyRequestSchema['~standard'] },
})

export const putUnstableManagementProjectsProjectIDLimitsHandler = defineHandler({
  param: { '~standard': type({ projectID: 'string.uuid' })['~standard'] },
  json: { '~standard': ManagementProjectLimitsSchema['~standard'] },
})

export const putUnstableManagementProjectsProjectIDSettingsHandler = defineHandler({
  param: { '~standard': type({ projectID: 'string.uuid' })['~standard'] },
  json: { '~standard': ManagementProjectSettingsRequestSchema['~standard'] },
})

export const putUnstableManagementProjectsProjectIDBlockHandler = defineHandler({
  param: { '~standard': type({ projectID: 'string.uuid' })['~standard'] },
  json: { '~standard': ManagementProjectBlockRequestSchema['~standard'] },
})

export const putUnstableManagementProjectsProjectIDBanHandler = defineHandler({
  param: { '~standard': type({ projectID: 'string.uuid' })['~standard'] },
  json: { '~standard': ManagementProjectBanRequestSchema['~standard'] },
})

export const postUnstableAdminTeamsQueryHandler = defineHandler({
  json: { '~standard': AdminTeamListRequestSchema['~standard'] },
  response: { '~standard': AdminTeamListSchema['~standard'] },
})

export const postUnstableAdminTeamsBansHandler = defineHandler({
  json: { '~standard': AdminTeamsBanRequestSchema['~standard'] },
  response: { '~standard': AdminTeamsBanResultSchema['~standard'] },
})

export const getUnstableAdminTeamsTeamIDHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid' })['~standard'] },
  response: { '~standard': AdminTeamSchema['~standard'] },
})

export const putUnstableAdminTeamsTeamIDSchedulingLabelsHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid' })['~standard'] },
  json: { '~standard': AdminTeamSchedulingLabelsSchema['~standard'] },
  response: { '~standard': AdminTeamSchedulingLabelsSchema['~standard'] },
})

export const putUnstableAdminTeamsTeamIDBanHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid' })['~standard'] },
  response: { '~standard': AdminTeamBanResultSchema['~standard'] },
})

export const deleteUnstableAdminTeamsTeamIDBanHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid' })['~standard'] },
})

export const getUnstableAdminClustersTeamCountsHandler = defineHandler({
  response: { '~standard': ClusterTeamCountListSchema['~standard'] },
})

export const getUnstableAdminClustersClusterIDTeamsHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'sortBy?': "'createdAt' | 'name'",
      'sortOrder?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': ClusterTeamListResponseSchema['~standard'] },
})

export const getUnstableAdminTemplatesAliasesHandler = defineHandler({
  query: {
    '~standard': type({
      search: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'nextToken?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': type(AdminTemplateAliasesSchema).array()['~standard'] },
})

export const postUnstableAdminTemplatesAliasesHandler = defineHandler({
  json: { '~standard': AdminTemplateAliasCreateRequestSchema['~standard'] },
  response: { '~standard': AdminTemplateAliasSchema['~standard'] },
})

export const postUnstableAdminTemplatesAliasesResolveHandler = defineHandler({
  json: { '~standard': AdminTemplateAliasResolveRequestSchema['~standard'] },
  response: { '~standard': AdminTemplateAliasResolveResponseSchema['~standard'] },
})

export const deleteUnstableAdminTemplatesAliasesAliasIDHandler = defineHandler({
  param: { '~standard': type({ aliasID: 'string.uuid' })['~standard'] },
  response: { '~standard': AdminTemplateAliasDeletedSchema['~standard'] },
})

export const postUnstableAdminTemplatesDefaultsHandler = defineHandler({
  json: { '~standard': AdminDefaultTemplateCreateRequestSchema['~standard'] },
  response: { '~standard': AdminDefaultTemplateSchema['~standard'] },
})

export const deleteUnstableAdminTemplatesDefaultsTemplateIDHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
})

export const patchUnstableAdminTemplatesDefaultsTemplateIDHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  json: { '~standard': AdminDefaultTemplateUpdateRequestSchema['~standard'] },
  response: { '~standard': AdminDefaultTemplateSchema['~standard'] },
})

export const getUnstableAdminTemplatesLookupHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': AdminTemplateLookupSchema['~standard'] },
})

export const getSandboxesHandler = defineHandler({
  query: { '~standard': type({ 'metadata?': 'string' })['~standard'] },
  response: { '~standard': type(ListedSandboxSchema).array()['~standard'] },
})

export const postSandboxesHandler = defineHandler({
  json: { '~standard': NewSandboxSchema['~standard'] },
  response: { '~standard': SandboxSchema['~standard'] },
})

export const getSandboxesMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      sandbox_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]')
          .and(type('unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': SandboxesWithMetricsSchema['~standard'] },
})

export const getSandboxesSandboxIDLogsHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': SandboxLogsSchema['~standard'] },
})

export const getSandboxesSandboxIDHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  response: { '~standard': SandboxDetailSchema['~standard'] },
})

export const deleteSandboxesSandboxIDHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
})

export const getSandboxesSandboxIDMetricsHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Unix timestamp for the end of the interval, in seconds, for which the metrics'),
    })['~standard'],
  },
  response: { '~standard': type(SandboxMetricSchema).array()['~standard'] },
})

export const postSandboxesSandboxIDPauseHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': SandboxPauseRequestSchema['~standard'] },
})

export const postSandboxesSandboxIDResumeHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': ResumedSandboxSchema['~standard'] },
  response: { '~standard': SandboxSchema['~standard'] },
})

export const postSandboxesSandboxIDForkHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': SandboxForkRequestSchema['~standard'] },
  response: { '~standard': type(SandboxForkResultSchema).array()['~standard'] },
})

export const postSandboxesSandboxIDConnectHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': ConnectSandboxSchema['~standard'] },
  response: { '~standard': SandboxSchema['~standard'] },
})

export const postSandboxesSandboxIDTimeoutHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': SandboxTimeoutRequestSchema['~standard'] },
})

export const putSandboxesSandboxIDPausedRetentionHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': SandboxPausedRetentionRequestSchema['~standard'] },
})

export const putSandboxesSandboxIDNetworkHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': SandboxNetworkUpdateConfigSchema['~standard'] },
})

export const postSandboxesSandboxIDRefreshesHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': SandboxRefreshRequestSchema['~standard'] },
})

export const postSandboxesSandboxIDSnapshotsHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': type('string')
        .and(/^[a-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  json: { '~standard': SandboxSnapshotRequestSchema['~standard'] },
  response: { '~standard': SnapshotInfoSchema['~standard'] },
})

export const getV2SandboxesHandler = defineHandler({
  query: {
    '~standard': type({
      'metadata?': 'string',
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SandboxStateSchema).array(),
      ),
      'order?': OrderDirectionSchema,
      'startedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'template?': 'string',
      'nextToken?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': type(ListedSandboxSchema).array()['~standard'] },
})

export const postV2SandboxesHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string')
        .and(/^[a-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  json: { '~standard': NewSandboxV2Schema['~standard'] },
  response: { '~standard': SandboxSchema['~standard'] },
})

export const getV2SandboxesSandboxIDLogsHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000',
        ),
      'direction?': LogsDirectionSchema,
      'level?': LogLevelSchema,
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    })['~standard'],
  },
  response: { '~standard': SandboxLogsV2ResponseSchema['~standard'] },
})

export const postV2SandboxesSandboxIDConnectHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  json: { '~standard': ConnectSandboxV2Schema['~standard'] },
  response: { '~standard': SandboxSchema['~standard'] },
})

export const getV2TemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'teamID?': type('string').describe(
        'Identifier of the team, as its UUID or its public project ID (prj_)',
      ),
      'nextToken?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': type(TemplateSchema).array()['~standard'] },
})

export const postV2TemplatesTemplateIDBuildsBuildIDHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string', buildID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': type('string')
        .and(/^[a-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  json: { '~standard': TemplateBuildStartV2Schema['~standard'] },
})

export const getV2TemplatesTemplateIDHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  response: { '~standard': TemplateV2Schema['~standard'] },
})

export const patchV2TemplatesTemplateIDHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  json: { '~standard': TemplateUpdateRequestSchema['~standard'] },
  response: { '~standard': TemplateUpdateResponseSchema['~standard'] },
})

export const getSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'sandboxID?': type('string').describe('Filter snapshots by source sandbox ID'),
      'name?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'nextToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(SnapshotInfoSchema).array()['~standard'] },
})

export const postV3TemplatesHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string')
        .and(/^[a-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  json: { '~standard': TemplateBuildRequestV3Schema['~standard'] },
  response: { '~standard': TemplateRequestResponseV3Schema['~standard'] },
})

export const getTemplatesTemplateIDFilesHashHandler = defineHandler({
  param: {
    '~standard': type({
      templateID: 'string',
      hash: type('string')
        .and(/^[0-9a-f]{64}$/)
        .describe('Hash of the files (lowercase hex SHA-256)'),
    })['~standard'],
  },
  response: { '~standard': TemplateBuildFileUploadSchema['~standard'] },
})

export const getTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'teamID?': type('string').describe(
        'Identifier of the team, as its UUID or its public project ID (prj_)',
      ),
    })['~standard'],
  },
  response: { '~standard': type(TemplateSchema).array()['~standard'] },
})

export const getTemplatesTemplateIDHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': TemplateWithBuildsSchema['~standard'] },
})

export const deleteTemplatesTemplateIDHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
})

export const patchTemplatesTemplateIDHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  json: { '~standard': TemplateUpdateRequestSchema['~standard'] },
})

export const getTemplatesTemplateIDBuildsHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TemplateBuildStatusSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TemplateBuildWithTagsSchema).array()['~standard'] },
})

export const getTemplatesTemplateIDBuildsBuildIDStatusHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string', buildID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'logsOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
      'level?': LogLevelSchema,
    })['~standard'],
  },
  response: { '~standard': TemplateBuildInfoSchema['~standard'] },
})

export const getTemplatesTemplateIDBuildsBuildIDLogsHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string', buildID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
      'direction?': LogsDirectionSchema,
      'level?': LogLevelSchema,
      'source?': LogsSourceSchema,
    })['~standard'],
  },
  response: { '~standard': TemplateBuildLogsResponseSchema['~standard'] },
})

export const postTemplatesTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string')
        .and(/^[a-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  json: { '~standard': AssignTemplateTagsRequestSchema['~standard'] },
  response: { '~standard': AssignedTemplateTagsSchema['~standard'] },
})

export const deleteTemplatesTagsHandler = defineHandler({
  json: { '~standard': DeleteTemplateTagsRequestSchema['~standard'] },
})

export const getTemplatesTemplateIDTagsHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  response: { '~standard': type(TemplateTagSchema).array()['~standard'] },
})

export const getTemplatesTemplateIDTagsGroupsHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'assignmentLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 25',
        ),
      'tagsLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'tagsCursor?': 'string',
      'search?': type('string')
        .and(/^[a-z0-9._-]*$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'sort?': "'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'",
    })['~standard'],
  },
  response: { '~standard': TemplateTagGroupsResponseSchema['~standard'] },
})

export const getTemplatesTemplateIDTagsCountHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  response: { '~standard': TemplateTagsCountResponseSchema['~standard'] },
})

export const getTemplatesTemplateIDTagsExistsHandler = defineHandler({
  param: { '~standard': type({ templateID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tag: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': TemplateTagExistsResponseSchema['~standard'] },
})

export const getTemplatesTemplateIDTagsTagAssignmentsHandler = defineHandler({
  param: {
    '~standard': type({ templateID: 'string', tag: type('string').describe('Tag name') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': TemplateTagAssignmentsResponseSchema['~standard'] },
})

export const getTemplatesAliasesAliasHandler = defineHandler({
  param: { '~standard': type({ alias: type('string').describe('Template alias') })['~standard'] },
  response: { '~standard': TemplateAliasResponseSchema['~standard'] },
})

export const getDefaultTemplatesHandler = defineHandler({
  response: { '~standard': type(TemplateSchema).array()['~standard'] },
})

export const getNodesHandler = defineHandler({
  query: { '~standard': type({ 'clusterID?': 'string.uuid' })['~standard'] },
  response: { '~standard': type(NodeSchema).array()['~standard'] },
})

export const getNodesNodeIDHandler = defineHandler({
  param: { '~standard': type({ nodeID: 'string' })['~standard'] },
  query: { '~standard': type({ 'clusterID?': 'string.uuid' })['~standard'] },
  response: { '~standard': NodeDetailSchema['~standard'] },
})

export const postNodesNodeIDHandler = defineHandler({
  param: { '~standard': type({ nodeID: 'string' })['~standard'] },
  json: { '~standard': NodeStatusChangeSchema['~standard'] },
})

export const getNodesNodeIDSandboxesHandler = defineHandler({
  param: { '~standard': type({ nodeID: 'string' })['~standard'] },
  query: { '~standard': type({ 'clusterID?': 'string.uuid' })['~standard'] },
  response: { '~standard': NodeSandboxesSchema['~standard'] },
})

export const postAdminTeamsTeamIDSandboxesKillHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid' })['~standard'] },
  response: { '~standard': AdminSandboxKillResultSchema['~standard'] },
})

export const getAdminSandboxesRunningCountsHandler = defineHandler({
  response: { '~standard': AdminTeamRunningSandboxCountsSchema['~standard'] },
})

export const getAdminSandboxesSandboxIDHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  response: { '~standard': AdminSandboxSchema['~standard'] },
})

export const postAdminTeamsTeamIDBuildsCancelHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid' })['~standard'] },
  response: { '~standard': AdminBuildCancelResultSchema['~standard'] },
})

export const getAdminTeamsTeamIDApiKeysHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid' })['~standard'] },
  response: { '~standard': type(TeamAPIKeySchema).array()['~standard'] },
})

export const postAdminTeamsTeamIDApiKeysHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid' })['~standard'] },
  json: { '~standard': NewTeamAPIKeySchema['~standard'] },
  response: { '~standard': CreatedTeamAPIKeySchema['~standard'] },
})

export const deleteAdminTeamsTeamIDApiKeysApiKeyIDHandler = defineHandler({
  param: { '~standard': type({ teamID: 'string.uuid', apiKeyID: 'string' })['~standard'] },
})

export const getApiKeysHandler = defineHandler({
  response: { '~standard': type(TeamAPIKeySchema).array()['~standard'] },
})

export const postApiKeysHandler = defineHandler({
  json: { '~standard': NewTeamAPIKeySchema['~standard'] },
  response: { '~standard': CreatedTeamAPIKeySchema['~standard'] },
})

export const deleteApiKeysApiKeyIDHandler = defineHandler({
  param: { '~standard': type({ apiKeyID: 'string' })['~standard'] },
})

export const patchApiKeysApiKeyIDHandler = defineHandler({
  param: { '~standard': type({ apiKeyID: 'string' })['~standard'] },
  json: { '~standard': UpdateTeamAPIKeySchema['~standard'] },
})

export const getVolumesHandler = defineHandler({
  response: { '~standard': type(VolumeSchema).array()['~standard'] },
})

export const postVolumesHandler = defineHandler({
  json: { '~standard': NewVolumeSchema['~standard'] },
  response: { '~standard': VolumeAndTokenSchema['~standard'] },
})

export const getVolumesVolumeIDHandler = defineHandler({
  param: { '~standard': type({ volumeID: 'string' })['~standard'] },
  response: { '~standard': VolumeAndTokenSchema['~standard'] },
})

export const deleteVolumesVolumeIDHandler = defineHandler({
  param: { '~standard': type({ volumeID: 'string' })['~standard'] },
})

export const getSecretsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': type(SecretSchema).array()['~standard'] },
})

export const postSecretsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string')
        .and(/^[a-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  json: { '~standard': NewSecretSchema['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const getSecretsSecretIDHandler = defineHandler({
  param: {
    '~standard': type({
      secretID: type('string').describe(
        'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      ),
    })['~standard'],
  },
  response: { '~standard': SecretSchema['~standard'] },
})

export const postSecretsSecretIDHandler = defineHandler({
  param: {
    '~standard': type({
      secretID: type('string').describe(
        'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      ),
    })['~standard'],
  },
  json: { '~standard': SecretUpdateSchema['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const deleteSecretsSecretIDHandler = defineHandler({
  param: {
    '~standard': type({
      secretID: type('string').describe(
        'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      ),
    })['~standard'],
  },
})

export const getClustersClusterIDRigsHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid' })['~standard'] },
  response: { '~standard': type(RigSchema).array()['~standard'] },
})

export const putClustersClusterIDRigsRigIDCapacityHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid', rigID: 'string' })['~standard'] },
  json: { '~standard': RigCapacityChangeSchema['~standard'] },
})

export const deleteClustersClusterIDRigsInstancesInstanceIDHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid', instanceID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      decrementDesired: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getClustersClusterIDRigsRigIDInstancesHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid', rigID: 'string' })['~standard'] },
  response: { '~standard': type(RigInstanceSchema).array()['~standard'] },
})

export const getClustersClusterIDRigsRigIDErrorsHandler = defineHandler({
  param: { '~standard': type({ clusterID: 'string.uuid', rigID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
    })['~standard'],
  },
  response: { '~standard': type(RigErrorSchema).array()['~standard'] },
})

export const getEventsSandboxesSandboxIDHandler = defineHandler({
  param: { '~standard': type({ sandboxID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'orderAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(SandboxEventSchema).array()['~standard'] },
})

export const getEventsSandboxesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'orderAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(SandboxEventSchema).array()['~standard'] },
})

export const getEventsWebhooksHandler = defineHandler({
  response: { '~standard': type(WebhookDetailSchema).array()['~standard'] },
})

export const postEventsWebhooksHandler = defineHandler({
  json: { '~standard': WebhookCreateSchema['~standard'] },
  response: { '~standard': WebhookCreationSchema['~standard'] },
})

export const getEventsWebhooksWebhookIDHandler = defineHandler({
  param: { '~standard': type({ webhookID: 'string.uuid' })['~standard'] },
  response: { '~standard': WebhookDetailSchema['~standard'] },
})

export const deleteEventsWebhooksWebhookIDHandler = defineHandler({
  param: { '~standard': type({ webhookID: 'string.uuid' })['~standard'] },
})

export const patchEventsWebhooksWebhookIDHandler = defineHandler({
  param: { '~standard': type({ webhookID: 'string.uuid' })['~standard'] },
  json: { '~standard': WebhookConfigurationSchema['~standard'] },
  response: { '~standard': WebhookDetailSchema['~standard'] },
})

export const getEventsWebhooksWebhookIDDeliveriesHandler = defineHandler({
  param: { '~standard': type({ webhookID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'orderAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'deliveryStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'success' | 'failed'").array(),
      ),
      'eventType?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': WebhookDeliveriesListPayloadSchema['~standard'] },
})

export const getEventsWebhooksWebhookIDStatsHandler = defineHandler({
  param: { '~standard': type({ webhookID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': WebhookDeliveryStatsSchema['~standard'] },
})
