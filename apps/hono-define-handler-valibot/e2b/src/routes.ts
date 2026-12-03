import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TelemetryTeamNameSchema = v.object({
  name: v.string(),
  clusterId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type TelemetryTeamName = v.InferOutput<typeof TelemetryTeamNameSchema>

export const TelemetryClusterNameSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  clientId: v.optional(v.string()),
})

export type TelemetryClusterName = v.InferOutput<typeof TelemetryClusterNameSchema>

export const TelemetryNamesSchema = v.object({
  teams: v.record(v.string(), TelemetryTeamNameSchema),
  clusters: v.array(TelemetryClusterNameSchema),
})

export type TelemetryNames = v.InferOutput<typeof TelemetryNamesSchema>

export const RigSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Rig identifier (e.g. "default")')),
    provider: v.pipe(v.string(), v.description('Cloud provider backing the rig ("aws" or "gcp")')),
    resourceID: v.pipe(
      v.string(),
      v.description(
        'Canonical cloud resource ID of the scaling group backing the rig (ARN on AWS, self-link on GCP)',
      ),
    ),
    capacityDesired: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Desired number of instances in the rig'),
    ),
    capacityMin: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Minimum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
        ),
      ),
    ),
    capacityMax: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Maximum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
        ),
      ),
    ),
    capacityCurrent: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of instances currently attached to the rig'),
    ),
  }),
  v.description('An orchestrator node pool backed by one cloud scaling group'),
)

export type Rig = v.InferOutput<typeof RigSchema>

export const RigCapacityChangeSchema = v.pipe(
  v.object({
    desired: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Absolute desired number of instances in the rig'),
    ),
  }),
  v.description("Desired capacity to set on the rig's scaling group"),
)

export type RigCapacityChange = v.InferOutput<typeof RigCapacityChangeSchema>

export const RigInstanceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Provider instance ID (EC2 instance ID on AWS, instance name on GCP), also the node ID the orchestrator reports',
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the provider created the instance. Omitted while the instance is transitioning.',
        ),
      ),
    ),
    transitioning: v.pipe(
      v.boolean(),
      v.description(
        'The provider is creating, deleting, recreating or otherwise mutating the instance',
      ),
    ),
    terminating: v.pipe(
      v.boolean(),
      v.description(
        'The instance is on its way out of the group and can never become healthy again',
      ),
    ),
  }),
  v.description("An instance attached to a rig's scaling group"),
)

export type RigInstance = v.InferOutput<typeof RigInstanceSchema>

export const RigErrorSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the error occurred'),
    ),
    code: v.pipe(
      v.string(),
      v.description('Provider-specific error code (e.g. ZONE_RESOURCE_POOL_EXHAUSTED, Failed)'),
    ),
    message: v.pipe(v.string(), v.description('Human-readable error message')),
    instance: v.optional(
      v.pipe(v.string(), v.description('Instance the error relates to, if any')),
    ),
    action: v.optional(
      v.pipe(
        v.string(),
        v.description('Action being performed when the error occurred (e.g. CREATING)'),
      ),
    ),
  }),
  v.description(
    "Scaling error on the rig's scaling group, e.g. a failed instance creation due to resource exhaustion\n",
  ),
)

export type RigError = v.InferOutput<typeof RigErrorSchema>

export const TeamUserSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the user'),
  ),
  email: v.pipe(
    v.optional(v.nullable(v.string()), null),
    v.description('Email of the user'),
    v.metadata({ deprecated: true }),
  ),
})

export type TeamUser = v.InferOutput<typeof TeamUserSchema>

export const TemplateUpdateRequestSchema = v.partial(
  v.object({
    public: v.pipe(
      v.boolean(),
      v.description('Whether the template is public or only accessible by the team'),
    ),
  }),
)

export type TemplateUpdateRequest = v.InferOutput<typeof TemplateUpdateRequestSchema>

export const TemplateUpdateResponseSchema = v.object({
  names: v.pipe(
    v.array(v.string()),
    v.description('Names of the template (namespace/alias format when namespaced)'),
  ),
})

export type TemplateUpdateResponse = v.InferOutput<typeof TemplateUpdateResponseSchema>

export const CPUCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
  v.description('CPU cores for the sandbox'),
)

export type CPUCount = v.InferOutput<typeof CPUCountSchema>

export const MemoryMBSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(128)),
  v.description('Memory for the sandbox in MiB'),
)

export type MemoryMB = v.InferOutput<typeof MemoryMBSchema>

export const DiskSizeMBSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  v.description('Disk size for the sandbox in MiB'),
)

export type DiskSizeMB = v.InferOutput<typeof DiskSizeMBSchema>

export const MinFreeDiskMbSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  v.description(
    "Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum.",
  ),
)

export type MinFreeDiskMb = v.InferOutput<typeof MinFreeDiskMbSchema>

export const EnvdVersionSchema = v.pipe(
  v.string(),
  v.description('Version of the envd running in the sandbox'),
)

export type EnvdVersion = v.InferOutput<typeof EnvdVersionSchema>

export const SandboxMetadataSchema = v.record(
  v.string(),
  v.pipe(v.string(), v.description('Metadata of the sandbox')),
)

export type SandboxMetadata = v.InferOutput<typeof SandboxMetadataSchema>

export const SandboxStateSchema = v.pipe(
  v.picklist(['running', 'paused']),
  v.description('State of the sandbox'),
)

export type SandboxState = v.InferOutput<typeof SandboxStateSchema>

export const OrderDirectionSchema = v.pipe(
  v.optional(v.picklist(['asc', 'desc']), 'desc'),
  v.description('Sort direction'),
)

export type OrderDirection = v.InferOutput<typeof OrderDirectionSchema>

export const SnapshotInfoSchema = v.object({
  snapshotID: v.pipe(
    v.string(),
    v.description(
      'Identifier of the snapshot template including the tag. Uses namespace/alias when a name was provided (e.g. team-slug/my-snapshot:default), otherwise falls back to the raw template ID (e.g. abc123:default).',
    ),
  ),
  names: v.pipe(
    v.array(v.string()),
    v.description(
      'Full names of the snapshot template including team namespace and tag (e.g. team-slug/my-snapshot:v2)',
    ),
  ),
})

export type SnapshotInfo = v.InferOutput<typeof SnapshotInfoSchema>

export const EnvVarsSchema = v.record(
  v.string(),
  v.pipe(v.string(), v.description('Environment variables for the sandbox')),
)

export type EnvVars = v.InferOutput<typeof EnvVarsSchema>

export const McpSchema = v.pipe(
  v.nullable(v.record(v.string(), v.any())),
  v.description('MCP configuration for the sandbox'),
)

export type Mcp = v.InferOutput<typeof McpSchema>

export const SandboxEgressProxyTLSConfigSchema = v.pipe(
  v.nullable(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Connect to the proxy over TLS. When false, no other field in this object may be set.',
        ),
      ),
      serverName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(253)),
          v.description(
            'Name to verify the proxy certificate against, and to send as SNI. Defaults to the host part of address. Set this only when the certificate does not match the address the proxy is reached at.',
          ),
        ),
      ),
      caCert: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(8192)),
          v.description(
            'One or more PEM-encoded certificates to verify the proxy against, for a proxy fronted by a private CA. These replace the system trust store, which is what is used when this is omitted. The system trust store depends on the host the orchestrator runs on, so set this to get the same verification everywhere.',
          ),
        ),
      ),
    }),
  ),
  v.description(
    'TLS for the connection to the SOCKS5 proxy. The SOCKS5 negotiation and the tunneled traffic both run inside the TLS session, so the proxy credentials are not sent in the clear. This secures only the hop to the proxy; what the proxy does onward is its own concern. A half-close from the sandbox reaches the proxy as a TLS close_notify, not a TCP FIN, and a proxy that treats close_notify as a full close cuts the reply short.',
  ),
)

export type SandboxEgressProxyTLSConfig = v.InferOutput<typeof SandboxEgressProxyTLSConfigSchema>

export const SandboxEgressProxyConfigSchema = v.pipe(
  v.nullable(
    v.object({
      address: v.pipe(
        v.string(),
        v.description('SOCKS5 proxy address in host:port format (e.g. "proxy.example.com:1080").'),
      ),
      username: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Optional SOCKS5 username (RFC 1929), max 255 bytes.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Optional SOCKS5 password (RFC 1929), max 255 bytes.'),
        ),
      ),
      tls: v.optional(SandboxEgressProxyTLSConfigSchema),
    }),
  ),
  v.description(
    'SOCKS5 proxy for sandbox egress. Outbound TCP is tunneled through the proxy after allow/deny filtering; the sandbox is unaware. Domain-matched flows use remote DNS (ATYP=domain).',
  ),
)

export type SandboxEgressProxyConfig = v.InferOutput<typeof SandboxEgressProxyConfigSchema>

export const SandboxNetworkTransformSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'HTTP headers to inject or override in matching requests. An existing header with the same name is replaced. Values are plain strings; secret resolution happens client-side before sending to the API.\n',
        ),
      ),
    }),
  ),
  v.description('Transformations applied to matching egress requests before forwarding.'),
)

export type SandboxNetworkTransform = v.InferOutput<typeof SandboxNetworkTransformSchema>

export const SandboxNetworkRuleSchema = v.pipe(
  v.partial(v.object({ transform: SandboxNetworkTransformSchema })),
  v.description('Transform rule applied to egress requests matching a domain pattern.'),
)

export type SandboxNetworkRule = v.InferOutput<typeof SandboxNetworkRuleSchema>

export const SandboxNetworkConfigSchema = v.partial(
  v.object({
    allowPublicTraffic: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "Whether sandbox URLs accept traffic without the sandbox's traffic access token. When omitted or null on create, the project's default applies, which is true unless the project changed it.",
      ),
    ),
    exposeLocalhostPorts: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "Whether services listening only on loopback (127.0.0.1, localhost, ::1) inside the sandbox are reachable through sandbox URLs. Services listening on all interfaces are reachable either way. When omitted or null on create, the project's default applies, which is true unless the project changed it. A sandbox keeps the value it was created with through pause and resume. Setting it to false needs a template built with a recent envd: for an older template the create is refused until the template is rebuilt, and a project default of false does not apply, so its sandboxes keep exposing them.",
      ),
    ),
    allowOut: v.pipe(
      v.array(v.string()),
      v.description(
        'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
      ),
    ),
    denyOut: v.pipe(
      v.array(v.string()),
      v.description(
        'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
      ),
    ),
    dnsServers: v.pipe(
      v.pipe(v.array(v.string()), v.maxLength(10)),
      v.description(
        "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to allow the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
      ),
    ),
    egressProxy: SandboxEgressProxyConfigSchema,
    maskRequestHost: v.pipe(
      v.string(),
      v.description('Specify host mask which will be used for all sandbox requests'),
    ),
    httpsPorts: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(4294967295),
            v.minValue(1),
            v.maxValue(65535),
          ),
        ),
        v.maxLength(128),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Sandbox ports that serve HTTPS rather than plaintext HTTP. Affects how the proxy reaches the service inside the sandbox; the public URL is HTTPS either way. Certificates are not verified, so self-signed ones work. The envd port (49983) cannot be listed.',
      ),
    ),
    rules: v.pipe(
      v.record(v.string(), v.array(SandboxNetworkRuleSchema)),
      v.description(
        'Per-domain transform rules applied to matching outbound HTTPS requests. Keys may be exact DNS names (for example, "api.example.com") or a leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
      ),
    ),
  }),
)

export type SandboxNetworkConfig = v.InferOutput<typeof SandboxNetworkConfigSchema>

export const SandboxNetworkUpdateConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowOut: v.pipe(
        v.array(v.string()),
        v.description(
          'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
        ),
      ),
      denyOut: v.pipe(
        v.array(v.string()),
        v.description(
          'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
        ),
      ),
      dnsServers: v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(10)),
        v.description(
          "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to reset to the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
        ),
      ),
      egressProxy: SandboxEgressProxyConfigSchema,
      rules: v.pipe(
        v.record(v.string(), v.array(SandboxNetworkRuleSchema)),
        v.description(
          'Per-domain transform rules applied to matching outbound HTTPS requests. Replaces all existing rules when provided. Keys may be exact DNS names or a single leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
        ),
      ),
      allow_internet_access: v.pipe(
        v.boolean(),
        v.description(
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
        ),
      ),
    }),
  ),
  v.description(
    'Network configuration update for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting a field clears it.',
  ),
)

export type SandboxNetworkUpdateConfig = v.InferOutput<typeof SandboxNetworkUpdateConfigSchema>

export const SandboxAutoResumeEnabledSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Auto-resume enabled flag for paused sandboxes. Default false.'),
)

export type SandboxAutoResumeEnabled = v.InferOutput<typeof SandboxAutoResumeEnabledSchema>

export const SandboxAutoResumeConfigSchema = v.pipe(
  v.object({ enabled: SandboxAutoResumeEnabledSchema }),
  v.description('Auto-resume configuration for paused sandboxes.'),
)

export type SandboxAutoResumeConfig = v.InferOutput<typeof SandboxAutoResumeConfigSchema>

export const SandboxPausedRetentionSecondsSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(3600n),
      v.maxValue(3153600000n),
    ),
  ),
  v.description(
    'Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically.',
  ),
)

export type SandboxPausedRetentionSeconds = v.InferOutput<
  typeof SandboxPausedRetentionSecondsSchema
>

export const SandboxOnTimeoutSchema = v.pipe(
  v.picklist(['kill', 'pause']),
  v.description('Action taken when the sandbox times out.'),
)

export type SandboxOnTimeout = v.InferOutput<typeof SandboxOnTimeoutSchema>

export const SandboxLifecycleSchema = v.pipe(
  v.object({
    autoResume: v.pipe(v.boolean(), v.description('Whether the sandbox can auto-resume.')),
    onTimeout: SandboxOnTimeoutSchema,
  }),
  v.description('Sandbox lifecycle policy returned by sandbox info.'),
)

export type SandboxLifecycle = v.InferOutput<typeof SandboxLifecycleSchema>

export const EnvdUnresponsiveAtPauseSchema = v.pipe(
  v.boolean(),
  v.description(
    'True when the snapshot a paused sandbox would resume from was taken while the sandbox guest agent was not responding. A plain resume of it is refused with 409 and error_code sandbox_snapshot_guest_agent_unresponsive, because restoring that memory would bring the unresponsive agent back; resume it without memory (`memory: false`), which cold-boots the sandbox from its disk. Omitted for a running sandbox and for a snapshot whose agent answered.',
  ),
)

export type EnvdUnresponsiveAtPause = v.InferOutput<typeof EnvdUnresponsiveAtPauseSchema>

export const SandboxPauseModeSchema = v.pipe(
  v.picklist(['full', 'filesystem']),
  v.description(
    "What the sandbox's latest pause saved. `full` saved the filesystem and the memory, and resuming restores the sandbox where it left off. `filesystem` saved only the filesystem, and resuming reboots the sandbox from disk. Returned for a paused sandbox once its pause has finished, and omitted while it is still pausing.",
  ),
)

