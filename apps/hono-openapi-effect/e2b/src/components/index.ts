import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const TelemetryTeamNameSchema = Schema.Struct({
  name: Schema.String,
  clusterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'TelemetryTeamName' })

export type TelemetryTeamName = Schema.Schema.Type<typeof TelemetryTeamNameSchema>

export const TelemetryClusterNameSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  clientId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TelemetryClusterName' })

export type TelemetryClusterName = Schema.Schema.Type<typeof TelemetryClusterNameSchema>

export const TelemetryNamesSchema = Schema.Struct({
  teams: Schema.Record(Schema.String, TelemetryTeamNameSchema),
  clusters: Schema.Array(TelemetryClusterNameSchema),
}).annotate({ identifier: 'TelemetryNames' })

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
})
  .annotate({ description: 'An orchestrator node pool backed by one cloud scaling group' })
  .annotate({ identifier: 'Rig' })

export type Rig = Schema.Schema.Type<typeof RigSchema>

export const RigCapacityChangeSchema = Schema.Struct({
  desired: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Absolute desired number of instances in the rig',
  }),
})
  .annotate({ description: "Desired capacity to set on the rig's scaling group" })
  .annotate({ identifier: 'RigCapacityChange' })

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
})
  .annotate({ description: "An instance attached to a rig's scaling group" })
  .annotate({ identifier: 'RigInstance' })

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
})
  .annotate({
    description:
      "Scaling error on the rig's scaling group, e.g. a failed instance creation due to resource exhaustion\n",
  })
  .annotate({ identifier: 'RigError' })

export type RigError = Schema.Schema.Type<typeof RigErrorSchema>

export const TeamUserSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the user' }),
  email: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Email of the user', jsonSchemaDeprecated: true }),
}).annotate({ identifier: 'TeamUser' })

export type TeamUser = Schema.Schema.Type<typeof TeamUserSchema>

export const TemplateUpdateRequestSchema = Schema.Struct({
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the template is public or only accessible by the team',
    }),
  ),
}).annotate({ identifier: 'TemplateUpdateRequest' })

export type TemplateUpdateRequest = Schema.Schema.Type<typeof TemplateUpdateRequestSchema>

export const TemplateUpdateResponseSchema = Schema.Struct({
  names: Schema.Array(Schema.String).annotate({
    description: 'Names of the template (namespace/alias format when namespaced)',
  }),
}).annotate({ identifier: 'TemplateUpdateResponse' })

export type TemplateUpdateResponse = Schema.Schema.Type<typeof TemplateUpdateResponseSchema>

export const CPUCountSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
)
  .annotate({ description: 'CPU cores for the sandbox' })
  .annotate({ identifier: 'CPUCount' })

export type CPUCount = Schema.Schema.Type<typeof CPUCountSchema>

export const MemoryMBSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(128),
)
  .annotate({ description: 'Memory for the sandbox in MiB' })
  .annotate({ identifier: 'MemoryMB' })

export type MemoryMB = Schema.Schema.Type<typeof MemoryMBSchema>

export const DiskSizeMBSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
)
  .annotate({ description: 'Disk size for the sandbox in MiB' })
  .annotate({ identifier: 'DiskSizeMB' })

export type DiskSizeMB = Schema.Schema.Type<typeof DiskSizeMBSchema>

export const MinFreeDiskMbSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
)
  .annotate({
    description:
      "Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum.",
  })
  .annotate({ identifier: 'MinFreeDiskMb' })

export type MinFreeDiskMb = Schema.Schema.Type<typeof MinFreeDiskMbSchema>

export const EnvdVersionSchema = Schema.String.annotate({
  description: 'Version of the envd running in the sandbox',
}).annotate({ identifier: 'EnvdVersion' })

export type EnvdVersion = Schema.Schema.Type<typeof EnvdVersionSchema>

export const SandboxMetadataSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({ description: 'Metadata of the sandbox' }),
).annotate({ identifier: 'SandboxMetadata' })

export type SandboxMetadata = Schema.Schema.Type<typeof SandboxMetadataSchema>

export const SandboxStateSchema = Schema.Literals(['running', 'paused'])
  .annotate({ description: 'State of the sandbox' })
  .annotate({ identifier: 'SandboxState' })

export type SandboxState = Schema.Schema.Type<typeof SandboxStateSchema>

export const OrderDirectionSchema = Schema.Literals(['asc', 'desc'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
  .annotate({ description: 'Sort direction' })
  .annotate({ identifier: 'OrderDirection' })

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
}).annotate({ identifier: 'SnapshotInfo' })

export type SnapshotInfo = Schema.Schema.Type<typeof SnapshotInfoSchema>

export const EnvVarsSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({ description: 'Environment variables for the sandbox' }),
).annotate({ identifier: 'EnvVars' })

export type EnvVars = Schema.Schema.Type<typeof EnvVarsSchema>

export const McpSchema = Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))
  .annotate({ description: 'MCP configuration for the sandbox' })
  .annotate({ identifier: 'Mcp' })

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
)
  .annotate({
    description:
      'TLS for the connection to the SOCKS5 proxy. The SOCKS5 negotiation and the tunneled traffic both run inside the TLS session, so the proxy credentials are not sent in the clear. This secures only the hop to the proxy; what the proxy does onward is its own concern. A half-close from the sandbox reaches the proxy as a TLS close_notify, not a TCP FIN, and a proxy that treats close_notify as a full close cuts the reply short.',
  })
  .annotate({ identifier: 'SandboxEgressProxyTLSConfig' })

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
)
  .annotate({
    description:
      'SOCKS5 proxy for sandbox egress. Outbound TCP is tunneled through the proxy after allow/deny filtering; the sandbox is unaware. Domain-matched flows use remote DNS (ATYP=domain).',
  })
  .annotate({ identifier: 'SandboxEgressProxyConfig' })

export type SandboxEgressProxyConfig = Schema.Schema.Type<typeof SandboxEgressProxyConfigSchema>

