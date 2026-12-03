import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TelemetryTeamNameSchema = z.object({
  name: z.string(),
  clusterId: z.uuid().exactOptional(),
})

export type TelemetryTeamName = z.infer<typeof TelemetryTeamNameSchema>

export const TelemetryClusterNameSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  clientId: z.string().exactOptional(),
})

export type TelemetryClusterName = z.infer<typeof TelemetryClusterNameSchema>

export const TelemetryNamesSchema = z.object({
  teams: z.record(z.string(), TelemetryTeamNameSchema),
  clusters: z.array(TelemetryClusterNameSchema),
})

export type TelemetryNames = z.infer<typeof TelemetryNamesSchema>

export const RigSchema = z
  .object({
    id: z.string().meta({ description: 'Rig identifier (e.g. "default")' }),
    provider: z.string().meta({ description: 'Cloud provider backing the rig ("aws" or "gcp")' }),
    resourceID: z
      .string()
      .meta({
        description:
          'Canonical cloud resource ID of the scaling group backing the rig (ARN on AWS, self-link on GCP)',
      }),
    capacityDesired: z.int32().meta({ description: 'Desired number of instances in the rig' }),
    capacityMin: z
      .int32()
      .meta({
        description:
          "Minimum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
      })
      .exactOptional(),
    capacityMax: z
      .int32()
      .meta({
        description:
          "Maximum capacity enforced on the rig's scaling group. Omitted when nothing enforces bounds (GCP MIG without an active autoscaler).\n",
      })
      .exactOptional(),
    capacityCurrent: z
      .int32()
      .meta({ description: 'Number of instances currently attached to the rig' }),
  })
  .meta({ description: 'An orchestrator node pool backed by one cloud scaling group' })

export type Rig = z.infer<typeof RigSchema>

export const RigCapacityChangeSchema = z
  .object({
    desired: z
      .int32()
      .min(0)
      .meta({ description: 'Absolute desired number of instances in the rig' }),
  })
  .meta({ description: "Desired capacity to set on the rig's scaling group" })

export type RigCapacityChange = z.infer<typeof RigCapacityChangeSchema>

export const RigInstanceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Provider instance ID (EC2 instance ID on AWS, instance name on GCP), also the node ID the orchestrator reports',
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the provider created the instance. Omitted while the instance is transitioning.',
      })
      .exactOptional(),
    transitioning: z
      .boolean()
      .meta({
        description:
          'The provider is creating, deleting, recreating or otherwise mutating the instance',
      }),
    terminating: z
      .boolean()
      .meta({
        description:
          'The instance is on its way out of the group and can never become healthy again',
      }),
  })
  .meta({ description: "An instance attached to a rig's scaling group" })

export type RigInstance = z.infer<typeof RigInstanceSchema>

export const RigErrorSchema = z
  .object({
    timestamp: z.iso.datetime({ offset: true }).meta({ description: 'When the error occurred' }),
    code: z
      .string()
      .meta({
        description: 'Provider-specific error code (e.g. ZONE_RESOURCE_POOL_EXHAUSTED, Failed)',
      }),
    message: z.string().meta({ description: 'Human-readable error message' }),
    instance: z
      .string()
      .meta({ description: 'Instance the error relates to, if any' })
      .exactOptional(),
    action: z
      .string()
      .meta({ description: 'Action being performed when the error occurred (e.g. CREATING)' })
      .exactOptional(),
  })
  .meta({
    description:
      "Scaling error on the rig's scaling group, e.g. a failed instance creation due to resource exhaustion\n",
  })

export type RigError = z.infer<typeof RigErrorSchema>

export const TeamUserSchema = z.object({
  id: z.uuid().meta({ description: 'Identifier of the user' }),
  email: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: 'Email of the user', deprecated: true }),
})

export type TeamUser = z.infer<typeof TeamUserSchema>

export const TemplateUpdateRequestSchema = z.object({
  public: z
    .boolean()
    .meta({ description: 'Whether the template is public or only accessible by the team' })
    .exactOptional(),
})

export type TemplateUpdateRequest = z.infer<typeof TemplateUpdateRequestSchema>

export const TemplateUpdateResponseSchema = z.object({
  names: z
    .array(z.string())
    .meta({ description: 'Names of the template (namespace/alias format when namespaced)' }),
})

export type TemplateUpdateResponse = z.infer<typeof TemplateUpdateResponseSchema>

export const CPUCountSchema = z.int32().min(1).meta({ description: 'CPU cores for the sandbox' })

export type CPUCount = z.infer<typeof CPUCountSchema>

export const MemoryMBSchema = z
  .int32()
  .min(128)
  .meta({ description: 'Memory for the sandbox in MiB' })

export type MemoryMB = z.infer<typeof MemoryMBSchema>

export const DiskSizeMBSchema = z
  .int32()
  .min(0)
  .meta({ description: 'Disk size for the sandbox in MiB' })

export type DiskSizeMB = z.infer<typeof DiskSizeMBSchema>

export const MinFreeDiskMbSchema = z
  .int32()
  .min(0)
  .meta({
    description:
      "Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum.",
  })

export type MinFreeDiskMb = z.infer<typeof MinFreeDiskMbSchema>

export const EnvdVersionSchema = z
  .string()
  .meta({ description: 'Version of the envd running in the sandbox' })

export type EnvdVersion = z.infer<typeof EnvdVersionSchema>

export const SandboxMetadataSchema = z.record(
  z.string(),
  z.string().meta({ description: 'Metadata of the sandbox' }),
)

export type SandboxMetadata = z.infer<typeof SandboxMetadataSchema>

export const SandboxStateSchema = z
  .enum(['running', 'paused'])
  .meta({ description: 'State of the sandbox' })

export type SandboxState = z.infer<typeof SandboxStateSchema>

export const OrderDirectionSchema = z
  .enum(['asc', 'desc'])
  .default('desc')
  .meta({ description: 'Sort direction' })

export type OrderDirection = z.infer<typeof OrderDirectionSchema>

export const SnapshotInfoSchema = z.object({
  snapshotID: z
    .string()
    .meta({
      description:
        'Identifier of the snapshot template including the tag. Uses namespace/alias when a name was provided (e.g. team-slug/my-snapshot:default), otherwise falls back to the raw template ID (e.g. abc123:default).',
    }),
  names: z
    .array(z.string())
    .meta({
      description:
        'Full names of the snapshot template including team namespace and tag (e.g. team-slug/my-snapshot:v2)',
    }),
})

export type SnapshotInfo = z.infer<typeof SnapshotInfoSchema>

export const EnvVarsSchema = z.record(
  z.string(),
  z.string().meta({ description: 'Environment variables for the sandbox' }),
)

export type EnvVars = z.infer<typeof EnvVarsSchema>

export const McpSchema = z
  .record(z.string(), z.any())
  .nullable()
  .meta({ description: 'MCP configuration for the sandbox' })

export type Mcp = z.infer<typeof McpSchema>

export const SandboxEgressProxyTLSConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Connect to the proxy over TLS. When false, no other field in this object may be set.',
      }),
    serverName: z
      .string()
      .max(253)
      .meta({
        description:
          'Name to verify the proxy certificate against, and to send as SNI. Defaults to the host part of address. Set this only when the certificate does not match the address the proxy is reached at.',
      })
      .exactOptional(),
    caCert: z
      .string()
      .max(8192)
      .meta({
        description:
          'One or more PEM-encoded certificates to verify the proxy against, for a proxy fronted by a private CA. These replace the system trust store, which is what is used when this is omitted. The system trust store depends on the host the orchestrator runs on, so set this to get the same verification everywhere.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'TLS for the connection to the SOCKS5 proxy. The SOCKS5 negotiation and the tunneled traffic both run inside the TLS session, so the proxy credentials are not sent in the clear. This secures only the hop to the proxy; what the proxy does onward is its own concern. A half-close from the sandbox reaches the proxy as a TLS close_notify, not a TCP FIN, and a proxy that treats close_notify as a full close cuts the reply short.',
  })

export type SandboxEgressProxyTLSConfig = z.infer<typeof SandboxEgressProxyTLSConfigSchema>

export const SandboxEgressProxyConfigSchema = z
  .object({
    address: z
      .string()
      .meta({
        description: 'SOCKS5 proxy address in host:port format (e.g. "proxy.example.com:1080").',
      }),
    username: z
      .string()
      .max(255)
      .meta({ description: 'Optional SOCKS5 username (RFC 1929), max 255 bytes.' })
      .exactOptional(),
    password: z
      .string()
      .max(255)
      .meta({ description: 'Optional SOCKS5 password (RFC 1929), max 255 bytes.' })
      .exactOptional(),
    tls: SandboxEgressProxyTLSConfigSchema.exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'SOCKS5 proxy for sandbox egress. Outbound TCP is tunneled through the proxy after allow/deny filtering; the sandbox is unaware. Domain-matched flows use remote DNS (ATYP=domain).',
  })

export type SandboxEgressProxyConfig = z.infer<typeof SandboxEgressProxyConfigSchema>

export const SandboxNetworkTransformSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({
        description:
          'HTTP headers to inject or override in matching requests. An existing header with the same name is replaced. Values are plain strings; secret resolution happens client-side before sending to the API.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Transformations applied to matching egress requests before forwarding.' })

export type SandboxNetworkTransform = z.infer<typeof SandboxNetworkTransformSchema>

export const SandboxNetworkRuleSchema = z
  .object({ transform: SandboxNetworkTransformSchema.exactOptional() })
  .meta({ description: 'Transform rule applied to egress requests matching a domain pattern.' })

export type SandboxNetworkRule = z.infer<typeof SandboxNetworkRuleSchema>

export const SandboxNetworkConfigSchema = z.object({
  allowPublicTraffic: z
    .boolean()
    .nullable()
    .meta({
      description:
        "Whether sandbox URLs accept traffic without the sandbox's traffic access token. When omitted or null on create, the project's default applies, which is true unless the project changed it.",
    })
    .exactOptional(),
  exposeLocalhostPorts: z
    .boolean()
    .nullable()
    .meta({
      description:
        "Whether services listening only on loopback (127.0.0.1, localhost, ::1) inside the sandbox are reachable through sandbox URLs. Services listening on all interfaces are reachable either way. When omitted or null on create, the project's default applies, which is true unless the project changed it. A sandbox keeps the value it was created with through pause and resume. Setting it to false needs a template built with a recent envd: for an older template the create is refused until the template is rebuilt, and a project default of false does not apply, so its sandboxes keep exposing them.",
    })
    .exactOptional(),
  allowOut: z
    .array(z.string())
    .meta({
      description:
        'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
    })
    .exactOptional(),
  denyOut: z
    .array(z.string())
    .meta({
      description:
        'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
    })
    .exactOptional(),
  dnsServers: z
    .array(z.string())
    .max(10)
    .meta({
      description:
        "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to allow the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
    })
    .exactOptional(),
  egressProxy: SandboxEgressProxyConfigSchema.exactOptional(),
  maskRequestHost: z
    .string()
    .meta({ description: 'Specify host mask which will be used for all sandbox requests' })
    .exactOptional(),
  httpsPorts: z
    .array(z.uint32().min(1).max(65535))
    .max(128)
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Sandbox ports that serve HTTPS rather than plaintext HTTP. Affects how the proxy reaches the service inside the sandbox; the public URL is HTTPS either way. Certificates are not verified, so self-signed ones work. The envd port (49983) cannot be listed.',
    })
    .exactOptional(),
  rules: z
    .record(z.string(), z.array(SandboxNetworkRuleSchema))
    .meta({
      description:
        'Per-domain transform rules applied to matching outbound HTTPS requests. Keys may be exact DNS names (for example, "api.example.com") or a leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
    })
    .exactOptional(),
})

export type SandboxNetworkConfig = z.infer<typeof SandboxNetworkConfigSchema>