export type SandboxPauseMode = v.InferOutput<typeof SandboxPauseModeSchema>

export const SandboxLogSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the log entry'),
    ),
    line: v.pipe(v.string(), v.description('Log line content')),
  }),
  v.description('Log entry with timestamp and line'),
)

export type SandboxLog = v.InferOutput<typeof SandboxLogSchema>

export const LogLevelSchema = v.pipe(
  v.picklist(['debug', 'info', 'warn', 'error']),
  v.description('State of the sandbox'),
)

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const SandboxLogEntrySchema = v.object({
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp of the log entry'),
  ),
  message: v.pipe(v.string(), v.description('Log message content')),
  level: LogLevelSchema,
  fields: v.record(v.string(), v.string()),
})

export type SandboxLogEntry = v.InferOutput<typeof SandboxLogEntrySchema>

export const SandboxLogsSchema = v.object({
  logs: v.pipe(v.array(SandboxLogSchema), v.description('Logs of the sandbox')),
  logEntries: v.pipe(
    v.array(SandboxLogEntrySchema),
    v.description('Structured logs of the sandbox'),
  ),
})

export type SandboxLogs = v.InferOutput<typeof SandboxLogsSchema>

export const SandboxLogsV2ResponseSchema = v.object({
  logs: v.pipe(
    v.optional(v.array(SandboxLogEntrySchema), []),
    v.description('Sandbox logs structured'),
  ),
})

export type SandboxLogsV2Response = v.InferOutput<typeof SandboxLogsV2ResponseSchema>

export const SandboxMetricSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the metric entry'),
      v.metadata({ deprecated: true }),
    ),
    timestampUnix: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of the metric entry in Unix time (seconds since epoch)'),
    ),
    cpuCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of CPU cores'),
    ),
    cpuUsedPct: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('CPU usage percentage'),
    ),
    memUsed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Memory used in bytes'),
    ),
    memTotal: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total memory in bytes'),
    ),
    memCache: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Cached memory (page cache) in bytes'),
    ),
    diskUsed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Disk used in bytes'),
    ),
    diskTotal: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total disk space in bytes'),
    ),
  }),
  v.description('Metric entry with timestamp and line'),
)

export type SandboxMetric = v.InferOutput<typeof SandboxMetricSchema>

export const SandboxVolumeMountSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the volume')),
  path: v.pipe(v.string(), v.description('Path of the volume')),
})

export type SandboxVolumeMount = v.InferOutput<typeof SandboxVolumeMountSchema>

export const SandboxSchema = v.object({
  templateID: v.pipe(
    v.string(),
    v.description('Identifier of the template from which is the sandbox created'),
  ),
  sandboxID: v.pipe(v.string(), v.description('Identifier of the sandbox')),
  alias: v.optional(v.pipe(v.string(), v.description('Alias of the template'))),
  clientID: v.pipe(
    v.string(),
    v.description('Identifier of the client'),
    v.metadata({ deprecated: true }),
  ),
  envdVersion: EnvdVersionSchema,
  envdAccessToken: v.optional(
    v.pipe(v.string(), v.description('Access token used for envd communication')),
  ),
  trafficAccessToken: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Token required for accessing sandbox via proxy.'),
    ),
  ),
  domain: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Base domain where the sandbox traffic is accessible'),
    ),
  ),
  cpuCount: v.optional(
    v.pipe(
      CPUCountSchema,
      v.description(
        'Online vCPUs the sandbox runs with. A connect reports the count of the sandbox it returns, which differs from a requested cpuCount when the request was ignored. Absent from older API versions.',
      ),
    ),
  ),
  memoryMB: v.optional(
    v.pipe(
      MemoryMBSchema,
      v.description(
        "Memory the sandbox runs with in MiB. A connect reports the size of the sandbox it returns, which differs from a requested memoryMB when the request was ignored. While the API does not know a sandbox's size (it was started by an older API version, for example), this reports its boot RAM. Absent from older API versions.",
      ),
    ),
  ),
})

export type Sandbox = v.InferOutput<typeof SandboxSchema>

export const SandboxDetailSchema = v.object({
  templateID: v.pipe(
    v.string(),
    v.description('Identifier of the template from which is the sandbox created'),
  ),
  alias: v.optional(v.pipe(v.string(), v.description('Alias of the template'))),
  sandboxID: v.pipe(v.string(), v.description('Identifier of the sandbox')),
  clientID: v.pipe(
    v.string(),
    v.description('Identifier of the client'),
    v.metadata({ deprecated: true }),
  ),
  startedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the sandbox was started'),
  ),
  endAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the sandbox will expire'),
  ),
  envdVersion: EnvdVersionSchema,
  envdUnresponsiveAtPause: v.optional(EnvdUnresponsiveAtPauseSchema),
  envdAccessToken: v.optional(
    v.pipe(v.string(), v.description('Access token used for envd communication')),
  ),
  allowInternetAccess: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether internet access was explicitly enabled or disabled for the sandbox. Null means it was not explicitly set.',
      ),
    ),
  ),
  domain: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Base domain where the sandbox traffic is accessible'),
    ),
  ),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  metadata: v.optional(SandboxMetadataSchema),
  state: SandboxStateSchema,
  network: v.optional(SandboxNetworkConfigSchema),
  lifecycle: v.optional(SandboxLifecycleSchema),
  pauseMode: v.optional(SandboxPauseModeSchema),
  pausedRetentionSeconds: v.pipe(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    v.description(
      'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
    ),
  ),
  expiresAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
    ),
  ),
  volumeMounts: v.optional(v.array(SandboxVolumeMountSchema)),
})

export type SandboxDetail = v.InferOutput<typeof SandboxDetailSchema>

export const SandboxRecordSchema = v.object({
  templateID: v.pipe(
    v.string(),
    v.description('Identifier of the template from which is the sandbox created'),
  ),
  alias: v.optional(v.pipe(v.string(), v.description('Alias of the template'))),
  sandboxID: v.pipe(v.string(), v.description('Identifier of the sandbox')),
  startedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the sandbox was started'),
  ),
  stoppedAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Time when the sandbox was stopped'),
    ),
  ),
  domain: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Base domain where the sandbox traffic is accessible'),
    ),
  ),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  retentionExpired: v.pipe(
    v.boolean(),
    v.description(
      'Whether the sandbox ended more than the fixed retention window ago, so its monitoring and logs data is no longer available',
    ),
  ),
  eventsRetentionExpired: v.pipe(
    v.boolean(),
    v.description(
      "Whether the sandbox ended more than the team's events retention window ago, so its events data is no longer available",
    ),
  ),
})

export type SandboxRecord = v.InferOutput<typeof SandboxRecordSchema>

export const ListedSandboxSchema = v.object({
  templateID: v.pipe(
    v.string(),
    v.description('Identifier of the template from which is the sandbox created'),
  ),
  alias: v.optional(v.pipe(v.string(), v.description('Alias of the template'))),
  sandboxID: v.pipe(v.string(), v.description('Identifier of the sandbox')),
  clientID: v.pipe(
    v.string(),
    v.description('Identifier of the client'),
    v.metadata({ deprecated: true }),
  ),
  startedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the sandbox was started'),
  ),
  endAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the sandbox will expire'),
  ),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  metadata: v.optional(SandboxMetadataSchema),
  state: SandboxStateSchema,
  envdVersion: EnvdVersionSchema,
  envdUnresponsiveAtPause: v.optional(EnvdUnresponsiveAtPauseSchema),
  pausedRetentionSeconds: v.pipe(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    v.description(
      'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
    ),
  ),
  expiresAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
    ),
  ),
  volumeMounts: v.optional(v.array(SandboxVolumeMountSchema)),
})

export type ListedSandbox = v.InferOutput<typeof ListedSandboxSchema>

export const SandboxesWithMetricsSchema = v.object({
  sandboxes: v.record(v.string(), SandboxMetricSchema),
})

export type SandboxesWithMetrics = v.InferOutput<typeof SandboxesWithMetricsSchema>

export const SandboxIamTokenSchema = v.object({
  audience: v.pipe(
    v.string(),
    v.description('Audience of the workload token, stored exactly as provided.'),
  ),
  tokenType: v.pipe(v.string(), v.description('Workload token type.')),
})

export type SandboxIamToken = v.InferOutput<typeof SandboxIamTokenSchema>

export const SandboxIamTokensSchema = v.pipe(
  v.record(v.string(), SandboxIamTokenSchema),
  v.description('Named workload-token definitions, keyed by a caller-chosen token name.'),
)

export type SandboxIamTokens = v.InferOutput<typeof SandboxIamTokensSchema>

export const SandboxIamSchema = v.pipe(
  v.partial(v.object({ tokens: SandboxIamTokensSchema })),
  v.description(
    'Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.',
  ),
)

export type SandboxIam = v.InferOutput<typeof SandboxIamSchema>

export const NewSandboxSchema = v.object({
  templateID: v.pipe(v.string(), v.description('Identifier of the required template')),
  timeout: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      15,
    ),
    v.description('Time to live for the sandbox in seconds.'),
  ),
  cpuCount: v.optional(
    v.pipe(
      CPUCountSchema,
      v.description(
        "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
      ),
    ),
  ),
  memoryMB: v.optional(
    v.pipe(
      MemoryMBSchema,
      v.description(
        "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
      ),
    ),
  ),
  autoPause: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Automatically pauses the sandbox after the timeout'),
  ),
  autoPauseMemory: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
    ),
  ),
  autoResume: v.optional(SandboxAutoResumeConfigSchema),
  secure: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Ignored. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  allow_internet_access: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
      ),
    ),
  ),
  network: v.optional(SandboxNetworkConfigSchema),
  metadata: v.optional(SandboxMetadataSchema),
  envVars: v.optional(EnvVarsSchema),
  mcp: v.optional(McpSchema),
  iam: v.optional(SandboxIamSchema),
  volumeMounts: v.optional(v.array(SandboxVolumeMountSchema)),
})

export type NewSandbox = v.InferOutput<typeof NewSandboxSchema>

export const NewSandboxV2Schema = v.pipe(
  v.object({
    templateID: v.pipe(v.string(), v.description('Identifier of the required template')),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        300,
      ),
      v.description('Time to live for the sandbox in seconds.'),
    ),
    cpuCount: v.optional(
      v.pipe(
        CPUCountSchema,
        v.description(
          "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
        ),
      ),
    ),
    memoryMB: v.optional(
      v.pipe(
        MemoryMBSchema,
        v.description(
          "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
        ),
      ),
    ),
    autoPause: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Automatically pauses the sandbox after the timeout'),
    ),
    autoPauseMemory: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
      ),
    ),
    autoResume: v.optional(SandboxAutoResumeConfigSchema),
    pausedRetentionSeconds: v.optional(SandboxPausedRetentionSecondsSchema),
    allow_internet_access: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
        ),
      ),
    ),
    network: v.optional(SandboxNetworkConfigSchema),
    metadata: v.optional(SandboxMetadataSchema),
    envVars: v.optional(EnvVarsSchema),
    mcp: v.optional(McpSchema),
    iam: v.optional(SandboxIamSchema),
    volumeMounts: v.optional(v.array(SandboxVolumeMountSchema)),
  }),
  v.description(
    "Sandbox creation request. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
  ),
)

export type NewSandboxV2 = v.InferOutput<typeof NewSandboxV2Schema>

export const ResumedSandboxSchema = v.object({
  timeout: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      15,
    ),
    v.description('Time to live for the sandbox in seconds.'),
  ),
  cpuCount: v.optional(
    v.pipe(
      CPUCountSchema,
      v.description(
        "Online vCPU target for the resumed sandbox. Defaults to the snapshot's cpuCount; at most the template's maxCpuCount (fixed-size templates accept only their cpuCount).",
      ),
    ),
  ),
  memoryMB: v.optional(
    v.pipe(
      MemoryMBSchema,
      v.description(
        "Memory for the resumed sandbox in MiB. Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB.",
      ),
    ),
  ),
  autoPause: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Automatically pauses the sandbox after the timeout'),
      v.metadata({ deprecated: true }),
    ),
  ),
  memory: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
      ),
    ),
  ),
})

export type ResumedSandbox = v.InferOutput<typeof ResumedSandboxSchema>

export const ConnectSandboxSchema = v.object({
  timeout: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
    v.description('Timeout in seconds from the current time after which the sandbox should expire'),
  ),
  memory: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
      ),
    ),
  ),
})

export type ConnectSandbox = v.InferOutput<typeof ConnectSandboxSchema>

export const ConnectSandboxV2Schema = v.object({
  timeout: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      300,
    ),
    v.description('Timeout in seconds from the current time after which the sandbox should expire'),
  ),
  memory: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
      ),
    ),
  ),
  memoryMB: v.optional(
    v.pipe(
      MemoryMBSchema,
      v.description(
        "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
      ),
    ),
  ),
  cpuCount: v.optional(
    v.pipe(
      CPUCountSchema,
      v.description(
        "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
      ),
    ),
  ),
})

export type ConnectSandboxV2 = v.InferOutput<typeof ConnectSandboxV2Schema>

export const SandboxPausedRetentionRequestSchema = v.object({
  pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema,
})

export type SandboxPausedRetentionRequest = v.InferOutput<
  typeof SandboxPausedRetentionRequestSchema
>

export const SandboxTimeoutRequestSchema = v.object({
  timeout: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
    v.description('Timeout in seconds from the current time after which the sandbox should expire'),
  ),
})

export type SandboxTimeoutRequest = v.InferOutput<typeof SandboxTimeoutRequestSchema>

export const SandboxRefreshRequestSchema = v.partial(
  v.object({
    duration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
      v.description('Duration for which the sandbox should be kept alive in seconds'),
    ),
  }),
)

export type SandboxRefreshRequest = v.InferOutput<typeof SandboxRefreshRequestSchema>

export const SandboxSnapshotRequestSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
      ),
    ),
    memory: v.pipe(
      v.boolean(),
      v.description(
        "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
      ),
    ),
  }),
)

export type SandboxSnapshotRequest = v.InferOutput<typeof SandboxSnapshotRequestSchema>

export const SandboxPauseRequestSchema = v.object({
  memory: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
    ),
  ),
  requireHealthyGuest: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
    ),
  ),
})

export type SandboxPauseRequest = v.InferOutput<typeof SandboxPauseRequestSchema>

export const SandboxForkRequestSchema = v.object({
  timeout: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      15,
    ),
    v.description('Time to live for the new forked sandboxes in seconds.'),
  ),
  count: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      1,
    ),
    v.description(
      'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
    ),
  ),
})