export const SandboxNetworkTransformSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'HTTP headers to inject or override in matching requests. An existing header with the same name is replaced. Values are plain strings; secret resolution happens client-side before sending to the API.\n',
    }),
  ),
})
  .annotate({
    description: 'Transformations applied to matching egress requests before forwarding.',
  })
  .annotate({ identifier: 'SandboxNetworkTransform' })

export type SandboxNetworkTransform = Schema.Schema.Type<typeof SandboxNetworkTransformSchema>

export const SandboxNetworkRuleSchema = Schema.Struct({
  transform: Schema.optionalKey(SandboxNetworkTransformSchema),
})
  .annotate({ description: 'Transform rule applied to egress requests matching a domain pattern.' })
  .annotate({ identifier: 'SandboxNetworkRule' })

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
}).annotate({ identifier: 'SandboxNetworkConfig' })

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
})
  .annotate({
    description:
      'Network configuration update for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting a field clears it.',
  })
  .annotate({ identifier: 'SandboxNetworkUpdateConfig' })

export type SandboxNetworkUpdateConfig = Schema.Schema.Type<typeof SandboxNetworkUpdateConfigSchema>

export const SandboxAutoResumeEnabledSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)
  .annotate({ description: 'Auto-resume enabled flag for paused sandboxes. Default false.' })
  .annotate({ identifier: 'SandboxAutoResumeEnabled' })

export type SandboxAutoResumeEnabled = Schema.Schema.Type<typeof SandboxAutoResumeEnabledSchema>

export const SandboxAutoResumeConfigSchema = Schema.Struct({
  enabled: SandboxAutoResumeEnabledSchema,
})
  .annotate({ description: 'Auto-resume configuration for paused sandboxes.' })
  .annotate({ identifier: 'SandboxAutoResumeConfig' })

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
)
  .annotate({
    description:
      'Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically.',
  })
  .annotate({ identifier: 'SandboxPausedRetentionSeconds' })

export type SandboxPausedRetentionSeconds = Schema.Schema.Type<
  typeof SandboxPausedRetentionSecondsSchema
>

export const SandboxOnTimeoutSchema = Schema.Literals(['kill', 'pause'])
  .annotate({ description: 'Action taken when the sandbox times out.' })
  .annotate({ identifier: 'SandboxOnTimeout' })

export type SandboxOnTimeout = Schema.Schema.Type<typeof SandboxOnTimeoutSchema>

export const SandboxLifecycleSchema = Schema.Struct({
  autoResume: Schema.Boolean.annotate({ description: 'Whether the sandbox can auto-resume.' }),
  onTimeout: SandboxOnTimeoutSchema,
})
  .annotate({ description: 'Sandbox lifecycle policy returned by sandbox info.' })
  .annotate({ identifier: 'SandboxLifecycle' })

export type SandboxLifecycle = Schema.Schema.Type<typeof SandboxLifecycleSchema>

export const EnvdUnresponsiveAtPauseSchema = Schema.Boolean.annotate({
  description:
    'True when the snapshot a paused sandbox would resume from was taken while the sandbox guest agent was not responding. A plain resume of it is refused with 409 and error_code sandbox_snapshot_guest_agent_unresponsive, because restoring that memory would bring the unresponsive agent back; resume it without memory (`memory: false`), which cold-boots the sandbox from its disk. Omitted for a running sandbox and for a snapshot whose agent answered.',
}).annotate({ identifier: 'EnvdUnresponsiveAtPause' })

export type EnvdUnresponsiveAtPause = Schema.Schema.Type<typeof EnvdUnresponsiveAtPauseSchema>

export const SandboxPauseModeSchema = Schema.Literals(['full', 'filesystem'])
  .annotate({
    description:
      "What the sandbox's latest pause saved. `full` saved the filesystem and the memory, and resuming restores the sandbox where it left off. `filesystem` saved only the filesystem, and resuming reboots the sandbox from disk. Returned for a paused sandbox once its pause has finished, and omitted while it is still pausing.",
  })
  .annotate({ identifier: 'SandboxPauseMode' })

export type SandboxPauseMode = Schema.Schema.Type<typeof SandboxPauseModeSchema>

export const SandboxLogSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the log entry' }),
  line: Schema.String.annotate({ description: 'Log line content' }),
})
  .annotate({ description: 'Log entry with timestamp and line' })
  .annotate({ identifier: 'SandboxLog' })

export type SandboxLog = Schema.Schema.Type<typeof SandboxLogSchema>

export const LogLevelSchema = Schema.Literals(['debug', 'info', 'warn', 'error'])
  .annotate({ description: 'State of the sandbox' })
  .annotate({ identifier: 'LogLevel' })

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
}).annotate({ identifier: 'SandboxLogEntry' })

export type SandboxLogEntry = Schema.Schema.Type<typeof SandboxLogEntrySchema>

export const SandboxLogsSchema = Schema.Struct({
  logs: Schema.Array(SandboxLogSchema).annotate({ description: 'Logs of the sandbox' }),
  logEntries: Schema.Array(SandboxLogEntrySchema).annotate({
    description: 'Structured logs of the sandbox',
  }),
}).annotate({ identifier: 'SandboxLogs' })

export type SandboxLogs = Schema.Schema.Type<typeof SandboxLogsSchema>

export const SandboxLogsV2ResponseSchema = Schema.Struct({
  logs: Schema.Array(SandboxLogEntrySchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Sandbox logs structured' }),
}).annotate({ identifier: 'SandboxLogsV2Response' })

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
})
  .annotate({ description: 'Metric entry with timestamp and line' })
  .annotate({ identifier: 'SandboxMetric' })

export type SandboxMetric = Schema.Schema.Type<typeof SandboxMetricSchema>

export const SandboxVolumeMountSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the volume' }),
  path: Schema.String.annotate({ description: 'Path of the volume' }),
}).annotate({ identifier: 'SandboxVolumeMount' })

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
}).annotate({ identifier: 'Sandbox' })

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
}).annotate({ identifier: 'SandboxDetail' })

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
}).annotate({ identifier: 'SandboxRecord' })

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
}).annotate({ identifier: 'ListedSandbox' })