export const SandboxNetworkUpdateConfigSchema = z
  .object({
    allowOut: z
      .array(z.string())
      .meta({
        description:
          'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
      })
      .exactOptional(),
    denyOut: z
      .array(z.string())
      .meta({
        description:
          'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
      })
      .exactOptional(),
    dnsServers: z
      .array(z.string())
      .max(10)
      .meta({
        description:
          "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to reset to the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
      })
      .exactOptional(),
    egressProxy: SandboxEgressProxyConfigSchema.exactOptional(),
    rules: z
      .record(z.string(), z.array(SandboxNetworkRuleSchema))
      .meta({
        description:
          'Per-domain transform rules applied to matching outbound HTTPS requests. Replaces all existing rules when provided. Keys may be exact DNS names or a single leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
      })
      .exactOptional(),
    allow_internet_access: z
      .boolean()
      .meta({
        description:
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Network configuration update for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting a field clears it.',
  })

export type SandboxNetworkUpdateConfig = z.infer<typeof SandboxNetworkUpdateConfigSchema>

export const SandboxAutoResumeEnabledSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Auto-resume enabled flag for paused sandboxes. Default false.' })

export type SandboxAutoResumeEnabled = z.infer<typeof SandboxAutoResumeEnabledSchema>

export const SandboxAutoResumeConfigSchema = z
  .object({ enabled: SandboxAutoResumeEnabledSchema })
  .meta({ description: 'Auto-resume configuration for paused sandboxes.' })

export type SandboxAutoResumeConfig = z.infer<typeof SandboxAutoResumeConfigSchema>

export const SandboxPausedRetentionSecondsSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(3600n).max(3153600000n))
  .nullable()
  .meta({
    description:
      'Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically.',
  })

export type SandboxPausedRetentionSeconds = z.infer<typeof SandboxPausedRetentionSecondsSchema>

export const SandboxOnTimeoutSchema = z
  .enum(['kill', 'pause'])
  .meta({ description: 'Action taken when the sandbox times out.' })

export type SandboxOnTimeout = z.infer<typeof SandboxOnTimeoutSchema>

export const SandboxLifecycleSchema = z
  .object({
    autoResume: z.boolean().meta({ description: 'Whether the sandbox can auto-resume.' }),
    onTimeout: SandboxOnTimeoutSchema,
  })
  .meta({ description: 'Sandbox lifecycle policy returned by sandbox info.' })

export type SandboxLifecycle = z.infer<typeof SandboxLifecycleSchema>

export const EnvdUnresponsiveAtPauseSchema = z
  .boolean()
  .meta({
    description:
      'True when the snapshot a paused sandbox would resume from was taken while the sandbox guest agent was not responding. A plain resume of it is refused with 409 and error_code sandbox_snapshot_guest_agent_unresponsive, because restoring that memory would bring the unresponsive agent back; resume it without memory (`memory: false`), which cold-boots the sandbox from its disk. Omitted for a running sandbox and for a snapshot whose agent answered.',
  })

export type EnvdUnresponsiveAtPause = z.infer<typeof EnvdUnresponsiveAtPauseSchema>

export const SandboxPauseModeSchema = z
  .enum(['full', 'filesystem'])
  .meta({
    description:
      "What the sandbox's latest pause saved. `full` saved the filesystem and the memory, and resuming restores the sandbox where it left off. `filesystem` saved only the filesystem, and resuming reboots the sandbox from disk. Returned for a paused sandbox once its pause has finished, and omitted while it is still pausing.",
  })

export type SandboxPauseMode = z.infer<typeof SandboxPauseModeSchema>

export const SandboxLogSchema = z
  .object({
    timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the log entry' }),
    line: z.string().meta({ description: 'Log line content' }),
  })
  .meta({ description: 'Log entry with timestamp and line' })

export type SandboxLog = z.infer<typeof SandboxLogSchema>

export const LogLevelSchema = z
  .enum(['debug', 'info', 'warn', 'error'])
  .meta({ description: 'State of the sandbox' })

export type LogLevel = z.infer<typeof LogLevelSchema>

export const SandboxLogEntrySchema = z.object({
  timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the log entry' }),
  message: z.string().meta({ description: 'Log message content' }),
  level: LogLevelSchema,
  fields: z.record(z.string(), z.string()),
})

export type SandboxLogEntry = z.infer<typeof SandboxLogEntrySchema>

export const SandboxLogsSchema = z.object({
  logs: z.array(SandboxLogSchema).meta({ description: 'Logs of the sandbox' }),
  logEntries: z
    .array(SandboxLogEntrySchema)
    .meta({ description: 'Structured logs of the sandbox' }),
})

export type SandboxLogs = z.infer<typeof SandboxLogsSchema>

export const SandboxLogsV2ResponseSchema = z.object({
  logs: z.array(SandboxLogEntrySchema).default([]).meta({ description: 'Sandbox logs structured' }),
})

export type SandboxLogsV2Response = z.infer<typeof SandboxLogsV2ResponseSchema>

export const SandboxMetricSchema = z
  .object({
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the metric entry', deprecated: true }),
    timestampUnix: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of the metric entry in Unix time (seconds since epoch)' }),
    cpuCount: z.int32().meta({ description: 'Number of CPU cores' }),
    cpuUsedPct: z.float32().meta({ description: 'CPU usage percentage' }),
    memUsed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Memory used in bytes' }),
    memTotal: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total memory in bytes' }),
    memCache: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Cached memory (page cache) in bytes' }),
    diskUsed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Disk used in bytes' }),
    diskTotal: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total disk space in bytes' }),
  })
  .meta({ description: 'Metric entry with timestamp and line' })

export type SandboxMetric = z.infer<typeof SandboxMetricSchema>

export const SandboxVolumeMountSchema = z.object({
  name: z.string().meta({ description: 'Name of the volume' }),
  path: z.string().meta({ description: 'Path of the volume' }),
})

export type SandboxVolumeMount = z.infer<typeof SandboxVolumeMountSchema>

export const SandboxSchema = z.object({
  templateID: z
    .string()
    .meta({ description: 'Identifier of the template from which is the sandbox created' }),
  sandboxID: z.string().meta({ description: 'Identifier of the sandbox' }),
  alias: z.string().meta({ description: 'Alias of the template' }).exactOptional(),
  clientID: z.string().meta({ description: 'Identifier of the client', deprecated: true }),
  envdVersion: EnvdVersionSchema,
  envdAccessToken: z
    .string()
    .meta({ description: 'Access token used for envd communication' })
    .exactOptional(),
  trafficAccessToken: z
    .string()
    .nullable()
    .meta({ description: 'Token required for accessing sandbox via proxy.' })
    .exactOptional(),
  domain: z
    .string()
    .nullable()
    .meta({ description: 'Base domain where the sandbox traffic is accessible' })
    .exactOptional(),
  cpuCount: CPUCountSchema.meta({
    description:
      'Online vCPUs the sandbox runs with. A connect reports the count of the sandbox it returns, which differs from a requested cpuCount when the request was ignored. Absent from older API versions.',
  }).exactOptional(),
  memoryMB: MemoryMBSchema.meta({
    description:
      "Memory the sandbox runs with in MiB. A connect reports the size of the sandbox it returns, which differs from a requested memoryMB when the request was ignored. While the API does not know a sandbox's size (it was started by an older API version, for example), this reports its boot RAM. Absent from older API versions.",
  }).exactOptional(),
})

export type Sandbox = z.infer<typeof SandboxSchema>

export const SandboxDetailSchema = z.object({
  templateID: z
    .string()
    .meta({ description: 'Identifier of the template from which is the sandbox created' }),
  alias: z.string().meta({ description: 'Alias of the template' }).exactOptional(),
  sandboxID: z.string().meta({ description: 'Identifier of the sandbox' }),
  clientID: z.string().meta({ description: 'Identifier of the client', deprecated: true }),
  startedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the sandbox was started' }),
  endAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the sandbox will expire' }),
  envdVersion: EnvdVersionSchema,
  envdUnresponsiveAtPause: EnvdUnresponsiveAtPauseSchema.exactOptional(),
  envdAccessToken: z
    .string()
    .meta({ description: 'Access token used for envd communication' })
    .exactOptional(),
  allowInternetAccess: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether internet access was explicitly enabled or disabled for the sandbox. Null means it was not explicitly set.',
    })
    .exactOptional(),
  domain: z
    .string()
    .nullable()
    .meta({ description: 'Base domain where the sandbox traffic is accessible' })
    .exactOptional(),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  metadata: SandboxMetadataSchema.exactOptional(),
  state: SandboxStateSchema,
  network: SandboxNetworkConfigSchema.exactOptional(),
  lifecycle: SandboxLifecycleSchema.exactOptional(),
  pauseMode: SandboxPauseModeSchema.exactOptional(),
  pausedRetentionSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
    }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
    }),
  volumeMounts: z.array(SandboxVolumeMountSchema).exactOptional(),
})

export type SandboxDetail = z.infer<typeof SandboxDetailSchema>

export const SandboxRecordSchema = z.object({
  templateID: z
    .string()
    .meta({ description: 'Identifier of the template from which is the sandbox created' }),
  alias: z.string().meta({ description: 'Alias of the template' }).exactOptional(),
  sandboxID: z.string().meta({ description: 'Identifier of the sandbox' }),
  startedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the sandbox was started' }),
  stoppedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Time when the sandbox was stopped' })
    .exactOptional(),
  domain: z
    .string()
    .nullable()
    .meta({ description: 'Base domain where the sandbox traffic is accessible' })
    .exactOptional(),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  retentionExpired: z
    .boolean()
    .meta({
      description:
        'Whether the sandbox ended more than the fixed retention window ago, so its monitoring and logs data is no longer available',
    }),
  eventsRetentionExpired: z
    .boolean()
    .meta({
      description:
        "Whether the sandbox ended more than the team's events retention window ago, so its events data is no longer available",
    }),
})

export type SandboxRecord = z.infer<typeof SandboxRecordSchema>

export const ListedSandboxSchema = z.object({
  templateID: z
    .string()
    .meta({ description: 'Identifier of the template from which is the sandbox created' }),
  alias: z.string().meta({ description: 'Alias of the template' }).exactOptional(),
  sandboxID: z.string().meta({ description: 'Identifier of the sandbox' }),
  clientID: z.string().meta({ description: 'Identifier of the client', deprecated: true }),
  startedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the sandbox was started' }),
  endAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the sandbox will expire' }),
  cpuCount: CPUCountSchema,
  memoryMB: MemoryMBSchema,
  diskSizeMB: DiskSizeMBSchema,
  metadata: SandboxMetadataSchema.exactOptional(),
  state: SandboxStateSchema,
  envdVersion: EnvdVersionSchema,
  envdUnresponsiveAtPause: EnvdUnresponsiveAtPauseSchema.exactOptional(),
  pausedRetentionSeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'Seconds the sandbox may stay paused and unused before it is deleted. Null when no retention is set.',
    }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the paused sandbox will be deleted. Null while the sandbox is running or pausing, and when no retention is set.',
    }),
  volumeMounts: z.array(SandboxVolumeMountSchema).exactOptional(),
})

export type ListedSandbox = z.infer<typeof ListedSandboxSchema>

export const SandboxesWithMetricsSchema = z.object({
  sandboxes: z.record(z.string(), SandboxMetricSchema),
})

export type SandboxesWithMetrics = z.infer<typeof SandboxesWithMetricsSchema>

export const SandboxIamTokenSchema = z.object({
  audience: z
    .string()
    .meta({ description: 'Audience of the workload token, stored exactly as provided.' }),
  tokenType: z.string().meta({ description: 'Workload token type.' }),
})

export type SandboxIamToken = z.infer<typeof SandboxIamTokenSchema>

export const SandboxIamTokensSchema = z
  .record(z.string(), SandboxIamTokenSchema)
  .meta({ description: 'Named workload-token definitions, keyed by a caller-chosen token name.' })

export type SandboxIamTokens = z.infer<typeof SandboxIamTokensSchema>

export const SandboxIamSchema = z
  .object({ tokens: SandboxIamTokensSchema.exactOptional() })
  .meta({
    description:
      'Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.',
  })

export type SandboxIam = z.infer<typeof SandboxIamSchema>

export const NewSandboxSchema = z.object({
  templateID: z.string().meta({ description: 'Identifier of the required template' }),
  timeout: z
    .int32()
    .min(0)
    .default(15)
    .meta({ description: 'Time to live for the sandbox in seconds.' })
    .exactOptional(),
  cpuCount: CPUCountSchema.meta({
    description:
      "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
  }).exactOptional(),
  memoryMB: MemoryMBSchema.meta({
    description:
      "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
  }).exactOptional(),
  autoPause: z
    .boolean()
    .default(false)
    .meta({ description: 'Automatically pauses the sandbox after the timeout' })
    .exactOptional(),
  autoPauseMemory: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
    })
    .exactOptional(),
  autoResume: SandboxAutoResumeConfigSchema.exactOptional(),
  secure: z
    .boolean()
    .meta({
      description:
        "Ignored. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
      deprecated: true,
    })
    .exactOptional(),
  allow_internet_access: z
    .boolean()
    .meta({
      description:
        'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
    })
    .exactOptional(),
  network: SandboxNetworkConfigSchema.exactOptional(),
  metadata: SandboxMetadataSchema.exactOptional(),
  envVars: EnvVarsSchema.exactOptional(),
  mcp: McpSchema.exactOptional(),
  iam: SandboxIamSchema.exactOptional(),
  volumeMounts: z.array(SandboxVolumeMountSchema).exactOptional(),
})

export type NewSandbox = z.infer<typeof NewSandboxSchema>

export const NewSandboxV2Schema = z
  .object({
    templateID: z.string().meta({ description: 'Identifier of the required template' }),
    timeout: z
      .int32()
      .min(1)
      .default(300)
      .meta({ description: 'Time to live for the sandbox in seconds.' })
      .exactOptional(),
    cpuCount: CPUCountSchema.meta({
      description:
        "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
    }).exactOptional(),
    memoryMB: MemoryMBSchema.meta({
      description:
        "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
    }).exactOptional(),
    autoPause: z
      .boolean()
      .default(false)
      .meta({ description: 'Automatically pauses the sandbox after the timeout' })
      .exactOptional(),
    autoPauseMemory: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).',
      })
      .exactOptional(),
    autoResume: SandboxAutoResumeConfigSchema.exactOptional(),
    pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema.exactOptional(),
    allow_internet_access: z
      .boolean()
      .meta({
        description:
          'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
      })
      .exactOptional(),
    network: SandboxNetworkConfigSchema.exactOptional(),
    metadata: SandboxMetadataSchema.exactOptional(),
    envVars: EnvVarsSchema.exactOptional(),
    mcp: McpSchema.exactOptional(),
    iam: SandboxIamSchema.exactOptional(),
    volumeMounts: z.array(SandboxVolumeMountSchema).exactOptional(),
  })
  .meta({
    description:
      "Sandbox creation request. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
  })

export type NewSandboxV2 = z.infer<typeof NewSandboxV2Schema>

export const ResumedSandboxSchema = z.object({
  timeout: z
    .int32()
    .min(0)
    .default(15)
    .meta({ description: 'Time to live for the sandbox in seconds.' })
    .exactOptional(),
  cpuCount: CPUCountSchema.meta({
    description:
      "Online vCPU target for the resumed sandbox. Defaults to the snapshot's cpuCount; at most the template's maxCpuCount (fixed-size templates accept only their cpuCount).",
  }).exactOptional(),
  memoryMB: MemoryMBSchema.meta({
    description:
      "Memory for the resumed sandbox in MiB. Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB.",
  }).exactOptional(),
  autoPause: z
    .boolean()
    .meta({ description: 'Automatically pauses the sandbox after the timeout', deprecated: true })
    .exactOptional(),
  memory: z
    .boolean()
    .meta({
      description:
        'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    })
    .exactOptional(),
})

export type ResumedSandbox = z.infer<typeof ResumedSandboxSchema>

export const ConnectSandboxSchema = z.object({
  timeout: z
    .int32()
    .min(0)
    .meta({
      description: 'Timeout in seconds from the current time after which the sandbox should expire',
    }),
  memory: z
    .boolean()
    .meta({
      description:
        'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    })
    .exactOptional(),
})

export type ConnectSandbox = z.infer<typeof ConnectSandboxSchema>

export const ConnectSandboxV2Schema = z.object({
  timeout: z
    .int32()
    .min(1)
    .default(300)
    .meta({
      description: 'Timeout in seconds from the current time after which the sandbox should expire',
    })
    .exactOptional(),
  memory: z
    .boolean()
    .meta({
      description:
        'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
    })
    .exactOptional(),
  memoryMB: MemoryMBSchema.meta({
    description:
      "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
  }).exactOptional(),
  cpuCount: CPUCountSchema.meta({
    description:
      "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
  }).exactOptional(),
})

export type ConnectSandboxV2 = z.infer<typeof ConnectSandboxV2Schema>

export const SandboxPausedRetentionRequestSchema = z.object({
  pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema,
})

export type SandboxPausedRetentionRequest = z.infer<typeof SandboxPausedRetentionRequestSchema>

export const SandboxTimeoutRequestSchema = z.object({
  timeout: z
    .int32()
    .min(0)
    .meta({
      description: 'Timeout in seconds from the current time after which the sandbox should expire',
    }),
})

export type SandboxTimeoutRequest = z.infer<typeof SandboxTimeoutRequestSchema>

export const SandboxRefreshRequestSchema = z.object({
  duration: z
    .int()
    .min(0)
    .max(3600)
    .meta({ description: 'Duration for which the sandbox should be kept alive in seconds' })
    .exactOptional(),
})

export type SandboxRefreshRequest = z.infer<typeof SandboxRefreshRequestSchema>

export const SandboxSnapshotRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
    })
    .exactOptional(),
  memory: z
    .boolean()
    .meta({
      description:
        "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
    })
    .exactOptional(),
})

export type SandboxSnapshotRequest = z.infer<typeof SandboxSnapshotRequestSchema>

export const SandboxPauseRequestSchema = z.object({
  memory: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
    })
    .exactOptional(),
  requireHealthyGuest: z
    .boolean()
    .default(false)
    .meta({
      description:
        'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
    })
    .exactOptional(),
})

export type SandboxPauseRequest = z.infer<typeof SandboxPauseRequestSchema>

export const SandboxForkRequestSchema = z.object({
  timeout: z
    .int32()
    .min(0)
    .default(15)
    .meta({ description: 'Time to live for the new forked sandboxes in seconds.' })
    .exactOptional(),
  count: z
    .int32()
    .min(1)
    .max(100)
    .default(1)
    .meta({
      description:
        'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
    })
    .exactOptional(),
})

export type SandboxForkRequest = z.infer<typeof SandboxForkRequestSchema>