export type SandboxForkRequest = v.InferOutput<typeof SandboxForkRequestSchema>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Error code'),
  ),
  error_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Machine-readable semantic error code. Not a closed set; initial values: sandbox_capacity_unavailable, sandbox_placement_timeout, sandbox_no_compatible_node, sandbox_create_failed (a node could not create the sandbox this time; retry), sandbox_create_refused (a node refused the sandbox for a reason no retry changes, such as a vcpu count out of bounds in the stored build; a server error, since no request field reaches that check), internal_server_error, secret_limit_reached, idempotency_request_mismatch, idempotency_in_progress, idempotency_outcome_unknown, sandbox_snapshot_guest_agent_unresponsive (a plain resume of a snapshot taken while the sandbox guest agent was not responding; resume it with memory: false).',
      ),
    ),
  ),
  message: v.pipe(v.string(), v.description('Error')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const SandboxForkResultSchema = v.pipe(
  v.partial(v.object({ sandbox: SandboxSchema, error: ErrorSchema })),
  v.description(
    'Result of one requested fork. Exactly one of sandbox or error is set: sandbox when the fork started successfully, error when it failed to start.',
  ),
)

export type SandboxForkResult = v.InferOutput<typeof SandboxForkResultSchema>

export const TeamMetricSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the metric entry'),
      v.metadata({ deprecated: true }),
    ),
    timestampUnix: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of the metric entry in Unix time (seconds since epoch)'),
    ),
    concurrentSandboxes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of concurrent sandboxes for the team'),
    ),
    sandboxStartRate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Number of sandboxes started per second'),
    ),
  }),
  v.description('Team metric with timestamp'),
)

export type TeamMetric = v.InferOutput<typeof TeamMetricSchema>

export const MaxTeamMetricSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the metric entry'),
      v.metadata({ deprecated: true }),
    ),
    timestampUnix: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of the metric entry in Unix time (seconds since epoch)'),
    ),
    value: v.pipe(
      v.number(),
      v.description('The maximum value of the requested metric in the given interval'),
    ),
  }),
  v.description('Team metric with timestamp'),
)

export type MaxTeamMetric = v.InferOutput<typeof MaxTeamMetricSchema>

export const TeamStatusResponseSchema = v.object({
  isBanned: v.pipe(v.boolean(), v.description('Whether the team is banned')),
  isBlocked: v.pipe(v.boolean(), v.description('Whether the team is blocked')),
  blockedReason: v.pipe(
    v.nullable(v.string()),
    v.description('Why the team is blocked, if a reason was recorded'),
  ),
})

export type TeamStatusResponse = v.InferOutput<typeof TeamStatusResponseSchema>

export const TeamLimitsSchema = v.pipe(
  v.object({
    maxLengthHours: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum sandbox lifetime, in hours'),
    ),
    concurrentSandboxes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum number of sandboxes running at once'),
    ),
    concurrentTemplateBuilds: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum number of template builds running at once'),
    ),
    maxVcpu: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum vCPUs per sandbox'),
    ),
    maxRamMb: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum memory per sandbox, in MiB'),
    ),
    diskMb: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Disk size per sandbox, in MiB'),
    ),
    eventsTtlDays: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of days sandbox events are kept'),
    ),
    defaultFreeDiskSizeMb: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Free disk space a template build gets when it requests none, in MiB'),
    ),
    maxFreeDiskSizeMb: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum free disk space a template build may request, in MiB'),
    ),
    apiTeamRpsList: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Requests per second the team may make to list endpoints'),
    ),
    apiTeamRpsDelete: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Requests per second the team may make to delete endpoints'),
    ),
    maxSecrets: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum number of secrets the team may store'),
    ),
  }),
  v.description("The team's effective resource limits"),
)

export type TeamLimits = v.InferOutput<typeof TeamLimitsSchema>

export const TeamLimitsResponseSchema = v.object({ limits: TeamLimitsSchema })

export type TeamLimitsResponse = v.InferOutput<typeof TeamLimitsResponseSchema>

export const ClusterTeamListItemSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  email: v.string(),
  name: v.optional(v.nullable(v.string())),
  slug: v.optional(v.nullable(v.string())),
  isBanned: v.boolean(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ClusterTeamListItem = v.InferOutput<typeof ClusterTeamListItemSchema>

export const ClusterTeamCountSchema = v.object({
  clusterId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  teamCount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of live teams assigned to the cluster'),
  ),
})

export type ClusterTeamCount = v.InferOutput<typeof ClusterTeamCountSchema>

export const ClusterTeamCountListSchema = v.object({ items: v.array(ClusterTeamCountSchema) })

export type ClusterTeamCountList = v.InferOutput<typeof ClusterTeamCountListSchema>

export const ClusterTeamListResponseSchema = v.object({
  items: v.array(ClusterTeamListItemSchema),
  total: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of teams assigned to the cluster, ignoring limit and offset'),
  ),
})

export type ClusterTeamListResponse = v.InferOutput<typeof ClusterTeamListResponseSchema>

export const AdminSandboxKillResultSchema = v.object({
  killedCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of sandboxes successfully killed'),
  ),
  failedCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of sandboxes that failed to kill'),
  ),
})

export type AdminSandboxKillResult = v.InferOutput<typeof AdminSandboxKillResultSchema>

export const AdminSandboxStateSchema = v.pipe(
  v.picklist(['running', 'paused', 'killed']),
  v.description("State after the sandbox's latest create, resume, pause or kill event"),
)

export type AdminSandboxState = v.InferOutput<typeof AdminSandboxStateSchema>

export const AdminSandboxSchema = v.object({
  sandboxID: v.pipe(v.string(), v.description('Identifier of the sandbox')),
  teamID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the team that owns the sandbox'),
  ),
  state: AdminSandboxStateSchema,
})

export type AdminSandbox = v.InferOutput<typeof AdminSandboxSchema>

export const AdminSandboxBuildStatusGroupSchema = v.pipe(
  v.picklist(['pending', 'in_progress', 'ready', 'failed']),
  v.description(
    'Coarse build state derived from the build status: pending (pending,\nwaiting), in_progress (in_progress, building, snapshotting), ready\n(ready, uploaded, success) or failed (any other status)\n',
  ),
)

export type AdminSandboxBuildStatusGroup = v.InferOutput<typeof AdminSandboxBuildStatusGroupSchema>

export const AdminSandboxBuildSchema = v.pipe(
  v.object({
    buildID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier of the build'),
    ),
    templateID: v.pipe(
      v.string(),
      v.description('Identifier of the snapshot template the build is assigned to'),
    ),
    tag: v.pipe(v.string(), v.description('Tag the build is assigned under')),
    status: v.pipe(
      v.string(),
      v.description('Same value as statusGroup'),
      v.metadata({ deprecated: true }),
    ),
    statusGroup: AdminSandboxBuildStatusGroupSchema,
    clusterNodeID: v.pipe(
      v.nullable(v.string()),
      v.description('Node that produced the build, null when it was not recorded'),
    ),
    assignedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the build was assigned to the template under this tag'),
    ),
    isCurrent: v.pipe(
      v.boolean(),
      v.description(
        "Whether this build is the template's newest ready assignment under\nthe tag, the build a resume uses, regardless of the status filter\n",
      ),
    ),
    restorable: v.pipe(
      v.boolean(),
      v.description(
        'Whether the restore route would accept this build: it is ready,\nassigned under the default tag, not the current build, and its\nsnapshot template is not deleted\n',
      ),
    ),
  }),
  v.description("A build assigned to a sandbox's snapshot template under a tag"),
)

export type AdminSandboxBuild = v.InferOutput<typeof AdminSandboxBuildSchema>

export const AdminSandboxBuildListSchema = v.object({
  items: v.array(AdminSandboxBuildSchema),
  total: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Number of assignments matching the tag and status filter, ignoring limit and offset',
    ),
  ),
  snapshotTemplateID: v.pipe(
    v.nullable(v.string()),
    v.description(
      "Identifier of the template that holds the sandbox's snapshot, null\nwhen the sandbox has no snapshot\n",
    ),
  ),
})

export type AdminSandboxBuildList = v.InferOutput<typeof AdminSandboxBuildListSchema>

export const AdminSandboxBuildRestoreRequestSchema = v.object({
  buildID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
    ),
  ),
})

export type AdminSandboxBuildRestoreRequest = v.InferOutput<
  typeof AdminSandboxBuildRestoreRequestSchema
>

export const AdminSandboxBuildRestoreResultSchema = v.object({
  sandboxID: v.pipe(v.string(), v.description('Identifier of the sandbox')),
  templateID: v.pipe(
    v.string(),
    v.description('Identifier of the snapshot template that received the assignment'),
  ),
  buildID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("Build that is now the template's current default build"),
  ),
  assignedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the new assignment was written'),
  ),
  previousBuildID: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('Build that was current before the restore, null when there was none'),
  ),
})

export type AdminSandboxBuildRestoreResult = v.InferOutput<
  typeof AdminSandboxBuildRestoreResultSchema
>

export const AdminSandboxOverviewTeamSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier of the team'),
    ),
    name: v.pipe(v.nullable(v.string()), v.description('Name of the team')),
    email: v.pipe(v.nullable(v.string()), v.description('Contact email of the team')),
  }),
  v.description('The team the sandbox belongs to'),
)

export type AdminSandboxOverviewTeam = v.InferOutput<typeof AdminSandboxOverviewTeamSchema>

export const AdminSandboxPauseKindSchema = v.pipe(
  v.picklist(['memory', 'filesystem']),
  v.description(
    'What a pause kept: memory is a full snapshot that resumes where the\nsandbox left off, filesystem keeps only the root filesystem and boots\nit again on resume\n',
  ),
)

export type AdminSandboxPauseKind = v.InferOutput<typeof AdminSandboxPauseKindSchema>

export const AdminSandboxLastPauseSchema = v.pipe(
  v.object({
    kind: v.pipe(
      AdminSandboxPauseKindSchema,
      v.description('Kind of snapshot the most recent pause took'),
    ),
    autoPause: v.pipe(
      v.boolean(),
      v.description(
        'Whether the sandbox pauses instead of being killed on timeout, as of the most recent pause',
      ),
    ),
    autoPauseKind: v.pipe(
      AdminSandboxPauseKindSchema,
      v.description('Kind of snapshot an auto-pause takes, as of the most recent pause'),
    ),
  }),
  v.description(
    'The snapshot as the most recent pause left it. A resume can change\nwhether the sandbox auto-pauses without rewriting it, and restoring an\nolder build does not change it.\n',
  ),
)

export type AdminSandboxLastPause = v.InferOutput<typeof AdminSandboxLastPauseSchema>

export const AdminSandboxOverviewBuildSchema = v.pipe(
  v.object({
    buildId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier of the build'),
    ),
    templateId: v.pipe(
      v.string(),
      v.description('Identifier of the snapshot template the build is assigned to'),
    ),
    tag: v.pipe(v.string(), v.description('Tag the build is assigned under')),
    status: v.pipe(
      v.string(),
      v.description('Same value as statusGroup'),
      v.metadata({ deprecated: true }),
    ),
    statusGroup: v.pipe(
      v.nullable(AdminSandboxBuildStatusGroupSchema),
      v.description(
        'Coarse build state, null when the stored group is not one of the known values',
      ),
    ),
    clusterNodeId: v.pipe(
      v.nullable(v.string()),
      v.description('Node that produced the build, null when it was not recorded'),
    ),
    assignedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the build was assigned to the template under the tag'),
    ),
    isCurrent: v.pipe(
      v.boolean(),
      v.description('Always true, the newest assignment is the one the template resolves to'),
    ),
    restorable: v.pipe(
      v.boolean(),
      v.description('Always false, the newest assignment is already current'),
    ),
  }),
  v.description("The newest default-tag build assignment of a sandbox's snapshot template"),
)

export type AdminSandboxOverviewBuild = v.InferOutput<typeof AdminSandboxOverviewBuildSchema>

export const AdminSandboxOverviewSchema = v.pipe(
  v.object({
    sandboxId: v.pipe(v.string(), v.description('Identifier of the sandbox')),
    team: AdminSandboxOverviewTeamSchema,
    snapshotTemplateId: v.pipe(
      v.nullable(v.string()),
      v.description(
        "Template that holds the sandbox's snapshot, null when the sandbox has no snapshot",
      ),
    ),
    lastPause: v.pipe(
      v.nullable(AdminSandboxLastPauseSchema),
      v.description('What the most recent pause recorded, null when the sandbox has no snapshot'),
    ),
    latestBuild: v.pipe(
      v.nullable(AdminSandboxOverviewBuildSchema),
      v.description(
        'Newest default-tag build assignment of the snapshot template, null\nwhen there is no snapshot or no assignment\n',
      ),
    ),
    buildCount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of default-tag build assignments of the snapshot template'),
    ),
  }),
  v.description(
    'Who owns a sandbox and what its snapshot holds, read from the database:\nthe team, the snapshot template and its most recent pause, and the\nnewest default-tag build assignment of that template\n',
  ),
)

export type AdminSandboxOverview = v.InferOutput<typeof AdminSandboxOverviewSchema>

export const AdminTeamRunningSandboxCountsSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  ),
  v.description(
    'Cached live sandbox index count keyed by team ID. Counts may briefly\ninclude sandboxes transitioning out of running; teams without indexed\nsandboxes are omitted.\n',
  ),
)

export type AdminTeamRunningSandboxCounts = v.InferOutput<
  typeof AdminTeamRunningSandboxCountsSchema
>

export const AdminBuildCancelResultSchema = v.object({
  cancelledCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of builds successfully cancelled'),
  ),
  failedCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of builds that failed to cancel'),
  ),
})

export type AdminBuildCancelResult = v.InferOutput<typeof AdminBuildCancelResultSchema>

export const AdminTeamListSortFieldSchema = v.pipe(
  v.picklist(['name', 'email', 'createdAt', 'runningSandboxes']),
  v.description(
    'Column to order by, with newer teams first among equal values. Omit it\nto list the newest teams first.\n',
  ),
)

export type AdminTeamListSortField = v.InferOutput<typeof AdminTeamListSortFieldSchema>

export const AdminTeamListRequestSchema = v.object({
  projectIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Only list these teams. An empty list matches no team; omit it to list every team.',
      ),
    ),
  ),
  search: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A team ID, as a UUID or public project ID, matches that team exactly. Any other text matches a substring of the email, name or slug, ignoring case.',
      ),
    ),
  ),
  hideBanned: v.pipe(v.optional(v.boolean(), false), v.description('Leave out banned teams')),
  hideBlocked: v.pipe(v.optional(v.boolean(), false), v.description('Leave out blocked teams')),
  createdAfter: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Only list teams created at or after this time'),
    ),
  ),
  createdBefore: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Only list teams created at or before this time'),
    ),
  ),
  sortBy: v.optional(AdminTeamListSortFieldSchema),
  sortOrder: v.optional(
    v.pipe(OrderDirectionSchema, v.description('Ignored when `sortBy` is omitted.')),
  ),
  limit: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      50,
    ),
    v.description('Maximum number of teams to return'),
  ),
  offset: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      0,
    ),
    v.description('Number of matching teams to skip'),
  ),
})

