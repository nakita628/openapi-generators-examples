import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OrganizationSchema,
  SandboxClassSchema,
  SandboxStateSchema,
  SandboxListSortFieldSchema,
  SandboxListSortDirectionSchema,
  ListSandboxesResponseSchema,
  SandboxSchema,
  PaginatedSandboxesDeprecatedSchema,
  CreateSandboxSchema,
  ResizeSandboxSchema,
  SandboxLabelsSchema,
  UpdateSandboxStateDtoSchema,
  CreateSandboxSnapshotSchema,
  ForkSandboxSchema,
  UpdateSandboxNetworkSettingsSchema,
  PortPreviewUrlSchema,
  SignedPortPreviewUrlSchema,
  UrlSchema,
  SshAccessDtoSchema,
  SshAccessValidationDtoSchema,
  ToolboxProxyUrlSchema,
  RegionQuotaSchema,
  PaginatedLogsSchema,
  PaginatedTracesSchema,
  TraceSpanSchema,
  MetricsResponseSchema,
} from '../components'

export const sandboxHandler = new Hono()
  .get(
    '/sandbox',
    describeRoute({
      description: 'Advanced filtering and ordering. Eventually consistent.',
      operationId: 'listSandboxes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListSandboxesResponseSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List sandboxes',
      tags: ['sandbox'],
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        labels: z
          .string()
          .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
          .exactOptional(),
        includeErroredDeleted: z.stringbool().default(false).exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxStateSchema),
          )
          .exactOptional(),
        snapshots: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        regionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sandboxClasses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxClassSchema),
          )
          .exactOptional(),
        minCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        isPublic: z.stringbool().exactOptional(),
        isRecoverable: z.stringbool().exactOptional(),
        createdAtAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        createdAtBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        lastEventAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        lastEventBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        sort: SandboxListSortFieldSchema.exactOptional(),
        order: SandboxListSortDirectionSchema.exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox',
    describeRoute({
      operationId: 'createSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'The sandbox has been successfully created.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a new sandbox',
      tags: ['sandbox'],
    }),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    validator('json', CreateSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/paginated',
    describeRoute({
      deprecated: true,
      operationId: 'listSandboxesPaginated_deprecated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSandboxesDeprecatedSchema) } },
          description: 'Paginated list of all sandboxes',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] List all sandboxes paginated',
      tags: ['sandbox'],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        labels: z
          .string()
          .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
          .exactOptional(),
        includeErroredDeleted: z.stringbool().default(false).exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        snapshots: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        regions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        minCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        lastEventAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        lastEventBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        sort: z
          .enum([
            'id',
            'name',
            'state',
            'snapshot',
            'region',
            'updatedAt',
            'createdAt',
            'lastActivityAt',
          ])
          .default('createdAt')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/for-runner',
    describeRoute({
      operationId: 'getSandboxesForRunner',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SandboxSchema)) } },
          description: 'List of sandboxes for the authenticated runner',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandboxes for the authenticated runner',
      tags: ['sandbox'],
    }),
    validator(
      'query',
      z.object({
        states: z.string().exactOptional(),
        skipReconcilingSandboxes: z.stringbool().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName',
    describeRoute({
      operationId: 'getSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Sandbox details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox details',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('query', z.object({ verbose: z.stringbool().exactOptional() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxIdOrName',
    describeRoute({
      operationId: 'deleteSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Sandbox has been deleted',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/recover',
    describeRoute({
      operationId: 'recoverSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Recovery initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Recover sandbox from error state',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('query', z.object({ skipStart: z.stringbool().exactOptional() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/start',
    describeRoute({
      description:
        'Starts a stopped or archived sandbox, or resumes a paused sandbox. The transition taken depends on the current sandbox state.',
      operationId: 'startSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description:
            'Sandbox has been started, is being restored from archived state, or is being resumed from paused',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Start or resume sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/stop',
    describeRoute({
      operationId: 'stopSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Sandbox has been stopped',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Stop sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('query', z.object({ force: z.stringbool().exactOptional() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/pause',
    describeRoute({
      operationId: 'pauseSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Sandbox pause has been initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Pause sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/resize',
    describeRoute({
      operationId: 'resizeSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Sandbox has been resized',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Resize sandbox resources',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    validator('json', ResizeSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandbox/:sandboxIdOrName/labels',
    describeRoute({
      operationId: 'replaceLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxLabelsSchema) } },
          description: 'Labels have been successfully replaced',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Replace sandbox labels',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    validator('json', SandboxLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandbox/:sandboxId/state',
    describeRoute({
      operationId: 'updateSandboxState',
      responses: { '200': { description: 'Sandbox state has been successfully updated' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update sandbox state',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    validator('json', UpdateSandboxStateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/backup',
    describeRoute({
      operationId: 'createBackup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Sandbox backup has been initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create sandbox backup',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/snapshot',
    describeRoute({
      operationId: 'createSandboxSnapshot',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Snapshot creation has been initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a snapshot from a sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    validator('json', CreateSandboxSnapshotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/fork',
    describeRoute({
      operationId: 'forkSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Fork operation has been initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Fork a sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    validator('json', ForkSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/forks',
    describeRoute({
      operationId: 'getSandboxForks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SandboxSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox fork children',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('query', z.object({ includeDestroyed: z.stringbool().exactOptional() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/parent',
    describeRoute({
      operationId: 'getSandboxParent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox fork parent',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ancestors',
    describeRoute({
      operationId: 'getSandboxAncestors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SandboxSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox fork ancestor chain',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/public/:isPublic',
    describeRoute({
      operationId: 'updatePublicStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Public status has been successfully updated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update public status',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string(), isPublic: z.stringbool() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxId/last-activity',
    describeRoute({
      operationId: 'updateLastActivity',
      responses: { '201': { description: 'Last activity has been updated' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update sandbox last activity',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autostop/:interval',
    describeRoute({
      operationId: 'setAutostopInterval',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Auto-stop interval has been set',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set sandbox auto-stop interval',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autoarchive/:interval',
    describeRoute({
      operationId: 'setAutoArchiveInterval',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Auto-archive interval has been set',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set sandbox auto-archive interval',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autodelete/:interval',
    describeRoute({
      operationId: 'setAutoDeleteInterval',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Auto-delete interval has been set',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set sandbox auto-delete interval',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/network-settings',
    describeRoute({
      description:
        'Changes outbound network policy on the runner for a running sandbox (for example block all traffic, restore access, or set a CIDR allow list).',
      operationId: 'updateNetworkSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Network settings have been updated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update sandbox network settings',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    validator('json', UpdateSandboxNetworkSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/archive',
    describeRoute({
      operationId: 'archiveSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'Sandbox has been archived',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Archive sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/preview-url',
    describeRoute({
      operationId: 'getPortPreviewUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PortPreviewUrlSchema) } },
          description: 'Preview URL for the specified port',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get preview URL for a sandbox port',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url',
    describeRoute({
      operationId: 'getSignedPortPreviewUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SignedPortPreviewUrlSchema) } },
          description: 'Signed preview URL for the specified port',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get signed preview URL for a sandbox port',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        expiresInSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url/:token/expire',
    describeRoute({
      operationId: 'expireSignedPortPreviewUrl',
      responses: { '200': { description: 'Signed preview URL has been expired' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Expire signed preview URL for a sandbox port',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        token: z.string(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/build-logs',
    describeRoute({
      deprecated: true,
      description: 'This endpoint is deprecated. Use `getBuildLogsUrl` instead.',
      operationId: 'getBuildLogs',
      responses: { '200': { description: 'Build logs stream' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get build logs',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('query', z.object({ follow: z.stringbool().exactOptional() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/build-logs-url',
    describeRoute({
      operationId: 'getBuildLogsUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UrlSchema) } },
          description: 'Build logs URL',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get build logs URL',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/ssh-access',
    describeRoute({
      operationId: 'createSshAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SshAccessDtoSchema) } },
          description: 'SSH access has been created',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create SSH access for sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator(
      'query',
      z.object({
        expiresInMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxIdOrName/ssh-access',
    describeRoute({
      operationId: 'revokeSshAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
          description: 'SSH access has been revoked',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Revoke SSH access for sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxIdOrName: z.string() })),
    validator('query', z.object({ token: z.string().exactOptional() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/ssh-access/validate',
    describeRoute({
      operationId: 'validateSshAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SshAccessValidationDtoSchema) } },
          description: 'SSH access validation result',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Validate SSH access for sandbox',
      tags: ['sandbox'],
    }),
    validator('query', z.object({ token: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/toolbox-proxy-url',
    describeRoute({
      operationId: 'getToolboxProxyUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ToolboxProxyUrlSchema) } },
          description: 'Toolbox proxy URL for the specified sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get toolbox proxy URL for a sandbox',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/organization',
    describeRoute({
      operationId: 'getOrganizationBySandboxId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'Organization',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get organization by sandbox ID',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/region-quota',
    describeRoute({
      operationId: 'getRegionQuotaBySandboxId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionQuotaSchema) } },
          description: 'Region quota',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get region quota by sandbox ID',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/logs',
    describeRoute({
      description: 'Retrieve OTEL logs for a sandbox within a time range',
      operationId: 'getSandboxLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedLogsSchema) } },
          description: 'Paginated list of log entries',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox logs',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string() })),
    validator(
      'query',
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        severities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces',
    describeRoute({
      description: 'Retrieve OTEL traces for a sandbox within a time range',
      operationId: 'getSandboxTraces',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedTracesSchema) } },
          description: 'Paginated list of trace summaries',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox traces',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string() })),
    validator(
      'query',
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces/:traceId',
    describeRoute({
      description: 'Retrieve all spans for a specific trace',
      operationId: 'getSandboxTraceSpans',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TraceSpanSchema)) } },
          description: 'List of spans in the trace',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get trace spans',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string(), traceId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/metrics',
    describeRoute({
      description: 'Retrieve OTEL metrics for a sandbox within a time range',
      operationId: 'getSandboxMetrics',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetricsResponseSchema) } },
          description: 'Metrics time series data',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox metrics',
      tags: ['sandbox'],
    }),
    validator('param', z.object({ sandboxId: z.string() })),
    validator(
      'query',
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        metricNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