export const ErrorSchema = z.object({
  code: z.int32().meta({ description: 'Error code' }),
  error_code: z
    .string()
    .meta({
      description:
        'Machine-readable semantic error code. Not a closed set; initial values: sandbox_capacity_unavailable, sandbox_placement_timeout, sandbox_no_compatible_node, sandbox_create_failed (a node could not create the sandbox this time; retry), sandbox_create_refused (a node refused the sandbox for a reason no retry changes, such as a vcpu count out of bounds in the stored build; a server error, since no request field reaches that check), internal_server_error, secret_limit_reached, idempotency_request_mismatch, idempotency_in_progress, idempotency_outcome_unknown, sandbox_snapshot_guest_agent_unresponsive (a plain resume of a snapshot taken while the sandbox guest agent was not responding; resume it with memory: false).',
    })
    .exactOptional(),
  message: z.string().meta({ description: 'Error' }),
})

export type Error = z.infer<typeof ErrorSchema>

export const SandboxForkResultSchema = z
  .object({ sandbox: SandboxSchema.exactOptional(), error: ErrorSchema.exactOptional() })
  .meta({
    description:
      'Result of one requested fork. Exactly one of sandbox or error is set: sandbox when the fork started successfully, error when it failed to start.',
  })

export type SandboxForkResult = z.infer<typeof SandboxForkResultSchema>

export const TeamMetricSchema = z
  .object({
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the metric entry', deprecated: true }),
    timestampUnix: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of the metric entry in Unix time (seconds since epoch)' }),
    concurrentSandboxes: z
      .int32()
      .meta({ description: 'The number of concurrent sandboxes for the team' }),
    sandboxStartRate: z.float32().meta({ description: 'Number of sandboxes started per second' }),
  })
  .meta({ description: 'Team metric with timestamp' })

export type TeamMetric = z.infer<typeof TeamMetricSchema>

export const MaxTeamMetricSchema = z
  .object({
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the metric entry', deprecated: true }),
    timestampUnix: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Timestamp of the metric entry in Unix time (seconds since epoch)' }),
    value: z
      .number()
      .meta({ description: 'The maximum value of the requested metric in the given interval' }),
  })
  .meta({ description: 'Team metric with timestamp' })

export type MaxTeamMetric = z.infer<typeof MaxTeamMetricSchema>

export const TeamStatusResponseSchema = z.object({
  isBanned: z.boolean().meta({ description: 'Whether the team is banned' }),
  isBlocked: z.boolean().meta({ description: 'Whether the team is blocked' }),
  blockedReason: z
    .string()
    .nullable()
    .meta({ description: 'Why the team is blocked, if a reason was recorded' }),
})

export type TeamStatusResponse = z.infer<typeof TeamStatusResponseSchema>

export const TeamLimitsSchema = z
  .object({
    maxLengthHours: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum sandbox lifetime, in hours' }),
    concurrentSandboxes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of sandboxes running at once' }),
    concurrentTemplateBuilds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of template builds running at once' }),
    maxVcpu: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum vCPUs per sandbox' }),
    maxRamMb: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum memory per sandbox, in MiB' }),
    diskMb: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Disk size per sandbox, in MiB' }),
    eventsTtlDays: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of days sandbox events are kept' }),
    defaultFreeDiskSizeMb: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Free disk space a template build gets when it requests none, in MiB' }),
    maxFreeDiskSizeMb: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum free disk space a template build may request, in MiB' }),
    apiTeamRpsList: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Requests per second the team may make to list endpoints' }),
    apiTeamRpsDelete: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Requests per second the team may make to delete endpoints' }),
    maxSecrets: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of secrets the team may store' }),
  })
  .meta({ description: "The team's effective resource limits" })

export type TeamLimits = z.infer<typeof TeamLimitsSchema>

export const TeamLimitsResponseSchema = z.object({ limits: TeamLimitsSchema })

export type TeamLimitsResponse = z.infer<typeof TeamLimitsResponseSchema>

export const ClusterTeamListItemSchema = z.object({
  id: z.uuid(),
  email: z.string(),
  name: z.string().nullable().exactOptional(),
  slug: z.string().nullable().exactOptional(),
  isBanned: z.boolean(),
  createdAt: z.iso.datetime({ offset: true }),
})

export type ClusterTeamListItem = z.infer<typeof ClusterTeamListItemSchema>

export const ClusterTeamCountSchema = z.object({
  clusterId: z.uuid(),
  teamCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of live teams assigned to the cluster' }),
})

export type ClusterTeamCount = z.infer<typeof ClusterTeamCountSchema>

export const ClusterTeamCountListSchema = z.object({ items: z.array(ClusterTeamCountSchema) })

export type ClusterTeamCountList = z.infer<typeof ClusterTeamCountListSchema>

export const ClusterTeamListResponseSchema = z.object({
  items: z.array(ClusterTeamListItemSchema),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of teams assigned to the cluster, ignoring limit and offset' }),
})

export type ClusterTeamListResponse = z.infer<typeof ClusterTeamListResponseSchema>

export const AdminSandboxKillResultSchema = z.object({
  killedCount: z.int().meta({ description: 'Number of sandboxes successfully killed' }),
  failedCount: z.int().meta({ description: 'Number of sandboxes that failed to kill' }),
})

export type AdminSandboxKillResult = z.infer<typeof AdminSandboxKillResultSchema>

export const AdminSandboxStateSchema = z
  .enum(['running', 'paused', 'killed'])
  .meta({ description: "State after the sandbox's latest create, resume, pause or kill event" })

export type AdminSandboxState = z.infer<typeof AdminSandboxStateSchema>

export const AdminSandboxSchema = z.object({
  sandboxID: z.string().meta({ description: 'Identifier of the sandbox' }),
  teamID: z.uuid().meta({ description: 'Identifier of the team that owns the sandbox' }),
  state: AdminSandboxStateSchema,
})

export type AdminSandbox = z.infer<typeof AdminSandboxSchema>

export const AdminSandboxBuildStatusGroupSchema = z
  .enum(['pending', 'in_progress', 'ready', 'failed'])
  .meta({
    description:
      'Coarse build state derived from the build status: pending (pending,\nwaiting), in_progress (in_progress, building, snapshotting), ready\n(ready, uploaded, success) or failed (any other status)\n',
  })

export type AdminSandboxBuildStatusGroup = z.infer<typeof AdminSandboxBuildStatusGroupSchema>

export const AdminSandboxBuildSchema = z
  .object({
    buildID: z.uuid().meta({ description: 'Identifier of the build' }),
    templateID: z
      .string()
      .meta({ description: 'Identifier of the snapshot template the build is assigned to' }),
    tag: z.string().meta({ description: 'Tag the build is assigned under' }),
    status: z.string().meta({ description: 'Same value as statusGroup', deprecated: true }),
    statusGroup: AdminSandboxBuildStatusGroupSchema,
    clusterNodeID: z
      .string()
      .nullable()
      .meta({ description: 'Node that produced the build, null when it was not recorded' }),
    assignedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the build was assigned to the template under this tag' }),
    isCurrent: z
      .boolean()
      .meta({
        description:
          "Whether this build is the template's newest ready assignment under\nthe tag, the build a resume uses, regardless of the status filter\n",
      }),
    restorable: z
      .boolean()
      .meta({
        description:
          'Whether the restore route would accept this build: it is ready,\nassigned under the default tag, not the current build, and its\nsnapshot template is not deleted\n',
      }),
  })
  .meta({ description: "A build assigned to a sandbox's snapshot template under a tag" })

export type AdminSandboxBuild = z.infer<typeof AdminSandboxBuildSchema>

export const AdminSandboxBuildListSchema = z.object({
  items: z.array(AdminSandboxBuildSchema),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Number of assignments matching the tag and status filter, ignoring limit and offset',
    }),
  snapshotTemplateID: z
    .string()
    .nullable()
    .meta({
      description:
        "Identifier of the template that holds the sandbox's snapshot, null\nwhen the sandbox has no snapshot\n",
    }),
})

export type AdminSandboxBuildList = z.infer<typeof AdminSandboxBuildListSchema>

export const AdminSandboxBuildRestoreRequestSchema = z.object({
  buildID: z
    .uuid()
    .meta({
      description:
        "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
    }),
})

export type AdminSandboxBuildRestoreRequest = z.infer<typeof AdminSandboxBuildRestoreRequestSchema>

export const AdminSandboxBuildRestoreResultSchema = z.object({
  sandboxID: z.string().meta({ description: 'Identifier of the sandbox' }),
  templateID: z
    .string()
    .meta({ description: 'Identifier of the snapshot template that received the assignment' }),
  buildID: z.uuid().meta({ description: "Build that is now the template's current default build" }),
  assignedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the new assignment was written' }),
  previousBuildID: z
    .uuid()
    .nullable()
    .meta({ description: 'Build that was current before the restore, null when there was none' }),
})

export type AdminSandboxBuildRestoreResult = z.infer<typeof AdminSandboxBuildRestoreResultSchema>

export const AdminSandboxOverviewTeamSchema = z
  .object({
    id: z.uuid().meta({ description: 'Identifier of the team' }),
    name: z.string().nullable().meta({ description: 'Name of the team' }),
    email: z.string().nullable().meta({ description: 'Contact email of the team' }),
  })
  .meta({ description: 'The team the sandbox belongs to' })

export type AdminSandboxOverviewTeam = z.infer<typeof AdminSandboxOverviewTeamSchema>

export const AdminSandboxPauseKindSchema = z
  .enum(['memory', 'filesystem'])
  .meta({
    description:
      'What a pause kept: memory is a full snapshot that resumes where the\nsandbox left off, filesystem keeps only the root filesystem and boots\nit again on resume\n',
  })

export type AdminSandboxPauseKind = z.infer<typeof AdminSandboxPauseKindSchema>

export const AdminSandboxLastPauseSchema = z
  .object({
    kind: AdminSandboxPauseKindSchema.meta({
      description: 'Kind of snapshot the most recent pause took',
    }),
    autoPause: z
      .boolean()
      .meta({
        description:
          'Whether the sandbox pauses instead of being killed on timeout, as of the most recent pause',
      }),
    autoPauseKind: AdminSandboxPauseKindSchema.meta({
      description: 'Kind of snapshot an auto-pause takes, as of the most recent pause',
    }),
  })
  .meta({
    description:
      'The snapshot as the most recent pause left it. A resume can change\nwhether the sandbox auto-pauses without rewriting it, and restoring an\nolder build does not change it.\n',
  })

export type AdminSandboxLastPause = z.infer<typeof AdminSandboxLastPauseSchema>

export const AdminSandboxOverviewBuildSchema = z
  .object({
    buildId: z.uuid().meta({ description: 'Identifier of the build' }),
    templateId: z
      .string()
      .meta({ description: 'Identifier of the snapshot template the build is assigned to' }),
    tag: z.string().meta({ description: 'Tag the build is assigned under' }),
    status: z.string().meta({ description: 'Same value as statusGroup', deprecated: true }),
    statusGroup: AdminSandboxBuildStatusGroupSchema.nullable().meta({
      description: 'Coarse build state, null when the stored group is not one of the known values',
    }),
    clusterNodeId: z
      .string()
      .nullable()
      .meta({ description: 'Node that produced the build, null when it was not recorded' }),
    assignedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the build was assigned to the template under the tag' }),
    isCurrent: z
      .boolean()
      .meta({
        description: 'Always true, the newest assignment is the one the template resolves to',
      }),
    restorable: z
      .boolean()
      .meta({ description: 'Always false, the newest assignment is already current' }),
  })
  .meta({ description: "The newest default-tag build assignment of a sandbox's snapshot template" })

export type AdminSandboxOverviewBuild = z.infer<typeof AdminSandboxOverviewBuildSchema>

export const AdminSandboxOverviewSchema = z
  .object({
    sandboxId: z.string().meta({ description: 'Identifier of the sandbox' }),
    team: AdminSandboxOverviewTeamSchema,
    snapshotTemplateId: z
      .string()
      .nullable()
      .meta({
        description:
          "Template that holds the sandbox's snapshot, null when the sandbox has no snapshot",
      }),
    lastPause: AdminSandboxLastPauseSchema.nullable().meta({
      description: 'What the most recent pause recorded, null when the sandbox has no snapshot',
    }),
    latestBuild: AdminSandboxOverviewBuildSchema.nullable().meta({
      description:
        'Newest default-tag build assignment of the snapshot template, null\nwhen there is no snapshot or no assignment\n',
    }),
    buildCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of default-tag build assignments of the snapshot template' }),
  })
  .meta({
    description:
      'Who owns a sandbox and what its snapshot holds, read from the database:\nthe team, the snapshot template and its most recent pause, and the\nnewest default-tag build assignment of that template\n',
  })

export type AdminSandboxOverview = z.infer<typeof AdminSandboxOverviewSchema>

export const AdminTeamRunningSandboxCountsSchema = z
  .record(
    z.string(),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n)),
  )
  .meta({
    description:
      'Cached live sandbox index count keyed by team ID. Counts may briefly\ninclude sandboxes transitioning out of running; teams without indexed\nsandboxes are omitted.\n',
  })

export type AdminTeamRunningSandboxCounts = z.infer<typeof AdminTeamRunningSandboxCountsSchema>

export const AdminBuildCancelResultSchema = z.object({
  cancelledCount: z.int().meta({ description: 'Number of builds successfully cancelled' }),
  failedCount: z.int().meta({ description: 'Number of builds that failed to cancel' }),
})

export type AdminBuildCancelResult = z.infer<typeof AdminBuildCancelResultSchema>

export const AdminTeamListSortFieldSchema = z
  .enum(['name', 'email', 'createdAt', 'runningSandboxes'])
  .meta({
    description:
      'Column to order by, with newer teams first among equal values. Omit it\nto list the newest teams first.\n',
  })

export type AdminTeamListSortField = z.infer<typeof AdminTeamListSortFieldSchema>

export const AdminTeamListRequestSchema = z.object({
  projectIds: z
    .array(z.uuid())
    .meta({
      description:
        'Only list these teams. An empty list matches no team; omit it to list every team.',
    })
    .exactOptional(),
  search: z
    .string()
    .meta({
      description:
        'A team ID, as a UUID or public project ID, matches that team exactly. Any other text matches a substring of the email, name or slug, ignoring case.',
    })
    .exactOptional(),
  hideBanned: z
    .boolean()
    .default(false)
    .meta({ description: 'Leave out banned teams' })
    .exactOptional(),
  hideBlocked: z
    .boolean()
    .default(false)
    .meta({ description: 'Leave out blocked teams' })
    .exactOptional(),
  createdAfter: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Only list teams created at or after this time' })
    .exactOptional(),
  createdBefore: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Only list teams created at or before this time' })
    .exactOptional(),
  sortBy: AdminTeamListSortFieldSchema.exactOptional(),
  sortOrder: OrderDirectionSchema.meta({
    description: 'Ignored when `sortBy` is omitted.',
  }).exactOptional(),
  limit: z
    .int32()
    .min(1)
    .max(100)
    .default(50)
    .meta({ description: 'Maximum number of teams to return' })
    .exactOptional(),
  offset: z
    .int32()
    .min(0)
    .default(0)
    .meta({ description: 'Number of matching teams to skip' })
    .exactOptional(),
})

export type AdminTeamListRequest = z.infer<typeof AdminTeamListRequestSchema>

export const AdminTeamListItemSchema = z.object({
  id: z.uuid(),
  email: z.string(),
  name: z.string(),
  isBanned: z.boolean(),
  isBlocked: z.boolean(),
  createdAt: z.iso.datetime({ offset: true }),
  memberCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of users in the team' }),
  runningSandboxCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .meta({
      description:
        'Running sandboxes from the same cached snapshot as `GET /admin/sandboxes/running-counts`. Present only when the list is sorted by `runningSandboxes`.',
    })
    .exactOptional(),
})