export type AdminTeamListRequest = v.InferOutput<typeof AdminTeamListRequestSchema>

export const AdminTeamListItemSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  email: v.string(),
  name: v.string(),
  isBanned: v.boolean(),
  isBlocked: v.boolean(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  memberCount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of users in the team'),
  ),
  runningSandboxCount: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        'Running sandboxes from the same cached snapshot as `GET /admin/sandboxes/running-counts`. Present only when the list is sorted by `runningSandboxes`.',
      ),
    ),
  ),
})

export type AdminTeamListItem = v.InferOutput<typeof AdminTeamListItemSchema>

export const AdminTeamListSchema = v.object({
  items: v.array(AdminTeamListItemSchema),
  total: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of teams matching the filters, ignoring limit and offset'),
  ),
})

export type AdminTeamList = v.InferOutput<typeof AdminTeamListSchema>

export const AdminTeamSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  email: v.string(),
  name: v.string(),
  slug: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  isBlocked: v.boolean(),
  isBanned: v.boolean(),
  blockedReason: v.optional(v.nullable(v.string())),
  sandboxSchedulingLabels: v.array(v.string()),
  clusterId: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  clusterName: v.optional(v.nullable(v.string())),
})

export type AdminTeam = v.InferOutput<typeof AdminTeamSchema>

export const AdminTeamSchedulingLabelsSchema = v.object({
  labels: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
      ),
      v.maxLength(20),
    ),
    v.description("The team's full set of labels. A request's labels replace the current ones."),
  ),
})

export type AdminTeamSchedulingLabels = v.InferOutput<typeof AdminTeamSchedulingLabelsSchema>

export const AdminTeamBanResultSchema = v.pipe(
  v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    sandboxesKilled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Number of the team's sandboxes killed"),
    ),
    sandboxesFailedToKill: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Number of the team's sandboxes that failed to kill"),
    ),
    sandboxKillError: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Set when the kill step failed or ran out of time; the counts cover what it did until then.',
        ),
      ),
    ),
    buildsCancelled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Number of the team's builds cancelled"),
    ),
    buildsFailedToCancel: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Number of the team's builds that failed to cancel"),
    ),
    buildCancelError: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Set when the cancel step failed or ran out of time; the counts cover what it did until then.',
        ),
      ),
    ),
  }),
  v.description(
    "The outcome of banning one team. The ban is stored before the team's\nsandboxes are killed and its builds cancelled, so it holds even when\neither step fails.\n",
  ),
)

export type AdminTeamBanResult = v.InferOutput<typeof AdminTeamBanResultSchema>

export const AdminTeamsBanRequestSchema = v.object({
  teamIDs: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(100),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type AdminTeamsBanRequest = v.InferOutput<typeof AdminTeamsBanRequestSchema>

export const AdminTeamBanFailureSchema = v.object({
  teamID: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  error: v.string(),
})

export type AdminTeamBanFailure = v.InferOutput<typeof AdminTeamBanFailureSchema>

export const AdminTeamsBanResultSchema = v.object({
  banned: v.pipe(
    v.array(AdminTeamBanResultSchema),
    v.description(
      'Teams whose ban is stored, with the outcome of killing their sandboxes and cancelling their builds',
    ),
  ),
  notFound: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('Requested teams that do not exist'),
  ),
  failed: v.pipe(
    v.array(AdminTeamBanFailureSchema),
    v.description(
      'Teams whose ban could not be stored or put into force; retrying repeats every step',
    ),
  ),
})

export type AdminTeamsBanResult = v.InferOutput<typeof AdminTeamsBanResultSchema>

export const AdminTemplateTeamSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the team that owns the template'),
  ),
  name: v.pipe(v.string(), v.description('Name of the team')),
  email: v.pipe(v.string(), v.description('Contact email of the team')),
})

export type AdminTemplateTeam = v.InferOutput<typeof AdminTemplateTeamSchema>

export const AdminTemplateAliasSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the alias'),
  ),
  templateID: v.pipe(v.string(), v.description('Identifier of the template the alias resolves to')),
  alias: v.pipe(v.string(), v.description('The alias')),
  namespace: v.pipe(
    v.nullable(v.string()),
    v.description('Namespace of the alias, or null for an alias that resolves for every team'),
  ),
  isRenamable: v.pipe(
    v.boolean(),
    v.description('Whether building the template under another name replaces the alias'),
  ),
})

export type AdminTemplateAlias = v.InferOutput<typeof AdminTemplateAliasSchema>

export const AdminTemplateAliasesSchema = v.object({
  templateID: v.pipe(v.string(), v.description('Identifier of the template')),
  public: v.pipe(v.boolean(), v.description('Whether the template is public')),
  team: AdminTemplateTeamSchema,
  aliases: v.pipe(
    v.array(AdminTemplateAliasSchema),
    v.description('All aliases of the template, those without a namespace first'),
  ),
})

export type AdminTemplateAliases = v.InferOutput<typeof AdminTemplateAliasesSchema>

export const AdminTemplateAliasResolveRequestSchema = v.object({
  namespace: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Namespace to resolve each name in, next to the alias without a namespace'),
  ),
  names: v.pipe(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.minLength(1),
      v.maxLength(200),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Aliases to resolve, matched exactly'),
  ),
})

export type AdminTemplateAliasResolveRequest = v.InferOutput<
  typeof AdminTemplateAliasResolveRequestSchema
>

export const AdminResolvedTemplateAliasSchema = v.object({
  alias: v.pipe(v.string(), v.description('The alias')),
  namespace: v.pipe(
    v.nullable(v.string()),
    v.description('Namespace of the alias, or null for an alias that resolves for every team'),
  ),
})

export type AdminResolvedTemplateAlias = v.InferOutput<typeof AdminResolvedTemplateAliasSchema>

export const AdminResolvedTemplateSchema = v.object({
  templateID: v.pipe(v.string(), v.description('Identifier of the template that holds the alias')),
  public: v.pipe(v.boolean(), v.description('Whether the template is public')),
  aliases: v.optional(
    v.pipe(
      v.array(AdminResolvedTemplateAliasSchema),
      v.description('Every alias of the template, in any namespace'),
    ),
  ),
})

export type AdminResolvedTemplate = v.InferOutput<typeof AdminResolvedTemplateSchema>

export const AdminTemplateAliasResolutionSchema = v.object({
  name: v.pipe(v.string(), v.description('The name as given')),
  naked: v.pipe(
    v.nullable(AdminResolvedTemplateSchema),
    v.description(
      'The template holding the name as an alias without a namespace, null when none does',
    ),
  ),
  namespaced: v.pipe(
    v.nullable(AdminResolvedTemplateSchema),
    v.description('The template holding the name in the requested namespace, null when none does'),
  ),
})

export type AdminTemplateAliasResolution = v.InferOutput<typeof AdminTemplateAliasResolutionSchema>

export const AdminTemplateAliasResolveResponseSchema = v.object({
  results: v.pipe(
    v.array(AdminTemplateAliasResolutionSchema),
    v.description('One entry per requested name, in request order'),
  ),
})

export type AdminTemplateAliasResolveResponse = v.InferOutput<
  typeof AdminTemplateAliasResolveResponseSchema
>

export const AdminTemplateAliasCreateRequestSchema = v.object({
  templateID: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Identifier of the template the alias resolves to'),
  ),
  alias: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('The alias, without a namespace or tag'),
  ),
})

export type AdminTemplateAliasCreateRequest = v.InferOutput<
  typeof AdminTemplateAliasCreateRequestSchema
>

export const AdminTemplateAliasDeletedSchema = v.object({
  aliasID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the removed alias'),
  ),
  templateID: v.pipe(v.string(), v.description('Identifier of the template the alias resolved to')),
  alias: v.pipe(v.string(), v.description('The removed alias')),
})

export type AdminTemplateAliasDeleted = v.InferOutput<typeof AdminTemplateAliasDeletedSchema>

export const AdminDefaultTemplateSchema = v.object({
  templateID: v.pipe(v.string(), v.description('Identifier of the default template')),
  description: v.pipe(v.nullable(v.string()), v.description('Description of the default template')),
})

export type AdminDefaultTemplate = v.InferOutput<typeof AdminDefaultTemplateSchema>

export const AdminDefaultTemplateCreateRequestSchema = v.object({
  templateID: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Identifier of the template to make a default template'),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
      v.description('Description of the default template; blank is stored as none'),
    ),
  ),
})

export type AdminDefaultTemplateCreateRequest = v.InferOutput<
  typeof AdminDefaultTemplateCreateRequestSchema
>

export const AdminDefaultTemplateUpdateRequestSchema = v.object({
  description: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
    v.description('New description of the default template; null or blank clears it'),
  ),
})

export type AdminDefaultTemplateUpdateRequest = v.InferOutput<
  typeof AdminDefaultTemplateUpdateRequestSchema
>

export const TemplateBuildStatusSchema = v.pipe(
  v.picklist(['building', 'waiting', 'ready', 'error']),
  v.description('Status of the template build'),
)

export type TemplateBuildStatus = v.InferOutput<typeof TemplateBuildStatusSchema>

export const TemplateBuildSchema = v.object({
  buildID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the build'),
  ),
  status: TemplateBuildStatusSchema,
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the build was created'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the build was last updated'),
  ),
  finishedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the build was finished'),
    ),
  ),
  cpuCount: CPUCountSchema,
  maxCpuCount: v.optional(
    v.pipe(
      CPUCountSchema,
      v.description('Maximum CPU count for resizable templates; absent for fixed-size templates.'),
    ),
  ),
  memoryMB: v.pipe(
    MemoryMBSchema,
    v.description(
      "Memory in MiB a sandbox created from this build starts with: the build's memory, or for a snapshot of a grown sandbox the size it was taken at. A create that names no memoryMB starts at this size.",
    ),
  ),
  maxMemoryMB: v.optional(
    v.pipe(
      MemoryMBSchema,
      v.description(
        "Memory the template's sandboxes can grow to, in MiB; absent for templates whose memory cannot grow.",
      ),
    ),
  ),
  diskSizeMB: v.optional(DiskSizeMBSchema),
  envdVersion: v.optional(EnvdVersionSchema),
})

export type TemplateBuild = v.InferOutput<typeof TemplateBuildSchema>

export const AdminTemplateLookupSchema = v.object({
  templateID: v.pipe(v.string(), v.description('Identifier of the template')),
  team: AdminTemplateTeamSchema,
  names: v.pipe(
    v.array(v.string()),
    v.description('Names of the template (namespace/alias format when namespaced)'),
  ),
  aliases: v.pipe(
    v.array(AdminTemplateAliasSchema),
    v.description(
      "The template's aliases, those without a namespace first, then by namespace and alias\n",
    ),
  ),
  public: v.pipe(v.boolean(), v.description('Whether the template is public')),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the template was created'),
  ),
  lastSpawnedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Time when the template was last used'),
  ),
  spawnCount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of times the template was used'),
  ),
  isSnapshot: v.pipe(v.boolean(), v.description('Whether the template is a snapshot of a sandbox')),
  snapshotSandboxID: v.pipe(
    v.nullable(v.string()),
    v.description('The sandbox a snapshot template was taken from'),
  ),
  matchedBuildID: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('The build the query matched, when it was a build ID'),
  ),
  builds: v.pipe(
    v.array(TemplateBuildSchema),
    v.description("The template's newest builds of any tag and status, newest first, at most 100"),
  ),
})

export type AdminTemplateLookup = v.InferOutput<typeof AdminTemplateLookupSchema>

export const VolumeTokenSchema = v.object({ token: v.string() })

export type VolumeToken = v.InferOutput<typeof VolumeTokenSchema>

export const TemplateSchema = v.object({
  templateID: v.pipe(v.string(), v.description('Identifier of the template')),
  buildID: v.pipe(
    v.string(),
    v.description('Identifier of the last successful build for given template'),
  ),
  cpuCount: CPUCountSchema,
  maxCpuCount: v.optional(
    v.pipe(
      CPUCountSchema,
      v.description('Maximum CPU count for resizable templates; absent for fixed-size templates.'),
    ),
  ),
  memoryMB: v.pipe(
    MemoryMBSchema,
    v.description(
      "Memory in MiB a sandbox created from this template starts with: the build's memory, or for a snapshot template of a grown sandbox the size it was taken at. A create that names no memoryMB starts at this size.",
    ),
  ),
  maxMemoryMB: v.optional(
    v.pipe(
      MemoryMBSchema,
      v.description(
        "Memory the template's sandboxes can grow to, in MiB; absent for templates whose memory cannot grow.",
      ),
    ),
  ),
  diskSizeMB: DiskSizeMBSchema,
  public: v.pipe(
    v.boolean(),
    v.description('Whether the template is public or only accessible by the team'),
  ),
  aliases: v.pipe(
    v.array(v.string()),
    v.description('Aliases of the template'),
    v.metadata({ deprecated: true }),
  ),
  names: v.pipe(
    v.array(v.string()),
    v.description('Names of the template (namespace/alias format when namespaced)'),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the template was created'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the template was last updated'),
  ),
  createdBy: v.nullable(TeamUserSchema),
  lastSpawnedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Time when the template was last used'),
  ),
  spawnCount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of times the template was used'),
  ),
  buildCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Number of times the template was built'),
  ),
  envdVersion: EnvdVersionSchema,
  buildStatus: TemplateBuildStatusSchema,
  isDefault: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Whether the template is one of the platform's default templates. A default template owned by another team carries zero or null usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`).\n",
      ),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.description('Description of the template'))),
})

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateSearchResponseSchema = v.object({
  data: v.array(TemplateSchema),
  nextCursor: v.pipe(
    v.nullable(v.string()),
    v.description('Cursor of the next page, or null on the last page'),
  ),
})

export type TemplateSearchResponse = v.InferOutput<typeof TemplateSearchResponseSchema>

export const BuildStatusSchema = v.pipe(
  v.picklist(['building', 'failed', 'success']),
  v.description('Build status as the builds list reports it.'),
)

export type BuildStatus = v.InferOutput<typeof BuildStatusSchema>

export const ListedBuildSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the build.'),
  ),
  template: v.pipe(
    v.string(),
    v.description('Template alias when present, otherwise template ID.'),
  ),
  templateId: v.pipe(v.string(), v.description('Identifier of the template.')),
  status: BuildStatusSchema,
  statusMessage: v.pipe(
    v.nullable(v.string()),
    v.description('Failure message when status is `failed`, otherwise `null`.'),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Build creation timestamp in RFC3339 format.'),
  ),
  finishedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Build completion timestamp in RFC3339 format, if finished.'),
  ),
  cpuCount: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('CPU cores configured for the build.'),
  ),
  memoryMB: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Memory in MiB configured for the build.'),
  ),
  diskSizeMB: v.pipe(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    v.description('Disk size in MiB configured for the build, if recorded.'),
  ),
  envdVersion: v.pipe(
    v.nullable(v.string()),
    v.description('envd version the build was created with, if recorded.'),
  ),
})