export type ListedSandbox = Schema.Schema.Type<typeof ListedSandboxSchema>

export const SandboxesWithMetricsSchema = Schema.Struct({
  sandboxes: Schema.Record(Schema.String, SandboxMetricSchema),
}).annotate({ identifier: 'SandboxesWithMetrics' })

export type SandboxesWithMetrics = Schema.Schema.Type<typeof SandboxesWithMetricsSchema>

export const SandboxIamTokenSchema = Schema.Struct({
  audience: Schema.String.annotate({
    description: 'Audience of the workload token, stored exactly as provided.',
  }),
  tokenType: Schema.String.annotate({ description: 'Workload token type.' }),
}).annotate({ identifier: 'SandboxIamToken' })

export type SandboxIamToken = Schema.Schema.Type<typeof SandboxIamTokenSchema>

export const SandboxIamTokensSchema = Schema.Record(Schema.String, SandboxIamTokenSchema)
  .annotate({
    description: 'Named workload-token definitions, keyed by a caller-chosen token name.',
  })
  .annotate({ identifier: 'SandboxIamTokens' })

export type SandboxIamTokens = Schema.Schema.Type<typeof SandboxIamTokensSchema>

export const SandboxIamSchema = Schema.Struct({
  tokens: Schema.optionalKey(SandboxIamTokensSchema),
})
  .annotate({
    description:
      'Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.',
  })
  .annotate({ identifier: 'SandboxIam' })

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
}).annotate({ identifier: 'NewSandbox' })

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
})
  .annotate({
    description:
      "Sandbox creation request. All system communication with the sandbox is always secured; the template's envd version must support secured access.",
  })
  .annotate({ identifier: 'NewSandboxV2' })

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
}).annotate({ identifier: 'ResumedSandbox' })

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
}).annotate({ identifier: 'ConnectSandbox' })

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
}).annotate({ identifier: 'ConnectSandboxV2' })

export type ConnectSandboxV2 = Schema.Schema.Type<typeof ConnectSandboxV2Schema>

export const SandboxPausedRetentionRequestSchema = Schema.Struct({
  pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema,
}).annotate({ identifier: 'SandboxPausedRetentionRequest' })

export type SandboxPausedRetentionRequest = Schema.Schema.Type<
  typeof SandboxPausedRetentionRequestSchema
>

export const SandboxTimeoutRequestSchema = Schema.Struct({
  timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Timeout in seconds from the current time after which the sandbox should expire',
  }),
}).annotate({ identifier: 'SandboxTimeoutRequest' })

export type SandboxTimeoutRequest = Schema.Schema.Type<typeof SandboxTimeoutRequestSchema>

export const SandboxRefreshRequestSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(3600),
    ).annotate({ description: 'Duration for which the sandbox should be kept alive in seconds' }),
  ),
}).annotate({ identifier: 'SandboxRefreshRequest' })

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
}).annotate({ identifier: 'SandboxSnapshotRequest' })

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
}).annotate({ identifier: 'SandboxPauseRequest' })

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
}).annotate({ identifier: 'SandboxForkRequest' })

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
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const SandboxForkResultSchema = Schema.Struct({
  sandbox: Schema.optionalKey(SandboxSchema),
  error: Schema.optionalKey(ErrorSchema),
})
  .annotate({
    description:
      'Result of one requested fork. Exactly one of sandbox or error is set: sandbox when the fork started successfully, error when it failed to start.',
  })
  .annotate({ identifier: 'SandboxForkResult' })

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
})
  .annotate({ description: 'Team metric with timestamp' })
  .annotate({ identifier: 'TeamMetric' })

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
})
  .annotate({ description: 'Team metric with timestamp' })
  .annotate({ identifier: 'MaxTeamMetric' })

export type MaxTeamMetric = Schema.Schema.Type<typeof MaxTeamMetricSchema>

export const TeamStatusResponseSchema = Schema.Struct({
  isBanned: Schema.Boolean.annotate({ description: 'Whether the team is banned' }),
  isBlocked: Schema.Boolean.annotate({ description: 'Whether the team is blocked' }),
  blockedReason: Schema.NullOr(Schema.String).annotate({
    description: 'Why the team is blocked, if a reason was recorded',
  }),
}).annotate({ identifier: 'TeamStatusResponse' })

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
})
  .annotate({ description: "The team's effective resource limits" })
  .annotate({ identifier: 'TeamLimits' })

export type TeamLimits = Schema.Schema.Type<typeof TeamLimitsSchema>

export const TeamLimitsResponseSchema = Schema.Struct({ limits: TeamLimitsSchema }).annotate({
  identifier: 'TeamLimitsResponse',
})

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
}).annotate({ identifier: 'ClusterTeamListItem' })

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
}).annotate({ identifier: 'ClusterTeamCount' })

export type ClusterTeamCount = Schema.Schema.Type<typeof ClusterTeamCountSchema>

export const ClusterTeamCountListSchema = Schema.Struct({
  items: Schema.Array(ClusterTeamCountSchema),
}).annotate({ identifier: 'ClusterTeamCountList' })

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
}).annotate({ identifier: 'ClusterTeamListResponse' })

export type ClusterTeamListResponse = Schema.Schema.Type<typeof ClusterTeamListResponseSchema>

export const AdminSandboxKillResultSchema = Schema.Struct({
  killedCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of sandboxes successfully killed',
  }),
  failedCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of sandboxes that failed to kill',
  }),
}).annotate({ identifier: 'AdminSandboxKillResult' })

export type AdminSandboxKillResult = Schema.Schema.Type<typeof AdminSandboxKillResultSchema>

export const AdminSandboxStateSchema = Schema.Literals(['running', 'paused', 'killed'])
  .annotate({ description: "State after the sandbox's latest create, resume, pause or kill event" })
  .annotate({ identifier: 'AdminSandboxState' })