export type AdminTeamListItem = z.infer<typeof AdminTeamListItemSchema>

export const AdminTeamListSchema = z.object({
  items: z.array(AdminTeamListItemSchema),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of teams matching the filters, ignoring limit and offset' }),
})

export type AdminTeamList = z.infer<typeof AdminTeamListSchema>

export const AdminTeamSchema = z.object({
  id: z.uuid(),
  email: z.string(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  isBlocked: z.boolean(),
  isBanned: z.boolean(),
  blockedReason: z.string().nullable().exactOptional(),
  sandboxSchedulingLabels: z.array(z.string()),
  clusterId: z.uuid().nullable().exactOptional(),
  clusterName: z.string().nullable().exactOptional(),
})

export type AdminTeam = z.infer<typeof AdminTeamSchema>

export const AdminTeamSchedulingLabelsSchema = z.object({
  labels: z
    .array(
      z
        .string()
        .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
        .min(1)
        .max(63),
    )
    .max(20)
    .meta({
      description: "The team's full set of labels. A request's labels replace the current ones.",
    }),
})

export type AdminTeamSchedulingLabels = z.infer<typeof AdminTeamSchedulingLabelsSchema>

export const AdminTeamBanResultSchema = z
  .object({
    teamID: z.uuid(),
    sandboxesKilled: z.int().meta({ description: "Number of the team's sandboxes killed" }),
    sandboxesFailedToKill: z
      .int()
      .meta({ description: "Number of the team's sandboxes that failed to kill" }),
    sandboxKillError: z
      .string()
      .meta({
        description:
          'Set when the kill step failed or ran out of time; the counts cover what it did until then.',
      })
      .exactOptional(),
    buildsCancelled: z.int().meta({ description: "Number of the team's builds cancelled" }),
    buildsFailedToCancel: z
      .int()
      .meta({ description: "Number of the team's builds that failed to cancel" }),
    buildCancelError: z
      .string()
      .meta({
        description:
          'Set when the cancel step failed or ran out of time; the counts cover what it did until then.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The outcome of banning one team. The ban is stored before the team's\nsandboxes are killed and its builds cancelled, so it holds even when\neither step fails.\n",
  })

export type AdminTeamBanResult = z.infer<typeof AdminTeamBanResultSchema>

export const AdminTeamsBanRequestSchema = z.object({
  teamIDs: z
    .array(z.uuid())
    .min(1)
    .max(100)
    .refine((val) => new Set(val).size === val.length),
})

export type AdminTeamsBanRequest = z.infer<typeof AdminTeamsBanRequestSchema>

export const AdminTeamBanFailureSchema = z.object({ teamID: z.uuid(), error: z.string() })

export type AdminTeamBanFailure = z.infer<typeof AdminTeamBanFailureSchema>

export const AdminTeamsBanResultSchema = z.object({
  banned: z
    .array(AdminTeamBanResultSchema)
    .meta({
      description:
        'Teams whose ban is stored, with the outcome of killing their sandboxes and cancelling their builds',
    }),
  notFound: z.array(z.uuid()).meta({ description: 'Requested teams that do not exist' }),
  failed: z
    .array(AdminTeamBanFailureSchema)
    .meta({
      description:
        'Teams whose ban could not be stored or put into force; retrying repeats every step',
    }),
})

export type AdminTeamsBanResult = z.infer<typeof AdminTeamsBanResultSchema>

export const AdminTemplateTeamSchema = z.object({
  id: z.uuid().meta({ description: 'Identifier of the team that owns the template' }),
  name: z.string().meta({ description: 'Name of the team' }),
  email: z.string().meta({ description: 'Contact email of the team' }),
})

export type AdminTemplateTeam = z.infer<typeof AdminTemplateTeamSchema>

export const AdminTemplateAliasSchema = z.object({
  id: z.uuid().meta({ description: 'Identifier of the alias' }),
  templateID: z.string().meta({ description: 'Identifier of the template the alias resolves to' }),
  alias: z.string().meta({ description: 'The alias' }),
  namespace: z
    .string()
    .nullable()
    .meta({
      description: 'Namespace of the alias, or null for an alias that resolves for every team',
    }),
  isRenamable: z
    .boolean()
    .meta({ description: 'Whether building the template under another name replaces the alias' }),
})

export type AdminTemplateAlias = z.infer<typeof AdminTemplateAliasSchema>

export const AdminTemplateAliasesSchema = z.object({
  templateID: z.string().meta({ description: 'Identifier of the template' }),
  public: z.boolean().meta({ description: 'Whether the template is public' }),
  team: AdminTemplateTeamSchema,
  aliases: z
    .array(AdminTemplateAliasSchema)
    .meta({ description: 'All aliases of the template, those without a namespace first' }),
})

export type AdminTemplateAliases = z.infer<typeof AdminTemplateAliasesSchema>

export const AdminTemplateAliasResolveRequestSchema = z.object({
  namespace: z
    .string()
    .min(1)
    .meta({
      description: 'Namespace to resolve each name in, next to the alias without a namespace',
    }),
  names: z
    .array(z.string().min(1))
    .min(1)
    .max(200)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: 'Aliases to resolve, matched exactly' }),
})

export type AdminTemplateAliasResolveRequest = z.infer<
  typeof AdminTemplateAliasResolveRequestSchema
>

export const AdminResolvedTemplateAliasSchema = z.object({
  alias: z.string().meta({ description: 'The alias' }),
  namespace: z
    .string()
    .nullable()
    .meta({
      description: 'Namespace of the alias, or null for an alias that resolves for every team',
    }),
})

export type AdminResolvedTemplateAlias = z.infer<typeof AdminResolvedTemplateAliasSchema>

export const AdminResolvedTemplateSchema = z.object({
  templateID: z.string().meta({ description: 'Identifier of the template that holds the alias' }),
  public: z.boolean().meta({ description: 'Whether the template is public' }),
  aliases: z
    .array(AdminResolvedTemplateAliasSchema)
    .meta({ description: 'Every alias of the template, in any namespace' })
    .exactOptional(),
})

export type AdminResolvedTemplate = z.infer<typeof AdminResolvedTemplateSchema>

export const AdminTemplateAliasResolutionSchema = z.object({
  name: z.string().meta({ description: 'The name as given' }),
  naked: AdminResolvedTemplateSchema.nullable().meta({
    description:
      'The template holding the name as an alias without a namespace, null when none does',
  }),
  namespaced: AdminResolvedTemplateSchema.nullable().meta({
    description: 'The template holding the name in the requested namespace, null when none does',
  }),
})

export type AdminTemplateAliasResolution = z.infer<typeof AdminTemplateAliasResolutionSchema>

export const AdminTemplateAliasResolveResponseSchema = z.object({
  results: z
    .array(AdminTemplateAliasResolutionSchema)
    .meta({ description: 'One entry per requested name, in request order' }),
})

export type AdminTemplateAliasResolveResponse = z.infer<
  typeof AdminTemplateAliasResolveResponseSchema
>

export const AdminTemplateAliasCreateRequestSchema = z.object({
  templateID: z
    .string()
    .min(1)
    .meta({ description: 'Identifier of the template the alias resolves to' }),
  alias: z.string().min(1).max(128).meta({ description: 'The alias, without a namespace or tag' }),
})

export type AdminTemplateAliasCreateRequest = z.infer<typeof AdminTemplateAliasCreateRequestSchema>

export const AdminTemplateAliasDeletedSchema = z.object({
  aliasID: z.uuid().meta({ description: 'Identifier of the removed alias' }),
  templateID: z.string().meta({ description: 'Identifier of the template the alias resolved to' }),
  alias: z.string().meta({ description: 'The removed alias' }),
})

export type AdminTemplateAliasDeleted = z.infer<typeof AdminTemplateAliasDeletedSchema>

export const AdminDefaultTemplateSchema = z.object({
  templateID: z.string().meta({ description: 'Identifier of the default template' }),
  description: z.string().nullable().meta({ description: 'Description of the default template' }),
})

export type AdminDefaultTemplate = z.infer<typeof AdminDefaultTemplateSchema>

export const AdminDefaultTemplateCreateRequestSchema = z.object({
  templateID: z
    .string()
    .min(1)
    .meta({ description: 'Identifier of the template to make a default template' }),
  description: z
    .string()
    .max(1000)
    .nullable()
    .meta({ description: 'Description of the default template; blank is stored as none' })
    .exactOptional(),
})

export type AdminDefaultTemplateCreateRequest = z.infer<
  typeof AdminDefaultTemplateCreateRequestSchema
>

export const AdminDefaultTemplateUpdateRequestSchema = z.object({
  description: z
    .string()
    .max(1000)
    .nullable()
    .meta({ description: 'New description of the default template; null or blank clears it' }),
})

export type AdminDefaultTemplateUpdateRequest = z.infer<
  typeof AdminDefaultTemplateUpdateRequestSchema
>

export const TemplateBuildStatusSchema = z
  .enum(['building', 'waiting', 'ready', 'error'])
  .meta({ description: 'Status of the template build' })

export type TemplateBuildStatus = z.infer<typeof TemplateBuildStatusSchema>

export const TemplateBuildSchema = z.object({
  buildID: z.uuid().meta({ description: 'Identifier of the build' }),
  status: TemplateBuildStatusSchema,
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the build was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the build was last updated' }),
  finishedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the build was finished' })
    .exactOptional(),
  cpuCount: CPUCountSchema,
  maxCpuCount: CPUCountSchema.meta({
    description: 'Maximum CPU count for resizable templates; absent for fixed-size templates.',
  }).exactOptional(),
  memoryMB: MemoryMBSchema.meta({
    description:
      "Memory in MiB a sandbox created from this build starts with: the build's memory, or for a snapshot of a grown sandbox the size it was taken at. A create that names no memoryMB starts at this size.",
  }),
  maxMemoryMB: MemoryMBSchema.meta({
    description:
      "Memory the template's sandboxes can grow to, in MiB; absent for templates whose memory cannot grow.",
  }).exactOptional(),
  diskSizeMB: DiskSizeMBSchema.exactOptional(),
  envdVersion: EnvdVersionSchema.exactOptional(),
})

export type TemplateBuild = z.infer<typeof TemplateBuildSchema>

export const AdminTemplateLookupSchema = z.object({
  templateID: z.string().meta({ description: 'Identifier of the template' }),
  team: AdminTemplateTeamSchema,
  names: z
    .array(z.string())
    .meta({ description: 'Names of the template (namespace/alias format when namespaced)' }),
  aliases: z
    .array(AdminTemplateAliasSchema)
    .meta({
      description:
        "The template's aliases, those without a namespace first, then by namespace and alias\n",
    }),
  public: z.boolean().meta({ description: 'Whether the template is public' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the template was created' }),
  lastSpawnedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Time when the template was last used' }),
  spawnCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of times the template was used' }),
  isSnapshot: z.boolean().meta({ description: 'Whether the template is a snapshot of a sandbox' }),
  snapshotSandboxID: z
    .string()
    .nullable()
    .meta({ description: 'The sandbox a snapshot template was taken from' }),
  matchedBuildID: z
    .uuid()
    .nullable()
    .meta({ description: 'The build the query matched, when it was a build ID' }),
  builds: z
    .array(TemplateBuildSchema)
    .meta({
      description: "The template's newest builds of any tag and status, newest first, at most 100",
    }),
})

export type AdminTemplateLookup = z.infer<typeof AdminTemplateLookupSchema>

export const VolumeTokenSchema = z.object({ token: z.string() })

export type VolumeToken = z.infer<typeof VolumeTokenSchema>

export const TemplateSchema = z.object({
  templateID: z.string().meta({ description: 'Identifier of the template' }),
  buildID: z
    .string()
    .meta({ description: 'Identifier of the last successful build for given template' }),
  cpuCount: CPUCountSchema,
  maxCpuCount: CPUCountSchema.meta({
    description: 'Maximum CPU count for resizable templates; absent for fixed-size templates.',
  }).exactOptional(),
  memoryMB: MemoryMBSchema.meta({
    description:
      "Memory in MiB a sandbox created from this template starts with: the build's memory, or for a snapshot template of a grown sandbox the size it was taken at. A create that names no memoryMB starts at this size.",
  }),
  maxMemoryMB: MemoryMBSchema.meta({
    description:
      "Memory the template's sandboxes can grow to, in MiB; absent for templates whose memory cannot grow.",
  }).exactOptional(),
  diskSizeMB: DiskSizeMBSchema,
  public: z
    .boolean()
    .meta({ description: 'Whether the template is public or only accessible by the team' }),
  aliases: z.array(z.string()).meta({ description: 'Aliases of the template', deprecated: true }),
  names: z
    .array(z.string())
    .meta({ description: 'Names of the template (namespace/alias format when namespaced)' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the template was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the template was last updated' }),
  createdBy: TeamUserSchema.nullable(),
  lastSpawnedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Time when the template was last used' }),
  spawnCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of times the template was used' }),
  buildCount: z.int32().meta({ description: 'Number of times the template was built' }),
  envdVersion: EnvdVersionSchema,
  buildStatus: TemplateBuildStatusSchema,
  isDefault: z
    .boolean()
    .meta({
      description:
        "Whether the template is one of the platform's default templates. A default template owned by another team carries zero or null usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`).\n",
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Description of the template' }).exactOptional(),
})

export type Template = z.infer<typeof TemplateSchema>

export const TemplateSearchResponseSchema = z.object({
  data: z.array(TemplateSchema),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'Cursor of the next page, or null on the last page' }),
})

export type TemplateSearchResponse = z.infer<typeof TemplateSearchResponseSchema>

export const BuildStatusSchema = z
  .enum(['building', 'failed', 'success'])
  .meta({ description: 'Build status as the builds list reports it.' })

export type BuildStatus = z.infer<typeof BuildStatusSchema>

export const ListedBuildSchema = z.object({
  id: z.uuid().meta({ description: 'Identifier of the build.' }),
  template: z.string().meta({ description: 'Template alias when present, otherwise template ID.' }),
  templateId: z.string().meta({ description: 'Identifier of the template.' }),
  status: BuildStatusSchema,
  statusMessage: z
    .string()
    .nullable()
    .meta({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Build creation timestamp in RFC3339 format.' }),
  finishedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
  cpuCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'CPU cores configured for the build.' }),
  memoryMB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Memory in MiB configured for the build.' }),
  diskSizeMB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Disk size in MiB configured for the build, if recorded.' }),
  envdVersion: z
    .string()
    .nullable()
    .meta({ description: 'envd version the build was created with, if recorded.' }),
})

export type ListedBuild = z.infer<typeof ListedBuildSchema>

export const BuildsListResponseSchema = z.object({
  data: z.array(ListedBuildSchema),
  nextCursor: z
    .string()
    .nullable()
    .meta({
      description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
    }),
})

export type BuildsListResponse = z.infer<typeof BuildsListResponseSchema>

export const BuildStatusItemSchema = z.object({
  id: z.uuid().meta({ description: 'Identifier of the build.' }),
  status: BuildStatusSchema,
  finishedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
  statusMessage: z
    .string()
    .nullable()
    .meta({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
})

export type BuildStatusItem = z.infer<typeof BuildStatusItemSchema>

export const BuildsStatusesResponseSchema = z.object({
  buildStatuses: z.array(BuildStatusItemSchema).meta({ description: 'List of build statuses' }),
})

export type BuildsStatusesResponse = z.infer<typeof BuildsStatusesResponseSchema>

export const BuildInfoSchema = z.object({
  names: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Template names related to this build, if available.' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Build creation timestamp in RFC3339 format.' }),
  finishedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Build completion timestamp in RFC3339 format, if finished.' }),
  status: BuildStatusSchema,
  statusMessage: z
    .string()
    .nullable()
    .meta({ description: 'Failure message when status is `failed`, otherwise `null`.' }),
})

export type BuildInfo = z.infer<typeof BuildInfoSchema>

export const TemplateRequestResponseV3Schema = z.object({
  templateID: z.string().meta({ description: 'Identifier of the template' }),
  buildID: z
    .string()
    .meta({ description: 'Identifier of the last successful build for given template' }),
  public: z
    .boolean()
    .meta({ description: 'Whether the template is public or only accessible by the team' }),
  names: z.array(z.string()).meta({ description: 'Names of the template' }),
  tags: z.array(z.string()).meta({ description: 'Tags assigned to the template build' }),
  aliases: z.array(z.string()).meta({ description: 'Aliases of the template', deprecated: true }),
})

export type TemplateRequestResponseV3 = z.infer<typeof TemplateRequestResponseV3Schema>

export const TemplateBuildWithTagsSchema = z.intersection(
  TemplateBuildSchema,
  z.object({
    tags: z
      .array(z.string())
      .meta({
        description:
          'Tags of the template that point at this build. A tag points at the latest ready build it was assigned to, the build a sandbox created with that tag starts from.',
      }),
  }),
)

export type TemplateBuildWithTags = z.infer<typeof TemplateBuildWithTagsSchema>

export const TemplateV2Schema = z
  .object({
    templateID: z.string().meta({ description: 'Identifier of the template' }),
    names: z
      .array(z.string())
      .meta({ description: 'Names of the template (namespace/alias format when namespaced)' }),
    public: z
      .boolean()
      .meta({ description: 'Whether the template is public or only accessible by the team' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the template was created' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the template was last updated' }),
    createdBy: TeamUserSchema.nullable(),
    lastSpawnedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Time when the template was last used' }),
    spawnCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of times the template was used' }),
    buildCount: z.int32().meta({ description: 'Number of times the template was built' }),
    isDefault: z
      .boolean()
      .meta({ description: "Whether the template is one of the platform's default templates" }),
    description: z.string().meta({ description: 'Description of the template' }).exactOptional(),
    buildStatus: TemplateBuildStatusSchema,
    defaultBuild: TemplateBuildSchema.exactOptional(),
  })
  .meta({
    description:
      'A template with its default build. `defaultBuild` is the build a sandbox created without a tag starts from, the latest ready build tagged default; it is absent until such a build is ready. `buildStatus` is the status of the latest build tagged default in any state: it is `building` while a rebuild runs, although sandboxes still start from the default build.\n',
  })

export type TemplateV2 = z.infer<typeof TemplateV2Schema>

export const TemplateWithBuildsSchema = z.intersection(
  TemplateSchema,
  z.object({
    builds: z.array(TemplateBuildSchema).meta({ description: 'List of builds for the template' }),
  }),
)

export type TemplateWithBuilds = z.infer<typeof TemplateWithBuildsSchema>

export const TemplateAliasResponseSchema = z.object({
  templateID: z.string().meta({ description: 'Identifier of the template' }),
  public: z
    .boolean()
    .meta({ description: 'Whether the template is public or only accessible by the team' }),
})

export type TemplateAliasResponse = z.infer<typeof TemplateAliasResponseSchema>

export const TemplateStepSchema = z
  .object({
    type: z.string().meta({ description: 'Type of the step' }),
    args: z
      .array(z.string())
      .default([])
      .meta({ description: 'Arguments for the step' })
      .exactOptional(),
    filesHash: z
      .string()
      .regex(/^[0-9a-f]{64}$/)
      .meta({ description: 'Hash of the files used in the step (lowercase hex SHA-256)' })
      .exactOptional(),
    force: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the step should be forced to run regardless of the cache' })
      .exactOptional(),
  })
  .meta({ description: 'Step in the template build process' })

export type TemplateStep = z.infer<typeof TemplateStepSchema>

export const TemplateBuildRequestV3Schema = z.object({
  name: z
    .string()
    .max(128)
    .meta({
      description:
        'Name of the template. Can include a tag with colon separator (e.g. "my-template" or "my-template:v1"). If tag is included, it will be treated as if the tag was provided in the tags array.',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({ description: 'Tags to assign to the template build' })
    .exactOptional(),
  alias: z
    .string()
    .max(128)
    .meta({ description: 'Alias of the template. Deprecated, use name instead.', deprecated: true })
    .exactOptional(),
  teamID: z
    .string()
    .meta({
      description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
      deprecated: true,
    })
    .exactOptional(),
  cpuCount: CPUCountSchema.exactOptional(),
  maxCpuCount: CPUCountSchema.meta({
    description:
      "Maximum CPU count the template's sandboxes can be resized to; makes the template resizable. Must be at least cpuCount.",
  }).exactOptional(),
  memoryMB: MemoryMBSchema.exactOptional(),
  maxMemoryMB: MemoryMBSchema.meta({
    description:
      "Memory the template's sandboxes can grow to, in MiB. memoryMB is what they boot with; the rest is added when a sandbox asks for it. Must be at least memoryMB, and the difference a multiple of 128 MiB.",
  }).exactOptional(),
  minFreeDiskMb: MinFreeDiskMbSchema.exactOptional(),
})

export type TemplateBuildRequestV3 = z.infer<typeof TemplateBuildRequestV3Schema>

export const AWSRegistrySchema = z.object({
  type: z.literal('aws').meta({ description: 'Type of registry authentication' }),
  awsAccessKeyId: z.string().meta({ description: 'AWS Access Key ID for ECR authentication' }),
  awsSecretAccessKey: z
    .string()
    .meta({ description: 'AWS Secret Access Key for ECR authentication' }),
  awsRegion: z.string().meta({ description: 'AWS Region where the ECR registry is located' }),
})

export type AWSRegistry = z.infer<typeof AWSRegistrySchema>

export const GCPRegistrySchema = z.object({
  type: z.literal('gcp').meta({ description: 'Type of registry authentication' }),
  serviceAccountJson: z
    .string()
    .meta({ description: 'Service Account JSON for GCP authentication' }),
})

export type GCPRegistry = z.infer<typeof GCPRegistrySchema>

export const GeneralRegistrySchema = z.object({
  type: z.literal('registry').meta({ description: 'Type of registry authentication' }),
  username: z.string().meta({ description: 'Username to use for the registry' }),
  password: z.string().meta({ description: 'Password to use for the registry' }),
})

export type GeneralRegistry = z.infer<typeof GeneralRegistrySchema>

export const FromImageRegistrySchema = z.xor([
  z.intersection(AWSRegistrySchema, z.object({ type: z.literal('aws') })),
  z.intersection(GCPRegistrySchema, z.object({ type: z.literal('gcp') })),
  z.intersection(GeneralRegistrySchema, z.object({ type: z.literal('registry') })),
])

export type FromImageRegistry = z.infer<typeof FromImageRegistrySchema>

export const TemplateBuildStartV2Schema = z
  .object({
    fromImage: z
      .string()
      .min(1)
      .meta({ description: 'Image to use as a base for the template build' })
      .exactOptional(),
    fromTemplate: z
      .string()
      .min(1)
      .meta({ description: 'Template to use as a base for the template build' })
      .exactOptional(),
    fromImageRegistry: FromImageRegistrySchema.exactOptional(),
    force: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether the whole build should be forced to run regardless of the cache',
      })
      .exactOptional(),
    steps: z
      .array(TemplateStepSchema)
      .default([])
      .meta({ description: 'List of steps to execute in the template build' })
      .exactOptional(),
    startCmd: z
      .string()
      .meta({ description: 'Start command to execute in the template after the build' })
      .exactOptional(),
    readyCmd: z
      .string()
      .meta({ description: 'Ready check command to execute in the template after the build' })
      .exactOptional(),
  })
  .meta({ description: 'Exactly one of fromImage or fromTemplate must be given and non-empty.' })

export type TemplateBuildStartV2 = z.infer<typeof TemplateBuildStartV2Schema>

export const TemplateBuildFileUploadSchema = z.object({
  present: z.boolean().meta({ description: 'Whether the file is already present in the cache' }),
  url: z.string().meta({ description: 'Url where the file should be uploaded to' }).exactOptional(),
  headers: z
    .record(z.string(), z.string())
    .meta({ description: 'Request headers that must be sent with the upload request' })
    .exactOptional(),
})

export type TemplateBuildFileUpload = z.infer<typeof TemplateBuildFileUploadSchema>

export const BuildLogEntrySchema = z.object({
  timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the log entry' }),
  message: z.string().meta({ description: 'Log message content' }),
  level: LogLevelSchema,
  step: z
    .string()
    .meta({ description: 'Step in the build process related to the log entry' })
    .exactOptional(),
})

export type BuildLogEntry = z.infer<typeof BuildLogEntrySchema>

export const BuildStatusReasonSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'Message with the status reason, currently reporting only for error status',
    }),
  step: z.string().meta({ description: 'Step that failed' }).exactOptional(),
  logEntries: z
    .array(BuildLogEntrySchema)
    .default([])
    .meta({ description: 'Log entries related to the status reason' })
    .exactOptional(),
})

export type BuildStatusReason = z.infer<typeof BuildStatusReasonSchema>

export const TemplateBuildInfoSchema = z.object({
  logs: z
    .array(z.string())
    .default([])
    .meta({
      description: 'Build logs (always empty since the V1 build path was removed, use logEntries)',
      deprecated: true,
    }),
  logEntries: z
    .array(BuildLogEntrySchema)
    .default([])
    .meta({ description: 'Build logs structured' }),
  templateID: z.string().meta({ description: 'Identifier of the template' }),
  buildID: z.string().meta({ description: 'Identifier of the build' }),
  status: TemplateBuildStatusSchema,
  reason: BuildStatusReasonSchema.exactOptional(),
})

export type TemplateBuildInfo = z.infer<typeof TemplateBuildInfoSchema>

export const TemplateBuildLogsResponseSchema = z.object({
  logs: z.array(BuildLogEntrySchema).default([]).meta({ description: 'Build logs structured' }),
})

export type TemplateBuildLogsResponse = z.infer<typeof TemplateBuildLogsResponseSchema>

export const LogsDirectionSchema = z
  .enum(['forward', 'backward'])
  .meta({ description: 'Direction of the logs that should be returned' })

export type LogsDirection = z.infer<typeof LogsDirectionSchema>

export const LogsSourceSchema = z
  .enum(['temporary', 'persistent'])
  .meta({ description: 'Source of the logs that should be returned' })

export type LogsSource = z.infer<typeof LogsSourceSchema>

export const NodeStatusSchema = z
  .enum(['ready', 'draining', 'connecting', 'unhealthy', 'standby', 'shutting_down', 'not_ready'])
  .meta({
    description:
      'Status of the node.\n- standby: the node refuses new sandboxes and keeps serving the ones it holds; it can return to ready.\n- not_ready: the node is starting and cannot take new work yet. It becomes ready by itself and cannot be set through the API.\n',
  })

export type NodeStatus = z.infer<typeof NodeStatusSchema>

export const NodeStatusChangeSchema = z.object({
  clusterID: z.uuid().meta({ description: 'Identifier of the cluster' }).exactOptional(),
  status: NodeStatusSchema,
  owner: z
    .string()
    .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
    .min(1)
    .max(63)
    .meta({
      description: 'Owner of a standby override; required to release a standby that carries one',
    })
    .exactOptional(),
  force: z
    .boolean()
    .meta({ description: 'Apply the status and owner regardless of the recorded owner' })
    .exactOptional(),
})

export type NodeStatusChange = z.infer<typeof NodeStatusChangeSchema>

export const DiskMetricsSchema = z.object({
  mountPoint: z.string().meta({ description: 'Mount point of the disk' }),
  device: z.string().meta({ description: 'Device name' }),
  filesystemType: z.string().meta({ description: 'Filesystem type (e.g., ext4, xfs)' }),
  usedBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Used space in bytes' }),
  totalBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Total space in bytes' }),
})

export type DiskMetrics = z.infer<typeof DiskMetricsSchema>

export const NodeMetricsSchema = z
  .object({
    allocatedCPU: z.uint32().meta({ description: 'Number of allocated CPU cores' }),
    cpuPercent: z.uint32().meta({ description: 'Node CPU usage percentage' }),
    cpuCount: z.uint32().meta({ description: 'Total number of CPU cores on the node' }),
    allocatedMemoryBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Amount of allocated memory in bytes' }),
    memoryUsedBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Node memory used in bytes' }),
    memoryTotalBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Total node memory in bytes' }),
    hugePagesTotal: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Total number of preallocated hugepages on the node' }),
    hugePagesUsed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Number of hugepages in use (total - free)' }),
    hugePagesReserved: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Number of reserved hugepages (committed but not yet faulted)' }),
    hugePageSizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Size of a single hugepage in bytes' }),
    disks: z
      .array(DiskMetricsSchema)
      .meta({ description: 'Detailed metrics for each disk/mount point' }),
  })
  .meta({ description: 'Node metrics' })

export type NodeMetrics = z.infer<typeof NodeMetricsSchema>

export const MachineInfoSchema = z.object({
  cpuFamily: z.string().meta({ description: 'CPU family of the node' }),
  cpuModel: z.string().meta({ description: 'CPU model of the node' }),
  cpuModelName: z.string().meta({ description: 'CPU model name of the node' }),
  cpuArchitecture: z.string().meta({ description: 'CPU architecture of the node' }),
})

export type MachineInfo = z.infer<typeof MachineInfoSchema>

export const NodeSchema = z.object({
  version: z.string().meta({ description: 'Version of the orchestrator' }),
  commit: z.string().meta({ description: 'Commit of the orchestrator' }),
  id: z.string().meta({ description: 'Identifier of the node' }),
  serviceInstanceID: z.string().meta({ description: 'Service instance identifier of the node' }),
  clusterID: z.string().meta({ description: 'Identifier of the cluster' }),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the node status was last changed' }),
  statusOwner: z
    .string()
    .meta({ description: 'Owner recorded by the current standby override' })
    .exactOptional(),
  capabilities: z
    .array(z.string())
    .meta({ description: 'Capabilities of the orchestrator build, for example park-owner' })
    .exactOptional(),
  sandboxCount: z.uint32().meta({ description: 'Number of sandboxes running on the node' }),
  maxSandboxes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
    }),
  outstandingWork: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({
      description:
        'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    }),
  metrics: NodeMetricsSchema,
  createSuccesses: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Number of sandbox create successes' }),
  createFails: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Number of sandbox create fails' }),
  sandboxStartingCount: z.int().meta({ description: 'Number of starting Sandboxes' }),
})

export type Node = z.infer<typeof NodeSchema>

export const NodeSandboxSchema = z.object({
  teamID: z.uuid().meta({ description: 'Identifier of the team' }),
  sandboxID: z.string().meta({ description: 'Identifier of the sandbox' }),
  executionID: z.uuid().meta({ description: 'Identifier of the running execution' }),
  lifecycleHoldUntil: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "Deadline of the operation holding the sandbox's lifecycle, absent when it is not held",
    })
    .exactOptional(),
  networkMode: z
    .string()
    .meta({ description: 'Network the execution runs on, legacy, egress-router or full-router' }),
  volumesAttached: z
    .boolean()
    .meta({ description: 'Whether the sandbox runs with managed volumes attached' }),
})