export type ListedBuild = v.InferOutput<typeof ListedBuildSchema>

export const BuildsListResponseSchema = v.object({
  data: v.array(ListedBuildSchema),
  nextCursor: v.pipe(
    v.nullable(v.string()),
    v.description('Cursor to pass to the next list request, or `null` if there is no next page.'),
  ),
})

export type BuildsListResponse = v.InferOutput<typeof BuildsListResponseSchema>

export const BuildStatusItemSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the build.'),
  ),
  status: BuildStatusSchema,
  finishedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Build completion timestamp in RFC3339 format, if finished.'),
  ),
  statusMessage: v.pipe(
    v.nullable(v.string()),
    v.description('Failure message when status is `failed`, otherwise `null`.'),
  ),
})

export type BuildStatusItem = v.InferOutput<typeof BuildStatusItemSchema>

export const BuildsStatusesResponseSchema = v.object({
  buildStatuses: v.pipe(v.array(BuildStatusItemSchema), v.description('List of build statuses')),
})

export type BuildsStatusesResponse = v.InferOutput<typeof BuildsStatusesResponseSchema>

export const BuildInfoSchema = v.object({
  names: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Template names related to this build, if available.'),
    ),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Build creation timestamp in RFC3339 format.'),
  ),
  finishedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Build completion timestamp in RFC3339 format, if finished.'),
  ),
  status: BuildStatusSchema,
  statusMessage: v.pipe(
    v.nullable(v.string()),
    v.description('Failure message when status is `failed`, otherwise `null`.'),
  ),
})

export type BuildInfo = v.InferOutput<typeof BuildInfoSchema>

export const TemplateRequestResponseV3Schema = v.object({
  templateID: v.pipe(v.string(), v.description('Identifier of the template')),
  buildID: v.pipe(
    v.string(),
    v.description('Identifier of the last successful build for given template'),
  ),
  public: v.pipe(
    v.boolean(),
    v.description('Whether the template is public or only accessible by the team'),
  ),
  names: v.pipe(v.array(v.string()), v.description('Names of the template')),
  tags: v.pipe(v.array(v.string()), v.description('Tags assigned to the template build')),
  aliases: v.pipe(
    v.array(v.string()),
    v.description('Aliases of the template'),
    v.metadata({ deprecated: true }),
  ),
})

export type TemplateRequestResponseV3 = v.InferOutput<typeof TemplateRequestResponseV3Schema>

export const TemplateBuildWithTagsSchema = v.intersect([
  TemplateBuildSchema,
  v.object({
    tags: v.pipe(
      v.array(v.string()),
      v.description(
        'Tags of the template that point at this build. A tag points at the latest ready build it was assigned to, the build a sandbox created with that tag starts from.',
      ),
    ),
  }),
])

export type TemplateBuildWithTags = v.InferOutput<typeof TemplateBuildWithTagsSchema>

export const TemplateV2Schema = v.pipe(
  v.object({
    templateID: v.pipe(v.string(), v.description('Identifier of the template')),
    names: v.pipe(
      v.array(v.string()),
      v.description('Names of the template (namespace/alias format when namespaced)'),
    ),
    public: v.pipe(
      v.boolean(),
      v.description('Whether the template is public or only accessible by the team'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the template was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the template was last updated'),
    ),
    createdBy: v.nullable(TeamUserSchema),
    lastSpawnedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Time when the template was last used'),
    ),
    spawnCount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of times the template was used'),
    ),
    buildCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of times the template was built'),
    ),
    isDefault: v.pipe(
      v.boolean(),
      v.description("Whether the template is one of the platform's default templates"),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description of the template'))),
    buildStatus: TemplateBuildStatusSchema,
    defaultBuild: v.optional(TemplateBuildSchema),
  }),
  v.description(
    'A template with its default build. `defaultBuild` is the build a sandbox created without a tag starts from, the latest ready build tagged default; it is absent until such a build is ready. `buildStatus` is the status of the latest build tagged default in any state: it is `building` while a rebuild runs, although sandboxes still start from the default build.\n',
  ),
)

export type TemplateV2 = v.InferOutput<typeof TemplateV2Schema>

export const TemplateWithBuildsSchema = v.intersect([
  TemplateSchema,
  v.object({
    builds: v.pipe(v.array(TemplateBuildSchema), v.description('List of builds for the template')),
  }),
])

export type TemplateWithBuilds = v.InferOutput<typeof TemplateWithBuildsSchema>

export const TemplateAliasResponseSchema = v.object({
  templateID: v.pipe(v.string(), v.description('Identifier of the template')),
  public: v.pipe(
    v.boolean(),
    v.description('Whether the template is public or only accessible by the team'),
  ),
})

export type TemplateAliasResponse = v.InferOutput<typeof TemplateAliasResponseSchema>

export const TemplateStepSchema = v.pipe(
  v.object({
    type: v.pipe(v.string(), v.description('Type of the step')),
    args: v.pipe(v.optional(v.array(v.string()), []), v.description('Arguments for the step')),
    filesHash: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/)),
        v.description('Hash of the files used in the step (lowercase hex SHA-256)'),
      ),
    ),
    force: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the step should be forced to run regardless of the cache'),
    ),
  }),
  v.description('Step in the template build process'),
)

export type TemplateStep = v.InferOutput<typeof TemplateStepSchema>

export const TemplateBuildRequestV3Schema = v.partial(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description(
        'Name of the template. Can include a tag with colon separator (e.g. "my-template" or "my-template:v1"). If tag is included, it will be treated as if the tag was provided in the tags array.',
      ),
    ),
    tags: v.pipe(v.array(v.string()), v.description('Tags to assign to the template build')),
    alias: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Alias of the template. Deprecated, use name instead.'),
      v.metadata({ deprecated: true }),
    ),
    teamID: v.pipe(
      v.string(),
      v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
      v.metadata({ deprecated: true }),
    ),
    cpuCount: CPUCountSchema,
    maxCpuCount: v.pipe(
      CPUCountSchema,
      v.description(
        "Maximum CPU count the template's sandboxes can be resized to; makes the template resizable. Must be at least cpuCount.",
      ),
    ),
    memoryMB: MemoryMBSchema,
    maxMemoryMB: v.pipe(
      MemoryMBSchema,
      v.description(
        "Memory the template's sandboxes can grow to, in MiB. memoryMB is what they boot with; the rest is added when a sandbox asks for it. Must be at least memoryMB, and the difference a multiple of 128 MiB.",
      ),
    ),
    minFreeDiskMb: MinFreeDiskMbSchema,
  }),
)

export type TemplateBuildRequestV3 = v.InferOutput<typeof TemplateBuildRequestV3Schema>

export const AWSRegistrySchema = v.object({
  type: v.pipe(v.literal('aws'), v.description('Type of registry authentication')),
  awsAccessKeyId: v.pipe(v.string(), v.description('AWS Access Key ID for ECR authentication')),
  awsSecretAccessKey: v.pipe(
    v.string(),
    v.description('AWS Secret Access Key for ECR authentication'),
  ),
  awsRegion: v.pipe(v.string(), v.description('AWS Region where the ECR registry is located')),
})

export type AWSRegistry = v.InferOutput<typeof AWSRegistrySchema>

export const GCPRegistrySchema = v.object({
  type: v.pipe(v.literal('gcp'), v.description('Type of registry authentication')),
  serviceAccountJson: v.pipe(
    v.string(),
    v.description('Service Account JSON for GCP authentication'),
  ),
})

export type GCPRegistry = v.InferOutput<typeof GCPRegistrySchema>

export const GeneralRegistrySchema = v.object({
  type: v.pipe(v.literal('registry'), v.description('Type of registry authentication')),
  username: v.pipe(v.string(), v.description('Username to use for the registry')),
  password: v.pipe(v.string(), v.description('Password to use for the registry')),
})

export type GeneralRegistry = v.InferOutput<typeof GeneralRegistrySchema>

export const FromImageRegistrySchema = v.union([
  v.intersect([AWSRegistrySchema, v.object({ type: v.literal('aws') })]),
  v.intersect([GCPRegistrySchema, v.object({ type: v.literal('gcp') })]),
  v.intersect([GeneralRegistrySchema, v.object({ type: v.literal('registry') })]),
])

export type FromImageRegistry = v.InferOutput<typeof FromImageRegistrySchema>

export const TemplateBuildStartV2Schema = v.pipe(
  v.object({
    fromImage: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Image to use as a base for the template build'),
      ),
    ),
    fromTemplate: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Template to use as a base for the template build'),
      ),
    ),
    fromImageRegistry: v.optional(FromImageRegistrySchema),
    force: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the whole build should be forced to run regardless of the cache'),
    ),
    steps: v.pipe(
      v.optional(v.array(TemplateStepSchema), []),
      v.description('List of steps to execute in the template build'),
    ),
    startCmd: v.optional(
      v.pipe(v.string(), v.description('Start command to execute in the template after the build')),
    ),
    readyCmd: v.optional(
      v.pipe(
        v.string(),
        v.description('Ready check command to execute in the template after the build'),
      ),
    ),
  }),
  v.description('Exactly one of fromImage or fromTemplate must be given and non-empty.'),
)

export type TemplateBuildStartV2 = v.InferOutput<typeof TemplateBuildStartV2Schema>

export const TemplateBuildFileUploadSchema = v.object({
  present: v.pipe(v.boolean(), v.description('Whether the file is already present in the cache')),
  url: v.optional(v.pipe(v.string(), v.description('Url where the file should be uploaded to'))),
  headers: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('Request headers that must be sent with the upload request'),
    ),
  ),
})

export type TemplateBuildFileUpload = v.InferOutput<typeof TemplateBuildFileUploadSchema>

export const BuildLogEntrySchema = v.object({
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp of the log entry'),
  ),
  message: v.pipe(v.string(), v.description('Log message content')),
  level: LogLevelSchema,
  step: v.optional(
    v.pipe(v.string(), v.description('Step in the build process related to the log entry')),
  ),
})

export type BuildLogEntry = v.InferOutput<typeof BuildLogEntrySchema>

export const BuildStatusReasonSchema = v.object({
  message: v.pipe(
    v.string(),
    v.description('Message with the status reason, currently reporting only for error status'),
  ),
  step: v.optional(v.pipe(v.string(), v.description('Step that failed'))),
  logEntries: v.pipe(
    v.optional(v.array(BuildLogEntrySchema), []),
    v.description('Log entries related to the status reason'),
  ),
})

export type BuildStatusReason = v.InferOutput<typeof BuildStatusReasonSchema>

export const TemplateBuildInfoSchema = v.object({
  logs: v.pipe(
    v.optional(v.array(v.string()), []),
    v.description('Build logs (always empty since the V1 build path was removed, use logEntries)'),
    v.metadata({ deprecated: true }),
  ),
  logEntries: v.pipe(
    v.optional(v.array(BuildLogEntrySchema), []),
    v.description('Build logs structured'),
  ),
  templateID: v.pipe(v.string(), v.description('Identifier of the template')),
  buildID: v.pipe(v.string(), v.description('Identifier of the build')),
  status: TemplateBuildStatusSchema,
  reason: v.optional(BuildStatusReasonSchema),
})

export type TemplateBuildInfo = v.InferOutput<typeof TemplateBuildInfoSchema>

export const TemplateBuildLogsResponseSchema = v.object({
  logs: v.pipe(
    v.optional(v.array(BuildLogEntrySchema), []),
    v.description('Build logs structured'),
  ),
})

export type TemplateBuildLogsResponse = v.InferOutput<typeof TemplateBuildLogsResponseSchema>

export const LogsDirectionSchema = v.pipe(
  v.picklist(['forward', 'backward']),
  v.description('Direction of the logs that should be returned'),
)

export type LogsDirection = v.InferOutput<typeof LogsDirectionSchema>

export const LogsSourceSchema = v.pipe(
  v.picklist(['temporary', 'persistent']),
  v.description('Source of the logs that should be returned'),
)

export type LogsSource = v.InferOutput<typeof LogsSourceSchema>

export const NodeStatusSchema = v.pipe(
  v.picklist([
    'ready',
    'draining',
    'connecting',
    'unhealthy',
    'standby',
    'shutting_down',
    'not_ready',
  ]),
  v.description(
    'Status of the node.\n- standby: the node refuses new sandboxes and keeps serving the ones it holds; it can return to ready.\n- not_ready: the node is starting and cannot take new work yet. It becomes ready by itself and cannot be set through the API.\n',
  ),
)

export type NodeStatus = v.InferOutput<typeof NodeStatusSchema>

export const NodeStatusChangeSchema = v.object({
  clusterID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier of the cluster'),
    ),
  ),
  status: NodeStatusSchema,
  owner: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('Owner of a standby override; required to release a standby that carries one'),
    ),
  ),
  force: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Apply the status and owner regardless of the recorded owner'),
    ),
  ),
})

export type NodeStatusChange = v.InferOutput<typeof NodeStatusChangeSchema>

export const DiskMetricsSchema = v.object({
  mountPoint: v.pipe(v.string(), v.description('Mount point of the disk')),
  device: v.pipe(v.string(), v.description('Device name')),
  filesystemType: v.pipe(v.string(), v.description('Filesystem type (e.g., ext4, xfs)')),
  usedBytes: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description('Used space in bytes'),
  ),
  totalBytes: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description('Total space in bytes'),
  ),
})

export type DiskMetrics = v.InferOutput<typeof DiskMetricsSchema>

export const NodeMetricsSchema = v.pipe(
  v.object({
    allocatedCPU: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of allocated CPU cores'),
    ),
    cpuPercent: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Node CPU usage percentage'),
    ),
    cpuCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Total number of CPU cores on the node'),
    ),
    allocatedMemoryBytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Amount of allocated memory in bytes'),
    ),
    memoryUsedBytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Node memory used in bytes'),
    ),
    memoryTotalBytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Total node memory in bytes'),
    ),
    hugePagesTotal: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Total number of preallocated hugepages on the node'),
    ),
    hugePagesUsed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Number of hugepages in use (total - free)'),
    ),
    hugePagesReserved: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Number of reserved hugepages (committed but not yet faulted)'),
    ),
    hugePageSizeBytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Size of a single hugepage in bytes'),
    ),
    disks: v.pipe(
      v.array(DiskMetricsSchema),
      v.description('Detailed metrics for each disk/mount point'),
    ),
  }),
  v.description('Node metrics'),
)

export type NodeMetrics = v.InferOutput<typeof NodeMetricsSchema>

export const MachineInfoSchema = v.object({
  cpuFamily: v.pipe(v.string(), v.description('CPU family of the node')),
  cpuModel: v.pipe(v.string(), v.description('CPU model of the node')),
  cpuModelName: v.pipe(v.string(), v.description('CPU model name of the node')),
  cpuArchitecture: v.pipe(v.string(), v.description('CPU architecture of the node')),
})

export type MachineInfo = v.InferOutput<typeof MachineInfoSchema>

