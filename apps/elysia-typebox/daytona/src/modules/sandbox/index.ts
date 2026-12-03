import { Elysia, t } from 'elysia'
import {
  BuildInfoSchema,
  CreateBuildInfoSchema,
  CreateSandboxSchema,
  CreateSandboxSnapshotSchema,
  ForkSandboxSchema,
  GpuTypeSchema,
  ListSandboxesResponseSchema,
  LogEntrySchema,
  MetricDataPointSchema,
  MetricSeriesSchema,
  MetricsResponseSchema,
  OrganizationSchema,
  OtelConfigSchema,
  PaginatedLogsSchema,
  PaginatedSandboxesDeprecatedSchema,
  PaginatedTracesSchema,
  PortPreviewUrlSchema,
  RegionQuotaSchema,
  ResizeSandboxSchema,
  SandboxSchema,
  SandboxClassSchema,
  SandboxDesiredStateSchema,
  SandboxLabelsSchema,
  SandboxListItemSchema,
  SandboxStateSchema,
  SandboxVolumeSchema,
  SignedPortPreviewUrlSchema,
  SshAccessDtoSchema,
  SshAccessValidationDtoSchema,
  ToolboxProxyUrlSchema,
  TraceSpanSchema,
  TraceSummarySchema,
  UpdateSandboxNetworkSettingsSchema,
  UpdateSandboxStateDtoSchema,
  UrlSchema,
} from '../../components/schemas'
import { SandboxModel } from './model'