export type AdminSandboxState = Schema.Schema.Type<typeof AdminSandboxStateSchema>

export const AdminSandboxSchema = Schema.Struct({
  sandboxID: Schema.String.annotate({ description: 'Identifier of the sandbox' }),
  teamID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the team that owns the sandbox',
  }),
  state: AdminSandboxStateSchema,
}).annotate({ identifier: 'AdminSandbox' })

export type AdminSandbox = Schema.Schema.Type<typeof AdminSandboxSchema>

export const AdminSandboxBuildStatusGroupSchema = Schema.Literals([
  'pending',
  'in_progress',
  'ready',
  'failed',
])
  .annotate({
    description:
      'Coarse build state derived from the build status: pending (pending,\nwaiting), in_progress (in_progress, building, snapshotting), ready\n(ready, uploaded, success) or failed (any other status)\n',
  })
  .annotate({ identifier: 'AdminSandboxBuildStatusGroup' })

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
})
  .annotate({ description: "A build assigned to a sandbox's snapshot template under a tag" })
  .annotate({ identifier: 'AdminSandboxBuild' })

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
}).annotate({ identifier: 'AdminSandboxBuildList' })

export type AdminSandboxBuildList = Schema.Schema.Type<typeof AdminSandboxBuildListSchema>

export const AdminSandboxBuildRestoreRequestSchema = Schema.Struct({
  buildID: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
  }),
}).annotate({ identifier: 'AdminSandboxBuildRestoreRequest' })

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
}).annotate({ identifier: 'AdminSandboxBuildRestoreResult' })

export type AdminSandboxBuildRestoreResult = Schema.Schema.Type<
  typeof AdminSandboxBuildRestoreResultSchema
>

export const AdminSandboxOverviewTeamSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Identifier of the team' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'Name of the team' }),
  email: Schema.NullOr(Schema.String).annotate({ description: 'Contact email of the team' }),
})
  .annotate({ description: 'The team the sandbox belongs to' })
  .annotate({ identifier: 'AdminSandboxOverviewTeam' })

export type AdminSandboxOverviewTeam = Schema.Schema.Type<typeof AdminSandboxOverviewTeamSchema>

export const AdminSandboxPauseKindSchema = Schema.Literals(['memory', 'filesystem'])
  .annotate({
    description:
      'What a pause kept: memory is a full snapshot that resumes where the\nsandbox left off, filesystem keeps only the root filesystem and boots\nit again on resume\n',
  })
  .annotate({ identifier: 'AdminSandboxPauseKind' })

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
})
  .annotate({
    description:
      'The snapshot as the most recent pause left it. A resume can change\nwhether the sandbox auto-pauses without rewriting it, and restoring an\nolder build does not change it.\n',
  })
  .annotate({ identifier: 'AdminSandboxLastPause' })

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
})
  .annotate({
    description: "The newest default-tag build assignment of a sandbox's snapshot template",
  })
  .annotate({ identifier: 'AdminSandboxOverviewBuild' })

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
})
  .annotate({
    description:
      'Who owns a sandbox and what its snapshot holds, read from the database:\nthe team, the snapshot template and its most recent pause, and the\nnewest default-tag build assignment of that template\n',
  })
  .annotate({ identifier: 'AdminSandboxOverview' })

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
)
  .annotate({
    description:
      'Cached live sandbox index count keyed by team ID. Counts may briefly\ninclude sandboxes transitioning out of running; teams without indexed\nsandboxes are omitted.\n',
  })
  .annotate({ identifier: 'AdminTeamRunningSandboxCounts' })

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
}).annotate({ identifier: 'AdminBuildCancelResult' })

export type AdminBuildCancelResult = Schema.Schema.Type<typeof AdminBuildCancelResultSchema>

export const AdminTeamListSortFieldSchema = Schema.Literals([
  'name',
  'email',
  'createdAt',
  'runningSandboxes',
])
  .annotate({
    description:
      'Column to order by, with newer teams first among equal values. Omit it\nto list the newest teams first.\n',
  })
  .annotate({ identifier: 'AdminTeamListSortField' })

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
}).annotate({ identifier: 'AdminTeamListRequest' })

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
}).annotate({ identifier: 'AdminTeamListItem' })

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
}).annotate({ identifier: 'AdminTeamList' })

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
}).annotate({ identifier: 'AdminTeam' })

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
}).annotate({ identifier: 'AdminTeamSchedulingLabels' })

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
})
  .annotate({
    description:
      "The outcome of banning one team. The ban is stored before the team's\nsandboxes are killed and its builds cancelled, so it holds even when\neither step fails.\n",
  })
  .annotate({ identifier: 'AdminTeamBanResult' })

export type AdminTeamBanResult = Schema.Schema.Type<typeof AdminTeamBanResultSchema>

export const AdminTeamsBanRequestSchema = Schema.Struct({
  teamIDs: Schema.Array(Schema.String.check(Schema.isUUID())).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
    Schema.isUnique(),
  ),
}).annotate({ identifier: 'AdminTeamsBanRequest' })

export type AdminTeamsBanRequest = Schema.Schema.Type<typeof AdminTeamsBanRequestSchema>

export const AdminTeamBanFailureSchema = Schema.Struct({
  teamID: Schema.String.check(Schema.isUUID()),
  error: Schema.String,
}).annotate({ identifier: 'AdminTeamBanFailure' })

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
}).annotate({ identifier: 'AdminTeamsBanResult' })

export type AdminTeamsBanResult = Schema.Schema.Type<typeof AdminTeamsBanResultSchema>

export const AdminTemplateTeamSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the team that owns the template',
  }),
  name: Schema.String.annotate({ description: 'Name of the team' }),
  email: Schema.String.annotate({ description: 'Contact email of the team' }),
}).annotate({ identifier: 'AdminTemplateTeam' })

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
}).annotate({ identifier: 'AdminTemplateAlias' })

export type AdminTemplateAlias = Schema.Schema.Type<typeof AdminTemplateAliasSchema>