export const NodeSchema = v.object({
  version: v.pipe(v.string(), v.description('Version of the orchestrator')),
  commit: v.pipe(v.string(), v.description('Commit of the orchestrator')),
  id: v.pipe(v.string(), v.description('Identifier of the node')),
  serviceInstanceID: v.pipe(v.string(), v.description('Service instance identifier of the node')),
  clusterID: v.pipe(v.string(), v.description('Identifier of the cluster')),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the node status was last changed'),
  ),
  statusOwner: v.optional(
    v.pipe(v.string(), v.description('Owner recorded by the current standby override')),
  ),
  capabilities: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Capabilities of the orchestrator build, for example park-owner'),
    ),
  ),
  sandboxCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
    v.description('Number of sandboxes running on the node'),
  ),
  maxSandboxes: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
    ),
  ),
  outstandingWork: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    v.description(
      'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    ),
  ),
  metrics: NodeMetricsSchema,
  createSuccesses: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description('Number of sandbox create successes'),
  ),
  createFails: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description('Number of sandbox create fails'),
  ),
  sandboxStartingCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of starting Sandboxes'),
  ),
})

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeSandboxSchema = v.object({
  teamID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the team'),
  ),
  sandboxID: v.pipe(v.string(), v.description('Identifier of the sandbox')),
  executionID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the running execution'),
  ),
  lifecycleHoldUntil: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Deadline of the operation holding the sandbox's lifecycle, absent when it is not held",
      ),
    ),
  ),
  networkMode: v.pipe(
    v.string(),
    v.description('Network the execution runs on, legacy, egress-router or full-router'),
  ),
  volumesAttached: v.pipe(
    v.boolean(),
    v.description('Whether the sandbox runs with managed volumes attached'),
  ),
})

export type NodeSandbox = v.InferOutput<typeof NodeSandboxSchema>

export const NodeSandboxesSchema = v.pipe(
  v.object({
    nodeID: v.pipe(v.string(), v.description('Identifier of the node')),
    observedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("Time the node's sandboxes were read"),
    ),
    items: v.array(NodeSandboxSchema),
  }),
  v.description(
    "The sandboxes the API confirms are running on a node, as the node and the API's records agree on them when read. A guest the node runs for an execution the API records elsewhere, or does not record, is left out.",
  ),
)

export type NodeSandboxes = v.InferOutput<typeof NodeSandboxesSchema>

export const NodeDetailSchema = v.object({
  clusterID: v.pipe(v.string(), v.description('Identifier of the cluster')),
  version: v.pipe(v.string(), v.description('Version of the orchestrator')),
  commit: v.pipe(v.string(), v.description('Commit of the orchestrator')),
  id: v.pipe(v.string(), v.description('Identifier of the node')),
  serviceInstanceID: v.pipe(v.string(), v.description('Service instance identifier of the node')),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the node status was last changed'),
  ),
  statusOwner: v.optional(
    v.pipe(v.string(), v.description('Owner recorded by the current standby override')),
  ),
  capabilities: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Capabilities of the orchestrator build, for example park-owner'),
    ),
  ),
  sandboxCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
    v.description('Number of sandboxes running on the node'),
  ),
  maxSandboxes: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
    ),
  ),
  outstandingWork: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    v.description(
      'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    ),
  ),
  metrics: NodeMetricsSchema,
  createSuccesses: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description('Number of sandbox create successes'),
  ),
  createFails: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description('Number of sandbox create fails'),
  ),
})

export type NodeDetail = v.InferOutput<typeof NodeDetailSchema>

export const IdentifierMaskingDetailsSchema = v.object({
  prefix: v.pipe(v.string(), v.description('Prefix that identifies the token or key type')),
  valueLength: v.pipe(v.pipe(v.number(), v.integer()), v.description('Length of the token or key')),
  maskedValuePrefix: v.pipe(
    v.string(),
    v.description('Prefix used in masked version of the token or key'),
  ),
  maskedValueSuffix: v.pipe(
    v.string(),
    v.description('Suffix used in masked version of the token or key'),
  ),
})

export type IdentifierMaskingDetails = v.InferOutput<typeof IdentifierMaskingDetailsSchema>

export const TeamAPIKeySchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the API key'),
  ),
  name: v.pipe(v.string(), v.description('Name of the API key')),
  mask: IdentifierMaskingDetailsSchema,
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp of API key creation'),
  ),
  createdBy: v.optional(v.nullable(TeamUserSchema)),
  lastUsed: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last time this API key was used'),
    ),
  ),
})

export type TeamAPIKey = v.InferOutput<typeof TeamAPIKeySchema>

export const CreatedTeamAPIKeySchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the API key'),
  ),
  key: v.pipe(v.string(), v.description('Raw value of the API key')),
  mask: IdentifierMaskingDetailsSchema,
  name: v.pipe(v.string(), v.description('Name of the API key')),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp of API key creation'),
  ),
  createdBy: v.optional(v.nullable(TeamUserSchema)),
  lastUsed: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last time this API key was used'),
    ),
  ),
})

export type CreatedTeamAPIKey = v.InferOutput<typeof CreatedTeamAPIKeySchema>

export const NewTeamAPIKeySchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the API key')),
})

export type NewTeamAPIKey = v.InferOutput<typeof NewTeamAPIKeySchema>

export const UpdateTeamAPIKeySchema = v.object({
  name: v.pipe(v.string(), v.description('New name for the API key')),
})

export type UpdateTeamAPIKey = v.InferOutput<typeof UpdateTeamAPIKeySchema>

export const AssignedTemplateTagsSchema = v.object({
  tags: v.pipe(v.array(v.string()), v.description('Assigned tags of the template')),
  buildID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the build associated with these tags'),
  ),
})

export type AssignedTemplateTags = v.InferOutput<typeof AssignedTemplateTagsSchema>

export const TemplateTagSchema = v.object({
  tag: v.pipe(v.string(), v.description('The tag name')),
  buildID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the build associated with this tag'),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the tag was assigned'),
  ),
})

export type TemplateTag = v.InferOutput<typeof TemplateTagSchema>

export const TemplateTagAssignmentSchema = v.object({
  assignmentId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the tag assignment event.'),
  ),
  buildId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Identifier of the assigned build.'),
  ),
  assignedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the tag was assigned to the build.'),
  ),
  buildCreatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the assigned build was created.'),
  ),
  buildFinishedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Time when the assigned build finished.'),
  ),
})

export type TemplateTagAssignment = v.InferOutput<typeof TemplateTagAssignmentSchema>

export const TemplateTagGroupSchema = v.object({
  tag: v.pipe(v.string(), v.description('Template tag name.')),
  assignments: v.pipe(
    v.array(TemplateTagAssignmentSchema),
    v.description('Ready assignment events for this tag, sorted latest first.'),
  ),
  hasMore: v.pipe(
    v.boolean(),
    v.description(
      'Whether more ready assignment events exist beyond the requested assignment limit.',
    ),
  ),
})

export type TemplateTagGroup = v.InferOutput<typeof TemplateTagGroupSchema>

export const TemplateTagGroupsResponseSchema = v.object({
  tags: v.array(TemplateTagGroupSchema),
  nextCursor: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Cursor to pass as `tagsCursor` for the next page, or `null` if there is no next page.',
    ),
  ),
})

export type TemplateTagGroupsResponse = v.InferOutput<typeof TemplateTagGroupsResponseSchema>

export const TemplateTagsCountResponseSchema = v.object({
  total: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Total distinct ready tags for the template.'),
  ),
})

export type TemplateTagsCountResponse = v.InferOutput<typeof TemplateTagsCountResponseSchema>

export const TemplateTagExistsResponseSchema = v.object({
  exists: v.pipe(
    v.boolean(),
    v.description('Whether the template tag has at least one ready assignment.'),
  ),
  normalizedTag: v.pipe(v.string(), v.description('Normalized template tag name.')),
})

export type TemplateTagExistsResponse = v.InferOutput<typeof TemplateTagExistsResponseSchema>

export const TemplateTagAssignmentsResponseSchema = v.object({
  data: v.pipe(
    v.array(TemplateTagAssignmentSchema),
    v.description('Ready assignment events for the tag, sorted latest first.'),
  ),
  nextCursor: v.pipe(
    v.nullable(v.string()),
    v.description('Cursor to pass to the next list request, or `null` if there is no next page.'),
  ),
})

export type TemplateTagAssignmentsResponse = v.InferOutput<
  typeof TemplateTagAssignmentsResponseSchema
>

export const AssignTemplateTagsRequestSchema = v.object({
  target: v.pipe(v.string(), v.description('Target template in "name:tag" format')),
  tags: v.pipe(v.array(v.string()), v.description('Tags to assign to the template')),
})

export type AssignTemplateTagsRequest = v.InferOutput<typeof AssignTemplateTagsRequestSchema>

export const DeleteTemplateTagsRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the template')),
  tags: v.pipe(v.array(v.string()), v.description('Tags to delete')),
})

export type DeleteTemplateTagsRequest = v.InferOutput<typeof DeleteTemplateTagsRequestSchema>

export const VolumeSchema = v.object({
  volumeID: v.pipe(v.string(), v.description('ID of the volume')),
  name: v.pipe(v.string(), v.description('Name of the volume')),
})

export type Volume = v.InferOutput<typeof VolumeSchema>

export const VolumeAndTokenSchema = v.object({
  volumeID: v.pipe(v.string(), v.description('ID of the volume')),
  name: v.pipe(v.string(), v.description('Name of the volume')),
  token: v.pipe(v.string(), v.description('Auth token to use for interacting with volume content')),
  domain: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Domain to use as the destination for volume content requests,\nreplacing the default `api.<E2B_DOMAIN>`. Only returned when the\nteam is connected to a custom (BYOC) cluster; absent otherwise, in\nwhich case the default domain is used.\n',
      ),
    ),
  ),
})

export type VolumeAndToken = v.InferOutput<typeof VolumeAndTokenSchema>

export const NewVolumeSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/)),
    v.description('Name of the volume'),
  ),
})

export type NewVolume = v.InferOutput<typeof NewVolumeSchema>

export const SecretMetadataSchema = v.pipe(
  v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1024))),
  v.description(
    "Customer metadata of the secret. Always present, empty when unset. At most 32 entries; keys are limited to 128 bytes, values to 1024 bytes, and a secret's metadata to 8192 bytes in total.\n",
  ),
)

export type SecretMetadata = v.InferOutput<typeof SecretMetadataSchema>

export const SecretSchema = v.pipe(
  v.object({
    secretID: v.pipe(v.string(), v.description('Identifier of the secret')),
    name: v.pipe(v.string(), v.description('Name of the secret, unique within the project')),
    currentVersion: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Version served to readers that do not name one'),
    ),
    metadata: SecretMetadataSchema,
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the secret was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the secret was last updated'),
    ),
  }),
  v.description('Metadata of a secret. It never carries the secret value.'),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const NewSecretSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description(
      'Name of the secret, unique within the project. Names are lower-cased before storage and returned in that canonical form; the sec_ prefix is reserved for secret identifiers.\n',
    ),
  ),
  value: v.pipe(
    v.string(),
    v.description(
      "Runtime marker stored as the secret's first version. The runtime resolves it to a value at sandbox egress.",
    ),
  ),
  metadata: v.optional(SecretMetadataSchema),
})

export type NewSecret = v.InferOutput<typeof NewSecretSchema>

export const SecretUpdateSchema = v.object({
  value: v.pipe(
    v.string(),
    v.description(
      "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
    ),
  ),
  metadata: v.optional(SecretMetadataSchema),
})

export type SecretUpdate = v.InferOutput<typeof SecretUpdateSchema>

export const SandboxEventSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Event unique identifier'),
    ),
    version: v.pipe(v.string(), v.description('Event structure version')),
    type: v.pipe(v.string(), v.description('Event name')),
    eventCategory: v.optional(
      v.pipe(
        v.string(),
        v.description("Category of the event (e.g., 'lifecycle', 'process', etc.)"),
        v.metadata({ deprecated: true }),
      ),
    ),
    eventLabel: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Label for the specific event type (e.g., 'sandbox_started', 'process_oom', etc.)",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    eventData: v.optional(
      v.pipe(
        v.nullable(v.object({})),
        v.description('Optional JSON data associated with the event'),
      ),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the event'),
    ),
    sandboxId: v.pipe(v.string(), v.description('Unique identifier for the sandbox')),
    sandboxExecutionId: v.pipe(
      v.string(),
      v.description('Unique identifier for the sandbox execution'),
    ),
    sandboxTemplateId: v.pipe(
      v.string(),
      v.description('Unique identifier for the sandbox template'),
    ),
    sandboxBuildId: v.pipe(v.string(), v.description('Unique identifier for the sandbox build')),
    sandboxTeamId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Team identifier associated with the sandbox'),
    ),
  }),
  v.description('Sandbox event'),
)

export type SandboxEvent = v.InferOutput<typeof SandboxEventSchema>

export const WebhookCreateSchema = v.pipe(
  v.object({
    name: v.string(),
    url: v.pipe(v.string(), v.url()),
    events: v.array(v.string()),
    enabled: v.optional(v.boolean(), true),
    signatureSecret: v.pipe(v.string(), v.description('Secret used to sign the webhook payloads')),
  }),
  v.description('Configuration for registering new webhooks'),
)

export type WebhookCreate = v.InferOutput<typeof WebhookCreateSchema>

export const WebhookCreationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Webhook unique identifier')),
    name: v.pipe(v.string(), v.description('Webhook user friendly name')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the template was created'),
    ),
    teamId: v.pipe(v.string(), v.description('Unique identifier for the team')),
    url: v.pipe(v.string(), v.url()),
    enabled: v.boolean(),
    events: v.array(v.string()),
  }),
  v.description('Webhook creation response'),
)

export type WebhookCreation = v.InferOutput<typeof WebhookCreationSchema>

export const WebhookDetailSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Webhook unique identifier')),
    teamId: v.pipe(v.string(), v.description('Unique identifier for the team')),
    name: v.pipe(v.string(), v.description('Webhook user friendly name')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the template was created'),
    ),
    url: v.pipe(v.string(), v.url()),
    enabled: v.boolean(),
    events: v.array(v.string()),
  }),
  v.description('Webhook detail response'),
)

export type WebhookDetail = v.InferOutput<typeof WebhookDetailSchema>

export const WebhookConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.boolean(),
      name: v.pipe(v.string(), v.description('Webhook user friendly name')),
      url: v.pipe(v.string(), v.url()),
      events: v.array(v.string()),
      signatureSecret: v.pipe(
        v.string(),
        v.description('Secret used to sign the webhook payloads'),
      ),
    }),
  ),
  v.description('Configuration for updating existing webhooks'),
)

export type WebhookConfiguration = v.InferOutput<typeof WebhookConfigurationSchema>