export type NodeSandbox = z.infer<typeof NodeSandboxSchema>

export const NodeSandboxesSchema = z
  .object({
    nodeID: z.string().meta({ description: 'Identifier of the node' }),
    observedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: "Time the node's sandboxes were read" }),
    items: z.array(NodeSandboxSchema),
  })
  .meta({
    description:
      "The sandboxes the API confirms are running on a node, as the node and the API's records agree on them when read. A guest the node runs for an execution the API records elsewhere, or does not record, is left out.",
  })

export type NodeSandboxes = z.infer<typeof NodeSandboxesSchema>

export const NodeDetailSchema = z.object({
  clusterID: z.string().meta({ description: 'Identifier of the cluster' }),
  version: z.string().meta({ description: 'Version of the orchestrator' }),
  commit: z.string().meta({ description: 'Commit of the orchestrator' }),
  id: z.string().meta({ description: 'Identifier of the node' }),
  serviceInstanceID: z.string().meta({ description: 'Service instance identifier of the node' }),
  machineInfo: MachineInfoSchema,
  status: NodeStatusSchema,
  statusChangedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the node status was last changed' }),
  statusOwner: z
    .string()
    .meta({ description: 'Owner recorded by the current standby override' })
    .exactOptional(),
  capabilities: z
    .array(z.string())
    .meta({ description: 'Capabilities of the orchestrator build, for example park-owner' })
    .exactOptional(),
  sandboxCount: z.uint32().meta({ description: 'Number of sandboxes running on the node' }),
  maxSandboxes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Cached node-scoped sandbox admission limit. Nonpositive values reject creation.',
    }),
  outstandingWork: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({
      description:
        'Cached count of work holds on the node. Zero means idle or not yet reported; it does not by itself authorize deletion.',
    }),
  metrics: NodeMetricsSchema,
  createSuccesses: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Number of sandbox create successes' }),
  createFails: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Number of sandbox create fails' }),
})