export const AdminTemplateAliasesSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  public: Schema.Boolean.annotate({ description: 'Whether the template is public' }),
  team: AdminTemplateTeamSchema,
  aliases: Schema.Array(AdminTemplateAliasSchema).annotate({
    description: 'All aliases of the template, those without a namespace first',
  }),
}).annotate({ identifier: 'AdminTemplateAliases' })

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
}).annotate({ identifier: 'AdminTemplateAliasResolveRequest' })

export type AdminTemplateAliasResolveRequest = Schema.Schema.Type<
  typeof AdminTemplateAliasResolveRequestSchema
>

export const AdminResolvedTemplateAliasSchema = Schema.Struct({
  alias: Schema.String.annotate({ description: 'The alias' }),
  namespace: Schema.NullOr(Schema.String).annotate({
    description: 'Namespace of the alias, or null for an alias that resolves for every team',
  }),
}).annotate({ identifier: 'AdminResolvedTemplateAlias' })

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
}).annotate({ identifier: 'AdminResolvedTemplate' })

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
}).annotate({ identifier: 'AdminTemplateAliasResolution' })

export type AdminTemplateAliasResolution = Schema.Schema.Type<
  typeof AdminTemplateAliasResolutionSchema
>

export const AdminTemplateAliasResolveResponseSchema = Schema.Struct({
  results: Schema.Array(AdminTemplateAliasResolutionSchema).annotate({
    description: 'One entry per requested name, in request order',
  }),
}).annotate({ identifier: 'AdminTemplateAliasResolveResponse' })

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
}).annotate({ identifier: 'AdminTemplateAliasCreateRequest' })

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
}).annotate({ identifier: 'AdminTemplateAliasDeleted' })

export type AdminTemplateAliasDeleted = Schema.Schema.Type<typeof AdminTemplateAliasDeletedSchema>

export const AdminDefaultTemplateSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the default template' }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Description of the default template',
  }),
}).annotate({ identifier: 'AdminDefaultTemplate' })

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
}).annotate({ identifier: 'AdminDefaultTemplateCreateRequest' })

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
}).annotate({ identifier: 'AdminDefaultTemplateUpdateRequest' })

export type AdminDefaultTemplateUpdateRequest = Schema.Schema.Type<
  typeof AdminDefaultTemplateUpdateRequestSchema
>

export const TemplateBuildStatusSchema = Schema.Literals(['building', 'waiting', 'ready', 'error'])
  .annotate({ description: 'Status of the template build' })
  .annotate({ identifier: 'TemplateBuildStatus' })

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
}).annotate({ identifier: 'TemplateBuild' })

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
}).annotate({ identifier: 'AdminTemplateLookup' })

export type AdminTemplateLookup = Schema.Schema.Type<typeof AdminTemplateLookupSchema>

export const VolumeTokenSchema = Schema.Struct({ token: Schema.String }).annotate({
  identifier: 'VolumeToken',
})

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
}).annotate({ identifier: 'Template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateSearchResponseSchema = Schema.Struct({
  data: Schema.Array(TemplateSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor of the next page, or null on the last page',
  }),
}).annotate({ identifier: 'TemplateSearchResponse' })

export type TemplateSearchResponse = Schema.Schema.Type<typeof TemplateSearchResponseSchema>

export const BuildStatusSchema = Schema.Literals(['building', 'failed', 'success'])
  .annotate({ description: 'Build status as the builds list reports it.' })
  .annotate({ identifier: 'BuildStatus' })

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
}).annotate({ identifier: 'ListedBuild' })

export type ListedBuild = Schema.Schema.Type<typeof ListedBuildSchema>

export const BuildsListResponseSchema = Schema.Struct({
  data: Schema.Array(ListedBuildSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
  }),
}).annotate({ identifier: 'BuildsListResponse' })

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
}).annotate({ identifier: 'BuildStatusItem' })

export type BuildStatusItem = Schema.Schema.Type<typeof BuildStatusItemSchema>

export const BuildsStatusesResponseSchema = Schema.Struct({
  buildStatuses: Schema.Array(BuildStatusItemSchema).annotate({
    description: 'List of build statuses',
  }),
}).annotate({ identifier: 'BuildsStatusesResponse' })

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
}).annotate({ identifier: 'BuildInfo' })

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
}).annotate({ identifier: 'TemplateRequestResponseV3' })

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
})().annotate({ identifier: 'TemplateBuildWithTags' })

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
})
  .annotate({
    description:
      'A template with its default build. `defaultBuild` is the build a sandbox created without a tag starts from, the latest ready build tagged default; it is absent until such a build is ready. `buildStatus` is the status of the latest build tagged default in any state: it is `building` while a rebuild runs, although sandboxes still start from the default build.\n',
  })
  .annotate({ identifier: 'TemplateV2' })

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
})().annotate({ identifier: 'TemplateWithBuilds' })

export type TemplateWithBuilds = Schema.Schema.Type<typeof TemplateWithBuildsSchema>

export const TemplateAliasResponseSchema = Schema.Struct({
  templateID: Schema.String.annotate({ description: 'Identifier of the template' }),
  public: Schema.Boolean.annotate({
    description: 'Whether the template is public or only accessible by the team',
  }),
}).annotate({ identifier: 'TemplateAliasResponse' })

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
})
  .annotate({ description: 'Step in the template build process' })
  .annotate({ identifier: 'TemplateStep' })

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
}).annotate({ identifier: 'TemplateBuildRequestV3' })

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
}).annotate({ identifier: 'AWSRegistry' })

export type AWSRegistry = Schema.Schema.Type<typeof AWSRegistrySchema>

export const GCPRegistrySchema = Schema.Struct({
  type: Schema.Literal('gcp').annotate({ description: 'Type of registry authentication' }),
  serviceAccountJson: Schema.String.annotate({
    description: 'Service Account JSON for GCP authentication',
  }),
}).annotate({ identifier: 'GCPRegistry' })

