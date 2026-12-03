import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'id?': 'string',
        'name?': 'string',
        'labels?': 'string',
        'includeErroredDeleted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'states?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SandboxStateSchema).array(),
        ),
        'snapshots?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'regionIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sandboxClasses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SandboxClassSchema).array(),
        ),
        'minCpu?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxCpu?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'minMemoryGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxMemoryGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'minDiskGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxDiskGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isRecoverable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'id?': 'string',
        'name?': 'string',
        'labels?': 'string',
        'includeErroredDeleted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'states?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'snapshots?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'regions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'minCpu?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxCpu?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'minMemoryGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxMemoryGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'minDiskGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxDiskGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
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
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/for-runner',
    describeRoute({
      operationId: 'getSandboxesForRunner',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SandboxSchema).array()) } },
          description: 'List of sandboxes for the authenticated runner',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandboxes for the authenticated runner',
      tags: ['sandbox'],
    }),
    validator(
      'query',
      type({
        'states?': 'string',
        'skipReconcilingSandboxes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator(
      'query',
      type({
        'skipStart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxId: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    validator('json', ForkSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/forks',
    describeRoute({
      operationId: 'getSandboxForks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SandboxSchema).array()) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox fork children',
      tags: ['sandbox'],
    }),
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator(
      'query',
      type({
        'includeDestroyed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ancestors',
    describeRoute({
      operationId: 'getSandboxAncestors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SandboxSchema).array()) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox fork ancestor chain',
      tags: ['sandbox'],
    }),
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator(
      'param',
      type({
        sandboxIdOrName: 'string',
        isPublic: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxId: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
      type({
        sandboxIdOrName: 'string',
        interval: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
      type({
        sandboxIdOrName: 'string',
        interval: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
      type({
        sandboxIdOrName: 'string',
        interval: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
      type({
        sandboxIdOrName: 'string',
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
      type({
        sandboxIdOrName: 'string',
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'expiresInSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
      type({
        sandboxIdOrName: 'string',
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        token: 'string',
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator(
      'query',
      type({
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator(
      'query',
      type({
        'expiresInMinutes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxIdOrName: 'string' })),
    validator('query', type({ 'token?': 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('query', type({ token: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxId: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxId: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxId: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxId: 'string' })),
    validator(
      'query',
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'severities?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxId: 'string' })),
    validator(
      'query',
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces/:traceId',
    describeRoute({
      description: 'Retrieve all spans for a specific trace',
      operationId: 'getSandboxTraceSpans',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TraceSpanSchema).array()) } },
          description: 'List of spans in the trace',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get trace spans',
      tags: ['sandbox'],
    }),
    validator('param', type({ sandboxId: 'string', traceId: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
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
    validator('param', type({ sandboxId: 'string' })),
    validator(
      'query',
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'metricNames?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