export const sandbox = new Elysia()
  .model({
    BuildInfo: BuildInfoSchema,
    CreateBuildInfo: CreateBuildInfoSchema,
    CreateSandbox: CreateSandboxSchema,
    CreateSandboxSnapshot: CreateSandboxSnapshotSchema,
    ForkSandbox: ForkSandboxSchema,
    GpuType: GpuTypeSchema,
    ListSandboxesResponse: ListSandboxesResponseSchema,
    LogEntry: LogEntrySchema,
    MetricDataPoint: MetricDataPointSchema,
    MetricSeries: MetricSeriesSchema,
    MetricsResponse: MetricsResponseSchema,
    Organization: OrganizationSchema,
    OtelConfig: OtelConfigSchema,
    PaginatedLogs: PaginatedLogsSchema,
    PaginatedSandboxesDeprecated: PaginatedSandboxesDeprecatedSchema,
    PaginatedTraces: PaginatedTracesSchema,
    PortPreviewUrl: PortPreviewUrlSchema,
    RegionQuota: RegionQuotaSchema,
    ResizeSandbox: ResizeSandboxSchema,
    Sandbox: SandboxSchema,
    SandboxClass: SandboxClassSchema,
    SandboxDesiredState: SandboxDesiredStateSchema,
    SandboxLabels: SandboxLabelsSchema,
    SandboxListItem: SandboxListItemSchema,
    SandboxState: SandboxStateSchema,
    SandboxVolume: SandboxVolumeSchema,
    SignedPortPreviewUrl: SignedPortPreviewUrlSchema,
    SshAccessDto: SshAccessDtoSchema,
    SshAccessValidationDto: SshAccessValidationDtoSchema,
    ToolboxProxyUrl: ToolboxProxyUrlSchema,
    TraceSpan: TraceSpanSchema,
    TraceSummary: TraceSummarySchema,
    UpdateSandboxNetworkSettings: UpdateSandboxNetworkSettingsSchema,
    UpdateSandboxStateDto: UpdateSandboxStateDtoSchema,
    Url: UrlSchema,
  })
  .get('/sandbox', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SandboxModel.listSandboxesQuery,
    headers: SandboxModel.listSandboxesHeaders,
    response: { 200: 'ListSandboxesResponse' },
    detail: {
      tags: ['sandbox'],
      summary: 'List sandboxes',
      description: 'Advanced filtering and ordering. Eventually consistent.',
      operationId: 'listSandboxes',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SandboxModel.createSandboxHeaders,
    body: 'CreateSandbox',
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Create a new sandbox',
      operationId: 'createSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/paginated', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SandboxModel.listSandboxesPaginated_deprecatedQuery,
    headers: SandboxModel.listSandboxesPaginated_deprecatedHeaders,
    response: { 200: 'PaginatedSandboxesDeprecated' },
    detail: {
      tags: ['sandbox'],
      summary: '[DEPRECATED] List all sandboxes paginated',
      operationId: 'listSandboxesPaginated_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/for-runner', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SandboxModel.getSandboxesForRunnerQuery,
    headers: SandboxModel.getSandboxesForRunnerHeaders,
    response: { 200: SandboxModel.getSandboxesForRunnerResponse200 },
    detail: {
      tags: ['sandbox'],
      summary: 'Get sandboxes for the authenticated runner',
      operationId: 'getSandboxesForRunner',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxParams,
    query: SandboxModel.getSandboxQuery,
    headers: SandboxModel.getSandboxHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get sandbox details',
      operationId: 'getSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/sandbox/:sandboxIdOrName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.deleteSandboxParams,
    headers: SandboxModel.deleteSandboxHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Delete sandbox',
      operationId: 'deleteSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/recover', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.recoverSandboxParams,
    query: SandboxModel.recoverSandboxQuery,
    headers: SandboxModel.recoverSandboxHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Recover sandbox from error state',
      operationId: 'recoverSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/start', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.startSandboxParams,
    headers: SandboxModel.startSandboxHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Start or resume sandbox',
      description:
        'Starts a stopped or archived sandbox, or resumes a paused sandbox. The transition taken depends on the current sandbox state.',
      operationId: 'startSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/stop', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.stopSandboxParams,
    query: SandboxModel.stopSandboxQuery,
    headers: SandboxModel.stopSandboxHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Stop sandbox',
      operationId: 'stopSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/pause', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.pauseSandboxParams,
    headers: SandboxModel.pauseSandboxHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Pause sandbox',
      operationId: 'pauseSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/resize', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.resizeSandboxParams,
    headers: SandboxModel.resizeSandboxHeaders,
    body: 'ResizeSandbox',
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Resize sandbox resources',
      operationId: 'resizeSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .put('/sandbox/:sandboxIdOrName/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.replaceLabelsParams,
    headers: SandboxModel.replaceLabelsHeaders,
    body: 'SandboxLabels',
    response: { 200: 'SandboxLabels' },
    detail: {
      tags: ['sandbox'],
      summary: 'Replace sandbox labels',
      operationId: 'replaceLabels',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .put('/sandbox/:sandboxIdOrName/state', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.updateSandboxStateParams,
    headers: SandboxModel.updateSandboxStateHeaders,
    body: 'UpdateSandboxStateDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['sandbox'],
      summary: 'Update sandbox state',
      operationId: 'updateSandboxState',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/backup', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.createBackupParams,
    headers: SandboxModel.createBackupHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Create sandbox backup',
      operationId: 'createBackup',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/snapshot', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.createSandboxSnapshotParams,
    headers: SandboxModel.createSandboxSnapshotHeaders,
    body: 'CreateSandboxSnapshot',
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Create a snapshot from a sandbox',
      operationId: 'createSandboxSnapshot',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/fork', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.forkSandboxParams,
    headers: SandboxModel.forkSandboxHeaders,
    body: 'ForkSandbox',
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Fork a sandbox',
      operationId: 'forkSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/forks', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxForksParams,
    query: SandboxModel.getSandboxForksQuery,
    headers: SandboxModel.getSandboxForksHeaders,
    response: { 200: SandboxModel.getSandboxForksResponse200 },
    detail: {
      tags: ['sandbox'],
      summary: 'Get sandbox fork children',
      operationId: 'getSandboxForks',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/parent', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxParentParams,
    headers: SandboxModel.getSandboxParentHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get sandbox fork parent',
      operationId: 'getSandboxParent',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/ancestors', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxAncestorsParams,
    headers: SandboxModel.getSandboxAncestorsHeaders,
    response: { 200: SandboxModel.getSandboxAncestorsResponse200 },
    detail: {
      tags: ['sandbox'],
      summary: 'Get sandbox fork ancestor chain',
      operationId: 'getSandboxAncestors',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/public/:isPublic', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.updatePublicStatusParams,
    headers: SandboxModel.updatePublicStatusHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Update public status',
      operationId: 'updatePublicStatus',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/last-activity', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.updateLastActivityParams,
    headers: SandboxModel.updateLastActivityHeaders,
    response: { 201: t.Void() },
    detail: {
      tags: ['sandbox'],
      summary: 'Update sandbox last activity',
      operationId: 'updateLastActivity',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/autostop/:interval', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.setAutostopIntervalParams,
    headers: SandboxModel.setAutostopIntervalHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Set sandbox auto-stop interval',
      operationId: 'setAutostopInterval',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/autoarchive/:interval', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.setAutoArchiveIntervalParams,
    headers: SandboxModel.setAutoArchiveIntervalHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Set sandbox auto-archive interval',
      operationId: 'setAutoArchiveInterval',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/autodelete/:interval', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.setAutoDeleteIntervalParams,
    headers: SandboxModel.setAutoDeleteIntervalHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Set sandbox auto-delete interval',
      operationId: 'setAutoDeleteInterval',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/network-settings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.updateNetworkSettingsParams,
    headers: SandboxModel.updateNetworkSettingsHeaders,
    body: 'UpdateSandboxNetworkSettings',
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Update sandbox network settings',
      description:
        'Changes outbound network policy on the runner for a running sandbox (for example block all traffic, restore access, or set a CIDR allow list).',
      operationId: 'updateNetworkSettings',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/archive', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.archiveSandboxParams,
    headers: SandboxModel.archiveSandboxHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Archive sandbox',
      operationId: 'archiveSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/ports/:port/preview-url', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getPortPreviewUrlParams,
    headers: SandboxModel.getPortPreviewUrlHeaders,
    response: { 200: 'PortPreviewUrl' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get preview URL for a sandbox port',
      operationId: 'getPortPreviewUrl',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SandboxModel.getSignedPortPreviewUrlParams,
      query: SandboxModel.getSignedPortPreviewUrlQuery,
      headers: SandboxModel.getSignedPortPreviewUrlHeaders,
      response: { 200: 'SignedPortPreviewUrl' },
      detail: {
        tags: ['sandbox'],
        summary: 'Get signed preview URL for a sandbox port',
        operationId: 'getSignedPortPreviewUrl',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .post(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url/:token/expire',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: SandboxModel.expireSignedPortPreviewUrlParams,
      headers: SandboxModel.expireSignedPortPreviewUrlHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['sandbox'],
        summary: 'Expire signed preview URL for a sandbox port',
        operationId: 'expireSignedPortPreviewUrl',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get('/sandbox/:sandboxIdOrName/build-logs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getBuildLogsParams,
    query: SandboxModel.getBuildLogsQuery,
    headers: SandboxModel.getBuildLogsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['sandbox'],
      summary: 'Get build logs',
      description: 'This endpoint is deprecated. Use `getBuildLogsUrl` instead.',
      operationId: 'getBuildLogs',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/build-logs-url', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getBuildLogsUrlParams,
    headers: SandboxModel.getBuildLogsUrlHeaders,
    response: { 200: 'Url' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get build logs URL',
      operationId: 'getBuildLogsUrl',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/sandbox/:sandboxIdOrName/ssh-access', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.createSshAccessParams,
    query: SandboxModel.createSshAccessQuery,
    headers: SandboxModel.createSshAccessHeaders,
    response: { 200: 'SshAccessDto' },
    detail: {
      tags: ['sandbox'],
      summary: 'Create SSH access for sandbox',
      operationId: 'createSshAccess',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/sandbox/:sandboxIdOrName/ssh-access', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.revokeSshAccessParams,
    query: SandboxModel.revokeSshAccessQuery,
    headers: SandboxModel.revokeSshAccessHeaders,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['sandbox'],
      summary: 'Revoke SSH access for sandbox',
      operationId: 'revokeSshAccess',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/ssh-access/validate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SandboxModel.validateSshAccessQuery,
    headers: SandboxModel.validateSshAccessHeaders,
    response: { 200: 'SshAccessValidationDto' },
    detail: {
      tags: ['sandbox'],
      summary: 'Validate SSH access for sandbox',
      operationId: 'validateSshAccess',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/toolbox-proxy-url', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getToolboxProxyUrlParams,
    headers: SandboxModel.getToolboxProxyUrlHeaders,
    response: { 200: 'ToolboxProxyUrl' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get toolbox proxy URL for a sandbox',
      operationId: 'getToolboxProxyUrl',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/organization', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getOrganizationBySandboxIdParams,
    headers: SandboxModel.getOrganizationBySandboxIdHeaders,
    response: { 200: 'Organization' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get organization by sandbox ID',
      operationId: 'getOrganizationBySandboxId',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/region-quota', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getRegionQuotaBySandboxIdParams,
    headers: SandboxModel.getRegionQuotaBySandboxIdHeaders,
    response: { 200: 'RegionQuota' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get region quota by sandbox ID',
      operationId: 'getRegionQuotaBySandboxId',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/telemetry/logs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxLogsParams,
    query: SandboxModel.getSandboxLogsQuery,
    headers: SandboxModel.getSandboxLogsHeaders,
    response: { 200: 'PaginatedLogs' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get sandbox logs',
      description: 'Retrieve OTEL logs for a sandbox within a time range',
      operationId: 'getSandboxLogs',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/telemetry/traces', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxTracesParams,
    query: SandboxModel.getSandboxTracesQuery,
    headers: SandboxModel.getSandboxTracesHeaders,
    response: { 200: 'PaginatedTraces' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get sandbox traces',
      description: 'Retrieve OTEL traces for a sandbox within a time range',
      operationId: 'getSandboxTraces',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/telemetry/traces/:traceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxTraceSpansParams,
    headers: SandboxModel.getSandboxTraceSpansHeaders,
    response: { 200: SandboxModel.getSandboxTraceSpansResponse200 },
    detail: {
      tags: ['sandbox'],
      summary: 'Get trace spans',
      description: 'Retrieve all spans for a specific trace',
      operationId: 'getSandboxTraceSpans',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/sandbox/:sandboxIdOrName/telemetry/metrics', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxMetricsParams,
    query: SandboxModel.getSandboxMetricsQuery,
    headers: SandboxModel.getSandboxMetricsHeaders,
    response: { 200: 'MetricsResponse' },
    detail: {
      tags: ['sandbox'],
      summary: 'Get sandbox metrics',
      description: 'Retrieve OTEL metrics for a sandbox within a time range',
      operationId: 'getSandboxMetrics',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