export type GCPRegistry = Schema.Schema.Type<typeof GCPRegistrySchema>

export const GeneralRegistrySchema = Schema.Struct({
  type: Schema.Literal('registry').annotate({ description: 'Type of registry authentication' }),
  username: Schema.String.annotate({ description: 'Username to use for the registry' }),
  password: Schema.String.annotate({ description: 'Password to use for the registry' }),
}).annotate({ identifier: 'GeneralRegistry' })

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
]).annotate({ identifier: 'FromImageRegistry' })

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
})
  .annotate({
    description: 'Exactly one of fromImage or fromTemplate must be given and non-empty.',
  })
  .annotate({ identifier: 'TemplateBuildStartV2' })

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
}).annotate({ identifier: 'TemplateBuildFileUpload' })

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
}).annotate({ identifier: 'BuildLogEntry' })

export type BuildLogEntry = Schema.Schema.Type<typeof BuildLogEntrySchema>

export const BuildStatusReasonSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'Message with the status reason, currently reporting only for error status',
  }),
  step: Schema.optionalKey(Schema.String.annotate({ description: 'Step that failed' })),
  logEntries: Schema.Array(BuildLogEntrySchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Log entries related to the status reason' }),
}).annotate({ identifier: 'BuildStatusReason' })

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
}).annotate({ identifier: 'TemplateBuildInfo' })

export type TemplateBuildInfo = Schema.Schema.Type<typeof TemplateBuildInfoSchema>

export const TemplateBuildLogsResponseSchema = Schema.Struct({
  logs: Schema.Array(BuildLogEntrySchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Build logs structured' }),
}).annotate({ identifier: 'TemplateBuildLogsResponse' })

export type TemplateBuildLogsResponse = Schema.Schema.Type<typeof TemplateBuildLogsResponseSchema>

export const LogsDirectionSchema = Schema.Literals(['forward', 'backward'])
  .annotate({ description: 'Direction of the logs that should be returned' })
  .annotate({ identifier: 'LogsDirection' })

export type LogsDirection = Schema.Schema.Type<typeof LogsDirectionSchema>

export const LogsSourceSchema = Schema.Literals(['temporary', 'persistent'])
  .annotate({ description: 'Source of the logs that should be returned' })
  .annotate({ identifier: 'LogsSource' })

export type LogsSource = Schema.Schema.Type<typeof LogsSourceSchema>

export const NodeStatusSchema = Schema.Literals([
  'ready',
  'draining',
  'connecting',
  'unhealthy',
  'standby',
  'shutting_down',
  'not_ready',
])
  .annotate({
    description:
      'Status of the node.\n- standby: the node refuses new sandboxes and keeps serving the ones it holds; it can return to ready.\n- not_ready: the node is starting and cannot take new work yet. It becomes ready by itself and cannot be set through the API.\n',
  })
  .annotate({ identifier: 'NodeStatus' })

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
}).annotate({ identifier: 'NodeStatusChange' })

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
}).annotate({ identifier: 'DiskMetrics' })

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
})
  .annotate({ description: 'Node metrics' })
  .annotate({ identifier: 'NodeMetrics' })

export type NodeMetrics = Schema.Schema.Type<typeof NodeMetricsSchema>

export const MachineInfoSchema = Schema.Struct({
  cpuFamily: Schema.String.annotate({ description: 'CPU family of the node' }),
  cpuModel: Schema.String.annotate({ description: 'CPU model of the node' }),
  cpuModelName: Schema.String.annotate({ description: 'CPU model name of the node' }),
  cpuArchitecture: Schema.String.annotate({ description: 'CPU architecture of the node' }),
}).annotate({ identifier: 'MachineInfo' })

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
}).annotate({ identifier: 'Node' })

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
}).annotate({ identifier: 'NodeSandbox' })

export type NodeSandbox = Schema.Schema.Type<typeof NodeSandboxSchema>

export const NodeSandboxesSchema = Schema.Struct({
  nodeID: Schema.String.annotate({ description: 'Identifier of the node' }),
  observedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "Time the node's sandboxes were read" }),
  items: Schema.Array(NodeSandboxSchema),
})
  .annotate({
    description:
      "The sandboxes the API confirms are running on a node, as the node and the API's records agree on them when read. A guest the node runs for an execution the API records elsewhere, or does not record, is left out.",
  })
  .annotate({ identifier: 'NodeSandboxes' })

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
}).annotate({ identifier: 'NodeDetail' })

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
}).annotate({ identifier: 'IdentifierMaskingDetails' })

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
}).annotate({ identifier: 'TeamAPIKey' })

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
}).annotate({ identifier: 'CreatedTeamAPIKey' })

export type CreatedTeamAPIKey = Schema.Schema.Type<typeof CreatedTeamAPIKeySchema>

export const NewTeamAPIKeySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the API key' }),
}).annotate({ identifier: 'NewTeamAPIKey' })

export type NewTeamAPIKey = Schema.Schema.Type<typeof NewTeamAPIKeySchema>

export const UpdateTeamAPIKeySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'New name for the API key' }),
}).annotate({ identifier: 'UpdateTeamAPIKey' })

export type UpdateTeamAPIKey = Schema.Schema.Type<typeof UpdateTeamAPIKeySchema>

export const AssignedTemplateTagsSchema = Schema.Struct({
  tags: Schema.Array(Schema.String).annotate({ description: 'Assigned tags of the template' }),
  buildID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the build associated with these tags',
  }),
}).annotate({ identifier: 'AssignedTemplateTags' })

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
}).annotate({ identifier: 'TemplateTag' })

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
}).annotate({ identifier: 'TemplateTagAssignment' })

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
}).annotate({ identifier: 'TemplateTagGroup' })

export type TemplateTagGroup = Schema.Schema.Type<typeof TemplateTagGroupSchema>