export type NodeDetail = z.infer<typeof NodeDetailSchema>

export const IdentifierMaskingDetailsSchema = z.object({
  prefix: z.string().meta({ description: 'Prefix that identifies the token or key type' }),
  valueLength: z.int().meta({ description: 'Length of the token or key' }),
  maskedValuePrefix: z
    .string()
    .meta({ description: 'Prefix used in masked version of the token or key' }),
  maskedValueSuffix: z
    .string()
    .meta({ description: 'Suffix used in masked version of the token or key' }),
})

export type IdentifierMaskingDetails = z.infer<typeof IdentifierMaskingDetailsSchema>

export const TeamAPIKeySchema = z.object({
  id: z.uuid().meta({ description: 'Identifier of the API key' }),
  name: z.string().meta({ description: 'Name of the API key' }),
  mask: IdentifierMaskingDetailsSchema,
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of API key creation' }),
  createdBy: TeamUserSchema.nullable().exactOptional(),
  lastUsed: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Last time this API key was used' })
    .exactOptional(),
})

export type TeamAPIKey = z.infer<typeof TeamAPIKeySchema>

export const CreatedTeamAPIKeySchema = z.object({
  id: z.uuid().meta({ description: 'Identifier of the API key' }),
  key: z.string().meta({ description: 'Raw value of the API key' }),
  mask: IdentifierMaskingDetailsSchema,
  name: z.string().meta({ description: 'Name of the API key' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of API key creation' }),
  createdBy: TeamUserSchema.nullable().exactOptional(),
  lastUsed: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Last time this API key was used' })
    .exactOptional(),
})

export type CreatedTeamAPIKey = z.infer<typeof CreatedTeamAPIKeySchema>

export const NewTeamAPIKeySchema = z.object({
  name: z.string().meta({ description: 'Name of the API key' }),
})

export type NewTeamAPIKey = z.infer<typeof NewTeamAPIKeySchema>

export const UpdateTeamAPIKeySchema = z.object({
  name: z.string().meta({ description: 'New name for the API key' }),
})

export type UpdateTeamAPIKey = z.infer<typeof UpdateTeamAPIKeySchema>

export const AssignedTemplateTagsSchema = z.object({
  tags: z.array(z.string()).meta({ description: 'Assigned tags of the template' }),
  buildID: z.uuid().meta({ description: 'Identifier of the build associated with these tags' }),
})

export type AssignedTemplateTags = z.infer<typeof AssignedTemplateTagsSchema>

export const TemplateTagSchema = z.object({
  tag: z.string().meta({ description: 'The tag name' }),
  buildID: z.uuid().meta({ description: 'Identifier of the build associated with this tag' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the tag was assigned' }),
})

export type TemplateTag = z.infer<typeof TemplateTagSchema>

export const TemplateTagAssignmentSchema = z.object({
  assignmentId: z.uuid().meta({ description: 'Identifier of the tag assignment event.' }),
  buildId: z.uuid().meta({ description: 'Identifier of the assigned build.' }),
  assignedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the tag was assigned to the build.' }),
  buildCreatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the assigned build was created.' }),
  buildFinishedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Time when the assigned build finished.' }),
})

export type TemplateTagAssignment = z.infer<typeof TemplateTagAssignmentSchema>

export const TemplateTagGroupSchema = z.object({
  tag: z.string().meta({ description: 'Template tag name.' }),
  assignments: z
    .array(TemplateTagAssignmentSchema)
    .meta({ description: 'Ready assignment events for this tag, sorted latest first.' }),
  hasMore: z
    .boolean()
    .meta({
      description:
        'Whether more ready assignment events exist beyond the requested assignment limit.',
    }),
})

export type TemplateTagGroup = z.infer<typeof TemplateTagGroupSchema>

export const TemplateTagGroupsResponseSchema = z.object({
  tags: z.array(TemplateTagGroupSchema),
  nextCursor: z
    .string()
    .nullable()
    .meta({
      description:
        'Cursor to pass as `tagsCursor` for the next page, or `null` if there is no next page.',
    }),
})

export type TemplateTagGroupsResponse = z.infer<typeof TemplateTagGroupsResponseSchema>

export const TemplateTagsCountResponseSchema = z.object({
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total distinct ready tags for the template.' }),
})

export type TemplateTagsCountResponse = z.infer<typeof TemplateTagsCountResponseSchema>

export const TemplateTagExistsResponseSchema = z.object({
  exists: z
    .boolean()
    .meta({ description: 'Whether the template tag has at least one ready assignment.' }),
  normalizedTag: z.string().meta({ description: 'Normalized template tag name.' }),
})

export type TemplateTagExistsResponse = z.infer<typeof TemplateTagExistsResponseSchema>

export const TemplateTagAssignmentsResponseSchema = z.object({
  data: z
    .array(TemplateTagAssignmentSchema)
    .meta({ description: 'Ready assignment events for the tag, sorted latest first.' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({
      description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
    }),
})

export type TemplateTagAssignmentsResponse = z.infer<typeof TemplateTagAssignmentsResponseSchema>

export const AssignTemplateTagsRequestSchema = z.object({
  target: z.string().meta({ description: 'Target template in "name:tag" format' }),
  tags: z.array(z.string()).meta({ description: 'Tags to assign to the template' }),
})

export type AssignTemplateTagsRequest = z.infer<typeof AssignTemplateTagsRequestSchema>

export const DeleteTemplateTagsRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the template' }),
  tags: z.array(z.string()).meta({ description: 'Tags to delete' }),
})

export type DeleteTemplateTagsRequest = z.infer<typeof DeleteTemplateTagsRequestSchema>

export const VolumeSchema = z.object({
  volumeID: z.string().meta({ description: 'ID of the volume' }),
  name: z.string().meta({ description: 'Name of the volume' }),
})

export type Volume = z.infer<typeof VolumeSchema>

export const VolumeAndTokenSchema = z.object({
  volumeID: z.string().meta({ description: 'ID of the volume' }),
  name: z.string().meta({ description: 'Name of the volume' }),
  token: z.string().meta({ description: 'Auth token to use for interacting with volume content' }),
  domain: z
    .string()
    .meta({
      description:
        'Domain to use as the destination for volume content requests,\nreplacing the default `api.<E2B_DOMAIN>`. Only returned when the\nteam is connected to a custom (BYOC) cluster; absent otherwise, in\nwhich case the default domain is used.\n',
    })
    .exactOptional(),
})

export type VolumeAndToken = z.infer<typeof VolumeAndTokenSchema>

export const NewVolumeSchema = z.object({
  name: z
    .string()
    .regex(/^[a-zA-Z0-9_-]+$/)
    .meta({ description: 'Name of the volume' }),
})

export type NewVolume = z.infer<typeof NewVolumeSchema>

export const SecretMetadataSchema = z
  .record(z.string(), z.string().max(1024))
  .meta({
    description:
      "Customer metadata of the secret. Always present, empty when unset. At most 32 entries; keys are limited to 128 bytes, values to 1024 bytes, and a secret's metadata to 8192 bytes in total.\n",
  })

export type SecretMetadata = z.infer<typeof SecretMetadataSchema>

export const SecretSchema = z
  .object({
    secretID: z.string().meta({ description: 'Identifier of the secret' }),
    name: z.string().meta({ description: 'Name of the secret, unique within the project' }),
    currentVersion: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Version served to readers that do not name one' }),
    metadata: SecretMetadataSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the secret was created' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the secret was last updated' }),
  })
  .meta({ description: 'Metadata of a secret. It never carries the secret value.' })

export type Secret = z.infer<typeof SecretSchema>

export const NewSecretSchema = z.object({
  name: z
    .string()
    .regex(/^[a-zA-Z0-9_-]+$/)
    .min(1)
    .max(128)
    .meta({
      description:
        'Name of the secret, unique within the project. Names are lower-cased before storage and returned in that canonical form; the sec_ prefix is reserved for secret identifiers.\n',
    }),
  value: z
    .string()
    .meta({
      description:
        "Runtime marker stored as the secret's first version. The runtime resolves it to a value at sandbox egress.",
    }),
  metadata: SecretMetadataSchema.exactOptional(),
})

export type NewSecret = z.infer<typeof NewSecretSchema>

export const SecretUpdateSchema = z.object({
  value: z
    .string()
    .meta({
      description:
        "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
    }),
  metadata: SecretMetadataSchema.exactOptional(),
})

export type SecretUpdate = z.infer<typeof SecretUpdateSchema>

export const SandboxEventSchema = z
  .object({
    id: z.uuid().meta({ description: 'Event unique identifier' }),
    version: z.string().meta({ description: 'Event structure version' }),
    type: z.string().meta({ description: 'Event name' }),
    eventCategory: z
      .string()
      .meta({
        description: "Category of the event (e.g., 'lifecycle', 'process', etc.)",
        deprecated: true,
      })
      .exactOptional(),
    eventLabel: z
      .string()
      .meta({
        description:
          "Label for the specific event type (e.g., 'sandbox_started', 'process_oom', etc.)",
        deprecated: true,
      })
      .exactOptional(),
    eventData: z
      .object({})
      .nullable()
      .meta({ description: 'Optional JSON data associated with the event' })
      .exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the event' }),
    sandboxId: z.string().meta({ description: 'Unique identifier for the sandbox' }),
    sandboxExecutionId: z
      .string()
      .meta({ description: 'Unique identifier for the sandbox execution' }),
    sandboxTemplateId: z
      .string()
      .meta({ description: 'Unique identifier for the sandbox template' }),
    sandboxBuildId: z.string().meta({ description: 'Unique identifier for the sandbox build' }),
    sandboxTeamId: z.uuid().meta({ description: 'Team identifier associated with the sandbox' }),
  })
  .meta({ description: 'Sandbox event' })

export type SandboxEvent = z.infer<typeof SandboxEventSchema>

export const WebhookCreateSchema = z
  .object({
    name: z.string(),
    url: z.url(),
    events: z.array(z.string()),
    enabled: z.boolean().default(true).exactOptional(),
    signatureSecret: z.string().meta({ description: 'Secret used to sign the webhook payloads' }),
  })
  .meta({ description: 'Configuration for registering new webhooks' })

export type WebhookCreate = z.infer<typeof WebhookCreateSchema>

export const WebhookCreationSchema = z
  .object({
    id: z.string().meta({ description: 'Webhook unique identifier' }),
    name: z.string().meta({ description: 'Webhook user friendly name' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the template was created' }),
    teamId: z.string().meta({ description: 'Unique identifier for the team' }),
    url: z.url(),
    enabled: z.boolean(),
    events: z.array(z.string()),
  })
  .meta({ description: 'Webhook creation response' })

export type WebhookCreation = z.infer<typeof WebhookCreationSchema>

export const WebhookDetailSchema = z
  .object({
    id: z.string().meta({ description: 'Webhook unique identifier' }),
    teamId: z.string().meta({ description: 'Unique identifier for the team' }),
    name: z.string().meta({ description: 'Webhook user friendly name' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the template was created' }),
    url: z.url(),
    enabled: z.boolean(),
    events: z.array(z.string()),
  })
  .meta({ description: 'Webhook detail response' })

export type WebhookDetail = z.infer<typeof WebhookDetailSchema>

export const WebhookConfigurationSchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    name: z.string().meta({ description: 'Webhook user friendly name' }).exactOptional(),
    url: z.url().exactOptional(),
    events: z.array(z.string()).exactOptional(),
    signatureSecret: z
      .string()
      .meta({ description: 'Secret used to sign the webhook payloads' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for updating existing webhooks' })

export type WebhookConfiguration = z.infer<typeof WebhookConfigurationSchema>

export const WebhookDeliverySchema = z
  .object({
    id: z.uuid().meta({ description: 'Delivery attempt identifier' }),
    teamId: z.uuid().meta({ description: 'Team identifier' }),
    webhookId: z.uuid().meta({ description: 'Webhook configuration identifier' }),
    eventId: z.uuid().meta({ description: 'Sandbox event identifier' }),
    sandboxId: z.string().meta({ description: 'Sandbox identifier' }),
    eventType: z.string().meta({ description: 'Sandbox event type' }),
    status: z.enum(['success', 'failed']).meta({ description: 'Delivery attempt status' }),
    durationMs: z.int32().meta({ description: 'Delivery request duration in milliseconds' }),
    requestBody: z.string().meta({ description: 'Serialized webhook request body' }),
    requestHeaders: z
      .string()
      .meta({ description: 'JSON-encoded request headers with sensitive values redacted' }),
    requestUrl: z.url().meta({ description: 'URL attempted for this delivery' }),
    responseBody: z
      .string()
      .nullable()
      .meta({ description: 'Truncated response body, if a response was received' })
      .exactOptional(),
    responseHeaders: z
      .string()
      .nullable()
      .meta({ description: 'JSON-encoded response headers, if a response was received' })
      .exactOptional(),
    responseHttpStatusCode: z
      .int32()
      .nullable()
      .meta({ description: 'HTTP response status code, if a response was received' })
      .exactOptional(),
    errorClass: z
      .enum([
        'http_error',
        'dns_error',
        'timeout',
        'transport_error',
        'request_error',
        'signature_error',
        'canceled',
      ])
      .nullable()
      .meta({ description: 'Machine-readable non-HTTP or HTTP failure class' }),
    errorMessage: z
      .string()
      .nullable()
      .meta({ description: 'Error message for failures without a useful response body' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the delivery attempt started' }),
  })
  .meta({ description: 'Webhook delivery attempt' })

export type WebhookDelivery = z.infer<typeof WebhookDeliverySchema>

export const WebhookDeliveryDurationStatsSchema = z
  .object({ minimum: z.number(), average: z.number(), maximum: z.number() })
  .meta({ description: 'Webhook delivery duration statistics in milliseconds' })

export type WebhookDeliveryDurationStats = z.infer<typeof WebhookDeliveryDurationStatsSchema>

export const WebhookDeliveryStatsBucketSchema = z
  .object({
    timestamp: z.iso.datetime({ offset: true }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    failed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    durationMs: WebhookDeliveryDurationStatsSchema,
  })
  .meta({ description: 'Webhook delivery stats for a time bucket' })

export type WebhookDeliveryStatsBucket = z.infer<typeof WebhookDeliveryStatsBucketSchema>

export const WebhookDeliveryStatsSchema = z
  .object({
    buckets: z.array(WebhookDeliveryStatsBucketSchema),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    failed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    durationMs: WebhookDeliveryDurationStatsSchema,
  })
  .meta({ description: 'Webhook delivery aggregate stats' })

export type WebhookDeliveryStats = z.infer<typeof WebhookDeliveryStatsSchema>

export const WebhookDeliveryGroupSchema = z
  .object({
    eventId: z.uuid(),
    eventType: z.string(),
    sandboxId: z.string(),
    attempts: z.array(WebhookDeliverySchema),
  })
  .meta({ description: 'Webhook delivery attempts grouped by sandbox event' })

export type WebhookDeliveryGroup = z.infer<typeof WebhookDeliveryGroupSchema>

export const WebhookDeliveriesListPayloadSchema = z
  .object({
    data: z.array(WebhookDeliveryGroupSchema),
    nextCursor: z
      .string()
      .nullable()
      .meta({
        description: 'Cursor to pass to the next list request, or null when there is no next page.',
      }),
  })
  .meta({ description: 'Paginated webhook delivery attempts grouped by event' })

export type WebhookDeliveriesListPayload = z.infer<typeof WebhookDeliveriesListPayloadSchema>

export const ManagementClusterProjectsSchema = z.object({ project_ids: z.array(z.uuid()) })

export type ManagementClusterProjects = z.infer<typeof ManagementClusterProjectsSchema>

export const SandboxSettingsSchema = z.object({
  defaultAllowPublicTraffic: z
    .boolean()
    .meta({
      description:
        'Whether new sandboxes without an explicit network.allowPublicTraffic accept traffic without a traffic access token. Omission uses the public default. Existing sandboxes, resumes and forks keep their settings.',
    })
    .exactOptional(),
  defaultExposeLocalhostPorts: z
    .boolean()
    .meta({
      description:
        'Whether new sandboxes without an explicit network.exposeLocalhostPorts make services listening only on loopback reachable through sandbox URLs. Omission exposes them. Existing sandboxes, resumes and forks keep their settings.',
    })
    .exactOptional(),
})

export type SandboxSettings = z.infer<typeof SandboxSettingsSchema>

export const ProjectSettingsSchema = z
  .object({ sandboxSettings: SandboxSettingsSchema })
  .meta({ description: "The project's stored settings. PUT replaces the complete document." })

export type ProjectSettings = z.infer<typeof ProjectSettingsSchema>

export const ManagementProjectSettingsRequestSchema = z.object({
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n))
    .meta({
      description:
        'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
    }),
  settings: ProjectSettingsSchema,
})

export type ManagementProjectSettingsRequest = z.infer<
  typeof ManagementProjectSettingsRequestSchema
>

export const ManagementProjectUpsertRequestSchema = z
  .object({
    cluster_id: z
      .uuid()
      .meta({
        description:
          "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
      })
      .exactOptional(),
    name: z.string().min(1).max(255),
    slug: z
      .string()
      .min(1)
      .max(63)
      .meta({
        description:
          'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
      }),
    email: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Contact address recorded on the project.' }),
  })
  .meta({
    description:
      "The properties of a project this side stores. Name, slug and email are synchronized on every accepted push. The cluster is fixed at creation.\n\nA project's tier is not among them, and this side assigns none. Limits arrive separately and in full through managementUpsertProjectLimits.",
  })

export type ManagementProjectUpsertRequest = z.infer<typeof ManagementProjectUpsertRequestSchema>

export const ManagementProjectSchema = z.intersection(
  ManagementProjectUpsertRequestSchema,
  z.object({ id: z.uuid() }),
)

export type ManagementProject = z.infer<typeof ManagementProjectSchema>

export const ManagementProjectMemberIdentitySchema = z.object({
  issuer: z.string().min(1).max(2048),
  subject: z.string().min(1).max(2048),
})

export type ManagementProjectMemberIdentity = z.infer<typeof ManagementProjectMemberIdentitySchema>

export const ManagementProjectMemberApplyRequestSchema = z.object({
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n)),
  present: z.boolean(),
  is_default: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
    })
    .exactOptional(),
  role: z
    .enum(['owner', 'member', 'viewer'])
    .meta({
      description:
        "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
    })
    .exactOptional(),
  identities: z.array(ManagementProjectMemberIdentitySchema).max(16).exactOptional(),
})

export type ManagementProjectMemberApplyRequest = z.infer<
  typeof ManagementProjectMemberApplyRequestSchema
>

export const ManagementDecidedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'When the caller decided this revision, in RFC 3339. Stored with the revision and used to measure how long the decision took to apply here. Omit it when the caller does not know; the delivery is then counted as origin unknown rather than as zero lag.',
  })

export type ManagementDecidedAt = z.infer<typeof ManagementDecidedAtSchema>

export const ManagementProjectBlockRequestSchema = z
  .object({
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({
        description:
          'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
      }),
    blocked: z.boolean().meta({ description: 'Whether the project is refused billable work.' }),
    reason: z
      .string()
      .meta({
        description: 'Reason included in blocked-request errors. Cleared when blocked is false.',
      })
      .exactOptional(),
    decided_at: ManagementDecidedAtSchema.exactOptional(),
  })
  .meta({
    description:
      'Desired project block state. A newer revision replaces the state, including any intervening manual block or unblock.',
  })

export type ManagementProjectBlockRequest = z.infer<typeof ManagementProjectBlockRequestSchema>

export const ManagementProjectBanRequestSchema = z
  .object({
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({
        description:
          'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
      }),
    banned: z.boolean().meta({ description: 'Whether the project is refused at authentication.' }),
    decided_at: ManagementDecidedAtSchema.exactOptional(),
  })
  .meta({
    description:
      'Desired project ban state. A newer revision replaces the state, including any intervening manual ban or unban.',
  })

export type ManagementProjectBanRequest = z.infer<typeof ManagementProjectBanRequestSchema>

export const ManagementProjectLimitsSchema = z
  .union([z.any(), z.any()])
  .meta({
    description:
      "A project's effective limits, already resolved by the caller. Every field is absolute: this side stores what it is given and performs no arithmetic of its own.\n\nThe minimums below are the contract for what a limit may be, at least as strict as the CHECK constraints on default_limits. project_limits stores the same values under looser constraints on purpose — it is a push target, and a floor that only rejects the impossible keeps a future decision about what is allowed a change to this schema rather than a migration.\n\n`max_disk_size_mb` and `max_free_disk_size_mb` are one ceiling under two names, and either name alone carries it. A caller that sends both must send them equal; a caller that sends neither is refused. Sending both is what a caller does while receivers older than the second name are still running.",
  })

export type ManagementProjectLimits = z.infer<typeof ManagementProjectLimitsSchema>

export const ClusterIDParamsSchema = z.uuid()
export const RigIDParamsSchema = z.string()
export const TemplateIDParamsSchema = z.string()
export const BuildIDParamsSchema = z.string()
export const SandboxIDParamsSchema = z.string()
export const TeamIDParamsSchema = z.string()
export const NodeIDParamsSchema = z.string()
export const ApiKeyIDParamsSchema = z.string()
export const AliasIDParamsSchema = z.uuid()
export const SnapshotIDParamsSchema = z
  .string()
  .meta({ description: 'Identifier of the snapshot (template ID)' })
export const TagParamsSchema = z.string().meta({ description: 'Tag name' })
export const TagQueryParamsSchema = z.string().min(1)
export const TagAssignmentLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(25),
  )
  .default(6)
export const TagGroupsLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100),
  )
  .default(25)
