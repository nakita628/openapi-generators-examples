import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CPUCountSchema,
  ListedSandboxSchema,
  MemoryMBSchema,
  NewSandboxSchema,
  SandboxDetailSchema,
  SandboxEgressProxyConfigSchema,
  SandboxForkResultSchema,
  SandboxLogsSchema,
  SandboxMetricSchema,
  SandboxNetworkRuleSchema,
  SandboxPausedRetentionSecondsSchema,
  SandboxSchema,
  SandboxesWithMetricsSchema,
  SnapshotInfoSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxesRouter = t.router({
  getSandboxes: t.procedure
    .input(type({ 'metadata?': 'string' }))
    .output(type(ListedSandboxSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxes: t.procedure
    .input(NewSandboxSchema)
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxesMetrics: t.procedure
    .input(
      type({
        sandbox_ids: type('string[]')
          .and(type('unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SandboxesWithMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxesSandboxIDLogs: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'start?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(SandboxLogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxesSandboxID: t.procedure
    .input(type({ sandboxID: 'string' }))
    .output(SandboxDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxesSandboxID: t.procedure.input(type({ sandboxID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSandboxesSandboxIDMetrics: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'start?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          ),
      }),
    )
    .output(type(SandboxMetricSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDPause: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'memory?': type('boolean').describe(
          'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
        ),
        'requireHealthyGuest?': type('boolean').describe(
          'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDResume: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'timeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        ).describe('Time to live for the sandbox in seconds.'),
        'cpuCount?': CPUCountSchema.describe(
          "Online vCPU target for the resumed sandbox. Defaults to the snapshot's cpuCount; at most the template's maxCpuCount (fixed-size templates accept only their cpuCount).",
        ),
        'memoryMB?': MemoryMBSchema.describe(
          "Memory for the resumed sandbox in MiB. Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB.",
        ),
        'autoPause?': type('boolean').describe(
          'Automatically pauses the sandbox after the timeout',
        ),
        'memory?': type('boolean').describe(
          'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDFork: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'timeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        ).describe('Time to live for the new forked sandboxes in seconds.'),
        'count?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ).describe(
          'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
        ),
      }),
    )
    .output(type(SandboxForkResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDConnect: t.procedure
    .input(
      type({
        sandboxID: 'string',
        timeout: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        ).describe(
          'Timeout in seconds from the current time after which the sandbox should expire',
        ),
        'memory?': type('boolean').describe(
          'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDTimeout: t.procedure
    .input(
      type({
        sandboxID: 'string',
        timeout: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        ).describe(
          'Timeout in seconds from the current time after which the sandbox should expire',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxesSandboxIDPausedRetention: t.procedure
    .input(
      type({ sandboxID: 'string', pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxesSandboxIDNetwork: t.procedure
    .input(
      type({
        sandboxID: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDRefreshes: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'duration?': type('number.integer >= 0 & number.integer <= 3600').describe(
          'Duration for which the sandbox should be kept alive in seconds',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDSnapshots: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'name?': type('string').describe(
          'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
        ),
        'memory?': type('boolean').describe(
          "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
        ),
      }),
    )
    .output(SnapshotInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