export const TemplateTagGroupsResponseSchema = Schema.Struct({
  tags: Schema.Array(TemplateTagGroupSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description:
      'Cursor to pass as `tagsCursor` for the next page, or `null` if there is no next page.',
  }),
}).annotate({ identifier: 'TemplateTagGroupsResponse' })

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
}).annotate({ identifier: 'TemplateTagsCountResponse' })

export type TemplateTagsCountResponse = Schema.Schema.Type<typeof TemplateTagsCountResponseSchema>

export const TemplateTagExistsResponseSchema = Schema.Struct({
  exists: Schema.Boolean.annotate({
    description: 'Whether the template tag has at least one ready assignment.',
  }),
  normalizedTag: Schema.String.annotate({ description: 'Normalized template tag name.' }),
}).annotate({ identifier: 'TemplateTagExistsResponse' })

export type TemplateTagExistsResponse = Schema.Schema.Type<typeof TemplateTagExistsResponseSchema>

export const TemplateTagAssignmentsResponseSchema = Schema.Struct({
  data: Schema.Array(TemplateTagAssignmentSchema).annotate({
    description: 'Ready assignment events for the tag, sorted latest first.',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor to pass to the next list request, or `null` if there is no next page.',
  }),
}).annotate({ identifier: 'TemplateTagAssignmentsResponse' })

export type TemplateTagAssignmentsResponse = Schema.Schema.Type<
  typeof TemplateTagAssignmentsResponseSchema
>

export const AssignTemplateTagsRequestSchema = Schema.Struct({
  target: Schema.String.annotate({ description: 'Target template in "name:tag" format' }),
  tags: Schema.Array(Schema.String).annotate({ description: 'Tags to assign to the template' }),
}).annotate({ identifier: 'AssignTemplateTagsRequest' })

export type AssignTemplateTagsRequest = Schema.Schema.Type<typeof AssignTemplateTagsRequestSchema>

export const DeleteTemplateTagsRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the template' }),
  tags: Schema.Array(Schema.String).annotate({ description: 'Tags to delete' }),
}).annotate({ identifier: 'DeleteTemplateTagsRequest' })

export type DeleteTemplateTagsRequest = Schema.Schema.Type<typeof DeleteTemplateTagsRequestSchema>

export const VolumeSchema = Schema.Struct({
  volumeID: Schema.String.annotate({ description: 'ID of the volume' }),
  name: Schema.String.annotate({ description: 'Name of the volume' }),
}).annotate({ identifier: 'Volume' })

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
}).annotate({ identifier: 'VolumeAndToken' })

export type VolumeAndToken = Schema.Schema.Type<typeof VolumeAndTokenSchema>

export const NewVolumeSchema = Schema.Struct({
  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]+$/)).annotate({
    description: 'Name of the volume',
  }),
}).annotate({ identifier: 'NewVolume' })

export type NewVolume = Schema.Schema.Type<typeof NewVolumeSchema>

export const SecretMetadataSchema = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
)
  .annotate({
    description:
      "Customer metadata of the secret. Always present, empty when unset. At most 32 entries; keys are limited to 128 bytes, values to 1024 bytes, and a secret's metadata to 8192 bytes in total.\n",
  })
  .annotate({ identifier: 'SecretMetadata' })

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
})
  .annotate({ description: 'Metadata of a secret. It never carries the secret value.' })
  .annotate({ identifier: 'Secret' })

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
}).annotate({ identifier: 'NewSecret' })

export type NewSecret = Schema.Schema.Type<typeof NewSecretSchema>

export const SecretUpdateSchema = Schema.Struct({
  value: Schema.String.annotate({
    description:
      "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
  }),
  metadata: Schema.optionalKey(SecretMetadataSchema),
}).annotate({ identifier: 'SecretUpdate' })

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
})
  .annotate({ description: 'Sandbox event' })
  .annotate({ identifier: 'SandboxEvent' })

export type SandboxEvent = Schema.Schema.Type<typeof SandboxEventSchema>

export const WebhookCreateSchema = Schema.Struct({
  name: Schema.String,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  events: Schema.Array(Schema.String),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  signatureSecret: Schema.String.annotate({
    description: 'Secret used to sign the webhook payloads',
  }),
})
  .annotate({ description: 'Configuration for registering new webhooks' })
  .annotate({ identifier: 'WebhookCreate' })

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
})
  .annotate({ description: 'Webhook creation response' })
  .annotate({ identifier: 'WebhookCreation' })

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
})
  .annotate({ description: 'Webhook detail response' })
  .annotate({ identifier: 'WebhookDetail' })

export type WebhookDetail = Schema.Schema.Type<typeof WebhookDetailSchema>

export const WebhookConfigurationSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Webhook user friendly name' })),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  events: Schema.optionalKey(Schema.Array(Schema.String)),
  signatureSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Secret used to sign the webhook payloads' }),
  ),
})
  .annotate({ description: 'Configuration for updating existing webhooks' })
  .annotate({ identifier: 'WebhookConfiguration' })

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
})
  .annotate({ description: 'Webhook delivery attempt' })
  .annotate({ identifier: 'WebhookDelivery' })

export type WebhookDelivery = Schema.Schema.Type<typeof WebhookDeliverySchema>

export const WebhookDeliveryDurationStatsSchema = Schema.Struct({
  minimum: Schema.Number,
  average: Schema.Number,
  maximum: Schema.Number,
})
  .annotate({ description: 'Webhook delivery duration statistics in milliseconds' })
  .annotate({ identifier: 'WebhookDeliveryDurationStats' })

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
})
  .annotate({ description: 'Webhook delivery stats for a time bucket' })
  .annotate({ identifier: 'WebhookDeliveryStatsBucket' })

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
})
  .annotate({ description: 'Webhook delivery aggregate stats' })
  .annotate({ identifier: 'WebhookDeliveryStats' })

export type WebhookDeliveryStats = Schema.Schema.Type<typeof WebhookDeliveryStatsSchema>