export const TagGroupsCursorParamsSchema = z.string()
export const TagGroupsSearchParamsSchema = z
  .string()
  .regex(/^[a-z0-9._-]*$/)
  .max(64)
export const TagGroupsSortParamsSchema = z
  .enum(['latest_desc', 'latest_asc', 'name_asc', 'name_desc'])
  .default('latest_desc')
export const TagAssignmentsLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100),
  )
  .default(50)
export const TagAssignmentsCursorParamsSchema = z.string()
export const PaginationLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100),
  )
  .default(100)
export const PaginationNextTokenParamsSchema = z.string()
export const TemplatesSearchParamsSchema = z.string().max(256)
export const TemplatesSortParamsSchema = z
  .enum(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc'])
  .default('created_at_desc')
export const TemplatesPublicParamsSchema = z.stringbool()
export const TemplatesCursorParamsSchema = z.string()
export const TemplatesLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100),
  )
  .default(50)
export const BuildIDOrTemplateParamsSchema = z.string()
export const BuildStatusesParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(BuildStatusSchema),
  ),
)
export const TemplateBuildStatusesParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(TemplateBuildStatusSchema).refine((val) => new Set(val).size === val.length),
  ),
)
export const TemplateBuildTagsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).max(100),
  ),
)
export const BuildsCursorParamsSchema = z.string()
export const BuildsLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100),
  )
  .default(50)
export const BuildIDsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.uuid()).max(100),
  ),
)
export const VolumeIDParamsSchema = z.string()
export const SecretIDParamsSchema = z
  .string()
  .meta({
    description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
  })
export const WebhookIDParamsSchema = z.uuid()
export const IdempotencyKeyParamsSchema = z
  .string()
  .regex(/^[a-z0-9-]+$/)
  .min(1)
  .max(255)

export const ShouldRetryHeaderSchema = z.boolean()
export const XNextTokenHeaderSchema = z.string()
export const XTotalRunningHeaderSchema = z.int32()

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
      schema: z.int().min(0),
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
  param: z.object({ teamID: z.string() }),
  query: z.object({
    start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    end: z.coerce
      .bigint()
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
      })
      .exactOptional(),
  }),
  response: z.array(TeamMetricSchema),
})

export const getTeamsTeamIDMetricsMaxHandler = defineHandler({
  param: z.object({ teamID: z.string() }),
  query: z.object({
    start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    end: z.coerce
      .bigint()
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
      })
      .exactOptional(),
    metric: z.enum(['concurrent_sandboxes', 'sandbox_start_rate']),
  }),
  response: MaxTeamMetricSchema,
})

export const getUnstableTeamsTeamIDStatusHandler = defineHandler({
  param: z.object({ teamID: z.string() }),
  response: TeamStatusResponseSchema,
})

export const getUnstableTeamsTeamIDLimitsHandler = defineHandler({
  param: z.object({ teamID: z.string() }),
  response: TeamLimitsResponseSchema,
})

export const getUnstableSandboxesSandboxIDRecordHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  response: SandboxRecordSchema,
})

export const getUnstableTemplatesSearchHandler = defineHandler({
  query: z.object({
    search: z.string().max(256).exactOptional(),
    sort: z
      .enum(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc'])
      .default('created_at_desc')
      .exactOptional(),
    public: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: TemplateSearchResponseSchema,
})

export const getUnstableBuildsHandler = defineHandler({
  query: z.object({
    build_id_or_template: z.string().exactOptional(),
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(BuildStatusSchema),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: BuildsListResponseSchema,
})

export const getUnstableBuildsStatusesHandler = defineHandler({
  query: z.object({
    build_ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()).max(100),
    ),
  }),
  response: BuildsStatusesResponseSchema,
})

export const getUnstableBuildsBuildIDHandler = defineHandler({
  param: z.object({ buildID: z.string() }),
  response: BuildInfoSchema,
})

export const getUnstableAdminSandboxesSandboxIDOverviewHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  response: AdminSandboxOverviewSchema,
})

export const getUnstableAdminSandboxesSandboxIDBuildsHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  query: z.object({
    statusGroup: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AdminSandboxBuildStatusGroupSchema),
      )
      .exactOptional(),
    tag: z.string().min(1).default('default').exactOptional(),
    order: OrderDirectionSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: AdminSandboxBuildListSchema,
})

export const postUnstableAdminSandboxesSandboxIDBuildsRestoreHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: AdminSandboxBuildRestoreRequestSchema,
  response: AdminSandboxBuildRestoreResultSchema,
})

export const getUnstableManagementTelemetryNamesHandler = defineHandler({
  response: TelemetryNamesSchema,
})

export const deleteUnstableManagementClustersClusterIDHandler = defineHandler({
  param: z.object({ clusterID: z.uuid() }),
})

export const deleteUnstableManagementClustersClusterIDRegistrationHandler = defineHandler({
  param: z.object({ clusterID: z.uuid() }),
})

export const getUnstableManagementClustersClusterIDProjectsHandler = defineHandler({
  param: z.object({ clusterID: z.uuid() }),
  response: ManagementClusterProjectsSchema,
})

export const putUnstableManagementClustersClusterIDDeletionHandler = defineHandler({
  param: z.object({ clusterID: z.uuid() }),
})

export const getUnstableManagementClustersClusterIDDestroyReadinessHandler = defineHandler({
  param: z.object({ clusterID: z.uuid() }),
})

export const putUnstableManagementProjectsProjectIDHandler = defineHandler({
  param: z.object({ projectID: z.uuid() }),
  json: ManagementProjectUpsertRequestSchema,
  response: ManagementProjectSchema,
})

export const deleteUnstableManagementProjectsProjectIDHandler = defineHandler({
  param: z.object({ projectID: z.uuid() }),
})

export const putUnstableManagementProjectsProjectIDMembersUserIDHandler = defineHandler({
  param: z.object({ projectID: z.uuid(), userID: z.uuid() }),
  json: ManagementProjectMemberApplyRequestSchema,
})

export const putUnstableManagementProjectsProjectIDLimitsHandler = defineHandler({
  param: z.object({ projectID: z.uuid() }),
  json: ManagementProjectLimitsSchema,
})

export const putUnstableManagementProjectsProjectIDSettingsHandler = defineHandler({
  param: z.object({ projectID: z.uuid() }),
  json: ManagementProjectSettingsRequestSchema,
})

export const putUnstableManagementProjectsProjectIDBlockHandler = defineHandler({
  param: z.object({ projectID: z.uuid() }),
  json: ManagementProjectBlockRequestSchema,
})

export const putUnstableManagementProjectsProjectIDBanHandler = defineHandler({
  param: z.object({ projectID: z.uuid() }),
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
  param: z.object({ teamID: z.uuid() }),
  response: AdminTeamSchema,
})

export const putUnstableAdminTeamsTeamIDSchedulingLabelsHandler = defineHandler({
  param: z.object({ teamID: z.uuid() }),
  json: AdminTeamSchedulingLabelsSchema,
  response: AdminTeamSchedulingLabelsSchema,
})

export const putUnstableAdminTeamsTeamIDBanHandler = defineHandler({
  param: z.object({ teamID: z.uuid() }),
  response: AdminTeamBanResultSchema,
})

export const deleteUnstableAdminTeamsTeamIDBanHandler = defineHandler({
  param: z.object({ teamID: z.uuid() }),
})