export const WebhookDeliverySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Delivery attempt identifier'),
    ),
    teamId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Team identifier'),
    ),
    webhookId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Webhook configuration identifier'),
    ),
    eventId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Sandbox event identifier'),
    ),
    sandboxId: v.pipe(v.string(), v.description('Sandbox identifier')),
    eventType: v.pipe(v.string(), v.description('Sandbox event type')),
    status: v.pipe(v.picklist(['success', 'failed']), v.description('Delivery attempt status')),
    durationMs: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Delivery request duration in milliseconds'),
    ),
    requestBody: v.pipe(v.string(), v.description('Serialized webhook request body')),
    requestHeaders: v.pipe(
      v.string(),
      v.description('JSON-encoded request headers with sensitive values redacted'),
    ),
    requestUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL attempted for this delivery'),
    ),
    responseBody: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Truncated response body, if a response was received'),
      ),
    ),
    responseHeaders: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('JSON-encoded response headers, if a response was received'),
      ),
    ),
    responseHttpStatusCode: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('HTTP response status code, if a response was received'),
      ),
    ),
    errorClass: v.pipe(
      v.nullable(
        v.picklist([
          'http_error',
          'dns_error',
          'timeout',
          'transport_error',
          'request_error',
          'signature_error',
          'canceled',
        ]),
      ),
      v.description('Machine-readable non-HTTP or HTTP failure class'),
    ),
    errorMessage: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Error message for failures without a useful response body'),
      ),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the delivery attempt started'),
    ),
  }),
  v.description('Webhook delivery attempt'),
)

export type WebhookDelivery = v.InferOutput<typeof WebhookDeliverySchema>

export const WebhookDeliveryDurationStatsSchema = v.pipe(
  v.object({ minimum: v.number(), average: v.number(), maximum: v.number() }),
  v.description('Webhook delivery duration statistics in milliseconds'),
)

export type WebhookDeliveryDurationStats = v.InferOutput<typeof WebhookDeliveryDurationStatsSchema>

export const WebhookDeliveryStatsBucketSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    failed: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    durationMs: WebhookDeliveryDurationStatsSchema,
  }),
  v.description('Webhook delivery stats for a time bucket'),
)

export type WebhookDeliveryStatsBucket = v.InferOutput<typeof WebhookDeliveryStatsBucketSchema>

export const WebhookDeliveryStatsSchema = v.pipe(
  v.object({
    buckets: v.array(WebhookDeliveryStatsBucketSchema),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    failed: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    durationMs: WebhookDeliveryDurationStatsSchema,
  }),
  v.description('Webhook delivery aggregate stats'),
)

export type WebhookDeliveryStats = v.InferOutput<typeof WebhookDeliveryStatsSchema>

export const WebhookDeliveryGroupSchema = v.pipe(
  v.object({
    eventId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    eventType: v.string(),
    sandboxId: v.string(),
    attempts: v.array(WebhookDeliverySchema),
  }),
  v.description('Webhook delivery attempts grouped by sandbox event'),
)

export type WebhookDeliveryGroup = v.InferOutput<typeof WebhookDeliveryGroupSchema>

export const WebhookDeliveriesListPayloadSchema = v.pipe(
  v.object({
    data: v.array(WebhookDeliveryGroupSchema),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('Cursor to pass to the next list request, or null when there is no next page.'),
    ),
  }),
  v.description('Paginated webhook delivery attempts grouped by event'),
)

export type WebhookDeliveriesListPayload = v.InferOutput<typeof WebhookDeliveriesListPayloadSchema>

export const ManagementClusterProjectsSchema = v.object({
  project_ids: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type ManagementClusterProjects = v.InferOutput<typeof ManagementClusterProjectsSchema>

export const SandboxSettingsSchema = v.partial(
  v.object({
    defaultAllowPublicTraffic: v.pipe(
      v.boolean(),
      v.description(
        'Whether new sandboxes without an explicit network.allowPublicTraffic accept traffic without a traffic access token. Omission uses the public default. Existing sandboxes, resumes and forks keep their settings.',
      ),
    ),
    defaultExposeLocalhostPorts: v.pipe(
      v.boolean(),
      v.description(
        'Whether new sandboxes without an explicit network.exposeLocalhostPorts make services listening only on loopback reachable through sandbox URLs. Omission exposes them. Existing sandboxes, resumes and forks keep their settings.',
      ),
    ),
  }),
)

export type SandboxSettings = v.InferOutput<typeof SandboxSettingsSchema>

export const ProjectSettingsSchema = v.pipe(
  v.object({ sandboxSettings: SandboxSettingsSchema }),
  v.description("The project's stored settings. PUT replaces the complete document."),
)

export type ProjectSettings = v.InferOutput<typeof ProjectSettingsSchema>

export const ManagementProjectSettingsRequestSchema = v.object({
  revision: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
    v.description(
      'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    ),
  ),
  settings: ProjectSettingsSchema,
})

export type ManagementProjectSettingsRequest = v.InferOutput<
  typeof ManagementProjectSettingsRequestSchema
>

export const ManagementProjectUpsertRequestSchema = v.pipe(
  v.object({
    cluster_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
        ),
      ),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    slug: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
      v.description(
        'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
      ),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Contact address recorded on the project.'),
    ),
  }),
  v.description(
    "The properties of a project this side stores. Name, slug and email are synchronized on every accepted push. The cluster is fixed at creation.\n\nA project's tier is not among them, and this side assigns none. Limits arrive separately and in full through managementUpsertProjectLimits.",
  ),
)

export type ManagementProjectUpsertRequest = v.InferOutput<
  typeof ManagementProjectUpsertRequestSchema
>

export const ManagementProjectSchema = v.intersect([
  ManagementProjectUpsertRequestSchema,
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
])

export type ManagementProject = v.InferOutput<typeof ManagementProjectSchema>

export const ManagementProjectMemberIdentitySchema = v.object({
  issuer: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  subject: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
})

export type ManagementProjectMemberIdentity = v.InferOutput<
  typeof ManagementProjectMemberIdentitySchema
>

export const ManagementProjectMemberApplyRequestSchema = v.object({
  revision: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(1n),
  ),
  present: v.boolean(),
  is_default: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
    ),
  ),
  role: v.optional(
    v.pipe(
      v.picklist(['owner', 'member', 'viewer']),
      v.description(
        "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
      ),
    ),
  ),
  identities: v.optional(v.pipe(v.array(ManagementProjectMemberIdentitySchema), v.maxLength(16))),
})

export type ManagementProjectMemberApplyRequest = v.InferOutput<
  typeof ManagementProjectMemberApplyRequestSchema
>

export const ManagementDecidedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'When the caller decided this revision, in RFC 3339. Stored with the revision and used to measure how long the decision took to apply here. Omit it when the caller does not know; the delivery is then counted as origin unknown rather than as zero lag.',
  ),
)

export type ManagementDecidedAt = v.InferOutput<typeof ManagementDecidedAtSchema>

export const ManagementProjectBlockRequestSchema = v.pipe(
  v.object({
    revision: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description(
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
      ),
    ),
    blocked: v.pipe(v.boolean(), v.description('Whether the project is refused billable work.')),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description('Reason included in blocked-request errors. Cleared when blocked is false.'),
      ),
    ),
    decided_at: v.optional(ManagementDecidedAtSchema),
  }),
  v.description(
    'Desired project block state. A newer revision replaces the state, including any intervening manual block or unblock.',
  ),
)

export type ManagementProjectBlockRequest = v.InferOutput<
  typeof ManagementProjectBlockRequestSchema
>

export const ManagementProjectBanRequestSchema = v.pipe(
  v.object({
    revision: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description(
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
      ),
    ),
    banned: v.pipe(v.boolean(), v.description('Whether the project is refused at authentication.')),
    decided_at: v.optional(ManagementDecidedAtSchema),
  }),
  v.description(
    'Desired project ban state. A newer revision replaces the state, including any intervening manual ban or unban.',
  ),
)

export type ManagementProjectBanRequest = v.InferOutput<typeof ManagementProjectBanRequestSchema>

export const ManagementProjectLimitsSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.description(
    "A project's effective limits, already resolved by the caller. Every field is absolute: this side stores what it is given and performs no arithmetic of its own.\n\nThe minimums below are the contract for what a limit may be, at least as strict as the CHECK constraints on default_limits. project_limits stores the same values under looser constraints on purpose — it is a push target, and a floor that only rejects the impossible keeps a future decision about what is allowed a change to this schema rather than a migration.\n\n`max_disk_size_mb` and `max_free_disk_size_mb` are one ceiling under two names, and either name alone carries it. A caller that sends both must send them equal; a caller that sends neither is refused. Sending both is what a caller does while receivers older than the second name are still running.",
  ),
)

export type ManagementProjectLimits = v.InferOutput<typeof ManagementProjectLimitsSchema>

export const ClusterIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const RigIDParamsSchema = v.string()
export const TemplateIDParamsSchema = v.string()
export const BuildIDParamsSchema = v.string()
export const SandboxIDParamsSchema = v.string()
export const TeamIDParamsSchema = v.string()
export const NodeIDParamsSchema = v.string()
export const ApiKeyIDParamsSchema = v.string()
export const AliasIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const SnapshotIDParamsSchema = v.pipe(
  v.string(),
  v.description('Identifier of the snapshot (template ID)'),
)
export const TagParamsSchema = v.pipe(v.string(), v.description('Tag name'))
export const TagQueryParamsSchema = v.pipe(v.string(), v.minCodePoints(1))
export const TagAssignmentLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(25),
    ),
    '6',
  ),
  v.metadata({ default: 6 }),
)
export const TagGroupsLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
    '25',
  ),
  v.metadata({ default: 25 }),
)
export const TagGroupsCursorParamsSchema = v.string()
export const TagGroupsSearchParamsSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9._-]*$/),
  v.maxCodePoints(64),
)
export const TagGroupsSortParamsSchema = v.optional(
  v.picklist(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']),
  'latest_desc',
)
export const TagAssignmentsLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
    '50',
  ),
  v.metadata({ default: 50 }),
)
export const TagAssignmentsCursorParamsSchema = v.string()
export const PaginationLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const PaginationNextTokenParamsSchema = v.string()
export const TemplatesSearchParamsSchema = v.pipe(v.string(), v.maxCodePoints(256))
export const TemplatesSortParamsSchema = v.optional(
  v.picklist(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc']),
  'created_at_desc',
)
export const TemplatesPublicParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const TemplatesCursorParamsSchema = v.string()
export const TemplatesLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
    '50',
  ),
  v.metadata({ default: 50 }),
)
export const BuildIDOrTemplateParamsSchema = v.string()
export const BuildStatusesParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(BuildStatusSchema),
)
export const TemplateBuildStatusesParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(TemplateBuildStatusSchema),
  v.check((input) => new Set(input).size === input.length),
)
export const TemplateBuildTagsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
  v.maxLength(100),
)
export const BuildsCursorParamsSchema = v.string()
export const BuildsLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
    '50',
  ),
  v.metadata({ default: 50 }),
)
export const BuildIDsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  v.maxLength(100),
)
export const VolumeIDParamsSchema = v.string()
export const SecretIDParamsSchema = v.pipe(
  v.string(),
  v.description('Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n'),
)
export const WebhookIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const IdempotencyKeyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export const ShouldRetryHeaderSchema = v.boolean()
export const XNextTokenHeaderSchema = v.string()
export const XTotalRunningHeaderSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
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
      schema: v.pipe(v.number(), v.integer(), v.minValue(0)),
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
  param: v.object({ teamID: v.string() }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
        ),
      ),
    }),
  ),
  response: v.array(TeamMetricSchema),
})

export const getTeamsTeamIDMetricsMaxHandler = defineHandler({
  param: v.object({ teamID: v.string() }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
        ),
      ),
    ),
    metric: v.picklist(['concurrent_sandboxes', 'sandbox_start_rate']),
  }),
  response: MaxTeamMetricSchema,
})

export const getUnstableTeamsTeamIDStatusHandler = defineHandler({
  param: v.object({ teamID: v.string() }),
  response: TeamStatusResponseSchema,
})

export const getUnstableTeamsTeamIDLimitsHandler = defineHandler({
  param: v.object({ teamID: v.string() }),
  response: TeamLimitsResponseSchema,
})

export const getUnstableSandboxesSandboxIDRecordHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  response: SandboxRecordSchema,
})

export const getUnstableTemplatesSearchHandler = defineHandler({
  query: v.object({
    search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
    sort: v.optional(
      v.picklist(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc']),
      'created_at_desc',
    ),
    public: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: TemplateSearchResponseSchema,
})

export const getUnstableBuildsHandler = defineHandler({
  query: v.object({
    build_id_or_template: v.optional(v.string()),
    statuses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BuildStatusSchema),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: BuildsListResponseSchema,
})

export const getUnstableBuildsStatusesHandler = defineHandler({
  query: v.object({
    build_ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.maxLength(100),
    ),
  }),
  response: BuildsStatusesResponseSchema,
})

export const getUnstableBuildsBuildIDHandler = defineHandler({
  param: v.object({ buildID: v.string() }),
  response: BuildInfoSchema,
})

export const getUnstableAdminSandboxesSandboxIDOverviewHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  response: AdminSandboxOverviewSchema,
})

export const getUnstableAdminSandboxesSandboxIDBuildsHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  query: v.object({
    statusGroup: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AdminSandboxBuildStatusGroupSchema),
      ),
    ),
    tag: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'default'),
    order: v.optional(OrderDirectionSchema),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: AdminSandboxBuildListSchema,
})

export const postUnstableAdminSandboxesSandboxIDBuildsRestoreHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: AdminSandboxBuildRestoreRequestSchema,
  response: AdminSandboxBuildRestoreResultSchema,
})

export const getUnstableManagementTelemetryNamesHandler = defineHandler({
  response: TelemetryNamesSchema,
})

export const deleteUnstableManagementClustersClusterIDHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteUnstableManagementClustersClusterIDRegistrationHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getUnstableManagementClustersClusterIDProjectsHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ManagementClusterProjectsSchema,
})