export const WebhookDeliveryGroupSchema = Schema.Struct({
  eventId: Schema.String.check(Schema.isUUID()),
  eventType: Schema.String,
  sandboxId: Schema.String,
  attempts: Schema.Array(WebhookDeliverySchema),
})
  .annotate({ description: 'Webhook delivery attempts grouped by sandbox event' })
  .annotate({ identifier: 'WebhookDeliveryGroup' })

export type WebhookDeliveryGroup = Schema.Schema.Type<typeof WebhookDeliveryGroupSchema>

export const WebhookDeliveriesListPayloadSchema = Schema.Struct({
  data: Schema.Array(WebhookDeliveryGroupSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor to pass to the next list request, or null when there is no next page.',
  }),
})
  .annotate({ description: 'Paginated webhook delivery attempts grouped by event' })
  .annotate({ identifier: 'WebhookDeliveriesListPayload' })

export type WebhookDeliveriesListPayload = Schema.Schema.Type<
  typeof WebhookDeliveriesListPayloadSchema
>

export const ManagementClusterProjectsSchema = Schema.Struct({
  project_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'ManagementClusterProjects' })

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
}).annotate({ identifier: 'SandboxSettings' })

export type SandboxSettings = Schema.Schema.Type<typeof SandboxSettingsSchema>

export const ProjectSettingsSchema = Schema.Struct({ sandboxSettings: SandboxSettingsSchema })
  .annotate({ description: "The project's stored settings. PUT replaces the complete document." })
  .annotate({ identifier: 'ProjectSettings' })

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
}).annotate({ identifier: 'ManagementProjectSettingsRequest' })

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
})
  .annotate({
    description:
      "The properties of a project this side stores. Name, slug and email are synchronized on every accepted push. The cluster is fixed at creation.\n\nA project's tier is not among them, and this side assigns none. Limits arrive separately and in full through managementUpsertProjectLimits.",
  })
  .annotate({ identifier: 'ManagementProjectUpsertRequest' })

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
})().annotate({ identifier: 'ManagementProject' })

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
}).annotate({ identifier: 'ManagementProjectMemberIdentity' })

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
}).annotate({ identifier: 'ManagementProjectMemberApplyRequest' })

export type ManagementProjectMemberApplyRequest = Schema.Schema.Type<
  typeof ManagementProjectMemberApplyRequestSchema
>

export const ManagementDecidedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({
    description:
      'When the caller decided this revision, in RFC 3339. Stored with the revision and used to measure how long the decision took to apply here. Omit it when the caller does not know; the delivery is then counted as origin unknown rather than as zero lag.',
  })
  .annotate({ identifier: 'ManagementDecidedAt' })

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
})
  .annotate({
    description:
      'Desired project block state. A newer revision replaces the state, including any intervening manual block or unblock.',
  })
  .annotate({ identifier: 'ManagementProjectBlockRequest' })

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
})
  .annotate({
    description:
      'Desired project ban state. A newer revision replaces the state, including any intervening manual ban or unban.',
  })
  .annotate({ identifier: 'ManagementProjectBanRequest' })

export type ManagementProjectBanRequest = Schema.Schema.Type<
  typeof ManagementProjectBanRequestSchema
>

export const ManagementProjectLimitsSchema = Schema.Union([Schema.Unknown, Schema.Unknown])
  .annotate({
    description:
      "A project's effective limits, already resolved by the caller. Every field is absolute: this side stores what it is given and performs no arithmetic of its own.\n\nThe minimums below are the contract for what a limit may be, at least as strict as the CHECK constraints on default_limits. project_limits stores the same values under looser constraints on purpose — it is a push target, and a floor that only rejects the impossible keeps a future decision about what is allowed a change to this schema rather than a migration.\n\n`max_disk_size_mb` and `max_free_disk_size_mb` are one ceiling under two names, and either name alone carries it. A caller that sends both must send them equal; a caller that sends neither is refused. Sending both is what a caller does while receivers older than the second name are still running.",
  })
  .annotate({ identifier: 'ManagementProjectLimits' })

export type ManagementProjectLimits = Schema.Schema.Type<typeof ManagementProjectLimitsSchema>

export const ClusterIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const RigIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TemplateIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BuildIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SandboxIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NodeIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ApiKeyIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AliasIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const SnapshotIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'Identifier of the snapshot (template ID)' }),
  ),
)
export const TagParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Tag name' })),
)
export const TagQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
)
export const TagAssignmentLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const TagGroupsLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const TagGroupsCursorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TagGroupsSearchParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9._-]*$/),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
)
export const TagGroupsSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('latest_desc')),
    ),
  ),
)
export const TagAssignmentsLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const TagAssignmentsCursorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PaginationLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const PaginationNextTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TemplatesSearchParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
)
export const TemplatesSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'created_at_desc',
      'created_at_asc',
      'updated_at_desc',
      'updated_at_asc',
    ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at_desc'))),
  ),
)
export const TemplatesPublicParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const TemplatesCursorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TemplatesLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const BuildIDOrTemplateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BuildStatusesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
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
    ),
  ),
)
export const TemplateBuildStatusesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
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
    ),
  ),
)
export const TemplateBuildTagsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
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
    ),
  ),
)
export const BuildsCursorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BuildsLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const BuildIDsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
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
    ),
  ),
)
export const VolumeIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SecretIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({
      description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
    }),
  ),
)
export const WebhookIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const IdempotencyKeyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)

export const ShouldRetryHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.Boolean))
export const XNextTokenHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XTotalRunningHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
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
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _401Response = {
  description: 'Authentication error',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _403Response = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _404Response = {
  description: 'Not found',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _409Response = {
  description: 'Conflict',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _429Response = {
  description: 'Too many requests',
  headers: {
    'Retry-After': {
      description: 'When present, the number of seconds to wait before retrying the request.',
      required: false,
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ),
      ),
      example: 30,
    },
  },
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _500Response = {
  description: 'Server error',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _501Response = {
  description: 'Not implemented by this deployment',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _502Response = {
  description: 'Backend error',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _503Response = {
  description: 'Service unavailable',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _504Response = {
  description: 'Backend timeout',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
