import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateSandboxSchema,
  ListSandboxesResponseSchema,
  MetricsResponseSchema,
  OrganizationSchema,
  PaginatedLogsSchema,
  PaginatedSandboxesDeprecatedSchema,
  PaginatedTracesSchema,
  PortPreviewUrlSchema,
  RegionQuotaSchema,
  SandboxClassSchema,
  SandboxLabelsSchema,
  SandboxListSortDirectionSchema,
  SandboxListSortFieldSchema,
  SandboxSchema,
  SandboxStateSchema,
  SignedPortPreviewUrlSchema,
  SshAccessDtoSchema,
  SshAccessValidationDtoSchema,
  ToolboxProxyUrlSchema,
  TraceSpanSchema,
  UrlSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxRouter = t.router({
  getSandbox: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number >= 1 & number <= 200',
        'id?': 'string',
        'name?': 'string',
        'labels?': 'string',
        'includeErroredDeleted?': 'boolean',
        'states?': type(SandboxStateSchema).array(),
        'snapshots?': 'string[]',
        'regionIds?': 'string[]',
        'sandboxClasses?': type(SandboxClassSchema).array(),
        'minCpu?': 'number >= 1',
        'maxCpu?': 'number >= 1',
        'minMemoryGiB?': 'number >= 1',
        'maxMemoryGiB?': 'number >= 1',
        'minDiskGiB?': 'number >= 1',
        'maxDiskGiB?': 'number >= 1',
        'isPublic?': 'boolean',
        'isRecoverable?': 'boolean',
        'createdAtAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastEventAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastEventBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort?': SandboxListSortFieldSchema,
        'order?': SandboxListSortDirectionSchema,
      }),
    )
    .output(ListSandboxesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandbox: t.procedure
    .input(CreateSandboxSchema)
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxPaginated: t.procedure
    .input(
      type({
        'page?': 'number >= 1',
        'limit?': 'number >= 1 & number <= 200',
        'id?': 'string',
        'name?': 'string',
        'labels?': 'string',
        'includeErroredDeleted?': 'boolean',
        'states?': type(
          type.enumerated(
            'creating',
            'restoring',
            'destroying',
            'started',
            'stopped',
            'starting',
            'stopping',
            'error',
            'build_failed',
            'pending_build',
            'building_snapshot',
            'unknown',
            'pulling_snapshot',
            'archived',
            'archiving',
            'resizing',
            'snapshotting',
            'forking',
            'pausing',
            'paused',
            'resuming',
          ),
        ).array(),
        'snapshots?': 'string[]',
        'regions?': 'string[]',
        'minCpu?': 'number >= 1',
        'maxCpu?': 'number >= 1',
        'minMemoryGiB?': 'number >= 1',
        'maxMemoryGiB?': 'number >= 1',
        'minDiskGiB?': 'number >= 1',
        'maxDiskGiB?': 'number >= 1',
        'lastEventAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastEventBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort?':
          "'id' | 'name' | 'state' | 'snapshot' | 'region' | 'updatedAt' | 'createdAt' | 'lastActivityAt'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PaginatedSandboxesDeprecatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxForRunner: t.procedure
    .input(type({ 'states?': 'string', 'skipReconcilingSandboxes?': 'boolean' }))
    .output(type(SandboxSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrName: t.procedure
    .input(type({ sandboxIdOrName: 'string', 'verbose?': 'boolean' }))
    .output(SandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxIdOrName: t.procedure
    .input(type({ sandboxIdOrName: 'string' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameRecover: t.procedure
    .input(type({ sandboxIdOrName: 'string', 'skipStart?': 'boolean' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameStart: t.procedure
    .input(type({ sandboxIdOrName: 'string' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameStop: t.procedure
    .input(type({ sandboxIdOrName: 'string', 'force?': 'boolean' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePause: t.procedure
    .input(type({ sandboxIdOrName: 'string' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameResize: t.procedure
    .input(
      type({
        sandboxIdOrName: 'string',
        'cpu?': type('number.integer >= 1').describe(
          'CPU cores to allocate to the sandbox (minimum: 1)',
        ),
        'memory?': type('number.integer >= 1').describe(
          'Memory in GB to allocate to the sandbox (minimum: 1)',
        ),
        'disk?': type('number.integer >= 1').describe(
          'Disk space in GB to allocate to the sandbox (can only be increased)',
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxSandboxIdOrNameLabels: t.procedure
    .input(
      type({
        sandboxIdOrName: 'string',
        labels: type({ '[string]': 'string' }).describe('Key-value pairs of labels'),
      }),
    )
    .output(SandboxLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxSandboxIdState: t.procedure
    .input(
      type({
        sandboxId: 'string',
        state: type
          .enumerated(
            'creating',
            'restoring',
            'destroyed',
            'destroying',
            'started',
            'stopped',
            'starting',
            'stopping',
            'error',
            'build_failed',
            'pending_build',
            'building_snapshot',
            'unknown',
            'pulling_snapshot',
            'archived',
            'archiving',
            'resizing',
            'snapshotting',
            'forking',
            'pausing',
            'paused',
            'resuming',
          )
          .describe('The new state for the sandbox'),
        'errorReason?': type('string').describe(
          'Optional error message when reporting an error state',
        ),
        'recoverable?': type('boolean').describe('Whether the sandbox is recoverable'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameBackup: t.procedure
    .input(type({ sandboxIdOrName: 'string' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameSnapshot: t.procedure
    .input(
      type({
        sandboxIdOrName: 'string',
        name: type('string').describe('Name for the new snapshot'),
        'includeMemory?': type('boolean').describe(
          "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameFork: t.procedure
    .input(
      type({
        sandboxIdOrName: 'string',
        'name?': type('string').describe(
          'The name for the forked sandbox. If not provided, a unique name will be generated.',
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameForks: t.procedure
    .input(type({ sandboxIdOrName: 'string', 'includeDestroyed?': 'boolean' }))
    .output(type(SandboxSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameParent: t.procedure
    .input(type({ sandboxIdOrName: 'string' }))
    .output(SandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameAncestors: t.procedure
    .input(type({ sandboxIdOrName: 'string' }))
    .output(type(SandboxSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePublicIsPublic: t.procedure
    .input(type({ sandboxIdOrName: 'string', isPublic: 'boolean' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdLastActivity: t.procedure
    .input(type({ sandboxId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutostopInterval: t.procedure
    .input(type({ sandboxIdOrName: 'string', interval: 'number' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutoarchiveInterval: t.procedure
    .input(type({ sandboxIdOrName: 'string', interval: 'number' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutodeleteInterval: t.procedure
    .input(type({ sandboxIdOrName: 'string', interval: 'number' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameNetworkSettings: t.procedure
    .input(
      type({
        sandboxIdOrName: 'string',
        'networkBlockAll?': type('boolean').describe(
          'Whether to block all network access for the sandbox',
        ),
        'networkAllowList?': type('string').describe(
          'Comma-separated list of allowed CIDR network addresses for the sandbox',
        ),
        'domainAllowList?': type('string').describe(
          'Comma-separated list of allowed domains for the sandbox',
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameArchive: t.procedure
    .input(type({ sandboxIdOrName: 'string' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNamePortsPortPreviewUrl: t.procedure
    .input(type({ sandboxIdOrName: 'string', port: 'number' }))
    .output(PortPreviewUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNamePortsPortSignedPreviewUrl: t.procedure
    .input(
      type({
        sandboxIdOrName: 'string',
        port: 'number.integer',
        'expiresInSeconds?': 'number.integer',
      }),
    )
    .output(SignedPortPreviewUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire: t.procedure
    .input(type({ sandboxIdOrName: 'string', port: 'number.integer', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameBuildLogs: t.procedure
    .input(type({ sandboxIdOrName: 'string', 'follow?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameBuildLogsUrl: t.procedure
    .input(type({ sandboxIdOrName: 'string' }))
    .output(UrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameSshAccess: t.procedure
    .input(type({ sandboxIdOrName: 'string', 'expiresInMinutes?': 'number' }))
    .output(SshAccessDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxIdOrNameSshAccess: t.procedure
    .input(type({ sandboxIdOrName: 'string', 'token?': 'string' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSshAccessValidate: t.procedure
    .input(type({ token: 'string' }))
    .output(SshAccessValidationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdToolboxProxyUrl: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(ToolboxProxyUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrganization: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdRegionQuota: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(RegionQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryLogs: t.procedure
    .input(
      type({
        sandboxId: 'string',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number',
        'limit?': 'number',
        'severities?': 'string[]',
        'search?': 'string',
      }),
    )
    .output(PaginatedLogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryTraces: t.procedure
    .input(
      type({
        sandboxId: 'string',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number',
        'limit?': 'number',
      }),
    )
    .output(PaginatedTracesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryTracesTraceId: t.procedure
    .input(type({ sandboxId: 'string', traceId: 'string' }))
    .output(type(TraceSpanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryMetrics: t.procedure
    .input(
      type({
        sandboxId: 'string',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'metricNames?': 'string[]',
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