export const putUnstableManagementClustersClusterIDDeletionHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getUnstableManagementClustersClusterIDDestroyReadinessHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const putUnstableManagementProjectsProjectIDHandler = defineHandler({
  param: v.object({
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ManagementProjectUpsertRequestSchema,
  response: ManagementProjectSchema,
})

export const deleteUnstableManagementProjectsProjectIDHandler = defineHandler({
  param: v.object({
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const putUnstableManagementProjectsProjectIDMembersUserIDHandler = defineHandler({
  param: v.object({
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ManagementProjectMemberApplyRequestSchema,
})

export const putUnstableManagementProjectsProjectIDLimitsHandler = defineHandler({
  param: v.object({
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ManagementProjectLimitsSchema,
})

export const putUnstableManagementProjectsProjectIDSettingsHandler = defineHandler({
  param: v.object({
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ManagementProjectSettingsRequestSchema,
})

export const putUnstableManagementProjectsProjectIDBlockHandler = defineHandler({
  param: v.object({
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ManagementProjectBlockRequestSchema,
})

export const putUnstableManagementProjectsProjectIDBanHandler = defineHandler({
  param: v.object({
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ManagementProjectBanRequestSchema,
})

export const postUnstableAdminTeamsQueryHandler = defineHandler({
  json: AdminTeamListRequestSchema,
  response: AdminTeamListSchema,
})

export const postUnstableAdminTeamsBansHandler = defineHandler({
  json: AdminTeamsBanRequestSchema,
  response: AdminTeamsBanResultSchema,
})

export const getUnstableAdminTeamsTeamIDHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AdminTeamSchema,
})

export const putUnstableAdminTeamsTeamIDSchedulingLabelsHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: AdminTeamSchedulingLabelsSchema,
  response: AdminTeamSchedulingLabelsSchema,
})

export const putUnstableAdminTeamsTeamIDBanHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AdminTeamBanResultSchema,
})

export const deleteUnstableAdminTeamsTeamIDBanHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getUnstableAdminClustersTeamCountsHandler = defineHandler({
  response: ClusterTeamCountListSchema,
})

export const getUnstableAdminClustersClusterIDTeamsHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    sortBy: v.optional(v.picklist(['createdAt', 'name']), 'createdAt'),
    sortOrder: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: ClusterTeamListResponseSchema,
})

export const getUnstableAdminTemplatesAliasesHandler = defineHandler({
  query: v.object({
    search: v.pipe(v.string(), v.minCodePoints(1)),
    nextToken: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(AdminTemplateAliasesSchema),
})

export const postUnstableAdminTemplatesAliasesHandler = defineHandler({
  json: AdminTemplateAliasCreateRequestSchema,
  response: AdminTemplateAliasSchema,
})

export const postUnstableAdminTemplatesAliasesResolveHandler = defineHandler({
  json: AdminTemplateAliasResolveRequestSchema,
  response: AdminTemplateAliasResolveResponseSchema,
})

export const deleteUnstableAdminTemplatesAliasesAliasIDHandler = defineHandler({
  param: v.object({
    aliasID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AdminTemplateAliasDeletedSchema,
})

export const postUnstableAdminTemplatesDefaultsHandler = defineHandler({
  json: AdminDefaultTemplateCreateRequestSchema,
  response: AdminDefaultTemplateSchema,
})

export const deleteUnstableAdminTemplatesDefaultsTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
})

export const patchUnstableAdminTemplatesDefaultsTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  json: AdminDefaultTemplateUpdateRequestSchema,
  response: AdminDefaultTemplateSchema,
})

export const getUnstableAdminTemplatesLookupHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.minCodePoints(1)) }),
  response: AdminTemplateLookupSchema,
})

export const getSandboxesHandler = defineHandler({
  query: v.partial(v.object({ metadata: v.string() })),
  response: v.array(ListedSandboxSchema),
})

export const postSandboxesHandler = defineHandler({
  json: NewSandboxSchema,
  response: SandboxSchema,
})

export const getSandboxesMetricsHandler = defineHandler({
  query: v.object({
    sandbox_ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  response: SandboxesWithMetricsSchema,
})

export const getSandboxesSandboxIDLogsHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: SandboxLogsSchema,
})

export const getSandboxesSandboxIDHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  response: SandboxDetailSchema,
})

export const deleteSandboxesSandboxIDHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
})

export const getSandboxesSandboxIDMetricsHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
        ),
      ),
    }),
  ),
  response: v.array(SandboxMetricSchema),
})

export const postSandboxesSandboxIDPauseHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: SandboxPauseRequestSchema,
})

export const postSandboxesSandboxIDResumeHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: ResumedSandboxSchema,
  response: SandboxSchema,
})

export const postSandboxesSandboxIDForkHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: SandboxForkRequestSchema,
  response: v.array(SandboxForkResultSchema),
})

export const postSandboxesSandboxIDConnectHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: ConnectSandboxSchema,
  response: SandboxSchema,
})

export const postSandboxesSandboxIDTimeoutHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: SandboxTimeoutRequestSchema,
})

export const putSandboxesSandboxIDPausedRetentionHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: SandboxPausedRetentionRequestSchema,
})

export const putSandboxesSandboxIDNetworkHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: SandboxNetworkUpdateConfigSchema,
})

export const postSandboxesSandboxIDRefreshesHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: SandboxRefreshRequestSchema,
})

export const postSandboxesSandboxIDSnapshotsHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.regex(/^[a-z0-9-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  ),
  json: SandboxSnapshotRequestSchema,
  response: SnapshotInfoSchema,
})

export const getV2SandboxesHandler = defineHandler({
  query: v.object({
    metadata: v.optional(v.string()),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SandboxStateSchema),
      ),
    ),
    order: v.optional(OrderDirectionSchema),
    startedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    template: v.optional(v.string()),
    nextToken: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(ListedSandboxSchema),
})

export const postV2SandboxesHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.regex(/^[a-z0-9-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  ),
  json: NewSandboxV2Schema,
  response: SandboxSchema,
})

export const getV2SandboxesSandboxIDLogsHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  query: v.object({
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(1000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    direction: v.optional(LogsDirectionSchema),
    level: v.optional(LogLevelSchema),
    search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
  }),
  response: SandboxLogsV2ResponseSchema,
})

export const postV2SandboxesSandboxIDConnectHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  json: ConnectSandboxV2Schema,
  response: SandboxSchema,
})

export const getV2TemplatesHandler = defineHandler({
  query: v.object({
    teamID: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
      ),
    ),
    nextToken: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(TemplateSchema),
})

export const postV2TemplatesTemplateIDBuildsBuildIDHandler = defineHandler({
  param: v.object({ templateID: v.string(), buildID: v.string() }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.regex(/^[a-z0-9-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  ),
  json: TemplateBuildStartV2Schema,
})

export const getV2TemplatesTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  response: TemplateV2Schema,
})

export const patchV2TemplatesTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  json: TemplateUpdateRequestSchema,
  response: TemplateUpdateResponseSchema,
})

export const getSnapshotsHandler = defineHandler({
  query: v.object({
    sandboxID: v.optional(
      v.pipe(v.string(), v.description('Filter snapshots by source sandbox ID')),
    ),
    name: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    nextToken: v.optional(v.string()),
  }),
  response: v.array(SnapshotInfoSchema),
})

export const postV3TemplatesHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.regex(/^[a-z0-9-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  ),
  json: TemplateBuildRequestV3Schema,
  response: TemplateRequestResponseV3Schema,
})

export const getTemplatesTemplateIDFilesHashHandler = defineHandler({
  param: v.object({
    templateID: v.string(),
    hash: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/)),
      v.description('Hash of the files (lowercase hex SHA-256)'),
    ),
  }),
  response: TemplateBuildFileUploadSchema,
})

export const getTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
      ),
    }),
  ),
  response: v.array(TemplateSchema),
})

export const getTemplatesTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  query: v.object({
    nextToken: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: TemplateWithBuildsSchema,
})

export const deleteTemplatesTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
})

export const patchTemplatesTemplateIDHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  json: TemplateUpdateRequestSchema,
})

export const getTemplatesTemplateIDBuildsHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  query: v.object({
    nextToken: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    statuses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TemplateBuildStatusSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(100),
      ),
    ),
  }),
  response: v.array(TemplateBuildWithTagsSchema),
})

export const getTemplatesTemplateIDBuildsBuildIDStatusHandler = defineHandler({
  param: v.object({ templateID: v.string(), buildID: v.string() }),
  query: v.object({
    logsOffset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    level: v.optional(LogLevelSchema),
  }),
  response: TemplateBuildInfoSchema,
})

export const getTemplatesTemplateIDBuildsBuildIDLogsHandler = defineHandler({
  param: v.object({ templateID: v.string(), buildID: v.string() }),
  query: v.object({
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    direction: v.optional(LogsDirectionSchema),
    level: v.optional(LogLevelSchema),
    source: v.optional(LogsSourceSchema),
  }),
  response: TemplateBuildLogsResponseSchema,
})

export const postTemplatesTagsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.regex(/^[a-z0-9-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  ),
  json: AssignTemplateTagsRequestSchema,
  response: AssignedTemplateTagsSchema,
})

export const deleteTemplatesTagsHandler = defineHandler({ json: DeleteTemplateTagsRequestSchema })

export const getTemplatesTemplateIDTagsHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  response: v.array(TemplateTagSchema),
})

export const getTemplatesTemplateIDTagsGroupsHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  query: v.object({
    assignmentLimit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(25),
        ),
        '6',
      ),
      v.metadata({ default: 6 }),
    ),
    tagsLimit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    tagsCursor: v.optional(v.string()),
    search: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9._-]*$/), v.maxCodePoints(64))),
    sort: v.optional(
      v.picklist(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']),
      'latest_desc',
    ),
  }),
  response: TemplateTagGroupsResponseSchema,
})

export const getTemplatesTemplateIDTagsCountHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  response: TemplateTagsCountResponseSchema,
})

export const getTemplatesTemplateIDTagsExistsHandler = defineHandler({
  param: v.object({ templateID: v.string() }),
  query: v.object({ tag: v.pipe(v.string(), v.minCodePoints(1)) }),
  response: TemplateTagExistsResponseSchema,
})

export const getTemplatesTemplateIDTagsTagAssignmentsHandler = defineHandler({
  param: v.object({ templateID: v.string(), tag: v.pipe(v.string(), v.description('Tag name')) }),
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: TemplateTagAssignmentsResponseSchema,
})

export const getTemplatesAliasesAliasHandler = defineHandler({
  param: v.object({ alias: v.pipe(v.string(), v.description('Template alias')) }),
  response: TemplateAliasResponseSchema,
})

export const getDefaultTemplatesHandler = defineHandler({ response: v.array(TemplateSchema) })

export const getNodesHandler = defineHandler({
  query: v.partial(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(NodeSchema),
})

export const getNodesNodeIDHandler = defineHandler({
  param: v.object({ nodeID: v.string() }),
  query: v.partial(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: NodeDetailSchema,
})

export const postNodesNodeIDHandler = defineHandler({
  param: v.object({ nodeID: v.string() }),
  json: NodeStatusChangeSchema,
})

export const getNodesNodeIDSandboxesHandler = defineHandler({
  param: v.object({ nodeID: v.string() }),
  query: v.partial(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: NodeSandboxesSchema,
})

export const postAdminTeamsTeamIDSandboxesKillHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AdminSandboxKillResultSchema,
})

export const getAdminSandboxesRunningCountsHandler = defineHandler({
  response: AdminTeamRunningSandboxCountsSchema,
})

export const getAdminSandboxesSandboxIDHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  response: AdminSandboxSchema,
})

export const postAdminTeamsTeamIDBuildsCancelHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AdminBuildCancelResultSchema,
})

export const getAdminTeamsTeamIDApiKeysHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(TeamAPIKeySchema),
})

export const postAdminTeamsTeamIDApiKeysHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: NewTeamAPIKeySchema,
  response: CreatedTeamAPIKeySchema,
})

export const deleteAdminTeamsTeamIDApiKeysApiKeyIDHandler = defineHandler({
  param: v.object({
    teamID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    apiKeyID: v.string(),
  }),
})

export const getApiKeysHandler = defineHandler({ response: v.array(TeamAPIKeySchema) })

export const postApiKeysHandler = defineHandler({
  json: NewTeamAPIKeySchema,
  response: CreatedTeamAPIKeySchema,
})

export const deleteApiKeysApiKeyIDHandler = defineHandler({
  param: v.object({ apiKeyID: v.string() }),
})

export const patchApiKeysApiKeyIDHandler = defineHandler({
  param: v.object({ apiKeyID: v.string() }),
  json: UpdateTeamAPIKeySchema,
})

export const getVolumesHandler = defineHandler({ response: v.array(VolumeSchema) })

export const postVolumesHandler = defineHandler({
  json: NewVolumeSchema,
  response: VolumeAndTokenSchema,
})

export const getVolumesVolumeIDHandler = defineHandler({
  param: v.object({ volumeID: v.string() }),
  response: VolumeAndTokenSchema,
})

export const deleteVolumesVolumeIDHandler = defineHandler({
  param: v.object({ volumeID: v.string() }),
})

export const getSecretsHandler = defineHandler({
  query: v.object({
    nextToken: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: v.array(SecretSchema),
})

export const postSecretsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.regex(/^[a-z0-9-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  ),
  json: NewSecretSchema,
  response: SecretSchema,
})

export const getSecretsSecretIDHandler = defineHandler({
  param: v.object({
    secretID: v.pipe(
      v.string(),
      v.description('Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n'),
    ),
  }),
  response: SecretSchema,
})

export const postSecretsSecretIDHandler = defineHandler({
  param: v.object({
    secretID: v.pipe(
      v.string(),
      v.description('Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n'),
    ),
  }),
  json: SecretUpdateSchema,
  response: SecretSchema,
})

export const deleteSecretsSecretIDHandler = defineHandler({
  param: v.object({
    secretID: v.pipe(
      v.string(),
      v.description('Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n'),
    ),
  }),
})

export const getClustersClusterIDRigsHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(RigSchema),
})

export const putClustersClusterIDRigsRigIDCapacityHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    rigID: v.string(),
  }),
  json: RigCapacityChangeSchema,
})

export const deleteClustersClusterIDRigsInstancesInstanceIDHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    instanceID: v.string(),
  }),
  query: v.object({
    decrementDesired: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const getClustersClusterIDRigsRigIDInstancesHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    rigID: v.string(),
  }),
  response: v.array(RigInstanceSchema),
})

export const getClustersClusterIDRigsRigIDErrorsHandler = defineHandler({
  param: v.object({
    clusterID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    rigID: v.string(),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(RigErrorSchema),
})

export const getEventsSandboxesSandboxIDHandler = defineHandler({
  param: v.object({ sandboxID: v.string() }),
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    orderAsc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.array(SandboxEventSchema),
})

export const getEventsSandboxesHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    orderAsc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.array(SandboxEventSchema),
})

export const getEventsWebhooksHandler = defineHandler({ response: v.array(WebhookDetailSchema) })

export const postEventsWebhooksHandler = defineHandler({
  json: WebhookCreateSchema,
  response: WebhookCreationSchema,
})

export const getEventsWebhooksWebhookIDHandler = defineHandler({
  param: v.object({
    webhookID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WebhookDetailSchema,
})

export const deleteEventsWebhooksWebhookIDHandler = defineHandler({
  param: v.object({
    webhookID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchEventsWebhooksWebhookIDHandler = defineHandler({
  param: v.object({
    webhookID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: WebhookConfigurationSchema,
  response: WebhookDetailSchema,
})

export const getEventsWebhooksWebhookIDDeliveriesHandler = defineHandler({
  param: v.object({
    webhookID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    orderAsc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    deliveryStatus: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['success', 'failed'])),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: WebhookDeliveriesListPayloadSchema,
})

export const getEventsWebhooksWebhookIDStatsHandler = defineHandler({
  param: v.object({
    webhookID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: WebhookDeliveryStatsSchema,
})