export const getUnstableAdminClustersTeamCountsHandler = defineHandler({
  response: ClusterTeamCountListSchema,
})

export const getUnstableAdminClustersClusterIDTeamsHandler = defineHandler({
  param: z.object({ clusterID: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    sortBy: z.enum(['createdAt', 'name']).default('createdAt').exactOptional(),
    sortOrder: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: ClusterTeamListResponseSchema,
})

export const getUnstableAdminTemplatesAliasesHandler = defineHandler({
  query: z.object({
    search: z.string().min(1),
    nextToken: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(AdminTemplateAliasesSchema),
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
  param: z.object({ aliasID: z.uuid() }),
  response: AdminTemplateAliasDeletedSchema,
})

export const postUnstableAdminTemplatesDefaultsHandler = defineHandler({
  json: AdminDefaultTemplateCreateRequestSchema,
  response: AdminDefaultTemplateSchema,
})

export const deleteUnstableAdminTemplatesDefaultsTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
})

export const patchUnstableAdminTemplatesDefaultsTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  json: AdminDefaultTemplateUpdateRequestSchema,
  response: AdminDefaultTemplateSchema,
})

export const getUnstableAdminTemplatesLookupHandler = defineHandler({
  query: z.object({ query: z.string().min(1) }),
  response: AdminTemplateLookupSchema,
})

export const getSandboxesHandler = defineHandler({
  query: z.object({ metadata: z.string().exactOptional() }),
  response: z.array(ListedSandboxSchema),
})

export const postSandboxesHandler = defineHandler({
  json: NewSandboxSchema,
  response: SandboxSchema,
})

export const getSandboxesMetricsHandler = defineHandler({
  query: z.object({
    sandbox_ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string())
        .max(100)
        .refine((val) => new Set(val).size === val.length),
    ),
  }),
  response: SandboxesWithMetricsSchema,
})

export const getSandboxesSandboxIDLogsHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  query: z.object({
    start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: SandboxLogsSchema,
})

export const getSandboxesSandboxIDHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  response: SandboxDetailSchema,
})

export const deleteSandboxesSandboxIDHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
})

export const getSandboxesSandboxIDMetricsHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  query: z.object({
    start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    end: z.coerce
      .bigint()
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
      })
      .exactOptional(),
  }),
  response: z.array(SandboxMetricSchema),
})

export const postSandboxesSandboxIDPauseHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: SandboxPauseRequestSchema,
})

export const postSandboxesSandboxIDResumeHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: ResumedSandboxSchema,
  response: SandboxSchema,
})

export const postSandboxesSandboxIDForkHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: SandboxForkRequestSchema,
  response: z.array(SandboxForkResultSchema),
})

export const postSandboxesSandboxIDConnectHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: ConnectSandboxSchema,
  response: SandboxSchema,
})

export const postSandboxesSandboxIDTimeoutHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: SandboxTimeoutRequestSchema,
})

export const putSandboxesSandboxIDPausedRetentionHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: SandboxPausedRetentionRequestSchema,
})

export const putSandboxesSandboxIDNetworkHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: SandboxNetworkUpdateConfigSchema,
})

export const postSandboxesSandboxIDRefreshesHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: SandboxRefreshRequestSchema,
})

export const postSandboxesSandboxIDSnapshotsHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  header: z.object({
    'idempotency-key': z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .min(1)
      .max(255)
      .exactOptional(),
  }),
  json: SandboxSnapshotRequestSchema,
  response: SnapshotInfoSchema,
})

export const getV2SandboxesHandler = defineHandler({
  query: z.object({
    metadata: z.string().exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SandboxStateSchema),
      )
      .exactOptional(),
    order: OrderDirectionSchema.exactOptional(),
    startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    template: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(ListedSandboxSchema),
})

export const postV2SandboxesHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .min(1)
      .max(255)
      .exactOptional(),
  }),
  json: NewSandboxV2Schema,
  response: SandboxSchema,
})

export const getV2SandboxesSandboxIDLogsHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  query: z.object({
    cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(1000),
      )
      .default(1000)
      .exactOptional(),
    direction: LogsDirectionSchema.exactOptional(),
    level: LogLevelSchema.exactOptional(),
    search: z.string().max(256).exactOptional(),
  }),
  response: SandboxLogsV2ResponseSchema,
})

export const postV2SandboxesSandboxIDConnectHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  json: ConnectSandboxV2Schema,
  response: SandboxSchema,
})

export const getV2TemplatesHandler = defineHandler({
  query: z.object({
    teamID: z
      .string()
      .meta({ description: 'Identifier of the team, as its UUID or its public project ID (prj_)' })
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(TemplateSchema),
})

export const postV2TemplatesTemplateIDBuildsBuildIDHandler = defineHandler({
  param: z.object({ templateID: z.string(), buildID: z.string() }),
  header: z.object({
    'idempotency-key': z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .min(1)
      .max(255)
      .exactOptional(),
  }),
  json: TemplateBuildStartV2Schema,
})

export const getV2TemplatesTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  response: TemplateV2Schema,
})

export const patchV2TemplatesTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  json: TemplateUpdateRequestSchema,
  response: TemplateUpdateResponseSchema,
})

export const getSnapshotsHandler = defineHandler({
  query: z.object({
    sandboxID: z
      .string()
      .meta({ description: 'Filter snapshots by source sandbox ID' })
      .exactOptional(),
    name: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  response: z.array(SnapshotInfoSchema),
})

export const postV3TemplatesHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .min(1)
      .max(255)
      .exactOptional(),
  }),
  json: TemplateBuildRequestV3Schema,
  response: TemplateRequestResponseV3Schema,
})

export const getTemplatesTemplateIDFilesHashHandler = defineHandler({
  param: z.object({
    templateID: z.string(),
    hash: z
      .string()
      .regex(/^[0-9a-f]{64}$/)
      .meta({ description: 'Hash of the files (lowercase hex SHA-256)' }),
  }),
  response: TemplateBuildFileUploadSchema,
})

export const getTemplatesHandler = defineHandler({
  query: z.object({
    teamID: z
      .string()
      .meta({ description: 'Identifier of the team, as its UUID or its public project ID (prj_)' })
      .exactOptional(),
  }),
  response: z.array(TemplateSchema),
})

export const getTemplatesTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: TemplateWithBuildsSchema,
})

export const deleteTemplatesTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
})

export const patchTemplatesTemplateIDHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  json: TemplateUpdateRequestSchema,
})

export const getTemplatesTemplateIDBuildsHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TemplateBuildStatusSchema).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(100),
      )
      .exactOptional(),
  }),
  response: z.array(TemplateBuildWithTagsSchema),
})

export const getTemplatesTemplateIDBuildsBuildIDStatusHandler = defineHandler({
  param: z.object({ templateID: z.string(), buildID: z.string() }),
  query: z.object({
    logsOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(100),
      )
      .default(100)
      .exactOptional(),
    level: LogLevelSchema.exactOptional(),
  }),
  response: TemplateBuildInfoSchema,
})

export const getTemplatesTemplateIDBuildsBuildIDLogsHandler = defineHandler({
  param: z.object({ templateID: z.string(), buildID: z.string() }),
  query: z.object({
    cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(100),
      )
      .default(100)
      .exactOptional(),
    direction: LogsDirectionSchema.exactOptional(),
    level: LogLevelSchema.exactOptional(),
    source: LogsSourceSchema.exactOptional(),
  }),
  response: TemplateBuildLogsResponseSchema,
})

export const postTemplatesTagsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .min(1)
      .max(255)
      .exactOptional(),
  }),
  json: AssignTemplateTagsRequestSchema,
  response: AssignedTemplateTagsSchema,
})

export const deleteTemplatesTagsHandler = defineHandler({ json: DeleteTemplateTagsRequestSchema })

export const getTemplatesTemplateIDTagsHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  response: z.array(TemplateTagSchema),
})

export const getTemplatesTemplateIDTagsGroupsHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  query: z.object({
    assignmentLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(25),
      )
      .default(6)
      .exactOptional(),
    tagsLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    tagsCursor: z.string().exactOptional(),
    search: z
      .string()
      .regex(/^[a-z0-9._-]*$/)
      .max(64)
      .exactOptional(),
    sort: z
      .enum(['latest_desc', 'latest_asc', 'name_asc', 'name_desc'])
      .default('latest_desc')
      .exactOptional(),
  }),
  response: TemplateTagGroupsResponseSchema,
})

export const getTemplatesTemplateIDTagsCountHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  response: TemplateTagsCountResponseSchema,
})

export const getTemplatesTemplateIDTagsExistsHandler = defineHandler({
  param: z.object({ templateID: z.string() }),
  query: z.object({ tag: z.string().min(1) }),
  response: TemplateTagExistsResponseSchema,
})

export const getTemplatesTemplateIDTagsTagAssignmentsHandler = defineHandler({
  param: z.object({ templateID: z.string(), tag: z.string().meta({ description: 'Tag name' }) }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
  }),
  response: TemplateTagAssignmentsResponseSchema,
})

export const getTemplatesAliasesAliasHandler = defineHandler({
  param: z.object({ alias: z.string().meta({ description: 'Template alias' }) }),
  response: TemplateAliasResponseSchema,
})

export const getDefaultTemplatesHandler = defineHandler({ response: z.array(TemplateSchema) })

export const getNodesHandler = defineHandler({
  query: z.object({ clusterID: z.uuid().exactOptional() }),
  response: z.array(NodeSchema),
})

export const getNodesNodeIDHandler = defineHandler({
  param: z.object({ nodeID: z.string() }),
  query: z.object({ clusterID: z.uuid().exactOptional() }),
  response: NodeDetailSchema,
})

export const postNodesNodeIDHandler = defineHandler({
  param: z.object({ nodeID: z.string() }),
  json: NodeStatusChangeSchema,
})

export const getNodesNodeIDSandboxesHandler = defineHandler({
  param: z.object({ nodeID: z.string() }),
  query: z.object({ clusterID: z.uuid().exactOptional() }),
  response: NodeSandboxesSchema,
})

export const postAdminTeamsTeamIDSandboxesKillHandler = defineHandler({
  param: z.object({ teamID: z.uuid() }),
  response: AdminSandboxKillResultSchema,
})

export const getAdminSandboxesRunningCountsHandler = defineHandler({
  response: AdminTeamRunningSandboxCountsSchema,
})

export const getAdminSandboxesSandboxIDHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  response: AdminSandboxSchema,
})

export const postAdminTeamsTeamIDBuildsCancelHandler = defineHandler({
  param: z.object({ teamID: z.uuid() }),
  response: AdminBuildCancelResultSchema,
})

export const getAdminTeamsTeamIDApiKeysHandler = defineHandler({
  param: z.object({ teamID: z.uuid() }),
  response: z.array(TeamAPIKeySchema),
})

export const postAdminTeamsTeamIDApiKeysHandler = defineHandler({
  param: z.object({ teamID: z.uuid() }),
  json: NewTeamAPIKeySchema,
  response: CreatedTeamAPIKeySchema,
})

export const deleteAdminTeamsTeamIDApiKeysApiKeyIDHandler = defineHandler({
  param: z.object({ teamID: z.uuid(), apiKeyID: z.string() }),
})

export const getApiKeysHandler = defineHandler({ response: z.array(TeamAPIKeySchema) })

export const postApiKeysHandler = defineHandler({
  json: NewTeamAPIKeySchema,
  response: CreatedTeamAPIKeySchema,
})

export const deleteApiKeysApiKeyIDHandler = defineHandler({
  param: z.object({ apiKeyID: z.string() }),
})

export const patchApiKeysApiKeyIDHandler = defineHandler({
  param: z.object({ apiKeyID: z.string() }),
  json: UpdateTeamAPIKeySchema,
})

export const getVolumesHandler = defineHandler({ response: z.array(VolumeSchema) })

export const postVolumesHandler = defineHandler({
  json: NewVolumeSchema,
  response: VolumeAndTokenSchema,
})

export const getVolumesVolumeIDHandler = defineHandler({
  param: z.object({ volumeID: z.string() }),
  response: VolumeAndTokenSchema,
})

export const deleteVolumesVolumeIDHandler = defineHandler({
  param: z.object({ volumeID: z.string() }),
})

export const getSecretsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.array(SecretSchema),
})

export const postSecretsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .min(1)
      .max(255)
      .exactOptional(),
  }),
  json: NewSecretSchema,
  response: SecretSchema,
})

export const getSecretsSecretIDHandler = defineHandler({
  param: z.object({
    secretID: z
      .string()
      .meta({
        description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      }),
  }),
  response: SecretSchema,
})

export const postSecretsSecretIDHandler = defineHandler({
  param: z.object({
    secretID: z
      .string()
      .meta({
        description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      }),
  }),
  json: SecretUpdateSchema,
  response: SecretSchema,
})

export const deleteSecretsSecretIDHandler = defineHandler({
  param: z.object({
    secretID: z
      .string()
      .meta({
        description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
      }),
  }),
})

export const getClustersClusterIDRigsHandler = defineHandler({
  param: z.object({ clusterID: z.uuid() }),
  response: z.array(RigSchema),
})

export const putClustersClusterIDRigsRigIDCapacityHandler = defineHandler({
  param: z.object({ clusterID: z.uuid(), rigID: z.string() }),
  json: RigCapacityChangeSchema,
})

export const deleteClustersClusterIDRigsInstancesInstanceIDHandler = defineHandler({
  param: z.object({ clusterID: z.uuid(), instanceID: z.string() }),
  query: z.object({ decrementDesired: z.stringbool() }),
})

export const getClustersClusterIDRigsRigIDInstancesHandler = defineHandler({
  param: z.object({ clusterID: z.uuid(), rigID: z.string() }),
  response: z.array(RigInstanceSchema),
})

export const getClustersClusterIDRigsRigIDErrorsHandler = defineHandler({
  param: z.object({ clusterID: z.uuid(), rigID: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
  }),
  response: z.array(RigErrorSchema),
})

export const getEventsSandboxesSandboxIDHandler = defineHandler({
  param: z.object({ sandboxID: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    orderAsc: z.stringbool().default(false).exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(SandboxEventSchema),
})

export const getEventsSandboxesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    orderAsc: z.stringbool().default(false).exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(SandboxEventSchema),
})

export const getEventsWebhooksHandler = defineHandler({ response: z.array(WebhookDetailSchema) })

export const postEventsWebhooksHandler = defineHandler({
  json: WebhookCreateSchema,
  response: WebhookCreationSchema,
})

export const getEventsWebhooksWebhookIDHandler = defineHandler({
  param: z.object({ webhookID: z.uuid() }),
  response: WebhookDetailSchema,
})

export const deleteEventsWebhooksWebhookIDHandler = defineHandler({
  param: z.object({ webhookID: z.uuid() }),
})

export const patchEventsWebhooksWebhookIDHandler = defineHandler({
  param: z.object({ webhookID: z.uuid() }),
  json: WebhookConfigurationSchema,
  response: WebhookDetailSchema,
})

export const getEventsWebhooksWebhookIDDeliveriesHandler = defineHandler({
  param: z.object({ webhookID: z.uuid() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    orderAsc: z.stringbool().default(false).exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    deliveryStatus: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['success', 'failed'])),
      )
      .exactOptional(),
    eventType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: WebhookDeliveriesListPayloadSchema,
})

export const getEventsWebhooksWebhookIDStatsHandler = defineHandler({
  param: z.object({ webhookID: z.uuid() }),
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: WebhookDeliveryStatsSchema,
})
